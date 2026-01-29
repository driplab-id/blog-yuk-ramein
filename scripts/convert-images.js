import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, extname } from 'path';

const SUPPORTED_FORMATS = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.webp'];
const PUBLIC_DIR = './public';

async function convertToWebp(inputPath, outputPath, quality = 80) {
  try {
    await sharp(inputPath)
      .webp({ quality })
      .toFile(outputPath);
    console.log(`✓ Converted: ${inputPath} → ${outputPath}`);
  } catch (error) {
    console.error(`✗ Error converting ${inputPath}:`, error.message);
  }
}

async function findImages(dir) {
  const files = [];
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    
    if (entry.isDirectory()) {
      const subFiles = await findImages(fullPath);
      files.push(...subFiles);
    } else {
      const ext = extname(entry.name).toLowerCase();
      if (SUPPORTED_FORMATS.includes(ext)) {
        files.push(fullPath);
      }
    }
  }
  
  return files;
}

async function main() {
  console.log('🔍 Finding images in public/...');
  const images = await findImages(PUBLIC_DIR);
  
  if (images.length === 0) {
    console.log('No images found to convert.');
    return;
  }

  console.log(`Found ${images.length} image(s). Converting to WebP...`);
  
  for (const imagePath of images) {
    const outputPath = imagePath.replace(/\.[^.]+$/, '.webp');
    await convertToWebp(imagePath, outputPath);
  }

  console.log('✅ Conversion complete!');
}

main().catch(console.error);
