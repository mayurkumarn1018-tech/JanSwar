import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type { PanchayatPortalTranslation } from '../../i18n/portalDemoTranslations';
import type { Language } from '../../i18n/types';
import type { ComplaintRecordStatus, UnifiedComplaintRecord } from '../../types/complaint';
import { formatLocalizedDate, isComplaintOverdue } from '../../utils/complaintMetrics';
import { ArrowRightIcon } from '../Icons';

interface PanchayatDashboardProps {
  language: Language;
  t: PanchayatPortalTranslation;
  complaints: UnifiedComplaintRecord[];
  onOpenComplaint: (complaintId: string) => void;
}

const ALL_STATUSES: ComplaintRecordStatus[] = [
  'submitted',
  'under_review',
  'action_started',
  'resolved',
  'more_info_required',
  'rejected',
];

export function PanchayatDashboard({
  language,
  t,
  complaints,
  onOpenComplaint,
}: PanchayatDashboardProps) {
  const total = complaints.length;
  const submittedCount = complaints.filter((c) => c.status === 'submitted').length;
  const underReviewCount = complaints.filter((c) => c.status === 'under_review').length;
  const actionStartedCount = complaints.filter((c) => c.status === 'action_started').length;
  const resolvedCount = complaints.filter((c) => c.status === 'resolved').length;
  const overdueCount = complaints.filter(isComplaintOverdue).length;

  const maxCategoryCount = Math.max(
    1,
    ...COMPLAINT_CATEGORIES.map(
      (cat) => complaints.filter((c) => c.categoryId === cat.id).length
    )
  );

  const recentComplaints = [...complaints]
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
    .slice(0, 4);

  const highPriorityComplaints = complaints.filter(
    (c) =>
      c.status !== 'resolved' &&
      c.status !== 'rejected' &&
      (c.severity === 'urgent' || c.severity === 'high' || isComplaintOverdue(c))
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* 6 KPI Stat Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">{t.stats.total}</span>
          <strong className="kpi-value">{total}</strong>
        </div>

        <div className="kpi-card kpi-card--blue">
          <span className="kpi-label">{t.stats.newSubmitted}</span>
          <strong className="kpi-value">{submittedCount}</strong>
        </div>

        <div className="kpi-card kpi-card--accent">
          <span className="kpi-label">{t.stats.underReview}</span>
          <strong className="kpi-value">{underReviewCount}</strong>
        </div>

        <div className="kpi-card kpi-card--blue">
          <span className="kpi-label">{t.stats.actionStarted}</span>
          <strong className="kpi-value">{actionStartedCount}</strong>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">{t.stats.resolved}</span>
          <strong className="kpi-value">{resolvedCount}</strong>
        </div>

        <div className="kpi-card kpi-card--danger">
          <span className="kpi-label">{t.stats.overdue}</span>
          <strong className="kpi-value">{overdueCount}</strong>
          <span className="kpi-hint">{t.stats.overdueHint}</span>
        </div>
      </div>

      {/* Category Distribution & Status Breakdown */}
      <div className="dashboard-two-col">
        <div className="panel-card">
          <h2 className="panel-title">{t.charts.categoryTitle}</h2>
          <div className="bar-list">
            {COMPLAINT_CATEGORIES.map((cat) => {
              const count = complaints.filter((c) => c.categoryId === cat.id).length;
              const pct = Math.round((count / maxCategoryCount) * 100);
              return (
                <div key={cat.id} className="bar-row">
                  <div className="bar-row-meta">
                    <span>{language === 'kn' ? cat.labelKn : cat.labelEn}</span>
                    <span>{count}</span>
                  </div>
                  <div className="bar-track" aria-hidden="true">
                    <div className="bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel-card">
          <h2 className="panel-title">{t.charts.statusTitle}</h2>
          <div className="bar-list">
            {ALL_STATUSES.map((st) => {
              const count = complaints.filter((c) => c.status === st).length;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={st} className="bar-row">
                  <div className="bar-row-meta">
                    <span>{t.statusLabels[st]}</span>
                    <span>{count}</span>
                  </div>
                  <div className="bar-track" aria-hidden="true">
                    <div
                      className={`bar-fill ${
                        st === 'resolved' ? '' : st === 'under_review' ? 'bar-fill--accent' : 'bar-fill--blue'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Complaints & High-Priority Issues */}
      <div className="dashboard-two-col">
        <div className="panel-card">
          <h2 className="panel-title">{t.charts.recentTitle}</h2>
          <ul className="compact-case-list">
            {recentComplaints.map((c) => {
              const cat = COMPLAINT_CATEGORIES.find((item) => item.id === c.categoryId);
              return (
                <li key={c.complaintId} className="compact-case-item">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                      <strong>{c.complaintId}</strong>
                      <span className={`status-badge status-badge--${c.status}`}>
                        {t.statusLabels[c.status]}
                      </span>
                    </div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', marginTop: '0.2rem' }}>
                      {language === 'kn' ? cat?.labelKn : cat?.labelEn} •{' '}
                      {language === 'kn' ? c.villageNameKn : c.villageNameEn} •{' '}
                      {formatLocalizedDate(c.submittedAt, language, false)}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onOpenComplaint(c.complaintId)}
                  >
                    <span>{t.charts.openDetailBtn}</span>
                    <ArrowRightIcon width={16} height={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="panel-card">
          <h2 className="panel-title">{t.charts.highPriorityTitle}</h2>
          {highPriorityComplaints.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--color-ink-secondary)' }}>
              {t.charts.noHighPriority}
            </p>
          ) : (
            <ul className="compact-case-list">
              {highPriorityComplaints.map((c) => {
                const cat = COMPLAINT_CATEGORIES.find((item) => item.id === c.categoryId);
                return (
                  <li key={c.complaintId} className="compact-case-item">
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                        <strong>{c.complaintId}</strong>
                        <span className={`priority-badge priority-badge--${c.severity}`}>
                          {t.severityLabels[c.severity]}
                        </span>
                      </div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', marginTop: '0.2rem' }}>
                        {language === 'kn' ? cat?.labelKn : cat?.labelEn} •{' '}
                        {language === 'kn' ? c.villageNameKn : c.villageNameEn}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => onOpenComplaint(c.complaintId)}
                    >
                      <span>{t.charts.openDetailBtn}</span>
                      <ArrowRightIcon width={16} height={16} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
