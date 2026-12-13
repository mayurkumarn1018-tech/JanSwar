import type { ComplaintLocation } from '../types/complaint';
import type { Language } from '../i18n/types';

/**
 * Clearly marked demonstration geographical hierarchy strictly for Karnataka.
 * Replace with verified Karnataka LGD (Local Government Directory) data when backend is integrated.
 */
export const IS_DEMO_GEO_DATA = true;

export interface DemoWard {
  id: string;
  nameKn: string;
  nameEn: string;
}

export interface DemoVillage {
  id: string;
  nameKn: string;
  nameEn: string;
  wards: DemoWard[];
}

export interface DemoGramPanchayat {
  id: string;
  nameKn: string;
  nameEn: string;
  villages: DemoVillage[];
}

export interface DemoTaluk {
  id: string;
  nameKn: string;
  nameEn: string;
  gramPanchayats: DemoGramPanchayat[];
}

export interface DemoDistrict {
  id: string;
  nameKn: string;
  nameEn: string;
  approxLat: number;
  approxLng: number;
  taluks: DemoTaluk[];
}

export const KARNATAKA_DEMO_DISTRICTS: DemoDistrict[] = [
  {
    id: 'mandya',
    nameKn: 'ಮಂಡ್ಯ',
    nameEn: 'Mandya',
    approxLat: 12.5218,
    approxLng: 76.8951,
    taluks: [
      {
        id: 'srirangapatna',
        nameKn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ',
        nameEn: 'Srirangapatna',
        gramPanchayats: [
          {
            id: 'arakere',
            nameKn: 'ಅರಕೆರೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Arakere Gram Panchayat',
            villages: [
              {
                id: 'arakere-v',
                nameKn: 'ಅರಕೆರೆ',
                nameEn: 'Arakere',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಬಸವೇಶ್ವರ ಬೀದಿ', nameEn: 'Ward 1 — Basaveshwara Street' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ಕೆರೆ ಏರಿ ಭಾಗ', nameEn: 'Ward 2 — Kere Eri Locality' },
                  { id: 'ward-3', nameKn: 'ವಾರ್ಡ್ ೩ — ಶಾಲಾ ಆವರಣ', nameEn: 'Ward 3 — School Locality' },
                ],
              },
              {
                id: 'kodiyala',
                nameKn: 'ಕೊಡಿಯಾಲ',
                nameEn: 'Kodiyala',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಮುಖ್ಯ ರಸ್ತೆ', nameEn: 'Ward 1 — Main Road' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ಹಳೆಯ ಬಡಾವಣೆ', nameEn: 'Ward 2 — Old Colony' },
                ],
              },
            ],
          },
          {
            id: 'palalli',
            nameKn: 'ಪಾಲಹಳ್ಳಿ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Palahalli Gram Panchayat',
            villages: [
              {
                id: 'palahalli-v',
                nameKn: 'ಪಾಲಹಳ್ಳಿ',
                nameEn: 'Palahalli',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ನದಿ ದಂಡೆ ಭಾಗ', nameEn: 'Ward 1 — Riverbank Locality' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ಮಧ್ಯ ಬೀದಿ', nameEn: 'Ward 2 — Center Street' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'maddur',
        nameKn: 'ಮದ್ದೂರು',
        nameEn: 'Maddur',
        gramPanchayats: [
          {
            id: 'koppa',
            nameKn: 'ಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Koppa Gram Panchayat',
            villages: [
              {
                id: 'koppa-v',
                nameKn: 'ಕೊಪ್ಪ',
                nameEn: 'Koppa',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಬಸ್ ನಿಲ್ದಾಣ ಭಾಗ', nameEn: 'Ward 1 — Bus Stand Area' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ಪೂರ್ವ ಬಡಾವಣೆ', nameEn: 'Ward 2 — East Locality' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'dharwad',
    nameKn: 'ಧಾರವಾಡ',
    nameEn: 'Dharwad',
    approxLat: 15.4589,
    approxLng: 75.0078,
    taluks: [
      {
        id: 'kalghatgi',
        nameKn: 'ಕಲಘಟಗಿ',
        nameEn: 'Kalghatgi',
        gramPanchayats: [
          {
            id: 'tumarikoppa',
            nameKn: 'ತುಮರಿಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Tumarikoppa Gram Panchayat',
            villages: [
              {
                id: 'tumarikoppa-v',
                nameKn: 'ತುಮರಿಕೊಪ್ಪ',
                nameEn: 'Tumarikoppa',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಅಂಗನವಾಡಿ ಭಾಗ', nameEn: 'Ward 1 — Anganwadi Locality' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ಉತ್ತರ ಬೀದಿ', nameEn: 'Ward 2 — North Street' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'navalgund',
        nameKn: 'ನವಲಗುಂದ',
        nameEn: 'Navalgund',
        gramPanchayats: [
          {
            id: 'morab',
            nameKn: 'ಮೊರಬ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Morab Gram Panchayat',
            villages: [
              {
                id: 'morab-v',
                nameKn: 'ಮೊರಬ',
                nameEn: 'Morab',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಕುಡಿಯುವ ನೀರಿನ ಟ್ಯಾಂಕ್ ಭಾಗ', nameEn: 'Ward 1 — Water Tank Area' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ರೈತ ಬೀದಿ', nameEn: 'Ward 2 — Farmers Street' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'udupi',
    nameKn: 'ಉಡುಪಿ',
    nameEn: 'Udupi',
    approxLat: 13.3409,
    approxLng: 74.7421,
    taluks: [
      {
        id: 'byndoor',
        nameKn: 'ಬೈಂದೂರು',
        nameEn: 'Byndoor',
        gramPanchayats: [
          {
            id: 'maravanthe',
            nameKn: 'ಮರವಂತೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Maravanthe Gram Panchayat',
            villages: [
              {
                id: 'maravanthe-v',
                nameKn: 'ಮರವಂತೆ',
                nameEn: 'Maravanthe',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಪಂಚಾಯಿತಿ ಆವರಣ', nameEn: 'Ward 1 — Panchayat Locality' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ಕಡಲ ತೀರ ಭಾಗ', nameEn: 'Ward 2 — Coastal Locality' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'karkala',
        nameKn: 'ಕಾರ್ಕಳ',
        nameEn: 'Karkala',
        gramPanchayats: [
          {
            id: 'bailoor',
            nameKn: 'ಬೈಲೂರು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Bailoor Gram Panchayat',
            villages: [
              {
                id: 'bailoor-v',
                nameKn: 'ಬೈಲೂರು',
                nameEn: 'Bailoor',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಪೇಟೆ ಭಾಗ', nameEn: 'Ward 1 — Market Area' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ತೋಟದ ಬೀದಿ', nameEn: 'Ward 2 — Plantation Lane' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'kalaburagi',
    nameKn: 'ಕಲಬುರಗಿ',
    nameEn: 'Kalaburagi',
    approxLat: 17.3297,
    approxLng: 76.8343,
    taluks: [
      {
        id: 'aland',
        nameKn: 'ಆಳಂದ',
        nameEn: 'Aland',
        gramPanchayats: [
          {
            id: 'khadak',
            nameKn: 'ಖಡಕ್ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
            nameEn: 'Khadak Gram Panchayat',
            villages: [
              {
                id: 'khadak-v',
                nameKn: 'ಖಡಕ್',
                nameEn: 'Khadak',
                wards: [
                  { id: 'ward-1', nameKn: 'ವಾರ್ಡ್ ೧ — ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಭಾಗ', nameEn: 'Ward 1 — Health Centre Area' },
                  { id: 'ward-2', nameKn: 'ವಾರ್ಡ್ ೨ — ದಕ್ಷಿಣ ಬೀದಿ', nameEn: 'Ward 2 — South Street' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export function createEmptyLocation(): ComplaintLocation {
  return {
    state: 'Karnataka',
    districtId: '',
    talukId: '',
    gramPanchayatId: '',
    villageId: '',
    wardId: '',
    landmark: '',
    locationSource: 'manual',
  };
}

/**
 * Estimates the closest demonstration Karnataka district/GP from GPS coordinates
 * purely as an assistive starting suggestion; citizen must still confirm or correct it.
 */
export function suggestDemoLocationFromCoords(
  lat: number,
  lng: number
): Omit<ComplaintLocation, 'landmark' | 'gpsCoordinates' | 'locationSource'> {
  let nearest = KARNATAKA_DEMO_DISTRICTS[0];
  let minDistance = Number.POSITIVE_INFINITY;

  for (const district of KARNATAKA_DEMO_DISTRICTS) {
    const dLat = district.approxLat - lat;
    const dLng = district.approxLng - lng;
    const dist = dLat * dLat + dLng * dLng;
    if (dist < minDistance) {
      minDistance = dist;
      nearest = district;
    }
  }

  const taluk = nearest.taluks[0];
  const gp = taluk.gramPanchayats[0];
  const village = gp.villages[0];
  const ward = village.wards[0];

  return {
    state: 'Karnataka',
    districtId: nearest.id,
    talukId: taluk.id,
    gramPanchayatId: gp.id,
    villageId: village.id,
    wardId: ward.id,
  };
}

export function isLocationComplete(location: ComplaintLocation): boolean {
  return Boolean(
    location.districtId &&
      location.talukId &&
      location.gramPanchayatId &&
      location.villageId &&
      location.wardId
  );
}

export function formatLocationHierarchy(
  location: ComplaintLocation,
  language: Language
): string {
  const district = KARNATAKA_DEMO_DISTRICTS.find((d) => d.id === location.districtId);
  const taluk = district?.taluks.find((t) => t.id === location.talukId);
  const gp = taluk?.gramPanchayats.find((g) => g.id === location.gramPanchayatId);
  const village = gp?.villages.find((v) => v.id === location.villageId);
  const ward = village?.wards.find((w) => w.id === location.wardId);

  const pick = (item?: { nameKn: string; nameEn: string }) =>
    item ? (language === 'kn' ? item.nameKn : item.nameEn) : '';

  const parts = [
    language === 'kn' ? 'ಕರ್ನಾಟಕ' : 'Karnataka',
    pick(district),
    pick(taluk),
    pick(gp),
    pick(village),
    pick(ward),
  ].filter(Boolean);

  return parts.join(' → ');
}

export function getLocationParts(location: ComplaintLocation) {
  const district = KARNATAKA_DEMO_DISTRICTS.find((d) => d.id === location.districtId);
  const taluk = district?.taluks.find((t) => t.id === location.talukId);
  const gp = taluk?.gramPanchayats.find((g) => g.id === location.gramPanchayatId);
  const village = gp?.villages.find((v) => v.id === location.villageId);

  return {
    districtNameKn: district?.nameKn ?? 'ಕರ್ನಾಟಕ',
    districtNameEn: district?.nameEn ?? 'Karnataka',
    gramPanchayatNameKn: gp?.nameKn ?? 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: gp?.nameEn ?? 'Gram Panchayat',
    villageNameKn: village?.nameKn ?? 'ಗ್ರಾಮ',
    villageNameEn: village?.nameEn ?? 'Village',
  };
}
