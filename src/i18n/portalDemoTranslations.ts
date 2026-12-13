import type { ComplaintRecordStatus, ComplaintSeverity } from '../types/complaint';
import type { Language } from './types';

export interface PanchayatPortalTranslation {
  eyebrow: string;
  title: string;
  subtitle: string;
  demoBannerTitle: string;
  demoBannerBody: string;
  activeOfficialLabel: string;
  nav: {
    dashboard: string;
    complaints: string;
    backToHome: string;
  };
  stats: {
    total: string;
    newSubmitted: string;
    underReview: string;
    actionStarted: string;
    resolved: string;
    overdue: string;
    overdueHint: string;
  };
  charts: {
    categoryTitle: string;
    statusTitle: string;
    recentTitle: string;
    highPriorityTitle: string;
    openDetailBtn: string;
    noHighPriority: string;
  };
  management: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categoryFilter: string;
    statusFilter: string;
    severityFilter: string;
    villageFilter: string;
    dateFilter: string;
    allOption: string;
    dateLast7: string;
    dateLast30: string;
    columns: {
      id: string;
      category: string;
      villageGp: string;
      status: string;
      priority: string;
      assignedTo: string;
      submitted: string;
      updated: string;
      action: string;
    };
    unassigned: string;
    viewManageBtn: string;
    emptyState: string;
  };
  detail: {
    backToList: string;
    citizenEvidenceHeading: string;
    citizenEvidenceSubtitle: string;
    privacyBanner: string;
    sourceCitizenLocal: string;
    sourceDemoSeed: string;
    noCitizenPhotos: string;
    noCitizenText: string;
    noCitizenVoice: string;
    locationLabel: string;
    landmarkLabel: string;
    submittedAtLabel: string;
    lastUpdatedLabel: string;
    mediaConsentGranted: string;
    mediaConsentRestricted: string;
    officialWorkspaceHeading: string;
    priorityLabel: string;
    savePriorityBtn: string;
    assignmentHeading: string;
    selectOfficialLabel: string;
    internalNotesLabel: string;
    internalNotesPlaceholder: string;
    saveAssignmentBtn: string;
    assignedToLabel: string;
    departmentLabel: string;
    assignedAtLabel: string;
    statusHeading: string;
    newStatusLabel: string;
    explanationLabel: string;
    explanationPlaceholder: string;
    rejectionHint: string;
    resolutionActionPlaceholder: string;
    resolutionDateLabel: string;
    resolutionNotesLabel: string;
    resolutionNotesPlaceholder: string;
    completionPhotosLabel: string;
    addCompletionPhotoBtn: string;
    removePhotoBtn: string;
    updateStatusBtn: string;
    errorRejectionReason: string;
    errorResolutionAction: string;
    savedFeedback: string;
    auditTrailHeading: string;
    auditTrailNote: string;
    previousStatusLabel: string;
    newStatusBadgeLabel: string;
    actorLabel: string;
  };
  severityLabels: Record<ComplaintSeverity, string>;
  statusLabels: Record<ComplaintRecordStatus, string>;
}

export interface JournalistPortalTranslation {
  eyebrow: string;
  title: string;
  subtitle: string;
  demoBannerTitle: string;
  demoBannerBody: string;
  privacyNoticeTitle: string;
  privacyNoticeBody: string;
  stats: {
    totalPublicIssues: string;
    prolongedUnresolved: string;
    highUrgentIssues: string;
    consentedEvidence: string;
  };
  analytics: {
    categoryHeading: string;
    districtHeading: string;
    issuesCountUnit: string;
  };
  filters: {
    searchPlaceholder: string;
    categoryFilter: string;
    consentFilter: string;
    allOption: string;
    consentedOnly: string;
    highPriorityOnly: string;
  };
  issueCard: {
    openDossierBtn: string;
    daysOpenLabel: string;
    daysUnit: string;
    resolvedLabel: string;
    unverifiedReportBadge: string;
    consentGranted: string;
    consentRestricted: string;
    officialResponseLabel: string;
    noOfficialActionYet: string;
    citizenReportSummaryLabel: string;
    noDescription: string;
  };
  dossier: {
    backToFeed: string;
    title: string;
    verificationNotice: string;
    evidenceSectionTitle: string;
    evidenceWithheldMessage: string;
    evidenceConsentedNote: string;
    timelineTitle: string;
    officialActionsTitle: string;
  };
}

export const panchayatTranslations: Record<Language, PanchayatPortalTranslation> = {
  kn: {
    eyebrow: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಆಡಳಿತ ಪೋರ್ಟಲ್ (ಪ್ರದರ್ಶನ)',
    title: 'ಪಂಚಾಯಿತಿ ಕುಂದುಕೊರತೆ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆ',
    subtitle:
      'ನಾಗರಿಕರ ದೂರುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಸಿಬ್ಬಂದಿಗೆ ವಹಿಸಿ, ಕ್ರಮಗಳನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು ಪಾರದರ್ಶಕ ಇತಿಹಾಸ ನಿರ್ವಹಿಸಿ.',
    demoBannerTitle: 'ಪ್ರದರ್ಶನ ಆಡಳಿತ ಪೋರ್ಟಲ್ (Demonstration Interface)',
    demoBannerBody:
      'ಇದು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ರೂಪಿಸಿದ ಆಡಳಿತ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ. ಇದೇ ಸಾಧನದಲ್ಲಿ ನಾಗರಿಕ ಪೋರ್ಟಲ್‌ನಿಂದ ಸಲ್ಲಿಸಿದ ದೂರುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ. ಆದರೆ ಇದು ನಿಜವಾದ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಅಲ್ಲ ಮತ್ತು ಬೇರೆ ಬೇರೆ ಸಾಧನಗಳ ನಡುವೆ ಸರ್ವರ್ ಸಿಂಕ್ ಇನ್ನೂ ಇಲ್ಲ.',
    activeOfficialLabel: 'ಪ್ರಸ್ತುತ ಅಧಿಕಾರಿ (ಪ್ರದರ್ಶನ ಪಾತ್ರ)',
    nav: {
      dashboard: 'ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      complaints: 'ಎಲ್ಲಾ ದೂರುಗಳು',
      backToHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    },
    stats: {
      total: 'ಒಟ್ಟು ದೂರುಗಳು',
      newSubmitted: 'ಹೊಸ ದೂರುಗಳು (ಸಲ್ಲಿಸಲಾಗಿದೆ)',
      underReview: 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
      actionStarted: 'ಕ್ರಮ ಪ್ರಾರಂಭವಾಗಿದೆ',
      resolved: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
      overdue: 'ಅವಧಿ ಮೀರಿದವು (> ೫ ದಿನ)',
      overdueHint: '೫ ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಗೆಹರಿಯದ ದೂರುಗಳು',
    },
    charts: {
      categoryTitle: 'ವಿಭಾಗವಾರು ದೂರುಗಳ ಹಂಚಿಕೆ',
      statusTitle: 'ಸ್ಥಿತಿವಾರು ಸಾರಾಂಶ',
      recentTitle: 'ಇತ್ತೀಚಿನ ದೂರುಗಳು',
      highPriorityTitle: 'ಹೆಚ್ಚು ಆದ್ಯತೆ / ತುರ್ತು ಸಮಸ್ಯೆಗಳು',
      openDetailBtn: 'ವಿವರ ತೆರೆಯಿರಿ',
      noHighPriority: 'ಸದ್ಯಕ್ಕೆ ಬಾಕಿ ಇರುವ ತುರ್ತು ದೂರುಗಳಿಲ್ಲ.',
    },
    management: {
      title: 'ದೂರುಗಳ ನಿರ್ವಹಣಾ ಪಟ್ಟಿ',
      subtitle: 'ದೂರು ಸಂಖ್ಯೆ, ಗ್ರಾಮ, ವಿಭಾಗ ಅಥವಾ ಆದ್ಯತೆಯ ಆಧಾರದ ಮೇಲೆ ಹುಡುಕಿ ಮತ್ತು ಫಿಲ್ಟರ್ ಮಾಡಿ.',
      searchPlaceholder: 'ದೂರು ಸಂಖ್ಯೆ, ಗ್ರಾಮ, ಗುರುತು ಅಥವಾ ವಿವರ ಹುಡುಕಿ...',
      categoryFilter: 'ವಿಭಾಗ',
      statusFilter: 'ಸ್ಥಿತಿ',
      severityFilter: 'ಆದ್ಯತೆ',
      villageFilter: 'ಗ್ರಾಮ',
      dateFilter: 'ಸಲ್ಲಿಸಿದ ಅವಧಿ',
      allOption: 'ಎಲ್ಲವೂ',
      dateLast7: 'ಕಳೆದ ೭ ದಿನಗಳು',
      dateLast30: 'ಕಳೆದ ೩೦ ದಿನಗಳು',
      columns: {
        id: 'ದೂರು ಸಂಖ್ಯೆ',
        category: 'ವಿಭಾಗ',
        villageGp: 'ಗ್ರಾಮ ಮತ್ತು ಪಂಚಾಯಿತಿ',
        status: 'ಸ್ಥಿತಿ',
        priority: 'ಆದ್ಯತೆ',
        assignedTo: 'ವಹಿಸಲಾದ ಅಧಿಕಾರಿ',
        submitted: 'ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ',
        updated: 'ಕೊನೆಯ ನವೀಕರಣ',
        action: 'ಕ್ರಮ',
      },
      unassigned: 'ಇನ್ನೂ ವಹಿಸಲಾಗಿಲ್ಲ',
      viewManageBtn: 'ನಿರ್ವಹಿಸಿ',
      emptyState: 'ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ದೂರುಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    },
    detail: {
      backToList: 'ದೂರುಗಳ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ',
      citizenEvidenceHeading: 'ನಾಗರಿಕರು ಸಲ್ಲಿಸಿದ ಮೂಲ ಮಾಹಿತಿ ಮತ್ತು ಸಾಕ್ಷ್ಯ',
      citizenEvidenceSubtitle: 'ನಾಗರಿಕರ ಮೂಲ ಫೋಟೋ ಮತ್ತು ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸದೆ ಸುರಕ್ಷಿತವಾಗಿ ಇಡಲಾಗಿದೆ.',
      privacyBanner:
        'ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ: ನಾಗರಿಕರ ಫೋನ್ ಸಂಖ್ಯೆ, ಮನೆ ವಿಳಾಸ ಅಥವಾ ಖಾಸಗಿ ಗುರುತನ್ನು ಇಲ್ಲಿ ಅನಾವಶ್ಯಕವಾಗಿ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.',
      sourceCitizenLocal: 'ಈ ಸಾಧನದ ನಾಗರಿಕ ಸಲ್ಲಿಕೆ',
      sourceDemoSeed: 'ಪ್ರದರ್ಶನ ಮಾದರಿ ದೂರು',
      noCitizenPhotos: 'ಪ್ರದರ್ಶನ ಮಾದರಿ ದಾಖಲೆಯಲ್ಲಿ ಲಗತ್ತಿಸಿದ ಫೋಟೋ ಇಲ್ಲ (ನಾಗರಿಕ ಪೋರ್ಟಲ್‌ನಿಂದ ಸಲ್ಲಿಸಿದ ದೂರುಗಳಲ್ಲಿ ಫೋಟೋ ಕಾಣಿಸುತ್ತದೆ).',
      noCitizenText: 'ನಾಗರಿಕರು ಬರವಣಿಗೆ ವಿವರಣೆ ನೀಡಿಲ್ಲ (ಐಚ್ಛಿಕ).',
      noCitizenVoice: 'ಧ್ವನಿ ಸಂದೇಶ ಲಗತ್ತಿಸಿಲ್ಲ.',
      locationLabel: 'ಸ್ಥಳ ಶ್ರೇಣಿ',
      landmarkLabel: 'ಹತ್ತಿರದ ಗುರುತು',
      submittedAtLabel: 'ಸಲ್ಲಿಸಿದ ಸಮಯ',
      lastUpdatedLabel: 'ಕೊನೆಯ ನವೀಕರಣ',
      mediaConsentGranted: 'ಮಾಧ್ಯಮ ಹಂಚಿಕೆಗೆ ನಾಗರಿಕರ ಒಪ್ಪಿಗೆ ಇದೆ',
      mediaConsentRestricted: 'ಪಂಚಾಯಿತಿ ಪರಿಶೀಲನೆಗೆ ಮಾತ್ರ ಸೀಮಿತ (ಮಾಧ್ಯಮ ಒಪ್ಪಿಗೆ ಇಲ್ಲ)',
      officialWorkspaceHeading: 'ಪಂಚಾಯಿತಿ ಅಧಿಕೃತ ಕ್ರಮ ಮತ್ತು ನಿರ್ವಹಣೆ',
      priorityLabel: 'ಆದ್ಯತೆ / ಗಂಭೀರತೆ ಮಟ್ಟ',
      savePriorityBtn: 'ಆದ್ಯತೆ ನವೀಕರಿಸಿ',
      assignmentHeading: 'ಅಧಿಕಾರಿ ನಿಯೋಜನೆ (ಪ್ರದರ್ಶನ ಸಿಬ್ಬಂದಿ)',
      selectOfficialLabel: 'ಜವಾಬ್ದಾರಿಯುತ ಅಧಿಕಾರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      internalNotesLabel: 'ಆಂತರಿಕ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)',
      internalNotesPlaceholder: 'ಉದಾ: ಸ್ಥಳ ಪರಿಶೀಲನೆಗೆ ಸಿಬ್ಬಂದಿಯನ್ನು ಕಳುಹಿಸಿ...',
      saveAssignmentBtn: 'ದೂರು ವಹಿಸಿ',
      assignedToLabel: 'ಪ್ರಸ್ತುತ ವಹಿಸಲಾದವರು',
      departmentLabel: 'ವಿಭಾಗ / ಜವಾಬ್ದಾರಿ',
      assignedAtLabel: 'ವಹಿಸಿದ ಸಮಯ',
      statusHeading: 'ಸ್ಥಿತಿ ಮತ್ತು ಪರಿಹಾರ ದಾಖಲೆ',
      newStatusLabel: 'ಹೊಸ ಸ್ಥಿತಿ ಆಯ್ಕೆಮಾಡಿ',
      explanationLabel: 'ಕೈಗೊಂಡ ಕ್ರಮ ಅಥವಾ ಕಾರಣದ ವಿವರಣೆ',
      explanationPlaceholder: 'ಸ್ಥಿತಿ ಬದಲಾವಣೆಗೆ ಸ್ಪಷ್ಟ ವಿವರಣೆ ಅಥವಾ ಕೈಗೊಂಡ ಕ್ರಮವನ್ನು ಬರೆಯಿರಿ...',
      rejectionHint: 'ತಿರಸ್ಕರಿಸಲು ಸ್ಪಷ್ಟ ಕಾರಣವನ್ನು ಬರೆಯುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ.',
      resolutionActionPlaceholder: 'ಸಮಸ್ಯೆಯನ್ನು ಹೇಗೆ ಪರಿಹರಿಸಲಾಯಿತು ಎಂಬುದನ್ನು ವಿವರಿಸಿ (ಕಡ್ಡಾಯ)...',
      resolutionDateLabel: 'ಪರಿಹಾರ ದಿನಾಂಕ',
      resolutionNotesLabel: 'ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)',
      resolutionNotesPlaceholder: 'ಪರಿಹಾರದ ಕುರಿತು ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ...',
      completionPhotosLabel: 'ಪೂರ್ಣಗೊಂಡ ಕಾಮಗಾರಿಯ ಅಧಿಕೃತ ಫೋಟೋಗಳು (ಮೂಲ ಫೋಟೋ ಬದಲಾಗುವುದಿಲ್ಲ)',
      addCompletionPhotoBtn: 'ಪರಿಹಾರ ಫೋಟೋ ಸೇರಿಸಿ',
      removePhotoBtn: 'ತೆಗೆದುಹಾಕಿ',
      updateStatusBtn: 'ಸ್ಥಿತಿ ಮತ್ತು ದಾಖಲೆ ಉಳಿಸಿ',
      errorRejectionReason: 'ದಯವಿಟ್ಟು ದೂರು ತಿರಸ್ಕರಿಸಲು ಸ್ಪಷ್ಟ ಕಾರಣವನ್ನು ಬರೆಯಿರಿ.',
      errorResolutionAction: 'ಪರಿಹರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಲು ಕೈಗೊಂಡ ಕ್ರಮದ ವಿವರಣೆ ಕಡ್ಡಾಯವಾಗಿದೆ.',
      savedFeedback: 'ಮಾಹಿತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ ಹಾಗೂ ಆಡಿಟ್ ಇತಿಹಾಸಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ.',
      auditTrailHeading: 'ಬದಲಾಯಿಸಲಾಗದ ಆಡಿಟ್ ಇತಿಹಾಸ (Append-Only Audit Trail)',
      auditTrailNote: 'ಹಿಂದಿನ ಕ್ರಮಗಳನ್ನು ಅಳಿಸಲು ಅಥವಾ ತಿದ್ದಲು ಸಾಧ್ಯವಿಲ್ಲ; ಪ್ರತಿ ಬದಲಾವಣೆಯೂ ಸಮಯದೊಂದಿಗೆ ದಾಖಲಾಗುತ್ತದೆ.',
      previousStatusLabel: 'ಹಿಂದಿನ ಸ್ಥಿತಿ',
      newStatusBadgeLabel: 'ಹೊಸ ಸ್ಥಿತಿ',
      actorLabel: 'ಅಧಿಕಾರಿ',
    },
    severityLabels: {
      low: 'ಕಡಿಮೆ (Low)',
      medium: 'ಮಧ್ಯಮ (Medium)',
      high: 'ಹೆಚ್ಚು (High)',
      urgent: 'ತುರ್ತು (Urgent)',
    },
    statusLabels: {
      submitted: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
      under_review: 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
      action_started: 'ಕ್ರಮ ಪ್ರಾರಂಭವಾಗಿದೆ',
      resolved: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
      more_info_required: 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ',
      rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    },
  },
  en: {
    eyebrow: 'Gram Panchayat Administrative Portal (Demonstration)',
    title: 'Panchayat Grievance Management System',
    subtitle:
      'Review incoming citizen complaints, assign field personnel, record actions taken, and maintain an auditable resolution trail.',
    demoBannerTitle: 'Demonstration Administrative Interface',
    demoBannerBody:
      'This administrative interface uses clearly labeled demonstration data and local IndexedDB storage on this device. Complaints submitted via the Citizen Portal on this browser appear here automatically, but there is no live government server or cross-device sync yet.',
    activeOfficialLabel: 'Active Official (Demo Role)',
    nav: {
      dashboard: 'Admin Dashboard',
      complaints: 'All Complaints',
      backToHome: 'Back to Home',
    },
    stats: {
      total: 'Total Complaints',
      newSubmitted: 'New (Submitted)',
      underReview: 'Under Review',
      actionStarted: 'Action Started',
      resolved: 'Resolved',
      overdue: 'Overdue (> 5 days)',
      overdueHint: 'Unresolved grievances older than 5 days',
    },
    charts: {
      categoryTitle: 'Category Distribution',
      statusTitle: 'Status Summary',
      recentTitle: 'Recent Complaints',
      highPriorityTitle: 'High-Priority & Urgent Issues',
      openDetailBtn: 'Open Case',
      noHighPriority: 'No unresolved high-priority complaints right now.',
    },
    management: {
      title: 'Complaint Management',
      subtitle: 'Search by complaint ID or keyword and filter by category, status, priority, village, or date.',
      searchPlaceholder: 'Search by ID, village, landmark, or description...',
      categoryFilter: 'Category',
      statusFilter: 'Status',
      severityFilter: 'Priority',
      villageFilter: 'Village',
      dateFilter: 'Submitted Window',
      allOption: 'All',
      dateLast7: 'Last 7 days',
      dateLast30: 'Last 30 days',
      columns: {
        id: 'Complaint ID',
        category: 'Category',
        villageGp: 'Village & Gram Panchayat',
        status: 'Status',
        priority: 'Priority',
        assignedTo: 'Assigned Official',
        submitted: 'Submitted',
        updated: 'Last Updated',
        action: 'Manage',
      },
      unassigned: 'Unassigned',
      viewManageBtn: 'Review & Update',
      emptyState: 'No complaints match your current search or filters.',
    },
    detail: {
      backToList: 'Back to Complaint List',
      citizenEvidenceHeading: 'Citizen-Submitted Information & Evidence',
      citizenEvidenceSubtitle: 'Original citizen photographs and reports are preserved read-only and never overwritten.',
      privacyBanner:
        'Privacy Safeguard: Citizen phone numbers, residential addresses, and private identity details are hidden by design.',
      sourceCitizenLocal: 'Local Citizen Submission',
      sourceDemoSeed: 'Demonstration Seed Record',
      noCitizenPhotos: 'No attached photo in this static demo seed (complaints submitted in Citizen Portal display their actual photos here).',
      noCitizenText: 'Citizen did not enter a text description (optional).',
      noCitizenVoice: 'No voice recording attached.',
      locationLabel: 'Location Hierarchy',
      landmarkLabel: 'Nearby Landmark',
      submittedAtLabel: 'Submitted On',
      lastUpdatedLabel: 'Last Updated',
      mediaConsentGranted: 'Explicit citizen media-sharing consent granted',
      mediaConsentRestricted: 'Restricted to Panchayat review only (no media consent)',
      officialWorkspaceHeading: 'Official Panchayat Actions & Status',
      priorityLabel: 'Priority / Severity',
      savePriorityBtn: 'Update Priority',
      assignmentHeading: 'Assignment Management (Demo Personnel)',
      selectOfficialLabel: 'Assign to Responsible Official',
      internalNotesLabel: 'Internal Assignment Notes (Optional)',
      internalNotesPlaceholder: 'e.g., Inspect handpump valve and submit field update...',
      saveAssignmentBtn: 'Assign Official',
      assignedToLabel: 'Currently Assigned To',
      departmentLabel: 'Department / Responsibility',
      assignedAtLabel: 'Assigned At',
      statusHeading: 'Status & Resolution Recording',
      newStatusLabel: 'Select New Status',
      explanationLabel: 'Explanation or Action Taken',
      explanationPlaceholder: 'Describe the review observation or action taken...',
      rejectionHint: 'A clear written reason is mandatory when rejecting a complaint.',
      resolutionActionPlaceholder: 'Describe the completed action taken to resolve this issue (required)...',
      resolutionDateLabel: 'Resolution Date',
      resolutionNotesLabel: 'Resolution Notes (Optional)',
      resolutionNotesPlaceholder: 'Any follow-up notes or verification details...',
      completionPhotosLabel: 'Official Completion Photos (kept separate from citizen photos)',
      addCompletionPhotoBtn: 'Add Completion Photo',
      removePhotoBtn: 'Remove',
      updateStatusBtn: 'Record Status Update',
      errorRejectionReason: 'Please enter a clear reason before rejecting this complaint.',
      errorResolutionAction: 'Please describe the action taken before marking this complaint as Resolved.',
      savedFeedback: 'Update recorded and appended to the audit trail.',
      auditTrailHeading: 'Append-Only Accountability Audit Trail',
      auditTrailNote: 'Historical actions cannot be edited or deleted; every assignment, priority change, and status update is logged chronologically.',
      previousStatusLabel: 'Previous',
      newStatusBadgeLabel: 'Updated',
      actorLabel: 'Official',
    },
    severityLabels: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      urgent: 'Urgent',
    },
    statusLabels: {
      submitted: 'Submitted',
      under_review: 'Under Review',
      action_started: 'Action Started',
      resolved: 'Resolved',
      more_info_required: 'More Info Required',
      rejected: 'Rejected',
    },
  },
};

export const journalistTranslations: Record<Language, JournalistPortalTranslation> = {
  kn: {
    eyebrow: 'ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿ ಪತ್ರಿಕೋದ್ಯಮ ವೇದಿಕೆ (ಪ್ರದರ್ಶನ)',
    title: 'ಪತ್ರಕರ್ತರ ಸಾರ್ವಜನಿಕ ಹೊಣೆಗಾರಿಕೆ ಪೋರ್ಟಲ್',
    subtitle:
      'ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ಸಾರ್ವಜನಿಕ ಸಮಸ್ಯೆಗಳು, ಬಗೆಹರಿಯದ ಅವಧಿ, ಅಧಿಕೃತ ಪ್ರತಿಕ್ರಿಯೆಗಳು ಮತ್ತು ನಾಗರಿಕರ ಒಪ್ಪಿಗೆ ಆಧಾರಿತ ಸಾಕ್ಷ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.',
    demoBannerTitle: 'ಪ್ರದರ್ಶನ ಪೋರ್ಟಲ್ (Demonstration Interface)',
    demoBannerBody:
      'ಈ ಪೋರ್ಟಲ್ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ರೂಪಿಸಿದ ಸಾರ್ವಜನಿಕ-ಹಿತಾಸಕ್ತಿ ವಿಶ್ಲೇಷಣಾ ಮಾದರಿಯಾಗಿದೆ. ಇದು ನಿಜವಾದ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗೆ ಸಂಪರ್ಕ ಹೊಂದಿಲ್ಲ.',
    privacyNoticeTitle: 'ಖಾಸಗಿತನ ಮತ್ತು ವರದಿಗಾರಿಕೆ ನೀತಿ',
    privacyNoticeBody:
      'ನಾಗರಿಕರ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಮನೆ ವಿಳಾಸವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದಿಲ್ಲ. ನಾಗರಿಕರ ಸ್ಪಷ್ಟ ಒಪ್ಪಿಗೆ ಇರುವ ದೂರುಗಳಲ್ಲಿ ಮಾತ್ರ ಫೋಟೋ/ಧ್ವನಿ ಸಾಕ್ಷ್ಯ ಲಭ್ಯವಿರುತ್ತದೆ. ಪಂಚಾಯಿತಿ ದೃಢೀಕರಣವಿಲ್ಲದ ವರದಿಗಳನ್ನು ಪ್ರಾಥಮಿಕ ನಾಗರಿಕ ವರದಿಯೆಂದೇ ಗುರುತಿಸಲಾಗಿದೆ.',
    stats: {
      totalPublicIssues: 'ಒಟ್ಟು ಗಮನಿಸಿದ ಸಮಸ್ಯೆಗಳು',
      prolongedUnresolved: 'ದೀರ್ಘಕಾಲ ಬಾಕಿ (> ೫ ದಿನ)',
      highUrgentIssues: 'ಹೆಚ್ಚು / ತುರ್ತು ಆದ್ಯತೆ',
      consentedEvidence: 'ಒಪ್ಪಿಗೆ ಇರುವ ಸಾಕ್ಷ್ಯಗಳು',
    },
    analytics: {
      categoryHeading: 'ವಿಭಾಗವಾರು ಸಾರ್ವಜನಿಕ ಸಮಸ್ಯೆಗಳು',
      districtHeading: 'ಜಿಲ್ಲೆ ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಹಂಚಿಕೆ',
      issuesCountUnit: 'ಸಮಸ್ಯೆಗಳು',
    },
    filters: {
      searchPlaceholder: 'ಜಿಲ್ಲೆ, ಗ್ರಾಮ ಪಂಚಾಯಿತಿ, ಗ್ರಾಮ ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ...',
      categoryFilter: 'ವಿಭಾಗ',
      consentFilter: 'ಸಾಕ್ಷ್ಯ ಒಪ್ಪಿಗೆ',
      allOption: 'ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳು',
      consentedOnly: 'ಒಪ್ಪಿಗೆ ಇರುವ ಸಾಕ್ಷ್ಯ ಮಾತ್ರ',
      highPriorityOnly: 'ಹೆಚ್ಚು / ತುರ್ತು ಆದ್ಯತೆ ಮಾತ್ರ',
    },
    issueCard: {
      openDossierBtn: 'ವಿವರ ಮತ್ತು ಕಾಲಮಿತಿ ನೋಡಿ',
      daysOpenLabel: 'ಬಾಕಿ ಅವಧಿ',
      daysUnit: 'ದಿನಗಳು',
      resolvedLabel: 'ಪರಿಹಾರವಾಗಿದೆ',
      unverifiedReportBadge: 'ನಾಗರಿಕ ವರದಿ (ಸ್ವತಂತ್ರ ಪರಿಶೀಲನೆ ಅಗತ್ಯ)',
      consentGranted: 'ಮಾಧ್ಯಮ ಸಾಕ್ಷ್ಯ ಒಪ್ಪಿಗೆ ಇದೆ',
      consentRestricted: 'ಸಾಕ್ಷ್ಯ ಗೌಪ್ಯ (ಒಪ್ಪಿಗೆ ಇಲ್ಲ)',
      officialResponseLabel: 'ಪಂಚಾಯಿತಿ ಅಧಿಕೃತ ಪ್ರತಿಕ್ರಿಯೆ',
      noOfficialActionYet: 'ಇನ್ನೂ ಅಧಿಕೃತ ಪಂಚಾಯಿತಿ ಕ್ರಮ ದಾಖಲಾಗಿಲ್ಲ.',
      citizenReportSummaryLabel: 'ವರದಿಯ ಸಾರಾಂಶ',
      noDescription: 'ಪಠ್ಯ ವಿವರಣೆ ಲಭ್ಯವಿಲ್ಲ.',
    },
    dossier: {
      backToFeed: 'ಸಮಸ್ಯೆಗಳ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ',
      title: 'ಸಾರ್ವಜನಿಕ ಸಮಸ್ಯೆಯ ಸಂಪೂರ್ಣ ವಿವರ (Dossier)',
      verificationNotice:
        'ಪತ್ರಕರ್ತರ ಸೂಚನೆ: ಈ ದೂರಿನಲ್ಲಿರುವ ನಾಗರಿಕ ವಿವರಗಳನ್ನು ಪ್ರಾಥಮಿಕ ವರದಿಯೆಂದು ಪರಿಗಣಿಸಿ ಮತ್ತು ಪ್ರಕಟಿಸುವ ಮೊದಲು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
      evidenceSectionTitle: 'ಸಾಕ್ಷ್ಯ ಮತ್ತು ಒಪ್ಪಿಗೆ ಸ್ಥಿತಿ',
      evidenceWithheldMessage:
        'ನಾಗರಿಕರು ಮಾಧ್ಯಮ ಹಂಚಿಕೆಗೆ ಒಪ್ಪಿಗೆ ನೀಡಿಲ್ಲದ ಕಾರಣ ಫೋಟೋ ಮತ್ತು ಧ್ವನಿ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಗೌಪ್ಯತೆಯ ಹಿತದೃಷ್ಟಿಯಿಂದ ಮರೆಮಾಡಲಾಗಿದೆ.',
      evidenceConsentedNote:
        'ನಾಗರಿಕರ ಸ್ಪಷ್ಟ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಸಮಸ್ಯೆಯ ಫೋಟೋ/ವಿವರಗಳನ್ನು ಪರಿಶೀಲನೆಗೆ ಅನುಮತಿಸಲಾಗಿದೆ (ವೈಯಕ್ತಿಕ ಗುರುತು ಮರೆಮಾಚಲಾಗಿದೆ).',
      timelineTitle: 'ಸಾರ್ವಜನಿಕ ಕಾಲಮಿತಿ ಮತ್ತು ಹೊಣೆಗಾರಿಕೆ ಇತಿಹಾಸ',
      officialActionsTitle: 'ದಾಖಲಾದ ಪಂಚಾಯಿತಿ ಕ್ರಮಗಳು',
    },
  },
  en: {
    eyebrow: 'Public-Interest Journalism Workspace (Demonstration)',
    title: 'Journalist Public Accountability Portal',
    subtitle:
      'Explore systemic village issues across Karnataka, track unresolved durations, inspect official responses, and review citizen-consented evidence.',
    demoBannerTitle: 'Demonstration Accountability Interface',
    demoBannerBody:
      'This portal demonstrates aggregated civic-reporting analytics using shared local and demonstration data. It is not connected to a live government database.',
    privacyNoticeTitle: 'Privacy & Editorial Verification Safeguards',
    privacyNoticeBody:
      'Private citizen details (names, phone numbers, home addresses) are never exposed. Photos and audio are only accessible when citizens granted explicit consent. Unverified citizen submissions are clearly marked as citizen-reported pending verification.',
    stats: {
      totalPublicIssues: 'Tracked Public Issues',
      prolongedUnresolved: 'Prolonged Unresolved (> 5d)',
      highUrgentIssues: 'High / Urgent Priority',
      consentedEvidence: 'Consented Media Evidence',
    },
    analytics: {
      categoryHeading: 'Category Analytics',
      districtHeading: 'Geographic Distribution (Karnataka)',
      issuesCountUnit: 'issues',
    },
    filters: {
      searchPlaceholder: 'Search district, Gram Panchayat, village, or issue...',
      categoryFilter: 'Category',
      consentFilter: 'Consent & Priority',
      allOption: 'All Issues',
      consentedOnly: 'Consented Evidence Only',
      highPriorityOnly: 'High / Urgent Priority Only',
    },
    issueCard: {
      openDossierBtn: 'Inspect Dossier & Timeline',
      daysOpenLabel: 'Duration Open',
      daysUnit: 'days',
      resolvedLabel: 'Resolved',
      unverifiedReportBadge: 'Citizen-Reported (Requires Independent Verification)',
      consentGranted: 'Citizen Media Consent Granted',
      consentRestricted: 'Evidence Restricted (No Consent)',
      officialResponseLabel: 'Official Panchayat Response',
      noOfficialActionYet: 'No official Panchayat action recorded yet.',
      citizenReportSummaryLabel: 'Reported Summary',
      noDescription: 'No written description provided.',
    },
    dossier: {
      backToFeed: 'Back to Public Issues',
      title: 'Public Issue Investigation Dossier',
      verificationNotice:
        'Editorial Safeguard: Citizen claims are unverified primary reports until corroborated through official responses or field reporting.',
      evidenceSectionTitle: 'Evidence & Consent Status',
      evidenceWithheldMessage:
        'Citizen media-sharing consent was not granted for this complaint. Photographs and voice notes remain restricted to Panchayat handling only.',
      evidenceConsentedNote:
        'Citizen explicitly consented to share anonymized issue evidence for public-interest reporting.',
      timelineTitle: 'Auditable Public Timeline',
      officialActionsTitle: 'Recorded Official Responses',
    },
  },
};
