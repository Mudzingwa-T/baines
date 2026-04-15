# Baines Intercare Medical Centre — Website v3.0

A full-featured website and CMS for Baines Intercare Medical Centre, Harare, Zimbabwe.

---

## How to Run Locally

### Prerequisites
- **Node.js** v16 or later — [Download here](https://nodejs.org)
- **npm** (comes with Node.js)

### Steps

1. **Extract the zip** to any folder on your computer.

2. **Open a terminal / command prompt** in that folder:
   ```bash
   cd baines-intercare
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the server:**
   ```bash
   node server.js
   ```

5. **Open your browser** and go to:
   - **Website:** [http://localhost:3000](http://localhost:3000)
   - **Admin CMS:** [http://localhost:3000/admin](http://localhost:3000/admin)

### Default Admin Login
- **Username:** `admin`
- **Password:** `baines2026`

---

## What's New in v3.0

### Testimonials (Home Page)
- CodeLabs Alliance-style carousel with quote icons, star ratings, navigation dots and arrows
- Auto-sliding with pause-on-hover

### Management / Team Page
- BPO Zimbabwe-style grid cards with slide-in animations
- Hover reveals LinkedIn social link overlay
- Placeholder icons for members without photos

### Doctors Page
- Fixed grid layout — no more broken/disoriented cards
- Fallback initials display when doctor photo is missing
- Consistent card sizing with proper image aspect ratios

### Events Page
- BPO Zimbabwe-style featured event with countdown timer overlaid on image
- Compact list of additional events with date boxes (day/month)
- Clean card-based layout

### Careers Page
- Tech24 Group-style design with animated intro section
- Perks grid with colored icons
- Accordion-style job listings (click to expand)
- WhatsApp apply buttons

### Emergency Hotline (Home + Footer)
- Super animated with pulse rings, scanner effect, ripple waves
- Glowing border animation, phone shake animation
- LIVE badge with pulse, shine effect on Call Now button

### CMS Improvements
- **All image fields now use device file upload** (no more URL pasting) — team, doctors, events, hero slides
- Photo preview thumbnails in edit forms
- **Analytics:** Added "Average Time on Site" metric card
- **Analytics:** Session duration chart by page (horizontal bar)
- **Improved charts:** Gradient fills, better tooltips, rounded bars, point styling
- Traffic sources doughnut chart in analytics

---

## Project Structure

```
baines-intercare/
├── server.js            # Express server + routes + API
├── package.json         # Dependencies
├── data/
│   └── content.json     # All site content (CMS data)
├── public/
│   ├── css/main.css     # All styles
│   ├── js/main.js       # Frontend JavaScript
│   ├── images/          # Site images (logo, sliders)
│   └── uploads/         # CMS-uploaded files
└── views/
    ├── index.ejs        # Home page
    ├── doctors.ejs      # Doctors listing
    ├── careers.ejs      # Careers page
    ├── events.ejs       # Events page
    ├── about/
    │   ├── index.ejs    # About page
    │   └── management.ejs # Team page
    ├── admin/
    │   ├── dashboard.ejs # Full CMS
    │   └── login.ejs     # Admin login
    └── partials/
        ├── header.ejs   # Nav + top bar
        └── footer.ejs   # Footer + chat + WhatsApp
```

---

## Tech Stack
- **Backend:** Node.js + Express
- **Templating:** EJS
- **Database:** JSON file (no database needed)
- **Auth:** bcrypt + express-session
- **Uploads:** multer
- **Charts:** Chart.js
- **Icons:** Font Awesome 6
- **Fonts:** Playfair Display + DM Sans

---

Developed by [Code Labs Alliance](https://www.codelabsalliance.com)
