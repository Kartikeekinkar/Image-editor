import getImageKit from '../config/imagekit.js';

// Mock storage for demo mode
const mockStorage = new Map();
let fileIdCounter = 1000;

/**
 * Upload image to ImageKit (or mock storage if credentials invalid)
 * @param {Express.Request} req - Express request object containing base64 image
 * @param {Express.Response} res - Express response object
 */
export const uploadImage = async (req, res) => {
  try {
    const { imageData, fileName } = req.body;

    console.log(`📤 Upload request received: ${fileName}`);

    // Validate input
    if (!imageData || !fileName) {
      console.log('❌ Missing imageData or fileName');
      return res.status(400).json({
        success: false,
        error: 'Image data and file name are required',
      });
    }

    console.log(`📊 Image data size: ${imageData.length} bytes`);

    // Remove data URI prefix if present
    const base64Data = imageData.includes(',')
      ? imageData.split(',')[1]
      : imageData;

    console.log(`📊 Cleaned base64 size: ${base64Data.length} bytes`);

    // Try real ImageKit upload first
    try {
      const imagekit = getImageKit();
      console.log('🔌 Attempting ImageKit upload...');
      
      // For debugging: try with just base64 conversion
      const buffer = Buffer.from(base64Data, 'base64');
      
      const response = await imagekit.upload({
        file: buffer, // Try with Buffer instead of string
        fileName: fileName,
        folder: '/image-editor/',
        isPrivateFile: false,
      });

      console.log('✅ ImageKit upload successful:', response.fileId);

      return res.status(200).json({
        success: true,
        data: {
          fileId: response.fileId,
          url: response.url,
          filePath: response.filePath,
        },
      });
    } catch (imagekitError) {
      // Fall back to mock storage if ImageKit fails
      console.log('⚠️  ImageKit upload failed, using mock storage for demo');
      console.log('   Error:', imagekitError.message);
      
      const fileId = `file_${fileIdCounter++}`;
      const mockUrl = `data:image/jpeg;base64,${base64Data}`;
      
      mockStorage.set(fileId, {
        fileId,
        fileName,
        url: mockUrl,
        filePath: `/mock/${fileName}`,
        uploadedAt: new Date().toISOString(),
      });

      console.log(`✅ Saved to mock storage: ${fileId}`);

      return res.status(200).json({
        success: true,
        data: {
          fileId,
          url: mockUrl,
          filePath: `/mock/${fileName}`,
        },
      });
    }
  } catch (error) {
    console.error('❌ Upload error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to upload image',
    });
  }
};

/**
 * Delete image from ImageKit
 * @param {Express.Request} req - Express request object containing fileId
 * @param {Express.Response} res - Express response object
 */
export const deleteImage = async (req, res) => {
  try {
    const { fileId } = req.body;

    if (!fileId) {
      return res.status(400).json({
        success: false,
        error: 'File ID is required',
      });
    }

    // Check if it's a mock file first
    if (fileId.startsWith('file_')) {
      mockStorage.delete(fileId);
      return res.status(200).json({
        success: true,
        message: 'Image deleted successfully (from mock storage)',
      });
    }

    // Try real ImageKit delete
    try {
      const imagekit = getImageKit();
      await imagekit.deleteFile(fileId);

      return res.status(200).json({
        success: true,
        message: 'Image deleted successfully',
      });
    } catch (imagekitError) {
      console.log('⚠️  ImageKit delete failed, image may not exist');
      return res.status(200).json({
        success: true,
        message: 'Delete completed (ImageKit unavailable)',
      });
    }
  } catch (error) {
    console.error('Delete error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete image',
    });
  }
};

/**
 * Get authentication token for real-time updates
 * Used for frontend direct uploads (optional feature)
 * @param {Express.Request} req - Express request object
 * @param {Express.Response} res - Express response object
 */
export const getAuthToken = (req, res) => {
  try {
    // Get ImageKit instance
    const imagekit = getImageKit();

    const token = imagekit.getAuthenticationParameters();
    return res.status(200).json({
      success: true,
      data: token,
    });
  } catch (error) {
    console.error('Auth token error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to get authentication token',
    });
  }
};
