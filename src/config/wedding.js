/**
 * ============================================
 *  WEDDING CONFIGURATION — edit this file only
 * ============================================
 * Change names, dates, venue, images and texts here.
 * Every section of the invitation reads from this file.
 */

export const WEDDING = {
  initials: 'D & Z',

  bride: {
    fullName: 'Zahra Al-Sayed',
    shortName: 'Zahra',
    role: 'Daughter of',
    parents: 'the late Mr. Hassan Al-Sayed & Mrs. Fatima Al-Sayed',
  },

  groom: {
    fullName: 'Daanish Rahman',
    shortName: 'Daanish',
    role: 'Son of',
    parents: 'Mr. Imran Rahman & Mrs. Ayesha Rahman',
  },

  coupleShort: 'Zahra & Daanish',

  /** Countdown target (local time) */
  dateISO: '2027-06-13T16:00:00',
  /** Shown on the scratch cards / invitation */
  dateDisplay: '13 . 06 . 2027',
  dateLong: 'Sunday, 13 June 2027',
  dayName: 'Sunday',
  year: '2027',
  hijriDate: '27 Dhul Hijjah 1448',
  hijriDateFull: '27th of Dhul Hijjah 1448 AH',

  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation:
      'And among His signs is that He created for you spouses from among yourselves, that you may find tranquility in them; and He placed between you affection and mercy.',
    source: "Surah Ar-Rum · 30:21",
  },

  invitationMessage:
    'Together with joyful hearts and by the grace of Allah, we request the honour of your presence at the marriage of our beloved children.',

  welcomeMessage:
    'With the blessings of the Almighty and the warmth of our families, we joyfully invite you to share in our celebration of love, faith and togetherness.',

  events: [
    {
      name: 'Nikah Ceremony',
      time: '4:00 PM',
      date: 'Sunday, 13 June 2027',
      description: 'The sacred union, solemnised in prayer',
      icon: 'moon-star',
    },
    {
      name: 'Wedding Reception',
      time: '6:30 PM',
      date: 'Sunday, 13 June 2027',
      description: 'An evening of celebration and blessings',
      icon: 'sparkles',
    },
    {
      name: 'Dinner',
      time: '8:00 PM',
      date: 'Sunday, 13 June 2027',
      description: 'A feast shared with family & friends',
      icon: 'utensils',
    },
  ],

  venue: {
    name: 'The Grand Mirage Ballroom',
    address: '12 Garden Avenue, Colombo 07, Sri Lanka',
    city: 'Colombo',
    /** Google Maps embed (no API key needed). Replace query with the real venue. */
    mapsEmbed:
      'https://www.google.com/maps?q=Galle+Face+Green+Colombo&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Galle+Face+Green+Colombo',
  },

  /** Free-to-use music file (public CDN). Replace with your own track URL. */
  music: {
    src: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
    title: 'Wedding Nasheed',
  },

  /** Outfit inspiration gallery — replace src with your own photos if desired */
  dressCode: {
    palette: 'Ivory, Champagne & Gold',
    formality: 'Traditional Elegance',
    gallery: [
      { src: 'https://images.unsplash.com/photo-1595587870672-c79b47875c6e?w=800&q=80', alt: 'Ivory bridal ensemble with gold embroidery' },
      { src: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80', alt: 'Champagne groom sherwani' },
      { src: 'https://images.unsplash.com/photo-1611042553365-9b101441c135?w=800&q=80', alt: 'Gold jewellery and accessories' },
      { src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80', alt: 'Elegant floral table setting' },
    ],
  },

  familyHosts: 'The Al-Sayed & Rahman Families',
}
