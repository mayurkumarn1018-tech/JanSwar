import {
  formatLocationHierarchy as formatLegacyLocationHierarchy,
  getLocationParts as getLegacyLocationParts,
  KARNATAKA_DEMO_DISTRICTS,
} from '../data/karnatakaDemoLocations';
import districtsRaw from '../data/karnataka/districts.json';
import taluksRaw from '../data/karnataka/taluks.json';
import type { Language } from '../i18n/types';
import type { ComplaintLocation } from '../types/complaint';

export const UNMAPPED_GP_ID = '__UNMAPPED__';

export interface LgdDistrict {
  districtCode: string;
  nameEnglish: string;
  nameLocal: string;
}

export interface LgdTaluk {
  districtCode: string;
  districtNameEnglish: string;
  talukCode: string;
  nameEnglish: string;
  nameLocal: string;
}

export interface LgdGramPanchayat {
  gramPanchayatCode: string;
  talukCode: string;
  districtCode: string;
  nameEnglish: string;
  nameLocal: string;
}

export interface LgdVillage {
  villageCode: string;
  districtCode: string;
  talukCode: string;
  gramPanchayatCode: string | null;
  nameEnglish: string;
  nameLocal: string;
}

interface RawLocationRow {
  stateCode?: string | null;
  stateNameEnglish?: string | null;
  districtCode?: string | null;
  districtNameEnglish?: string | null;
  talukCode?: string | null;
  talukNameEnglish?: string | null;
  gramPanchayatCode?: string | null;
  gramPanchayatNameEnglish?: string | null;
  gramPanchayatNameLocal?: string | null;
  villageCode?: string | null;
  villageNameEnglish?: string | null;
  villageNameLocal?: string | null;
}

function cleanText(val: unknown): string {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed || trimmed.toLowerCase() === 'nan' || trimmed.toLowerCase() === 'null') {
    return '';
  }
  return trimmed;
}

function cleanCode(val: unknown): string | null {
  const s = cleanText(val);
  return s || null;
}

function pickLocalizedName(
  nameLocal: string,
  nameEnglish: string,
  language: Language
): string {
  if (language === 'kn') {
    const trimmedLocal = nameLocal.trim();
    const hasNonAscii = /[^\x00-\x7F]/.test(trimmedLocal);
    if (trimmedLocal && hasNonAscii) {
      return trimmedLocal;
    }
    return nameEnglish || trimmedLocal;
  }
  return nameEnglish || nameLocal;
}

// Synchronous District & Taluk indices (31 districts, 240 taluks — ~44KB total).
const districtsList: LgdDistrict[] = (() => {
  const map = new Map<string, LgdDistrict>();
  for (const row of districtsRaw as Array<Record<string, unknown>>) {
    const code = cleanCode(row.districtCode);
    if (!code || map.has(code)) continue;
    map.set(code, {
      districtCode: code,
      nameEnglish: cleanText(row.nameEnglish) || code,
      nameLocal: cleanText(row.nameLocal),
    });
  }
  return Array.from(map.values()).sort((a, b) =>
    a.nameEnglish.localeCompare(b.nameEnglish)
  );
})();

const districtByCode = new Map<string, LgdDistrict>(
  districtsList.map((d) => [d.districtCode, d])
);

const taluksList: LgdTaluk[] = (() => {
  const map = new Map<string, LgdTaluk>();
  for (const row of taluksRaw as Array<Record<string, unknown>>) {
    const talukCode = cleanCode(row.talukCode);
    const districtCode = cleanCode(row.districtCode);
    if (!talukCode || !districtCode || map.has(talukCode)) continue;
    map.set(talukCode, {
      districtCode,
      districtNameEnglish: cleanText(row.districtNameEnglish),
      talukCode,
      nameEnglish: cleanText(row.nameEnglish) || talukCode,
      nameLocal: cleanText(row.nameLocal),
    });
  }
  return Array.from(map.values()).sort((a, b) =>
    a.nameEnglish.localeCompare(b.nameEnglish)
  );
})();

const talukByCode = new Map<string, LgdTaluk>(
  taluksList.map((t) => [t.talukCode, t])
);

const taluksByDistrict = new Map<string, LgdTaluk[]>();
for (const taluk of taluksList) {
  const arr = taluksByDistrict.get(taluk.districtCode) ?? [];
  arr.push(taluk);
  taluksByDistrict.set(taluk.districtCode, arr);
}

// Lazy-loaded Gram Panchayat & Village indices built from normalized locations.json (30,777 unique villages, 5,954 GPs).
interface LocationsIndex {
  gpByKey: Map<string, LgdGramPanchayat>;
  gpByCode: Map<string, LgdGramPanchayat>;
  gpsByTaluk: Map<string, LgdGramPanchayat[]>;
  villageByCode: Map<string, LgdVillage>;
  villagesByTalukAndGp: Map<string, LgdVillage[]>;
  unmappedCountByTaluk: Map<string, number>;
  stats: {
    districts: number;
    taluks: number;
    gramPanchayats: number;
    villages: number;
    unmappedVillages: number;
  };
}

let cachedIndex: LocationsIndex | null = null;
let loadingPromise: Promise<LocationsIndex> | null = null;

function buildLocationsIndex(rows: RawLocationRow[]): LocationsIndex {
  const gpByKey = new Map<string, LgdGramPanchayat>();
  const gpByCode = new Map<string, LgdGramPanchayat>();
  const gpsByTaluk = new Map<string, LgdGramPanchayat[]>();
  const villageByCode = new Map<string, LgdVillage>();
  const villagesByTalukAndGp = new Map<string, LgdVillage[]>();
  const unmappedCountByTaluk = new Map<string, number>();
  let unmappedVillages = 0;

  for (const row of rows) {
    const districtCode = cleanCode(row.districtCode);
    const talukCode = cleanCode(row.talukCode);
    const villageCode = cleanCode(row.villageCode);
    if (!districtCode || !talukCode || !villageCode) continue;

    // Deduplicate strictly by villageCode, retaining the first source row per validation report.
    if (villageByCode.has(villageCode)) continue;

    const gpCode = cleanCode(row.gramPanchayatCode);
    const gpNameEn = cleanText(row.gramPanchayatNameEnglish);
    const gpNameKn = cleanText(row.gramPanchayatNameLocal);

    if (gpCode) {
      const talukGpKey = `${talukCode}::${gpCode}`;
      if (!gpByKey.has(talukGpKey)) {
        const gpObj: LgdGramPanchayat = {
          gramPanchayatCode: gpCode,
          talukCode,
          districtCode,
          nameEnglish: gpNameEn || gpCode,
          nameLocal: gpNameKn,
        };
        gpByKey.set(talukGpKey, gpObj);
        if (!gpByCode.has(gpCode)) {
          gpByCode.set(gpCode, gpObj);
        }
        const list = gpsByTaluk.get(talukCode) ?? [];
        list.push(gpObj);
        gpsByTaluk.set(talukCode, list);
      }
    } else {
      unmappedVillages += 1;
      unmappedCountByTaluk.set(talukCode, (unmappedCountByTaluk.get(talukCode) ?? 0) + 1);
    }

    const villageObj: LgdVillage = {
      villageCode,
      districtCode,
      talukCode,
      gramPanchayatCode: gpCode,
      nameEnglish: cleanText(row.villageNameEnglish) || villageCode,
      nameLocal: cleanText(row.villageNameLocal),
    };
    villageByCode.set(villageCode, villageObj);

    const bucketKey = `${talukCode}::${gpCode ?? UNMAPPED_GP_ID}`;
    const vList = villagesByTalukAndGp.get(bucketKey) ?? [];
    vList.push(villageObj);
    villagesByTalukAndGp.set(bucketKey, vList);
  }

  for (const [k, list] of gpsByTaluk.entries()) {
    list.sort((a, b) => a.nameEnglish.localeCompare(b.nameEnglish));
    gpsByTaluk.set(k, list);
  }

  for (const [k, list] of villagesByTalukAndGp.entries()) {
    list.sort((a, b) => a.nameEnglish.localeCompare(b.nameEnglish));
    villagesByTalukAndGp.set(k, list);
  }

  return {
    gpByKey,
    gpByCode,
    gpsByTaluk,
    villageByCode,
    villagesByTalukAndGp,
    unmappedCountByTaluk,
    stats: {
      districts: districtsList.length,
      taluks: taluksList.length,
      gramPanchayats: gpByCode.size,
      villages: villageByCode.size,
      unmappedVillages,
    },
  };
}

async function fetchNormalizedLocationsJson(): Promise<RawLocationRow[]> {
  const url = '/data/karnataka/locations.json';

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open('janswar-lgd-v1');
      const cached = await cache.match(url);
      if (cached) {
        return (await cached.json()) as RawLocationRow[];
      }
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP_${response.status}`);
      }
      const responseForCache = response.clone();
      const data = (await response.json()) as RawLocationRow[];
      try {
        await cache.put(url, responseForCache);
      } catch {
        // Ignore Cache API quota errors so a 13.7 MB response is not fetched twice.
      }
      return data;
    } catch {
      // Fall through to direct fetch if Cache API open/match fails (e.g., private mode).
    }
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`FAILED_TO_LOAD_LGD_${response.status}`);
  }
  return (await response.json()) as RawLocationRow[];
}

export async function ensureLgdLocationsLoaded(): Promise<LocationsIndex | null> {
  if (cachedIndex) return cachedIndex;
  if (!loadingPromise) {
    loadingPromise = fetchNormalizedLocationsJson()
      .then((rows) => {
        cachedIndex = buildLocationsIndex(rows);
        return cachedIndex;
      })
      .catch((err) => {
        loadingPromise = null;
        throw err;
      });
  }
  try {
    return await loadingPromise;
  } catch {
    return null;
  }
}

export function isLgdLocationsLoaded(): boolean {
  return cachedIndex !== null;
}

export function getLgdDistricts(): LgdDistrict[] {
  return districtsList;
}

export function getLgdTaluksForDistrict(districtCode: string): LgdTaluk[] {
  if (!districtCode) return [];
  return taluksByDistrict.get(districtCode) ?? [];
}

export function getLgdGramPanchayatsForTaluk(talukCode: string): {
  panchayats: LgdGramPanchayat[];
  unmappedVillageCount: number;
} {
  if (!talukCode || !cachedIndex) {
    return { panchayats: [], unmappedVillageCount: 0 };
  }
  return {
    panchayats: cachedIndex.gpsByTaluk.get(talukCode) ?? [],
    unmappedVillageCount: cachedIndex.unmappedCountByTaluk.get(talukCode) ?? 0,
  };
}

export function getLgdVillagesForSelection(
  talukCode: string,
  gramPanchayatCode: string
): LgdVillage[] {
  if (!talukCode || !gramPanchayatCode || !cachedIndex) return [];
  return cachedIndex.villagesByTalukAndGp.get(`${talukCode}::${gramPanchayatCode}`) ?? [];
}

export function getLgdDatasetStats() {
  return (
    cachedIndex?.stats ?? {
      districts: districtsList.length,
      taluks: taluksList.length,
      gramPanchayats: 0,
      villages: 0,
      unmappedVillages: 0,
    }
  );
}

function isLegacyDemoDistrictId(districtId: string): boolean {
  return KARNATAKA_DEMO_DISTRICTS.some((d) => d.id === districtId);
}

export function isLgdLocationComplete(location: ComplaintLocation): boolean {
  return Boolean(
    location.districtId &&
      location.talukId &&
      location.gramPanchayatId &&
      location.villageId
  );
}

export function formatLgdLocationHierarchy(
  location: ComplaintLocation,
  language: Language
): string {
  if (isLegacyDemoDistrictId(location.districtId)) {
    return formatLegacyLocationHierarchy(location, language);
  }

  const district = districtByCode.get(location.districtId);
  const taluk = talukByCode.get(location.talukId);
  const gp =
    location.gramPanchayatId === UNMAPPED_GP_ID
      ? null
      : cachedIndex?.gpByKey.get(`${location.talukId}::${location.gramPanchayatId}`) ??
        cachedIndex?.gpByCode.get(location.gramPanchayatId);
  const village = cachedIndex?.villageByCode.get(location.villageId);

  const gpLabel =
    location.gramPanchayatId === UNMAPPED_GP_ID
      ? language === 'kn'
        ? 'ಪಂಚಾಯಿತಿ ನಕ್ಷೆ ಇಲ್ಲದ ಗ್ರಾಮಗಳು'
        : 'Unmapped GP Villages'
      : gp
      ? pickLocalizedName(gp.nameLocal, gp.nameEnglish, language)
      : location.gramPanchayatId;

  const parts = [
    language === 'kn' ? 'ಕರ್ನಾಟಕ' : 'Karnataka',
    district ? pickLocalizedName(district.nameLocal, district.nameEnglish, language) : location.districtId,
    taluk ? pickLocalizedName(taluk.nameLocal, taluk.nameEnglish, language) : location.talukId,
    gpLabel,
    village ? pickLocalizedName(village.nameLocal, village.nameEnglish, language) : location.villageId,
    location.wardId.trim(),
  ].filter(Boolean);

  return parts.join(' → ');
}

export function getLgdLocationParts(location: ComplaintLocation) {
  if (isLegacyDemoDistrictId(location.districtId)) {
    return getLegacyLocationParts(location);
  }

  const district = districtByCode.get(location.districtId);
  const gp =
    location.gramPanchayatId === UNMAPPED_GP_ID
      ? null
      : cachedIndex?.gpByKey.get(`${location.talukId}::${location.gramPanchayatId}`) ??
        cachedIndex?.gpByCode.get(location.gramPanchayatId);
  const village = cachedIndex?.villageByCode.get(location.villageId);

  return {
    districtNameKn: district ? district.nameLocal || district.nameEnglish : 'ಕರ್ನಾಟಕ',
    districtNameEn: district ? district.nameEnglish : 'Karnataka',
    gramPanchayatNameKn:
      location.gramPanchayatId === UNMAPPED_GP_ID
        ? 'ಪಂಚಾಯಿತಿ ನಕ್ಷೆ ಲಭ್ಯವಿಲ್ಲ'
        : gp
        ? gp.nameLocal || gp.nameEnglish
        : 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn:
      location.gramPanchayatId === UNMAPPED_GP_ID
        ? 'Unmapped Village Panchayat'
        : gp
        ? gp.nameEnglish
        : 'Gram Panchayat',
    villageNameKn: village ? village.nameLocal || village.nameEnglish : 'ಗ್ರಾಮ',
    villageNameEn: village ? village.nameEnglish : 'Village',
  };
}
