const fs = require('fs');
const path = require('path');

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  let iterations = 0;

  // Iteratively move props into sx
  while (iterations < 10) {
    iterations++;
    let prev = content;

    // Move textAlign="..." into sx
    content = content.replace(
      /(<Typography\b[^>]*?)\s+textAlign="([^"]+)"([^>]*?)>/g,
      (m, before, val, after) => {
        if (after.includes('sx={{')) {
          return `${before}${after.replace('sx={{', `sx={{ textAlign: '${val}',`)}>`
        }
        return `${before}${after} sx={{ textAlign: '${val}' }}>`;
      }
    );

    // Move color="..." into sx (but NOT color="primary", "secondary", "error" etc which are valid)
    content = content.replace(
      /(<Typography\b[^>]*?)\s+color="(text\.[a-z]+)"([^>]*?)>/g,
      (m, before, val, after) => {
        if (after.includes('sx={{')) {
          return `${before}${after.replace('sx={{', `sx={{ color: '${val}',`)}>`
        }
        return `${before}${after} sx={{ color: '${val}' }}>`;
      }
    );

    // Move noWrap into sx
    content = content.replace(
      /(<Typography\b[^>]*?)\s+noWrap([^>]*?)>/g,
      (m, before, after) => {
        if (after.includes('sx={{')) {
          return `${before}${after.replace('sx={{', `sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',`)}>`
        }
        return `${before}${after} sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>`;
      }
    );

    // Move lineHeight={...} into sx  
    content = content.replace(
      /(<Typography\b[^>]*?)\s+lineHeight=\{([^}]+)\}([^>]*?)>/g,
      (m, before, val, after) => {
        if (after.includes('sx={{')) {
          return `${before}${after.replace('sx={{', `sx={{ lineHeight: ${val},`)}>`
        }
        return `${before}${after} sx={{ lineHeight: ${val} }}>`;
      }
    );

    if (content === prev) break;
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed:', filePath);
  }
}

function walkDir(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) walkDir(full);
    else if (f.endsWith('.tsx')) fixFile(full);
  }
}

walkDir('app');
console.log('Done');
