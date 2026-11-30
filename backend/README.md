# Image Editor Backend API

Backend server for the full-stack Image Editor application built with Node.js and Express.

## Features

- Image upload to ImageKit
- Image deletion from ImageKit
- Authentication token generation
- CORS enabled for frontend communication
- Error handling and logging
- Environment variable configuration

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- ImageKit account with API credentials

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your ImageKit credentials:
```bash
cp .env.example .env
```

3. Update `.env` with your values:
```
PORT=5000
NODE_ENV=development
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
```

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### 1. Health Check
- **GET** `/api/health`
- Returns server status

### 2. Upload Image
- **POST** `/api/images/upload`
- Body:
  ```json
  {
    "imageData": "base64_string",
    "fileName": "image.jpg"
  }
  ```
- Response:
  ```json
  {
    "success": true,
    "data": {
      "fileId": "...",
      "url": "...",
      "filePath": "..."
    }
  }
  ```

### 3. Delete Image
- **POST** `/api/images/delete`
- Body:
  ```json
  {
    "fileId": "file_id_here"
  }
  ```

### 4. Get Auth Token
- **GET** `/api/images/auth-token`
- Returns authentication parameters for frontend

## Project Structure

```
backend/
├── config/
│   └── imagekit.js          # ImageKit configuration
├── controllers/
│   └── imageController.js   # Image handling logic
├── middleware/
│   └── errorHandler.js      # Error and logging middleware
├── routes/
│   └── imageRoutes.js       # API routes
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── server.js                # Main server file
└── README.md                # This file
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| IMAGEKIT_PRIVATE_KEY | ImageKit private key | xxx... |
| IMAGEKIT_PUBLIC_KEY | ImageKit public key | xxx... |
| IMAGEKIT_URL_ENDPOINT | ImageKit URL endpoint | https://ik.imagekit.io/xyz |

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "error": "Error message"
}
```

## Dependencies

- **express** - Web framework
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **imagekitio** - ImageKit SDK
- **axios** - HTTP client (optional)
- **multer** - File upload handling (prepared for future use)
- **nodemon** (dev) - Auto-restart on changes

## Getting ImageKit Credentials

1. Sign up at [imagekit.io](https://imagekit.io)
2. Go to Settings → API Keys
3. Copy your Private Key, Public Key, and URL Endpoint
4. Add them to your `.env` file

## Troubleshooting

**Port already in use:**
```bash
lsof -i :5000
kill -9 <PID>
```

**ImageKit upload fails:**
- Verify credentials in `.env`
- Check ImageKit API limits
- Ensure image data is properly formatted as base64

**CORS errors:**
- Add frontend URL to `corsOrigins` in `server.js`
- Verify frontend is making requests to correct backend URL

## License

ISC
