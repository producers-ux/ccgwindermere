/* CCG Heat Map: what we are tracking, by sector.
   To update: change "asof", a sector's "tracked" count and its "points".
   Points are approximate [lat, lon], rounded so no single property can be identified.
   A sector with tracked: null shows "List in progress". */
window.CCG_HEATMAP = {
  asof: "Dec 2026",
  view: { lat: 33.76, lon: -116.35, k: 1900, w: 1200, h: 1350 },
  sectors: [
    { key: "historic", name: "Historic + cultural", color: "#7A5C67", tracked: 15, word: "tracked",
      points: [[33.824,-116.547],[33.818,-116.547],[33.823,-116.538],[33.831,-116.547],[33.837,-116.547],
               [33.829,-116.546],[33.827,-116.544],[33.821,-116.536],[33.823,-116.534],[33.82,-116.541],
               [33.723,-116.382],[33.779,-116.466],[33.721,-116.217],[33.716,-116.226],[33.716,-116.219]] },
    { key: "hospitality", name: "Boutique hospitality", color: "#D6B642", tracked: 10, word: "tracked",
      points: [[33.855,-116.553],[33.846,-116.547],[33.849,-116.549],[33.819,-116.549],[33.807,-116.538],
               [33.962,-116.505],[33.948,-116.488],[33.783,-116.468],[33.712,-116.293],[33.808,-116.535]] },
    { key: "flex", name: "Flex + industrial", color: "#48607C", tracked: null, word: "List in progress", points: [] },
    { key: "tech", name: "Tech + infrastructure", color: "#3A6C64", tracked: null, word: "List in progress", points: [] }
  ],
  cities: [
    ["Desert Hot Springs",33.961,-116.501],["Palm Springs",33.830,-116.545,"l"],["Cathedral City",33.780,-116.466],
    ["La Quinta",33.665,-116.305],["Indio",33.722,-116.216],["Coachella",33.680,-116.174],
    ["Thermal",33.640,-116.139],["Mecca",33.572,-116.077]
  ],
  home: ["El Paseo · Palm Desert",33.7205,-116.380]
};
