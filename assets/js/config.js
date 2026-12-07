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
    instagram: "fadeu_",
    googleReviewUrl: "https://share.google/MRQwmxYEy8AevYKkl",
    // Link to an online booking page for the whole shop (Booksy, Square, etc.).
    // Leave "" to have "Book next available" send a text to the shop instead.
    shopBookingUrl: ""
  },

  /* ---- Barbers ----
     id:         used in the profile link (barber.html?id=bryan)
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
      photo: "assets/img/bryan.jpg",
      photoPos: "45% 30%",
      photoFit: "cover",
      photoBg: "#E4E0D5",
      bio: "[1–2 sentence bio: style, years behind the chair, what clients come for.]",
      bookingUrl: "",
      instagram: ""
    },
    {
      id: "jesse",
      name: "JayArUhCutz",
      first: "Jesse",
      title: "Barber",
      photo: "assets/img/jesse.jpg",
      photoPos: "50% 50%",
      photoFit: "contain",
      photoBg: "#FFDB4D",
      bio: "[1–2 sentence bio: style, years behind the chair, what clients come for.]",
      bookingUrl: "",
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
      bio: "[1–2 sentence bio: style, years behind the chair, what clients come for.]",
      bookingUrl: "",
      instagram: ""
    }
  ]
};
