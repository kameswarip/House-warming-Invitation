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
    ceremonyTitle: "Griha Pravesham Ceremony",
    ceremonySubtitle: "Traditional Housewarming & Vastu Shanti Celebration",
    ceremonyTeluguTitle: "నూతన గృహప్రవేశ మహోత్సవం",
    invitationNote: "We cordially invite you and your family to join us in our joy and celebrations as we step into our new abode and seek divine blessings for health, peace, and prosperity.",
  },

  // Family & Hosts Details
  family: {
    hosts: "Smt. Kameswari & Sri Venkata Ramana Murthy Pachipulusu",
    hostsTelugu: "శ్రీమతి కామేశ్వరి & శ్రీ వేంకట రమణ మూర్తి పాచిపులుసు",
    children: "Chi. Sai Anirudh & Chi. La. Sow. Vaishnavi",
    elders: "Late Sri Pachipulusu Narayana Murthy & Smt. Annapurna Devi",
    familySignature: "Pachipulusu Family, Near & Dear",
  },

  // Event Date & Time (ISO format for live countdown and calendar sync)
  event: {
    dateFormatted: "Sunday, 20th December 2026",
    teluguTithi: "శుభకృత్ నామ సంవత్సరం - మార్గశిర శుద్ధ ఏకాదశి",
    auspiciousMuhurtham: "09:15 AM (Dhanur Lagnam)",
    // Target time for live countdown timer (2026-12-20 at 09:15 IST)
    targetCountdownDate: "2026-12-20T09:15:00+05:30",
    calendarSummary: "Griha Pravesham Ceremony - Pachipulusu Family",
    calendarDescription: "Join us for the auspicious Griha Pravesham (Housewarming) Ceremony and Lunch Feast at Sri Sai Nilayam.",
  },

  // Detailed Rituals Schedule
  rituals: [
    {
      time: "06:30 AM",
      title: "Ganapathi Pooja & Punyahavachanam",
      teluguTitle: "గణపతి పూజ & పుణ్యాహవాచనం",
      description: "Invocation of Lord Ganesha to remove all obstacles and sanctification of the new home with sacred waters.",
      icon: "sun",
    },
    {
      time: "07:30 AM",
      title: "Go Pooja & Ksheera Abhishekam (Milk Boiling)",
      teluguTitle: "గో పూజ & క్షీరాభిషేకం (పాలు పొంగించడం)",
      description: "Auspicious sacred cow worship followed by traditional boiling of milk until it overflows, signifying infinite abundance.",
      icon: "sparkles",
    },
    {
      time: "08:30 AM",
      title: "Vastu Homam & Navagraha Homam",
      teluguTitle: "వాస్తు హోమం & నవగ్రహ హోమం",
      description: "Purification fire sacrifices to balance the five primordial elements and invoke blessings from the nine celestial planets.",
      icon: "flame",
    },
    {
      time: "09:15 AM",
      title: "Griha Pravesham & Maha Mangala Harathi",
      teluguTitle: "శుభ గృహప్రవేశం & మహా మంగళ హారతి",
      description: "Auspicious royal first entry into the threshold with the sacred Kalash during Dhanur Lagnam Muhurtham.",
      icon: "crown",
      isMuhurtham: true,
    },
    {
      time: "10:30 AM",
      title: "Sri Satyanarayana Swamy Vratham",
      teluguTitle: "శ్రీ సత్యనారాయణ స్వామి వ్రతం",
      description: "Divine worship and recitation of sacred katha for enduring family harmony, bliss, and protection.",
      icon: "flower",
    },
    {
      time: "12:30 PM Onwards",
      title: "Aashirvachanam & Maha Prasadam (Lunch Feast)",
      teluguTitle: "ఆశీర్వచనం & సాంప్రదాయ విందు భోజనం",
      description: "Elders' blessings followed by a sumptuous traditional vegetarian festive feast served on banana leaves.",
      icon: "utensils",
      isFeast: true,
    },
  ],

  // Venue & Location
  venue: {
    homeName: "Sri Sai Nilayam (శ్రీ సాయి నిలయం)",
    plotDetails: "Villa #42, Royal Palms Enclave",
    street: "Near Sri Venkateswara Swamy Temple Road",
    landmark: "Opposite Oakridge International Boulevard, Gachibowli Extension",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500075",
    fullAddress: "Villa #42, Royal Palms Enclave, Near Venkateswara Swamy Temple, Gachibowli Extension, Hyderabad, Telangana - 500075",
    googleMapsUrl: "https://maps.google.com/?q=Villa+42+Royal+Palms+Enclave+Hyderabad+500075",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.495048261314!2d78.3489!3d17.4190!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzA4LjQiTiA3OMKwMjAnNTYuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    coordinates: {
      lat: 17.4190,
      lng: 78.3489,
    },
  },

  // RSVP Contacts & WhatsApp Integration
  rsvp: {
    deadline: "15th December 2026",
    primaryContact: {
      name: "Sri Venkata Ramana",
      phone: "+91 98765 43210",
      whatsappNumber: "919876543210", // format without + or spaces for wa.me
    },
    secondaryContact: {
      name: "Smt. Kameswari",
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
    title: "Griha Pravesham Invitation - Pachipulusu Family",
    text: "🌸 *Griha Pravesham Invitation* 🌸\n\nWith the divine blessings of the Almighty, we warmly invite you and your family to our new home's Housewarming Ceremony on Sunday, 20th December 2026.\n\n📍 *Venue:* Sri Sai Nilayam, Villa #42, Royal Palms Enclave, Hyderabad.\n\nKindly view our digital invitation card here:",
  },

  footer: {
    quote: "“गृहे सुखं वसन्तु, शान्तिः समृद्धिः च भवतु”",
    quoteTranslation: "“May happiness dwell in this home, and may peace and prosperity forever flourish.”",
    closingMessage: "Your presence, warm smiles, and gracious blessings will make our new beginning truly complete and memorable.",
    gratitude: "With sincere folded hands & love,",
  },
};
