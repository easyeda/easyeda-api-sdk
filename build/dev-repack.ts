import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import fs from 'fs-extra';
import JSZip from 'jszip';

import { EEXT_BUILD_VERSION_ENV, getExtensionConfig, readBuildVersionRecord } from './version-utils.ts';

export interface RepackOptions {
	rootDir: string;
	tempVersion: string;
	/** 包内 extension.json 的 uuid 为空时使用的 dev UUID */
	uuid?: string;
}

/**
 * 转义正则特殊字符
 */
function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 打开正式版本的 .eext，把包内 extension.json 的 version 换成临时版本，
 * 按临时版本重命名产物并删除旧文件名的包。
 */
export async function repackExtension({ rootDir, tempVersion, uuid }: RepackOptions): Promise<string> {
	const config = getExtensionConfig(rootDir);
	const extensionName = typeof config.name === 'string' && config.name.length > 0 ? config.name : 'extension';
	const formalVersion = String(config.version ?? '1.0.0');
	const distDir = path.join(rootDir, 'build', 'dist');
	const sourcePath = path.join(distDir, `${extensionName}_v${formalVersion}.eext`);

	if (!fs.existsSync(sourcePath)) {
		throw new Error(`Formal package not found: ${sourcePath}. Run "npm run packaged" first.`);
	}

	const zip = await JSZip.loadAsync(fs.readFileSync(sourcePath));
	const entry = zip.file('extension.json');
	if (!entry) {
		throw new Error(`extension.json not found inside ${path.basename(sourcePath)}`);
	}

	const packagedConfig = JSON.parse(await entry.async('string'));
	packagedConfig.version = tempVersion;
	if (uuid) {
		packagedConfig.uuid = uuid;
	}
	// 与仓库格式保持一致：Tab 缩进 + 末尾换行
	zip.file('extension.json', `${JSON.stringify(packagedConfig, null, '\t')}\n`);

	// esbuild 在 compile 时把 extension.json 的 version 内联进了入口 bundle（About 弹窗使用），
	// 这里同步替换为临时版本，避免 dev 包的版本显示与包内 extension.json 不一致。
	const bundleEntry = zip.file('dist/index.js');
	if (bundleEntry) {
		const bundle = await bundleEntry.async('string');
		const versionPattern = new RegExp(`(["']?version["']?\\s*:\\s*)(["'])${escapeRegExp(formalVersion)}\\2`);
		if (versionPattern.test(bundle)) {
			zip.file('dist/index.js', bundle.replace(versionPattern, `$1$2${tempVersion}$2`));
		}
		else {
			console.warn('[dev:repack] Inlined version not found in dist/index.js; the About dialog will show the formal version');
		}
	}

	const buffer = await zip.generateAsync({
		type: 'nodebuffer',
		compression: 'DEFLATE',
		compressionOptions: { level: 9 },
	});

	const targetPath = path.join(distDir, `${extensionName}_v${tempVersion}.eext`);
	fs.writeFileSync(targetPath, buffer);
	if (path.resolve(sourcePath) !== path.resolve(targetPath)) {
		fs.removeSync(sourcePath);
	}
	return targetPath;
}

async function main(): Promise<void> {
	const rootDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
	const tempVersion = process.env[EEXT_BUILD_VERSION_ENV] ?? readBuildVersionRecord(rootDir);

	if (!tempVersion) {
		console.error(`[dev:repack] Missing temporary version. Set ${EEXT_BUILD_VERSION_ENV} or run "npm run version:bump".`);
		process.exitCode = 1;
		return;
	}

	const outputPath = await repackExtension({ rootDir, tempVersion });
	console.log(`[dev:repack] Repacked with temporary version ${tempVersion}: ${outputPath}`);
}

const isMain = process.argv[1] !== undefined && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
	main().catch((err) => {
		console.error('[dev:repack] Failed:', err);
		process.exit(1);
	});
}
