import { matchesSearchQuery } from "@/lib/search-match";
import { slugify } from "@/lib/utils";
import { TRADITIONAL_CHUTNEY_ENABLED } from "@/lib/features";

export type HymnFolder = {
  slug: string;
  title: string;
  description: string;
  /** Large cover on Folders list / folder detail — not a list thumbnail */
  cover_url?: string;
  /**
   * Explicit members for related-set folders (different songs).
   * When set, membership is only by this list (in this order).
   * When omitted, membership uses hymn-slug prefix matching
   * (e.g. every Hanuman Chalisa version).
   */
  member_slugs?: string[];
  search_aliases?: string[];
  /** Hidden from All Bhajans and everyday category lists. */
  omit_from_library?: boolean;
};

/**
 * Folders group multiple versions of the same hymn
 * (e.g. every Hanuman Chalisa recording), or a related set.
 */
export const HYMN_FOLDERS: HymnFolder[] = [
  {
    slug: "bhajan-party-mix",
    title: "Bhajan Party Mix",
    description:
      "Upbeat remixes and party-style bhajans (not the regular satsang versions). Open this folder — or Play all here — to hear them; they are skipped when you Play all from All Bhajans or a category.",
    cover_url: "/images/hanuman-chalisa-mix-gtvibez.png",
    member_slugs: [
      "hanuman-chalisa-mix",
      "bhajan-mawdness-gt-vibez",
      "bhajan-mawdness-2-gt-vibez",
      "munni-munni",
      "om-jai-jagdish-hare-remix",
      "om-namah-shivaya-mix-shreya-ghoshal",
      "shiva-aarti-remix",
      "bandow-charan-kamal-ragunandan-remix",
      "kahawa-se-aayo-bhagwane-xstatixz",
    ],
  },
  {
    slug: "chutney-style-bhajan",
    title: "Chutney Style Bhajan",
    description:
      "Indo-Caribbean baithak / chutney-style devotionals for satsang — Ram, Krishna, and more, from different singers. Starts with tracks from Ramdew Chaitoe’s The Star Melodies; more artists will be added.",
    cover_url: "/images/folders/chutney-style-bhajan/cover.jpg",
    search_aliases: ["chutney", "baithak", "chowtal", "chutney bhajan"],
    member_slugs: [
      "shyam-chabi",
      "ramji-ki-bhagiya-sam-boodram",
      "lalana-khoose-sam-boodram",
      "adjie-naath-kaise-arjun-ke-abhie-maan-ramdew-chaitoe",
      "bhaija-bharat-ghar-djawo-ramdew-chaitoe",
      "bhoel-bisar-mati-ramdew-chaitoe",
      "djagernath-poeri-ramdew-chaitoe",
      "gauri-puja-dropati",
      "ho-dja-ram-nam-ramdew-chaitoe",
      "kahawa-se-aayo-bhagwane-xstatixz",
      "kahawa-se-aaye-bhawani-rayendredoebe-kalpoe",
      "kanha-moerlie-bedja-ramdew-chaitoe",
      "koi-na-banai-ramdew-chaitoe",
      "mai-ramta-jogi-raam-ramdew-chaitoe",
      "nanda-baba-anand-yankaran",
      "oh-maro-maro-pichakari-babla-kanchan",
      "radha-kanhaiya-babla-kanchan",
      "chalo-re-sabhi-ram-se-mile-babla-kanchan",
      "bolo-jai-jai-bajrangi-rakesh-yankaran",
      "sona-sona-lagay-rakesh-yankaran",
      "rako-ladj-hamarie-ramdew-chaitoe",
      "nahi-chahiye-rang-mahal-dewindersingh-sewnath",
      "munni-munni",
      "phoolon-se-tum-hasna-seekho-eshwar-persaud",
      "karam-gati-taare-se-balgobinsingh-lalljee",
    ],
  },
  {
    slug: "funeral-memorial",
    title: "Funeral & Memorial",
    description:
      "Bhajans, prayers, and remembrance. Satya Ka Darshan by Devashish Ramdath sits here with the other songs kept for a funeral or a memorial.",
    cover_url: "/images/folders/funeral-memorial/cover.jpg",
    search_aliases: ["funeral", "memorial", "antyeshti", "remembrance", "satya ka darshan"],
    member_slugs: [
      "toot-gayi-hai-maala-devashish-ramdath",
      "aaj-suno-hum-geet-devashish-ramdath",
      "pinjare-ke-panchhi-devashish-ramdath",
      "koi-roye-koi-gaaye-devashish-ramdath",
      "aaj-andhere-mein-devashish-ramdath",
      "hamare-prabhu-avagun-devashish-ramdath",
      "your-karmic-story-devashish-ramdath",
      "god-is-standing-at-your-door-devashish-ramdath",
      "ek-din-hamay-bhi-jana-hai-devashish-ramdath",
      "hari-ho-ram-milan-devashish-ramdath",
      "aaye-bhi-akela-devashish-ramdath",
      "aaj-suno-hum-geet-shri-prakash-gossai",
      "mere-ke-panchi-pawan-sharma",
      "aaye-bhi-akela-boodram-holass",
      "he-prabhu-anand-data",
      "tu-kitni-achhi-hai-lata-mangeshkar",
      "aaj-andhay-ray-harry-panday",
      "aaj-andhere-mein-sanatan-dharm",
      "achutam-keshavam-ankit-batra",
      "prabhu-ka-naam-japo-mukesh",
      "shree-ramchandra-kripalu-bhajman-nitin-mukesh",
      "shree-ramchandra-kripalu-reeshabh-purohit",
      "mangalmurti-maruti-nandan-hariharan",
      "hey-mahaveer-mangal-murti-lovenish-khatri",
      "raghupati-raghav-rajaram-kedar-pandit",
      "raghupati-raghav-raja-ram-mahendra-kapoor",
      "mangal-bhawan-amangal-hari-jaspal-singh",
      "ek-din-hamay-bhi-jana-hai-sookdeo-sookraj",
      "jane-chale-jaatein-hain-rohid-chedie",
      "jai-raghunandan-jai-siyaram-mohammed-rafi",
      "rama-rama-raghurama-pb-srinivas",
      "shyam-teri-bansi-pukare-arati-mukherjee",
      "jyoti-bindu-parmatma-tulsi-bk",
      "nadiya-na-piye-mohammed-rafi",
      "jai-shri-ram-do-akshar-mohammed-rafi",
      "chal-ud-ja-re-panchhi-mohammed-rafi",
      "ek-pyar-ka-nagma-sanam",
      "ek-pyar-ka-nagma-lofi-sachin-gupta",
      "kya-hua-tera-wada-pranav-chandran",
      "yeh-dosti-rahul-jain",
      "tu-kitni-achhi-hai-neha-kakkar",
      "bada-natkhat-hai-lata-mangeshkar",
      "tere-jaisa-yaar-kahan-kishore-kumar",
      "zindagi-ka-safar-kishore-kumar",
      "kiya-hai-pyar-jise-jagjit-singh",
      "ae-malik-tere-bande-hum-lata-mangeshkar",
      "tujhe-sooraj-kahoon-ami-patel",
    ],
  },
  {
    slug: "hanuman-chalisa",
    title: "Hanuman Chalisa",
    description:
      "All versions of the Hanuman Chalisa — different singers, same prayer.",
    cover_url: "/images/folders/hanuman-chalisa/cover.jpg",
  },
  {
    slug: "garba",
    title: "Garba",
    description:
      "Navratri garba and timli. These stay in this folder and in the Navratri section — they are not everyday satsang bhajans.",
    cover_url: "/images/folders/garba/cover.jpg",
    search_aliases: ["garba", "dandiya", "timli", "navratri garba"],
    omit_from_library: true,
    member_slugs: [
      "fararar-eto-fare-re-kamlesh-barot",
      "mithe-ras-se-bharyo-kinjal-dave",
      "chogada-unplugged-darshan-raval",
      "chogada-darshan-raval",
      "kanudo-zilva-hendyo-geeta-rabari",
      "gori-tame-manda-lidha-mohi-raj-umesh-barot",
      "dakla-bandish-projekt",
      "moti-veraana-osman-mir",
      "dholida-gangubai-kathiawadi",
      "mor-bani-thanghat-kare",
      "radha-ne-shyam-mali-jashe",
      "vaagyo-re-dhol-hellaro",
      "garbe-ki-raat-rahul-vaidya",
      "nagada-sang-dhol-baaje",
      "shubhaarambh-kai-po-che",
      "kesariyo-aishwarya-majmudar",
      "gori-radha-ne-kalo-kaan-kirtidan-gadhvi",
      "karshan-bhagwan-chalya-aditya-gadhvi",
      "indhana-vinvaa-gayi-falguni-pathak",
      "zulan-morali-vagi-re-aditya-gadhvi",
      "halaji-tara-hath-vakhanu-aditya-gadhvi",
      "maar-to-mele-ishani-dave",
      "odhani-made-in-china",
      "sanedo-made-in-china",
      "khelo-khelo-re-bhavani-maa-geeta-rabari",
    ],
  },
  {
    slug: "mantras",
    title: "Mantras",
    description:
      "Short mantras for japa and satsang. These stay in All Bhajans as well.",
    cover_url: "/images/ekadantaya-vakratundaya-after-remix.jpg",
    search_aliases: ["mantra", "japa", "ganesh mantra"],
    member_slugs: [
      "ekadantaya-vakratundaya-after-remix",
      "vakratunda-mahakaya-anup-jalota",
    ],
  },
  {
    slug: "aarti",
    title: "Aarti",
    description:
      "Regular satsang aartis — Vishnu, Ganesh, Hanuman, Lakshmi, Ram, Durga, Shiva, and more. Party remixes stay in Bhajan Party Mix.",
    cover_url: "/images/aarti-folder-diya.png",
    member_slugs: [
      "om-jai-jagdish-hare-anuradha-paudwal",
      "om-jai-jagdish-hare-maanya-arora",
      "om-jai-jagdish-hare-hari-om-sharan",
      "om-jai-jagdish-hare-krishna-das",
      "om-jai-lakshmi-mata-prakash-gossai",
      "lakshmi-aarti-basdeo-jaikaran",
      "jai-he-mahalaxmi-maa-usha-mangeshkar",
      "hey-maha-laxmi-maa-usha-mangeshkar",
      "bhagwat-bhagwan-ki-hai-aarti-hemant-kumar",
      "lakshmi-maiya-utaren-teri-aarti-hari-om-sharan",
      "jai-lakshmi-kalyanji-maiya-nandini-sharan",
      "jai-ganesh-harry-panday",
      "jai-jai-aarti-sab-mil-gaven-hari-om-sharan",
      "aarti-kije-shri-raghuvar-ki-hari-om-sharan",
      "shree-hanuman-ji-ki-aarti-hariharan",
      "jay-adhyashakti-aarti-kinjal-dave",
      "jai-ambe-durge-maiya-hari-om-sharan",
      "mateshwari-jagdambike-nandini-sharan",
      "om-jai-shiv-shakti-hare-hari-om-sharan",
      "jai-shiva-omkara-krishna-das",
      "om-jai-jai-mahadev-harry-panday",
      "shiv-bhola-bhandari-he-hari-om-sharan",
      "aarti-kunj-bihari-ki-hariom-sharad",
    ],
  },
  {
    slug: "holi",
    title: "Holi",
    description:
      "Holi / Phagwah songs for the festival of colours — Indo-Caribbean chutney bhajans, classic Holi kirtan, and the film songs behind the Let's Play Holi remixes. The remixes stay in that album.",
    cover_url: "/images/folders/holi/cover.jpg",
    member_slugs: [
      "holi-khelai-raghuveera",
      "oh-maro-maro-pichakari-babla-kanchan",
      "radha-kanhaiya-babla-kanchan",
      "rang-dhal-ke-mohanwa-babla-kanchan",
      "rang-barse-silsila",
      "holi-khele-raghuveera-baghban",
      "holi-re-holi-paraya-dhan",
      "ang-se-ang-lagana-darr",
      "saat-rang-mein-aakhir-kyon",
      "aaj-na-chodenge-kati-patang",
      "holi-ke-din-sholay",
      "holi-aayi-re-kanhai-mother-india",
      "maro-bhar-bharke-pichkari-dhanwan",
      "holi-aayi-re-mashaal",
      "holiya-mein-ude-re-gulal-ila-arun",
    ],
  },
  {
    slug: "wedding",
    title: "Wedding",
    description:
      TRADITIONAL_CHUTNEY_ENABLED
        ? "Wedding bhajans and prayers. Chutney wedding songs and Dropati are each tagged separately inside this folder."
        : "Wedding bhajans and prayers.",
    cover_url: "/images/folders/wedding/cover.jpg",
    search_aliases: ["wedding", "shaadi", "matkorwa", "lawa", "sehra", "dropati", "paar karo", "pari karo"],
  },
  {
    slug: "birthday-songs",
    title: "Birthday & Blessings",
    description:
      "Evergreen birthday anthems, long life wishes (tu jiye hazaron saal), and parent blessings for children — sung for family satsang, birthdays, and naming ceremonies.",
    cover_url: "/images/folders/birthday-songs/cover.jpg",
    member_slugs: [
      "tera-aaj-janam-din",
      "baar-baar-din-yeh-aaye",
      "badhai-ho-badhai-janamdin-ki-lata-mangeshkar",
      "o-nanhe-se-farishte-mohammed-rafi",
      "tujhe-suraj-kahoon-ya-chanda-manna-dey",
      "shiva-hare-shri-prakash-gossai",
    ],
    search_aliases: ["birthday", "birthdays", "happy-birthday", "janamdin"],
  },
  {
    slug: "instrumentals-karaoke",
    title: "Instrumentals & Karaoke",
    description:
      "Instrumental and karaoke versions for singing along — not for All Bhajans Play all / shuffle. Open this folder (or the album) to play them.",
    cover_url: "/images/folders/instrumentals-karaoke.png",
    member_slugs: [
      "raghupati-raghav-rajaram-kedar-pandit",
      "shyam-teri-bansi-kedar-pandit",
      "payoji-maine-ram-ratan-kedar-pandit",
      "yashomati-maiyya-kedar-pandit",
      "allah-tero-naam-kedar-pandit",
      "om-jai-jagdish-hare-kedar-pandit",
      "jyot-se-jyot-kedar-pandit",
      "jaise-suraj-ki-garmi-kedar-pandit",
      "hum-ko-manki-shakti-kedar-pandit",
      "man-tarpat-hari-darshan-ko-aaj-kedar-pandit",
      "jaise-radha-ne-mala-japi-kedar-pandit",
      "o-palanhare-kedar-pandit",
      "aisi-laagi-lagan-kedar-pandit",
      "badi-der-bhai-nandlala-kedar-pandit",
      "ek-tu-hi-bharosa-kedar-pandit",
      "darshan-do-ghanshyam-kedar-pandit",
      "hey-ram-hey-ram-kedar-pandit",
      "jago-mohan-pyare-kedar-pandit",
      "main-to-aarti-utaroon-kedar-pandit",
      "o-duniya-ke-rakhwale-kedar-pandit",
      "teri-hai-zameen-tera-aasman-kedar-pandit",
      "brindaban-ka-krishna-kanhaiya-kedar-pandit",
      "yashoda-ka-nandlala-kedar-pandit",
      "chalo-bulawa-aaya-hai-kedar-pandit",
    ],
  },
];

// Only opt in folders named for a genre, occasion, or broad collection.
const INDEXABLE_FOLDER_SLUGS = new Set([
  "aarti",
  "bhajan-party-mix",
  "birthday-songs",
  "chutney-style-bhajan",
  "funeral-memorial",
  "garba",
  "holi",
  "instrumentals-karaoke",
  "mantras",
  "wedding",
]);

export function isIndexableFolder(folder: HymnFolder): boolean {
  return !folder.omit_from_library && INDEXABLE_FOLDER_SLUGS.has(folder.slug);
}

export function getFolder(slug: string): HymnFolder | null {
  return HYMN_FOLDERS.find((folder) => folder.slug === slug) ?? null;
}

/** Party / DJ remixes and instrumental karaoke — listed in the library, but skipped in All Bhajans & category Play all / shuffle. */
const PARTY_MIX_REGULAR_EXCEPTIONS = new Set([
  // Regular bhajan that also sits well in the party mix folder
  "munni-munni",
]);

const LIBRARY_QUEUE_SKIP_FOLDERS = [
  "bhajan-party-mix",
  "instrumentals-karaoke",
] as const;

function isMemberOfFolder(folderSlug: string, slug: string): boolean {
  return Boolean(getFolder(folderSlug)?.member_slugs?.includes(slug));
}

/** True for Bhajan Party Mix remixes (not instrumentals). */
export function isBhajanPartyMixTrack(slug: string): boolean {
  if (PARTY_MIX_REGULAR_EXCEPTIONS.has(slug)) return false;
  return isMemberOfFolder("bhajan-party-mix", slug);
}

/** True for instrumental / karaoke tracks (e.g. Kedar Pandit Bhakti CD). */
export function isInstrumentalKaraokeTrack(slug: string): boolean {
  return isMemberOfFolder("instrumentals-karaoke", slug);
}

/** True when a track should be skipped from library / category Play all & shuffle. */
/** Recordings that stay in a folder and are left out of All Bhajans. */
export const EVERYDAY_LIBRARY_SKIP_SLUGS = new Set([
  "shyam-chabi",
  "ramji-ki-bhagiya-sam-boodram",
  "lalana-khoose-sam-boodram",
  "nahi-chahiye-rang-mahal-dewindersingh-sewnath",
  "rang-dhal-ke-mohanwa-babla-kanchan",
  "rang-barse-silsila",
  "holi-khele-raghuveera-baghban",
  "holi-re-holi-paraya-dhan",
  "ang-se-ang-lagana-darr",
  "saat-rang-mein-aakhir-kyon",
  "aaj-na-chodenge-kati-patang",
  "holi-ke-din-sholay",
  "holi-aayi-re-kanhai-mother-india",
  "maro-bhar-bharke-pichkari-dhanwan",
  "holi-aayi-re-mashaal",
  "holiya-mein-ude-re-gulal-ila-arun",
]);

/**
 * Sad, slow, or funeral-specific recordings.
 * They stay on Funeral & Memorial, and off All Bhajans.
 * Everyday bhajans that are also sung at a funeral stay in both.
 */
export const FUNERAL_MOOD_SKIP_SLUGS = new Set([
  "toot-gayi-hai-maala-devashish-ramdath",
  "aaj-suno-hum-geet-devashish-ramdath",
  "pinjare-ke-panchhi-devashish-ramdath",
  "koi-roye-koi-gaaye-devashish-ramdath",
  "aaj-andhere-mein-devashish-ramdath",
  "hamare-prabhu-avagun-devashish-ramdath",
  "your-karmic-story-devashish-ramdath",
  "god-is-standing-at-your-door-devashish-ramdath",
  "ek-din-hamay-bhi-jana-hai-devashish-ramdath",
  "hari-ho-ram-milan-devashish-ramdath",
  "aaye-bhi-akela-devashish-ramdath",
  "aaj-andhere-mein-sanatan-dharm",
  "ek-din-hamay-bhi-jana-hai-sookdeo-sookraj",
  "jane-chale-jaatein-hain-rohid-chedie",
  "jyoti-bindu-parmatma-tulsi-bk",
  "nadiya-na-piye-mohammed-rafi",
  "chal-ud-ja-re-panchhi-mohammed-rafi",
  "ek-pyar-ka-nagma-sanam",
  "ek-pyar-ka-nagma-lofi-sachin-gupta",
  "kya-hua-tera-wada-pranav-chandran",
  "zindagi-ka-safar-kishore-kumar",
  "kiya-hai-pyar-jise-jagjit-singh",
  "ae-malik-tere-bande-hum-lata-mangeshkar",
  "mere-ke-panchi-pawan-sharma",
  "aaye-bhi-akela-boodram-holass",
  "aaj-suno-hum-geet-shri-prakash-gossai",
  "yeh-dosti-rahul-jain",
  "tu-kitni-achhi-hai-lata-mangeshkar",
  "tu-kitni-achhi-hai-neha-kakkar",
  "tere-jaisa-yaar-kahan-kishore-kumar",
  "tujhe-sooraj-kahoon-ami-patel",
]);

export function isKeptFromAllBhajans(slug: string): boolean {
  return FUNERAL_MOOD_SKIP_SLUGS.has(slug);
}

export function isLibraryQueueSkipTrack(slug: string): boolean {
  if (PARTY_MIX_REGULAR_EXCEPTIONS.has(slug)) return false;
  return LIBRARY_QUEUE_SKIP_FOLDERS.some((folderSlug) =>
    isMemberOfFolder(folderSlug, slug)
  );
}

export function bhajanBelongsToFolder(
  folderSlug: string,
  bhajan: { title: string; slug: string; alternate_title?: string | null }
): boolean {
  const folder = getFolder(folderSlug);
  if (!folder) return false;

  // Party remixes / instrumentals stay in their own folders only (unless listed)
  if (
    folderSlug !== "bhajan-party-mix" &&
    folderSlug !== "instrumentals-karaoke" &&
    isLibraryQueueSkipTrack(bhajan.slug) &&
    !folder.member_slugs?.includes(bhajan.slug)
  ) {
    return false;
  }

  if (folder.member_slugs?.length) {
    return folder.member_slugs.includes(bhajan.slug);
  }

  const slug = bhajan.slug.toLowerCase();
  const title = slugify(bhajan.title);
  const alt = slugify(bhajan.alternate_title ?? "");

  // Folder slug is the hymn key; versions use folder-slug or folder-slug-<artist>
  return (
    slug === folder.slug ||
    slug.startsWith(`${folder.slug}-`) ||
    title === folder.slug ||
    title.startsWith(`${folder.slug}-`) ||
    alt === folder.slug ||
    alt.startsWith(`${folder.slug}-`)
  );
}

export function foldersForBhajan(bhajan: {
  title: string;
  slug: string;
  alternate_title?: string | null;
}): HymnFolder[] {
  return HYMN_FOLDERS.filter((folder) =>
    bhajanBelongsToFolder(folder.slug, bhajan)
  );
}

export function folderForBhajan(bhajan: {
  title: string;
  slug: string;
  alternate_title?: string | null;
}): HymnFolder | null {
  const folders = foldersForBhajan(bhajan);
  return (
    folders.find((folder) => folder.slug !== "bhajan-party-mix") ??
    folders[0] ??
    null
  );
}

export function searchFolders(query: string): HymnFolder[] {
  const q = query.trim();
  if (!q) return [];
  return HYMN_FOLDERS.filter((folder) => {
    const haystack = [
      folder.title,
      folder.slug.replace(/-/g, " "),
      folder.description,
      ...(folder.search_aliases ?? []),
    ]
      .join("\n");
    return matchesSearchQuery(haystack, q);
  }).sort((a, b) =>
    a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
  );
}
