import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const BACKUP_DIR = path.join(ROOT, "image-backups");

const SKIP_FILES = new Set(["favicon.png", "apple-touch-icon.png"]);
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg"]);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function main() {
  const allFiles = await walk(PUBLIC_DIR);
  const targets = allFiles.filter((file) => {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file);
    return IMAGE_EXTS.has(ext) && !SKIP_FILES.has(base);
  });

  if (targets.length === 0) {
    console.log("No PNG/JPG images found in public/ to convert.");
    return;
  }

  let totalBefore = 0;
  let totalAfter = 0;

  for (const srcPath of targets) {
    const rel = path.relative(PUBLIC_DIR, srcPath);
    const parsed = path.parse(srcPath);
    const destWebp = path.join(parsed.dir, `${parsed.name}.webp`);
    const backupPath = path.join(BACKUP_DIR, rel);

    const beforeStat = await fs.stat(srcPath);
    totalBefore += beforeStat.size;

    await fs.mkdir(path.dirname(backupPath), { recursive: true });
    await fs.copyFile(srcPath, backupPath);

    await sharp(srcPath)
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(destWebp);

    const afterStat = await fs.stat(destWebp);
    totalAfter += afterStat.size;

    await fs.unlink(srcPath);

    console.log(
      `Converted ${rel} -> ${path.relative(PUBLIC_DIR, destWebp)} (${formatKB(beforeStat.size)} -> ${formatKB(afterStat.size)})`
    );
  }

  console.log(
    `\nDone! Total: ${formatKB(totalBefore)} -> ${formatKB(totalAfter)} (saved ${formatKB(totalBefore - totalAfter)}). Originals backed up in image-backups/.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
