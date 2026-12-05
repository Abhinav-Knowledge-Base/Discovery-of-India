import fs from 'node:fs';
import path from 'node:path';

export interface EpisodeMetadata {
  id: string;
  seasonNum: number;
  seasonSlug: string;
  seasonTitle: string;
  seasonDescription: string;
  seasonBadge: string;
  epNum: number;
  slug: string;
  filename: string;
  title: string;
  cleanTitle: string;
  logline: string;
  years: string;
  seasonField: string;
  beforeAfter: string;
  raw: string;
  wordCount: number;
  readingMinutes: number;
  imagePrompt: string;
  imageSrc: string | null;
  prevEpisode?: { seasonSlug: string; slug: string; title: string; epNum: number } | null;
  nextEpisode?: { seasonSlug: string; slug: string; title: string; epNum: number } | null;
}

export interface SeasonInfo {
  number: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  color: string;
  accent: string;
  icon: string;
  episodeCount: number;
  episodes: EpisodeMetadata[];
}

export const SEASONS_CONFIG: Record<string, { title: string; tagline: string; description: string; color: string; accent: string; icon: string }> = {
  'season-01': {
    title: 'Before Harappa',
    tagline: 'Palaeoenvironments, Rock Art, Foraging & Mehrgarh Villages',
    description: 'Palaeoenvironments, hominin traces in the Narmada and Soan valleys, Bhimbetka painted rock shelters, and early cultivation and pastoralism at Mehrgarh.',
    color: '#92400e',
    accent: '#d97706',
    icon: '🪨',
  },
  'season-02': {
    title: 'Indus Worlds',
    tagline: 'First Urbanism, Standardized Weights, Seals & Regional Continuity',
    description: 'Drains, weights, granaries, seals, and coastal ports at Harappa, Mohenjo-daro, Lothal, and Dholavira, followed by regional post-urban transformations.',
    color: '#0f766e',
    accent: '#14b8a6',
    icon: '🧱',
  },
  'season-03': {
    title: 'Vedic and Post-Harappan Worlds',
    tagline: 'Texts, Archaeology, Painted Grey Ware & Megalithic South',
    description: 'Holding apart textual composition, Swat archaeology, PGW pottery, iron technologies, Deccan agropastoralists, and megalithic monuments.',
    color: '#b45309',
    accent: '#f59e0b',
    icon: '🔥',
  },
  'season-04': {
    title: 'States and Questions',
    tagline: 'Sixteen Mahajanapadas, Upanishads, Buddha & Mahavira',
    description: 'Urban second urbanization along the Ganga, republican sanghas, Taxila, Upanishadic debates, the Buddhist Sangha, Jainism, and the rise of Magadha.',
    color: '#ca8a04',
    accent: '#eab308',
    icon: '☸️',
  },
  'season-05': {
    title: 'Mauryas',
    tagline: 'Imperial Scale, Arthashastra, Ashokan Edicts & Frontiers',
    description: 'Chandragupta, Kautilya’s Arthashastra, the Seleucid treaty, Bindusara, Ashoka’s Dhamma edicts, and the forest and maritime lands outside imperial cores.',
    color: '#15803d',
    accent: '#22c55e',
    icon: '🏛️',
  },
  'season-06': {
    title: 'Crossroads after Maurya',
    tagline: 'Indo-Greeks, Shakas, Kushans, Satavahanas & Sangam Coasts',
    description: 'Mobile empires, Gandharan and Mathuran sculpture, Kanishka, Satavahanas, early Tamil polities, and global Roman-Arabian Indian Ocean trade.',
    color: '#0284c7',
    accent: '#38bdf8',
    icon: '⛵',
  },
  'season-07': {
    title: 'Classical Parallel Worlds',
    tagline: 'Guptas, Vakatakas, Ajanta, Pallavas, Sanskrit & Science',
    description: 'Simultaneous classical lanes: Gupta land grants, Ajanta cave murals, Vakataka court poetry, early Pallavas, astronomy, medicine, and mathematics.',
    color: '#6366f1',
    accent: '#818cf8',
    icon: '🎨',
  },
  'season-08': {
    title: 'Regional Powers, 550–750',
    tagline: 'Harsha, Chalukyas, Pallavas, Kashmir, Gauda & Sindh',
    description: 'Kannauj under Harsha, Badami rock temples, Kanchipuram Pallavas, Karkota Kashmir, Kamarupa, early Sindh frontiers, and agrarian land grants.',
    color: '#7c3aed',
    accent: '#a78bfa',
    icon: '🛕',
  },
  'season-09': {
    title: 'Tripartite and Early Medieval Worlds',
    tagline: 'Palas, Nalanda, Pratiharas, Rashtrakutas & Vernacular Beginnings',
    description: 'Tripartite struggle for Kannauj, Buddhist monastic networks of Nalanda and Vikramashila, Rashtrakuta rock architecture, and vernacular regional languages.',
    color: '#9333ea',
    accent: '#c084fc',
    icon: '📜',
  },
  'season-10': {
    title: 'Southern and Oceanic Empires',
    tagline: 'Cholas, Pandyas, Hoysalas, Kakatiyas & Bay of Bengal World',
    description: 'Rajaraja, Rajendra’s naval expeditions, temple land economies, the Malabar spice trade, Kakatiya water reservoirs, and Bay of Bengal maritime networks.',
    color: '#0891b2',
    accent: '#22d3ee',
    icon: '🌊',
  },
  'season-11': {
    title: 'Northern Regional Kingdoms',
    tagline: 'Lineages, Ghazni, Ghur, Chahamanas & Making of Rajput Identity',
    description: 'Northwestern corridors, fortress kingdoms of Bundelkhand and Malwa, Prithviraj traditions tested against archaeology, and the formation of Rajput identity.',
    color: '#dc2626',
    accent: '#f87171',
    icon: '⚔️',
  },
  'season-12': {
    title: 'Delhi and Frontiers',
    tagline: 'Mamluks, Razia, Alauddin’s Markets, Tughluqs & Persianate City',
    description: 'The Delhi Sultanate institutions, Razia Sultan, revenue and market regulations, Mongol frontier defense, Sufi khanqahs, and regional fracturing.',
    color: '#b91c1c',
    accent: '#ef4444',
    icon: '🏰',
  },
  'season-13': {
    title: 'Regional States, 1350–1526',
    tagline: 'Vijayanagara, Bahmanis, Deccan Sultanates, Bengal & Ahom',
    description: 'The fifteenth century as a vibrant connected age: Vijayanagara’s hydraulic capital, Deccan sultanate courts, Bengal Sultanate architecture, and Ahom kingdoms.',
    color: '#c2410c',
    accent: '#fb923c',
    icon: '👑',
  },
  'season-14': {
    title: 'Devotion, Language and Social Worlds',
    tagline: 'Bhakti, Sants, Kabir, Ravidas, Nanak, Sufis & Women Poets',
    description: 'Vernacular devotional movements, anti-caste challenges of Ravidas and Kabir, Guru Nanak’s early Panth, Chaitanya, Sufi orders, and shared social sacred worlds.',
    color: '#eab308',
    accent: '#fde047',
    icon: '🪕',
  },
  'season-15': {
    title: 'Mughals and Parallel Powers',
    tagline: 'Babur, Akbar’s State, Mansabdari, Court & Maratha Frontiers',
    description: 'Agrarian empire, mansab and jagir administration, Rajput alliances, Jahangir and Nur Jahan, Shah Jahan, Shivaji and the Maratha state, and frontier wars.',
    color: '#15803d',
    accent: '#4ade80',
    icon: '💎',
  },
  'season-16': {
    title: 'Eighteenth Century and Company',
    tagline: 'Successor States, Maratha Confederacy, Mysore, Tipu & Plassey',
    description: 'Mughal successor states in Awadh, Bengal, and Hyderabad, Maratha expansion, Tipu Sultan’s fiscal-military state, and the East India Company’s rise to sovereignty.',
    color: '#475569',
    accent: '#94a3b8',
    icon: '⚖️',
  },
  'season-17': {
    title: 'Raj, Resistance and Nationalisms',
    tagline: 'Revenue Extraction, Famines, 1857, Social Revolution & Partition',
    description: 'Company and Crown extraction, Adivasi rebellions, 1857, Phule and Savitribai, Ambedkar and Periyar, Gandhi’s mass politics, and the tragedy of Partition.',
    color: '#d97706',
    accent: '#fbbf24',
    icon: '📢',
  },
  'season-18': {
    title: 'Constitution and Living Republic',
    tagline: 'Constituent Assembly, Linguistic States, Emergency & Living Republic',
    description: 'Constitution drafting, integration of princely states, linguistic federalism, wars, the Emergency, Mandal movements, economic liberalization, and 2026.',
    color: '#2563eb',
    accent: '#60a5fa',
    icon: '🇮🇳',
  },
};

let cachedEpisodes: EpisodeMetadata[] | null = null;

export function getAllEpisodes(): EpisodeMetadata[] {
  if (cachedEpisodes) return cachedEpisodes;

  const seasonsBase = path.resolve('..', 'seasons');
  if (!fs.existsSync(seasonsBase)) return [];

  const seasonSlugs = Object.keys(SEASONS_CONFIG).sort();
  const fileEntries: { seasonSlug: string; filename: string; filepath: string }[] = [];

  for (const seasonSlug of seasonSlugs) {
    const epDir = path.join(seasonsBase, seasonSlug, 'episodes');
    if (!fs.existsSync(epDir)) continue;
    for (const filename of fs.readdirSync(epDir)) {
      if (!/^(\d{1,3})\s+.+\.md$/.test(filename)) continue;
      fileEntries.push({
        seasonSlug,
        filename,
        filepath: path.join(epDir, filename),
      });
    }
  }

  fileEntries.sort((a, b) => {
    const numA = parseInt(a.filename.match(/^(\d{1,3})/)?.[1] || '0', 10);
    const numB = parseInt(b.filename.match(/^(\d{1,3})/)?.[1] || '0', 10);
    return numA - numB;
  });

  const episodes: EpisodeMetadata[] = [];

  for (const { seasonSlug, filename, filepath } of fileEntries) {
    const numMatch = filename.match(/^(\d{1,3})/);
    const epNum = numMatch ? parseInt(numMatch[1], 10) : 0;
    const seasonNum = parseInt(seasonSlug.replace('season-', ''), 10);
    const cfg = SEASONS_CONFIG[seasonSlug] || {
      title: `Season ${seasonNum}`,
      tagline: '',
      description: '',
      color: '#d97706',
      accent: '#fbbf24',
      icon: '📜',
    };

    const raw = fs.readFileSync(filepath, 'utf-8');

    // Title
    const titleMatch = raw.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : filename.replace(/\.md$/, '');
    const cleanTitle = title.replace(/^Ep\s+\d+\s*[—–-]\s*/i, '');

    // Slug: ep-01-land-before-names
    const namePart = filename.replace(/^(\d{1,3})\s+/, '').replace(/\.md$/, '');
    const slug = `ep-${String(epNum).padStart(2, '0')}-${namePart.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

    // Extract table fields
    const loglineMatch = raw.match(/\|\s*\*\*Logline\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const logline = loglineMatch ? loglineMatch[1].trim() : cleanTitle;

    const yearsMatch = raw.match(/\|\s*\*\*Years\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const years = yearsMatch ? yearsMatch[1].trim() : '';

    const beforeAfterMatch = raw.match(/\|\s*\*\*Before \/ after\*\*\s*\|\s*([^|\n]+?)\s*\|/);
    const beforeAfter = beforeAfterMatch ? beforeAfterMatch[1].trim() : '';

    const wordCount = raw.split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(3, Math.ceil(wordCount / 220));

    // Curated documentary cinematography prompt
    const imagePrompt = `Subcontinental historical documentary cinematography for "${cleanTitle}" (${years || 'Historical South Asia'}): authentic landscape and archaeological realism, natural monsoon light or granite temple dawn, 35mm film grain, museum-grade material textures of stone, bronze, palm leaf or paper, 16:9 composition.`;

    episodes.push({
      id: `${seasonSlug}/${slug}`,
      seasonNum,
      seasonSlug,
      seasonTitle: cfg.title,
      seasonDescription: cfg.description,
      seasonBadge: `Season ${seasonNum}`,
      epNum,
      slug,
      filename,
      title,
      cleanTitle,
      logline,
      years,
      seasonField: cfg.title,
      beforeAfter,
      raw,
      wordCount,
      readingMinutes,
      imagePrompt,
      imageSrc: null,
    });
  }

  // Prev / next pointers
  for (let i = 0; i < episodes.length; i++) {
    if (i > 0) {
      episodes[i].prevEpisode = {
        seasonSlug: episodes[i - 1].seasonSlug,
        slug: episodes[i - 1].slug,
        title: episodes[i - 1].title,
        epNum: episodes[i - 1].epNum,
      };
    }
    if (i < episodes.length - 1) {
      episodes[i].nextEpisode = {
        seasonSlug: episodes[i + 1].seasonSlug,
        slug: episodes[i + 1].slug,
        title: episodes[i + 1].title,
        epNum: episodes[i + 1].epNum,
      };
    }
  }

  cachedEpisodes = episodes;
  return episodes;
}

export function getAllSeasons(): SeasonInfo[] {
  const all = getAllEpisodes();
  const seasonSlugs = Object.keys(SEASONS_CONFIG);

  return seasonSlugs.map((slug) => {
    const cfg = SEASONS_CONFIG[slug];
    const eps = all.filter((e) => e.seasonSlug === slug);
    const sNum = parseInt(slug.replace('season-0', '').replace('season-', ''), 10);

    return {
      number: sNum,
      slug,
      title: cfg.title,
      tagline: cfg.tagline,
      description: cfg.description,
      color: cfg.color,
      accent: cfg.accent,
      icon: cfg.icon,
      episodeCount: eps.length,
      episodes: eps,
    };
  });
}

export function getSeason(slug: string): SeasonInfo | undefined {
  return getAllSeasons().find((s) => s.slug === slug);
}

export function getEpisode(seasonSlug: string, slug: string): EpisodeMetadata | undefined {
  return getAllEpisodes().find((e) => e.seasonSlug === seasonSlug && e.slug === slug);
}

export function getReadmeRaw(): string {
  const p = path.resolve('..', 'README.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getPathsRaw(): string {
  const p = path.resolve('..', 'SEASONS_AND_PATHS.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getTimelineRaw(): string {
  const p = path.resolve('..', 'TIMELINE_AND_MAP.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getCompanionMapRaw(): string {
  const p = path.resolve('..', 'COMPANION_MAP.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getArchivalIndexRaw(): string {
  const p = path.resolve('..', 'ARCHIVAL_INDEX.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getGuideRaw(): string {
  const p = path.resolve('..', 'PRODUCTION_GUIDE.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getSourcesRaw(): string {
  const p = path.resolve('..', 'SOURCE_CATALOG.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}

export function getFactcheckRaw(): string {
  const p = path.resolve('..', 'RIGHTS_AND_FACTCHECK.md');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf-8') : '';
}
