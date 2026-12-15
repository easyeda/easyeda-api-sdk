import { execSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import fs from 'fs-extra';

import { repackExtension } from './dev-repack.ts';
import { packageExtension } from './utils.ts';
import {
	BUILD_VERSION_ENV,
	BUILD_VERSION_FILE,
	createTempBuildVersion,
	EEXT_BUILD_VERSION_ENV,
	getDevUuid,
	getExtensionConfig,
	getFormalVersion,
	readBuildVersionRecord,
	restoreVersion,
	testUuid,
} from './version-utils.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.join(__dirname, '..');

/**
 * 运行 npm 脚本，环境变量由子进程继承
 */
function runNpmScript(script: string, env: Record<string, string | undefined>): void {
	execSync(`npm run ${script}`, { cwd: ROOT_DIR, stdio: 'inherit', env });
}

async function main(): Promise<void> {
	// 构建开始时清理旧流程异常退出留下的版本备份
	const restored = restoreVersion(ROOT_DIR);
	if (restored.length > 0) {
		console.log(`[build:dev] Restored stale version backup: ${restored.join(', ')}`);
	}

	const formalVersion = getFormalVersion(ROOT_DIR);

	// ① 临时版本只写入 tmp/build-version.txt，不修改任何仓库文件
	createTempBuildVersion(ROOT_DIR);

	// ② 编排器读取记录，并通过环境变量传给子步骤
	const tempVersion = readBuildVersionRecord(ROOT_DIR);
	if (tempVersion === null) {
		throw new Error(`Failed to read temporary version record: ${BUILD_VERSION_FILE}`);
	}
	const childEnv: Record<string, string | undefined> = { ...process.env, [EEXT_BUILD_VERSION_ENV]: tempVersion };

	console.log(`[build:dev] Formal version: ${formalVersion}`);
	console.log(`[build:dev] Temporary version: ${tempVersion}`);
	console.log(`[build:dev] Record: ${BUILD_VERSION_FILE} (extension.json / package.json / package-lock.json untouched)`);
	if (process.env[BUILD_VERSION_ENV]) {
		console.log(`[build:dev] Temporary version fixed by ${BUILD_VERSION_ENV}=${process.env[BUILD_VERSION_ENV]}`);
	}

	// ④ packaged 保持原样，按正式版本产出 .eext
	runNpmScript('compile', childEnv);

	const config = getExtensionConfig(ROOT_DIR);
	const extensionName = typeof config.name === 'string' && config.name.length > 0 ? config.name : 'extension';
	const distDir = path.join(ROOT_DIR, 'build', 'dist');
	const formalPackagePath = path.join(distDir, `${extensionName}_v${formalVersion}.eext`);
	// packaged.ts 在 uuid 非法时会把随机 UUID 写回 extension.json；uuid 为空时改用等价的打包函数，
	// 保证本地文件完全不变，并把 tmp/ 中的稳定 dev UUID 写进产物。
	const needsDevUuid = !testUuid(config.uuid);
	if (needsDevUuid) {
		console.log('[build:dev] extension.json has no valid uuid; packaging without touching repository files');
		fs.ensureDirSync(distDir);
		await packageExtension(ROOT_DIR, formalPackagePath);
	}
	else {
		runNpmScript('packaged', childEnv);
	}

	// ③ 本项目没有服务包 / bat 占位符，跳过 assets 定版步骤
	// 把包内 extension.json 的版本替换为临时版本，并按临时版本重命名产物
	const outputPath = await repackExtension({
		rootDir: ROOT_DIR,
		tempVersion,
		uuid: needsDevUuid ? getDevUuid(ROOT_DIR) : undefined,
	});
	console.log(`[build:dev] Done: ${outputPath}`);
}

main().catch((err) => {
	console.error('[build:dev] Failed:', err);
	process.exit(1);
});
