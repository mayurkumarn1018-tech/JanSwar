/**
 * Resizes and compresses user-selected camera/gallery photos so offline IndexedDB
 * storage and rural mobile uploads stay fast and lightweight.
 */
export async function processImageFile(file: File): Promise<{
  blob: Blob;
  mimeType: string;
  sizeBytes: number;
}> {
  if (!file.type.startsWith('image/')) {
    throw new Error('INVALID_IMAGE_TYPE');
  }

  // Keep small files (< 350 KB) intact if canvas processing is unnecessary.
  if (file.size <= 350 * 1024) {
    return {
      blob: file,
      mimeType: file.type || 'image/jpeg',
      sizeBytes: file.size,
    };
  }

  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const maxDimension = 1280;
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          resolve({ blob: file, mimeType: file.type || 'image/jpeg', sizeBytes: file.size });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (compressed) => {
            URL.revokeObjectURL(objectUrl);
            if (compressed && compressed.size < file.size) {
              resolve({
                blob: compressed,
                mimeType: 'image/jpeg',
                sizeBytes: compressed.size,
              });
            } else {
              resolve({
                blob: file,
                mimeType: file.type || 'image/jpeg',
                sizeBytes: file.size,
              });
            }
          },
          'image/jpeg',
          0.82
        );
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve({ blob: file, mimeType: file.type || 'image/jpeg', sizeBytes: file.size });
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ blob: file, mimeType: file.type || 'image/jpeg', sizeBytes: file.size });
    };

    img.src = objectUrl;
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
