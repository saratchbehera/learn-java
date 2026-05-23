import { BabyName } from '../types';

export const babyNamesData: BabyName[] = [
  // ─── Hindu Boy Names ─────────────────────────────────────────────────
  { id: 'h-b-1', name: 'Arjun', meaning: 'Bright, shining, white; the third Pandava prince known for valor', origin: 'Sanskrit', pronunciation: 'Ar-joon', religion: 'Hindu', gender: 'Boy', numerology: 3, startingLetter: 'A', style: ['Traditional', 'Royal'], zodiac: ['Aries', 'Leo'], nakshatra: ['Rohini', 'Uttara Phalguni'], isTrending: true, isRoyal: true, isUnique: false },
  { id: 'h-b-2', name: 'Aadi', meaning: 'First, beginning, primeval, most important', origin: 'Sanskrit', pronunciation: 'Aa-dee', religion: 'Hindu', gender: 'Boy', numerology: 1, startingLetter: 'A', style: ['Modern', 'Short'], zodiac: ['Aries'], nakshatra: ['Ashwini'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'h-b-3', name: 'Vivaan', meaning: 'Full of life; one who is full of hope', origin: 'Sanskrit', pronunciation: 'Vi-vaan', religion: 'Hindu', gender: 'Boy', numerology: 5, startingLetter: 'V', style: ['Modern', 'Trending'], zodiac: ['Gemini', 'Libra'], nakshatra: ['Swati'], isTrending: true, isRoyal: false, isUnique: true },
  { id: 'h-b-4', name: 'Krishav', meaning: 'Lord Krishna; one who attracts', origin: 'Sanskrit', pronunciation: 'Krish-av', religion: 'Hindu', gender: 'Boy', numerology: 7, startingLetter: 'K', style: ['Modern', 'Unique'], zodiac: ['Pisces'], nakshatra: ['Revati'], isTrending: false, isRoyal: false, isUnique: true },
  { id: 'h-b-5', name: 'Rudra', meaning: 'One who roars; fierce; a name of Lord Shiva', origin: 'Sanskrit', pronunciation: 'Roo-dra', religion: 'Hindu', gender: 'Boy', numerology: 9, startingLetter: 'R', style: ['Traditional', 'Royal', 'Unique'], zodiac: ['Scorpio', 'Aries'], nakshatra: ['Ardra'], isTrending: true, isRoyal: true, isUnique: true },
  { id: 'h-b-6', name: 'Advait', meaning: 'Unique; non-dual; the philosophy of Advaita Vedanta', origin: 'Sanskrit', pronunciation: 'Ad-vait', religion: 'Hindu', gender: 'Boy', numerology: 4, startingLetter: 'A', style: ['Modern', 'Unique'], zodiac: ['Aquarius'], nakshatra: ['Shatabhisha'], isTrending: true, isRoyal: false, isUnique: true },
  { id: 'h-b-7', name: 'Dhruv', meaning: 'Pole star; constant; immovable', origin: 'Sanskrit', pronunciation: 'Dhruv', religion: 'Hindu', gender: 'Boy', numerology: 2, startingLetter: 'D', style: ['Traditional', 'Short'], zodiac: ['Taurus', 'Capricorn'], nakshatra: ['Uttara Bhadrapada'], isTrending: false, isRoyal: false, isUnique: false },
  { id: 'h-b-8', name: 'Reyansh', meaning: 'Ray of light; a part of Lord Vishnu', origin: 'Sanskrit', pronunciation: 'Rey-ansh', religion: 'Hindu', gender: 'Boy', numerology: 6, startingLetter: 'R', style: ['Modern', 'Trending'], zodiac: ['Leo', 'Sagittarius'], nakshatra: ['Purva Phalguni'], isTrending: true, isRoyal: false, isUnique: false },

  // ─── Hindu Girl Names ────────────────────────────────────────────────
  { id: 'h-g-1', name: 'Aanya', meaning: 'Gracious; inexhaustible; limitless; belonging to God', origin: 'Sanskrit', pronunciation: 'Aan-ya', religion: 'Hindu', gender: 'Girl', numerology: 5, startingLetter: 'A', style: ['Modern', 'Trending'], zodiac: ['Virgo', 'Cancer'], nakshatra: ['Hasta'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'h-g-2', name: 'Aaradhya', meaning: 'Worshipped; blessing of God; one who is adored', origin: 'Sanskrit', pronunciation: 'Aa-raad-hya', religion: 'Hindu', gender: 'Girl', numerology: 9, startingLetter: 'A', style: ['Traditional', 'Trending'], zodiac: ['Libra'], nakshatra: ['Chitra'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'h-g-3', name: 'Ishani', meaning: 'Goddess Parvati; consort of Shiva; ruler of the northeast direction', origin: 'Sanskrit', pronunciation: 'Ee-sha-ni', religion: 'Hindu', gender: 'Girl', numerology: 3, startingLetter: 'I', style: ['Traditional', 'Royal'], zodiac: ['Scorpio', 'Pisces'], nakshatra: ['Jyeshtha'], isTrending: false, isRoyal: true, isUnique: false },
  { id: 'h-g-4', name: 'Kiara', meaning: 'Bright; famous; little dark one (Irish origin, used in Hindu families)', origin: 'Sanskrit/Irish', pronunciation: 'Ki-a-ra', religion: 'Hindu', gender: 'Girl', numerology: 7, startingLetter: 'K', style: ['Modern', 'Trending'], zodiac: ['Aries', 'Gemini'], nakshatra: ['Krittika'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'h-g-5', name: 'Navya', meaning: 'Young; new; worth praising', origin: 'Sanskrit', pronunciation: 'Nav-ya', religion: 'Hindu', gender: 'Girl', numerology: 4, startingLetter: 'N', style: ['Modern', 'Short'], zodiac: ['Taurus'], nakshatra: ['Rohini'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'h-g-6', name: 'Saanvi', meaning: 'Goddess Lakshmi; knowledge; one to be followed', origin: 'Sanskrit', pronunciation: 'Saan-vi', religion: 'Hindu', gender: 'Girl', numerology: 2, startingLetter: 'S', style: ['Traditional', 'Trending'], zodiac: ['Cancer', 'Virgo'], nakshatra: ['Pushya'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'h-g-7', name: 'Ananya', meaning: 'Unique; matchless; incomparable', origin: 'Sanskrit', pronunciation: 'An-an-ya', religion: 'Hindu', gender: 'Girl', numerology: 6, startingLetter: 'A', style: ['Traditional', 'Unique'], zodiac: ['Leo'], nakshatra: ['Magha'], isTrending: false, isRoyal: false, isUnique: true },
  { id: 'h-g-8', name: 'Diya', meaning: 'Lamp; light; radiance', origin: 'Sanskrit', pronunciation: 'Dee-ya', religion: 'Hindu', gender: 'Girl', numerology: 8, startingLetter: 'D', style: ['Modern', 'Short', 'Trending'], zodiac: ['Sagittarius', 'Leo'], nakshatra: ['Purva Ashadha'], isTrending: true, isRoyal: false, isUnique: false },

  // ─── Muslim Boy Names ────────────────────────────────────────────────
  { id: 'm-b-1', name: 'Zayan', meaning: 'Beautiful; graceful; decoration', origin: 'Arabic', pronunciation: 'Zay-an', religion: 'Muslim', gender: 'Boy', numerology: 6, startingLetter: 'Z', style: ['Modern', 'Trending'], zodiac: ['Libra', 'Cancer'], nakshatra: ['Chitra'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'm-b-2', name: 'Ibrahim', meaning: 'Father of many; father of nations (Prophet Abraham)', origin: 'Arabic/Hebrew', pronunciation: 'Ib-ra-him', religion: 'Muslim', gender: 'Boy', numerology: 5, startingLetter: 'I', style: ['Traditional', 'Royal'], zodiac: ['Capricorn'], nakshatra: ['Uttara Ashadha'], isTrending: false, isRoyal: true, isUnique: false },
  { id: 'm-b-3', name: 'Rayyan', meaning: 'Gate of heaven; the one who enters paradise', origin: 'Arabic', pronunciation: 'Ray-yan', religion: 'Muslim', gender: 'Boy', numerology: 3, startingLetter: 'R', style: ['Modern', 'Trending'], zodiac: ['Gemini', 'Aquarius'], nakshatra: ['Punarvasu'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'm-b-4', name: 'Ayan', meaning: 'Gift of God; speed; eye', origin: 'Arabic', pronunciation: 'Ay-an', religion: 'Muslim', gender: 'Boy', numerology: 1, startingLetter: 'A', style: ['Modern', 'Short', 'Trending'], zodiac: ['Aries'], nakshatra: ['Ashwini'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'm-b-5', name: 'Mikail', meaning: 'Who is like God (Angel Mikael); gift from God', origin: 'Arabic/Hebrew', pronunciation: 'Mi-ka-eel', religion: 'Muslim', gender: 'Boy', numerology: 7, startingLetter: 'M', style: ['Traditional', 'Unique'], zodiac: ['Cancer'], nakshatra: ['Pushya'], isTrending: false, isRoyal: false, isUnique: true },

  // ─── Muslim Girl Names ───────────────────────────────────────────────
  { id: 'm-g-1', name: 'Aisha', meaning: 'Alive; she who lives; life (wife of Prophet Muhammad)', origin: 'Arabic', pronunciation: 'Aa-ee-sha', religion: 'Muslim', gender: 'Girl', numerology: 9, startingLetter: 'A', style: ['Traditional'], zodiac: ['Leo', 'Aries'], nakshatra: ['Uttara Phalguni'], isTrending: false, isRoyal: true, isUnique: false },
  { id: 'm-g-2', name: 'Zara', meaning: 'Flower; shining; princess (Arabic)', origin: 'Arabic/Hebrew', pronunciation: 'Za-ra', religion: 'Muslim', gender: 'Girl', numerology: 4, startingLetter: 'Z', style: ['Modern', 'Short', 'Trending', 'Royal'], zodiac: ['Taurus', 'Libra'], nakshatra: ['Rohini'], isTrending: true, isRoyal: true, isUnique: false },
  { id: 'm-g-3', name: 'Noor', meaning: 'Light; divine light', origin: 'Arabic', pronunciation: 'Noor', religion: 'Muslim', gender: 'Girl', numerology: 8, startingLetter: 'N', style: ['Traditional', 'Short'], zodiac: ['Cancer', 'Pisces'], nakshatra: ['Pushya'], isTrending: false, isRoyal: false, isUnique: false },
  { id: 'm-g-4', name: 'Inaya', meaning: 'Concern; care; solicitude; gift of God', origin: 'Arabic', pronunciation: 'In-a-ya', religion: 'Muslim', gender: 'Girl', numerology: 6, startingLetter: 'I', style: ['Modern', 'Trending'], zodiac: ['Virgo'], nakshatra: ['Hasta'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'm-g-5', name: 'Fatima', meaning: 'Captivating; weaning; daughter of Prophet Muhammad', origin: 'Arabic', pronunciation: 'Fat-ee-ma', religion: 'Muslim', gender: 'Girl', numerology: 2, startingLetter: 'F', style: ['Traditional', 'Royal'], zodiac: ['Scorpio'], nakshatra: ['Jyeshtha'], isTrending: false, isRoyal: true, isUnique: false },

  // ─── Christian Boy Names ──────────────────────────────────────────────
  { id: 'c-b-1', name: 'Noah', meaning: 'Rest; comfort; peace (biblical patriarch who built the ark)', origin: 'Hebrew', pronunciation: 'No-ah', religion: 'Christian', gender: 'Boy', numerology: 2, startingLetter: 'N', style: ['Traditional', 'Trending'], zodiac: ['Pisces', 'Cancer'], nakshatra: ['Revati'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'c-b-2', name: 'Elijah', meaning: 'My God is Yahweh; a great prophet in the Bible', origin: 'Hebrew', pronunciation: 'E-lai-jah', religion: 'Christian', gender: 'Boy', numerology: 5, startingLetter: 'E', style: ['Traditional', 'Royal'], zodiac: ['Leo', 'Scorpio'], nakshatra: ['Magha'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'c-b-3', name: 'Liam', meaning: 'Strong-willed warrior; protector', origin: 'Irish/German', pronunciation: 'Lee-am', religion: 'Christian', gender: 'Boy', numerology: 3, startingLetter: 'L', style: ['Modern', 'Short', 'Trending'], zodiac: ['Aries', 'Aquarius'], nakshatra: ['Ashwini'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'c-b-4', name: 'Sebastian', meaning: 'Venerable; revered; from Sebaste (early Christian martyr)', origin: 'Greek/Latin', pronunciation: 'Se-bas-tian', religion: 'Christian', gender: 'Boy', numerology: 7, startingLetter: 'S', style: ['Traditional', 'Royal'], zodiac: ['Capricorn', 'Virgo'], nakshatra: ['Uttara Ashadha'], isTrending: true, isRoyal: true, isUnique: false },
  { id: 'c-b-5', name: 'Ezra', meaning: 'Help; helper (biblical scribe and priest)', origin: 'Hebrew', pronunciation: 'Ez-ra', religion: 'Christian', gender: 'Boy', numerology: 8, startingLetter: 'E', style: ['Modern', 'Short', 'Unique'], zodiac: ['Aquarius', 'Gemini'], nakshatra: ['Shatabhisha'], isTrending: true, isRoyal: false, isUnique: true },

  // ─── Christian Girl Names ─────────────────────────────────────────────
  { id: 'c-g-1', name: 'Emma', meaning: 'Whole; universal; strength', origin: 'German/Latin', pronunciation: 'Em-a', religion: 'Christian', gender: 'Girl', numerology: 4, startingLetter: 'E', style: ['Modern', 'Short', 'Trending'], zodiac: ['Taurus', 'Virgo'], nakshatra: ['Rohini'], isTrending: true, isRoyal: false, isUnique: false },
  { id: 'c-g-2', name: 'Olivia', meaning: 'Olive tree; symbol of peace and fruitfulness', origin: 'Latin', pronunciation: 'O-liv-ee-a', religion: 'Christian', gender: 'Girl', numerology: 9, startingLetter: 'O', style: ['Modern', 'Trending', 'Royal'], zodiac: ['Libra', 'Gemini'], nakshatra: ['Chitra'], isTrending: true, isRoyal: true, isUnique: false },
  { id: 'c-g-3', name: 'Sophia', meaning: 'Wisdom; knowledge (from Greek Sophia)', origin: 'Greek', pronunciation: 'So-fee-a', religion: 'Christian', gender: 'Girl', numerology: 6, startingLetter: 'S', style: ['Traditional', 'Trending', 'Royal'], zodiac: ['Virgo', 'Libra'], nakshatra: ['Hasta'], isTrending: true, isRoyal: true, isUnique: false },
  { id: 'c-g-4', name: 'Aurora', meaning: 'Dawn; goddess of dawn in Roman mythology', origin: 'Latin', pronunciation: 'O-ro-ra', religion: 'Christian', gender: 'Girl', numerology: 1, startingLetter: 'A', style: ['Modern', 'Royal', 'Unique'], zodiac: ['Aries', 'Leo'], nakshatra: ['Krittika'], isTrending: true, isRoyal: true, isUnique: true },
  { id: 'c-g-5', name: 'Grace', meaning: 'Charm; elegance; God\'s grace and favor', origin: 'Latin', pronunciation: 'Grays', religion: 'Christian', gender: 'Girl', numerology: 7, startingLetter: 'G', style: ['Traditional', 'Short', 'Royal'], zodiac: ['Libra', 'Pisces'], nakshatra: ['Chitra'], isTrending: false, isRoyal: true, isUnique: false },

  // ─── Unisex Names ────────────────────────────────────────────────────
  { id: 'u-1', name: 'Ariel', meaning: 'Lion of God; Jerusalem (Hebrew)', origin: 'Hebrew', pronunciation: 'Ar-ee-el', religion: 'Universal', gender: 'Unisex', numerology: 5, startingLetter: 'A', style: ['Modern', 'Unique'], zodiac: ['Leo', 'Aries'], nakshatra: ['Magha'], isTrending: false, isRoyal: false, isUnique: true },
  { id: 'u-2', name: 'Alex', meaning: 'Defender of the people; a short form of Alexander/Alexandra', origin: 'Greek', pronunciation: 'Al-ex', religion: 'Universal', gender: 'Unisex', numerology: 3, startingLetter: 'A', style: ['Modern', 'Short'], zodiac: ['Aries', 'Gemini'], nakshatra: ['Ashwini'], isTrending: false, isRoyal: false, isUnique: false },
  { id: 'u-3', name: 'River', meaning: 'A flowing body of water; symbolic of life journey', origin: 'English', pronunciation: 'Riv-er', religion: 'Universal', gender: 'Unisex', numerology: 9, startingLetter: 'R', style: ['Modern', 'Unique', 'Trending'], zodiac: ['Aquarius', 'Pisces'], nakshatra: ['Shatabhisha'], isTrending: true, isRoyal: false, isUnique: true },
  { id: 'u-4', name: 'Eden', meaning: 'Paradise; place of pleasure (Garden of Eden)', origin: 'Hebrew', pronunciation: 'Ee-den', religion: 'Universal', gender: 'Unisex', numerology: 6, startingLetter: 'E', style: ['Modern', 'Unique'], zodiac: ['Taurus', 'Libra'], nakshatra: ['Rohini'], isTrending: true, isRoyal: false, isUnique: true },

  // ─── Sikh Names ──────────────────────────────────────────────────────
  { id: 's-b-1', name: 'Arjunpreet', meaning: 'Love of Arjuna; divine love', origin: 'Punjabi', pronunciation: 'Ar-jun-preet', religion: 'Sikh', gender: 'Boy', numerology: 4, startingLetter: 'A', style: ['Traditional'], zodiac: ['Leo', 'Aries'], nakshatra: ['Rohini'], isTrending: false, isRoyal: false, isUnique: false },
  { id: 's-g-1', name: 'Harleen', meaning: 'Absorbed in God\'s love; engrossed in the Divine', origin: 'Punjabi', pronunciation: 'Har-leen', religion: 'Sikh', gender: 'Girl', numerology: 8, startingLetter: 'H', style: ['Traditional'], zodiac: ['Cancer', 'Scorpio'], nakshatra: ['Pushya'], isTrending: false, isRoyal: false, isUnique: false },
  { id: 's-g-2', name: 'Simran', meaning: 'Remembrance of God; meditation', origin: 'Punjabi/Sanskrit', pronunciation: 'Sim-ran', religion: 'Sikh', gender: 'Girl', numerology: 2, startingLetter: 'S', style: ['Traditional', 'Modern'], zodiac: ['Virgo', 'Pisces'], nakshatra: ['Hasta'], isTrending: false, isRoyal: false, isUnique: false },

  // ─── Buddhist Names ──────────────────────────────────────────────────
  { id: 'bu-b-1', name: 'Bodhi', meaning: 'Enlightenment; awakening (under the Bodhi tree)', origin: 'Sanskrit/Pali', pronunciation: 'Bo-dee', religion: 'Buddhist', gender: 'Boy', numerology: 9, startingLetter: 'B', style: ['Modern', 'Unique', 'Trending'], zodiac: ['Sagittarius', 'Pisces'], nakshatra: ['Purva Ashadha'], isTrending: true, isRoyal: false, isUnique: true },
  { id: 'bu-g-1', name: 'Amara', meaning: 'Immortal; eternal; graceful (Pali: unfading)', origin: 'Sanskrit/Pali', pronunciation: 'A-ma-ra', religion: 'Buddhist', gender: 'Girl', numerology: 5, startingLetter: 'A', style: ['Modern', 'Unique'], zodiac: ['Cancer', 'Capricorn'], nakshatra: ['Pushya'], isTrending: true, isRoyal: false, isUnique: true },
];

export const getNamesByFilter = (params: {
  religion?: string;
  gender?: string;
  style?: string;
  startingLetter?: string;
  searchQuery?: string;
  numerology?: number;
}): BabyName[] => {
  return babyNamesData.filter(name => {
    if (params.religion && params.religion !== 'All' && name.religion !== params.religion) return false;
    if (params.gender && params.gender !== 'All' && name.gender !== params.gender) return false;
    if (params.style && !name.style.includes(params.style as any)) return false;
    if (params.startingLetter && name.startingLetter !== params.startingLetter.toUpperCase()) return false;
    if (params.numerology && name.numerology !== params.numerology) return false;
    if (params.searchQuery) {
      const q = params.searchQuery.toLowerCase();
      return (
        name.name.toLowerCase().includes(q) ||
        name.meaning.toLowerCase().includes(q) ||
        name.origin.toLowerCase().includes(q)
      );
    }
    return true;
  });
};

export const getNumerologyNumber = (name: string): number => {
  const numerologyMap: Record<string, number> = {
    A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9,
    J: 1, K: 2, L: 3, M: 4, N: 5, O: 6, P: 7, Q: 8, R: 9,
    S: 1, T: 2, U: 3, V: 4, W: 5, X: 6, Y: 7, Z: 8,
  };
  const sum = name.toUpperCase().split('').reduce((acc, char) => {
    return acc + (numerologyMap[char] || 0);
  }, 0);
  let result = sum;
  while (result > 9) {
    result = String(result).split('').reduce((acc, d) => acc + parseInt(d), 0);
  }
  return result;
};
