/**
 * New Year 2027 Interactive Gift — Editable Content Config
 * Edit any text, stats, photo paths, songs, or bucket list items here.
 */
window.GIFT_CONFIG = {
  // Screen 2: Intro letter (printed receipt)
  intro: {
    headingLine1: "Happy New Year",
    headingLine2: "My Love!",
    paragraphs: [
      "Before you open this, I just want to remind you how much you mean to me and how grateful I am for you. I put this together with so much love, hoping it brings a smile to your face as we welcome the new year.",
      "Thank you for being my favorite person and making every day so special. I hope you love it as much as I love you."
    ]
  },

  // Screen 3: Gifts Hub
  hub: {
    title: "GIFTS",
    subtitle: "nothing new, still you."
  },

  // Screen 4: Wrapped (Top-left "2" tile)
  wrapped: {
    title: "Wrapped",
    subtitle: "A little Recap and Stats of Last Year",
    stats: [
      { label: "BEEN TOGETHER FOR", value: "7 months" },
      { label: "BEST CORE MEMORY TOGETHER", value: "Bangsaen Aquarium" },
      { label: "WORD / PHRASE OF THE YEAR", value: '"luk na auan"' },
      { label: "FAVORITE MOVIE IN THEATER TOGETHER", value: "Avengers: Doomsday" }
    ],
    soundtrackTitle: "OUR TOP THREE SOUNDTRACK OF THE YEAR 2026",
    tracks: [
      {
        artist: "BLVCKHEART",
        cover: "assets/cover-blvckheart.jpg",
        alt: "BLVCKHEART cover art"
      },
      {
        artist: "YOUNGOHM",
        cover: "assets/cover-youngohm.jpg",
        alt: "YOUNGOHM cover art"
      },
      {
        artist: "ILLSLICK",
        cover: "assets/cover-illslick.png",
        alt: "ILLSLICK cover art"
      }
    ]
  },

  // Screen 5: Highlights (Top-right "0" tile)
  highlights: {
    title: "Highlights",
    subtitle: "my favorite photos from 2026",
    slides: [
      {
        image: "assets/highlight-8.jpg",
        caption: "So happy with your bouquet of white flowers.",
        alt: "Happy holding white flowers"
      },
      {
        image: "assets/highlight-1.jpg",
        caption: "Our black & white photobooth moment, always my favorite.",
        alt: "Black and white photobooth heart photo"
      },
      {
        image: "assets/highlight-2.jpg",
        caption: "Silly faces and peace signs with my favorite person.",
        alt: "Black and white photobooth silly faces"
      },
      {
        image: "assets/highlight-3.jpg",
        caption: "Holding you close in our favorite sepia snapshot.",
        alt: "Warm sepia photobooth hug"
      },
      {
        image: "assets/highlight-4.jpg",
        caption: "Exchanging gifts and laughing together.",
        alt: "Exchanging gifts together"
      },
      {
        image: "assets/highlight-5.jpg",
        caption: "One of our late-night selfies I never get tired of.",
        alt: "Late-night selfie together"
      },
      {
        image: "assets/highlight-6.jpg",
        caption: "Our tiring but super cute outdoor walk together.",
        alt: "Outdoor walk selfie together"
      },
      {
        image: "assets/highlight-7.jpg",
        caption: "Your prettiest smile that always makes my day.",
        alt: "Sweet smiling portrait"
      }
    ]
  },

  // Screen 6: Bucket list (Bottom-left "2" tile)
  bucketList: {
    title: "Bucket list",
    subtitle: "Our shared goals this New Year",
    items: [
      "Cook dinner together",
      "Run a 5K together",
      "Go on a trip to another province",
      "Watch 10 theater movies together",
      "Go to a live concert together",
      "Take a new photobooth set",
      "Have a sunset picnic by the beach",
      "Go cafe hopping together",
      "Celebrate our 1st anniversary",
      "Pick outfits for each other"
    ]
  },

  // Screen 7: Final Letter & Song (Bottom-right "7" tile)
  letter: {
    title: "Happy New Year, Milk!",
    subtitle: "play the song and read the letter",
    song: {
      artist: "John Legend",
      title: "All of Me",
      audioSrc: "assets/all-of-me.mp3",
      vinylCover: "assets/all-of-me-cover.jpg"
    },
    paragraphs: [
      "Happy New Year, Milk. Looking back on these past 7 months, I feel so lucky to have spent them with you. From our trip to Bangsaen Aquarium to all the movies, photobooths, walks, and silly moments in between, you always make every single day brighter just by being there.",
      "As we step into 2027, my biggest wish is to make even more memories with you. I cannot wait to cook together, finish that 5K run, travel to new places, catch concerts, and watch 10 more movies in theaters side by side. Whatever this new year brings, I am just so happy I get to face it with you.",
      "Thank you for being my safe place, my favorite person to laugh with, and the sweetest part of my days. I promise to keep loving you with my whole heart, through the good days and the hard ones. Here is to us, to a brighter year ahead, and to falling in love with you all over again every day. I love you so much, luk na auan."
    ],
    signature: "Always yours ♥"
  }
};
