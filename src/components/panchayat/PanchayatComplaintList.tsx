import { useMemo, useState } from 'react';
import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type { PanchayatPortalTranslation } from '../../i18n/portalDemoTranslations';
import type { Language } from '../../i18n/types';
import type {
  ComplaintCategoryId,
  ComplaintRecordStatus,
  ComplaintSeverity,
  UnifiedComplaintRecord,
} from '../../types/complaint';
import { formatLocalizedDate, getDaysSince } from '../../utils/complaintMetrics';
import { ArrowRightIcon } from '../Icons';

interface PanchayatComplaintListProps {
  language: Language;
  t: PanchayatPortalTranslation;
  complaints: UnifiedComplaintRecord[];
  onOpenComplaint: (complaintId: string) => void;
}

export function PanchayatComplaintList({
  language,
  t,
  complaints,
  onOpenComplaint,
}: PanchayatComplaintListProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ComplaintCategoryId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ComplaintRecordStatus>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | ComplaintSeverity>('all');
  const [villageFilter, setVillageFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<'all' | '7' | '30'>('all');

  const villageOptions = useMemo(() => {
    const map = new Map<string, string>();
    complaints.forEach((c) => {
      const label = language === 'kn' ? c.villageNameKn : c.villageNameEn;
      map.set(c.villageNameEn, label);
    });
    return Array.from(map.entries());
  }, [complaints, language]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return complaints.filter((c) => {
      if (categoryFilter !== 'all' && c.categoryId !== categoryFilter) return false;
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (severityFilter !== 'all' && c.severity !== severityFilter) return false;
      if (villageFilter !== 'all' && c.villageNameEn !== villageFilter) return false;

      if (dateFilter !== 'all') {
        const limit = Number(dateFilter);
        if (getDaysSince(c.submittedAt) > limit) return false;
      }

      if (q) {
        const haystack = [
          c.complaintId,
          c.locationLabelKn,
          c.locationLabelEn,
          c.villageNameKn,
          c.villageNameEn,
          c.gramPanchayatNameKn,
          c.gramPanchayatNameEn,
          c.landmark ?? '',
          c.citizenDescription ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    complaints,
    search,
    categoryFilter,
    statusFilter,
    severityFilter,
    villageFilter,
    dateFilter,
  ]);

  const { management } = t;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      <div className="admin-page-header">
        <h2 className="admin-page-title">{management.title}</h2>
        <p className="admin-page-subtitle">{management.subtitle}</p>
      </div>

      {/* Search & Filters */}
      <div className="filter-bar">
        <div className="form-field filter-search-wide">
          <label htmlFor="panchayat-search" className="sr-only">
            {management.searchPlaceholder}
          </label>
          <input
            id="panchayat-search"
            type="search"
            className="form-input"
            value={search}
            placeholder={management.searchPlaceholder}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-category" className="form-label">
            {management.categoryFilter}
          </label>
          <select
            id="filter-category"
            className="form-select"
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as 'all' | ComplaintCategoryId)
            }
          >
            <option value="all">{management.allOption}</option>
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {language === 'kn' ? cat.labelKn : cat.labelEn}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-status" className="form-label">
            {management.statusFilter}
          </label>
          <select
            id="filter-status"
            className="form-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | ComplaintRecordStatus)
            }
          >
            <option value="all">{management.allOption}</option>
            {(Object.keys(t.statusLabels) as ComplaintRecordStatus[]).map((st) => (
              <option key={st} value={st}>
                {t.statusLabels[st]}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-severity" className="form-label">
            {management.severityFilter}
          </label>
          <select
            id="filter-severity"
            className="form-select"
            value={severityFilter}
            onChange={(e) =>
              setSeverityFilter(e.target.value as 'all' | ComplaintSeverity)
            }
          >
            <option value="all">{management.allOption}</option>
            {(Object.keys(t.severityLabels) as ComplaintSeverity[]).map((sev) => (
              <option key={sev} value={sev}>
                {t.severityLabels[sev]}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-village" className="form-label">
            {management.villageFilter}
          </label>
          <select
            id="filter-village"
            className="form-select"
            value={villageFilter}
            onChange={(e) => setVillageFilter(e.target.value)}
          >
            <option value="all">{management.allOption}</option>
            {villageOptions.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-date" className="form-label">
            {management.dateFilter}
          </label>
          <select
            id="filter-date"
            className="form-select"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as 'all' | '7' | '30')}
          >
            <option value="all">{management.allOption}</option>
            <option value="7">{management.dateLast7}</option>
            <option value="30">{management.dateLast30}</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel-card">
          <p style={{ margin: 0 }}>{management.emptyState}</p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="desktop-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>{management.columns.id}</th>
                  <th>{management.columns.category}</th>
                  <th>{management.columns.villageGp}</th>
                  <th>{management.columns.status}</th>
                  <th>{management.columns.priority}</th>
                  <th>{management.columns.assignedTo}</th>
                  <th>{management.columns.submitted}</th>
                  <th>{management.columns.updated}</th>
                  <th>{management.columns.action}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const cat = COMPLAINT_CATEGORIES.find((item) => item.id === c.categoryId);
                  return (
                    <tr key={c.complaintId}>
                      <td>
                        <strong>{c.complaintId}</strong>
                      </td>
                      <td>{language === 'kn' ? cat?.labelKn : cat?.labelEn}</td>
                      <td>
                        <div>
                          <strong>
                            {language === 'kn' ? c.villageNameKn : c.villageNameEn}
                          </strong>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>
                          {language === 'kn' ? c.gramPanchayatNameKn : c.gramPanchayatNameEn}
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge status-badge--${c.status}`}>
                          {t.statusLabels[c.status]}
                        </span>
                      </td>
                      <td>
                        <span className={`priority-badge priority-badge--${c.severity}`}>
                          {t.severityLabels[c.severity]}
                        </span>
                      </td>
                      <td>
                        {c.assignment
                          ? language === 'kn'
                            ? c.assignment.officialNameKn
                            : c.assignment.officialNameEn
                          : management.unassigned}
                      </td>
                      <td>{formatLocalizedDate(c.submittedAt, language, false)}</td>
                      <td>{formatLocalizedDate(c.lastUpdatedAt, language, false)}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          style={{ minHeight: '40px', padding: '0.4rem 0.85rem', fontSize: '0.88rem' }}
                          onClick={() => onOpenComplaint(c.complaintId)}
                        >
                          <span>{management.viewManageBtn}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Accessible Card View */}
          <div className="mobile-cases-list">
            {filtered.map((c) => {
              const cat = COMPLAINT_CATEGORIES.find((item) => item.id === c.categoryId);
              return (
                <article key={c.complaintId} className="mobile-case-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <strong style={{ fontSize: 'var(--text-lg)' }}>{c.complaintId}</strong>
                    <span className={`status-badge status-badge--${c.status}`}>
                      {t.statusLabels[c.status]}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                    <span className={`priority-badge priority-badge--${c.severity}`}>
                      {t.severityLabels[c.severity]}
                    </span>
                    <span style={{ fontWeight: 700 }}>
                      {language === 'kn' ? cat?.labelKn : cat?.labelEn}
                    </span>
                  </div>

                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                    {language === 'kn' ? c.villageNameKn : c.villageNameEn} •{' '}
                    {language === 'kn' ? c.gramPanchayatNameKn : c.gramPanchayatNameEn}
                  </div>

                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                    {management.columns.assignedTo}:{' '}
                    {c.assignment
                      ? language === 'kn'
                        ? c.assignment.officialNameKn
                        : c.assignment.officialNameEn
                      : management.unassigned}
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onOpenComplaint(c.complaintId)}
                  >
                    <span>{management.viewManageBtn}</span>
                    <ArrowRightIcon width={17} height={17} />
                  </button>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
