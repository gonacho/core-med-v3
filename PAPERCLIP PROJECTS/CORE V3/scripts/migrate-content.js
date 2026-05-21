#!/usr/bin/env node
/**
 * Phase 3 Content Migration Script
 * Reads YAML deliverables and merges into Astro content collection .md files
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DELIVERABLES_DIR = path.join(ROOT, 'content-deliverables');
const CONTENT_DIR = path.join(ROOT, 'project/src/content');

// ---------------------------------------------------------------------------
// Minimal YAML parser — handles the frontmatter YAML files (between --- markers)
// Uses a simple line-by-line approach for the fields we need
// ---------------------------------------------------------------------------

function parseYamlFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  // Strip leading/trailing ---
  const stripped = raw.replace(/^---\s*\n/, '').replace(/\n---\s*$/, '');

  try {
    // Use a simple recursive parser
    return parseYamlString(stripped);
  } catch (e) {
    console.error(`Error parsing ${filePath}:`, e.message);
    return {};
  }
}

function parseYamlString(text) {
  const lines = text.split('\n');
  return parseBlock(lines, 0, 0).value;
}

function parseBlock(lines, startIdx, baseIndent) {
  const result = {};
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trimEnd();

    // Skip empty lines
    if (trimmed.trim() === '') {
      i++;
      continue;
    }

    // Check indentation
    const indent = line.match(/^(\s*)/)[1].length;

    // If we've dedented past our base, stop
    if (indent < baseIndent) {
      return { value: result, nextIdx: i };
    }

    if (indent > baseIndent) {
      i++;
      continue;
    }

    // Comment line
    if (trimmed.trim().startsWith('#')) {
      i++;
      continue;
    }

    // List item at this level
    if (trimmed.trim().startsWith('- ')) {
      return parseList(lines, startIdx, baseIndent);
    }

    // Key: value line
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) {
      i++;
      continue;
    }

    const key = trimmed.slice(0, colonIdx).trim();
    const rest = trimmed.slice(colonIdx + 1);

    // Check for block scalar (| or |-)
    if (rest.trim() === '|' || rest.trim() === '|-') {
      const { text: blockText, nextIdx } = readBlockScalar(lines, i + 1, indent + 2);
      result[key] = blockText;
      i = nextIdx;
      continue;
    }

    // Check for block scalar (> or >-)
    if (rest.trim() === '>' || rest.trim() === '>-') {
      const { text: blockText, nextIdx } = readFoldedScalar(lines, i + 1, indent + 2);
      result[key] = blockText;
      i = nextIdx;
      continue;
    }

    const value = rest.trim();

    // Empty value — check next lines for nested content
    if (value === '' || value === 'null') {
      // Look ahead
      if (i + 1 < lines.length) {
        const nextLine = lines[i + 1];
        const nextIndent = nextLine.match(/^(\s*)/)[1].length;
        const nextTrimmed = nextLine.trim();

        if (nextIndent > indent) {
          if (nextTrimmed.startsWith('- ')) {
            // It's a list
            const { value: listVal, nextIdx } = parseList(lines, i + 1, nextIndent);
            result[key] = listVal;
            i = nextIdx;
            continue;
          } else {
            // It's a nested object
            const { value: objVal, nextIdx } = parseBlock(lines, i + 1, nextIndent);
            result[key] = objVal;
            i = nextIdx;
            continue;
          }
        }
      }
      result[key] = null;
      i++;
      continue;
    }

    // Parse scalar value
    result[key] = parseScalar(value);
    i++;
  }

  return { value: result, nextIdx: i };
}

function parseList(lines, startIdx, baseIndent) {
  const result = [];
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trimEnd();

    if (trimmed.trim() === '') {
      i++;
      continue;
    }

    if (trimmed.trim().startsWith('#')) {
      i++;
      continue;
    }

    const indent = line.match(/^(\s*)/)[1].length;

    if (indent < baseIndent) {
      return { value: result, nextIdx: i };
    }

    if (!trimmed.trim().startsWith('- ')) {
      if (indent <= baseIndent) {
        return { value: result, nextIdx: i };
      }
      i++;
      continue;
    }

    const itemContent = trimmed.trim().slice(2); // remove "- "

    if (itemContent === '' || itemContent === 'null') {
      // Multi-line list item
      if (i + 1 < lines.length) {
        const nextLine = lines[i + 1];
        const nextIndent = nextLine.match(/^(\s*)/)[1].length;
        if (nextIndent > indent) {
          const { value: objVal, nextIdx } = parseBlock(lines, i + 1, nextIndent);
          result.push(objVal);
          i = nextIdx;
          continue;
        }
      }
      result.push(null);
    } else if (itemContent.includes(':') && !itemContent.startsWith('"') && !itemContent.startsWith("'")) {
      // Inline object or key starting a block
      // Parse first key-value
      const fakeLines = [' '.repeat(indent + 2) + itemContent];
      // Also look ahead for more keys at the same indentation
      let j = i + 1;
      while (j < lines.length) {
        const nextLine = lines[j];
        if (nextLine.trim() === '' || nextLine.trim().startsWith('#')) {
          j++;
          continue;
        }
        const nextIndent = nextLine.match(/^(\s*)/)[1].length;
        if (nextIndent === indent + 2 && !nextLine.trim().startsWith('- ')) {
          fakeLines.push(nextLine);
          j++;
        } else if (nextIndent > indent + 2) {
          fakeLines.push(nextLine);
          j++;
        } else {
          break;
        }
      }
      const { value: objVal } = parseBlock(fakeLines, 0, indent + 2);
      result.push(objVal);
      i = j;
      continue;
    } else {
      result.push(parseScalar(itemContent));
    }

    i++;
  }

  return { value: result, nextIdx: i };
}

function readBlockScalar(lines, startIdx, minIndent) {
  let text = '';
  let i = startIdx;
  let actualIndent = -1;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trimEnd();

    if (trimmed === '') {
      text += '\n';
      i++;
      continue;
    }

    const indent = line.match(/^(\s*)/)[1].length;

    if (actualIndent === -1) {
      if (indent >= minIndent) {
        actualIndent = indent;
      } else {
        break;
      }
    }

    if (indent < actualIndent) {
      break;
    }

    text += line.slice(actualIndent) + '\n';
    i++;
  }

  return { text: text.replace(/\n+$/, '\n'), nextIdx: i };
}

function readFoldedScalar(lines, startIdx, minIndent) {
  const { text, nextIdx } = readBlockScalar(lines, startIdx, minIndent);
  return { text: text.replace(/\n/g, ' ').trim(), nextIdx };
}

function parseScalar(value) {
  // Quoted strings
  if ((value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1);
  }

  // Boolean
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null' || value === '~') return null;

  // Number
  if (/^-?\d+$/.test(value)) return parseInt(value, 10);
  if (/^-?\d+\.\d+$/.test(value)) return parseFloat(value);

  // Inline array
  if (value.startsWith('[')) {
    try {
      return JSON.parse(value);
    } catch (e) {}
  }

  return value;
}

// ---------------------------------------------------------------------------
// Content generation helpers
// ---------------------------------------------------------------------------

function sectionsToMarkdown(sections) {
  if (!sections || !Array.isArray(sections)) return '';

  let md = '';

  for (const section of sections) {
    if (!section) continue;

    // Skip empty heading+body sections
    const heading = section.heading || null;
    const body = section.body || section.content || '';
    const blocks = section.blocks || null;

    if (heading) {
      md += `\n## ${heading}\n\n`;
    }

    if (body && typeof body === 'string' && body.trim()) {
      md += body.trim() + '\n\n';
    }

    if (blocks && Array.isArray(blocks)) {
      for (const block of blocks) {
        if (block.heading) {
          md += `### ${block.heading}\n\n`;
        }
        if (block.content) {
          md += block.content.trim() + '\n\n';
        }
      }
    }
  }

  return md.trim();
}

function faqsToFrontmatter(faqArr) {
  if (!faqArr || !Array.isArray(faqArr)) return [];
  return faqArr
    .filter(f => f && (f.question || f.q) && (f.answer || f.a))
    .map(f => ({
      q: (f.question || f.q || '').replace(/"/g, '\\"').replace(/\n/g, ' '),
      a: (f.answer || f.a || '').replace(/"/g, '\\"').replace(/\n/g, ' ').trim(),
    }));
}

function yamlScalar(val) {
  if (val === null || val === undefined) return 'null';
  const str = String(val);
  // If it contains special chars, quote it
  if (str.includes(':') || str.includes('#') || str.includes('"') || str.includes("'") ||
      str.includes('\n') || str.startsWith(' ') || str.startsWith('-')) {
    return `"${str.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
  }
  return str;
}

function generateFrontmatter(obj) {
  let fm = '---\n';
  for (const [key, val] of Object.entries(obj)) {
    if (val === null || val === undefined) continue;

    if (Array.isArray(val)) {
      if (val.length === 0) {
        fm += `${key}: []\n`;
      } else if (typeof val[0] === 'object') {
        fm += `${key}:\n`;
        for (const item of val) {
          const entries = Object.entries(item);
          fm += `  - ${entries[0][0]}: ${yamlScalar(entries[0][1])}\n`;
          for (const [k, v] of entries.slice(1)) {
            fm += `    ${k}: ${yamlScalar(v)}\n`;
          }
        }
      } else {
        fm += `${key}:\n`;
        for (const item of val) {
          fm += `  - ${yamlScalar(item)}\n`;
        }
      }
    } else if (typeof val === 'object') {
      // Skip nested objects in frontmatter for simplicity
    } else if (typeof val === 'boolean') {
      fm += `${key}: ${val}\n`;
    } else {
      fm += `${key}: ${yamlScalar(String(val))}\n`;
    }
  }
  fm += '---\n';
  return fm;
}

// ---------------------------------------------------------------------------
// File mapping logic
// ---------------------------------------------------------------------------

function getContentFilePath(data, yamlFilename) {
  const pageType = data.page_type;
  const url = data.url || '';

  switch (pageType) {
    case 'service': {
      // URL like /occupational-medicine/owcp-doctor-kansas-city/
      const parts = url.replace(/^\//, '').replace(/\/$/, '').split('/');
      if (parts.length >= 2) {
        const catSlug = parts[0];
        const svcSlug = parts[1];
        return {
          dir: 'services',
          filename: `${catSlug}--${svcSlug}.md`,
          categorySlug: catSlug,
          slug: svcSlug,
        };
      }
      break;
    }
    case 'category': {
      // URL like /chiropractic/ or /occupational-medicine/
      const slug = url.replace(/^\//, '').replace(/\/$/, '');
      return {
        dir: 'categories',
        filename: `${slug}.md`,
        slug,
      };
    }
    case 'condition': {
      // URL like /conditions/back-pain/
      const parts = url.replace(/^\//, '').replace(/\/$/, '').split('/');
      const slug = parts[parts.length - 1];
      return {
        dir: 'conditions',
        filename: `${slug}.md`,
        slug,
      };
    }
    case 'provider': {
      // URL like /providers/dr-paul-doskey-md/
      const parts = url.replace(/^\//, '').replace(/\/$/, '').split('/');
      const slug = parts[parts.length - 1];
      return {
        dir: 'providers',
        filename: `${slug}.md`,
        slug,
      };
    }
    case 'providers_hub': {
      return {
        dir: 'providers',
        filename: 'providers-hub.md',
        slug: 'providers-hub',
        isHub: true,
      };
    }
    case 'conditions_hub': {
      return {
        dir: 'conditions',
        filename: 'conditions-hub.md',
        slug: 'conditions-hub',
        isHub: true,
      };
    }
    default:
      return null;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Main migration
// ---------------------------------------------------------------------------

const yamlFiles = fs.readdirSync(DELIVERABLES_DIR).filter(f => f.endsWith('.yaml'));

let processed = 0;
let created = 0;
let updated = 0;
let skipped = 0;
const errors = [];
const log = [];

for (const yamlFile of yamlFiles) {
  const yamlPath = path.join(DELIVERABLES_DIR, yamlFile);

  try {
    const data = parseYamlFile(yamlPath);

    if (!data.page_type) {
      log.push(`SKIP (no page_type): ${yamlFile}`);
      skipped++;
      continue;
    }

    // Skip homepage/about/contact — those are standalone pages
    if (['homepage', 'about', 'contact'].includes(data.page_type)) {
      log.push(`SKIP (standalone page, handled separately): ${yamlFile}`);
      skipped++;
      continue;
    }

    const mapping = getContentFilePath(data, yamlFile);
    if (!mapping) {
      log.push(`SKIP (no mapping): ${yamlFile} (page_type=${data.page_type})`);
      skipped++;
      continue;
    }

    const contentDir = path.join(CONTENT_DIR, mapping.dir);
    const targetPath = path.join(contentDir, mapping.filename);

    // Generate content based on page type
    let frontmatter = {};
    let body = '';

    const h1 = data.h1 || data.hero?.heading || data.hero?.headline || '';
    const heroSubheading = data.hero?.subheadline || data.hero?.subheading || '';
    const metaTitle = data.meta_title || '';
    const metaDescription = data.meta_description || '';
    const faqs = faqsToFrontmatter(data.faq || data.faqs || []);
    const sections = data.sections || [];

    switch (data.page_type) {
      case 'service': {
        frontmatter = {
          title: h1 || data.primary_keyword || mapping.slug,
          slug: mapping.slug,
          categorySlug: mapping.categorySlug,
          publishDate: data.publishDate || '2026-05-19',
          lastEdited: data.lastEdited || '2026-05-19',
          metaTitle,
          metaDescription,
          heroHeading: h1,
          heroSubheading,
          medicalSpecialty: data.medical_specialty || data.medicalSpecialty || '',
          schemaType: 'MedicalTherapy',
          indications: data.indications || [],
          faqs,
        };
        body = sectionsToMarkdown(sections);
        break;
      }
      case 'category': {
        frontmatter = {
          title: h1 || mapping.slug,
          slug: mapping.slug,
          publishDate: data.publishDate || '2026-05-19',
          lastEdited: data.lastEdited || '2026-05-19',
          metaTitle,
          metaDescription,
          heroHeading: h1,
          heroSubheading,
          gbpCategory: 'Medical center',
          faqs,
        };
        body = sectionsToMarkdown(sections);
        break;
      }
      case 'condition': {
        // treatment_services - extract slug strings from URL objects or use as-is
        const rawTreatmentServices = data.treatment_services ||
          data.schema_content_match?.treatment_services ||
          [];
        const treatmentServices = Array.isArray(rawTreatmentServices)
          ? rawTreatmentServices.map(item => {
              if (typeof item === 'string') return item;
              if (typeof item === 'object' && item.url) {
                // Extract slug from URL like /chiropractic/chiropractic-adjustment/
                const parts = String(item.url).replace(/^\//, '').replace(/\/$/, '').split('/');
                return parts[parts.length - 1];
              }
              return null;
            }).filter(Boolean)
          : [];
        frontmatter = {
          title: h1 || mapping.slug,
          slug: mapping.slug,
          publishDate: data.publishDate || '2026-05-19',
          lastEdited: data.lastEdited || '2026-05-19',
          metaTitle,
          metaDescription,
          heroHeading: h1,
          heroSubheading,
          treatmentServices,
          faqs,
        };
        body = sectionsToMarkdown(sections);
        break;
      }
      case 'provider': {
        const creds = data.provider_credentials || {};
        frontmatter = {
          title: h1 || data.primary_keyword || mapping.slug,
          slug: mapping.slug,
          publishDate: data.publishDate || '2026-05-19',
          lastEdited: data.lastEdited || '2026-05-19',
          metaTitle,
          metaDescription,
          fullName: h1 || '',
          credentials: (typeof creds === 'object' && !Array.isArray(creds)) ? (creds.degree || 'DC') : '',
          jobTitle: (data.hero?.subheading || '').split('|')[0]?.trim() || 'Provider',
          specialty: (data.medical_specialty || data.hero?.subheading || '').split('|')[0]?.trim() || '',
          image: `/images/providers/${mapping.slug}.jpg`,
          servicesPerformed: data.services_performed || [],
          knowsAbout: data.knows_about || [],
        };
        body = sectionsToMarkdown(sections);
        break;
      }
      case 'providers_hub':
      case 'conditions_hub': {
        frontmatter = {
          title: h1 || mapping.slug,
          slug: mapping.slug,
          publishDate: data.publishDate || '2026-05-19',
          lastEdited: data.lastEdited || '2026-05-19',
          metaTitle,
          metaDescription,
          heroHeading: h1,
          heroSubheading,
          faqs,
        };
        body = sectionsToMarkdown(sections);
        break;
      }
    }

    // Remove empty string values from frontmatter
    Object.keys(frontmatter).forEach(k => {
      if (frontmatter[k] === '') delete frontmatter[k];
      if (frontmatter[k] === null) delete frontmatter[k];
    });

    const fileContent = generateFrontmatter(frontmatter) + '\n' + (body || 'Content coming soon.') + '\n';

    const existed = fs.existsSync(targetPath);

    // Ensure directory exists
    if (!fs.existsSync(contentDir)) {
      fs.mkdirSync(contentDir, { recursive: true });
    }

    fs.writeFileSync(targetPath, fileContent, 'utf8');

    if (existed) {
      updated++;
      log.push(`UPDATED: ${mapping.dir}/${mapping.filename}`);
    } else {
      created++;
      log.push(`CREATED: ${mapping.dir}/${mapping.filename}`);
    }
    processed++;

  } catch (e) {
    errors.push({ file: yamlFile, error: e.message });
    console.error(`ERROR processing ${yamlFile}:`, e.message);
  }
}

console.log('\n=== Migration Complete ===');
console.log(`Processed: ${processed}`);
console.log(`Updated: ${updated}`);
console.log(`Created: ${created}`);
console.log(`Skipped: ${skipped}`);
console.log(`Errors: ${errors.length}`);
console.log('\nLog:');
log.forEach(l => console.log(' ', l));
if (errors.length > 0) {
  console.log('\nErrors:');
  errors.forEach(e => console.log(`  ${e.file}: ${e.error}`));
}
