# VibePick — Mood-based Movie & Song Recommender

A lightweight, zero-build web app that recommends **movies, songs, anime, and K-dramas** based on your current mood. Pick a vibe, filter by language or release window, discover fresh picks from live APIs, and save your favorites locally in your browser.

## Features

- **16 Mood Categories (+ All Moods):** Happy, Funny, Heartbreaking, Sad, Action, Adventure, Thriller, Sci-Fi, Chill, Hype, Romantic, Motivated, Late Night, Nostalgic, Family, and Stressed.
- **343 Built-in Curated Picks:**
  - **144 Movies** (Hollywood, Hollywood Hindi Dubbed, Bollywood, South Indian, and more)
  - **123 Anime** (including Hindi-dubbed selections)
  - **63 Songs** (English, Hindi, Punjabi/Indie, and global tracks)
  - **13 K-Dramas**
- **Discovery Actions:**
  - **Surprise Me** spotlight pick
  - **Shuffle Picks** and **Refresh Picks** to surface fresh recommendations
  - Quick start shortcuts for All Picks, Hollywood Movies, Hollywood in Hindi, Anime, K-Dramas, and New Releases (2024+)
- **Filtering, Sorting & Search:**
  - Tabs for **All**, **Movies**, **Songs**, **Anime**, and **K-Dramas**
  - Language / industry dropdown dynamically synced to the selected content type
  - Sort by **Featured Order**, **Newest First**, **New Releases (2024+)**, or **Top Rated**
  - Instant search across titles, artists/directors, and genres
- **Live Recommendations ("Load More"):**
  - **Movies** via the [OMDb API](https://www.omdbapi.com/) *(requires your own free API key)*
  - **Songs** via the iTunes Search API
  - **Anime** via the [AniList GraphQL API](https://anilist.gitbook.io/anilist-apiv2-docs/)
- **Cover Art & Quick Links:** Automatic artwork fetching (iTunes, Wikipedia, and live API sources) with local caching, plus direct search links to YouTube, Spotify, Crunchyroll, and IMDb.
- **Saved Favorites Drawer:** Bookmark items into a persistent **Saved Vibe List** stored in `localStorage`.

## Getting Started

No build tools, package manager, or backend server required.

1. Clone the repository:
   ```bash
   git clone https://github.com/luckysingh7tt8uut-stack/Mood-based-Movie--and--Song-Recommender.git
   cd Mood-based-Movie--and--Song-Recommender
   ```
2. Open `index.html` directly in your browser (or serve the folder with any static server, such as VS Code Live Server or `npx serve`).

### Optional: Enable Live Movie Fetching (OMDb)

No API key is hardcoded in this repository. To use **Load More Movies (OMDb)**:

1. Get a free API key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx).
2. In the app, click the **🔑 OMDb Key** button near the Load More controls.
3. Paste your key—it is saved only in your browser's `localStorage` (`vibepick_omdb_key_v1`).

*iTunes song loading and AniList anime loading work out of the box without an API key.*

## Project Structure

```text
Mood-based-Movie--and--Song-Recommender/
├── index.html   # Page layout, controls, saved drawer, and markup
├── styles.css   # Responsive styling, mood themes, and ambient effects
├── app.js       # Curated catalog, filtering logic, API integrations, and storage
└── README.md    # Project documentation
```

## Tech Stack

- **HTML5**, **CSS3**, **Vanilla JavaScript**
- **Google Fonts:** Plus Jakarta Sans & Space Grotesk
- **Client-side Storage:** `localStorage` for saved favorites, cached cover artwork, recent ordering, and your optional OMDb API key
- **External APIs:** OMDb, iTunes Search API, AniList GraphQL API, and Wikipedia PageImages API
