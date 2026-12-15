import { randomUUID } from 'node:crypto';
import path from 'node:path';
import process from 'node:process';
import fs from 'fs-extra';

/** 用于固定临时版本的环境变量 */
export const BUILD_VERSION_ENV = 'BUILD_VERSION';
/** 编排器传递给子步骤的临时版本环境变量 */
export const EEXT_BUILD_VERSION_ENV = 'EEXT_BUILD_VERSION';
/** 临时版本记录文件（相对仓库根目录） */
export const BUILD_VERSION_FILE = 'tmp/build-version.txt';
/** dev 构建使用的稳定 UUID 记录文件（相对仓库根目录） */
export const DEV_UUID_FILE = 'tmp/dev-uuid.txt';

/** 旧流程异常退出时可能残留的版本备份后缀 */
const LEGACY_VERSION_BACKUP_SUFFIX = '.version-backup';
const VERSIONED_FILES = ['extension.json', 'package.json', 'package-lock.json'];

/**
 * 检查 UUID 是否合法
 */
export function testUuid(uuid?: string): uuid is string {
	if (typeof uuid !== 'string') {
		return false;
	}
	const trimmed = uuid.trim();
	return /^[a-z0-9]{32}$/.test(trimmed) && trimmed !== '00000000000000000000000000000000';
}

/**
 * 读取（或首次生成）dev 构建使用的稳定 UUID。
 * 只写入 tmp/，保证 extension.json 保持不变，同时多次 dev 构建的产物 UUID 一致。
 */
export function getDevUuid(rootDir: string): string {
	const recordPath = path.join(rootDir, DEV_UUID_FILE);
	if (fs.existsSync(recordPath)) {
		const recorded = fs.readFileSync(recordPath, 'utf-8').trim();
		if (testUuid(recorded)) {
			return recorded;
		}
	}
	const uuid = randomUUID().replaceAll('-', '');
	fs.ensureDirSync(path.dirname(recordPath));
	fs.writeFileSync(recordPath, `${uuid}\n`, 'utf-8');
	return uuid;
}

/**
 * 读取 extension.json
 */
export function getExtensionConfig(rootDir: string): Record<string, any> {
	return fs.readJsonSync(path.join(rootDir, 'extension.json'));
}

/**
 * 获取扩展的正式版本号（以 extension.json 为准，产物命名也使用它）
 */
export function getFormalVersion(rootDir: string): string {
	const version = getExtensionConfig(rootDir).version;
	if (typeof version !== 'string' || version.trim().length === 0) {
		throw new Error('extension.json is missing a valid "version" field');
	}
	return version.trim();
}

/**
 * 生成北京时间 MMDDHHmm
 */
export function formatBeijingStamp(date: Date = new Date()): string {
	const parts = new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Asia/Shanghai',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	}).formatToParts(date);
	const pick = (type: Intl.DateTimeFormatPartTypes): string => parts.find(part => part.type === type)?.value ?? '';
	return `${pick('month')}${pick('day')}${pick('hour')}${pick('minute')}`;
}

/**
 * 计算临时版本：<正式版本>-<MMDDHHmm>，可用 BUILD_VERSION 直接固定
 */
export function computeTempVersion(formalVersion: string, override?: string): string {
	const fixed = override?.trim();
	if (fixed) {
		return fixed;
	}
	return `${formalVersion}-${formatBeijingStamp()}`;
}

/**
 * 临时版本记录文件的绝对路径
 */
export function getBuildVersionRecordPath(rootDir: string): string {
	return path.join(rootDir, BUILD_VERSION_FILE);
}

/**
 * 写入临时版本记录（只写 tmp/，不写任何仓库文件）
 */
export function writeBuildVersionRecord(rootDir: string, version: string): string {
	const recordPath = getBuildVersionRecordPath(rootDir);
	fs.ensureDirSync(path.dirname(recordPath));
	fs.writeFileSync(recordPath, `${version}\n`, 'utf-8');
	return recordPath;
}

/**
 * 读取临时版本记录
 */
export function readBuildVersionRecord(rootDir: string): string | null {
	const recordPath = getBuildVersionRecordPath(rootDir);
	if (!fs.existsSync(recordPath)) {
		return null;
	}
	const content = fs.readFileSync(recordPath, 'utf-8').trim();
	return content.length > 0 ? content : null;
}

/**
 * 计算并记录临时版本（version:bump 与 build:dev 共用）
 */
export function createTempBuildVersion(rootDir: string): string {
	const tempVersion = computeTempVersion(getFormalVersion(rootDir), process.env[BUILD_VERSION_ENV]);
	writeBuildVersionRecord(rootDir, tempVersion);
	return tempVersion;
}

/**
 * 清理旧流程异常退出留下的版本备份。
 * 新流程从不写版本备份；这里仅在检测到 `*.version-backup` 时还原版本并删除备份，
 * 不会改动 extension.json / package.json / package-lock.json 中的正式版本。
 */
export function restoreVersion(rootDir: string): string[] {
	const restored: string[] = [];
	for (const file of VERSIONED_FILES) {
		const filePath = path.join(rootDir, file);
		const backupPath = `${filePath}${LEGACY_VERSION_BACKUP_SUFFIX}`;
		if (!fs.existsSync(backupPath)) {
			continue;
		}
		try {
			const backup = fs.readJsonSync(backupPath);
			if (typeof backup?.version === 'string') {
				const current = fs.readJsonSync(filePath);
				if (current.version !== backup.version) {
					current.version = backup.version;
					fs.writeJsonSync(filePath, current, { spaces: '\t', EOL: '\n' });
					restored.push(file);
				}
			}
		}
		catch {
			// 备份损坏时忽略内容，仅清理
		}
		fs.removeSync(backupPath);
	}
	return restored;
}
