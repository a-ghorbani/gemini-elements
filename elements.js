// Element names and coordinates from pgf-PeriodicTable, IUPAC layout.
const elements=[
 {
  "n": 1,
  "name": "Hydrogen",
  "s": "H",
  "x": -8.5,
  "z": -4.25
 },
 {
  "n": 2,
  "name": "Helium",
  "s": "He",
  "x": 8.5,
  "z": -4.25
 },
 {
  "n": 3,
  "name": "Lithium",
  "s": "Li",
  "x": -8.5,
  "z": -3.25
 },
 {
  "n": 4,
  "name": "Beryllium",
  "s": "Be",
  "x": -7.5,
  "z": -3.25
 },
 {
  "n": 5,
  "name": "Boron",
  "s": "B",
  "x": 3.5,
  "z": -3.25
 },
 {
  "n": 6,
  "name": "Carbon",
  "s": "C",
  "x": 4.5,
  "z": -3.25
 },
 {
  "n": 7,
  "name": "Nitrogen",
  "s": "N",
  "x": 5.5,
  "z": -3.25
 },
 {
  "n": 8,
  "name": "Oxygen",
  "s": "O",
  "x": 6.5,
  "z": -3.25
 },
 {
  "n": 9,
  "name": "Fluorine",
  "s": "F",
  "x": 7.5,
  "z": -3.25
 },
 {
  "n": 10,
  "name": "Neon",
  "s": "Ne",
  "x": 8.5,
  "z": -3.25
 },
 {
  "n": 11,
  "name": "Sodium",
  "s": "Na",
  "x": -8.5,
  "z": -2.25
 },
 {
  "n": 12,
  "name": "Magnesium",
  "s": "Mg",
  "x": -7.5,
  "z": -2.25
 },
 {
  "n": 13,
  "name": "Aluminium",
  "s": "Al",
  "x": 3.5,
  "z": -2.25
 },
 {
  "n": 14,
  "name": "Silicon",
  "s": "Si",
  "x": 4.5,
  "z": -2.25
 },
 {
  "n": 15,
  "name": "Phosphorus",
  "s": "P",
  "x": 5.5,
  "z": -2.25
 },
 {
  "n": 16,
  "name": "Sulfur",
  "s": "S",
  "x": 6.5,
  "z": -2.25
 },
 {
  "n": 17,
  "name": "Chlorine",
  "s": "Cl",
  "x": 7.5,
  "z": -2.25
 },
 {
  "n": 18,
  "name": "Argon",
  "s": "Ar",
  "x": 8.5,
  "z": -2.25
 },
 {
  "n": 19,
  "name": "Potassium",
  "s": "K",
  "x": -8.5,
  "z": -1.25
 },
 {
  "n": 20,
  "name": "Calcium",
  "s": "Ca",
  "x": -7.5,
  "z": -1.25
 },
 {
  "n": 21,
  "name": "Scandium",
  "s": "Sc",
  "x": -6.5,
  "z": -1.25
 },
 {
  "n": 22,
  "name": "Titanium",
  "s": "Ti",
  "x": -5.5,
  "z": -1.25
 },
 {
  "n": 23,
  "name": "Vanadium",
  "s": "V",
  "x": -4.5,
  "z": -1.25
 },
 {
  "n": 24,
  "name": "Chromium",
  "s": "Cr",
  "x": -3.5,
  "z": -1.25
 },
 {
  "n": 25,
  "name": "Manganese",
  "s": "Mn",
  "x": -2.5,
  "z": -1.25
 },
 {
  "n": 26,
  "name": "Iron",
  "s": "Fe",
  "x": -1.5,
  "z": -1.25
 },
 {
  "n": 27,
  "name": "Cobalt",
  "s": "Co",
  "x": -0.5,
  "z": -1.25
 },
 {
  "n": 28,
  "name": "Nickel",
  "s": "Ni",
  "x": 0.5,
  "z": -1.25
 },
 {
  "n": 29,
  "name": "Copper",
  "s": "Cu",
  "x": 1.5,
  "z": -1.25
 },
 {
  "n": 30,
  "name": "Zinc",
  "s": "Zn",
  "x": 2.5,
  "z": -1.25
 },
 {
  "n": 31,
  "name": "Gallium",
  "s": "Ga",
  "x": 3.5,
  "z": -1.25
 },
 {
  "n": 32,
  "name": "Germanium",
  "s": "Ge",
  "x": 4.5,
  "z": -1.25
 },
 {
  "n": 33,
  "name": "Arsenic",
  "s": "As",
  "x": 5.5,
  "z": -1.25
 },
 {
  "n": 34,
  "name": "Selenium",
  "s": "Se",
  "x": 6.5,
  "z": -1.25
 },
 {
  "n": 35,
  "name": "Bromine",
  "s": "Br",
  "x": 7.5,
  "z": -1.25
 },
 {
  "n": 36,
  "name": "Krypton",
  "s": "Kr",
  "x": 8.5,
  "z": -1.25
 },
 {
  "n": 37,
  "name": "Rubidium",
  "s": "Rb",
  "x": -8.5,
  "z": -0.25
 },
 {
  "n": 38,
  "name": "Strontium",
  "s": "Sr",
  "x": -7.5,
  "z": -0.25
 },
 {
  "n": 39,
  "name": "Yttrium",
  "s": "Y",
  "x": -6.5,
  "z": -0.25
 },
 {
  "n": 40,
  "name": "Zirconium",
  "s": "Zr",
  "x": -5.5,
  "z": -0.25
 },
 {
  "n": 41,
  "name": "Niobium",
  "s": "Nb",
  "x": -4.5,
  "z": -0.25
 },
 {
  "n": 42,
  "name": "Molybdenum",
  "s": "Mo",
  "x": -3.5,
  "z": -0.25
 },
 {
  "n": 43,
  "name": "Technetium",
  "s": "Tc",
  "x": -2.5,
  "z": -0.25
 },
 {
  "n": 44,
  "name": "Ruthenium",
  "s": "Ru",
  "x": -1.5,
  "z": -0.25
 },
 {
  "n": 45,
  "name": "Rhodium",
  "s": "Rh",
  "x": -0.5,
  "z": -0.25
 },
 {
  "n": 46,
  "name": "Palladium",
  "s": "Pd",
  "x": 0.5,
  "z": -0.25
 },
 {
  "n": 47,
  "name": "Silver",
  "s": "Ag",
  "x": 1.5,
  "z": -0.25
 },
 {
  "n": 48,
  "name": "Cadmium",
  "s": "Cd",
  "x": 2.5,
  "z": -0.25
 },
 {
  "n": 49,
  "name": "Indium",
  "s": "In",
  "x": 3.5,
  "z": -0.25
 },
 {
  "n": 50,
  "name": "Tin",
  "s": "Sn",
  "x": 4.5,
  "z": -0.25
 },
 {
  "n": 51,
  "name": "Antimony",
  "s": "Sb",
  "x": 5.5,
  "z": -0.25
 },
 {
  "n": 52,
  "name": "Tellurium",
  "s": "Te",
  "x": 6.5,
  "z": -0.25
 },
 {
  "n": 53,
  "name": "Iodine",
  "s": "I",
  "x": 7.5,
  "z": -0.25
 },
 {
  "n": 54,
  "name": "Xenon",
  "s": "Xe",
  "x": 8.5,
  "z": -0.25
 },
 {
  "n": 55,
  "name": "Caesium",
  "s": "Cs",
  "x": -8.5,
  "z": 0.75
 },
 {
  "n": 56,
  "name": "Barium",
  "s": "Ba",
  "x": -7.5,
  "z": 0.75
 },
 {
  "n": 57,
  "name": "Lanthanum",
  "s": "La",
  "x": -6.5,
  "z": 3.25
 },
 {
  "n": 58,
  "name": "Cerium",
  "s": "Ce",
  "x": -5.5,
  "z": 3.25
 },
 {
  "n": 59,
  "name": "Praseodymium",
  "s": "Pr",
  "x": -4.5,
  "z": 3.25
 },
 {
  "n": 60,
  "name": "Neodymium",
  "s": "Nd",
  "x": -3.5,
  "z": 3.25
 },
 {
  "n": 61,
  "name": "Promethium",
  "s": "Pm",
  "x": -2.5,
  "z": 3.25
 },
 {
  "n": 62,
  "name": "Samarium",
  "s": "Sm",
  "x": -1.5,
  "z": 3.25
 },
 {
  "n": 63,
  "name": "Europium",
  "s": "Eu",
  "x": -0.5,
  "z": 3.25
 },
 {
  "n": 64,
  "name": "Gadolinium",
  "s": "Gd",
  "x": 0.5,
  "z": 3.25
 },
 {
  "n": 65,
  "name": "Terbium",
  "s": "Tb",
  "x": 1.5,
  "z": 3.25
 },
 {
  "n": 66,
  "name": "Dysprosium",
  "s": "Dy",
  "x": 2.5,
  "z": 3.25
 },
 {
  "n": 67,
  "name": "Holmium",
  "s": "Ho",
  "x": 3.5,
  "z": 3.25
 },
 {
  "n": 68,
  "name": "Erbium",
  "s": "Er",
  "x": 4.5,
  "z": 3.25
 },
 {
  "n": 69,
  "name": "Thulium",
  "s": "Tm",
  "x": 5.5,
  "z": 3.25
 },
 {
  "n": 70,
  "name": "Ytterbium",
  "s": "Yb",
  "x": 6.5,
  "z": 3.25
 },
 {
  "n": 71,
  "name": "Lutetium",
  "s": "Lu",
  "x": 7.5,
  "z": 3.25
 },
 {
  "n": 72,
  "name": "Hafnium",
  "s": "Hf",
  "x": -5.5,
  "z": 0.75
 },
 {
  "n": 73,
  "name": "Tantalum",
  "s": "Ta",
  "x": -4.5,
  "z": 0.75
 },
 {
  "n": 74,
  "name": "Tungsten",
  "s": "W",
  "x": -3.5,
  "z": 0.75
 },
 {
  "n": 75,
  "name": "Rhenium",
  "s": "Re",
  "x": -2.5,
  "z": 0.75
 },
 {
  "n": 76,
  "name": "Osmium",
  "s": "Os",
  "x": -1.5,
  "z": 0.75
 },
 {
  "n": 77,
  "name": "Iridium",
  "s": "Ir",
  "x": -0.5,
  "z": 0.75
 },
 {
  "n": 78,
  "name": "Platinum",
  "s": "Pt",
  "x": 0.5,
  "z": 0.75
 },
 {
  "n": 79,
  "name": "Gold",
  "s": "Au",
  "x": 1.5,
  "z": 0.75
 },
 {
  "n": 80,
  "name": "Mercury",
  "s": "Hg",
  "x": 2.5,
  "z": 0.75
 },
 {
  "n": 81,
  "name": "Thallium",
  "s": "Tl",
  "x": 3.5,
  "z": 0.75
 },
 {
  "n": 82,
  "name": "Lead",
  "s": "Pb",
  "x": 4.5,
  "z": 0.75
 },
 {
  "n": 83,
  "name": "Bismuth",
  "s": "Bi",
  "x": 5.5,
  "z": 0.75
 },
 {
  "n": 84,
  "name": "Polonium",
  "s": "Po",
  "x": 6.5,
  "z": 0.75
 },
 {
  "n": 85,
  "name": "Astatine",
  "s": "At",
  "x": 7.5,
  "z": 0.75
 },
 {
  "n": 86,
  "name": "Radon",
  "s": "Rn",
  "x": 8.5,
  "z": 0.75
 },
 {
  "n": 87,
  "name": "Francium",
  "s": "Fr",
  "x": -8.5,
  "z": 1.75
 },
 {
  "n": 88,
  "name": "Radium",
  "s": "Ra",
  "x": -7.5,
  "z": 1.75
 },
 {
  "n": 89,
  "name": "Actinium",
  "s": "Ac",
  "x": -6.5,
  "z": 4.25
 },
 {
  "n": 90,
  "name": "Thorium",
  "s": "Th",
  "x": -5.5,
  "z": 4.25
 },
 {
  "n": 91,
  "name": "Protactinium",
  "s": "Pa",
  "x": -4.5,
  "z": 4.25
 },
 {
  "n": 92,
  "name": "Uranium",
  "s": "U",
  "x": -3.5,
  "z": 4.25
 },
 {
  "n": 93,
  "name": "Neptunium",
  "s": "Np",
  "x": -2.5,
  "z": 4.25
 },
 {
  "n": 94,
  "name": "Plutonium",
  "s": "Pu",
  "x": -1.5,
  "z": 4.25
 },
 {
  "n": 95,
  "name": "Americium",
  "s": "Am",
  "x": -0.5,
  "z": 4.25
 },
 {
  "n": 96,
  "name": "Curium",
  "s": "Cm",
  "x": 0.5,
  "z": 4.25
 },
 {
  "n": 97,
  "name": "Berkelium",
  "s": "Bk",
  "x": 1.5,
  "z": 4.25
 },
 {
  "n": 98,
  "name": "Californium",
  "s": "Cf",
  "x": 2.5,
  "z": 4.25
 },
 {
  "n": 99,
  "name": "Einsteinium",
  "s": "Es",
  "x": 3.5,
  "z": 4.25
 },
 {
  "n": 100,
  "name": "Fermium",
  "s": "Fm",
  "x": 4.5,
  "z": 4.25
 },
 {
  "n": 101,
  "name": "Mendelevium",
  "s": "Md",
  "x": 5.5,
  "z": 4.25
 },
 {
  "n": 102,
  "name": "Nobelium",
  "s": "No",
  "x": 6.5,
  "z": 4.25
 },
 {
  "n": 103,
  "name": "Lawrencium",
  "s": "Lr",
  "x": 7.5,
  "z": 4.25
 },
 {
  "n": 104,
  "name": "Rutherfordium",
  "s": "Rf",
  "x": -5.5,
  "z": 1.75
 },
 {
  "n": 105,
  "name": "Dubnium",
  "s": "Db",
  "x": -4.5,
  "z": 1.75
 },
 {
  "n": 106,
  "name": "Seaborgium",
  "s": "Sg",
  "x": -3.5,
  "z": 1.75
 },
 {
  "n": 107,
  "name": "Bohrium",
  "s": "Bh",
  "x": -2.5,
  "z": 1.75
 },
 {
  "n": 108,
  "name": "Hassium",
  "s": "Hs",
  "x": -1.5,
  "z": 1.75
 },
 {
  "n": 109,
  "name": "Meitnerium",
  "s": "Mt",
  "x": -0.5,
  "z": 1.75
 },
 {
  "n": 110,
  "name": "Darmstadtium",
  "s": "Ds",
  "x": 0.5,
  "z": 1.75
 },
 {
  "n": 111,
  "name": "Roentgenium",
  "s": "Rg",
  "x": 1.5,
  "z": 1.75
 },
 {
  "n": 112,
  "name": "Copernicium",
  "s": "Cn",
  "x": 2.5,
  "z": 1.75
 },
 {
  "n": 113,
  "name": "Nihonium",
  "s": "Nh",
  "x": 3.5,
  "z": 1.75
 },
 {
  "n": 114,
  "name": "Flerovium",
  "s": "Fl",
  "x": 4.5,
  "z": 1.75
 },
 {
  "n": 115,
  "name": "Moscovium",
  "s": "Mc",
  "x": 5.5,
  "z": 1.75
 },
 {
  "n": 116,
  "name": "Livermorium",
  "s": "Lv",
  "x": 6.5,
  "z": 1.75
 },
 {
  "n": 117,
  "name": "Tennessine",
  "s": "Ts",
  "x": 7.5,
  "z": 1.75
 },
 {
  "n": 118,
  "name": "Oganesson",
  "s": "Og",
  "x": 8.5,
  "z": 1.75
 }
];
