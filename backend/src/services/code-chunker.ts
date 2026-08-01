import fs from 'node:fs/promises';
import path from 'node:path';

export interface CodeChunk {
  id: string;
  filePath: string;
  startLine: number;
  endLine: number;
  content: string;
  type: 'file' | 'function' | 'class' | 'module';
}

export async function chunkRepositoryFiles(dirPath: string, relativeBase: string = ''): Promise<CodeChunk[]> {
  const chunks: CodeChunk[] = [];
  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') {
      continue;
    }

    const fullPath = path.join(dirPath, entry.name);
    const relPath = relativeBase ? `${relativeBase}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      const subChunks = await chunkRepositoryFiles(fullPath, relPath);
      chunks.push(...subChunks);
    } else if (entry.isFile() && isSupportedSourceFile(entry.name)) {
      try {
        const content = await fs.readFile(fullPath, 'utf8');
        const lines = content.split('\n');

        if (lines.length <= 100) {
          chunks.push({
            id: `${relPath}:1-${lines.length}`,
            filePath: relPath,
            startLine: 1,
            endLine: lines.length,
            content,
            type: 'file'
          });
        } else {
          const chunkSize = 50;
          for (let i = 0; i < lines.length; i += chunkSize) {
            const chunkLines = lines.slice(i, i + chunkSize);
            chunks.push({
              id: `${relPath}:${i + 1}-${i + chunkLines.length}`,
              filePath: relPath,
              startLine: i + 1,
              endLine: i + chunkLines.length,
              content: chunkLines.join('\n'),
              type: 'module'
            });
          }
        }
      } catch (err) {
        continue;
      }
    }
  }

  return chunks;
}

function isSupportedSourceFile(filename: string): boolean {
  const ext = path.extname(filename).toLowerCase();
  return ['.ts', '.js', '.json', '.md', '.py', '.rs', '.go', '.html', '.css', '.yaml', '.yml'].includes(ext);
}
