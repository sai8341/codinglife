const fs = require('fs');
const path = require('path');

// Helper to recursively get all markdown files
function getFiles(dir, files = []) {
  const fileList = fs.readdirSync(dir);
  for (const file of fileList) {
    const name = `${dir}/${file}`;
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files);
    } else if (name.endsWith('.md') || name.endsWith('.mdx')) {
      files.push(name);
    }
  }
  return files;
}

// Generate a clean slug from the file path
function generateCleanSlug(filePath) {
  // Normalize slashes
  let relativePath = filePath.replace(/\\/g, '/');
  
  // Extract just the part after 'docs/'
  const match = relativePath.match(/docs\/(.+)$/);
  if (!match) return '/';
  
  relativePath = match[1];
  
  // Remove file extension
  relativePath = relativePath.replace(/\.mdx?$/, '');
  
  // Split by parts
  const parts = relativePath.split('/');
  
  // Clean parts by removing numbering (e.g. "01-core-java-basics" -> "core-java-basics")
  const cleanParts = parts.map(part => part.replace(/^\d+-/, ''));
  
  // If it's a README or index, we might want to map to just the directory slug
  if (cleanParts[cleanParts.length - 1] === 'README' || cleanParts[cleanParts.length - 1] === 'index') {
    cleanParts.pop();
  }
  
  return '/' + cleanParts.join('/');
}

function processFiles() {
  const docsDir = path.join(__dirname, '../docs');
  const files = getFiles(docsDir);

  let updatedCount = 0;

  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');

    // Basic check for frontmatter
    if (!content.startsWith('---')) return;

    // Match the frontmatter block
    const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatterMatch) return;

    let frontmatter = frontmatterMatch[1];
    const originalFrontmatterBlock = frontmatterMatch[0];
    const remainder = content.slice(originalFrontmatterBlock.length);

    // Skip if it already has <head> to prevent duplicates
    // We will replace existing <head> if it's there
    let contentWithoutHead = remainder;
    const existingHeadRegex = /^\s*<head>[\s\S]*?<\/head>\s*/i;
    if (existingHeadRegex.test(remainder)) {
      contentWithoutHead = remainder.replace(existingHeadRegex, '');
    }

    // Parse minimal attributes (title, description, slug)
    const titleMatch = frontmatter.match(/^title:\s*(.+)$/m);
    const descMatch = frontmatter.match(/^description:\s*(.+)$/m);
    const slugMatch = frontmatter.match(/^slug:\s*(.+)$/m);

    let title = titleMatch ? titleMatch[1].replace(/['"]/g, '').trim() : 'Java Tutorial';
    let description = descMatch ? descMatch[1].replace(/['"]/g, '').trim() : 'Learn Java from scratch with this comprehensive tutorial.';
    let slug = slugMatch ? slugMatch[1].replace(/['"]/g, '').trim() : null;

    let modifiedFrontmatter = frontmatter;

    if (!slug) {
      slug = generateCleanSlug(file);
      // Append slug to frontmatter
      modifiedFrontmatter += `\nslug: ${slug}`;
    }

    // Build JSON-LD
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": title,
      "description": description,
      "url": `https://codinglife.in${slug}`,
      "publisher": {
        "@type": "Organization",
        "name": "Coding Life",
        "logo": "https://codinglife.in/img/logo.jpg",
        "sameAs": [
          "https://www.instagram.com/codinglife.1",
          "https://www.youtube.com/@codinglife-one"
        ]
      }
    };

    const safeJsonString = JSON.stringify(jsonLd, null, 2).replace(/`/g, '\\`').replace(/\$/g, '\\$');
    const headBlock = `\n\n<head>\n  <script type="application/ld+json">\n    {\`${safeJsonString}\`}\n  </script>\n</head>\n`;

    // Reconstruct the file
    const newFileContent = `---
${modifiedFrontmatter}
---${headBlock}${contentWithoutHead.replace(/^\s+/, '\n')}`;

    if (newFileContent !== content) {
      fs.writeFileSync(file, newFileContent, 'utf8');
      updatedCount++;
      console.log(`Updated: ${file} (Slug: ${slug})`);
    }
  });

  console.log(`\nSuccess! Updated ${updatedCount} files.`);
}

processFiles();
