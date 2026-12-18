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
    googleReviewCount: 46,
    googleListingUrl: "https://www.google.com/maps/search/?api=1&query=Fade+U+Barber+shop+633+S+Woodland+Blvd+DeLand+FL",
    // Link to an online booking page for the whole shop (Booksy, Square, etc.).
    // Leave "" to have "Book next available" send a text to the shop instead.
    shopBookingUrl: "",
    // Web3Forms access key: booking requests sent by email go to the shop's inbox.
    // Safe to be public; it can only send messages to that inbox. Leave "" to turn email off.
    emailFormKey: "dfbb6108-23c8-46a2-90bf-e39e8fedf2a0"
  },

  /* ---- Events ----
     Shown on the Events page (events.html), soonest first. The next one
     coming up also shows on the home page. Once an event's day is over it
     moves to "Past events" by itself, so there's nothing to delete.

     To add an event, copy one { ... } block below, paste it into the list
     (mind the comma between blocks) and change the details:
       id:        short name with dashes, no spaces (used in links)
       title:     event name
       tags:      any of "Giveback", "Giveaway", "Holiday", "Partner", "Sponsor"
       date:      "YYYY-MM-DD"
       start/end: 24-hour time, e.g. "13:00" = 1 PM. Leave end "" if unknown.
       place:     where it is. Leave place and address "" to use the shop.
       address:   street/city for the map link
       blurb:     a sentence or two about it
       flyer:     image in assets/img/events/ ("" for none). Use a new file
                  name when you change a flyer, so phones don't show the old one.
       thumb:     small copy of the flyer for the home page ("" = use flyer)
       photos:    photos from the day, for past events, e.g. ["assets/img/x.jpg"]
       partners:  who's teaming up: [{ label: "Sponsored by", name: "…", url: "" }]
       signupUrl: sign-up / RSVP link ("" for none); signupLabel = button text
       signupNote: shown when there's no link yet (e.g. "Sign-up link coming soon")
       moreUrl:   optional link for more info
  */
  events: [
    {
      id: "kids-free-haircuts-2026",
      title: "Kids Free Haircuts",
      tags: ["Giveback", "Holiday"],
      date: "2026-12-21",
      start: "13:00",
      end: "",
      place: "Chisholm Center",
      address: "DeLand, FL",
      blurb: "Fade U is giving back to our community this holiday season! Free haircuts for the first 20 kids who sign up, plus good vibes, music and kids playing. Limited to 20 haircuts, so sign up early. Let's come together and spread the holiday cheer!",
      flyer: "assets/img/events/kids-free-haircuts-2026.jpg",
      thumb: "assets/img/events/kids-free-haircuts-2026-thumb.jpg",
      flyerAlt: "Kids Free Haircuts flyer: first 20 kids, December 21st, Chisholm Center, DeLand, FL",
      partners: [
        { label: "Sponsored by", name: "Stronger Together Collective (STC)", url: "" },
        { label: "Hosted at", name: "Chisholm Center", url: "" }
      ],
      // Short link fadeubarbershop.com/signup also points here (signup/index.html)
      signupUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeO5QfHq7i-Kbf3Vdzef1XZlepiQxZ74a3QaXSFbKAefXSyKA/viewform",
      signupLabel: "Sign up your child",
      signupNote: "Sign-up link coming soon. You can also scan the QR code on the flyer.",
      moreUrl: ""
    },
    {
      id: "grand-opening",
      title: "Fade U Grand Opening",
      tags: ["Grand Opening"],
      date: "2026-11-15",
      start: "14:00",
      end: "",
      place: "",          // "" = the shop
      address: "",
      blurb: "Fade U Barbershop officially opened its doors! Thank you to everyone who came out to celebrate with us.",
      flyer: "",
      photos: ["assets/img/grand-opening-1.jpg", "assets/img/grand-opening-2.jpg"],
      partners: []
    }
  ],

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
      alias: "NekoJ.BTC",
      first: "Neko",
      title: "Barber/Stylist",
      photo: "assets/img/neko.jpg",
      photoPos: "50% 0%",
      bio: [
        "Born and raised in Orlando, Florida, I am a dedicated Master Barber and Natural Hair Specialist with a passion for creativity, precision, quality, and consistency.",
        "I take pride in my versatility, working with all hair textures and serving clients of all ages. My commitment extends beyond providing exceptional services — it’s about building genuine relationships, creating memorable experiences, and helping every client look and feel their best.",
        "“Making money doing what I love, connecting with people I enjoy, creating a meaningful impact, and becoming the best version of myself.”"
      ],
      cuts: [
        { src: "assets/img/cuts/neko-1.jpg", alt: "Low taper with a sharp, squared-off line-up", pos: "50% 40%" },
        { src: "assets/img/cuts/neko-2.jpg", alt: "Skin fade with a crisp line-up and squared temple", pos: "50% 35%" },
        { src: "assets/img/cuts/neko-3.jpg", alt: "Low taper with a clean line-up", pos: "50% 28%" },
        { src: "assets/img/cuts/neko-4.jpg", alt: "Temple taper with a sharp line-up", pos: "50% 40%" },
        { src: "assets/img/cuts/neko-5.jpg", alt: "Clean neckline, back view", pos: "50% 25%" }
      ],
      bookingUrl: "",
      instagram: ""
    },
    {
      id: "nico",
      name: "Nic",
      first: "Nic",
      title: "Barber",
      photo: "assets/img/nico.jpg",
      photoPos: "50% 8%",
      bioHeading: "💈 Nic | Licensed Professional Barber",
      bio: [
        "Originally from the Bronx, NY, Nic started cutting hair at just 16 years old with a vision of changing lives one haircut at a time. With 16 years of professional experience, he specializes in clean fades, versatile styles, and working with all hair types.",
        "Known for his attention to detail, outgoing personality, and genuine customer service, Nic believes every haircut is an opportunity to build connections and leave someone feeling their best. He's a go-getter who brings passion, confidence, and dedication to every client in his chair. ✂️🔥"
      ],
      cuts: [
        { src: "assets/img/cuts/nico-1.jpg", alt: "Drop fade with a textured top and a full beard", pos: "50% 45%" },
        { src: "assets/img/cuts/nico-2.jpg", alt: "Low taper with a textured top", pos: "50% 40%" }
      ],
      bookingUrl: "",
      instagram: ""
    }
  ],

  /* ---- Google reviews shown on the site ----
     Copied from Google. barber: the barber's id, or "" for a shop review.
     Reviews tagged with a barber also appear on that barber's profile.
     Use first name + last initial only. Newest first. */
  reviews: [
    {
      name: "Rob J.", barber: "jesse",
      text: "Jesse is super friendly, professional and gives a great haircut. Followed him from his previous job to this new location which is clean, friendly and I will continue to get my haircuts from him."
    },
    {
      name: "Jomar B.", barber: "neko",
      text: "10/10 Neko cut ma shi fire finna get hella huzz w this 😂😂😂😂"
    },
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
    },
    {
      name: "Steve P.", barber: "nico",
      text: "Great atmosphere! The barbers are very professional and show world class customer service. Nico cut my hair and he did a fantastic job"
    },
    {
      name: "Tommy F.", barber: "nico",
      text: "I had a great experience ! And I’m not one to just trust anybody with my hairline lol but I got a tape up from Nico who was great and made me feel like I was back home in NY appreciate it I’ll continue to travel 1 hr and a half because it’s worth it !"
    },
    {
      name: "Jonathan D.", barber: "nico",
      text: "Awesome place good price and very efficient great barbers here especially Nico he did an awesome job on my hair"
    }
  ]
};
