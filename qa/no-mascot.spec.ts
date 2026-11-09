import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const TARGET_DIRS = ['app', 'components', 'lib', 'data', 'public'];
const BANNED_REGEX = /Mascot|@rive-app|juggle|celebrate/i;
const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.json', '.svg']);

function scanDirectory(dirPath: string): { file: string; line: number; content: string }[] {
  const violations: { file: string; line: number; content: string }[] = [];
  if (!fs.existsSync(dirPath)) return violations;

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      violations.push(...scanDirectory(fullPath));
    } else if (entry.isFile()) {
      if (BANNED_REGEX.test(entry.name)) {
        violations.push({
          file: fullPath,
          line: 0,
          content: `Banned filename: ${entry.name}`,
        });
      }
      const ext = path.extname(entry.name).toLowerCase();
      if (EXTENSIONS.has(ext)) {
        const lines = fs.readFileSync(fullPath, 'utf8').split('\n');
        lines.forEach((line, index) => {
          if (BANNED_REGEX.test(line)) {
            violations.push({
              file: fullPath,
              line: index + 1,
              content: line.trim(),
            });
          }
        });
      }
    }
  }
  return violations;
}

test.describe('Banned Mascot & Character Audit', () => {
  test('should have zero references to Mascot, @rive-app, juggle, or celebrate', () => {
    const allViolations: { file: string; line: number; content: string }[] = [];

    for (const dir of TARGET_DIRS) {
      const dirPath = path.resolve(process.cwd(), dir);
      allViolations.push(...scanDirectory(dirPath));
    }

    if (allViolations.length > 0) {
      const summary = allViolations
        .map((v) => `  ${v.file}:${v.line} -> ${v.content}`)
        .join('\n');
      expect(
        allViolations.length,
        `Found ${allViolations.length} banned mascot/character occurrences:\n${summary}`
      ).toBe(0);
    }

    expect(allViolations).toHaveLength(0);
  });
});

