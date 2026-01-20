# Face Images Setup Guide

## Overview
The **Caras FoF9.rar** file contains 98,480 face images for player and coach profiles:
- **96,303 player faces** - for your 72,000+ high school players
- **2,000 coach faces** - for head coaches and assistants
- **177 admin faces** - for athletic directors, principals, etc.

---

## Step 1: Extract the RAR File

1. **Locate the file**: Find `Caras FoF9.rar` in your Downloads folder (or wherever you saved it)

2. **Open with The Unarchiver**:
   - Right-click on `Caras FoF9.rar`
   - Select **Open With** → **The Unarchiver**
   - OR double-click the file (if The Unarchiver is set as default)

3. **Choose extraction location**:
   - When prompted, select your **Desktop** or **Downloads** folder
   - Click **Extract**

4. **Wait for extraction**:
   - This may take 5-10 minutes (98,000+ files)
   - You'll see a new folder called `Caras FoF9` when complete

---

## Step 2: Review the Extracted Files

After extraction, you should see a folder structure like this:

```
Caras FoF9/
├── players/          (or numbered folders like 0/, 1/, 2/, etc.)
│   ├── 00001.png
│   ├── 00002.png
│   ├── 00003.png
│   └── ... (96,303 files)
├── coaches/
│   ├── coach_0001.png
│   └── ... (2,000 files)
└── admin/
    └── ... (177 files)
```

**Note**: The exact folder structure may vary. The images might be:
- In numbered subfolders (0-99)
- All in one flat folder
- Named with numbers (00001.png) or IDs

---

## Step 3: Copy to Game Folder

### Option A: Copy Entire Folder (Recommended)

1. **Open Finder** and navigate to your game project:
   ```
   football-sim/assets/
   ```

2. **Create a faces folder** (if it doesn't exist):
   ```
   football-sim/assets/faces/
   ```

3. **Copy the extracted folders**:
   - Drag the `players`, `coaches`, and `admin` folders into `assets/faces/`

Your final structure should be:
```
football-sim/
└── assets/
    └── faces/
        ├── players/
        │   └── (96,303 images)
        ├── coaches/
        │   └── (2,000 images)
        └── admin/
            └── (177 images)
```

### Option B: Terminal Commands (Faster for large files)

Open **Terminal** and run:

```bash
# Navigate to your game folder
cd ~/path/to/football-sim

# Create faces directory
mkdir -p assets/faces

# Copy all face images (adjust source path as needed)
cp -R ~/Desktop/Caras\ FoF9/* assets/faces/
```

---

## Step 4: Verify the Setup

Run this in Terminal to check file counts:

```bash
cd ~/path/to/football-sim/assets/faces

# Count player images
ls players/ | wc -l

# Count coach images
ls coaches/ | wc -l

# Count total images
find . -name "*.png" -o -name "*.jpg" | wc -l
```

Expected output:
- Players: ~96,303
- Coaches: ~2,000
- Total: ~98,480

---

## Step 5: How Images Work in the Game

The game assigns face images to players during roster generation:

### Player Face Assignment
```javascript
// Each player gets a random face from the pool
player.face_image = `faces/players/${randomNumber(1, 96303).toString().padStart(5, '0')}.png`;

// Example: faces/players/00001.png, faces/players/45672.png
```

### Coach Face Assignment
```javascript
// Each coach gets a face from the coach pool
coach.face_image = `faces/coaches/coach_${randomNumber(1, 2000).toString().padStart(4, '0')}.png`;

// Example: faces/coaches/coach_0001.png
```

### Display in UI
```html
<img src="assets/faces/players/00001.png" alt="Player Photo" class="player-portrait">
```

---

## Troubleshooting

### "File not found" errors
- Check that images are in `assets/faces/` not `assets/faces/Caras FoF9/`
- Verify file extensions (.png vs .jpg)

### Images not displaying
- Check browser console for 404 errors
- Verify the file path matches exactly (case-sensitive)

### Slow loading
- Consider creating thumbnail versions (64x64) for roster lists
- Use lazy loading for large rosters

---

## File Naming Convention

For consistency, the game expects:

| Type | Pattern | Example |
|------|---------|---------|
| Player | `{5-digit-number}.png` | `00001.png`, `96303.png` |
| Coach | `coach_{4-digit-number}.png` | `coach_0001.png` |
| Admin | `admin_{3-digit-number}.png` | `admin_001.png` |

If your extracted files have different names, you may need to rename them or update the game code to match.

---

## Quick Reference

| Item | Count | Location |
|------|-------|----------|
| Player Faces | 96,303 | `assets/faces/players/` |
| Coach Faces | 2,000 | `assets/faces/coaches/` |
| Admin Faces | 177 | `assets/faces/admin/` |
| **Total** | **98,480** | `assets/faces/` |

---

## Next Steps

Once images are in place:
1. Run `npm run seed` to generate players with face assignments
2. Start the server with `npm start`
3. View a player profile to see their face image!
