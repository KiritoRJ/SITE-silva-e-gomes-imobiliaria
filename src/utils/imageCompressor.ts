export interface CompressedImageResult {
  dataUrl: string;
  originalSizeKb: number;
  compressedSizeKb: number;
  width: number;
  height: number;
  format: 'webp' | 'jpeg';
}

/**
 * Compresses an image file in the browser using HTML5 Canvas.
 * Converts to WebP (or JPEG if unsupported) with max dimensions of 1200x1200px and 0.8 quality.
 * Returns the base64 code string ready to be stored in localStorage, JSON, or code.
 */
export async function compressImageFile(
  file: File,
  maxWidth = 1200,
  maxHeight = 1200,
  quality = 0.8
): Promise<CompressedImageResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect-ratio preserved dimensions
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }

        // Draw and compress
        ctx.drawImage(img, 0, 0, width, height);

        // Try WebP first for optimal compression
        let format: 'webp' | 'jpeg' = 'webp';
        let dataUrl = canvas.toDataURL('image/webp', quality);

        // Fallback to JPEG if browser doesn't support WebP export
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
          format = 'jpeg';
        }

        const originalSizeKb = Math.round(file.size / 1024);
        // Estimate base64 byte size: 3/4 of string length minus prefix
        const base64Length = dataUrl.length - (dataUrl.indexOf(',') + 1);
        const compressedSizeKb = Math.round((base64Length * 3) / 4 / 1024);

        resolve({
          dataUrl,
          originalSizeKb,
          compressedSizeKb,
          width,
          height,
          format,
        });
      };

      img.onerror = () => {
        reject(new Error('Falha ao carregar a imagem para conversão'));
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = () => {
      reject(new Error('Falha ao ler o arquivo selecionado'));
    };

    reader.readAsDataURL(file);
  });
}
