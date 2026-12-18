import fs from 'fs/promises';
import path from 'path';

export interface Band {
  id: string;
  name: string;
  link?: string;
  songs: string[];
}

const BANDS_DIR = path.join(process.cwd(), 'data', 'bands');
const BANDS_CONFIG_PATH = path.join(process.cwd(), 'data', 'bands.json');

async function readBandsConfig(): Promise<Record<string, { name: string; link?: string }>> {
  try {
    const raw = await fs.readFile(BANDS_CONFIG_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function parseCSV(content: string): string[] {
  const lines = content.trim().split('\n');
  // Skip a header row only if the first line looks like one
  const start = /^song/i.test(lines[0]?.trim() || '') ? 1 : 0;
  return lines
    .slice(start)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      const first = line.split(',')[0].replace(/^"|"$/g, '').trim();
      return first || line;
    });
}

export async function getBands(): Promise<Band[]> {
  try {
    const config = await readBandsConfig();
    const files = await fs.readdir(BANDS_DIR);
    const csvFiles = files.filter((f) => f.endsWith('.csv'));

    const bands: Band[] = [];

    for (const file of csvFiles) {
      const id = file.replace('.csv', '');
      const filePath = path.join(BANDS_DIR, file);
      const content = await fs.readFile(filePath, 'utf-8');
      const songs = parseCSV(content);

      const meta = config[id] || { name: id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) };

      bands.push({
        id,
        name: meta.name,
        link: meta.link,
        songs,
      });
    }

    return bands.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error reading repertoire:', error);
    return [];
  }
}
