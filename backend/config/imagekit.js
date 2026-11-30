import ImageKit from 'imagekit';

let imagekitInstance = null;

/**
 * Get ImageKit instance - lazily initialized to ensure env vars are loaded
 */
export default function getImageKit() {
  if (!imagekitInstance) {
    const config = {
      publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
      urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
    };
    
    console.log('ImageKit config:', {
      publicKey: config.publicKey ? '✓ Loaded' : '✗ Missing',
      privateKey: config.privateKey ? '✓ Loaded' : '✗ Missing',
      urlEndpoint: config.urlEndpoint || '✗ Missing',
    });
    
    imagekitInstance = new ImageKit(config);
  }
  return imagekitInstance;
}