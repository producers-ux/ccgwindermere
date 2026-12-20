/* CCG Heat Map settings.
   The live list comes from the public Google Sheet "CCG Heat Map (public, feeds the website)".
   Add, change or hide properties there; this file only holds the map setup and a backup copy
   that shows if the sheet can't be reached. */
window.CCG_HEATMAP = {
  sheetId: "1dzNy9dF3KhbNQwhtBlQW5ywvnwEgDGbaP4Rp8IJRN7c",
  asof: "Dec 2026",
  view: { lat: 33.76, lon: -116.35, k: 1900, w: 1200, h: 1350 },
  sectors: [
    { name: "Historic + cultural",   color: "#7A5C67" },
    { name: "Boutique hospitality",  color: "#D6B642" },
    { name: "Flex + industrial",     color: "#48607C" },
    { name: "Tech + infrastructure", color: "#3A6C64" }
  ],
  /* Area centers. Dots are spread around these points, so no dot marks a specific building. */
  areas: {
    "Palm Springs: North": [33.850,-116.551], "Palm Springs: Uptown": [33.834,-116.547],
    "Palm Springs: Downtown": [33.822,-116.545], "Palm Springs: South": [33.807,-116.536],
    "Desert Hot Springs": [33.958,-116.500], "Cathedral City": [33.781,-116.466],
    "Thousand Palms": [33.820,-116.390], "Rancho Mirage": [33.746,-116.418],
    "Palm Desert": [33.722,-116.376], "Indian Wells": [33.718,-116.335],
    "La Quinta": [33.690,-116.300], "Bermuda Dunes": [33.745,-116.285],
    "Indio": [33.720,-116.218], "Coachella": [33.680,-116.174],
    "Thermal": [33.640,-116.139], "Mecca": [33.572,-116.077]
  },
  cities: [
    ["Desert Hot Springs",33.961,-116.501],["Palm Springs",33.830,-116.545,"l"],["Cathedral City",33.780,-116.466],
    ["La Quinta",33.665,-116.305],["Indio",33.722,-116.216],["Coachella",33.680,-116.174],
    ["Thermal",33.640,-116.139],["Mecca",33.572,-116.077]
  ],
  home: ["El Paseo · Palm Desert",33.7205,-116.380],
  /* Backup rows: [sector, area, status, name, link] */
  rows: [
    ["Historic + cultural","Palm Springs: Downtown","Tracking"],["Historic + cultural","Palm Springs: Downtown","Tracking"],
    ["Historic + cultural","Palm Springs: Downtown","Tracking"],["Historic + cultural","Palm Springs: Downtown","Tracking"],
    ["Historic + cultural","Palm Springs: Downtown","Tracking"],["Historic + cultural","Palm Springs: Downtown","Tracking"],
    ["Historic + cultural","Palm Springs: Downtown","Tracking"],["Historic + cultural","Palm Springs: Uptown","Tracking"],
    ["Historic + cultural","Palm Springs: Uptown","Tracking"],["Historic + cultural","Palm Springs: Uptown","Tracking"],
    ["Historic + cultural","Palm Desert","Tracking"],["Historic + cultural","Cathedral City","Tracking"],
    ["Historic + cultural","Indio","Tracking"],["Historic + cultural","Indio","Tracking"],["Historic + cultural","Indio","Tracking"],
    ["Boutique hospitality","Palm Springs: North","Tracking"],["Boutique hospitality","Palm Springs: North","Tracking"],
    ["Boutique hospitality","Palm Springs: North","Tracking"],["Boutique hospitality","Palm Springs: Downtown","Tracking"],
    ["Boutique hospitality","Palm Springs: South","Tracking"],["Boutique hospitality","Palm Springs: South","Tracking"],
    ["Boutique hospitality","Desert Hot Springs","Tracking"],["Boutique hospitality","Desert Hot Springs","Tracking"],
    ["Boutique hospitality","Cathedral City","Tracking"],["Boutique hospitality","La Quinta","Tracking"]
  ]
};
