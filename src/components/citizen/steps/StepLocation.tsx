import { useEffect, useState } from 'react';
import { useSpeechToText } from '../../../hooks/useSpeechToText';
import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { Language } from '../../../i18n/types';
import {
  ensureLgdLocationsLoaded,
  formatLgdLocationHierarchy,
  getLgdDistricts,
  getLgdGramPanchayatsForTaluk,
  getLgdTaluksForDistrict,
  getLgdVillagesForSelection,
  isLgdLocationsLoaded,
  UNMAPPED_GP_ID,
} from '../../../services/karnatakaLocationService';
import type { ComplaintLocation } from '../../../types/complaint';
import { AlertIcon, CheckCircleIcon, GpsIcon, StopIcon, VoiceIcon, VolumeIcon } from '../../Icons';

interface StepLocationProps {
  language: Language;
  t: CitizenPortalTranslation['report'];
  location: ComplaintLocation;
  onChangeLocation: (location: ComplaintLocation) => void;
  isSpeaking: boolean;
  onSpeakText: (text: string) => void;
}

const WARD_SUGGESTIONS_KN = [
  'ವಾರ್ಡ್ ೧',
  'ವಾರ್ಡ್ ೨',
  'ವಾರ್ಡ್ ೩',
  'ವಾರ್ಡ್ ೪',
  'ವಾರ್ಡ್ ೫',
  'ಮುಖ್ಯ ಬೀದಿ',
];

const WARD_SUGGESTIONS_EN = [
  'Ward 1',
  'Ward 2',
  'Ward 3',
  'Ward 4',
  'Ward 5',
  'Main Street',
];

export function StepLocation({
  language,
  t,
  location,
  onChangeLocation,
  isSpeaking,
  onSpeakText,
}: StepLocationProps) {
  const [detectingGps, setDetectingGps] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [lgdReady, setLgdReady] = useState(() => isLgdLocationsLoaded());
  const [lgdLoadError, setLgdLoadError] = useState(false);
  const [lgdRetryNonce, setLgdRetryNonce] = useState(0);

  useEffect(() => {
    if (lgdReady) return;
    let active = true;
    setLgdLoadError(false);
    void ensureLgdLocationsLoaded().then((loaded) => {
      if (!active) return;
      if (loaded) {
        setLgdReady(true);
      } else {
        setLgdLoadError(true);
      }
    });
    return () => {
      active = false;
    };
  }, [lgdReady, lgdRetryNonce]);

  const speech = useSpeechToText(language, (transcript) => {
    const nextLandmark = location.landmark
      ? `${location.landmark} ${transcript}`
      : transcript;
    onChangeLocation({ ...location, landmark: nextLandmark });
  });

  const districts = getLgdDistricts();
  const taluks = getLgdTaluksForDistrict(location.districtId);
  const { panchayats, unmappedVillageCount } = lgdReady
    ? getLgdGramPanchayatsForTaluk(location.talukId)
    : { panchayats: [], unmappedVillageCount: 0 };
  const villages = lgdReady
    ? getLgdVillagesForSelection(location.talukId, location.gramPanchayatId)
    : [];

  const handleDetectGps = () => {
    setGpsError(null);
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsError(t.stepC.gpsErrorUnsupported);
      return;
    }

    setDetectingGps(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        onChangeLocation({
          ...location,
          locationSource: 'gps_adjusted',
          gpsCoordinates: {
            lat: latitude,
            lng: longitude,
            accuracyMeters: Math.round(accuracy),
          },
        });
        setDetectingGps(false);
      },
      (err) => {
        setDetectingGps(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGpsError(t.stepC.gpsErrorDenied);
        } else {
          setGpsError(t.stepC.gpsErrorUnavailable);
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleDistrictChange = (districtId: string) => {
    onChangeLocation({
      ...location,
      districtId,
      talukId: '',
      gramPanchayatId: '',
      villageId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleTalukChange = (talukId: string) => {
    onChangeLocation({
      ...location,
      talukId,
      gramPanchayatId: '',
      villageId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleGpChange = (gramPanchayatId: string) => {
    onChangeLocation({
      ...location,
      gramPanchayatId,
      villageId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleVillageChange = (villageId: string) => {
    onChangeLocation({
      ...location,
      villageId,
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const currentHierarchyPreview = formatLgdLocationHierarchy(location, language);
  const wardSuggestions = language === 'kn' ? WARD_SUGGESTIONS_KN : WARD_SUGGESTIONS_EN;

  return (
    <div>
      <div className="step-header">
        <div>
          <h2 className="step-heading">{t.stepC.heading}</h2>
          <p className="step-instruction">{t.stepC.instruction}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={isSpeaking}
          onClick={() => onSpeakText(t.stepC.audioScript)}
        >
          {isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{isSpeaking ? t.stopStepAudioLabel : t.listenStepLabel}</span>
        </button>
      </div>

      <div className="step-info-banner" role="note">
        <AlertIcon width={20} height={20} />
        <span>{t.stepC.differentLocationNotice}</span>
      </div>

      <div className="gps-box">
        <button
          type="button"
          className="btn btn-primary"
          disabled={detectingGps}
          onClick={handleDetectGps}
        >
          <GpsIcon width={20} height={20} />
          <span>{detectingGps ? t.stepC.gpsDetecting : t.stepC.gpsButton}</span>
        </button>

        {gpsError && (
          <div className="step-error-banner" role="alert">
            <AlertIcon width={20} height={20} />
            <span>{gpsError}</span>
          </div>
        )}

        {location.gpsCoordinates && (
          <div className="gps-result-card">
            <p style={{ margin: '0 0 0.35rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {t.stepC.gpsSuccessTitle}
            </p>
            <p style={{ margin: '0 0 0.35rem', fontWeight: 700, fontSize: 'var(--text-sm)' }}>
              {location.gpsCoordinates.lat.toFixed(5)}, {location.gpsCoordinates.lng.toFixed(5)}{' '}
              (±{location.gpsCoordinates.accuracyMeters} m)
            </p>
            <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
              {t.stepC.gpsConfirmHint}
            </p>

            <div className="gps-action-row">
              {location.locationSource === 'gps_confirmed' ? (
                <span className="draft-pill">
                  <CheckCircleIcon width={16} height={16} />
                  <span>{t.stepC.gpsConfirmedBadge}</span>
                </span>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    onChangeLocation({ ...location, locationSource: 'gps_confirmed' })
                  }
                >
                  <CheckCircleIcon width={18} height={18} />
                  <span>{t.stepC.gpsConfirmButton}</span>
                </button>
              )}

              {location.locationSource === 'gps_confirmed' && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    onChangeLocation({ ...location, locationSource: 'gps_adjusted' })
                  }
                >
                  {t.stepC.gpsAdjustButton}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div>
        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-ink-secondary)',
            marginBottom: 'var(--space-4)',
          }}
        >
          {t.stepC.demoGeoNotice}
        </p>

        <h3 style={{ margin: '0 0 var(--space-4)', fontSize: 'var(--text-lg)' }}>
          {t.stepC.manualHeading}
        </h3>

        {!lgdReady && !lgdLoadError && (
          <p className="step-instruction" role="status" style={{ marginBottom: 'var(--space-3)' }}>
            {language === 'kn'
              ? 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಗ್ರಾಮ ಪಟ್ಟಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...'
              : 'Loading Karnataka Gram Panchayats and Villages...'}
          </p>
        )}

        {!lgdReady && lgdLoadError && (
          <div className="step-error-banner" role="alert" style={{ marginBottom: 'var(--space-3)' }}>
            <AlertIcon width={20} height={20} />
            <div style={{ flex: 1 }}>
              {language === 'kn'
                ? 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಗ್ರಾಮಗಳ ಡೇಟಾವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
                : 'Could not load Karnataka Gram Panchayat and village directory. Check connectivity and try again.'}
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setLgdRetryNonce((n) => n + 1)}
            >
              {language === 'kn' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Retry'}
            </button>
          </div>
        )}

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="loc-state" className="form-label">
              {t.stepC.stateLabel}
            </label>
            <input
              id="loc-state"
              type="text"
              className="form-input"
              value={t.stepC.stateValue}
              disabled
            />
          </div>

          <div className="form-field">
            <label htmlFor="loc-district" className="form-label">
              {t.stepC.districtLabel}
            </label>
            <select
              id="loc-district"
              className="form-select"
              value={location.districtId}
              onChange={(e) => handleDistrictChange(e.target.value)}
            >
              <option value="">{t.stepC.selectPlaceholder}</option>
              {districts.map((d) => (
                <option key={d.districtCode} value={d.districtCode}>
                  {language === 'kn' && d.nameLocal
                    ? `${d.nameLocal} (${d.nameEnglish})`
                    : d.nameLocal
                    ? `${d.nameEnglish} (${d.nameLocal})`
                    : d.nameEnglish}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="loc-taluk" className="form-label">
              {t.stepC.talukLabel}
            </label>
            <select
              id="loc-taluk"
              className="form-select"
              value={location.talukId}
              disabled={!location.districtId}
              onChange={(e) => handleTalukChange(e.target.value)}
            >
              <option value="">{t.stepC.selectPlaceholder}</option>
              {taluks.map((tk) => (
                <option key={tk.talukCode} value={tk.talukCode}>
                  {language === 'kn' && tk.nameLocal
                    ? `${tk.nameLocal} (${tk.nameEnglish})`
                    : tk.nameLocal
                    ? `${tk.nameEnglish} (${tk.nameLocal})`
                    : tk.nameEnglish}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="loc-gp" className="form-label">
              {t.stepC.gpLabel}
            </label>
            <select
              id="loc-gp"
              className="form-select"
              value={location.gramPanchayatId}
              disabled={!location.talukId || !lgdReady}
              onChange={(e) => handleGpChange(e.target.value)}
            >
              <option value="">{t.stepC.selectPlaceholder}</option>
              {panchayats.map((gp) => (
                <option key={gp.gramPanchayatCode} value={gp.gramPanchayatCode}>
                  {language === 'kn' && gp.nameLocal && gp.nameLocal.toLowerCase() !== gp.nameEnglish.toLowerCase()
                    ? `${gp.nameLocal} (${gp.nameEnglish})`
                    : gp.nameEnglish}
                </option>
              ))}
              {unmappedVillageCount > 0 && (
                <option value={UNMAPPED_GP_ID}>
                  {language === 'kn'
                    ? `ಪಂಚಾಯಿತಿ ನಕ್ಷೆ ಲಭ್ಯವಿಲ್ಲದ ಗ್ರಾಮಗಳು (${unmappedVillageCount})`
                    : `Villages without verified GP mapping (${unmappedVillageCount})`}
                </option>
              )}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="loc-village" className="form-label">
              {t.stepC.villageLabel}
            </label>
            <select
              id="loc-village"
              className="form-select"
              value={location.villageId}
              disabled={!location.gramPanchayatId || !lgdReady}
              onChange={(e) => handleVillageChange(e.target.value)}
            >
              <option value="">{t.stepC.selectPlaceholder}</option>
              {villages.map((v) => {
                const hasDistinctLocal =
                  Boolean(v.nameLocal) &&
                  v.nameLocal.trim().toLowerCase() !== v.nameEnglish.trim().toLowerCase();
                return (
                  <option key={v.villageCode} value={v.villageCode}>
                    {language === 'kn' && hasDistinctLocal
                      ? `${v.nameLocal} (${v.nameEnglish})`
                      : hasDistinctLocal
                      ? `${v.nameEnglish} (${v.nameLocal})`
                      : v.nameEnglish}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="loc-ward" className="form-label">
              {t.stepC.wardLabel}
            </label>
            <input
              id="loc-ward"
              type="text"
              list="ward-suggestions"
              className="form-input"
              value={location.wardId}
              placeholder={
                language === 'kn'
                  ? 'ಉದಾ: ವಾರ್ಡ್ ೩ ಅಥವಾ ಬಸವೇಶ್ವರ ಬೀದಿ'
                  : 'e.g., Ward 3 or Main Street'
              }
              onChange={(e) =>
                onChangeLocation({ ...location, wardId: e.target.value })
              }
            />
            <datalist id="ward-suggestions">
              {wardSuggestions.map((w) => (
                <option key={w} value={w} />
              ))}
            </datalist>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="loc-landmark" className="form-label">
              {t.stepC.landmarkLabel}
            </label>
            <div className="input-with-voice">
              <input
                id="loc-landmark"
                type="text"
                className="form-input"
                value={location.landmark}
                placeholder={t.stepC.landmarkPlaceholder}
                onChange={(e) =>
                  onChangeLocation({ ...location, landmark: e.target.value })
                }
              />
              {speech.isSupported && (
                <button
                  type="button"
                  className="btn btn-audio"
                  aria-pressed={speech.isListening}
                  onClick={speech.startListening}
                >
                  <VoiceIcon width={18} height={18} />
                  <span>
                    {speech.isListening
                      ? t.stepC.voiceLandmarkStopBtn
                      : t.stepC.voiceLandmarkBtn}
                  </span>
                </button>
              )}
            </div>
            {!speech.isSupported && (
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                {t.stepC.voiceLandmarkUnsupported}
              </span>
            )}
          </div>
        </div>

        {location.districtId && (
          <div
            style={{
              marginTop: 'var(--space-4)',
              padding: 'var(--space-3) var(--space-4)',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-primary-soft)',
              border: '1px solid var(--color-primary-border)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--color-primary-deep)',
            }}
          >
            {currentHierarchyPreview}
          </div>
        )}
      </div>
    </div>
  );
}
