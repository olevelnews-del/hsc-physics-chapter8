# HSC Physics Chapter 8 Website - Project Plan

## Source Content
- 11 lessons (পাঠ ৮.১ to ৮.১১) covering Work, Energy and Power
- All content in Bangla with proper textbook formatting
- Each lesson has: শিখনফল, ভূমিকা, মূল আলোচনা ও প্রতিপাদন, বিশেষ ক্ষেত্র ও ব্যতিক্রম, চিন্তা করো, মনে রাখো

## Website Structure
```
hsc-physics-chapter8/
├── index.html              # Chapter landing page
├── css/
│   ├── style.css           # Main stylesheet
│   └── bangla-font.css     # Font loading
├── js/
│   ├── main.js             # Navigation, search, interactions
│   └── math-render.js      # Math formula rendering (KaTeX)
├── lessons/
│   ├── lesson-1.html       # পাঠ ৮.১: কাজ ও শক্তির সার্বজনীন ধারণা
│   ├── lesson-2.html       # পাঠ ৮.২: ধ্রুব বল ও পরিবর্তনশীল বল
│   ├── lesson-3.html       # পাঠ ৮.৩: স্থিতিস্থাপক বল ও অভিকর্ষ বল
│   ├── lesson-4.html       # পাঠ ৮.৪: বিস্তৃত বস্তু উত্তোলনে কাজ
│   ├── lesson-5.html       # পाठ ৮.৫: শক্তি ও গতিশক্তি
│   ├── lesson-6.html       # পাঠ ৮.৬: কাজ-শক্তি উপপাদ্য
│   ├── lesson-7.html       # পাঠ ৮.৭: স্থিতিশক্তি বা বিভব শক্তি
│   ├── lesson-8.html       # পাঠ ৮.৮: ব্যবহারিক - স্প্রিং বিভব শক্তি
│   ├── lesson-9.html       # পাঠ ৮.৯: শক্তির নিত্যতা ও রূপান্তর
│   ├── lesson-10.html      # পাঠ ৮.১০: ক্ষমতা ও কর্মদক্ষতা
│   └── lesson-11.html      # পাঠ ৮.১১: সংরক্ষণশীল ও অসংরক্ষণশীল বল
├── assets/
│   └── fonts/              # Bangla font files (Noto Sans Bengali)
└── components/
    ├── header.html         # Reusable header
    ├── footer.html         # Reusable footer
    ├── sidebar.html        # Lesson navigation sidebar
    └── math-formula.html   # Math formula component
```

## Features
1. **Responsive Design** - Works on mobile, tablet, desktop
2. **Bangla Font Support** - Noto Sans Bengali via Google Fonts or local
3. **Math Rendering** - KaTeX for beautiful LaTeX formulas
4. **Lesson Navigation** - Sidebar with progress tracking
5. **Search** - Full-text search across all lessons
6. **Print/PDF** - Print-friendly styles
7. **Dark/Light Mode** - Toggle with localStorage persistence
8. **Bookmark/Progress** - Track reading progress per lesson
9. **Copy Formula** - Copy LaTeX/plain text formulas
10. **Table of Contents** - Auto-generated per lesson

## Technical Stack
- Pure HTML/CSS/JS (no framework needed)
- KaTeX for math rendering
- LocalStorage for preferences/progress
- Service Worker for offline support (optional)

## Color Scheme (Textbook Style)
- Primary: Deep blue (#1a3a5c) - academic feel
- Secondary: Warm gold (#c9963a) - highlights
- Background: Off-white (#faf9f5) - paper-like
- Text: Dark gray (#2d2d2d) - readable
- Accent: Maroon (#8b2635) - important boxes

Let me start building this.
