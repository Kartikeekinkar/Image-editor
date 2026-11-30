# Full Stack Image Editor - Complete Setup Guide

A modern, single-page image editor built with React, Express, and ImageKit.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Usage Guide](#usage-guide)
- [Troubleshooting](#troubleshooting)

## 🎨 Features

### Core Features Implemented

1. **Image Upload**
   - Drag-and-drop support
   - Click to upload
   - Support for JPG, PNG, WEBP
   - Max 5MB file size
   - Base64 encoding and server-side upload to ImageKit

2. **Live Image Preview**
   - Real-time preview of all edits
   - Responsive image display
   - Error handling for failed loads

3. **Image Filters**
   - **Brightness** (0-200%)
   - **Contrast** (0-200%)
   - **Saturation** (0-200%)
   - Real-time slider controls with visual feedback

4. **Transform Controls**
   - Rotate left (-90°)
   - Rotate right (+90°)
   - Flip horizontally
   - Flip vertically
   - Current rotation display

5. **Combined Transformations**
   - All filters and transformations work together
   - ImageKit URL-based transformations
   - Smooth real-time updates

6. **Reset Functionality**
   - Reset all filters and transformations
   - Restore original uploaded image

7. **Download Feature**
   - Download edited image as JPG
   - Direct download from ImageKit URL

8. **Delete Functionality**
   - Delete original image from ImageKit
   - Confirmation dialog for safety

### Bonus Features

- Loading indicators during upload/processing
- Drag-and-drop upload support
- Error messages and handling
- Responsive design (desktop and mobile)
- Clean, modern UI with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **ImageKit** - Image storage and processing
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

## 📁 Project Structure

```
full stack/
├── backend/
│   ├── config/
│   │   └── imagekit.js              # ImageKit configuration
│   ├── controllers/
│   │   └── imageController.js       # Image handling logic
│   ├── middleware/
│   │   └── errorHandler.js          # Error and logging middleware
│   ├── routes/
│   │   └── imageRoutes.js           # API routes
│   ├── .env                         # Environment variables (local)
│   ├── .env.example                 # Environment template
│   ├── .gitignore                   # Git ignore rules
│   ├── package.json                 # Dependencies
│   ├── server.js                    # Main server file
│   └── README.md                    # Backend documentation
│
└── frontend/
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    ├── src/
    │   ├── api/
    │   │   └── imageApi.js          # API communication
    │   ├── components/
    │   │   ├── UploadSection.jsx    # Upload component
    │   │   ├── FilterControls.jsx   # Filter sliders
    │   │   ├── TransformControls.jsx# Transform buttons
    │   │   ├── ActionControls.jsx   # Action buttons
    │   │   └── ImagePreview.jsx     # Preview component
    │   ├── utils/
    │   │   └── imageUtils.js        # Utility functions
    │   ├── App.jsx                  # Main app component
    │   ├── main.jsx                 # Entry point
    │   ├── index.css                # Global styles
    │   └── App.css                  # App styles
    ├── .env.example                 # Environment template
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── postcss.config.js            # PostCSS configuration
    ├── tailwind.config.js           # Tailwind configuration
    ├── vite.config.js               # Vite configuration
    └── README.md                    # Frontend documentation
```

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **ImageKit Account** with API credentials
- **Git** (optional)

### Get ImageKit Credentials

1. Sign up at [imagekit.io](https://imagekit.io)
2. Verify your email
3. Go to **Settings → API Keys**
4. Copy:
   - Private Key
   - Public Key
   - URL Endpoint (format: `https://ik.imagekit.io/your_id`)

## 🚀 Installation & Setup

### Step 1: Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd full\ stack

# Or navigate to your project directory
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Create .env file
cp .env.example .env

# Edit .env and add your ImageKit credentials
nano .env
# or use your preferred editor

# Install dependencies
npm install

# Verify installation
npm list
```

**Update `.env` with your ImageKit credentials:**

```env
PORT=5000
NODE_ENV=development

IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Create .env file
cp .env.example .env

# Edit .env if needed (update backend URL if different)
nano .env

# Install dependencies
npm install --legacy-peer-deps

# Verify installation
npm list
```

**`.env` file (optional, defaults are included):**

```env
VITE_API_URL=http://localhost:5000
VITE_IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
VITE_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

## ⚙️ Configuration

### Backend Configuration

**File: `backend/.env`**

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` or `production` |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key | `xxx...` |
| `IMAGEKIT_PUBLIC_KEY` | ImageKit public key | `xxx...` |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint | `https://ik.imagekit.io/abc123` |

### Frontend Configuration

**File: `frontend/.env`**

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` |
| `VITE_IMAGEKIT_PUBLIC_KEY` | ImageKit public key | Optional |
| `VITE_IMAGEKIT_URL_ENDPOINT` | ImageKit endpoint | Optional |

### CORS Configuration

Backend CORS is configured to accept requests from:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000`
- `http://localhost:3001`

To add more origins, edit `backend/server.js`:

```javascript
const corsOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:3001',
  'https://yourdomain.com', // Add your domain
];

app.use(cors({ origin: corsOrigins }));
```

## 🎯 Running the Application

### Option 1: Two Terminal Windows (Recommended)

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
# or
npm start
```

Expected output:
```
✅ Server is running on http://localhost:5000
📝 Environment: development
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v8.0.1  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Option 2: Using Concurrently (Optional)

Create a script in the root directory to run both simultaneously:

```bash
npm install -g concurrently

# Create a root package.json or run from root:
concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
```

### Option 3: Docker (Optional)

If you want to containerize the application, create `Dockerfile` and `docker-compose.yml` files.

## 📡 API Endpoints

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```
GET /api/health
```

Response:
```json
{
  "status": "Server is running",
  "timestamp": "2024-04-04T10:00:00.000Z"
}
```

#### 2. Upload Image
```
POST /api/images/upload
Content-Type: application/json
```

Request Body:
```json
{
  "imageData": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
  "fileName": "photo.jpg"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "fileId": "6077fb3c8a3e8c0001abcd12",
    "url": "https://ik.imagekit.io/yourspace/tr:w-300/photo.jpg",
    "filePath": "/photo.jpg"
  }
}
```

#### 3. Delete Image
```
POST /api/images/delete
Content-Type: application/json
```

Request Body:
```json
{
  "fileId": "6077fb3c8a3e8c0001abcd12"
}
```

Response:
```json
{
  "success": true,
  "message": "Image deleted successfully"
}
```

#### 4. Get Auth Token
```
GET /api/images/auth-token
```

Response:
```json
{
  "success": true,
  "data": {
    "token": "xxx...",
    "expire": 1712192400,
    "signature": "xxx..."
  }
}
```

## 📖 Usage Guide

### Getting Started

1. **Open the Application**
   - Navigate to `http://localhost:5173`

2. **Upload an Image**
   - Click on the upload area or drag-and-drop an image
   - Supported formats: JPG, PNG, WEBP
   - Maximum size: 5MB
   - Wait for upload to complete

3. **Apply Filters**
   - Use brightness slider (0-200%)
   - Use contrast slider (0-200%)
   - Use saturation slider (0-200%)
   - See real-time preview on the right

4. **Transform Image**
   - Click **Rotate -90°** to rotate counter-clockwise
   - Click **Rotate +90°** to rotate clockwise
   - Click **Flip H** to flip horizontally
   - Click **Flip V** to flip vertically
   - View current rotation angle

5. **Download Your Image**
   - Click **Download** to save the edited image
   - Or click **Save to ImageKit** to save remotely

6. **Reset Filters**
   - Click **Reset** to restore original state

7. **Delete Original**
   - Click **Delete Original** to remove original file from ImageKit

### Tips

- Filters stack together (brightness + contrast + saturation work simultaneously)
- Transformations are permanent once downloaded
- Each upload creates a new file in ImageKit
- Maximum 5MB file size limit

## 🐛 Troubleshooting

### Backend Issues

#### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=5001 npm run dev
```

#### ImageKit Upload Fails

**Error: Invalid credentials**
- Verify API keys in `.env`
- Check ImageKit account is active
- Ensure Public Key and Private Key are correct

**Error: File too large**
- ImageKit has a 25MB upload limit
- Frontend limits to 5MB
- Compress your image and try again

**Error: CORS issue**
- Add your frontend URL to backend CORS config
- Check firewall/network settings
- Ensure backend is running on correct port

### Frontend Issues

#### Cannot Connect to Backend

**Error: Network Error**
```
Check:
- Backend is running on http://localhost:5000
- VITE_API_URL in .env is correct
- No firewall blocking port 5000
- No proxy issues
```

**Solution:**
```bash
# Verify backend health
curl http://localhost:5000/api/health

# Check frontend environment
cat frontend/.env
```

#### Image Preview Not Loading

**Error: Image failed to load**
```
Possible causes:
- ImageKit URL endpoint is wrong
- Image was deleted
- CORS issues with ImageKit
- Invalid transformation parameters
```

**Solution:**
1. Check ImageKit URL endpoint in backend `.env`
2. Verify image file still exists in ImageKit
3. Check browser console for detailed errors
4. Try uploading a new image

#### Vite Development Server Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Start fresh
npm run dev
```

### Deployment Issues

#### Production Build

```bash
# Backend
cd backend
npm start  # Uses NODE_ENV from .env

# Frontend
cd frontend
npm run build
npm run preview
```

#### Environment Variables Not Loading

```bash
# Verify .env file exists
ls -la backend/.env
ls -la frontend/.env

# Restart servers after changing .env
# Changes to .env require server restart
```

## 📚 Additional Resources

### ImageKit Documentation
- [ImageKit SDK Docs](https://docs.imagekit.io/sdk/nodejs/)
- [ImageKit URL Transformations](https://docs.imagekit.io/features/image-transformation/)
- [API Reference](https://docs.imagekit.io/api-reference/metadata)

### React Documentation
- [React 19 Docs](https://react.dev)
- [Hooks Guide](https://react.dev/reference/react/hooks)

### Express Documentation
- [Express Guide](https://expressjs.com/guide.html)
- [API Reference](https://expressjs.com/api.html)

### Tailwind CSS
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Component Examples](https://tailwindcss.com/docs/installation)

## 🤝 Contributing

Feel free to modify and extend the application!

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For issues or questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review backend/README.md and frontend/README.md
3. Check console errors in browser DevTools
4. Verify environment configuration

---

**Happy Image Editing! 🎨**
