// Element names and coordinates from pgf-PeriodicTable, IUPAC layout.
const elements=[
 {
  "n": 1,
  "name": "Hydrogen",
  "s": "H",
  "x": -8.5,
  "z": -4.25,
  "mass": "1.0080",
  "category": "Nonmetal",
  "state": "Gas",
  "fact": "Stars fuse hydrogen into helium.",
  "shells": [
   1
  ],
  "isotope": 1
 },
 {
  "n": 2,
  "name": "Helium",
  "s": "He",
  "x": 8.5,
  "z": -4.25,
  "mass": "4.0026",
  "category": "Noble gas",
  "state": "Gas",
  "fact": "Astronomers detected helium in sunlight before finding it on Earth.",
  "shells": [
   2
  ],
  "isotope": 4
 },
 {
  "n": 3,
  "name": "Lithium",
  "s": "Li",
  "x": -8.5,
  "z": -3.25,
  "mass": "6.94",
  "category": "Alkali metal",
  "state": "Solid",
  "fact": "Lithium is the lightest metal.",
  "shells": [
   2,
   1
  ],
  "isotope": 7
 },
 {
  "n": 4,
  "name": "Beryllium",
  "s": "Be",
  "x": -7.5,
  "z": -3.25,
  "mass": "9.0122",
  "category": "Alkaline earth metal",
  "state": "Solid",
  "fact": "Thin beryllium windows let X-rays pass through.",
  "shells": [
   2,
   2
  ],
  "isotope": 9
 },
 {
  "n": 5,
  "name": "Boron",
  "s": "B",
  "x": 3.5,
  "z": -3.25,
  "mass": "10.81",
  "category": "Metalloid",
  "state": "Solid",
  "fact": "Boron helps heat-resistant glass withstand sudden temperature changes.",
  "shells": [
   2,
   3
  ],
  "isotope": 11
 },
 {
  "n": 6,
  "name": "Carbon",
  "s": "C",
  "x": 4.5,
  "z": -3.25,
  "mass": "12.011",
  "category": "Nonmetal",
  "state": "Solid",
  "fact": "Diamond and graphite are both pure carbon arranged differently.",
  "shells": [
   2,
   4
  ],
  "isotope": 12
 },
 {
  "n": 7,
  "name": "Nitrogen",
  "s": "N",
  "x": 5.5,
  "z": -3.25,
  "mass": "14.007",
  "category": "Nonmetal",
  "state": "Gas",
  "fact": "Nitrogen makes up about 78% of dry air.",
  "shells": [
   2,
   5
  ],
  "isotope": 14
 },
 {
  "n": 8,
  "name": "Oxygen",
  "s": "O",
  "x": 6.5,
  "z": -3.25,
  "mass": "15.999",
  "category": "Nonmetal",
  "state": "Gas",
  "fact": "Oxygen gives many auroras their green glow.",
  "shells": [
   2,
   6
  ],
  "isotope": 16
 },
 {
  "n": 9,
  "name": "Fluorine",
  "s": "F",
  "x": 7.5,
  "z": -3.25,
  "mass": "18.998",
  "category": "Halogen",
  "state": "Gas",
  "fact": "Fluorine attracts bonding electrons more strongly than any other element.",
  "shells": [
   2,
   7
  ],
  "isotope": 19
 },
 {
  "n": 10,
  "name": "Neon",
  "s": "Ne",
  "x": 8.5,
  "z": -3.25,
  "mass": "20.180",
  "category": "Noble gas",
  "state": "Gas",
  "fact": "Pure neon glows red-orange in a discharge tube.",
  "shells": [
   2,
   8
  ],
  "isotope": 20
 },
 {
  "n": 11,
  "name": "Sodium",
  "s": "Na",
  "x": -8.5,
  "z": -2.25,
  "mass": "22.990",
  "category": "Alkali metal",
  "state": "Solid",
  "fact": "Sodium gives street lamps their distinctive yellow glow.",
  "shells": [
   2,
   8,
   1
  ],
  "isotope": 23
 },
 {
  "n": 12,
  "name": "Magnesium",
  "s": "Mg",
  "x": -7.5,
  "z": -2.25,
  "mass": "24.305",
  "category": "Alkaline earth metal",
  "state": "Solid",
  "fact": "Magnesium burns with a brilliant white light.",
  "shells": [
   2,
   8,
   2
  ],
  "isotope": 24
 },
 {
  "n": 13,
  "name": "Aluminium",
  "s": "Al",
  "x": 3.5,
  "z": -2.25,
  "mass": "26.982",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "A thin oxide layer protects aluminium from further corrosion.",
  "shells": [
   2,
   8,
   3
  ],
  "isotope": 27
 },
 {
  "n": 14,
  "name": "Silicon",
  "s": "Si",
  "x": 4.5,
  "z": -2.25,
  "mass": "28.085",
  "category": "Metalloid",
  "state": "Solid",
  "fact": "Silicon is the main semiconductor in most solar cells.",
  "shells": [
   2,
   8,
   4
  ],
  "isotope": 28
 },
 {
  "n": 15,
  "name": "Phosphorus",
  "s": "P",
  "x": 5.5,
  "z": -2.25,
  "mass": "30.974",
  "category": "Nonmetal",
  "state": "Solid",
  "fact": "Phosphorus links the sugar molecules along each strand of DNA.",
  "shells": [
   2,
   8,
   5
  ],
  "isotope": 31
 },
 {
  "n": 16,
  "name": "Sulfur",
  "s": "S",
  "x": 6.5,
  "z": -2.25,
  "mass": "32.06",
  "category": "Nonmetal",
  "state": "Solid",
  "fact": "Common yellow sulfur crystals contain rings of eight atoms.",
  "shells": [
   2,
   8,
   6
  ],
  "isotope": 32
 },
 {
  "n": 17,
  "name": "Chlorine",
  "s": "Cl",
  "x": 7.5,
  "z": -2.25,
  "mass": "35.45",
  "category": "Halogen",
  "state": "Gas",
  "fact": "Chlorine gives table salt its chloride ions.",
  "shells": [
   2,
   8,
   7
  ],
  "isotope": 35
 },
 {
  "n": 18,
  "name": "Argon",
  "s": "Ar",
  "x": 8.5,
  "z": -2.25,
  "mass": "39.95",
  "category": "Noble gas",
  "state": "Gas",
  "fact": "Argon shields hot metal from air during welding.",
  "shells": [
   2,
   8,
   8
  ],
  "isotope": 40
 },
 {
  "n": 19,
  "name": "Potassium",
  "s": "K",
  "x": -8.5,
  "z": -1.25,
  "mass": "39.098",
  "category": "Alkali metal",
  "state": "Solid",
  "fact": "The symbol K comes from the Latin name kalium.",
  "shells": [
   2,
   8,
   8,
   1
  ],
  "isotope": 39
 },
 {
  "n": 20,
  "name": "Calcium",
  "s": "Ca",
  "x": -7.5,
  "z": -1.25,
  "mass": "40.078",
  "category": "Alkaline earth metal",
  "state": "Solid",
  "fact": "Calcium phosphate gives teeth much of their hardness.",
  "shells": [
   2,
   8,
   8,
   2
  ],
  "isotope": 40
 },
 {
  "n": 21,
  "name": "Scandium",
  "s": "Sc",
  "x": -6.5,
  "z": -1.25,
  "mass": "44.956",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Scandium can strengthen lightweight aluminium bicycle frames.",
  "shells": [
   2,
   8,
   9,
   2
  ],
  "isotope": 45
 },
 {
  "n": 22,
  "name": "Titanium",
  "s": "Ti",
  "x": -5.5,
  "z": -1.25,
  "mass": "47.867",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Titanium dioxide makes white paint opaque.",
  "shells": [
   2,
   8,
   10,
   2
  ],
  "isotope": 48
 },
 {
  "n": 23,
  "name": "Vanadium",
  "s": "V",
  "x": -4.5,
  "z": -1.25,
  "mass": "50.942",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Vanadium compounds can change colour as their oxidation state changes.",
  "shells": [
   2,
   8,
   11,
   2
  ],
  "isotope": 51
 },
 {
  "n": 24,
  "name": "Chromium",
  "s": "Cr",
  "x": -3.5,
  "z": -1.25,
  "mass": "51.996",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Chromium gives rubies their red colour.",
  "shells": [
   2,
   8,
   13,
   1
  ],
  "isotope": 52
 },
 {
  "n": 25,
  "name": "Manganese",
  "s": "Mn",
  "x": -2.5,
  "z": -1.25,
  "mass": "54.938",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Manganese helps plants split water during photosynthesis.",
  "shells": [
   2,
   8,
   13,
   2
  ],
  "isotope": 55
 },
 {
  "n": 26,
  "name": "Iron",
  "s": "Fe",
  "x": -1.5,
  "z": -1.25,
  "mass": "55.845",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Iron in haemoglobin binds oxygen in red blood cells.",
  "shells": [
   2,
   8,
   14,
   2
  ],
  "isotope": 56
 },
 {
  "n": 27,
  "name": "Cobalt",
  "s": "Co",
  "x": -0.5,
  "z": -1.25,
  "mass": "58.933",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Cobalt sits at the centre of vitamin B12.",
  "shells": [
   2,
   8,
   15,
   2
  ],
  "isotope": 59
 },
 {
  "n": 28,
  "name": "Nickel",
  "s": "Ni",
  "x": 0.5,
  "z": -1.25,
  "mass": "58.693",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Much of Earth’s core is an alloy of iron and nickel.",
  "shells": [
   2,
   8,
   16,
   2
  ],
  "isotope": 58
 },
 {
  "n": 29,
  "name": "Copper",
  "s": "Cu",
  "x": 1.5,
  "z": -1.25,
  "mass": "63.546",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Copper gives the Statue of Liberty its green patina as it weathers.",
  "shells": [
   2,
   8,
   18,
   1
  ],
  "isotope": 63
 },
 {
  "n": 30,
  "name": "Zinc",
  "s": "Zn",
  "x": 2.5,
  "z": -1.25,
  "mass": "65.38",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Zinc coatings protect steel even when scratched.",
  "shells": [
   2,
   8,
   18,
   2
  ],
  "isotope": 64
 },
 {
  "n": 31,
  "name": "Gallium",
  "s": "Ga",
  "x": 3.5,
  "z": -1.25,
  "mass": "69.723",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "Gallium melts just below 30 °C.",
  "shells": [
   2,
   8,
   18,
   3
  ],
  "isotope": 69
 },
 {
  "n": 32,
  "name": "Germanium",
  "s": "Ge",
  "x": 4.5,
  "z": -1.25,
  "mass": "72.630",
  "category": "Metalloid",
  "state": "Solid",
  "fact": "Germanium was used in the first working transistor.",
  "shells": [
   2,
   8,
   18,
   4
  ],
  "isotope": 74
 },
 {
  "n": 33,
  "name": "Arsenic",
  "s": "As",
  "x": 5.5,
  "z": -1.25,
  "mass": "74.922",
  "category": "Metalloid",
  "state": "Solid",
  "fact": "Gallium arsenide can turn electricity into infrared light.",
  "shells": [
   2,
   8,
   18,
   5
  ],
  "isotope": 75
 },
 {
  "n": 34,
  "name": "Selenium",
  "s": "Se",
  "x": 6.5,
  "z": -1.25,
  "mass": "78.971",
  "category": "Nonmetal",
  "state": "Solid",
  "fact": "Selenium conducts electricity better in bright light.",
  "shells": [
   2,
   8,
   18,
   6
  ],
  "isotope": 80
 },
 {
  "n": 35,
  "name": "Bromine",
  "s": "Br",
  "x": 7.5,
  "z": -1.25,
  "mass": "79.904",
  "category": "Halogen",
  "state": "Liquid",
  "fact": "Bromine is the only nonmetal that is liquid at 20 °C.",
  "shells": [
   2,
   8,
   18,
   7
  ],
  "isotope": 79
 },
 {
  "n": 36,
  "name": "Krypton",
  "s": "Kr",
  "x": 8.5,
  "z": -1.25,
  "mass": "83.798",
  "category": "Noble gas",
  "state": "Gas",
  "fact": "Krypton-86 once defined the length of a metre.",
  "shells": [
   2,
   8,
   18,
   8
  ],
  "isotope": 84
 },
 {
  "n": 37,
  "name": "Rubidium",
  "s": "Rb",
  "x": -8.5,
  "z": -0.25,
  "mass": "85.468",
  "category": "Alkali metal",
  "state": "Solid",
  "fact": "Rubidium vapour helps keep time in some atomic clocks.",
  "shells": [
   2,
   8,
   18,
   8,
   1
  ],
  "isotope": 85
 },
 {
  "n": 38,
  "name": "Strontium",
  "s": "Sr",
  "x": -7.5,
  "z": -0.25,
  "mass": "87.62",
  "category": "Alkaline earth metal",
  "state": "Solid",
  "fact": "Strontium salts give fireworks a vivid red colour.",
  "shells": [
   2,
   8,
   18,
   8,
   2
  ],
  "isotope": 88
 },
 {
  "n": 39,
  "name": "Yttrium",
  "s": "Y",
  "x": -6.5,
  "z": -0.25,
  "mass": "88.906",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Yttrium helps stabilise the ceramic used in some dental crowns.",
  "shells": [
   2,
   8,
   18,
   9,
   2
  ],
  "isotope": 89
 },
 {
  "n": 40,
  "name": "Zirconium",
  "s": "Zr",
  "x": -5.5,
  "z": -0.25,
  "mass": "91.222",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Cubic zirconia is a crystalline form of zirconium dioxide.",
  "shells": [
   2,
   8,
   18,
   10,
   2
  ],
  "isotope": 90
 },
 {
  "n": 41,
  "name": "Niobium",
  "s": "Nb",
  "x": -4.5,
  "z": -0.25,
  "mass": "92.906",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Niobium alloys make superconducting magnets for MRI scanners.",
  "shells": [
   2,
   8,
   18,
   12,
   1
  ],
  "isotope": 93
 },
 {
  "n": 42,
  "name": "Molybdenum",
  "s": "Mo",
  "x": -3.5,
  "z": -0.25,
  "mass": "95.95",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Some bacteria use molybdenum to convert nitrogen gas into ammonia.",
  "shells": [
   2,
   8,
   18,
   13,
   1
  ],
  "isotope": 98
 },
 {
  "n": 43,
  "name": "Technetium",
  "s": "Tc",
  "x": -2.5,
  "z": -0.25,
  "isotope": 97,
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Technetium was the first element discovered through artificial production.",
  "shells": [
   2,
   8,
   18,
   13,
   2
  ],
  "decay": "EC",
  "halfLife": "4.21 million years"
 },
 {
  "n": 44,
  "name": "Ruthenium",
  "s": "Ru",
  "x": -1.5,
  "z": -0.25,
  "mass": "101.07",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Ruthenium compounds can capture light in dye-sensitised solar cells.",
  "shells": [
   2,
   8,
   18,
   15,
   1
  ],
  "isotope": 102
 },
 {
  "n": 45,
  "name": "Rhodium",
  "s": "Rh",
  "x": -0.5,
  "z": -0.25,
  "mass": "102.91",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Rhodium helps catalytic converters remove nitrogen oxides.",
  "shells": [
   2,
   8,
   18,
   16,
   1
  ],
  "isotope": 103
 },
 {
  "n": 46,
  "name": "Palladium",
  "s": "Pd",
  "x": 0.5,
  "z": -0.25,
  "mass": "106.42",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Palladium can absorb hundreds of times its volume in hydrogen.",
  "shells": [
   2,
   8,
   18,
   18
  ],
  "isotope": 106
 },
 {
  "n": 47,
  "name": "Silver",
  "s": "Ag",
  "x": 1.5,
  "z": -0.25,
  "mass": "107.87",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Silver conducts electricity better than any other pure metal.",
  "shells": [
   2,
   8,
   18,
   18,
   1
  ],
  "isotope": 107
 },
 {
  "n": 48,
  "name": "Cadmium",
  "s": "Cd",
  "x": 2.5,
  "z": -0.25,
  "mass": "112.41",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Cadmium sulfide is a bright yellow pigment.",
  "shells": [
   2,
   8,
   18,
   18,
   2
  ],
  "isotope": 114
 },
 {
  "n": 49,
  "name": "Indium",
  "s": "In",
  "x": 3.5,
  "z": -0.25,
  "mass": "114.82",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "Indium tin oxide lets touchscreens conduct electricity while staying transparent.",
  "shells": [
   2,
   8,
   18,
   18,
   3
  ],
  "isotope": 113
 },
 {
  "n": 50,
  "name": "Tin",
  "s": "Sn",
  "x": 4.5,
  "z": -0.25,
  "mass": "118.71",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "Tin can change into a brittle grey form in the cold.",
  "shells": [
   2,
   8,
   18,
   18,
   4
  ],
  "isotope": 120
 },
 {
  "n": 51,
  "name": "Antimony",
  "s": "Sb",
  "x": 5.5,
  "z": -0.25,
  "mass": "121.76",
  "category": "Metalloid",
  "state": "Solid",
  "fact": "The symbol Sb comes from stibium, an ancient name for antimony sulfide.",
  "shells": [
   2,
   8,
   18,
   18,
   5
  ],
  "isotope": 121
 },
 {
  "n": 52,
  "name": "Tellurium",
  "s": "Te",
  "x": 6.5,
  "z": -0.25,
  "mass": "127.60",
  "category": "Metalloid",
  "state": "Solid",
  "fact": "Tellurium compounds can turn waste heat into electricity.",
  "shells": [
   2,
   8,
   18,
   18,
   6
  ],
  "isotope": 126
 },
 {
  "n": 53,
  "name": "Iodine",
  "s": "I",
  "x": 7.5,
  "z": -0.25,
  "mass": "126.90",
  "category": "Halogen",
  "state": "Solid",
  "fact": "Iodine crystals give off a violet vapour.",
  "shells": [
   2,
   8,
   18,
   18,
   7
  ],
  "isotope": 127
 },
 {
  "n": 54,
  "name": "Xenon",
  "s": "Xe",
  "x": 8.5,
  "z": -0.25,
  "mass": "131.29",
  "category": "Noble gas",
  "state": "Gas",
  "fact": "Xenon powers ion thrusters on spacecraft.",
  "shells": [
   2,
   8,
   18,
   18,
   8
  ],
  "isotope": 132
 },
 {
  "n": 55,
  "name": "Caesium",
  "s": "Cs",
  "x": -8.5,
  "z": 0.75,
  "mass": "132.91",
  "category": "Alkali metal",
  "state": "Solid",
  "fact": "The second is defined by a transition in caesium-133.",
  "shells": [
   2,
   8,
   18,
   18,
   8,
   1
  ],
  "isotope": 133
 },
 {
  "n": 56,
  "name": "Barium",
  "s": "Ba",
  "x": -7.5,
  "z": 0.75,
  "mass": "137.33",
  "category": "Alkaline earth metal",
  "state": "Solid",
  "fact": "Barium sulfate makes the digestive tract visible on X-rays.",
  "shells": [
   2,
   8,
   18,
   18,
   8,
   2
  ],
  "isotope": 138
 },
 {
  "n": 57,
  "name": "Lanthanum",
  "s": "La",
  "x": -6.5,
  "z": 3.25,
  "mass": "138.91",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Lanthanum oxide helps camera lenses bend light.",
  "shells": [
   2,
   8,
   18,
   18,
   9,
   2
  ],
  "isotope": 139
 },
 {
  "n": 58,
  "name": "Cerium",
  "s": "Ce",
  "x": -5.5,
  "z": 3.25,
  "mass": "140.12",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Cerium oxide polishes glass.",
  "shells": [
   2,
   8,
   18,
   19,
   9,
   2
  ],
  "isotope": 140
 },
 {
  "n": 59,
  "name": "Praseodymium",
  "s": "Pr",
  "x": -4.5,
  "z": 3.25,
  "mass": "140.91",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Praseodymium gives some glass a yellow-green tint.",
  "shells": [
   2,
   8,
   18,
   21,
   8,
   2
  ],
  "isotope": 141
 },
 {
  "n": 60,
  "name": "Neodymium",
  "s": "Nd",
  "x": -3.5,
  "z": 3.25,
  "mass": "144.24",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Neodymium magnets help tiny earbuds produce sound.",
  "shells": [
   2,
   8,
   18,
   22,
   8,
   2
  ],
  "isotope": 142
 },
 {
  "n": 61,
  "name": "Promethium",
  "s": "Pm",
  "x": -2.5,
  "z": 3.25,
  "isotope": 145,
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Every isotope of promethium is radioactive.",
  "shells": [
   2,
   8,
   18,
   23,
   8,
   2
  ],
  "decay": "EC",
  "halfLife": "17.7 years"
 },
 {
  "n": 62,
  "name": "Samarium",
  "s": "Sm",
  "x": -1.5,
  "z": 3.25,
  "mass": "150.36",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Samarium-cobalt magnets retain their strength at high temperatures.",
  "shells": [
   2,
   8,
   18,
   24,
   8,
   2
  ],
  "isotope": 152
 },
 {
  "n": 63,
  "name": "Europium",
  "s": "Eu",
  "x": -0.5,
  "z": 3.25,
  "mass": "151.96",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Europium compounds make the red pixels glow in older colour TVs.",
  "shells": [
   2,
   8,
   18,
   25,
   8,
   2
  ],
  "isotope": 153
 },
 {
  "n": 64,
  "name": "Gadolinium",
  "s": "Gd",
  "x": 0.5,
  "z": 3.25,
  "mass": "157.25",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Gadolinium compounds enhance contrast in MRI scans.",
  "shells": [
   2,
   8,
   18,
   25,
   9,
   2
  ],
  "isotope": 158
 },
 {
  "n": 65,
  "name": "Terbium",
  "s": "Tb",
  "x": 1.5,
  "z": 3.25,
  "mass": "158.93",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Terbium compounds produce green light in fluorescent lamps.",
  "shells": [
   2,
   8,
   18,
   27,
   8,
   2
  ],
  "isotope": 159
 },
 {
  "n": 66,
  "name": "Dysprosium",
  "s": "Dy",
  "x": 2.5,
  "z": 3.25,
  "mass": "162.50",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Dysprosium helps permanent magnets resist heat.",
  "shells": [
   2,
   8,
   18,
   28,
   8,
   2
  ],
  "isotope": 164
 },
 {
  "n": 67,
  "name": "Holmium",
  "s": "Ho",
  "x": 3.5,
  "z": 3.25,
  "mass": "164.93",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Holmium lasers can break up kidney stones.",
  "shells": [
   2,
   8,
   18,
   29,
   8,
   2
  ],
  "isotope": 165
 },
 {
  "n": 68,
  "name": "Erbium",
  "s": "Er",
  "x": 4.5,
  "z": 3.25,
  "mass": "167.26",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Erbium amplifies light signals in undersea fibre-optic cables.",
  "shells": [
   2,
   8,
   18,
   30,
   8,
   2
  ],
  "isotope": 166
 },
 {
  "n": 69,
  "name": "Thulium",
  "s": "Tm",
  "x": 5.5,
  "z": 3.25,
  "mass": "168.93",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Thulium is named after Thule, an ancient name for the far north.",
  "shells": [
   2,
   8,
   18,
   31,
   8,
   2
  ],
  "isotope": 169
 },
 {
  "n": 70,
  "name": "Ytterbium",
  "s": "Yb",
  "x": 6.5,
  "z": 3.25,
  "mass": "173.05",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Ytterbium atoms serve as timekeepers in optical clocks.",
  "shells": [
   2,
   8,
   18,
   32,
   8,
   2
  ],
  "isotope": 174
 },
 {
  "n": 71,
  "name": "Lutetium",
  "s": "Lu",
  "x": 7.5,
  "z": 3.25,
  "mass": "174.97",
  "category": "Lanthanide",
  "state": "Solid",
  "fact": "Lutetium crystals help PET scanners detect gamma rays.",
  "shells": [
   2,
   8,
   18,
   32,
   9,
   2
  ],
  "isotope": 175
 },
 {
  "n": 72,
  "name": "Hafnium",
  "s": "Hf",
  "x": -5.5,
  "z": 0.75,
  "mass": "178.49",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Hafnium oxide insulates tiny transistors in computer chips.",
  "shells": [
   2,
   8,
   18,
   32,
   10,
   2
  ],
  "isotope": 180
 },
 {
  "n": 73,
  "name": "Tantalum",
  "s": "Ta",
  "x": -4.5,
  "z": 0.75,
  "mass": "180.95",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Tantalum stores charge in compact capacitors.",
  "shells": [
   2,
   8,
   18,
   32,
   11,
   2
  ],
  "isotope": 181
 },
 {
  "n": 74,
  "name": "Tungsten",
  "s": "W",
  "x": -3.5,
  "z": 0.75,
  "mass": "183.84",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Tungsten has the highest melting point of any pure metal.",
  "shells": [
   2,
   8,
   18,
   32,
   12,
   2
  ],
  "isotope": 184
 },
 {
  "n": 75,
  "name": "Rhenium",
  "s": "Re",
  "x": -2.5,
  "z": 0.75,
  "mass": "186.21",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Rhenium helps jet turbine blades retain strength at high temperatures.",
  "shells": [
   2,
   8,
   18,
   32,
   13,
   2
  ],
  "isotope": 185
 },
 {
  "n": 76,
  "name": "Osmium",
  "s": "Os",
  "x": -1.5,
  "z": 0.75,
  "mass": "190.23",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Osmium is one of the densest naturally occurring elements.",
  "shells": [
   2,
   8,
   18,
   32,
   14,
   2
  ],
  "isotope": 192
 },
 {
  "n": 77,
  "name": "Iridium",
  "s": "Ir",
  "x": -0.5,
  "z": 0.75,
  "mass": "192.22",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "A layer rich in iridium helped link the dinosaur extinction to an asteroid impact.",
  "shells": [
   2,
   8,
   18,
   32,
   15,
   2
  ],
  "isotope": 193
 },
 {
  "n": 78,
  "name": "Platinum",
  "s": "Pt",
  "x": 0.5,
  "z": 0.75,
  "mass": "195.08",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Platinum speeds up reactions in hydrogen fuel cells.",
  "shells": [
   2,
   8,
   18,
   32,
   17,
   1
  ],
  "isotope": 195
 },
 {
  "n": 79,
  "name": "Gold",
  "s": "Au",
  "x": 1.5,
  "z": 0.75,
  "mass": "196.97",
  "category": "Transition metal",
  "state": "Solid",
  "fact": "Gold can be beaten into leaf thin enough to transmit light.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   1
  ],
  "isotope": 197
 },
 {
  "n": 80,
  "name": "Mercury",
  "s": "Hg",
  "x": 2.5,
  "z": 0.75,
  "mass": "200.59",
  "category": "Transition metal",
  "state": "Liquid",
  "fact": "Mercury is the only metal that is liquid at 20 °C.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   2
  ],
  "isotope": 202
 },
 {
  "n": 81,
  "name": "Thallium",
  "s": "Tl",
  "x": 3.5,
  "z": 0.75,
  "mass": "204.38",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "The name thallium comes from a bright green line in its spectrum.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   3
  ],
  "isotope": 205
 },
 {
  "n": 82,
  "name": "Lead",
  "s": "Pb",
  "x": 4.5,
  "z": 0.75,
  "mass": "207.2",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "Lead’s density makes it useful for shielding against X-rays.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   4
  ],
  "isotope": 208
 },
 {
  "n": 83,
  "name": "Bismuth",
  "s": "Bi",
  "x": 5.5,
  "z": 0.75,
  "mass": "208.98",
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "Bismuth crystals can grow in rainbow-coloured stair steps.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   5
  ],
  "isotope": 209,
  "decay": "A",
  "halfLife": "2.01 × 10¹⁹ years"
 },
 {
  "n": 84,
  "name": "Polonium",
  "s": "Po",
  "x": 6.5,
  "z": 0.75,
  "isotope": 209,
  "category": "Post-transition metal",
  "state": "Solid",
  "fact": "Marie Curie named polonium after her native Poland.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   6
  ],
  "decay": "A",
  "halfLife": "124 years"
 },
 {
  "n": 85,
  "name": "Astatine",
  "s": "At",
  "x": 7.5,
  "z": 0.75,
  "isotope": 210,
  "category": "Halogen",
  "state": "Unknown",
  "fact": "Its name comes from the Greek word for unstable.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   7
  ],
  "decay": "EC+B+",
  "halfLife": "8.1 hours"
 },
 {
  "n": 86,
  "name": "Radon",
  "s": "Rn",
  "x": 8.5,
  "z": 0.75,
  "isotope": 222,
  "category": "Noble gas",
  "state": "Gas",
  "fact": "Radon forms naturally as radium decays in rocks and soil.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   8
  ],
  "decay": "A",
  "halfLife": "3.8235 days"
 },
 {
  "n": 87,
  "name": "Francium",
  "s": "Fr",
  "x": -8.5,
  "z": 1.75,
  "isotope": 223,
  "category": "Alkali metal",
  "state": "Unknown",
  "fact": "Marguerite Perey discovered francium in 1939 while studying actinium.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   8,
   1
  ],
  "decay": "B-",
  "halfLife": "22 min"
 },
 {
  "n": 88,
  "name": "Radium",
  "s": "Ra",
  "x": -7.5,
  "z": 1.75,
  "isotope": 226,
  "category": "Alkaline earth metal",
  "state": "Solid",
  "fact": "Radium takes its name from the Latin word for ray.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "1,600 years"
 },
 {
  "n": 89,
  "name": "Actinium",
  "s": "Ac",
  "x": -6.5,
  "z": 4.25,
  "isotope": 227,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Actinium gave the actinide series its name.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   9,
   2
  ],
  "decay": "B-",
  "halfLife": "21.772 years"
 },
 {
  "n": 90,
  "name": "Thorium",
  "s": "Th",
  "x": -5.5,
  "z": 4.25,
  "mass": "232.04",
  "category": "Actinide",
  "state": "Solid",
  "fact": "Thorium is named after Thor, the Norse god of thunder.",
  "shells": [
   2,
   8,
   18,
   32,
   18,
   10,
   2
  ],
  "isotope": 232,
  "decay": "A",
  "halfLife": "14 billion years"
 },
 {
  "n": 91,
  "name": "Protactinium",
  "s": "Pa",
  "x": -4.5,
  "z": 4.25,
  "mass": "231.04",
  "category": "Actinide",
  "state": "Solid",
  "fact": "Its name reflects the decay of protactinium-231 into actinium.",
  "shells": [
   2,
   8,
   18,
   32,
   20,
   9,
   2
  ],
  "isotope": 231,
  "decay": "A",
  "halfLife": "32,570 years"
 },
 {
  "n": 92,
  "name": "Uranium",
  "s": "U",
  "x": -3.5,
  "z": 4.25,
  "mass": "238.03",
  "category": "Actinide",
  "state": "Solid",
  "fact": "Uranium was named after the planet Uranus.",
  "shells": [
   2,
   8,
   18,
   32,
   21,
   9,
   2
  ],
  "isotope": 238,
  "decay": "A",
  "halfLife": "4.468 billion years"
 },
 {
  "n": 93,
  "name": "Neptunium",
  "s": "Np",
  "x": -2.5,
  "z": 4.25,
  "isotope": 237,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Neptunium follows uranium just as Neptune follows Uranus.",
  "shells": [
   2,
   8,
   18,
   32,
   22,
   9,
   2
  ],
  "decay": "A",
  "halfLife": "2.144 million years"
 },
 {
  "n": 94,
  "name": "Plutonium",
  "s": "Pu",
  "x": -1.5,
  "z": 4.25,
  "isotope": 244,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Plutonium-238 provides heat for power systems on Mars rovers.",
  "shells": [
   2,
   8,
   18,
   32,
   24,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "81.3 million years"
 },
 {
  "n": 95,
  "name": "Americium",
  "s": "Am",
  "x": -0.5,
  "z": 4.25,
  "isotope": 243,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Some smoke detectors contain americium-241.",
  "shells": [
   2,
   8,
   18,
   32,
   25,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "7,364 years"
 },
 {
  "n": 96,
  "name": "Curium",
  "s": "Cm",
  "x": 0.5,
  "z": 4.25,
  "isotope": 247,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Curium honours both Marie and Pierre Curie.",
  "shells": [
   2,
   8,
   18,
   32,
   25,
   9,
   2
  ],
  "decay": "A",
  "halfLife": "15.6 million years"
 },
 {
  "n": 97,
  "name": "Berkelium",
  "s": "Bk",
  "x": 1.5,
  "z": 4.25,
  "isotope": 247,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Berkelium is named after Berkeley, California.",
  "shells": [
   2,
   8,
   18,
   32,
   27,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "1,380 years"
 },
 {
  "n": 98,
  "name": "Californium",
  "s": "Cf",
  "x": 2.5,
  "z": 4.25,
  "isotope": 251,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Californium takes its name from the state and university where it was discovered.",
  "shells": [
   2,
   8,
   18,
   32,
   28,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "898 years"
 },
 {
  "n": 99,
  "name": "Einsteinium",
  "s": "Es",
  "x": 3.5,
  "z": 4.25,
  "isotope": 252,
  "category": "Actinide",
  "state": "Solid",
  "fact": "Einsteinium honours Albert Einstein.",
  "shells": [
   2,
   8,
   18,
   32,
   29,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "471.7 days"
 },
 {
  "n": 100,
  "name": "Fermium",
  "s": "Fm",
  "x": 4.5,
  "z": 4.25,
  "isotope": 257,
  "category": "Actinide",
  "state": "Unknown",
  "fact": "Fermium is named after physicist Enrico Fermi.",
  "shells": [
   2,
   8,
   18,
   32,
   30,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "100.5 days"
 },
 {
  "n": 101,
  "name": "Mendelevium",
  "s": "Md",
  "x": 5.5,
  "z": 4.25,
  "isotope": 258,
  "category": "Actinide",
  "state": "Unknown",
  "fact": "Mendelevium honours Dmitri Mendeleev, who developed the periodic table.",
  "shells": [
   2,
   8,
   18,
   32,
   31,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "51.5 days"
 },
 {
  "n": 102,
  "name": "Nobelium",
  "s": "No",
  "x": 6.5,
  "z": 4.25,
  "isotope": 259,
  "category": "Actinide",
  "state": "Unknown",
  "fact": "Nobelium is named after Alfred Nobel.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   8,
   2
  ],
  "decay": "A",
  "halfLife": "58 min"
 },
 {
  "n": 103,
  "name": "Lawrencium",
  "s": "Lr",
  "x": 7.5,
  "z": 4.25,
  "isotope": 266,
  "category": "Actinide",
  "state": "Unknown",
  "fact": "Lawrencium honours Ernest Lawrence, inventor of the cyclotron.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   8,
   3
  ],
  "decay": "SF",
  "halfLife": "11 hours"
 },
 {
  "n": 104,
  "name": "Rutherfordium",
  "s": "Rf",
  "x": -5.5,
  "z": 1.75,
  "isotope": 267,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Rutherfordium is the first element after the actinides.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   10,
   2
  ],
  "decay": "SF",
  "halfLife": "1.3 hours"
 },
 {
  "n": 105,
  "name": "Dubnium",
  "s": "Db",
  "x": -4.5,
  "z": 1.75,
  "isotope": 268,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Dubnium takes its name from the Russian city of Dubna.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   11,
   2
  ],
  "decay": "SF",
  "halfLife": "28 hours"
 },
 {
  "n": 106,
  "name": "Seaborgium",
  "s": "Sg",
  "x": -3.5,
  "z": 1.75,
  "isotope": 269,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Seaborgium was named while Glenn Seaborg was still alive.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   12,
   2
  ],
  "decay": "A",
  "halfLife": "130 s"
 },
 {
  "n": 107,
  "name": "Bohrium",
  "s": "Bh",
  "x": -2.5,
  "z": 1.75,
  "isotope": 270,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Bohrium honours Niels Bohr, who proposed an early atomic model.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   13,
   2
  ],
  "decay": "A",
  "halfLife": "1 min"
 },
 {
  "n": 108,
  "name": "Hassium",
  "s": "Hs",
  "x": -1.5,
  "z": 1.75,
  "isotope": 269,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Hassium takes its name from Hesse, a German state.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   14,
   2
  ],
  "decay": "A",
  "halfLife": "13 s"
 },
 {
  "n": 109,
  "name": "Meitnerium",
  "s": "Mt",
  "x": -0.5,
  "z": 1.75,
  "isotope": 278,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Meitnerium honours physicist Lise Meitner.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   15,
   2
  ],
  "decay": "A",
  "halfLife": "4.5 s"
 },
 {
  "n": 110,
  "name": "Darmstadtium",
  "s": "Ds",
  "x": 0.5,
  "z": 1.75,
  "isotope": 281,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Darmstadtium is named after Darmstadt, where it was discovered.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   16,
   2
  ],
  "decay": "SF",
  "halfLife": "12 s"
 },
 {
  "n": 111,
  "name": "Roentgenium",
  "s": "Rg",
  "x": 1.5,
  "z": 1.75,
  "isotope": 282,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Roentgenium honours Wilhelm Röntgen, who discovered X-rays.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   17,
   2
  ],
  "decay": "A",
  "halfLife": "100 s"
 },
 {
  "n": 112,
  "name": "Copernicium",
  "s": "Cn",
  "x": 2.5,
  "z": 1.75,
  "isotope": 285,
  "category": "Transition metal",
  "state": "Unknown",
  "fact": "Copernicium is named after astronomer Nicolaus Copernicus.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   2
  ],
  "decay": "A",
  "halfLife": "33 s"
 },
 {
  "n": 113,
  "name": "Nihonium",
  "s": "Nh",
  "x": 3.5,
  "z": 1.75,
  "isotope": 286,
  "category": "Post-transition metal",
  "state": "Unknown",
  "fact": "Nihonium was the first element named by a team in Asia.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   3
  ],
  "decay": "A",
  "halfLife": "9.5 s"
 },
 {
  "n": 114,
  "name": "Flerovium",
  "s": "Fl",
  "x": 4.5,
  "z": 1.75,
  "isotope": 289,
  "category": "Post-transition metal",
  "state": "Unknown",
  "fact": "Flerovium is named after the Flerov Laboratory in Dubna.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   4
  ],
  "decay": "A",
  "halfLife": "2.4 s"
 },
 {
  "n": 115,
  "name": "Moscovium",
  "s": "Mc",
  "x": 5.5,
  "z": 1.75,
  "isotope": 290,
  "category": "Post-transition metal",
  "state": "Unknown",
  "fact": "Moscovium takes its name from the Moscow region.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   5
  ],
  "decay": "A",
  "halfLife": "0.65 s"
 },
 {
  "n": 116,
  "name": "Livermorium",
  "s": "Lv",
  "x": 6.5,
  "z": 1.75,
  "isotope": 293,
  "category": "Post-transition metal",
  "state": "Unknown",
  "fact": "Livermorium honours Lawrence Livermore National Laboratory.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   6
  ],
  "decay": "A",
  "halfLife": "95 ms"
 },
 {
  "n": 117,
  "name": "Tennessine",
  "s": "Ts",
  "x": 7.5,
  "z": 1.75,
  "isotope": 294,
  "category": "Halogen",
  "state": "Unknown",
  "fact": "Tennessine is named after the US state of Tennessee.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   7
  ],
  "decay": "A",
  "halfLife": "51 ms"
 },
 {
  "n": 118,
  "name": "Oganesson",
  "s": "Og",
  "x": 8.5,
  "z": 1.75,
  "isotope": 294,
  "category": "Noble gas",
  "state": "Unknown",
  "fact": "Oganesson completes the seventh row of the periodic table.",
  "shells": [
   2,
   8,
   18,
   32,
   32,
   18,
   8
  ],
  "decay": "A",
  "halfLife": "0.58 ms"
 }
];
