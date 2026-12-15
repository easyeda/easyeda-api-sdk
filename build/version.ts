import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import {
	BUILD_VERSION_ENV,
	BUILD_VERSION_FILE,
	createTempBuildVersion,
	getBuildVersionRecordPath,
	getFormalVersion,
	readBuildVersionRecord,
	restoreVersion,
} from './version-utils.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.join(__dirname, '..');

/**
 * 只计算临时版本并写入 tmp/build-version.txt，不修改任何仓库文件
 */
function bump(): void {
	const tempVersion = createTempBuildVersion(ROOT_DIR);
	console.log(`[version] Formal version: ${getFormalVersion(ROOT_DIR)}`);
	console.log(`[version] Temporary build version: ${tempVersion}`);
	console.log(`[version] Record written: ${BUILD_VERSION_FILE} (repository files untouched)`);
}

/**
 * 清理旧流程异常退出留下的版本备份
 */
function restore(): void {
	const restored = restoreVersion(ROOT_DIR);
	if (restored.length > 0) {
		console.log(`[version] Restored stale version backup: ${restored.join(', ')}`);
	}
	else {
		console.log('[version] No stale version backup found');
	}
}

/**
 * 查看当前正式版本与记录
 */
function show(): void {
	console.log(`[version] Formal version: ${getFormalVersion(ROOT_DIR)}`);
	console.log(`[version] Recorded temporary version: ${readBuildVersionRecord(ROOT_DIR) ?? '(none)'}`);
	console.log(`[version] Record path: ${getBuildVersionRecordPath(ROOT_DIR)}`);
	console.log(`[version] Override: ${process.env[BUILD_VERSION_ENV] ?? '(not set)'}`);
}

const command = process.argv[2];

switch (command) {
	case 'bump':
		bump();
		break;
	case 'restore':
		restore();
		break;
	case 'show':
		show();
		break;
	default:
		console.log('Usage: ts-node ./build/version.ts <bump|restore|show>');
		process.exitCode = 1;
}
