import { useState } from 'react';
import {
  formatLocationHierarchy,
  KARNATAKA_DEMO_DISTRICTS,
  suggestDemoLocationFromCoords,
} from '../../../data/karnatakaDemoLocations';
import { useSpeechToText } from '../../../hooks/useSpeechToText';
import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { Language } from '../../../i18n/types';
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
  const [showManualFields, setShowManualFields] = useState(true);

  const speech = useSpeechToText(language, (transcript) => {
    const nextLandmark = location.landmark
      ? `${location.landmark} ${transcript}`
      : transcript;
    onChangeLocation({ ...location, landmark: nextLandmark });
  });

  const selectedDistrict = KARNATAKA_DEMO_DISTRICTS.find(
    (d) => d.id === location.districtId
  );
  const selectedTaluk = selectedDistrict?.taluks.find((tk) => tk.id === location.talukId);
  const selectedGp = selectedTaluk?.gramPanchayats.find(
    (gp) => gp.id === location.gramPanchayatId
  );
  const selectedVillage = selectedGp?.villages.find((v) => v.id === location.villageId);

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
        const suggested = suggestDemoLocationFromCoords(latitude, longitude);
        onChangeLocation({
          ...location,
          ...suggested,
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
      wardId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleTalukChange = (talukId: string) => {
    onChangeLocation({
      ...location,
      talukId,
      gramPanchayatId: '',
      villageId: '',
      wardId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleGpChange = (gramPanchayatId: string) => {
    onChangeLocation({
      ...location,
      gramPanchayatId,
      villageId: '',
      wardId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleVillageChange = (villageId: string) => {
    onChangeLocation({
      ...location,
      villageId,
      wardId: '',
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const handleWardChange = (wardId: string) => {
    onChangeLocation({
      ...location,
      wardId,
      locationSource: location.gpsCoordinates ? 'gps_adjusted' : 'manual',
    });
  };

  const currentHierarchyPreview = formatLocationHierarchy(location, language);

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
            <p style={{ margin: '0 0 0.35rem', fontWeight: 600 }}>
              {currentHierarchyPreview}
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

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowManualFields(true)}
              >
                {t.stepC.gpsAdjustButton}
              </button>
            </div>
          </div>
        )}
      </div>

      {showManualFields && (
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
                {KARNATAKA_DEMO_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {language === 'kn' ? `${d.nameKn} (${d.nameEn})` : `${d.nameEn} (${d.nameKn})`}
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
                disabled={!selectedDistrict}
                onChange={(e) => handleTalukChange(e.target.value)}
              >
                <option value="">{t.stepC.selectPlaceholder}</option>
                {selectedDistrict?.taluks.map((tk) => (
                  <option key={tk.id} value={tk.id}>
                    {language === 'kn' ? `${tk.nameKn} (${tk.nameEn})` : `${tk.nameEn} (${tk.nameKn})`}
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
                disabled={!selectedTaluk}
                onChange={(e) => handleGpChange(e.target.value)}
              >
                <option value="">{t.stepC.selectPlaceholder}</option>
                {selectedTaluk?.gramPanchayats.map((gp) => (
                  <option key={gp.id} value={gp.id}>
                    {language === 'kn' ? gp.nameKn : gp.nameEn}
                  </option>
                ))}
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
                disabled={!selectedGp}
                onChange={(e) => handleVillageChange(e.target.value)}
              >
                <option value="">{t.stepC.selectPlaceholder}</option>
                {selectedGp?.villages.map((v) => (
                  <option key={v.id} value={v.id}>
                    {language === 'kn' ? v.nameKn : v.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="loc-ward" className="form-label">
                {t.stepC.wardLabel}
              </label>
              <select
                id="loc-ward"
                className="form-select"
                value={location.wardId}
                disabled={!selectedVillage}
                onChange={(e) => handleWardChange(e.target.value)}
              >
                <option value="">{t.stepC.selectPlaceholder}</option>
                {selectedVillage?.wards.map((w) => (
                  <option key={w.id} value={w.id}>
                    {language === 'kn' ? w.nameKn : w.nameEn}
                  </option>
                ))}
              </select>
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
        </div>
      )}
    </div>
  );
}
