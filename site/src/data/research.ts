import type { MarkdownInstance } from 'astro';

type ReportMeta = { title: string; group: string; order: number };
const sources = import.meta.glob<MarkdownInstance<ReportMeta>>('../research/trading/*.md', { eager: true });
export const groups = [
  'Discovery and market evidence',
  'Competitive research',
  'Architecture and interaction',
  'Visual and bilingual design',
  'Validation and outcomes',
];
export const reports = Object.entries(sources).map(([path, doc]) => ({
  ...doc.frontmatter,
  slug: path.split('/').pop()!.replace(/\.md$/, ''),
  Content: doc.Content,
})).sort((a,b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.order - b.order);
