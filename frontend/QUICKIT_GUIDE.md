# 🎨 Quickit - Simple Image Editor

A clean, intuitive image editing application built with React, Vite, and Tailwind CSS.

## Features

### ✅ Currently Available
- **Upload Images** - Click "Upload Photo" button at the top to select any image (JPG, PNG, etc.)
- **Brush Tool** - Draw on your image with adjustable color, size, and opacity
- **Eraser Tool** - Erase parts of your image
- **Text Tool** - Add text to your images (coming soon with full functionality)
- **Color Picker** - Select any color for your brush
- **Size Control** - Adjust brush size from 1-50px
- **Dark/Light Mode** - Toggle between dark and light themes
- **Download** - Save your edited image as PNG
- **Undo/Redo** - Revert or repeat your actions

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Usage

1. **Upload a Photo**
   - Click the blue "Upload Photo" button in the top navigation
   - Select an image from your computer

2. **Edit Your Image**
   - Left sidebar: Choose your tool (Brush, Eraser, Text)
   - Center: Your canvas where you can draw and edit
   - Right sidebar: Adjust tool properties (size, color)

3. **Download**
   - Click the green "Download" button to save your edited image

4. **Theme**
   - Toggle dark/light mode with the sun/moon icon in the top right

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Entry point
│   ├── index.css            # Global styles
│   ├── components/
│   │   └── CanvasEditor.jsx # Canvas drawing component
│   ├── store/
│   │   └── editorStore.js   # Zustand state management
│   └── utils/               # Utility functions
├── package.json
└── vite.config.js
```

## Technologies Used

- **React 19** - UI library
- **Vite 8** - Build tool and dev server
- **Tailwind CSS 3** - Styling
- **Zustand** - State management
- **Lucide React** - Icons
- **Canvas API** - Drawing engine

## Future Features

- [ ] Crop tool
- [ ] Filters (grayscale, sepia, etc.)
- [ ] Layers system
- [ ] More text options
- [ ] Background removal (AI)
- [ ] Image enhancement
- [ ] Undo/Redo improvements

## Tips

💡 **Use the upload button** - It's clearly labeled "Upload Photo" at the top
🎨 **Pick a color** - Click the color icon in the left toolbar
✏️ **Draw** - Select brush or eraser, then draw on the canvas
💾 **Save** - Click "Download" to save your work as PNG

## Support

Having issues? Check:
1. Make sure backend is running on port 5001
2. Ensure you've uploaded an image before editing
3. Try toggling dark mode if UI looks odd
4. Clear browser cache if styles don't update

Happy editing! 🎨
