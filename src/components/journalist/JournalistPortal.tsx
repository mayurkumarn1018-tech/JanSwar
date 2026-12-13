import { useEffect, useMemo, useState } from 'react';
import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type {
  JournalistPortalTranslation,
  PanchayatPortalTranslation,
} from '../../i18n/portalDemoTranslations';
import type { Language } from '../../i18n/types';
import { listUnifiedComplaints } from '../../services/complaintService';
import type { ComplaintCategoryId, UnifiedComplaintRecord } from '../../types/complaint';
import {
  formatLocalizedDate,
  getDaysSince,
  isComplaintOverdue,
} from '../../utils/complaintMetrics';
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  ShieldIcon,
} from '../Icons';
import './JournalistPortal.css';

interface JournalistPortalProps {
  language: Language;
  t: JournalistPortalTranslation;
  panchayatT: PanchayatPortalTranslation;
  onExitPortal: () => void;
}

export function JournalistPortal({
  language,
  t,
  panchayatT,
  onExitPortal,
}: JournalistPortalProps) {
  const [complaints, setComplaints] = useState<UnifiedComplaintRecord[]>([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ComplaintCategoryId>('all');
  const [focusFilter, setFocusFilter] = useState<'all' | 'consented' | 'high_priority'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    void listUnifiedComplaints().then(setComplaints);
  }, []);

  const selectedIssue = selectedId
    ? complaints.find((c) => c.complaintId === selectedId) ?? null
    : null;

  const selectedPhotoUrls = useMemo(() => {
    if (!selectedIssue || !selectedIssue.mediaConsent) return [];
    return selectedIssue.citizenPhotos.map((p) => ({
      id: p.id,
      url: URL.createObjectURL(p.blob),
      name: p.fileName,
    }));
  }, [selectedIssue]);

  const selectedVoiceUrl = useMemo(() => {
    if (!selectedIssue || !selectedIssue.mediaConsent || !selectedIssue.citizenVoiceNote) {
      return null;
    }
    return URL.createObjectURL(selectedIssue.citizenVoiceNote.blob);
  }, [selectedIssue]);

  useEffect(() => {
    return () => {
      selectedPhotoUrls.forEach((p) => URL.revokeObjectURL(p.url));
      if (selectedVoiceUrl) URL.revokeObjectURL(selectedVoiceUrl);
    };
  }, [selectedPhotoUrls, selectedVoiceUrl]);

  const prolongedCount = complaints.filter(isComplaintOverdue).length;
  const highPriorityCount = complaints.filter(
    (c) => c.severity === 'high' || c.severity === 'urgent'
  ).length;
  const consentedCount = complaints.filter((c) => c.mediaConsent).length;

  const maxCategoryCount = Math.max(
    1,
    ...COMPLAINT_CATEGORIES.map(
      (cat) => complaints.filter((c) => c.categoryId === cat.id).length
    )
  );

  const gpDistribution = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    complaints.forEach((c) => {
      const label = language === 'kn' ? c.gramPanchayatNameKn : c.gramPanchayatNameEn;
      const existing = counts.get(c.gramPanchayatNameEn);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(c.gramPanchayatNameEn, { label, count: 1 });
      }
    });
    return Array.from(counts.values()).sort((a, b) => b.count - a.count);
  }, [complaints, language]);

  const maxGpCount = Math.max(1, ...gpDistribution.map((g) => g.count));

  const filteredIssues = useMemo(() => {
    const q = search.trim().toLowerCase();
    return complaints.filter((c) => {
      if (categoryFilter !== 'all' && c.categoryId !== categoryFilter) return false;
      if (focusFilter === 'consented' && !c.mediaConsent) return false;
      if (
        focusFilter === 'high_priority' &&
        c.severity !== 'high' &&
        c.severity !== 'urgent'
      ) {
        return false;
      }
      if (q) {
        const text = [
          c.complaintId,
          c.locationLabelKn,
          c.locationLabelEn,
          c.villageNameKn,
          c.villageNameEn,
          c.gramPanchayatNameKn,
          c.gramPanchayatNameEn,
          c.citizenDescription ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [complaints, categoryFilter, focusFilter, search]);

  if (selectedIssue) {
    const cat = COMPLAINT_CATEGORIES.find((c) => c.id === selectedIssue.categoryId);
    const daysOpen = getDaysSince(selectedIssue.submittedAt);

    return (
      <section className="journalist-portal">
        <div className="container">
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSelectedId(null)}
            >
              <ArrowLeftIcon width={18} height={18} />
              <span>{t.dossier.backToFeed}</span>
            </button>
          </div>

          <div className="journalist-hero-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 'var(--space-3)', alignItems: 'center' }}>
              <div>
                <span className="section-eyebrow">{t.dossier.title}</span>
                <h1 className="admin-page-title">{selectedIssue.complaintId}</h1>
                <p className="admin-page-subtitle">
                  {language === 'kn' ? cat?.labelKn : cat?.labelEn} •{' '}
                  {language === 'kn'
                    ? selectedIssue.locationLabelKn
                    : selectedIssue.locationLabelEn}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className={`status-badge status-badge--${selectedIssue.status}`}>
                  {panchayatT.statusLabels[selectedIssue.status]}
                </span>
                <span className={`priority-badge priority-badge--${selectedIssue.severity}`}>
                  {panchayatT.severityLabels[selectedIssue.severity]}
                </span>
              </div>
            </div>
          </div>

          <div className="demo-disclosure-banner" role="note">
            <AlertIcon width={20} height={20} />
            <span>{t.dossier.verificationNotice}</span>
          </div>

          <div className="detail-workspace-grid">
            {/* Public Report & Consent-Gated Evidence */}
            <section className="panel-card">
              <h2 className="panel-title">{t.dossier.evidenceSectionTitle}</h2>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: 'var(--space-4)' }}>
                <span
                  className={`consent-pill ${
                    selectedIssue.mediaConsent ? 'is-granted' : 'is-restricted'
                  }`}
                >
                  <ShieldIcon width={15} height={15} />
                  <span>
                    {selectedIssue.mediaConsent
                      ? t.issueCard.consentGranted
                      : t.issueCard.consentRestricted}
                  </span>
                </span>

                {selectedIssue.status !== 'resolved' && selectedIssue.status !== 'rejected' && (
                  <span className="duration-pill">
                    <ClockIcon width={15} height={15} />
                    <span>
                      {t.issueCard.daysOpenLabel}: {daysOpen} {t.issueCard.daysUnit}
                    </span>
                  </span>
                )}
              </div>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <span className="unverified-tag" style={{ marginBottom: '0.45rem' }}>
                  {t.issueCard.unverifiedReportBadge}
                </span>
                <p style={{ margin: '0.35rem 0 0' }}>
                  {selectedIssue.citizenDescription ?? t.issueCard.noDescription}
                </p>
              </div>

              {selectedIssue.mediaConsent ? (
                <div className="journalist-privacy-box" style={{ backgroundColor: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)', color: 'var(--color-primary-deep)', marginBottom: 'var(--space-4)' }}>
                  <CheckCircleIcon width={19} height={19} />
                  <span>{t.dossier.evidenceConsentedNote}</span>
                </div>
              ) : (
                <div className="journalist-privacy-box" style={{ marginBottom: 'var(--space-4)' }}>
                  <ShieldIcon width={19} height={19} />
                  <span>{t.dossier.evidenceWithheldMessage}</span>
                </div>
              )}

              {selectedIssue.mediaConsent && selectedPhotoUrls.length > 0 && (
                <div className="evidence-photo-grid" style={{ marginBottom: 'var(--space-4)' }}>
                  {selectedPhotoUrls.map((p) => (
                    <div key={p.id} className="evidence-photo-card">
                      <img src={p.url} alt={p.name} />
                    </div>
                  ))}
                </div>
              )}

              {selectedIssue.mediaConsent && selectedVoiceUrl && (
                <audio controls src={selectedVoiceUrl} className="voice-audio-player" />
              )}
            </section>

            {/* Official Responses & Auditable Timeline */}
            <section className="panel-card">
              <h2 className="panel-title">{t.dossier.officialActionsTitle}</h2>
              <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', marginBottom: 'var(--space-5)' }}>
                {selectedIssue.resolution?.actionTaken || selectedIssue.latestActionNote ? (
                  <p style={{ margin: 0, fontWeight: 600 }}>
                    {selectedIssue.resolution?.actionTaken || selectedIssue.latestActionNote}
                  </p>
                ) : (
                  <p style={{ margin: 0, color: 'var(--color-ink-muted)' }}>
                    {t.issueCard.noOfficialActionYet}
                  </p>
                )}
              </div>

              <h3 className="panel-title">{t.dossier.timelineTitle}</h3>
              <ol className="audit-timeline-list">
                {selectedIssue.auditTrail.map((entry) => (
                  <li key={entry.id} className="audit-entry-card">
                    <div className="audit-meta-row">
                      <strong>
                        {language === 'kn' ? entry.actorRoleKn : entry.actorRoleEn}
                      </strong>
                      <span>{formatLocalizedDate(entry.timestamp, language)}</span>
                    </div>
                    <div style={{ fontWeight: 700 }}>
                      {language === 'kn' ? entry.summaryKn : entry.summaryEn}
                    </div>
                    {entry.details && (
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)', marginTop: '0.25rem' }}>
                        {entry.details}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="journalist-portal">
      <div className="container">
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <button type="button" className="btn btn-secondary" onClick={onExitPortal}>
            <ArrowLeftIcon width={18} height={18} />
            <span>{panchayatT.nav.backToHome}</span>
          </button>
        </div>

        <div className="demo-disclosure-banner" role="note">
          <AlertIcon width={20} height={20} />
          <div>
            <strong>{t.demoBannerTitle}: </strong>
            <span>{t.demoBannerBody}</span>
          </div>
        </div>

        <div className="journalist-hero-card">
          <span className="section-eyebrow">{t.eyebrow}</span>
          <h1 className="admin-page-title">{t.title}</h1>
          <p className="admin-page-subtitle">{t.subtitle}</p>
        </div>

        <div className="journalist-privacy-box" role="note">
          <ShieldIcon width={21} height={21} />
          <div>
            <strong>{t.privacyNoticeTitle}: </strong>
            <span>{t.privacyNoticeBody}</span>
          </div>
        </div>

        {/* Public-Interest Overview KPIs */}
        <div className="journalist-kpi-grid">
          <div className="kpi-card kpi-card--blue">
            <span className="kpi-label">{t.stats.totalPublicIssues}</span>
            <strong className="kpi-value">{complaints.length}</strong>
          </div>
          <div className="kpi-card kpi-card--danger">
            <span className="kpi-label">{t.stats.prolongedUnresolved}</span>
            <strong className="kpi-value">{prolongedCount}</strong>
          </div>
          <div className="kpi-card kpi-card--accent">
            <span className="kpi-label">{t.stats.highUrgentIssues}</span>
            <strong className="kpi-value">{highPriorityCount}</strong>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">{t.stats.consentedEvidence}</span>
            <strong className="kpi-value">{consentedCount}</strong>
          </div>
        </div>

        {/* Category & Geographic Analytics */}
        <div className="dashboard-two-col" style={{ marginBottom: 'var(--space-6)' }}>
          <div className="panel-card">
            <h2 className="panel-title">{t.analytics.categoryHeading}</h2>
            <div className="bar-list">
              {COMPLAINT_CATEGORIES.map((cat) => {
                const count = complaints.filter((c) => c.categoryId === cat.id).length;
                const pct = Math.round((count / maxCategoryCount) * 100);
                return (
                  <div key={cat.id} className="bar-row">
                    <div className="bar-row-meta">
                      <span>{language === 'kn' ? cat.labelKn : cat.labelEn}</span>
                      <span>
                        {count} {t.analytics.issuesCountUnit}
                      </span>
                    </div>
                    <div className="bar-track" aria-hidden="true">
                      <div className="bar-fill bar-fill--blue" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel-card">
            <h2 className="panel-title">{t.analytics.districtHeading}</h2>
            <div className="bar-list">
              {gpDistribution.map((gp) => {
                const pct = Math.round((gp.count / maxGpCount) * 100);
                return (
                  <div key={gp.label} className="bar-row">
                    <div className="bar-row-meta">
                      <span>{gp.label}</span>
                      <span>
                        {gp.count} {t.analytics.issuesCountUnit}
                      </span>
                    </div>
                    <div className="bar-track" aria-hidden="true">
                      <div className="bar-fill bar-fill--accent" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar" style={{ marginBottom: 'var(--space-6)' }}>
          <div className="form-field">
            <label htmlFor="journalist-search" className="sr-only">
              {t.filters.searchPlaceholder}
            </label>
            <input
              id="journalist-search"
              type="search"
              className="form-input"
              value={search}
              placeholder={t.filters.searchPlaceholder}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="journalist-cat" className="form-label">
              {t.filters.categoryFilter}
            </label>
            <select
              id="journalist-cat"
              className="form-select"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'all' | ComplaintCategoryId)
              }
            >
              <option value="all">{t.filters.allOption}</option>
              {COMPLAINT_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {language === 'kn' ? cat.labelKn : cat.labelEn}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="journalist-focus" className="form-label">
              {t.filters.consentFilter}
            </label>
            <select
              id="journalist-focus"
              className="form-select"
              value={focusFilter}
              onChange={(e) =>
                setFocusFilter(e.target.value as 'all' | 'consented' | 'high_priority')
              }
            >
              <option value="all">{t.filters.allOption}</option>
              <option value="consented">{t.filters.consentedOnly}</option>
              <option value="high_priority">{t.filters.highPriorityOnly}</option>
            </select>
          </div>
        </div>

        {/* Issue Feed */}
        <div className="journalist-issues-grid">
          {filteredIssues.map((issue) => {
            const cat = COMPLAINT_CATEGORIES.find((c) => c.id === issue.categoryId);
            const daysOpen = getDaysSince(issue.submittedAt);

            return (
              <article key={issue.complaintId} className="journalist-issue-card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                  <strong>{issue.complaintId}</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <span className={`status-badge status-badge--${issue.status}`}>
                      {panchayatT.statusLabels[issue.status]}
                    </span>
                    <span className={`priority-badge priority-badge--${issue.severity}`}>
                      {panchayatT.severityLabels[issue.severity]}
                    </span>
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>
                    {language === 'kn' ? cat?.labelKn : cat?.labelEn} —{' '}
                    {language === 'kn' ? issue.villageNameKn : issue.villageNameEn}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)' }}>
                    {language === 'kn' ? issue.gramPanchayatNameKn : issue.gramPanchayatNameEn}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  <span
                    className={`consent-pill ${
                      issue.mediaConsent ? 'is-granted' : 'is-restricted'
                    }`}
                  >
                    <ShieldIcon width={14} height={14} />
                    <span>
                      {issue.mediaConsent
                        ? t.issueCard.consentGranted
                        : t.issueCard.consentRestricted}
                    </span>
                  </span>

                  {issue.status !== 'resolved' && issue.status !== 'rejected' ? (
                    <span className="duration-pill">
                      <ClockIcon width={14} height={14} />
                      <span>
                        {t.issueCard.daysOpenLabel}: {daysOpen} {t.issueCard.daysUnit}
                      </span>
                    </span>
                  ) : (
                    <span className="consent-pill is-granted">
                      <CheckCircleIcon width={14} height={14} />
                      <span>{t.issueCard.resolvedLabel}</span>
                    </span>
                  )}
                </div>

                <div>
                  <span className="unverified-tag" style={{ marginBottom: '0.35rem' }}>
                    {t.issueCard.unverifiedReportBadge}
                  </span>
                  <p style={{ margin: '0.25rem 0 0', fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                    {issue.citizenDescription ?? t.issueCard.noDescription}
                  </p>
                </div>

                <div style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', fontSize: 'var(--text-sm)' }}>
                  <strong>{t.issueCard.officialResponseLabel}: </strong>
                  <span>
                    {issue.resolution?.actionTaken ||
                      issue.latestActionNote ||
                      t.issueCard.noOfficialActionYet}
                  </span>
                </div>

                <div style={{ marginTop: 'auto' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setSelectedId(issue.complaintId);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <span>{t.issueCard.openDossierBtn}</span>
                    <ArrowRightIcon width={17} height={17} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
