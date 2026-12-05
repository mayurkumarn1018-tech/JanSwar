import { useEffect, useMemo, useRef, useState } from 'react';
import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { PhotoAttachment } from '../../../types/complaint';
import { formatFileSize, processImageFile } from '../../../utils/imageProcessor';
import { AlertIcon, CameraIcon, GalleryIcon, StopIcon, TrashIcon, VolumeIcon } from '../../Icons';

interface StepPhotoEvidenceProps {
  t: CitizenPortalTranslation['report'];
  photos: PhotoAttachment[];
  onChangePhotos: (photos: PhotoAttachment[]) => void;
  isSpeaking: boolean;
  onSpeakText: (text: string) => void;
}

const MAX_PHOTOS = 3;

export function StepPhotoEvidence({
  t,
  photos,
  onChangePhotos,
  isSpeaking,
  onSpeakText,
}: StepPhotoEvidenceProps) {
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);

  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const previewUrls = useMemo(
    () => photos.map((photo) => ({ id: photo.id, url: URL.createObjectURL(photo.blob) })),
    [photos]
  );

  useEffect(() => {
    return () => {
      previewUrls.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [previewUrls]);

  const handleFilesSelected = async (
    files: FileList | null,
    capturedVia: 'camera' | 'gallery',
    targetReplaceIndex: number | null = null
  ) => {
    if (!files || files.length === 0) return;

    setFileError(null);
    setProcessing(true);

    try {
      const file = files[0];
      const processed = await processImageFile(file);
      const attachment: PhotoAttachment = {
        id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        blob: processed.blob,
        fileName: file.name || 'photo.jpg',
        mimeType: processed.mimeType,
        sizeBytes: processed.sizeBytes,
        capturedVia,
      };

      if (targetReplaceIndex !== null && photos[targetReplaceIndex]) {
        const updated = [...photos];
        updated[targetReplaceIndex] = attachment;
        onChangePhotos(updated);
      } else if (photos.length < MAX_PHOTOS) {
        onChangePhotos([...photos, attachment]);
      }
    } catch {
      setFileError(t.stepB.errorInvalidFile);
    } finally {
      setProcessing(false);
      setReplaceIndex(null);
    }
  };

  const handleRemove = (index: number) => {
    onChangePhotos(photos.filter((_, i) => i !== index));
  };

  const canAddMore = photos.length < MAX_PHOTOS;

  return (
    <div>
      <div className="step-header">
        <div>
          <h2 className="step-heading">{t.stepB.heading}</h2>
          <p className="step-instruction">{t.stepB.instruction}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={isSpeaking}
          onClick={() => onSpeakText(t.stepB.audioScript)}
        >
          {isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{isSpeaking ? t.stopStepAudioLabel : t.listenStepLabel}</span>
        </button>
      </div>

      <div className="step-info-banner" role="note">
        <AlertIcon width={20} height={20} />
        <span>{t.stepB.optionalNote}</span>
      </div>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={(e) => {
          void handleFilesSelected(e.target.files, 'camera');
          e.target.value = '';
        }}
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          void handleFilesSelected(e.target.files, 'gallery');
          e.target.value = '';
        }}
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          void handleFilesSelected(e.target.files, 'camera', replaceIndex);
          e.target.value = '';
        }}
      />

      <div className="photo-capture-actions">
        <button
          type="button"
          className="btn btn-primary photo-upload-btn"
          disabled={!canAddMore || processing}
          onClick={() => cameraInputRef.current?.click()}
        >
          <CameraIcon width={22} height={22} />
          <span>{t.stepB.takePhotoBtn}</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary photo-upload-btn"
          disabled={!canAddMore || processing}
          onClick={() => galleryInputRef.current?.click()}
        >
          <GalleryIcon width={22} height={22} />
          <span>{t.stepB.chooseGalleryBtn}</span>
        </button>
      </div>

      <p className="step-instruction" style={{ marginBottom: 'var(--space-4)' }}>
        <strong>
          {t.stepB.photoCountLabel}: {photos.length} / {MAX_PHOTOS}
        </strong>{' '}
        — {t.stepB.maxPhotosNote}
      </p>

      {processing && (
        <p className="step-instruction" role="status">
          {t.stepB.processingLabel}
        </p>
      )}

      {fileError && (
        <div className="step-error-banner" role="alert">
          <AlertIcon width={20} height={20} />
          <span>{fileError}</span>
        </div>
      )}

      {photos.length > 0 && (
        <div className="photo-preview-grid">
          {photos.map((photo, index) => {
            const previewUrl = previewUrls.find((item) => item.id === photo.id)?.url;
            return (
              <div key={photo.id} className="photo-preview-card">
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt={`${photo.fileName}`}
                    className="photo-preview-img"
                  />
                )}
                <div className="photo-preview-meta">
                  <span className="photo-preview-name">
                    {photo.fileName} ({formatFileSize(photo.sizeBytes)})
                  </span>
                  <div className="photo-preview-actions">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setReplaceIndex(index);
                        replaceInputRef.current?.click();
                      }}
                    >
                      <CameraIcon width={18} height={18} />
                      <span>{t.stepB.retakeBtn}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleRemove(index)}
                    >
                      <TrashIcon width={18} height={18} />
                      <span>{t.stepB.removeBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
