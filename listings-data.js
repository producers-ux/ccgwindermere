/* CCG listings. One entry per listing. To add a listing: copy an entry, change the
   fields, then copy 160-acres.html to a new file and set its LISTING_ID to the new id.
   Fields marked TBD show as "To be confirmed" on the page. */
window.CCG_LISTINGS = [
  {
    id: "160-acres",
    page: "160-acres.html",
    status: "Coming January 2027",
    live: false,
    title: "160 Acres",
    subtitle: "Land offering",
    city: "Coachella Valley, CA",
    type: "Land",
    sector: "Tech and Infrastructure",
    price: null,             /* number, e.g. 4800000 */
    acres: 160,
    sqft: null,              /* buildings only */
    zoning: "TBD",
    generalPlan: "TBD",
    apn: "TBD",
    access: "TBD",
    power: "TBD",
    water: "TBD",
    sewer: "TBD",
    highlights: [
      "160 contiguous acres in the Coachella Valley",
      "Site report on zoning, access, power and water",
      "Offering memorandum to qualified buyers"
    ],
    image: null,             /* e.g. "160-acres-aerial.jpg" */
    agents: [
      { name: "Kate Pawlicki Bourne", license: "CA DRE #02452157", phone: "1-844-CCG-TEAM", email: "kate.ccgteam@gmail.com" },
      { name: "Slavyan Panayotov", license: "CA DRE #01728794", phone: "", email: "" }
    ],
    siteReport: [
      { step: "Zoning and general plan", status: "In review", note: "" },
      { step: "Access and frontage", status: "In review", note: "" },
      { step: "Power and utilities", status: "In review", note: "" },
      { step: "Water", status: "In review", note: "" },
      { step: "Entitlement path", status: "In review", note: "" },
      { step: "Comps and exit", status: "In review", note: "" }
    ]
  }
];
