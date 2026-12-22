export interface WeddingEvent {
  id: "nikah" | "walima";
  label: string;
  subtitle: string;
  dateDisplay: string;
  calendarDay: number;
  isoStart: string;
  isoEnd: string;
  timeDisplay: string;
  venueName: string;
  venueShortLocation: string;
  venueFullAddress: string;
  mapsUrl: string;
  etiquetteNote: string;
}

export interface ContactPerson {
  name: string;
  phone: string;
}

export const weddingConfig = {
  couple: {
    groomFirstName: "Owais",
    groomFullName: "Petiwala",
    groomParents: "S/o Mushtaq Petiwala & Nazma Petiwala",
    brideFirstName: "Fatima",
    brideFullName: "Ghadai",
    brideParents: "D/o Mohd Imran Ghadai & Firdous Ghadai",
    monogram: "O & F",
  },
  tribute: {
    // Leave empty string "" to hide automatically, or add Marhum elders' names
    inLovingMemoryOf: "",
  },
  verses: {
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    bismillahTranslation: "In the Name of Allah, the Most Compassionate, the Most Merciful",
    // Distinct Groom-side Islamic openings inspired by Shaista weds Fayaz
    openingBlessing:
      "May Allah guide this marriage and shower His endless blessings upon the couple with happiness, love, long life, prosperity & barakah. Ameen.",
    hostSalutation:
      "With the blessings of Allah (SWT), the Petiwala Family requests the honour of your presence and duas on the auspicious occasion of the Nikah & Dawat-e-Walima of our beloved son",
    sunnahDuaArabic: "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    sunnahDuaTranslation:
      "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
    sunnahDuaRef: "Prophetic Nikah Dua · Sunan Abi Dawud",
    // Distinct Quranic Dua for Page 3 (Surah Al-Furqan 25:74) + Ar-Rum 30:21 preserved
    rabbanaDuaArabic:
      "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    rabbanaDuaTranslation:
      "Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us a model for the righteous.",
    rabbanaDuaRef: "Surah Al-Furqan (25:74)",
    openingAyah: "And We created you in pairs.",
    openingAyahRef: "Surah An-Naba (78:8)",
    wisdomQuote: "What Allah has written in His wisdom, He brings together in His perfect time.",
    closingAyahArabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    closingAyahTranslation:
      "And among His signs is that He created for you spouses from among yourselves, that you may find tranquility in them, and He placed between you love and mercy.",
    closingAyahRef: "Surah Ar-Rum (30:21)",
    closingBlessing:
      "Your gracious presence and heartfelt duas are the greatest gift we could ask for as we celebrate this sacred union. Kindly honour us by joining the Nikah & Dawat-e-Walima.",
    closingSignoff: "JazakAllahu Khairan",
  },
  events: {
    nikah: {
      id: "nikah",
      label: "The Nikah",
      subtitle: "Masjid Ceremony",
      dateDisplay: "Sunday, 10th January 2027",
      calendarDay: 10,
      isoStart: "2027-01-10T16:45:00+05:30",
      isoEnd: "2027-01-10T18:00:00+05:30",
      timeDisplay: "After Namaz-e-Asr",
      venueName: "Sunni Taiba Masjid",
      venueShortLocation: "Jogeshwari West, Mumbai",
      venueFullAddress:
        "Sunni Taiba Masjid, 4RWW+458, Oshiwara Garden Rd, Amrut Nagar, Jogeshwari West, Mumbai, Maharashtra 400102",
      mapsUrl: "https://maps.app.goo.gl/bdyi8CLVUo8MWyfGA",
      etiquetteNote: "Kindly arrive on time for Asr Salah & Nikah Khutbah.",
    } satisfies WeddingEvent,
    walima: {
      id: "walima",
      label: "Dawat-e-Walima",
      subtitle: "Grand Banquet Dinner",
      dateDisplay: "Monday, 11th January 2027",
      calendarDay: 11,
      isoStart: "2027-01-11T20:00:00+05:30",
      isoEnd: "2027-01-11T23:30:00+05:30",
      timeDisplay: "After Namaz-e-Isha | 8:00 PM",
      venueName: "Al Ayamna Banquets & Catering",
      venueShortLocation: "Jogeshwari West, Mumbai",
      venueFullAddress:
        "255, Swami Vivekanand Rd, Collectors Colony, Momin Nagar, Jogeshwari West, Mumbai, Maharashtra 400102",
      mapsUrl: "https://share.google/Qyt8cmND7BW2YnCOl",
      etiquetteNote: "Dinner will be served following the reception welcome.",
    } satisfies WeddingEvent,
  },
  contacts: [
    // Replace with Groom's family phone numbers for Tap-to-Call & WhatsApp RSVP
    { name: "Mushtaq Petiwala", phone: "+91XXXXXXXXXX" },
    { name: "Family Contact", phone: "+91XXXXXXXXXX" },
  ] satisfies ContactPerson[],
  compliments: {
    elders: [] as string[],
    siblingsAndFriends: [] as string[],
  },
};

export type WeddingConfig = typeof weddingConfig;
