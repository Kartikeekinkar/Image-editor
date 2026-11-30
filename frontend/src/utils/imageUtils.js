/**
 * Utility functions for image manipulation
 */

/**
 * Convert file to base64
 * @param {File} file - File object
 * @returns {Promise<string>} Base64 encoded file
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Download image from URL (with optional filters applied)
 * @param {string} url - Image URL
 * @param {string} fileName - File name for download
 * @param {Object} filters - Optional filter settings {brightness, contrast, saturation}
 * @param {Object} transformations - Optional transformation settings {rotation, flipHorizontal, flipVertical}
 */
export const downloadImage = async (url, fileName = 'edited-image.jpg', filters = null, transformations = null) => {
  try {
    // If no filters/transformations or it's an ImageKit URL, just download normally
    if (!filters && !transformations && !url.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }

    // For filtered images, use canvas to apply effects
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');

      // Apply transformations to canvas
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);

      if (transformations?.rotation) {
        ctx.rotate((transformations.rotation * Math.PI) / 180);
      }
      if (transformations?.flipHorizontal) {
        ctx.scale(-1, 1);
      }
      if (transformations?.flipVertical) {
        ctx.scale(1, -1);
      }

      ctx.translate(-canvas.width / 2, -canvas.height / 2);
      ctx.drawImage(img, 0, 0);
      ctx.restore();

      // Apply filters via canvas filter if supported
      if (filters && (filters.brightness !== 100 || filters.contrast !== 100 || filters.saturation !== 100)) {
        const filterString = `brightness(${filters.brightness || 100}%) contrast(${filters.contrast || 100}%) saturate(${filters.saturation || 100}%)`;
        ctx.filter = filterString;
        ctx.drawImage(img, 0, 0);
      }

      // Download canvas as image
      canvas.toBlob((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
      }, 'image/jpeg', 0.95);
    };

    img.onerror = () => {
      console.error('Failed to load image for download');
      // Fallback: try direct download
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    img.src = url;
  } catch (err) {
    console.error('Download error:', err);
    // Fallback: try direct download
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
};

/**
 * Build ImageKit transformation URL or apply CSS filters for local images
 * @param {string} baseUrl - Base ImageKit URL or data URI
 * @param {Object} transformations - Transformation parameters
 * @returns {string} Complete transformation URL or original URL if local
 */
export const buildImageKitUrl = (baseUrl, transformations) => {
  if (!baseUrl) return '';

  // Check if it's a data URI or mock URL (not an ImageKit URL)
  if (baseUrl.startsWith('data:') || baseUrl.startsWith('file:')) {
    // For local/mock images, just return the base URL
    // CSS filters will be applied in the component via style
    return baseUrl;
  }

  const urlParts = baseUrl.split('/upload/');
  if (urlParts.length !== 2) return baseUrl;

  const [domain, path] = urlParts;
  const params = new URLSearchParams();

  // Build transformation string
  let transformationString = '';

  if (transformations.brightness && transformations.brightness !== 100) {
    const brightnessValue = Math.round((transformations.brightness - 100) / 10);
    transformationString += `br:${brightnessValue},`;
  }

  if (transformations.contrast && transformations.contrast !== 100) {
    const contrastValue = Math.round((transformations.contrast - 100) / 10);
    transformationString += `co:${contrastValue},`;
  }

  if (transformations.saturation && transformations.saturation !== 100) {
    const saturationValue = Math.round((transformations.saturation - 100) / 10);
    transformationString += `sa:${saturationValue},`;
  }

  if (transformations.rotation && transformations.rotation !== 0) {
    transformationString += `r:${transformations.rotation},`;
  }

  if (transformations.flipHorizontal) {
    transformationString += `fl:fl,`;
  }

  if (transformations.flipVertical) {
    transformationString += `fl:fv,`;
  }

  // Remove trailing comma
  transformationString = transformationString.replace(/,$/, '');

  if (transformationString) {
    return `${domain}/upload/tr:${transformationString}/${path}`;
  }

  return baseUrl;
};

/**
 * Validate image file
 * @param {File} file - File to validate
 * @returns {Object} Validation result
 */
export const validateImageFile = (file) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Only JPG, PNG, and WEBP images are allowed',
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'Image size must be less than 5MB',
    };
  }

  return { valid: true };
};

/**
 * Generate unique file name
 * @param {string} originalName - Original file name
 * @returns {string} Unique file name
 */
export const generateFileName = (originalName) => {
  const timestamp = Date.now();
  const extension = originalName.split('.').pop();
  return `edited-${timestamp}.${extension}`;
};

/**
 * Convert filtered image to base64 string
 * @param {string} imageUrl - Image URL (base64 or regular URL)
 * @param {Object} filters - Filter settings {brightness, contrast, saturation}
 * @param {Object} transformations - Transformation settings {rotation, flipHorizontal, flipVertical}
 * @returns {Promise<string>} Base64 encoded image with filters applied
 */
export const getFilteredImageAsBase64 = async (imageUrl, filters = null, transformations = null) => {
  return new Promise((resolve, reject) => {
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');

        // Save canvas state
        ctx.save();

        // Apply transformations to canvas
        ctx.translate(canvas.width / 2, canvas.height / 2);

        if (transformations?.rotation) {
          ctx.rotate((transformations.rotation * Math.PI) / 180);
        }
        if (transformations?.flipHorizontal) {
          ctx.scale(-1, 1);
        }
        if (transformations?.flipVertical) {
          ctx.scale(1, -1);
        }

        ctx.translate(-canvas.width / 2, -canvas.height / 2);
        
        // Draw image with filters using globalCompositeOperation if needed
        if (filters && (filters.brightness !== 100 || filters.contrast !== 100 || filters.saturation !== 100)) {
          // Use canvas filter property if supported (modern browsers)
          try {
            const filterString = `brightness(${filters.brightness || 100}%) contrast(${filters.contrast || 100}%) saturate(${filters.saturation || 100}%)`;
            ctx.filter = filterString;
          } catch (e) {
            console.warn('Canvas filter not supported, using image as-is');
          }
        }

        ctx.drawImage(img, 0, 0);
        ctx.restore();

        // Convert canvas to base64 JPEG
        try {
          const base64String = canvas.toDataURL('image/jpeg', 0.95);
          resolve(base64String);
        } catch (err) {
          console.error('Canvas toDataURL error:', err);
          // Fallback: return original image
          resolve(imageUrl);
        }
      };

      img.onerror = (err) => {
        console.error('Image load error:', err);
        // Fallback: return original image
        resolve(imageUrl);
      };

      img.src = imageUrl;
    } catch (err) {
      console.error('getFilteredImageAsBase64 error:', err);
      // Fallback: return original image
      resolve(imageUrl);
    }
  });
};
