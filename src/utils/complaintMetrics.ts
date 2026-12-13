import type { Language } from '../i18n/types';
import type { UnifiedComplaintRecord } from '../types/complaint';

const OVERDUE_DAYS_THRESHOLD = 5;

export function getDaysSince(isoDate: string): number {
  const ms = Date.now() - new Date(isoDate).getTime();
  if (Number.isNaN(ms) || ms < 0) return 0;
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

export function isComplaintOverdue(complaint: UnifiedComplaintRecord): boolean {
  if (complaint.status === 'resolved' || complaint.status === 'rejected') {
    return false;
  }
  return getDaysSince(complaint.submittedAt) > OVERDUE_DAYS_THRESHOLD;
}

export function formatLocalizedDate(
  isoDate: string,
  language: Language,
  includeTime = true
): string {
  try {
    return new Intl.DateTimeFormat(
      language === 'kn' ? 'kn-IN' : 'en-IN',
      includeTime
        ? { dateStyle: 'medium', timeStyle: 'short' }
        : { dateStyle: 'medium' }
    ).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}
