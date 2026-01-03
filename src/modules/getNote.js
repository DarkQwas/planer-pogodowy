export function getNote(code) {
    const note = {
    0: "Bezchmurnie",
    1: "Głównie słonecznie",
    2: "Częściowe zachmurzenie",
    3: "Pochmurno",

    45: "Mgła",
    48: "Mgła osadzająca szadź",

    51: "Lekka mżawka",
    53: "Umiarkowana mżawka",
    55: "Gęsta mżawka",

    61: "Lekki deszcz",
    63: "Umiarkowany deszcz",
    65: "Silny deszcz",

    71: "Lekki śnieg",
    73: "Śnieg",
    75: "Silny śnieg",

    80: "Przelotne opady deszczu",
    81: "Umiarkowane przelotne opady",
    82: "Gwałtowne przelotne opady",

    95: "Burza",
    96: "Burza z lekkim gradem",
    99: "Burza z silnym gradem",
    };
    return note[code] || "idk";
}