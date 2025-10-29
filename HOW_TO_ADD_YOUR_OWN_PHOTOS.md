# 📸 How to Add Your Own Photos - Complete Guide

## ✅ Folders Created Successfully!

The following folders are now ready in your project:

```
frontend/public/
  └── images/
      ├── backgrounds/   (for page background images)
      └── players/       (for player photos)
```

---

## 📂 STEP 1: Add Your Image Files

### A. Background Images (Page Backgrounds)

**Location**: `frontend/public/images/backgrounds/`

Add your background images with these suggested names:

```
frontend/public/images/backgrounds/
  ├── home-bg.jpg          (Home page background)
  ├── match-bg.jpg         (Match detail page)
  ├── rankings-bg.jpg      (Rankings pages)
  ├── login-bg.jpg         (Login page)
  └── stadium-bg.jpg       (General stadium image)
```

**Recommended sizes:**
- Width: 1920px
- Height: 1080px
- Format: JPG or PNG
- File size: Keep under 500KB for fast loading

---

### B. Player Photos

**Location**: `frontend/public/images/players/`

Add player photos using this naming format:
```
frontend/public/images/players/
  ├── virat-kohli.jpg
  ├── rohit-sharma.jpg
  ├── steve-smith.jpg
  ├── pat-cummins.jpg
  └── ... (one file per player)
```

**Naming Convention:**
- Use lowercase
- Replace spaces with hyphens
- Example: "Virat Kohli" → `virat-kohli.jpg`

**Recommended sizes:**
- Width: 300px
- Height: 300px
- Format: JPG or PNG
- Square/circular crop preferred

---

## 🔧 STEP 2: Update Background Images

### Open file: `frontend/src/components/Backgrounds.css`

Find each background section and replace the Unsplash URLs:

### Example Changes:

**Before:**
```css
.home-container {
    background-image: 
        linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)),
        url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1920&h=1080&fit=crop');
}
```

**After:**
```css
.home-container {
    background-image: 
        linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)),
        url('/images/backgrounds/home-bg.jpg');
}
```

---

### All Sections to Update in Backgrounds.css:

#### 1. Home Page (Line ~8)
```css
.home-container {
    background-image: 
        linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)),
        url('/images/backgrounds/home-bg.jpg');
}
```

#### 2. Match Detail (Line ~18)
```css
.match-detail-container {
    background-image: 
        linear-gradient(rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.96)),
        url('/images/backgrounds/match-bg.jpg');
}
```

#### 3. Rankings Container (Line ~28)
```css
.rankings-container {
    background-image: 
        linear-gradient(rgba(255, 255, 255, 0.97), rgba(255, 255, 255, 0.97)),
        url('/images/backgrounds/rankings-bg.jpg');
}
```

#### 4. Login Page (Line ~38)
```css
.login-container {
    background-image: 
        linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%),
        url('/images/backgrounds/login-bg.jpg');
}
```

#### 5. Prediction Section (Line ~126)
```css
.prediction-section {
    background-image: 
        linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%),
        url('/images/backgrounds/stadium-bg.jpg');
}
```

#### 6. Hero Section (Line ~176)
```css
.hero-section {
    background-image: 
        linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%),
        url('/images/backgrounds/stadium-bg.jpg');
}
```

#### 7. Fixture Card (Line ~186)
```css
.fixture-card-with-bg {
    background-image: 
        linear-gradient(rgba(248, 249, 255, 0.95), rgba(232, 240, 255, 0.95)),
        url('/images/backgrounds/stadium-bg.jpg');
}
```

---

## 👤 STEP 3: Update Player Photos

You have **TWO OPTIONS** to update player photos:

---

### **OPTION A: Update via SQL (Quick Method)**

1. **Open a terminal in the backend folder**

2. **Run SQLite**:
```bash
cd backend
sqlite3 cricket.db
```

3. **Update player photos** (one at a time):
```sql
UPDATE players SET photo_url='/images/players/virat-kohli.jpg' WHERE name='Virat Kohli';
UPDATE players SET photo_url='/images/players/rohit-sharma.jpg' WHERE name='Rohit Sharma';
UPDATE players SET photo_url='/images/players/jasprit-bumrah.jpg' WHERE name='Jasprit Bumrah';
-- ... continue for all players
```

4. **Check your updates**:
```sql
SELECT name, photo_url FROM players LIMIT 5;
```

5. **Exit SQLite**:
```sql
.quit
```

---

### **OPTION B: Update via Seed Script (Batch Method)**

1. **Open**: `backend/seed-players.js`

2. **Find the player data** (around line 18-75)

3. **Update photo URLs**:

**Before:**
```javascript
{ 
  name: 'Virat Kohli', 
  team_id: 1, 
  role: 'Batsman',
  photo_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150'
}
```

**After:**
```javascript
{ 
  name: 'Virat Kohli', 
  team_id: 1, 
  role: 'Batsman',
  photo_url: '/images/players/virat-kohli.jpg'
}
```

4. **Re-run the seeding script**:
```bash
cd backend
node seed-players.js
```

---

## 🎯 STEP 4: Player Photo Naming Reference

Here's the exact list of all 38 players for easy naming:

### India (team_id: 1)
```
virat-kohli.jpg
rohit-sharma.jpg
jasprit-bumrah.jpg
ravindra-jadeja.jpg
kl-rahul.jpg
```

### Australia (team_id: 2)
```
steve-smith.jpg
pat-cummins.jpg
david-warner.jpg
glenn-maxwell.jpg
mitchell-starc.jpg
```

### England (team_id: 3)
```
joe-root.jpg
ben-stokes.jpg
jos-buttler.jpg
jofra-archer.jpg
jonny-bairstow.jpg
```

### New Zealand (team_id: 4)
```
kane-williamson.jpg
trent-boult.jpg
ross-taylor.jpg
tim-southee.jpg
```

### Pakistan (team_id: 5)
```
babar-azam.jpg
shaheen-afridi.jpg
mohammad-rizwan.jpg
shadab-khan.jpg
```

### South Africa (team_id: 6)
```
quinton-de-kock.jpg
kagiso-rabada.jpg
temba-bavuma.jpg
```

### West Indies (team_id: 7)
```
nicholas-pooran.jpg
jason-holder.jpg
alzarri-joseph.jpg
```

### Bangladesh (team_id: 8)
```
shakib-al-hasan.jpg
mushfiqur-rahim.jpg
mustafizur-rahman.jpg
```

### Sri Lanka (team_id: 9)
```
wanindu-hasaranga.jpg
kusal-mendis.jpg
maheesh-theekshana.jpg
```

### Afghanistan (team_id: 10)
```
rashid-khan.jpg
mohammad-nabi.jpg
rahmanullah-gurbaz.jpg
```

---

## 🔄 STEP 5: Restart & Test

1. **Restart the backend** (if you updated database):
```bash
cd backend
npm start
```

2. **Clear browser cache** and refresh:
   - Press `Ctrl + Shift + Delete`
   - Clear cached images
   - Or hard refresh: `Ctrl + Shift + R`

3. **Visit pages to verify**:
   - http://localhost:3001/ (Home - check background)
   - http://localhost:3001/player-rankings (Check player photos)
   - http://localhost:3001/team-rankings (Check background)

---

## 📋 Quick Checklist

- [ ] Created folders: `frontend/public/images/backgrounds/` and `players/`
- [ ] Added background images (5-7 images)
- [ ] Updated `Backgrounds.css` with local URLs
- [ ] Added player photos (38 photos)
- [ ] Updated database OR seed-players.js
- [ ] Restarted backend server
- [ ] Cleared browser cache
- [ ] Tested all pages

---

## 🎨 Image Sources & Tips

### Where to Get Images:

1. **Free Stock Photos**:
   - Unsplash (https://unsplash.com) - search "cricket"
   - Pexels (https://pexels.com)
   - Pixabay (https://pixabay.com)

2. **Player Photos**:
   - Official team websites
   - ICC website
   - Wikipedia Commons (check licenses)
   - Create AI-generated placeholders

3. **Image Optimization**:
   - Use tools like TinyPNG (https://tinypng.com)
   - Compress before adding to project
   - Convert large PNGs to JPGs

---

## 🐛 Troubleshooting

### Images Not Showing?

1. **Check file paths**:
   ```
   Correct: /images/players/virat-kohli.jpg
   Wrong: images/players/virat-kohli.jpg (missing /)
   Wrong: /frontend/public/images/... (too long)
   ```

2. **Check file names match exactly**:
   - File: `virat-kohli.jpg`
   - Database: `/images/players/virat-kohli.jpg`

3. **Check browser console** (F12):
   - Look for 404 errors (file not found)
   - Check the full URL being requested

4. **Clear browser cache**:
   - Press `Ctrl + Shift + Delete`
   - Or use Incognito mode

### Still Using Old Images?

1. **Hard refresh**: `Ctrl + Shift + R`
2. **Restart backend**: Stop and start `npm start`
3. **Check database**: Run query to verify photo_url updated
4. **Check Backgrounds.css**: Ensure you saved the file

---

## 📊 SQL Helper Commands

### View all player photos:
```sql
SELECT name, photo_url FROM players;
```

### Update multiple at once:
```sql
UPDATE players SET photo_url='/images/players/' || LOWER(REPLACE(name, ' ', '-')) || '.jpg';
```

### Reset to placeholder:
```sql
UPDATE players SET photo_url=NULL WHERE name='Player Name';
```

---

## 🎉 You're All Set!

Follow these steps and your Cricket Predictor will have your own custom photos!

**Need Help?** Check:
- File paths are correct
- Image files exist in folders
- Database is updated
- Browser cache is cleared

---

**Created:** October 29, 2025  
**Project:** Advanced Cricket Predictor

