import express from 'express';
import { uploadImage, deleteImage, getAuthToken } from '../controllers/imageController.js';

const router = express.Router();

/**
 * POST /api/images/upload
 * Upload an image to ImageKit
 * Body: { imageData: base64string, fileName: string }
 */
router.post('/upload', uploadImage);

/**
 * POST /api/images/delete
 * Delete an image from ImageKit
 * Body: { fileId: string }
 */
router.post('/delete', deleteImage);

/**
 * GET /api/images/auth-token
 * Get authentication token for frontend
 */
router.get('/auth-token', getAuthToken);

export default router;
