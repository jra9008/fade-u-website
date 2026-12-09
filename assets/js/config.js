/* =========================================================
   FADE U — SITE SETTINGS
   Edit shop info, barbers and links here. Every page reads
   from this file, so a change here updates the whole site.
   ========================================================= */
window.FADEU = {
  shop: {
    name: "Fade U Barbershop",
    tagline: "Pick your barber. Book direct. Walk out sharp.",
    phoneDisplay: "(386) 956-1774",
    phone: "+13869561774",
    address: "633 S Woodland Blvd",
    city: "DeLand, FL 32720",
    hours: [
      ["Mon – Sat", "9am – 6pm"],
      ["Sunday", "10am – 4pm"]
    ],
    // Opening hours used for booking time slots, 24-hour clock.
    // 0 = Sunday … 6 = Saturday. Set a day to null if closed.
    // Keep this matching "hours" above.
    openHours: {
      0: ["10:00", "16:00"],
      1: ["09:00", "18:00"], 2: ["09:00", "18:00"], 3: ["09:00", "18:00"],
      4: ["09:00", "18:00"], 5: ["09:00", "18:00"], 6: ["09:00", "18:00"]
    },
    slotMinutes: 30,     // time between appointment slots
    bookDaysAhead: 30,   // how many days ahead clients can request
    instagram: "fadeu_",
    googleReviewUrl: "https://g.page/r/CQ5ttd-tMU1YEBM/review",
    // Google rating shown on the site. Update when the count changes.
    googleRating: "5.0",
    googleReviewCount: 40,
    googleListingUrl: "https://www.google.com/maps/search/?api=1&query=Fade+U+Barber+shop+633+S+Woodland+Blvd+DeLand+FL",
    // Link to an online booking page for the whole shop (Booksy, Square, etc.).
    // Leave "" to have "Book next available" send a text to the shop instead.
    shopBookingUrl: ""
  },

  /* ---- Barbers ----
     id:         used in the profile link (profile.html?id=bryan)
     alias:      optional business name, shown as "Jesse (JayArUhCutz)"
     bookingUrl: the barber's own booking link. Leave "" and the button
                 texts the shop asking for that barber.
     instagram:  handle without @, or "" to hide
     photo:      file in assets/img, or "" for a placeholder
  */
  barbers: [
    {
      id: "bryan",
      name: "Bryan",
      first: "Bryan",
      title: "Owner · Barber",
      photo: "assets/img/bryan-chair.jpg",
      photoPos: "50% 50%",
      photoFit: "cover",
      photoBg: "#E4E0D5",
      bioHeading: "Meet the Owner",
      // A bio can be one string or a list of paragraphs.
      bio: [
        "Welcome to Fade U Barbershop! My name is Bryan, and I’m the proud owner of Fade U. With over five years of experience in the barbering industry, I have developed a true passion for the craft and take pride in delivering quality haircuts and exceptional customer service.",
        "At Fade U, we believe a great barbershop experience goes beyond just a haircut. Our goal is to provide premium services in a clean, comfortable, and family-friendly environment where every client feels welcomed and valued.",
        "Whether you’re a first-time visitor or a returning client, our priority is to make sure you feel at home and leave looking and feeling your best. We appreciate the opportunity to earn your trust and look forward to welcoming you to Fade U Barbershop!"
      ],
      // Showcase cuts (up to 6). Describe only the cut itself (fade, taper,
      // line-up, design) — not styles like twists or braids. pos = which part of the photo stays in the
      // frame: "left-right% top-bottom%". These also fill the Gallery page.
      cuts: [
        { src: "assets/img/cuts/bryan-1.jpg", alt: "Taper fade with a line-up and beard edge-up", pos: "45% 62%" },
        { src: "assets/img/cuts/bryan-2.jpg", alt: "Kids' short cut with a sharp line-up", pos: "45% 60%" },
        { src: "assets/img/cuts/bryan-3.jpg", alt: "Skin fade with a beard line-up", pos: "45% 62%" },
        { src: "assets/img/cuts/bryan-4.jpg", alt: "Low taper with a line-up", pos: "45% 64%" },
        { src: "assets/img/cuts/bryan-5.jpg", alt: "Low taper with a crisp line-up", pos: "50% 55%" },
        { src: "assets/img/cuts/bryan-6.jpg", alt: "Low taper with a line-up and beard shape-up", pos: "45% 75%" }
      ],
      bookingUrl: "https://booksy.com/en-us/dl/show-business/1054515",
      instagram: ""
    },
    {
      id: "jesse",
      name: "Jesse",
      alias: "JayArUhCutz", // business name, shown in parentheses
      first: "Jesse",
      title: "Barber",
      photo: "assets/img/jesse.jpg",
      photoPos: "50% 50%",
      photoFit: "contain",
      photoBg: "#FFDB4D",
      bioHeading: "✂️ JayArUhCutz | Florida Licensed Professional Barber",
      bio: [
        "With 3 years behind the clippers, my approach is simple: Quality over quantity, every time. 💈",
        "I’m passionate about delivering clean, detailed cuts while making sure every client feels welcomed, comfortable, and taken care of. I take pride in great customer service, building genuine connections, and creating a family-friendly experience where everyone feels at home.",
        "Whether it’s your first visit or you’re a regular, I look forward to having you in my chair! 🤝🔥"
      ],
      cuts: [
        { src: "assets/img/cuts/jesse-1.jpg", alt: "Skin fade with a line-up and beard edge-up", pos: "50% 40%" },
        { src: "assets/img/cuts/jesse-2.jpg", alt: "Low taper with a line-up and beard shape-up", pos: "50% 40%" },
        { src: "assets/img/cuts/jesse-3.jpg", alt: "Burst fade mullet", pos: "50% 35%" },
        { src: "assets/img/cuts/jesse-4.jpg", alt: "Mid skin fade with a line-up", pos: "50% 40%" },
        { src: "assets/img/cuts/jesse-5.jpg", alt: "Taper with a line-up and beard shape-up", pos: "50% 40%" },
        { src: "assets/img/cuts/jesse-6.jpg", alt: "Low taper with a sharp line-up", pos: "50% 40%" }
      ],
      bookingUrl: "https://book.altivoone.com/jayaruhcutz",
      instagram: ""
    },
    {
      id: "neko",
      name: "Neko J",
      first: "Neko",
      title: "Barber",
      photo: "",
      bio: "[1–2 sentence bio: style, years behind the chair, what clients come for.]",
      bookingUrl: "",
      instagram: ""
    },
    {
      id: "scifi",
      name: "Sci Fi",
      first: "Sci Fi",
      title: "Barber",
      photo: "assets/img/scifi.jpg",
      photoPos: "50% 38%",
      photoFit: "cover",
      photoBg: "#111",
      bioHeading: "About Sci-Fi 🧑🏼‍🚀💈",
      bio: [
        "12 years in business with over 400 five-star reviews on three platforms including Google, Yelp & Facebook! I have serviced over 7,000 clients & 25 celebrities!",
        "PA's Top Rated - Multi Award Winning Celebrity Barber Sci-Fi 🧑🏼‍🚀💈 I am from Another Planet & I come in peace ✌🏽 to provide you with confidence past the galaxy's edge! 🌌"
      ],
      cuts: [
        { src: "assets/img/cuts/scifi-1.jpg", alt: "Fresh cut by Sci Fi", pos: "50% 45%" },
        { src: "assets/img/cuts/scifi-2.jpg", alt: "High skin fade with a sharp line-up and beard edge-up", pos: "50% 35%" },
        { src: "assets/img/cuts/scifi-3.jpg", alt: "Kids' cut with a custom freestyle hair design", pos: "50% 50%" },
        { src: "assets/img/cuts/scifi-4.jpg", alt: "Drop fade", pos: "50% 40%" },
        { src: "assets/img/cuts/scifi-5.jpg", alt: "Skin fade with a crisp line-up and shaped beard", pos: "50% 40%" },
        { src: "assets/img/cuts/scifi-6.jpg", alt: "Taper with a line-up and hard part", pos: "60% 50%" }
      ],
      bookingUrl: "https://booksy.com/en-us/dl/show-business/1422781",
      instagram: "sci_fictional"
    }
  ],

  /* ---- Google reviews shown on the site ----
     Copied from Google. barber: the barber's id, or "" for a shop review.
     Reviews tagged with a barber also appear on that barber's profile.
     Use first name + last initial only. Newest first. */
  reviews: [
    {
      name: "Bryant F.", barber: "jesse",
      text: "Jesse absolutely killed it with my haircut! He took his time, paid attention to the little details, and made sure I was happy with the cut. The whole barbershop has a great vibe, and I felt welcomed from the moment I walked in. I left feeling fresh and looking great. Definitely recommend Jesse to anyone looking for a great haircut, good conversation, and even better vibes. I’ll definitely be back!"
    },
    {
      name: "Desmond K.", barber: "jesse",
      text: "New owner with talented barbers. My personal barber, Jesse, is new there as well and I followed him to this new location. If you are new to Deland or looking for a change, give Jesse an opportunity. Book an appointment. You won't regret it!"
    },
    {
      name: "Maria G.", barber: "jesse",
      text: "Love this place! My boys are 5 and 7, and Jesse has been cutting their hair for a while now. He’s amazing with kids, always patient, friendly, and makes them feel comfortable. The barbershop is clean and welcoming, and I love that they have a game for the kids to play while they wait. It’s those little touches that make the experience even better. Highly recommend Jesse, especially if you’re looking for a great barber for your little ones!"
    },
    {
      name: "Matthew G.", barber: "bryan",
      text: "Have been going to Brian for a while and he’s always consistent with his haircuts, they take pride in keeping a clean shop, and everyone there is super patient and friendly with customers."
    },
    {
      name: "Sharonda H.", barber: "bryan",
      text: "My husband went here for the first time and service was wonderful, you are greeted when you walked in the door, friendly, clean environment, and the cut 10/10 … thanks Bryan for the hospitality!!"
    },
    {
      name: "Isaiah G.", barber: "bryan",
      text: "Bryan is the best barber and he will make sure you’re happy with your haircut by end of your visit! I will be visiting again when I need haircut."
    }
  ]
};
