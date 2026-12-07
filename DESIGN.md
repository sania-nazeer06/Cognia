# DESIGN SYSTEM & SCREEN SPECIFICATIONS: COGNIA

> **Stitch Project:** Cognia Elderly Memory Platform  
> **Project ID:** `3476917335689136301`  
> **Document Purpose:** Complete architectural design specification extracted directly from Google Stitch designs, layouts, assets, and design system tokens.

---

## 1. Executive Summary & Brand Tone

Cognia is an elevated, dignified cognitive wellness and memory companion platform designed for elderly individuals and their caregivers. It balances clinical reassurance with the warmth of a personal memory book.

### Key Brand Principles
* **Editorial Warmth & Restful Calm:** Avoids stressful alerts, bright neon colors, and overwhelming density. Built with soft linen/paper surfaces, warm ivory backdrops, and deep botanical spruce.
* **Senior-Centric Accessibility:** Large touch targets (minimum 48px to 56px), high-contrast text hierarchy, gentle serif headlines (**Literata**), clear sans-serif content (**Manrope**), and integrated **Voice Guidance / Read Aloud** capabilities.
* **Dual Experience Architecture:**
  1. **Elder Companion Interface:** Simple, empowering, low-cognitive-load navigation with gentle daily mind games, audio guidance, and unhurried routine reminders.
  2. **Caregiver Portal:** Comprehensive monitoring dashboard featuring routine tracking, memory telemetry, sync mesh status, and gentle observational logs.

---

## 2. Design Tokens & Styling Foundation

### 2.1 Color Palette

| Token | Hex Value | Role & Usage |
| :--- | :--- | :--- |
| `primary` | `#124d48` / `#2f6560` | Main brand color, primary CTAs, active states, key icons |
| `primary-container` | `#2f6560` | Highlighted action banners, active sidebar pills |
| `on-primary` | `#ffffff` | Text and icons over primary container |
| `primary-fixed` | `#b6ede6` | Light mint background for active status pills |
| `secondary` | `#4d6449` / `#8fa888` | Botanical sage for gentle status, progress bars, subtitles |
| `secondary-container`| `#cde7c4` | Light sage badge fills, completed items |
| `on-secondary` | `#ffffff` | High contrast icon/text on secondary buttons |
| `tertiary` | `#5c3f00` / `#d8a854` | Golden amber for joyful achievements, chimes, warm accents |
| `tertiary-container` | `#7a5502` | Deep amber badges |
| `tertiary-fixed` | `#ffdeab` | Warm cream tag background |
| `surface` | `#f5fbf8` | Base background ground (warm tinted ivory/mint) |
| `surface-container-lowest` | `#ffffff` | Pure white card surfaces |
| `surface-container-low` | `#eff5f3` | Subtle grey-green grouped card sections |
| `surface-container` | `#e9efed` | Neutral container & inactive button backgrounds |
| `surface-container-high` | `#e4e9e7` | Hover states and dividers |
| `on-surface` | `#171d1c` | Primary body and heading text (deep soft charcoal) |
| `on-surface-variant`| `#404847` | Secondary explanatory text |
| `outline` | `#707977` | Subtle card borders and inactive icons |
| `outline-variant` | `#bfc8c6` | Inactive borders and dividers |
| `error` | `#ba1a1a` | Urgent alerts (used sparingly) |
| `error-container` | `#ffdad6` | Urgent reminder background |

### 2.2 Typography

* **Headline Font:** `Literata` (Serif — warm, literary, comforting)
* **Body & UI Font:** `Manrope` (Sans-Serif — clear, accessible, geometric legibility)

| Style Name | Font Family | Size | Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Literata | `2.75rem` (44px) | `3.25rem` | 600 | `-0.02em` |
| `headline-lg` | Literata | `2.00rem` (32px) | `2.50rem` | 600 | `-0.015em` |
| `headline-lg-mobile` | Literata | `1.625rem` (26px) | `2.125rem` | 600 | `-0.01em` |
| `headline-md` | Literata | `1.50rem` (24px) | `2.00rem` | 500 | `-0.01em` |
| `headline-sm` | Literata | `1.25rem` (20px) | `1.75rem` | 500 | `0` |
| `title-md` | Manrope | `1.125rem` (18px) | `1.625rem` | 600 | `0.005em` |
| `body-lg` | Manrope | `1.0625rem` (17px) | `1.625rem` | 400 | `0` |
| `body-md` | Manrope | `0.9375rem` (15px) | `1.50rem` | 400 | `0` |
| `body-sm` | Manrope | `0.8125rem` (13px) | `1.25rem` | 400 | `0` |
| `label-lg` | Manrope | `0.875rem` (14px) | `1.25rem` | 600 | `0.02em` |
| `label-md` | Manrope | `0.75rem` (12px) | `1.00rem` | 600 | `0.04em` |
| `numeric-stat`| Manrope | `2.25rem` (36px) | `2.50rem` | 700 | `-0.02em` |

### 2.3 Spacing, Borders & Shadows

* **Border Radius:**
  * `DEFAULT`: `0.25rem` (4px)
  * `lg`: `0.5rem` (8px)
  * `xl`: `0.75rem` (12px)
  * `full`: `9999px` (Pills & Avatars)
* **Spacing:**
  * `space-xs`: `0.25rem` (4px)
  * `space-sm`: `0.5rem` (8px)
  * `space-md`: `1.0rem` (16px)
  * `space-lg`: `1.5rem` (24px)
  * `space-xl`: `2.25rem` (36px)
  * `margin`: `2.5rem` (40px)
* **Shadows:**
  * Soft Ambient: `0 1px 8px rgba(0, 0, 0, 0.04)`
  * Card Resting: `0 2px 8px rgba(33, 39, 38, 0.04)`
  * Card Elevate / Hover: `0 8px 24px rgba(33, 39, 38, 0.07)`
* **Icons:** Google **Material Symbols Outlined** (Weights: 400–700, optical size 24–48)

---

## 3. Screen-by-Screen Detailed Specifications

### Screen 1: Cognia — Elderly Home Dashboard
* **Screen ID:** `projects/3476917335689136301/screens/007aecfcb5b14541b4c156029809749d`
* **Device Target:** Desktop (1280px / 2560px retina canvas)
* **Layout Structure:**
  * **Sidebar (Fixed Left, Width 288px / 72rem):**
    * Logo: `psychology_alt` icon in rounded container + "Cognia — Every Memory Matters".
    * Nav Items: Home (active), Games, Reminders, My Progress, Caregiver Connect, Settings, Help.
    * Bottom User Status: Profile avatar ("Auntie Meera", status "Gentle Day").
  * **Top Header (Fixed Left 288px to Right, Height 80px):**
    * Greeting: "Good morning, Auntie!" with date format.
    * Action items: Language Selector dropdown (English, Hindi, Tamil), Voice Guidance CTA (`volume_up Voice Help`), Notification bell.
  * **Main Content Area:**
    1. **Hero Banner:** "Let’s keep your mind active today!" with serene botanical illustration and prominent **"Hear This Page"** interactive speech button.
    2. **Daily Mind Games Section (3-column cards):**
       * *Memory Match:* Flower pairings, visual recall, 5 mins.
       * *Spot the Difference:* Courtyard veranda scenes, observation, 4 mins.
       * *Pattern Recall:* Harmonic chime tones & light sequence, 6 mins.
    3. **Lower Bento Grid:**
       * *Today's Activities Card:* Progress counter ("3 of 5 completed"), progress bar (60%), checklist items with strikethrough checkmarks.
       * *Next Reminder Card:* Hydration & Green Tea scheduled for 2:30 PM with "Mark as Done" action.
* **Interactive Elements:**
  * Web Speech API integration (`SpeechSynthesisUtterance`) with adjustable calm pace.
  * Interactive "Mark as Done" reminder toggle.
* **Curated Image Assets:**
  * Veranda garden illustration: `https://lh3.googleusercontent.com/aida-public/AB6AXuCWnGBEgrL0Y9d8ZIYkdugn6VKOkgjMk-hArxgv-LlQq0hjW4vn2UrVmMFRnYYa8mMpNbDWkNi0lLrFCXpZrOX5PMjYHt464JCagPVCEaMR9bi98C6ZGDWPMHjnsN-NCmXjRBYTxWRusGTE6cPTTAeHoUHnI5amOlXIsbffQSVG1a-OwNpW-PYTShkAlbhpa0FQU7jviE_MQ8--TSssll5ODQh0XwfIQecYfmAC9SOJRefA9ZbdRGnY`
  * Memory Match botanical thumbnail: `https://lh3.googleusercontent.com/aida-public/AB6AXuCjHi5u6zYzHnvqX4ZuXqDDiQn13Ps_oHKW_VVIBFFlZEQjkN1DZuBtNXOHWRJBRToHCzZ4LdxwqzgIzqU_zWRvJW7UzMSoBawGGwOQr-qHMqgC3IBu-QwzR6W0tBMVLD_Hd3E6RsnuWmGBvhLhVsNmH4zS-gC_GQ-a5PN-NS8am5EOyEFzB0Y1oNGQ2ZAM3-PQEW2off0IQKV_SSKUJKyFixhVcPk7ZW0uYDy3SM-H5QFxt_odq_7D`
  * Spot Difference courtyard thumbnail: `https://lh3.googleusercontent.com/aida-public/AB6AXuDe91NSWSR-XR4siDoG-yM0M5FCdDp1cROEUR3je9nGJdUMT2FptSvf6neyjFmrKWLci3StZoHDQa7eXEEC9zEh0DLtYiVfbw-dBO9msApK_gFnQyQQ3gUM3gSWduV4zXxasieUzdSpKoZT7POL-_Ct-H40BYNuppE3LxQKSwzK8hUyFO4M8U9fS3crF-oFIpvdd3blhnpJbvRUgHyadsptsuFOLlu-ZHnmiE46_ZBmdC3uYJehg2BA`

---

### Screen 2: Cognia — Caregiver Dashboard
* **Screen ID:** `projects/3476917335689136301/screens/09e33e830e434485bc6e9d7ed63f65f7`
* **Device Target:** Desktop (1280px / 2560px canvas)
* **Layout Structure:**
  * **Sidebar (Caregiver Variant):**
    * Brand: "Cognia Care — Every Memory Matters".
    * Patient Switcher: Senior Selector dropdown (Active Senior: "Meera Raman (Auntie)").
    * Navigation: Overview (active), Loved Ones & Patients, Daily Routines & Activities, Reminders & Care Log, Engagement Trends, Care Circle & Notes, Settings.
  * **Header:**
    * Synchronization status badge (mesh network status: "All 3 devices synchronized", offline resiliency indicators).
    * Quick Actions: "Log Check-in", Notifications, Caregiver Help.
  * **Patient Profile Header:**
    * High-resolution photographic portrait of Auntie Meera with age, location (Bengaluru), and status tags.
    * Cognitive vitality score, daily calm rhythm status, and last activity timestamp.
  * **Telemetry & Routine Grid:**
    * *Mesh Status Monitor:* Device peer sync states (Tablet, Kitchen Display, Caregiver Phone).
    * *Activity & Cognitive Trends:* Weekly completion curve, reaction pace, accuracy index.
    * *Daily Routine Timeline:* Chronological list of medication, exercises, meals, and rest periods with real-time status (Completed, Upcoming, Needs Confirmation).
    * *Caregiver Notes:* Journal feed for family members to post observations, mood notes, and caregiver handoffs.
* **Curated Image Assets:**
  * Auntie Meera portrait: `https://lh3.googleusercontent.com/aida-public/AB6AXuDDennNK2Zsg4shJu1cHW3Hho3O_s6bf3rP9xLpf7rKHlo28F20p2axppCGliq9SWLre6nKqk-ud7fKREHRZBzt2fGTwvq0g9bJK5fDBPA_CSwUbsR3CBWxqkSYyD2Zhn5G3EDuDGwiMcSVh1WyFTWLUhP_avhboSLXSAePdsypEjTEtzxVbK-ajDwIPnfdOLUz08AOM83KzsFtxBvWaskspTQwwmOtwG9gNyuHX-Y`

---

### Screen 3: Cognia — Cognitive Games Library
* **Screen ID:** `projects/3476917335689136301/screens/ed9d2e7476594a88995921b54519e421`
* **Device Target:** Desktop (1280px / 2560px canvas)
* **Layout Structure:**
  * **Header & Introduction:**
    * Title: "Choose a Game — Play At Your Own Pace".
    * Voice Guidance Bar: "Hear Instructions" button with spoken overview.
    * Difficulty Filter Pills: "Easy (4 pairs)", "Medium (6 pairs)", "Gentle Practice".
  * **Catalog of Cognitive Exercises:**
    1. **Memory Match:** Focus on familiar heirloom objects, fruits, and flowers.
    2. **Spot the Difference:** Focus on quiet everyday scenes and mindful observation.
    3. **Pattern Recall:** Audio-visual sequence matching with calming pentatonic bells.
    4. **Companion Assistance Banner:** "Need a Helping Hand or Companion?" connecting to audio guidance or family assistance.
* **Curated Image Assets:**
  * Nostalgic painted tiles thumbnail: `https://lh3.googleusercontent.com/aida-public/AB6AXuBP0XXsM85rMW-YkRZDBPLNHu64HqDXojPcLvf2ZWTUWjE8v2ZUfR5Qr0bfuWoinO3jXinDteqoIJT3nEZf9QwgBlfzYYNJQBIQx5t00GK6-g`
  * Observation veranda thumbnail: `https://lh3.googleusercontent.com/aida-public/AB6AXuDtmyw4gT26Ysfc7JfNCZKiftbvvyP-eUjN410yN9j9v-VvJ1kQe14kGj-kC6Q5Qc`
  * Chimes rhythmic illustration: `https://lh3.googleusercontent.com/aida-public/AB6AXuBh5rdp8SyJJ01teJ50h1cgYeSp1f...`

---

### Screen 4: Cognia — Memory Match Game (In-Game Screen)
* **Screen ID:** `projects/3476917335689136301/screens/96c98888db614b93b93b3e940fbee119`
* **Device Target:** Desktop (1280px / 2560px canvas)
* **Layout Structure:**
  * **Game Top Bar:**
    * Back Button ("Return to Games Library").
    * Title: "Memory Match — Flower & Fruit Pairs".
    * Friendly Status Indicators: Pairs Found (e.g., "2 of 4 Found"), Gentle Pace timer (unpressured count-up timer, no countdown or penalties).
    * Audio Prompt CTA: "Hear Hint".
  * **Card Board Grid (2x4 or 3x4 Responsive Grid):**
    * Large tactile cards (min height 180px, rounded corners).
    * State 1: Face down (embossed spruce botanical leaf pattern).
    * State 2: Face up / Active (crisp photo of recognizable heirloom item e.g., Honeycrisp Apple, Goldfinch songbird, Marigold, Brass Teapot).
    * State 3: Matched (gentle gold border, subtle celebratory chime, soft checkmark indicator).
  * **Game Footer:**
    * Reinforcing positive feedback ("Wonderful job! Take your time.").
* **Curated Image Assets:**
  * Ripe Honeycrisp Apple: `https://lh3.googleusercontent.com/aida-public/AB6AXuDUHxobg-rY-5-mN5xW8Wb2W6b7nF4X...`
  * Apple Pair: `https://lh3.googleusercontent.com/aida-public/AB6AXuDmhhQ5Gq-3X8...`
  * American Goldfinch Songbird: `https://lh3.googleusercontent.com/aida-public/AB6AXuBu1KJH4ofyBav7-ihZkftSkUACCy84Lfm9pfV54IZCx5OQJgH4QKfyVyn_iSulorTgpxN4fg01BjC4JJr2Q9OXw3y9zB0hfem964SZy3MDAcjmL08QAREf_52Z-LaP8OxWYPgxBrXO8nMSE7haTUTY-kSuwVuNnghd-5f4Au2PLHb17BoWp6KFjzYZCB1CjA_7SFH_Niy-VK1CBncjZjGRWQy7AuJU9O7om3ka1wGR1c435f_h-Wze`

---

### Screen 5: Cognia — Pattern Recognition Game (In-Game Screen)
* **Screen ID:** `projects/3476917335689136301/screens/803e8d0d022543bea2bb126d88c26366`
* **Device Target:** Desktop (1280px / 2560px canvas)
* **Layout Structure:**
  * **Header:**
    * Title: "Pattern Recognition".
    * Instruction: "Look at the rhythm of the items below. Choose the item that comes next."
    * Audio guidance button to read aloud the sequence pattern.
  * **Active Sequence Display:**
    * Horizontal showcase cards displaying shapes, colors, or musical chimes (e.g., Circle -> Square -> Circle -> ?).
  * **Choice Selection Area:**
    * 3 to 4 large distinct options with accessible hover/active states.
    * Positive reinforcement toast message upon selection.
  * **Caregiver Sync Footnote:**
    * Automatic background logging of completion without intrusive popups.

---

### Screen 6 & Screen 8: Cognia — Every Memory Matters / Elder Memory Companion (Landing Page)
* **Screen IDs:** `projects/3476917335689136301/screens/c30d1b4e56284cdcbe1a9e8bd309d2f9` & `.../screens/d9a313eaa24848dfbcf2ac2e1189833e`
* **Device Target:** Responsive Landing Page (Desktop / Tablet / Mobile)
* **Layout Structure:**
  * **Navbar:** Cognia Logo, Features, How It Works, Caregiver Portal, "Sign In" CTA.
  * **Hero Section:**
    * Headline: "A Brighter Tomorrow, Together."
    * Tagline: "Every Memory Matters. Technology Should Bend to Elderly Hands, Never the Reverse."
    * CTA buttons: "Get Started Free" & "Explore Caregiver Portal".
    * Hero Image: Authentic photography of elderly Indian grandmother and adult daughter smiling together while using tablet.
  * **Value Pillars (Bento Grid):**
    1. *Cognitive Games:* Dignified, unhurried, evidence-based memory recall.
    2. *Daily Reminders:* Gentle vocal chimes and visual cues for hydration, medications, and meals.
    3. *Voice & Multilingual:* Natural speech support in English, Hindi, and regional languages.
    4. *Caregiver Support:* Peace of mind with non-invasive synchronization.
  * **Footer:** Mission statement, emergency helpline disclaimer, privacy & accessibility guidelines.
* **Curated Image Assets:**
  * Mother and daughter hero photograph: `https://lh3.googleusercontent.com/aida-public/AB6AXuBVXTah4rkrw5xQXHjtpZNKtwLpPmHWeyCbDRsYRUeWVHTrnp_C-apgImSn-UNwVQQWo3dgEpBD-jZE0sXp6lP4Fc2oQfXKbkK3vnxu1lGt68gLGcDakqcw0q_E6e7MbluiAFZbboPXFZiV4zy2JTkIH4OuuVxkAnBvpbTD2EdTECRZUpj-m8xcoaqXSiG67ZoFPZ8nOoz-YQ7WqahuiuiEbScRFLWNaW-YgoVd6nDPs6TqOVtBvAiY`

---

### Screen 7: Cognia — Login & Registration
* **Screen ID:** `projects/3476917335689136301/screens/0c2f61b1070140bdacdf034e1e95747d`
* **Device Target:** Desktop (1280px / 2560px canvas)
* **Layout Structure:**
  * **Split Screen Layout:**
    * **Left Brand Showcase (50% Width):**
      * Calming botanical background with large authentic photo of a smiling elderly Indian grandfather enjoying a tablet.
      * Quote: "Your Journey Starts Here — Restoring joyful connection, one gentle memory at a time."
    * **Right Authentication Card (50% Width):**
      * Tab switcher: "Log In" vs "Sign Up / Create Account".
      * Role Selector: "I am an Elder / Senior" or "I am a Family Caregiver / Companion".
      * Input Fields: Large inputs for Phone / Email, Password / OTP with clear label and focus rings.
      * Alternative Sign-ins: "Google Sign-In", "Mobile OTP (One-Tap SMS)".
      * Accessibility Links: "Forgot Password?", "Need Assistance? Call Toll-Free Support (1800-COGNIA)".
* **Curated Image Assets:**
  * Grandfather portrait: `https://lh3.googleusercontent.com/aida-public/AB6AXuAA_LoxnBBf_IZ-UmV-E_VPhS82Jn5iuhe6hX-KEhbkfZMXDPL_8gIdv1jwPF-Px2X3GFSgzc3O79NgM38S9ojWntSiZs18VZTI5wFwz5dSY8Exy943VxbU5GWhFz67PyVAYSwQsSrFJixDn7FU62zQW0-ixBx7jsI8K0AzuiafYmMc8ICoDBeWZqJXbdTaENhTaa7UjDtfWHJRhDJNOeTqJqcjhFWBVpI4qQ9ktOHhf0KNuFYZzqXw`

---

## 4. Comparison & Gap Analysis Against Existing Workspace

### Existing Project Status:
* **Directory:** `d:\cogina project`
* **Current State:** Completely empty folder (0 files, no initialized framework, no package.json, no routes).

### Required Implementations:
1. **Frontend Architecture:**
   * Modern **React 18 / 19** + **Vite** (fast, zero boilerplate overhead) or Next.js.
   * **Tailwind CSS v3** configured with the exact color tokens, typography scales, spacing, and border radiuses extracted from Stitch.
   * Google Fonts integration: **Literata** (`7..72,400..600`) and **Manrope** (`400..700`).
   * Icon library: **Material Symbols Outlined** via Google Fonts or `@mui/icons-material` / `lucide-react`.
2. **Routes to Scaffold:**
   * `/` or `/landing` — Landing Page (Screen 6 & 8)
   * `/login` & `/register` — Authentication Portal (Screen 7)
   * `/elder` (or `/home`) — Senior Home Dashboard (Screen 1)
   * `/games` — Cognitive Games Library (Screen 3)
   * `/games/memory-match` — Memory Match Game (Screen 4)
   * `/games/pattern-recall` — Pattern Recognition Game (Screen 5)
   * `/caregiver` — Caregiver Overview & Telemetry Dashboard (Screen 2)
3. **Audio & Accessibility Services:**
   * Web Speech API synthesized audio guidance utility (`speechSynthesis`).
   * Font scale toggle / high-contrast senior accessibility mode.
   * Offline-ready local storage sync simulation for caregiver telemetry.
4. **State Management:**
   * Senior daily progress state (activities checklist, streak tracker).
   * Caregiver notes & observation logging state.
   * Game engines for Memory Match (card flipping, shuffle, pair matching) and Pattern Recall.

