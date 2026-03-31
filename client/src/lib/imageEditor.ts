/**
 * Image Editor Utilities
 * Provides functions for image manipulation using Canvas API
 */

export interface ImageEditorState {
  rotation: number; // 0, 90, 180, 270
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  blur: number; // 0 to 20
  grayscale: number; // 0 to 100
  sepia: number; // 0 to 100
  scale: number; // 0.1 to 3
  cropX: number;
  cropY: number;
  cropWidth: number;
  cropHeight: number;
}

export const DEFAULT_EDITOR_STATE: ImageEditorState = {
  rotation: 0,
  brightness: 0,
  contrast: 0,
  blur: 0,
  grayscale: 0,
  sepia: 0,
  scale: 1,
  cropX: 0,
  cropY: 0,
  cropWidth: 0,
  cropHeight: 0,
};

/**
 * Apply filters to image using Canvas
 */
export async function applyFilters(
  imageUrl: string,
  state: ImageEditorState
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      // Set canvas size based on rotation
      const isRotated = state.rotation === 90 || state.rotation === 270;
      canvas.width = isRotated ? img.height : img.width;
      canvas.height = isRotated ? img.width : img.height;

      // Apply transformations
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((state.rotation * Math.PI) / 180);
      ctx.scale(state.scale, state.scale);
      ctx.translate(-img.width / 2, -img.height / 2);

      // Apply filters via CSS filters
      ctx.filter = buildFilterString(state);
      ctx.drawImage(img, 0, 0);
      ctx.restore();

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}

/**
 * Build CSS filter string from editor state
 */
function buildFilterString(state: ImageEditorState): string {
  const filters: string[] = [];

  if (state.brightness !== 0) {
    filters.push(`brightness(${100 + state.brightness}%)`);
  }
  if (state.contrast !== 0) {
    filters.push(`contrast(${100 + state.contrast}%)`);
  }
  if (state.blur !== 0) {
    filters.push(`blur(${state.blur}px)`);
  }
  if (state.grayscale !== 0) {
    filters.push(`grayscale(${state.grayscale}%)`);
  }
  if (state.sepia !== 0) {
    filters.push(`sepia(${state.sepia}%)`);
  }

  return filters.join(' ') || 'none';
}

/**
 * Crop image
 */
export async function cropImage(
  imageUrl: string,
  x: number,
  y: number,
  width: number,
  height: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, x, y, width, height, 0, 0, width, height);

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}

/**
 * Resize image
 */
export async function resizeImage(
  imageUrl: string,
  width: number,
  height: number,
  maintainAspectRatio: boolean = true
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      let finalWidth = width;
      let finalHeight = height;

      if (maintainAspectRatio) {
        const aspectRatio = img.width / img.height;
        if (width / height > aspectRatio) {
          finalWidth = height * aspectRatio;
        } else {
          finalHeight = width / aspectRatio;
        }
      }

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      canvas.width = finalWidth;
      canvas.height = finalHeight;
      ctx.drawImage(img, 0, 0, finalWidth, finalHeight);

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}

/**
 * Add text overlay to image
 */
export async function addTextOverlay(
  imageUrl: string,
  text: string,
  options: {
    x: number;
    y: number;
    fontSize: number;
    fontFamily: string;
    color: string;
    backgroundColor?: string;
    opacity: number;
  }
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Draw background if specified
      if (options.backgroundColor) {
        ctx.fillStyle = options.backgroundColor;
        ctx.globalAlpha = options.opacity;
        ctx.fillRect(options.x - 5, options.y - options.fontSize - 5, 200, options.fontSize + 10);
        ctx.globalAlpha = 1;
      }

      // Draw text
      ctx.font = `${options.fontSize}px ${options.fontFamily}`;
      ctx.fillStyle = options.color;
      ctx.globalAlpha = options.opacity;
      ctx.fillText(text, options.x, options.y);
      ctx.globalAlpha = 1;

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}

/**
 * Rotate image
 */
export async function rotateImage(imageUrl: string, degrees: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }

      const isRotated = degrees === 90 || degrees === 270;
      canvas.width = isRotated ? img.height : img.width;
      canvas.height = isRotated ? img.width : img.height;

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((degrees * Math.PI) / 180);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageUrl;
  });
}

/**
 * Download image
 */
export function downloadImage(imageUrl: string, filename: string = 'image.png'): void {
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
