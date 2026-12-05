/**
 * Centralized Invitation Configuration
 * Edit all family names, dates, timings, venue details, and RSVP contacts here.
 */
export const invitationConfig = {
  // Sacred Invocations & Titles
  sacred: {
    ganeshaTelugu: "॥ శ్రీ గణేశాయ నమః ॥",
    sloka: "వక్రతుండ మహాకాయ సూర్యకోటి సమప్రభ । నిర్విఘ్నం కురు మే దేవ సర్వకార్యేషు సర్వదా ॥",
    blessingEnglish: "With the divine blessings of the Almighty, Lord Venkateswara Swamy, and our revered elders",
    blessingTelugu: "దైవ కృప మరియు పెద్దల ఆశీస్సులతో",
    ceremonyTitle: "Gruha Pravesham & Shankusthapanam",
    ceremonySubtitle: "Traditional Housewarming, Shankusthapanam & Vastu Shanti Celebration",
    ceremonyTeluguTitle: "నూతన గృహప్రవేశం & శంకుస్థాపన మహోత్సవం",
    invitationNote: "We cordially invite you and your family to join us in our joy and celebrations as we step into our new abode and seek divine blessings for health, peace, and prosperity.",
  },

  // Family & Hosts Details
  family: {
    hosts: "Medapati Sri Uma Maheswarrao & Smt. Annapurna",
    hostsTelugu: "మేడపాటి శ్రీ ఉమామహేశ్వరరావు & శ్రీమతి అన్నపూర్ణ",
    children: "Anil Kumar & Saranya",
    elders: "With the Sacred Blessings of Medapati Family Elders",
    familySignature: "Medapati Family, Near & Dear",
  },

  // Event Date & Time (ISO format for live countdown and calendar sync)
  event: {
    dateFormatted: "Sunday, 13th Dec 2026 (Early Morning Monday)",
    teluguTithi: "శ్రీ పరాభవ నామ సంవత్సరం • మార్గశిర శుద్ధ పంచమి • శ్రవణ నక్షత్రయుక్త ఆదివారం (తెల్లవారితే సోమవారం)",
    auspiciousMuhurtham: "03:55 AM (రాత్రి 03:55 ని||లకు • తెల్లవారితే సోమవారం)",
    // Target time for live countdown timer (Sunday 13 Dec night -> 14 Dec at 03:55 IST)
    targetCountdownDate: "2026-12-14T03:55:00+05:30",
    calendarSummary: "Gruha Pravesham & Shankusthapanam - Medapati Family",
    calendarDescription: "Join us for the auspicious Gruha Pravesham & Shankusthapanam Ceremony and Lunch Feast at Sri Sai Nilayam, Anakapalli.",
  },

  // Detailed Rituals Schedule
  rituals: [
    {
      time: "02:00 AM (Night)",
      title: "1. Ganapathi Pooja",
      teluguTitle: "గణపతి పూజ & పుణ్యాహవాచనం",
      description: "Invocation of Lord Ganesha to remove all obstacles and sanctification of the new home with sacred waters.",
      icon: "sun",
      image: "poojas/ganapathi-pooja.jpg",
    },
    {
      time: "02:30 AM (Night)",
      title: "2. Vastu Pooja",
      teluguTitle: "వాస్తు పూజ & మండపారాధన",
      description: "Sacred worship of Vastu Purusha and the directional deities to bless the home with harmony and positive energy.",
      icon: "sparkles",
      image: "poojas/vastu-pooja.jpg",
    },
    {
      time: "02:55 AM (Night)",
      title: "3. Lakshmi Pooja",
      teluguTitle: "శ్రీ మహాలక్ష్మీ పూజ",
      description: "Worship of Goddess Mahalakshmi for eternal prosperity, abundance, peace, and auspiciousness in the new abode.",
      icon: "sparkles",
      image: "poojas/lakshmi-pooja.jpg",
    },
    {
      time: "03:20 AM (Night)",
      title: "4. Vastu Homam",
      teluguTitle: "వాస్తు హోమం & నవగ్రహ హోమం",
      description: "Purification fire sacrifices to balance the five primordial elements and invoke blessings from the nine celestial planets.",
      icon: "flame",
      image: "poojas/vastu-homam.jpg",
    },
    {
      time: "03:55 AM (Night)",
      title: "5. Shanku Pooja (Shankusthapanam & Gruha Pravesham)",
      teluguTitle: "శంకు పూజ • శంకుస్థాపన & శుభ గృహప్రవేశం",
      description: "Auspicious Shanku Pooja, Shankusthapanam, and sacred first entry into the threshold during Sravana Nakshatrayuktha Sudda Panchami.",
      icon: "crown",
      isMuhurtham: true,
      image: "poojas/shanku-pooja.jpg",
    },
    {
      time: "09:00 AM",
      title: "6. Sri Satyanarayana Swamy Pooja",
      teluguTitle: "శ్రీ సత్యనారాయణ స్వామి పూజ (వ్రతం)",
      description: "Divine worship and recitation of sacred katha for enduring family harmony, bliss, and protection, followed by Maha Prasadam.",
      icon: "flower",
      image: "poojas/satyanarayana-pooja.jpg",
    },
  ],

  // Venue & Location
  venue: {
    homeName: "Sri Sai Nilayam (శ్రీ సాయి నిలయం)",
    plotDetails: "Medapati Residency",
    street: "Main Road, Anakapalli",
    landmark: "Near Sri Nookambika Ammavari Temple Road",
    city: "Anakapalli",
    state: "Andhra Pradesh",
    pincode: "531001",
    fullAddress: "Medapati Residency, Near Sri Nookambika Ammavari Temple Road, Anakapalli, Andhra Pradesh - 531001",
    googleMapsUrl: "https://maps.google.com/?q=Anakapalli,Andhra+Pradesh+531001",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Anakapalli,Andhra+Pradesh&hl=en&z=14&output=embed",
    coordinates: {
      lat: 17.6896,
      lng: 83.0024,
    },
  },

  // RSVP Contacts & WhatsApp Integration
  rsvp: {
    deadline: "10th December 2026",
    primaryContact: {
      name: "Sri Uma Maheswarrao",
      phone: "+91 98765 43210",
      whatsappNumber: "919876543210", // format without + or spaces for wa.me
    },
    secondaryContact: {
      name: "Smt. Annapurna",
      phone: "+91 91234 56789",
      whatsappNumber: "919123456789",
    },
  },

  // Traditional Festive Audio (ambient shehnai / carnatic flute)
  audio: {
    trackName: "Auspicious Mangala Vadyam & Nadaswaram",
    // Reliable royalty-free traditional Indian festive flute/tanpura or classical shehnai audio
    url: "https://cdn.pixabay.com/download/audio/2022/05/16/audio_c89e248232.mp3?filename=traditional-indian-flute-112195.mp3",
  },

  // Share & Footer details
  share: {
    title: "Gruha Pravesham Invitation - Medapati Family",
    text: "🌸 *Gruha Pravesham & Shankusthapanam Invitation* 🌸\n\nWith the divine blessings of the Almighty, we warmly invite you and your family to our new home's Ceremony on Sunday, 13th December 2026 (Early Morning Monday, 03:55 AM).\n\n📍 *Venue:* Sri Sai Nilayam, Anakapalli, Andhra Pradesh.\n\nKindly view our digital invitation card here:",
  },

  footer: {
    quote: "“गृहे सुखं वसन्तु, शान्तिः समृद्धिः च भवतु”",
    quoteTranslation: "“May happiness dwell in this home, and may peace and prosperity forever flourish.”",
    closingMessage: "Your presence, warm smiles, and gracious blessings will make our new beginning truly complete and memorable.",
    gratitude: "With sincere folded hands & love,",
  },
};
