# Quick Reference Guide

## 🚀 Start Servers

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Then visit: **http://localhost:5173**

---

## 🔑 ImageKit Setup (Required)

1. Go to [imagekit.io](https://imagekit.io)
2. Sign up or log in
3. Go to **Settings → API Keys**
4. Copy these 3 values and add to `backend/.env`:

```env
IMAGEKIT_PRIVATE_KEY=xxxxxxxxxxxxxxxx
IMAGEKIT_PUBLIC_KEY=xxxxxxxxxxxxxxxx
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

---

## 📝 Environment Files

### Backend `.backend/.env`
```env
PORT=5000
NODE_ENV=development
IMAGEKIT_PRIVATE_KEY=your_key
IMAGEKIT_PUBLIC_KEY=your_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

### Frontend `frontend/.env` (optional)
```env
VITE_API_URL=http://localhost:5000
```

---

## 🎯 Features Checklist

- ✅ Image Upload (Drag & Drop)
- ✅ Brightness Slider
- ✅ Contrast Slider
- ✅ Saturation Slider
- ✅ Rotate Left/Right (+90°/-90°)
- ✅ Flip Horizontal/Vertical
- ✅ Real-time Preview
- ✅ Download Image
- ✅ Reset Filters
- ✅ Delete Original
- ✅ Error Handling
- ✅ Loading States
- ✅ Responsive Design

---

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "imagekit": "^4.1.4",
  "multer": "^1.4.5-lts.1"
}
```

### Frontend
```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "tailwindcss": "^3.4.1",
  "axios": "^1.6.2",
  "lucide-react": "^0.344.0"
}
```

---

## 🐛 Common Issues & Solutions

### ❌ Port 5000 in use
```bash
PORT=5001 npm run dev
```

### ❌ CORS Error
- Make sure backend is running on port 5000
- Check `VITE_API_URL=http://localhost:5000` in frontend/.env

### ❌ ImageKit upload fails
- Verify credentials in backend/.env
- Check ImageKit account is active

### ❌ Image preview not showing
- Check ImageKit URL endpoint is correct
- Verify image exists in ImageKit

---

## 📚 File Locations

| Component | File |
|-----------|------|
| Main App | `frontend/src/App.jsx` |
| Upload | `frontend/src/components/UploadSection.jsx` |
| Filters | `frontend/src/components/FilterControls.jsx` |
| Transforms | `frontend/src/components/TransformControls.jsx` |
| Actions | `frontend/src/components/ActionControls.jsx` |
| Preview | `frontend/src/components/ImagePreview.jsx` |
| API | `frontend/src/api/imageApi.js` |
| Utils | `frontend/src/utils/imageUtils.js` |
| Backend Server | `backend/server.js` |
| Image Controller | `backend/controllers/imageController.js` |
| Image Routes | `backend/routes/imageRoutes.js` |
| ImageKit Config | `backend/config/imagekit.js` |

---

## 🌐 API Endpoints

**Base URL:** `http://localhost:5000`

### Upload Image
```
POST /api/images/upload
Content-Type: application/json

{
  "imageData": "base64_string",
  "fileName": "image.jpg"
}
```

### Delete Image
```
POST /api/images/delete
Content-Type: application/json

{
  "fileId": "file_id"
}
```

### Health Check
```
GET /api/health
```

---

## 💡 Usage Tips

1. **Filters Stack** - Brightness + Contrast + Saturation work together
2. **Real-time** - All changes show instantly in preview
3. **Transformations** - Use ImageKit URL parameters
4. **Download** - Gets the transformed version, not original
5. **Delete** - Only removes original, not transformations

---

## 🎨 Image Transformation Examples

The app builds ImageKit URLs like:
```
https://ik.imagekit.io/your_id/upload/tr:br:50,co:30,sa:20,r:90/image.jpg
```

Where:
- `br:` = Brightness
- `co:` = Contrast
- `sa:` = Saturation
- `r:` = Rotation
- `fl:` = Flip

---

## 🚀 Production Deployment

### Backend (Environment Variables)
```
PORT=3001
NODE_ENV=production
IMAGEKIT_PRIVATE_KEY=xxxx
IMAGEKIT_PUBLIC_KEY=xxxx
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/xxxx
FRONTEND_URL=https://yourdomain.com
```

### Frontend (Build)
```bash
cd frontend
npm run build
npm run preview
```

---

**Last Updated:** April 4, 2026
