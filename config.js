/* =========================================================================
   THE TENNIS AND FITNESS CENTER OF ROCKY HILL — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "The Tennis and Fitness Center of Rocky Hill",
    shortName: "TFR",
    tagline: "Tennis, Fitness & Pickleball in Rocky Hill",
  },

  contact: {
    venueName: "The Tennis and Fitness Center of Rocky Hill",
    address: "1000 Elm St, Rocky Hill, CT 06067",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Tennis+and+Fitness+Center+of+Rocky+Hill+Rocky+Hill+CT",
    phone: "860-563-8051",
    phoneHref: "tel:+18605638051",
    email: "rhtc@snet.net",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rocky-hill-tennis-fitness.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}],
      fallbackEmail: {
        to: "rhtc@snet.net",
        subject: "Book a Court",
        body: "Hi The Tennis and Fitness Center of Rocky Hill,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    pickleball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rocky-hill-tennis-fitness.example/schedule",
      title: "Pickleball Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}],
      fallbackEmail: {
        to: "rhtc@snet.net",
        subject: "Pickleball Play",
        body: "Hi,\n\nI'd like to register for Pickleball Play.\n\nThank you!",
      },
    },

    fitness: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rocky-hill-tennis-fitness.example/schedule",
      title: "Book a Trainer",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}],
      fallbackEmail: {
        to: "rhtc@snet.net",
        subject: "Book a Trainer",
        body: "Hi,\n\nI'd like to register for Book a Trainer.\n\nThank you!",
      },
    },

    karate: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rocky-hill-tennis-fitness.example/schedule",
      title: "Class Schedule",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}],
      fallbackEmail: {
        to: "rhtc@snet.net",
        subject: "Class Schedule",
        body: "Hi,\n\nI'd like to register for Class Schedule.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.rocky-hill-tennis-fitness.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}],
      fallbackEmail: {
        to: "rhtc@snet.net",
        subject: "Come See the Club",
        body: "Hi The Tennis and Fitness Center of Rocky Hill,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
