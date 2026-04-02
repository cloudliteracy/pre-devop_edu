# 📁 Folder Upload & Auto-Replace Guide

## ✨ New Workflow - Super Simple!

### Before (Old Way - Manual):
1. Upload images one by one
2. Copy markdown snippets
3. Manually replace each path in your .md file
4. Hope you didn't miss any

### After (New Way - Automatic):
1. **Select ALL images** from your folder (Ctrl+Click or Shift+Click)
2. **Upload** them
3. **Paste** your original .md content
4. **Click "Auto-Replace Paths"** - DONE! ✅

---

## 🎯 Step-by-Step Instructions

### Step 1: Prepare Your Images
- Keep all images in a folder (e.g., `images/` or `module1-images/`)
- Name them clearly (e.g., `intro.jpg`, `diagram.png`)

### Step 2: Upload Images
1. Go to Admin Dashboard → Content Management
2. Select your module
3. Scroll to "🖼️ Upload Images & Auto-Replace Paths"
4. Click "Choose Files"
5. **Select ALL images at once** (Ctrl+Click or Shift+Click)
6. Click "⬆️ Upload Images"

### Step 3: Paste Your Original Markdown
After upload, you'll see a green box with a textarea.

**Paste your ORIGINAL markdown** (with old paths):
```markdown
# Module 1: Introduction

![Module Overview](./images/intro.jpg)

## Key Concepts

![Diagram](./images/diagram.png)
![Chart](./images/chart.jpg)
```

### Step 4: Auto-Replace Paths
1. Click "🔄 Auto-Replace Paths"
2. System automatically converts:
   - `./images/intro.jpg` → `/uploads/module-images/1735123456-intro.jpg`
   - `./images/diagram.png` → `/uploads/module-images/1735123457-diagram.png`
   - `./images/chart.jpg` → `/uploads/module-images/1735123458-chart.jpg`

### Step 5: Copy & Use
1. Click "📋 Copy Updated Markdown"
2. Paste into the markdown editor
3. Save module - images will display correctly!

---

## 🔍 Supported Path Formats

The system automatically detects and replaces these path formats:
- `./images/filename.jpg`
- `./image/filename.jpg`
- `images/filename.jpg`
- `image/filename.jpg`
- `./filename.jpg`
- `filename.jpg`

**Important:** Image filenames must match exactly!

---

## 💡 Pro Tips

1. **Keep Original Filenames**: Name your images descriptively before upload
2. **Upload Once**: Upload all images for a module at once
3. **Check Preview**: After pasting updated markdown, preview to ensure images load
4. **Folder Selection**: While browsers don't support direct folder upload, you can select all files in a folder at once

---

## ⚠️ Troubleshooting

### "No matching paths found"
- Check that image filenames in your markdown match uploaded filenames exactly
- Example: If you uploaded `intro.jpg`, markdown should reference `intro.jpg` (not `Intro.jpg` or `intro.jpeg`)

### Images not showing after paste
- Ensure you clicked "Auto-Replace Paths" before copying
- Check that the updated markdown has `/uploads/module-images/` paths

### Need to re-upload
- You can upload more images anytime
- New uploads will be added to the path mapping

---

## 🎉 Benefits

✅ **No manual path editing** - System does it automatically  
✅ **Batch upload** - Upload 50 images at once  
✅ **Error-free** - No typos in paths  
✅ **Fast workflow** - 4 steps instead of manual replacement  
✅ **Preserves structure** - Your markdown formatting stays intact  

---

## 📝 Example Workflow

**Your local .md file:**
```markdown
# Pre-DevOps Module 1

![Introduction](./images/module1-intro.jpg)
![Linux Basics](./images/linux-basics.png)
![Command Line](./images/cli-demo.jpg)
```

**After auto-replace:**
```markdown
# Pre-DevOps Module 1

![Introduction](/uploads/module-images/1735123456789-module1-intro.jpg)
![Linux Basics](/uploads/module-images/1735123456790-linux-basics.png)
![Command Line](/uploads/module-images/1735123456791-cli-demo.jpg)
```

**Result:** All images display perfectly in the platform! 🎉
