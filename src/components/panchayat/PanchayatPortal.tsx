import { useCallback, useEffect, useState } from 'react';
import { PANCHAYAT_DEMO_OFFICIALS } from '../../data/panchayatDemoPersonnel';
import type { PanchayatPortalTranslation } from '../../i18n/portalDemoTranslations';
import type { Language } from '../../i18n/types';
import { listUnifiedComplaints } from '../../services/complaintService';
import type { PanchayatOfficial, UnifiedComplaintRecord } from '../../types/complaint';
import { AlertIcon, ArrowLeftIcon, ResolveIcon } from '../Icons';
import { PanchayatComplaintDetail } from './PanchayatComplaintDetail';
import { PanchayatComplaintList } from './PanchayatComplaintList';
import { PanchayatDashboard } from './PanchayatDashboard';
import './PanchayatPortal.css';

interface PanchayatPortalProps {
  language: Language;
  t: PanchayatPortalTranslation;
  onExitPortal: () => void;
}

type PanchayatTab = 'dashboard' | 'complaints' | 'detail';

export function PanchayatPortal({ language, t, onExitPortal }: PanchayatPortalProps) {
  const [tab, setTab] = useState<PanchayatTab>('dashboard');
  const [complaints, setComplaints] = useState<UnifiedComplaintRecord[]>([]);
  const [selectedComplaintId, setSelectedComplaintId] = useState<string | null>(null);
  const [activeOfficialId, setActiveOfficialId] = useState<string>(
    PANCHAYAT_DEMO_OFFICIALS[0].id
  );

  const loadComplaints = useCallback(async () => {
    const data = await listUnifiedComplaints();
    setComplaints(data);
  }, []);

  useEffect(() => {
    void loadComplaints();
  }, [loadComplaints]);

  const activeOfficial: PanchayatOfficial =
    PANCHAYAT_DEMO_OFFICIALS.find((o) => o.id === activeOfficialId) ??
    PANCHAYAT_DEMO_OFFICIALS[0];

  const selectedComplaint = selectedComplaintId
    ? complaints.find((c) => c.complaintId === selectedComplaintId) ?? null
    : null;

  const openComplaint = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    setTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="admin-portal">
      <div className="container">
        <div className="demo-disclosure-banner" role="note">
          <AlertIcon width={20} height={20} />
          <div>
            <strong>{t.demoBannerTitle}: </strong>
            <span>{t.demoBannerBody}</span>
          </div>
        </div>

        <div className="admin-shell">
          <aside className="admin-sidebar" aria-label="Panchayat navigation">
            <div>
              <span className="section-eyebrow" style={{ marginBottom: '0.4rem' }}>
                {t.eyebrow}
              </span>
              <h2 className="admin-sidebar-title">{t.title}</h2>
            </div>

            <nav className="admin-nav-list">
              <button
                type="button"
                className={`admin-nav-btn ${tab === 'dashboard' ? 'is-active' : ''}`}
                onClick={() => setTab('dashboard')}
              >
                <ResolveIcon width={18} height={18} />
                <span>{t.nav.dashboard}</span>
              </button>

              <button
                type="button"
                className={`admin-nav-btn ${
                  tab === 'complaints' || tab === 'detail' ? 'is-active' : ''
                }`}
                onClick={() => setTab('complaints')}
              >
                <ResolveIcon width={18} height={18} />
                <span>
                  {t.nav.complaints} ({complaints.length})
                </span>
              </button>

              <button type="button" className="admin-nav-btn" onClick={onExitPortal}>
                <ArrowLeftIcon width={18} height={18} />
                <span>{t.nav.backToHome}</span>
              </button>
            </nav>

            <div className="admin-role-box">
              <label htmlFor="demo-official-selector" className="admin-role-label">
                {t.activeOfficialLabel}
              </label>
              <select
                id="demo-official-selector"
                className="form-select"
                style={{ minHeight: '44px', fontSize: '0.88rem' }}
                value={activeOfficialId}
                onChange={(e) => setActiveOfficialId(e.target.value)}
              >
                {PANCHAYAT_DEMO_OFFICIALS.map((off) => (
                  <option key={off.id} value={off.id}>
                    {language === 'kn' ? `${off.nameKn} (${off.roleKn})` : `${off.nameEn}`}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          <div className="admin-main">
            {tab === 'dashboard' && (
              <>
                <div className="admin-page-header">
                  <h1 className="admin-page-title">{t.nav.dashboard}</h1>
                  <p className="admin-page-subtitle">{t.subtitle}</p>
                </div>

                <PanchayatDashboard
                  language={language}
                  t={t}
                  complaints={complaints}
                  onOpenComplaint={openComplaint}
                />
              </>
            )}

            {tab === 'complaints' && (
              <PanchayatComplaintList
                language={language}
                t={t}
                complaints={complaints}
                onOpenComplaint={openComplaint}
              />
            )}

            {tab === 'detail' && selectedComplaint && (
              <PanchayatComplaintDetail
                language={language}
                t={t}
                complaint={selectedComplaint}
                activeOfficial={activeOfficial}
                onComplaintUpdated={loadComplaints}
                onBackToList={() => setTab('complaints')}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
