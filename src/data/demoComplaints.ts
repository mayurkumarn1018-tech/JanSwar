import type {
  ComplaintAssignment,
  ComplaintSeverity,
  TrackedComplaintRecord,
} from '../types/complaint';

/**
 * Clearly marked demonstration complaint records shared across Citizen Tracking,
 * Panchayat Portal, and Journalist Portal views.
 * These are NOT live government or Gram Panchayat records.
 */
export const IS_DEMO_TRACKING_DATA = true;

export interface DemoSeedMetadata {
  severity: ComplaintSeverity;
  districtKn: string;
  districtEn: string;
  villageNameKn: string;
  villageNameEn: string;
  gramPanchayatNameKn: string;
  gramPanchayatNameEn: string;
  citizenDescriptionKn: string;
  citizenDescriptionEn: string;
  mediaConsent: boolean;
  initialAssignment?: ComplaintAssignment;
}

export const DEMO_SEED_METADATA: Record<string, DemoSeedMetadata> = {
  'DEMO-KA-101': {
    severity: 'urgent',
    districtKn: 'ಮಂಡ್ಯ',
    districtEn: 'Mandya',
    villageNameKn: 'ಅರಕೆರೆ',
    villageNameEn: 'Arakere',
    gramPanchayatNameKn: 'ಅರಕೆರೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Arakere Gram Panchayat',
    citizenDescriptionKn:
      'ಕೆರೆ ಏರಿ ಬಳಿಯ ಕೈಪಂಪ್ ಕಳೆದ ನಾಲ್ಕು ದಿನಗಳಿಂದ ನೀರು ಬರುತ್ತಿಲ್ಲ. ಕುಡಿಯುವ ನೀರಿಗೆ ಹಿರಿಯರು ಮತ್ತು ಮಹಿಳೆಯರು ದೂರ ಹೋಗಬೇಕಾಗಿದೆ.',
    citizenDescriptionEn:
      'The handpump near Kere Eri has stopped pumping water for 4 days. Elderly residents and families have to walk far for drinking water.',
    mediaConsent: true,
    initialAssignment: {
      officialId: 'water-03',
      officialNameKn: 'ಮಂಜುನಾಥ್ ಎಸ್.',
      officialNameEn: 'Manjunath S.',
      roleKn: 'ನೀರು ಸರಬರಾಜು ಮತ್ತು ನೈರ್ಮಲ್ಯ ಮೇಲ್ವಿಚಾರಕರು',
      roleEn: 'Water Supply & Sanitation Supervisor',
      departmentKn: 'ಕುಡಿಯುವ ನೀರು, ಕೈಪಂಪ್ ಮತ್ತು ಸ್ವಚ್ಛತೆ',
      departmentEn: 'Drinking Water, Handpumps & Sanitation',
      assignedByKn: 'ರಮೇಶ್ ಗೌಡ',
      assignedByEn: 'Ramesh Gowda',
      assignedAt: '2026-12-02T11:20:00+05:30',
      internalNotes: 'ಸ್ಥಳಕ್ಕೆ ಪೈಪ್ ಹಾಗೂ ವಾಲ್ವ್ ಸಾಮಗ್ರಿಗಳೊಂದಿಗೆ ಭೇಟಿ ನೀಡಲು ಸೂಚಿಸಲಾಗಿದೆ.',
    },
  },
  'DEMO-KA-102': {
    severity: 'high',
    districtKn: 'ಉಡುಪಿ',
    districtEn: 'Udupi',
    villageNameKn: 'ಮರವಂತೆ',
    villageNameEn: 'Maravanthe',
    gramPanchayatNameKn: 'ಮರವಂತೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Maravanthe Gram Panchayat',
    citizenDescriptionKn:
      'ಪ್ರಾಥಮಿಕ ಶಾಲೆಯ ಮುಂಭಾಗದ ರಸ್ತೆಯಲ್ಲಿ ಮಳೆಯಿಂದ ದೊಡ್ಡ ಗುಂಡಿಗಳಾಗಿವೆ. ಶಾಲಾ ಮಕ್ಕಳು ನಡೆದಾಡಲು ತೊಂದರೆಯಾಗಿದೆ.',
    citizenDescriptionEn:
      'Rainwater caused deep potholes right outside the primary school gate, making it unsafe for school children.',
    mediaConsent: true,
    initialAssignment: {
      officialId: 'eng-04',
      officialNameKn: 'ಪ್ರಕಾಶ್ ನಾಯಕ್',
      officialNameEn: 'Prakash Naik',
      roleKn: 'ಕಿರಿಯ ಅಭಿಯಂತರರು (ಗ್ರಾಮೀಣ ಕಾಮಗಾರಿ)',
      roleEn: 'Junior Engineer (Rural Infrastructure)',
      departmentKn: 'ರಸ್ತೆ, ಚರಂಡಿ, ಬೀದಿದೀಪ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಆಸ್ತಿ',
      departmentEn: 'Roads, Drainage, Streetlights & Public Assets',
      assignedByKn: 'ಸವಿತಾ ಕುಲಕರ್ಣಿ',
      assignedByEn: 'Savita Kulkarni',
      assignedAt: '2026-11-25T12:15:00+05:30',
      internalNotes: 'ಶಾಲಾ ಪ್ರದೇಶವಾದ್ದರಿಂದ ತುರ್ತು ಜಲ್ಲಿ ಪ್ಯಾಚ್‌ವರ್ಕ್ ಪೂರ್ಣಗೊಳಿಸಲಾಗಿದೆ.',
    },
  },
  'DEMO-KA-103': {
    severity: 'medium',
    districtKn: 'ಧಾರವಾಡ',
    districtEn: 'Dharwad',
    villageNameKn: 'ಮೊರಬ',
    villageNameEn: 'Morab',
    gramPanchayatNameKn: 'ಮೊರಬ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Morab Gram Panchayat',
    citizenDescriptionKn:
      'ರೈತ ಬೀದಿಯ ಕಂಬದ ಬೀದಿದೀಪ ರಾತ್ರಿ ಹೊತ್ತು ಉರಿಯುತ್ತಿಲ್ಲ. ಕತ್ತಲೆಯಲ್ಲಿ ಓಡಾಡಲು ಭಯವಾಗುತ್ತಿದೆ.',
    citizenDescriptionEn:
      'Streetlight on Farmers Street has not been turning on at night, making evening walking unsafe.',
    mediaConsent: false,
  },
  'DEMO-KA-104': {
    severity: 'high',
    districtKn: 'ಕಲಬುರಗಿ',
    districtEn: 'Kalaburagi',
    villageNameKn: 'ಖಡಕ್',
    villageNameEn: 'Khadak',
    gramPanchayatNameKn: 'ಖಡಕ್ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Khadak Gram Panchayat',
    citizenDescriptionKn:
      'ಆರೋಗ್ಯ ಕೇಂದ್ರದ ಪಕ್ಕದಲ್ಲಿ ಕಸ ಸಂಗ್ರಹ ವಾಹನ ಒಂದು ವಾರದಿಂದ ಬಂದಿಲ್ಲ; ಕಸ ತುಂಬಿ ದುರ್ವಾಸನೆ ಬರುತ್ತಿದೆ.',
    citizenDescriptionEn:
      'Waste collection vehicle has not visited near the Primary Health Centre for a week, causing foul smell.',
    mediaConsent: true,
  },
  'DEMO-KA-105': {
    severity: 'urgent',
    districtKn: 'ಮಂಡ್ಯ',
    districtEn: 'Mandya',
    villageNameKn: 'ಕೊಪ್ಪ',
    villageNameEn: 'Koppa',
    gramPanchayatNameKn: 'ಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Koppa Gram Panchayat',
    citizenDescriptionKn:
      'ಬಸ್ ನಿಲ್ದಾಣದ ಹಿಂಭಾಗದ ಚರಂಡಿ ಹೂಳು ತುಂಬಿ ಕೊಳಚೆ ನೀರು ರಸ್ತೆಗೆ ಹರಿಯುತ್ತಿದೆ.',
    citizenDescriptionEn:
      'Drainage behind the bus stand is silted and overflowing onto the pedestrian path.',
    mediaConsent: true,
  },
  'DEMO-KA-106': {
    severity: 'low',
    districtKn: 'ಧಾರವಾಡ',
    districtEn: 'Dharwad',
    villageNameKn: 'ತುಮರಿಕೊಪ್ಪ',
    villageNameEn: 'Tumarikoppa',
    gramPanchayatNameKn: 'ತುಮರಿಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Tumarikoppa Gram Panchayat',
    citizenDescriptionKn: 'ಸಮುದಾಯ ಭವನದ ಗೇಟ್ ಮುರಿದಿರುವ ಬಗ್ಗೆ ಮಾಹಿತಿ.',
    citizenDescriptionEn: 'Report regarding damaged gate at the community hall.',
    mediaConsent: false,
  },
};

export const DEMO_TRACKED_COMPLAINTS: TrackedComplaintRecord[] = [
  {
    referenceId: 'DEMO-KA-101',
    isDemoRecord: true,
    categoryId: 'water',
    locationLabelKn: 'ಕರ್ನಾಟಕ → ಮಂಡ್ಯ → ಶ್ರೀರಂಗಪಟ್ಟಣ → ಅರಕೆರೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ಅರಕೆರೆ → ವಾರ್ಡ್ ೨',
    locationLabelEn: 'Karnataka → Mandya → Srirangapatna → Arakere Gram Panchayat → Arakere → Ward 2',
    villageNameKn: 'ಅರಕೆರೆ',
    villageNameEn: 'Arakere',
    gramPanchayatNameKn: 'ಅರಕೆರೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Arakere Gram Panchayat',
    landmark: 'ಕೆರೆ ಏರಿ ಹತ್ತಿರದ ಕೈಪಂಪ್ / Near Tank Bund Handpump',
    severity: 'urgent',
    status: 'action_started',
    submittedAt: '2026-12-01T09:30:00+05:30',
    lastUpdatedAt: '2026-12-04T15:15:00+05:30',
    latestUpdateKn: 'ಕೈಪಂಪ್ ಪೈಪ್ ಬದಲಾವಣೆಗಾಗಿ ಪಂಚಾಯಿತಿ ನೀರುಗಂಟಿ ಸಿಬ್ಬಂದಿಯನ್ನು ಸ್ಥಳಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
    latestUpdateEn: 'Panchayat water maintenance technician has been dispatched to replace the handpump pipe.',
    panchayatActionKn: 'ಭಾಗಶಃ ಪೈಪ್ ಜೋಡಣೆ ಮುಗಿದಿದ್ದು, ವಾಲ್ವ್ ದುರಸ್ತಿ ಕಾರ್ಯ ನಡೆಯುತ್ತಿದೆ.',
    panchayatActionEn: 'Pipe replacement started; valve repair is currently in progress.',
    timeline: [
      {
        status: 'submitted',
        timestamp: '2026-12-01T09:30:00+05:30',
        noteKn: 'ನಾಗರಿಕರಿಂದ ಫೋಟೋ ಸಮೇತ ದೂರು ದಾಖಲಾಗಿದೆ (ಪ್ರದರ್ಶನ ಉದಾಹರಣೆ).',
        noteEn: 'Complaint registered with photograph (demo record).',
      },
      {
        status: 'under_review',
        timestamp: '2026-12-02T11:00:00+05:30',
        noteKn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಅಭಿವೃದ್ಧಿ ಅಧಿಕಾರಿ (PDO) ದೂರನ್ನು ಪರಿಶೀಲಿಸಿದ್ದಾರೆ.',
        noteEn: 'Reviewed by Gram Panchayat office and categorized under Water Supply.',
      },
      {
        status: 'action_started',
        timestamp: '2026-12-04T15:15:00+05:30',
        noteKn: 'ನೀರು ಸರಬರಾಜು ಸಿಬ್ಬಂದಿಗೆ ದುರಸ್ತಿ ಕಾರ್ಯ ವಹಿಸಲಾಗಿದೆ.',
        noteEn: 'Assigned to village water supply technician; repair work started.',
      },
    ],
  },
  {
    referenceId: 'DEMO-KA-102',
    isDemoRecord: true,
    categoryId: 'roads',
    locationLabelKn: 'ಕರ್ನಾಟಕ → ಉಡುಪಿ → ಬೈಂದೂರು → ಮರವಂತೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ಮರವಂತೆ → ವಾರ್ಡ್ ೧',
    locationLabelEn: 'Karnataka → Udupi → Byndoor → Maravanthe Gram Panchayat → Maravanthe → Ward 1',
    villageNameKn: 'ಮರವಂತೆ',
    villageNameEn: 'Maravanthe',
    gramPanchayatNameKn: 'ಮರವಂತೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Maravanthe Gram Panchayat',
    landmark: 'ಶಾಲೆಯ ಮುಂಭಾಗದ ರಸ್ತೆ / Road near Primary School',
    severity: 'high',
    status: 'resolved',
    submittedAt: '2026-11-24T10:15:00+05:30',
    lastUpdatedAt: '2026-11-30T17:40:00+05:30',
    latestUpdateKn: 'ರಸ್ತೆಯ ಗುಂಡಿಗಳನ್ನು ಜಲ್ಲಿ ಮತ್ತು ಕಾಂಕ್ರೀಟ್ ಮಿಶ್ರಣದಿಂದ ಮುಚ್ಚಲಾಗಿದೆ.',
    latestUpdateEn: 'Road potholes near the primary school have been filled and leveled.',
    panchayatActionKn: 'ಕಾಮಗಾರಿ ಪೂರ್ಣಗೊಂಡಿದ್ದು, ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯಿಂದ ಪರಿಶೀಲನೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ.',
    panchayatActionEn: 'Repair work completed and verified by Panchayat field staff.',
    timeline: [
      {
        status: 'submitted',
        timestamp: '2026-11-24T10:15:00+05:30',
        noteKn: 'ರಸ್ತೆ ಹಾನಿ ಫೋಟೋದೊಂದಿಗೆ ದೂರು ಸಲ್ಲಿಸಲಾಗಿದೆ.',
        noteEn: 'Complaint submitted with road damage photograph.',
      },
      {
        status: 'under_review',
        timestamp: '2026-11-25T12:00:00+05:30',
        noteKn: 'ಸ್ಥಳ ಪರಿಶೀಲನೆಗೆ ವಾರ್ಡ್ ಸದಸ್ಯರು ಹಾಗೂ ಸಿಬ್ಬಂದಿ ಭೇಟಿ ನೀಡಿದರು.',
        noteEn: 'Site inspection completed by Panchayat team.',
      },
      {
        status: 'action_started',
        timestamp: '2026-11-27T09:45:00+05:30',
        noteKn: 'ರಸ್ತೆ ದುರಸ್ತಿ ಸಾಮಗ್ರಿ ತಂದು ಕಾಮಗಾರಿ ಆರಂಭಿಸಲಾಯಿತು.',
        noteEn: 'Patching materials delivered and repair begun.',
      },
      {
        status: 'resolved',
        timestamp: '2026-11-30T17:40:00+05:30',
        noteKn: 'ಸಮಸ್ಯೆ ಬಗೆಹರಿದಿದೆ ಎಂದು ದಾಖಲಿಸಲಾಗಿದೆ.',
        noteEn: 'Marked resolved after completion of road patching.',
      },
    ],
  },
  {
    referenceId: 'DEMO-KA-103',
    isDemoRecord: true,
    categoryId: 'electricity',
    locationLabelKn: 'ಕರ್ನಾಟಕ → ಧಾರವಾಡ → ನವಲಗುಂದ → ಮೊರಬ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ಮೊರಬ → ವಾರ್ಡ್ ೨',
    locationLabelEn: 'Karnataka → Dharwad → Navalgund → Morab Gram Panchayat → Morab → Ward 2',
    villageNameKn: 'ಮೊರಬ',
    villageNameEn: 'Morab',
    gramPanchayatNameKn: 'ಮೊರಬ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Morab Gram Panchayat',
    landmark: 'ರೈತ ಬೀದಿ ಕಂಬ ಸಂಖ್ಯೆ ೪ / Farmers Street Pole',
    severity: 'medium',
    status: 'more_info_required',
    submittedAt: '2026-12-03T18:20:00+05:30',
    lastUpdatedAt: '2026-12-04T11:10:00+05:30',
    latestUpdateKn: 'ನಿಖರವಾದ ವಿದ್ಯುತ್ ಕಂಬ ಅಥವಾ ಮನೆಯ ಹತ್ತಿರದ ಗುರುತನ್ನು ದಯವಿಟ್ಟು ತಿಳಿಸಿ.',
    latestUpdateEn: 'Please provide a clearer landmark or nearby house number to locate the exact streetlight pole.',
    statusReasonKn: 'ಹತ್ತಿರದ ಎರಡು ಬೀದಿಗಳಲ್ಲಿ ಕಂಬಗಳಿರುವುದರಿಂದ ನಿಖರ ಸ್ಥಳ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ.',
    statusReasonEn: 'Two nearby lanes share similar poles; additional landmark details are requested.',
    timeline: [
      {
        status: 'submitted',
        timestamp: '2026-12-03T18:20:00+05:30',
        noteKn: 'ಬೀದಿದೀಪ ದೂರು ಸಲ್ಲಿಸಲಾಗಿದೆ.',
        noteEn: 'Streetlight complaint submitted.',
      },
      {
        status: 'more_info_required',
        timestamp: '2026-12-04T11:10:00+05:30',
        noteKn: 'ಹೆಚ್ಚಿನ ಸ್ಥಳದ ಗುರುತು ಕೇಳಲಾಗಿದೆ.',
        noteEn: 'More information requested regarding exact pole location.',
      },
    ],
  },
  {
    referenceId: 'DEMO-KA-104',
    isDemoRecord: true,
    categoryId: 'sanitation',
    locationLabelKn: 'ಕರ್ನಾಟಕ → ಕಲಬುರಗಿ → ಆಳಂದ → ಖಡಕ್ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ಖಡಕ್ → ವಾರ್ಡ್ ೧',
    locationLabelEn: 'Karnataka → Kalaburagi → Aland → Khadak Gram Panchayat → Khadak → Ward 1',
    villageNameKn: 'ಖಡಕ್',
    villageNameEn: 'Khadak',
    gramPanchayatNameKn: 'ಖಡಕ್ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Khadak Gram Panchayat',
    landmark: 'ಆರೋಗ್ಯ ಕೇಂದ್ರದ ಪಕ್ಕ / Beside Health Centre',
    severity: 'high',
    status: 'under_review',
    submittedAt: '2026-12-04T08:45:00+05:30',
    lastUpdatedAt: '2026-12-05T10:05:00+05:30',
    latestUpdateKn: 'ಸ್ವಚ್ಛತಾ ವಿಭಾಗದ ಪರಿಶೀಲನೆಗೆ ದೂರು ರವಾನಿಸಲಾಗಿದೆ.',
    latestUpdateEn: 'Complaint forwarded to the sanitation supervisor for ward review.',
    timeline: [
      {
        status: 'submitted',
        timestamp: '2026-12-04T08:45:00+05:30',
        noteKn: 'ಕಸ ವಿಲೇವಾರಿ ಸಮಸ್ಯೆ ದಾಖಲಾಗಿದೆ.',
        noteEn: 'Waste collection issue submitted.',
      },
      {
        status: 'under_review',
        timestamp: '2026-12-05T10:05:00+05:30',
        noteKn: 'ಪಂಚಾಯಿತಿ ಪರಿಶೀಲನೆ ಹಂತದಲ್ಲಿದೆ.',
        noteEn: 'Currently under Panchayat review.',
      },
    ],
  },
  {
    referenceId: 'DEMO-KA-105',
    isDemoRecord: true,
    categoryId: 'drainage',
    locationLabelKn: 'ಕರ್ನಾಟಕ → ಮಂಡ್ಯ → ಮದ್ದೂರು → ಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ಕೊಪ್ಪ → ವಾರ್ಡ್ ೧',
    locationLabelEn: 'Karnataka → Mandya → Maddur → Koppa Gram Panchayat → Koppa → Ward 1',
    villageNameKn: 'ಕೊಪ್ಪ',
    villageNameEn: 'Koppa',
    gramPanchayatNameKn: 'ಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Koppa Gram Panchayat',
    landmark: 'ಬಸ್ ನಿಲ್ದಾಣ ಹಿಂಭಾಗ / Behind Bus Stand',
    severity: 'urgent',
    status: 'submitted',
    submittedAt: '2026-12-05T09:10:00+05:30',
    lastUpdatedAt: '2026-12-05T09:10:00+05:30',
    latestUpdateKn: 'ದೂರು ಯಶಸ್ವಿಯಾಗಿ ಪ್ರದರ್ಶನ ಪಟ್ಟಿಯಲ್ಲಿ ದಾಖಲಾಗಿದೆ; ಪರಿಶೀಲನೆಗೆ ಕಾಯುತ್ತಿದೆ.',
    latestUpdateEn: 'Complaint recorded in demonstration log; awaiting Panchayat review.',
    timeline: [
      {
        status: 'submitted',
        timestamp: '2026-12-05T09:10:00+05:30',
        noteKn: 'ಚರಂಡಿ ನೀರು ನಿಲ್ಲುವ ಸಮಸ್ಯೆ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
        noteEn: 'Drainage blockage issue submitted.',
      },
    ],
  },
  {
    referenceId: 'DEMO-KA-106',
    isDemoRecord: true,
    categoryId: 'public_property',
    locationLabelKn: 'ಕರ್ನಾಟಕ → ಧಾರವಾಡ → ಕಲಘಟಗಿ → ತುಮರಿಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ → ತುಮರಿಕೊಪ್ಪ → ವಾರ್ಡ್ ೧',
    locationLabelEn: 'Karnataka → Dharwad → Kalghatgi → Tumarikoppa Gram Panchayat → Tumarikoppa → Ward 1',
    villageNameKn: 'ತುಮರಿಕೊಪ್ಪ',
    villageNameEn: 'Tumarikoppa',
    gramPanchayatNameKn: 'ತುಮರಿಕೊಪ್ಪ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: 'Tumarikoppa Gram Panchayat',
    severity: 'low',
    status: 'rejected',
    submittedAt: '2026-11-28T14:00:00+05:30',
    lastUpdatedAt: '2026-11-29T16:20:00+05:30',
    latestUpdateKn: 'ಈ ದೂರನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ — ಸ್ಪಷ್ಟ ವಿವರಣೆಯನ್ನು ಕೆಳಗೆ ನೋಡಿ.',
    latestUpdateEn: 'This complaint could not be accepted — please read the explanation below.',
    statusReasonKn: 'ಲಗತ್ತಿಸಲಾದ ಫೋಟೋ ಸಂಪೂರ್ಣವಾಗಿ ಮಸುಕಾಗಿದ್ದು ಸಮಸ್ಯೆ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಹಗಲಿನ ಸ್ಪಷ್ಟ ಫೋಟೋದೊಂದಿಗೆ ಹೊಸ ದೂರು ಸಲ್ಲಿಸಿ.',
    statusReasonEn: 'The attached photograph was too dark/blurry to identify the damaged public asset. Please submit a new report with a clearer daylight photo.',
    timeline: [
      {
        status: 'submitted',
        timestamp: '2026-11-28T14:00:00+05:30',
        noteKn: 'ದೂರು ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
        noteEn: 'Complaint received.',
      },
      {
        status: 'rejected',
        timestamp: '2026-11-29T16:20:00+05:30',
        noteKn: 'ಅಸ್ಪಷ್ಟ ಫೋಟೋ ಕಾರಣದಿಂದ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ; ಮರು-ಸಲ್ಲಿಕೆಗೆ ಸೂಚನೆ.',
        noteEn: 'Rejected due to unreadable photograph; citizen advised to resubmit.',
      },
    ],
  },
];
