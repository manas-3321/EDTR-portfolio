/**
 * ============================================================================
 * PORTFOLIO DATA FILE — EDIT EVERYTHING HERE
 * ============================================================================
 * You never need to touch any layout component to update text, contact links,
 * accent colour, or add new videos. Just edit the values below!
 *
 * HOW TO ADD A NEW VIDEO:
 * 1. Upload your video to Google Drive and set sharing to
 *    "Anyone with the link can view".
 * 2. Copy the FILE ID from the share URL:
 *    https://drive.google.com/file/d/YOUR_FILE_ID/view
 * 3. Add a new object to the VIDEOS array below using that driveId.
 *    (You can also use a direct .mp4 URL in `videoUrl` instead of `driveId`.)
 */

export const SITE_CONFIG = {
  name: 'Manas Kumar',
  handle: 'obsidian.amv',
  role: 'Video Editor',
  location: 'Ghaziabad, India',
  tagline: 'Turning anime and movie moments into sharp, rhythm-driven montages.',
  aboutBio:
    'I am Manas Kumar, a video editor based in Ghaziabad, India. I focus on montage edits of anime and movies with tight velocity pacing, built for smooth viewing on phones and big screens.',
  photoUrl: './profile.jpg',

  /**
   * Accent colour — change `primary` to retheme the whole site.
   */
  accent: {
    primary: '#FF7A1A',
    light: '#FF9447',
    glow: 'rgba(255, 122, 26, 0.22)',
    subtle: 'rgba(255, 122, 26, 0.12)',
  },

  /**
   * Hero background showreel (optional direct .mp4 URL or local file in /public).
   * Example: './showreel.mp4' (keep it short, muted & compressed under ~5 MB).
   * Google Drive preview links cannot reliably autoplay muted in the background,
   * so while this is empty, the Hero displays an animated visual backdrop using
   * thumbnails from your Best Edits.
   */
  heroShowreelUrl: './showreel.mp4',

  /**
   * Contact details — update the WhatsApp placeholder when ready.
   */
  contact: {
    email: 'manaskumarrxl2005@gmail.com',
    instagramHandle: 'obsidian.amv',
    instagramUrl: 'https://instagram.com/obsidian.amv',
    // Add WhatsApp digits with country code (e.g. '919876543210') when ready
    whatsappNumber: '',
    whatsappPlaceholderText: '',
    whatsappPrefillMessage:
      'Hi Manas, I checked out your editing portfolio and would love to discuss an edit!',
  },
};

/**
 * Available categories for the All Work filter bar.
 * Any category with 0 matching videos is hidden automatically.
 */
export const CATEGORIES = ['Anime', 'Movie', 'Reels/Shorts', 'Client Work'];

/**
 * Google Drive helper utilities.
 */
export function getDrivePreviewUrl(driveId) {
  return `https://drive.google.com/file/d/${driveId}/preview`;
}

export function getDriveThumbnailUrl(driveId, width = 1200) {
  return `https://drive.google.com/thumbnail?id=${driveId}&sz=w${width}`;
}

/**
 * VIDEOS LIST
 * ----------------------------------------------------------------------------
 * Fields:
 *   id:          Unique short string (e.g. 'my-edit-1')
 *   title:       Display title on the card and player
 *   category:    One of: 'Anime' | 'Movie' | 'Reels/Shorts' | 'Client Work'
 *   featured:    true = shown large in "Best Edits" (keep 3 featured)
 *   aspectRatio: Actual video ratio so nothing crops or stretches
 *                ('16 / 9' | '9 / 16' | '4 / 3' | '1 / 1')
 *   description: One line on what you did (edit/replace placeholders freely)
 *   driveId:     Google Drive file ID (auto-generates thumbnail + popup embed)
 *   videoUrl:    Optional direct .mp4 URL (overrides driveId for playback)
 *   thumbnail:   Optional custom thumbnail URL (overrides Drive thumbnail)
 */
export const VIDEOS = [
  {
    id: 'aayush-pursuit',
    title: 'Aayush — Pursuit',
    category: 'Movie',
    featured: true,
    aspectRatio: '4 / 3',
    description: 'Movie montage edit focused on pacing and velocity.',
    driveId: '1QJtWaGTUPF91NuIMaHYKGgiV9js8Mh8G',
    videoUrl: '',
    thumbnail: './thumbs/aayush-pursuit.jpg',
  },
  {
    id: 'homelander-2',
    title: 'Homelander 2',
    category: 'Movie',
    featured: true,
    aspectRatio: '1 / 1',
    description: 'Character montage edit cut to rhythm.',
    driveId: '1BMxkMZsejMnN1eQiT2strV-U8LrAhSuK',
    videoUrl: '',
    thumbnail: './thumbs/homelander-2.jpg',
  },
  {
    id: 'soldier-boy-desi-hood-2',
    title: 'Soldier Boy — Desi Hood 2.0',
    category: 'Movie',
    featured: true,
    aspectRatio: '16 / 9',
    description: 'High-energy widescreen movie montage edit.',
    driveId: '1xO4jfMHrGufTZHUcJ6DqU-dMRhwM5tPK',
    videoUrl: '',
    thumbnail: './thumbs/soldier-boy-2.jpg',
  },
  {
    id: 'nakshatra-flawless-2',
    title: 'Nakshatra — Flawless 2',
    category: 'Reels/Shorts',
    featured: false,
    aspectRatio: '9 / 16',
    description: 'Vertical velocity edit built for Reels & Shorts.',
    driveId: '1_YlcloFOp8FSSxZPouGcXHDUI-5YyiUE',
    videoUrl: '',
    thumbnail: './thumbs/nakshatra-flawless-2.jpg',
  },
  {
    id: 'winter-soldier',
    title: 'Winter Soldier',
    category: 'Movie',
    featured: false,
    aspectRatio: '1 / 1',
    description: 'Square character montage edit cut in CapCut.',
    driveId: '1ZPdSAALczH53Dvi2eSRpG0_6DgtOlUU5',
    videoUrl: '',
    thumbnail: './thumbs/winter-soldier.jpg',
  },
  {
    id: 'eminence-in-shadow',
    title: 'Eminence in Shadow',
    category: 'Anime',
    featured: false,
    aspectRatio: '16 / 9',
    description: 'Anime montage edit cut to rhythm in CapCut.',
    driveId: '1EbEb2ZFbe1LD4CcKvhyLEznl4WyqF1YO',
    videoUrl: '',
    thumbnail: './thumbs/eminence-in-shadow.jpg',
  },
  {
    id: 'sukuna-highest-in-the-room',
    title: 'Sukuna — Highest in the Room',
    category: 'Anime',
    featured: false,
    aspectRatio: '16 / 9',
    description: 'Anime montage edit featuring Sukuna with velocity pacing.',
    driveId: '1fRFILCLajRtzxtr0pRGbBW_PBOGm_tud',
    videoUrl: '',
    thumbnail: '',
  },
  {
    id: 'mini-piyush-28-days-later',
    title: 'Mini Piyush — 28 Days Later',
    category: 'Movie',
    featured: false,
    aspectRatio: '16 / 9',
    description: 'Montage edit cut in CapCut.',
    driveId: '1N_JfeUCGf-GkdPM2hFxE3bgVkBy7YCUg',
    videoUrl: '',
    thumbnail: '',
  },
  {
    id: 'mug-edit',
    title: 'Mug Edit',
    category: 'Reels/Shorts',
    featured: false,
    aspectRatio: '16 / 9',
    description: 'Short-form montage edit cut in CapCut.',
    driveId: '1X-2cOUc3iYvJ4aQmq1h4wbNpNIa-He-y',
    videoUrl: '',
    thumbnail: '',
  },
];

/**
 * Skills & Tools section — edit freely as you pick up new software/skills.
 */
export const SKILLS_AND_TOOLS = [
  {
    title: 'CapCut',
    tag: 'Primary Software',
    detail: 'Timeline cutting, keyframing, speed ramps, and beat-synced edits.',
  },
  {
    title: 'Anime & Movie Montages',
    tag: 'Core Style',
    detail: 'High-impact sequence selection focused on energy and story flow.',
  },
  {
    title: 'Velocity Edits',
    tag: 'Technique',
    detail: 'Smooth time-remapping synced closely to drops, hits, and transitions.',
  },
];

/**
 * Before & After comparison slider (optional).
 * Leave rawImage/finalImage empty until real raw footage frames are provided.
 * Never uses fake footage; the slider appears automatically once both are set.
 */
export const BEFORE_AFTER = {
  title: 'Raw footage to final cut',
  rawImage: '',
  finalImage: '',
  rawLabel: 'Raw',
  finalLabel: 'Final Edit',
};

/**
 * Services section — only what you offer, no fake pricing or claims.
 */
export const SERVICES = [
  {
    title: 'Anime Montage Edits',
    detail: 'Fast-paced AMV-style edits crafted for Instagram Reels, Shorts, and showcases.',
  },
  {
    title: 'Movie & Character Edits',
    detail: 'Cinematic character montages with clean pacing and beat-matched cuts.',
  },
  {
    title: 'Velocity Edits',
    detail: 'Smooth speed-ramped edits built to stand out on vertical and widescreen feeds.',
  },
];
