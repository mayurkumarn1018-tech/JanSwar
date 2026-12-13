import { useCallback, useEffect, useState } from 'react';
import type { CitizenPortalTranslation } from '../../i18n/citizenTypes';
import type { Language } from '../../i18n/types';
import { listLocalQueueItems, syncOfflineQueue } from '../../services/complaintService';
import { ensureLgdLocationsLoaded } from '../../services/karnatakaLocationService';
import {
  clearActiveDraft,
  createEmptyDraft,
  loadActiveDraft,
} from '../../services/offlineStorage';
import type { ComplaintDraft, LocalQueueItem } from '../../types/complaint';
import type { CitizenView } from '../Navbar';
import { CitizenHome } from './CitizenHome';
import './CitizenPortal.css';
import { GetHelpView } from './GetHelpView';
import { ReportWizard } from './ReportWizard';
import { TrackComplaintView } from './TrackComplaintView';

interface CitizenPortalProps {
  language: Language;
  t: CitizenPortalTranslation;
  activeView: CitizenView;
  isOnline: boolean;
  onNavigateView: (view: CitizenView) => void;
}

function hasMeaningfulDraftContent(draft: ComplaintDraft | null): boolean {
  if (!draft) return false;
  return Boolean(
    draft.categoryId ||
      draft.photos.length > 0 ||
      draft.location.districtId ||
      draft.textDescription.trim() ||
      draft.voiceNote
  );
}

export function CitizenPortal({
  language,
  t,
  activeView,
  isOnline,
  onNavigateView,
}: CitizenPortalProps) {
  const [savedDraft, setSavedDraft] = useState<ComplaintDraft | null>(null);
  const [wizardDraft, setWizardDraft] = useState<ComplaintDraft>(() => createEmptyDraft());
  const [queueItems, setQueueItems] = useState<LocalQueueItem[]>([]);
  const [trackQueryId, setTrackQueryId] = useState<string>('');
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [, setLgdReady] = useState(false);

  useEffect(() => {
    void ensureLgdLocationsLoaded().then(() => setLgdReady(true));
  }, []);

  const refreshLocalState = useCallback(async () => {
    const [loadedDraft, items] = await Promise.all([
      loadActiveDraft(),
      listLocalQueueItems(),
    ]);
    setSavedDraft(hasMeaningfulDraftContent(loadedDraft) ? loadedDraft : null);
    setQueueItems(items);
  }, []);

  useEffect(() => {
    void refreshLocalState();
  }, [refreshLocalState]);

  const handleSyncOfflineItems = useCallback(async () => {
    const syncedCount = await syncOfflineQueue();
    if (syncedCount > 0) {
      setSyncNotice(t.home.syncedBanner);
      await refreshLocalState();
    }
  }, [refreshLocalState, t.home.syncedBanner]);

  // Automatically sync offline queue when connectivity is restored.
  useEffect(() => {
    if (isOnline) {
      void handleSyncOfflineItems();
    }
  }, [isOnline, handleSyncOfflineItems]);

  const handleStartFreshReport = async () => {
    await clearActiveDraft();
    const fresh = createEmptyDraft();
    setSavedDraft(null);
    setWizardDraft(fresh);
    onNavigateView('report');
  };

  const handleResumeDraft = () => {
    if (savedDraft) {
      setWizardDraft(savedDraft);
    }
    onNavigateView('report');
  };

  const handleNavigateFromHome = (view: CitizenView) => {
    if (view === 'report') {
      if (savedDraft) {
        setWizardDraft(savedDraft);
      } else {
        setWizardDraft(createEmptyDraft());
      }
    }
    onNavigateView(view);
  };

  const handleTrackReference = (referenceId: string) => {
    setTrackQueryId(referenceId);
    onNavigateView('track');
  };

  return (
    <section className="citizen-portal">
      <div className="container">
        {activeView === 'home' && (
          <CitizenHome
            language={language}
            t={t}
            hasSavedDraft={Boolean(savedDraft)}
            savedDraft={savedDraft}
            queueItems={queueItems}
            isOnline={isOnline}
            syncNotice={syncNotice}
            onSyncNow={() => void handleSyncOfflineItems()}
            onNavigate={handleNavigateFromHome}
            onResumeDraft={handleResumeDraft}
            onDiscardDraft={() => void handleStartFreshReport()}
            onTrackReference={handleTrackReference}
          />
        )}

        {activeView === 'report' && (
          <ReportWizard
            language={language}
            t={t}
            initialDraft={wizardDraft}
            isOnline={isOnline}
            onDraftSaved={(next) => setSavedDraft(next)}
            onSubmitted={() => void refreshLocalState()}
            onTrackDemo={handleTrackReference}
            onBackHome={() => {
              void refreshLocalState();
              onNavigateView('home');
            }}
          />
        )}

        {activeView === 'track' && (
          <TrackComplaintView
            language={language}
            t={t}
            initialQueryId={trackQueryId}
            queueItems={queueItems}
            onBackHome={() => onNavigateView('home')}
          />
        )}

        {activeView === 'help' && (
          <GetHelpView
            language={language}
            t={t}
            onStartReport={() => handleNavigateFromHome('report')}
            onBackHome={() => onNavigateView('home')}
          />
        )}
      </div>
    </section>
  );
}
