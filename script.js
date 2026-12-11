const D = [
  {
    n: "Seele", e: "Quantum", pa: "The Hunt", v: "v1.0", d: "2023-04-25",
    bl: 23, a: 31, r: 3.62, tr: 4.1, rr: 1, l: 45, en: 52,
    p: 40.1, t: 4, tm: "T1.5", tp: "T1.5", ta: "T1.5", u: 0.002,
    m: 0, s: "N", c: null, id: "1102"
  },
  {
    n: "Jing Yuan", e: "Lightning", pa: "Erudition", v: "v1.0", d: "2023-05-17",
    bl: 21, a: 31, r: 1.88, tr: 2.94, rr: 1, l: 68, en: 71,
    p: 40.2, t: 4, tm: "T1.5", tp: "T1.5", ta: "T1.5", u: 0.003,
    m: 0, s: "N", c: null, id: "1204"
  },
  {
    n: "Silver Wolf", e: "Quantum", pa: "Nihility", v: "v1.1", d: "2023-06-07",
    bl: 22, a: 30, r: 1.72, tr: 1.95, rr: 1, l: 82, en: 79,
    p: 37.4, t: 3.67, tm: "T1.5", tp: "T3", ta: "T1", u: 0.015,
    m: 0, s: "N", c: null, id: "1006"
  },
  {
    n: "Luocha", e: "Imaginary", pa: "Abundance", v: "v1.1", d: "2023-06-28",
    bl: 21, a: 30, r: 1.48, tr: 1.48, rr: 0, l: 75, en: 68,
    p: 40.9, t: 4, tm: "T2", tp: "T1", ta: "T1.5", u: 0.018,
    m: 0, s: "N", c: null, id: "1203"
  },
  {
    n: "Blade", e: "Wind", pa: "Destruction", v: "v1.2", d: "2023-07-19",
    bl: 22, a: 29, r: 1.57, tr: 2.46, rr: 2, l: 98, en: 104,
    p: 13.4, t: 1.33, tm: "T3", tp: "T4", ta: "T4", u: 0.001,
    m: 0, s: "N", c: null, id: "1205"
  },
  {
    n: "Kafka", e: "Lightning", pa: "Nihility", v: "v1.2", d: "2023-08-09",
    bl: 21, a: 29, r: 2.35, tr: 2.58, rr: 1, l: 115, en: 128,
    p: 57.3, t: 5.33, tm: "T1", tp: "T1", ta: "T0.5", u: 0.081,
    m: 0, s: "N", c: null, id: "1005"
  },
  {
    n: "Dan Heng • Imbibitor Lunae", e: "Imaginary", pa: "Destruction", v: "v1.3", d: "2023-08-30",
    bl: 22, a: 28, r: 1.6, tr: 2.31, rr: 1, l: 125, en: 140,
    p: 50.9, t: 5, tm: "T1", tp: "T1", ta: "T1", u: 0.018,
    m: 0, s: "N", c: null, id: "1213"
  },
  {
    n: "Fu Xuan", e: "Quantum", pa: "Preservation", v: "v1.3", d: "2023-09-20",
    bl: 21, a: 28, r: 1.79, tr: 1.79, rr: 0, l: 88, en: 74,
    p: 43.8, t: 4.33, tm: "T1.5", tp: "T1.5", ta: "T1", u: 0.009,
    m: 0, s: "N", c: null, id: "1208"
  },
  {
    n: "Jingliu", e: "Ice", pa: "Destruction", v: "v1.4", d: "2023-10-11",
    bl: 17, a: 27, r: 1.86, tr: 1.99, rr: 1, l: 110, en: 102,
    p: 13.4, t: 1.33, tm: "T3", tp: "T4", ta: "T4", u: 0.0,
    m: 0, s: "N", c: null, id: "1212"
  },
  {
    n: "Topaz & Numby", e: "Fire", pa: "The Hunt", v: "v1.4", d: "2023-10-27",
    bl: 19, a: 27, r: 0.48, tr: 0.48, rr: 0, l: 81, en: 79,
    p: 13.4, t: 1.33, tm: "T3", tp: "T5", ta: "T3", u: 0.001,
    m: 0, s: "Y", c: "Seele", id: "1112"
  },
  {
    n: "Huohuo", e: "Wind", pa: "Abundance", v: "v1.5", d: "2023-11-15",
    bl: 22, a: 26, r: 0.88, tr: 0.88, rr: 0, l: 76, en: 65,
    p: 78.5, t: 6.33, tm: "T0.5", tp: "T0.5", ta: "T0", u: 0.307,
    m: 0, s: "N", c: null, id: "1217"
  },
  {
    n: "Argenti", e: "Physical", pa: "Erudition", v: "v1.5", d: "2023-12-06",
    bl: 21, a: 26, r: 0.23, tr: 0.23, rr: 0, l: 84, en: 72,
    p: 13.3, t: 1.33, tm: "T4", tp: "T4", ta: "T3", u: 0.0,
    m: 0, s: "Y", c: "Silver Wolf", id: "1302"
  },
  {
    n: "Ruan Mei", e: "Ice", pa: "Harmony", v: "v1.6", d: "2023-12-26",
    bl: 23, a: 25, r: 0.76, tr: 0.76, rr: 0, l: 105, en: 98,
    p: 53.2, t: 5, tm: "T1", tp: "T1.5", ta: "T0.5", u: 0.065,
    m: 0, s: "Y", c: "Blade", id: "1303"
  },
  {
    n: "Dr. Ratio", e: "Imaginary", pa: "The Hunt", v: "v1.6", d: "2024-01-17",
    bl: 20, a: 25, r: 0.23, tr: 0.23, rr: 0, l: 92, en: 112,
    p: 0.0, t: 0, tm: "T5", tp: "T5", ta: "T5", u: 0.0,
    m: 0, s: "Y", c: "Kafka", id: "1305"
  },
  {
    n: "Black Swan", e: "Wind", pa: "Nihility", v: "v2.0", d: "2024-02-06",
    bl: 24, a: 24, r: 0.71, tr: 0.71, rr: 0, l: 96, en: 89,
    p: 57.2, t: 5.33, tm: "T1", tp: "T1", ta: "T0.5", u: 0.078,
    m: 0, s: "Y", c: "Dan Heng • Imbibitor Lunae", id: "1307"
  },
  {
    n: "Sparkle", e: "Quantum", pa: "Harmony", v: "v2.0", d: "2024-02-29",
    bl: 27, a: 24, r: 1.06, tr: 1.06, rr: 0, l: 108, en: 95,
    p: 74.9, t: 6, tm: "T0.5", tp: "T0.5", ta: "T0.5", u: 0.3,
    m: 0, s: "Y", c: "Jing Yuan", id: "1306"
  },
  {
    n: "Acheron", e: "Lightning", pa: "Nihility", v: "v2.1", d: "2024-03-27",
    bl: 22, a: 23, r: 4.18, tr: 4.6, rr: 1, l: 120, en: 118,
    p: 75.8, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.117,
    m: 1, s: "N", c: null, id: "1308"
  },
  {
    n: "Aventurine", e: "Imaginary", pa: "Preservation", v: "v2.1", d: "2024-04-17",
    bl: 21, a: 23, r: 1.74, tr: 2.16, rr: 1, l: 112, en: 106,
    p: 47.7, t: 4.67, tm: "T1.5", tp: "T1", ta: "T1", u: 0.021,
    m: 0, s: "N", c: null, id: "1304"
  },
  {
    n: "Robin", e: "Physical", pa: "Harmony", v: "v2.2", d: "2024-05-08",
    bl: 22, a: 22, r: 1.92, tr: 1.92, rr: 0, l: 116, en: 101,
    p: 44.8, t: 4.33, tm: "T1.5", tp: "T1.5", ta: "T1", u: 0.029,
    m: 0, s: "N", c: null, id: "1309"
  },
  {
    n: "Boothill", e: "Physical", pa: "The Hunt", v: "v2.2", d: "2024-05-29",
    bl: 21, a: 22, r: 0.97, tr: 1.06, rr: 1, l: 89, en: 88,
    p: 23.5, t: 2.33, tm: "T2", tp: "T5", ta: "T1.5", u: 0.003,
    m: 0, s: "N", c: null, id: "1315"
  },
  {
    n: "Firefly", e: "Fire", pa: "Destruction", v: "v2.3", d: "2024-06-19",
    bl: 22, a: 21, r: 2.47, tr: 2.6, rr: 1, l: 252, en: 133,
    p: 60.7, t: 5.33, tm: "T0.5", tp: "T1.5", ta: "T0.5", u: 0.148,
    m: 1, s: "N", c: null, id: "1310"
  },
  {
    n: "Jade", e: "Quantum", pa: "Erudition", v: "v2.3", d: "2024-07-10",
    bl: 21, a: 21, r: 0.92, tr: 0.92, rr: 0, l: 86, en: 77,
    p: 36.7, t: 3.67, tm: "T2", tp: "T1", ta: "T2", u: 0.002,
    m: 0, s: "N", c: null, id: "1314"
  },
  {
    n: "Yunli", e: "Physical", pa: "Destruction", v: "v2.4", d: "2024-07-31",
    bl: 22, a: 20, r: 1.34, tr: 1.34, rr: 0, l: 85, en: 73,
    p: 13.4, t: 1.33, tm: "T3", tp: "T4", ta: "T4", u: 0.001,
    m: 0, s: "N", c: null, id: "1221"
  },
  {
    n: "Jiaoqiu", e: "Fire", pa: "Nihility", v: "v2.4", d: "2024-08-21",
    bl: 20, a: 20, r: 1.05, tr: 1.05, rr: 0, l: 82, en: 71,
    p: 20.2, t: 2, tm: "T4", tp: "T3", ta: "T2", u: 0.004,
    m: 0, s: "N", c: null, id: "1218"
  },
  {
    n: "Feixiao", e: "Wind", pa: "The Hunt", v: "v2.5", d: "2024-09-10",
    bl: 23, a: 19, r: 1.91, tr: 1.91, rr: 0, l: 114, en: 97,
    p: 37.0, t: 3.67, tm: "T1.5", tp: "T2", ta: "T1.5", u: 0.006,
    m: 1, s: "N", c: null, id: "1220"
  },
  {
    n: "Lingsha", e: "Fire", pa: "Abundance", v: "v2.5", d: "2024-10-02",
    bl: 21, a: 19, r: 1.04, tr: 1.13, rr: 1, l: 88, en: 75,
    p: 57.2, t: 5.33, tm: "T1", tp: "T1", ta: "T0.5", u: 0.078,
    m: 0, s: "N", c: null, id: "1222"
  },
  {
    n: "Rappa", e: "Imaginary", pa: "Erudition", v: "v2.6", d: "2024-10-23",
    bl: 22, a: 18, r: 0.65, tr: 0.65, rr: 0, l: 79, en: 69,
    p: 30.1, t: 3, tm: "T2", tp: "T2", ta: "T2", u: 0.001,
    m: 0, s: "N", c: null, id: "1317"
  },
  {
    n: "Sunday", e: "Imaginary", pa: "Harmony", v: "v2.7", d: "2024-12-04",
    bl: 22, a: 17, r: 1.28, tr: 1.38, rr: 1, l: 192, en: 161,
    p: 59.0, t: 5, tm: "T1", tp: "T1", ta: "T1", u: 0.182,
    m: 0, s: "N", c: null, id: "1313"
  },
  {
    n: "Fugue", e: "Fire", pa: "Nihility", v: "v2.7", d: "2024-12-25",
    bl: 21, a: 17, r: 0.95, tr: 1.05, rr: 1, l: 115, en: 94,
    p: 53.4, t: 4.67, tm: "T1", tp: "T1.5", ta: "T1", u: 0.137,
    m: 0, s: "N", c: null, id: "1225"
  },
  {
    n: "The Herta", e: "Ice", pa: "Erudition", v: "v3.0", d: "2025-01-15",
    bl: 22, a: 16, r: 1.79, tr: 1.79, rr: 0, l: 200, en: 120,
    p: 43.9, t: 4.33, tm: "T1.5", tp: "T1", ta: "T1.5", u: 0.012,
    m: 0, s: "N", c: null, id: "1401"
  },
  {
    n: "Aglaea", e: "Lightning", pa: "Remembrance", v: "v3.0", d: "2025-02-05",
    bl: 21, a: 16, r: 0.97, tr: 1.08, rr: 1, l: 118, en: 95,
    p: 30.2, t: 3, tm: "T1.5", tp: "T3", ta: "T2", u: 0.003,
    m: 0, s: "N", c: null, id: "1402"
  },
  {
    n: "Tribbie", e: "Quantum", pa: "Harmony", v: "v3.1", d: "2025-02-26",
    bl: 22, a: 15, r: 0.98, tr: 0.98, rr: 0, l: 94, en: 83,
    p: 73.4, t: 6.33, tm: "T0.5", tp: "T0", ta: "T0.5", u: 0.203,
    m: 0, s: "N", c: null, id: "1403"
  },
  {
    n: "Mydei", e: "Imaginary", pa: "Destruction", v: "v3.1", d: "2025-03-19",
    bl: 21, a: 15, r: 0.91, tr: 0.91, rr: 0, l: 96, en: 86,
    p: 43.7, t: 4.33, tm: "T1", tp: "T1.5", ta: "T1.5", u: 0.007,
    m: 0, s: "N", c: null, id: "1404"
  },
  {
    n: "Castorice", e: "Quantum", pa: "Remembrance", v: "v3.2", d: "2025-04-09",
    bl: 22, a: 14, r: 2.46, tr: 2.46, rr: 0, l: 122, en: 99,
    p: 78.7, t: 6, tm: "T0.5", tp: "T0.5", ta: "T0.5", u: 0.378,
    m: 1, s: "N", c: null, id: "1407"
  },
  {
    n: "Anaxa", e: "Wind", pa: "Erudition", v: "v3.2", d: "2025-04-30",
    bl: 21, a: 14, r: 0.75, tr: 0.75, rr: 0, l: 91, en: 78,
    p: 54.5, t: 5.33, tm: "T1", tp: "T1", ta: "T0.5", u: 0.023,
    m: 0, s: "N", c: null, id: "1405"
  },
  {
    n: "Hyacine", e: "Wind", pa: "Remembrance", v: "v3.3", d: "2025-05-21",
    bl: 22, a: 13, r: 1.47, tr: 1.47, rr: 0, l: 104, en: 87,
    p: 96.1, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.527,
    m: 0, s: "N", c: null, id: "1409"
  },
  {
    n: "Cipher", e: "Quantum", pa: "Nihility", v: "v3.3", d: "2025-06-11",
    bl: 21, a: 13, r: 0.61, tr: 0.61, rr: 0, l: 98, en: 84,
    p: 43.9, t: 4.33, tm: "T1.5", tp: "T1.5", ta: "T1", u: 0.012,
    m: 0, s: "N", c: null, id: "1406"
  },
  {
    n: "Phainon", e: "Physical", pa: "Destruction", v: "v3.4", d: "2025-07-02",
    bl: 10, a: 12, r: 2.22, tr: 2.87, rr: 2, l: 142, en: 108,
    p: 48.3, t: 4.33, tm: "T1", tp: "T2", ta: "T1", u: 0.1,
    m: 1, s: "N", c: null, id: "1408"
  },
  {
    n: "Saber", e: "Wind", pa: "Destruction", v: "v3.4", d: "2025-07-11",
    bl: 13, a: 12, r: 1.08, tr: 1.08, rr: 0, l: 170, en: 135,
    p: 63.7, t: 6, tm: "T0.5", tp: "T0.5", ta: "T0.5", u: 0.074,
    m: 0, s: "Y", c: "Archer", id: "1014"
  },
  {
    n: "Archer", e: "Quantum", pa: "The Hunt", v: "v3.4", d: "2025-07-11",
    bl: 13, a: 12, r: 1.08, tr: 1.08, rr: 0, l: 138, en: 119,
    p: 62.7, t: 5.67, tm: "T0.5", tp: "T1", ta: "T0.5", u: 0.122,
    m: 0, s: "Y", c: "Saber", id: null
  },
  {
    n: "Hysilens", e: "Physical", pa: "Nihility", v: "v3.5", d: "2025-08-13",
    bl: 21, a: 11, r: 0.9, tr: 0.9, rr: 0, l: 95, en: 81,
    p: 57.3, t: 5.33, tm: "T1", tp: "T1", ta: "T0.5", u: 0.081,
    m: 0, s: "N", c: null, id: "1410"
  },
  {
    n: "Cerydra", e: "Wind", pa: "Harmony", v: "v3.5", d: "2025-09-02",
    bl: 22, a: 11, r: 0.96, tr: 0.96, rr: 0, l: 99, en: 85,
    p: 52.0, t: 4.67, tm: "T1", tp: "T1.5", ta: "T1", u: 0.108,
    m: 0, s: "N", c: null, id: "1412"
  },
  {
    n: "Evernight", e: "Ice", pa: "Remembrance", v: "v3.6", d: "2025-09-24",
    bl: 22, a: 10, r: 1.51, tr: 1.51, rr: 0, l: 128, en: 103,
    p: 83.1, t: 6.33, tm: "T0.5", tp: "T0", ta: "T0.5", u: 0.399,
    m: 0, s: "N", c: null, id: "1413"
  },
  {
    n: "Dan Heng • Permansor Terrae", e: "Physical", pa: "Preservation", v: "v3.6", d: "2025-10-15",
    bl: 21, a: 10, r: 0.55, tr: 0.55, rr: 0, l: 134, en: 115,
    p: 83.4, t: 6.33, tm: "T0.5", tp: "T0.5", ta: "T0", u: 0.406,
    m: 0, s: "N", c: null, id: "1414"
  },
  {
    n: "Cyrene", e: "Ice", pa: "Remembrance", v: "v3.7", d: "2025-11-05",
    bl: 22, a: 9, r: 1.95, tr: 2.15, rr: 1, l: 110, en: 92,
    p: 79.5, t: 6, tm: "T0.5", tp: "T0.5", ta: "T0.5", u: 0.394,
    m: 1, s: "N", c: null, id: "1415"
  },
  {
    n: "The Dahlia", e: "Fire", pa: "Nihility", v: "v3.8", d: "2025-12-17",
    bl: 22, a: 8, r: 0.81, tr: 0.81, rr: 0, l: 106, en: 89,
    p: 61.1, t: 5.33, tm: "T0.5", tp: "T1.5", ta: "T0.5", u: 0.156,
    m: 0, s: "N", c: null, id: "1321"
  },
  {
    n: "Yao Guang", e: "Physical", pa: "Elation", v: "v4.0", d: "2026-02-13",
    bl: 19, a: 7, r: 0.89, tr: 0.89, rr: 0, l: 115, en: 94,
    p: 100, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.606,
    m: 0, s: "N", c: null, id: "1502"
  },
  {
    n: "Sparxie", e: "Fire", pa: "Elation", v: "v4.0", d: "2026-03-03",
    bl: 22, a: 7, r: 1.59, tr: 1.59, rr: 0, l: 165, en: 122,
    p: 85.7, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.317,
    m: 0, s: "N", c: null, id: "1501"
  },
  {
    n: "Ashveil", e: "Lightning", pa: "The Hunt", v: "v4.1", d: "2026-03-25",
    bl: 28, a: 6, r: 0.46, tr: 0.46, rr: 0, l: 92, en: 79,
    p: 76.2, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.126,
    m: 0, s: "N", c: null, id: "1504"
  },
  {
    n: "Silver Wolf LV.999", e: "Imaginary", pa: "Elation", v: "v4.2", d: "2026-04-22",
    bl: 22, a: 5, r: 1.89, tr: 1.89, rr: 0, l: 138, en: 112,
    p: 95.0, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.506,
    m: 1, s: "N", c: null, id: "1506"
  },
  {
    n: "Evanescia", e: "Physical", pa: "Elation", v: "v4.2", d: "2026-05-13",
    bl: 19, a: 5, r: 1.04, tr: 1.04, rr: 0, l: 97, en: 81,
    p: 79.0, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.182,
    m: 0, s: "N", c: null, id: "1505"
  },
  {
    n: "Mortenax Blade", e: "Fire", pa: "Nihility", v: "v4.3", d: "2026-06-01",
    bl: 24, a: 4, r: 1.14, tr: 1.31, rr: 1, l: 129, en: 107,
    p: 84.8, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.3,
    m: 0, s: "N", c: null, id: "1507"
  },
  {
    n: "Himeko • Nova", e: "Fire", pa: "Erudition", v: "v4.4", d: "2026-07-15",
    bl: 42, a: 3, r: 1.05, tr: 1.05, rr: 0, l: 146, en: 118,
    p: 82.6, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.254,
    m: 1, s: "N", c: null, id: "1510"
  },
  {
    n: "Rin Tohsaka", e: "Quantum", pa: "Erudition", v: "v4.4", d: "2026-07-24",
    bl: 33, a: 3, r: 0.5, tr: 0.5, rr: 0, l: 152, en: 126,
    p: 62.3, t: 5.67, tm: "T0.5", tp: "T1", ta: "T0.5", u: 0.114,
    m: 0, s: "Y", c: "Gilgamesh", id: "1508"
  },
  {
    n: "Gilgamesh", e: "Lightning", pa: "Destruction", v: "v4.4", d: "2026-07-24",
    bl: 33, a: 3, r: 0.5, tr: 0.5, rr: 0, l: 160, en: 131,
    p: 64.0, t: 6, tm: "T0.5", tp: "T0.5", ta: "T0.5", u: 0.08,
    m: 0, s: "Y", c: "Rin Tohsaka", id: null
  },
  {
    n: "Robin • Summeretto", e: "Wind", pa: "Remembrance", v: "v4.5", d: "2026-08-26",
    bl: 18, a: 2, r: 0.97, tr: 0.97, rr: 0, l: 112, en: 96,
    p: 85.5, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.314,
    m: 0, s: "N", c: null, id: "1512"
  },
  {
    n: "Aventurine • Waveflair", e: "Quantum", pa: "Elation", v: "v4.5", d: "2026-09-12",
    bl: 16, a: 2, r: 0.64, tr: 0.64, rr: 0, l: 121, en: 104,
    p: 74.8, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.097,
    m: 0, s: "N", c: null, id: "1513"
  },
  {
    n: "Pearl", e: "Ice", pa: "Elation", v: "v4.6", d: "2026-09-28",
    bl: 44, a: 1, r: 1.28, tr: 1.28, rr: 0, l: 87, en: 76,
    p: 99.2, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.591,
    m: 0, s: "N", c: null, id: "1503"
  },
  {
    n: "Aeon ★ Aha", e: "Quantum", pa: "Elation", v: "v4.7", d: "2026-11-11",
    bl: 42, a: 0, r: 1.55, tr: 1.55, rr: 0, l: 158, en: 139,
    p: 85.1, t: 7, tm: "T0", tp: "T0", ta: "T0", u: 0.306,
    m: 1, s: "N", c: null, id: "1511"
  }
];

const $ = s => document.querySelector(s);
const M = a => a.reduce((s, v) => s + v, 0) / a.length;

const pr = (x, y) => {
  const mx = M(x);
  const my = M(y);
  let a = 0;
  let b = 0;
  let c = 0;

  x.forEach((v, i) => {
    a += (v - mx) * (y[i] - my);
    b += (v - mx) ** 2;
    c += (y[i] - my) ** 2;
  });

  return a / Math.sqrt(b * c);
};

const rk = a => a.map(v => 1 + a.filter(u => u > v).length);

const fit = (x, y) => {
  const mx = M(x);
  const my = M(y);
  let a = 0;
  let b = 0;

  x.forEach((v, i) => {
    a += (v - mx) * (y[i] - my);
    b += (v - mx) ** 2;
  });

  const s = a / b;
  return [s, my - s * mx];
};

const res = (y, x) => {
  const [s, c] = fit(x, y);
  return y.map((v, i) => v - s * x[i] - c);
};

const erf = x => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x < 0 ? -y : y;
};

const pv = (r, n) => 1 - erf(Math.abs(Math.atanh(r)) * Math.sqrt(n - 3) / Math.SQRT2);

const lab = {
  l: 'JP likes (thousands)',
  p: 'Performance index (0–100)',
  a: 'Patches since debut'
};

const str = r => {
  r = Math.abs(r);
  return r >= 0.7 ? 'strong' : r >= 0.4 ? 'moderate' : r >= 0.2 ? 'weak' : 'negligible';
};

const nice = (lo, hi, k = 5) => Array.from({ length: k }, (_, i) => lo + (hi - lo) * i / (k - 1));
const f1 = v => Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2);
const ICON = id => `https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/icon/character/${id}.png`;

const EC = {
  Quantum: '#4a4ad8',
  Lightning: '#c56af0',
  Imaginary: '#f0d24b',
  Wind: '#4fc8a0',
  Ice: '#5fc7e8',
  Fire: '#f0503f',
  Physical: '#b9b9b9'
};

let sel = null;

const ini = n => {
  const w = n.replace(/[•★]/g, ' ').split(/\s+/).filter(Boolean);
  return w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2);
};

function dot(d, i, cx, cy, ic) {
  const c = EC[d.e] || '#8da0cc';
  const s = d.n === sel;
  const R = ic ? (d.m ? 15 : 13) : (d.m ? 7 : 5);

  if (!ic) {
    return `<circle class="dot${d.m ? ' m' : ''}${s ? ' sel' : ''}" data-i="${i}" cx="${cx}" cy="${cy}" r="${R}"/>`;
  }

  const iconImg = d.id
    ? `<clipPath id="k${i}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>` +
      `<image href="${ICON(d.id)}" x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" clip-path="url(#k${i})" preserveAspectRatio="xMidYMid slice"/>`
    : '';

  return (
    `<g class="pt${s ? ' sel' : ''}" data-i="${i}">` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c}"/>` +
    `<text class="mono" x="${cx}" y="${cy + R * 0.3}" font-size="${R * 0.85}" text-anchor="middle">${ini(d.n)}</text>` +
    iconImg +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${d.m ? 'var(--hot)' : c}" stroke-width="${d.m ? 3.5 : 2}"/>` +
    `</g>`
  );
}

const fixImgs = el => el.querySelectorAll('image,img').forEach(i => i.addEventListener('error', () => i.remove()));

let rows = [];

function draw() {
  const key = $('#key').value;
  const adj = $('#tm').checked && key !== 'a';
  $('#tm').disabled = key === 'a';

  rows = D.filter(d => (!$('#solo').checked || d.s === 'N') && (!$('#nm').checked || !d.m));

  let x = rows.map(d => d[key]);
  let y = rows.map(d => d.r);

  if (adj) {
    const a = rows.map(d => d.a);
    x = res(x, a);
    y = res(y, a);
  }

  const n = rows.length;
  const r = pr(x, y);
  const rho = pr(rk(x), rk(y));
  const p = pv(r, adj ? n - 1 : n);

  const W = 640;
  const H = 360;
  const L = 54;
  const R = 14;
  const T = 12;
  const B = 40;
  const xl = Math.min(...x);
  const xh = Math.max(...x);
  const yl = Math.min(...y);
  const yh = Math.max(...y);

  const px = v => L + (v - xl) / (xh - xl || 1) * (W - L - R);
  const py = v => H - B - (v - yl) / (yh - yl || 1) * (H - T - B);

  let s = '';

  nice(xl, xh).forEach(v => {
    s += `<line class="ax" x1="${px(v)}" x2="${px(v)}" y1="${T}" y2="${H - B}"/>`;
    s += `<text class="tk" x="${px(v)}" y="${H - B + 16}" text-anchor="middle">${f1(v)}</text>`;
  });

  nice(yl, yh).forEach(v => {
    s += `<line class="ax" x1="${L}" x2="${W - R}" y1="${py(v)}" y2="${py(v)}"/>`;
    s += `<text class="tk" x="${L - 6}" y="${py(v) + 4}" text-anchor="end">${f1(v)}</text>`;
  });

  const [sl, ic] = fit(x, y);
  s += `<line class="tl" x1="${px(xl)}" y1="${py(sl * xl + ic)}" x2="${px(xh)}" y2="${py(sl * xh + ic)}"/>`;

  const ico = $('#ic').checked;
  [...rows.keys()]
    .sort((a, b) => (rows[a].n === sel) - (rows[b].n === sel) || rows[a].m - rows[b].m)
    .forEach(i => {
      s += dot(rows[i], i, px(x[i]), py(y[i]), ico);
    });

  s += `<text class="tk" x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">${lab[key]}${adj ? ' (time trend removed)' : ''}</text>`;
  s += `<text class="tk" transform="translate(12 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">Debut revenue (¥ billions${adj ? ', time trend removed' : ''})</text>`;

  $('#sc').innerHTML = s;
  fixImgs($('#sc'));

  $('#sr').textContent = r.toFixed(2);
  $('#ss').textContent = rho.toFixed(2);
  $('#sn').textContent = n;
  $('#sp').textContent = p < 0.001 ? '< 0.001' : p.toFixed(3);

  const crit = Math.tanh(1.96 / Math.sqrt(n - (adj ? 4 : 3)));
  $('#note').textContent = `The link is ${str(r)} (r = ${r.toFixed(2)}). With ${n} characters, |r| needs to pass about ${crit.toFixed(2)} to be told apart from chance.`;
}

$('#sc').addEventListener('pointerover', e => {
  const g = e.target.closest('[data-i]');
  if (!g) return;
  const d = rows[g.dataset.i];
  $('#info').textContent =
    `${d.n}: debuted ${d.a} patches ago, ¥${d.r}B revenue, ${d.l}K likes, performance ${d.p}` +
    `${d.m ? ' (main push)' : ''}${d.s === 'Y' ? ' (shared banner)' : ''}`;
});

$('#sc').addEventListener('click', e => {
  const g = e.target.closest('[data-i]');
  if (g) {
    showCard(rows[g.dataset.i].n);
    draw();
  }
});

const rkl = (k, d, sub) => {
  const q = D.filter(x => x[k] != null && (!sub || x.m));
  return [1 + q.filter(x => x[k] > d[k]).length, q.length];
};

const rkh = ([a, b], t) => `<span class="rk">#${a} of ${b}${t || ''}</span>`;
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);

function showCard(name) {
  const d = D.find(x => x.n === name);
  if (!d) return;

  sel = name;
  const c = EC[d.e] || '#8da0cc';
  const rr = rkl('r', d);
  const jr = rkl('l', d);
  const pp = rkl('p', d);
  const ee = d.en != null ? rkl('en', d) : null;
  const uu = d.u != null ? rkl('u', d) : null;
  const gl = jr[0] - rr[0];
  const gp = pp[0] - rr[0];
  const st = d.t >= 6 ? 'Top tier today' : d.t >= 4 ? 'Playable today' : 'Below T1.5 today';

  $('#card').className = 'card on';
  $('#card').innerHTML = `
    <div>
      <div class="ic" style="background:${c}">
        ${ini(d.n)}${d.id ? `<img alt="" src="${ICON(d.id)}" onerror="this.remove()">` : ''}
      </div>
    </div>
    <div class="ct">
      <h3>${d.n}</h3>
      <span class="mut">${d.e}, ${d.pa}. Debuted in version ${d.v.replace('v', '')}</span>
      <div>
        ${d.m ? '<span class="bd">Main push (provisional)</span>' : ''}<span class="bd g">${st}</span>${d.s === 'Y' ? '<span class="bd g">Shared debut banner</span>' : ''}
      </div>

      <div class="cs">
        <h4>Debut banner (Japan estimate)</h4>
        <div class="cg">
          <div>
            <b>¥${d.r.toFixed(2)}B</b>
            <small>debut revenue</small>
            ${rkh(rr, ' limited units')}${d.m ? rkh(rkl('r', d, 1), ' main pushes') : ''}
          </div>
          <div>
            <b>¥${Math.round(d.r * 1000 / d.bl)}M</b>
            <small>per banner day, over ${d.bl} days</small>
          </div>
          <div>
            <b>¥${d.tr.toFixed(2)}B</b>
            <small>all banners, ${d.rr} rerun${d.rr === 1 ? '' : 's'}</small>
          </div>
        </div>
        ${d.s === 'Y' ? `<small class="mut">Revenue was split equally with ${d.c}.</small>` : ''}
      </div>

      <div class="cs">
        <h4>Popularity (promotional post likes)</h4>
        <div class="cg">
          <div>
            <b>${d.l}K</b>
            <small>JP likes</small>
            ${rkh(jr, ' limited units')}
          </div>
          <div>
            <b>${d.en != null ? d.en + 'K' : '–'}</b>
            <small>EN likes</small>
            ${ee ? rkh(ee) : ''}
          </div>
          <div>
            <b>${sg(gl)}</b>
            <small>places: likes rank vs revenue rank${gl > 0 ? ', earns more than its likes suggest' : gl < 0 ? ', earns less than its likes suggest' : ''}</small>
          </div>
        </div>
      </div>

      <div class="cs">
        <h4>Strength today (Prydwen, within role)</h4>
        <div class="cg">
          <div><b>${d.tm}</b><small>Memory of Chaos</small></div>
          <div><b>${d.tp}</b><small>Pure Fiction</small></div>
          <div><b>${d.ta}</b><small>Apocalyptic Shadow</small></div>
          <div>
            <b>${d.p}</b>
            <small>performance index</small>
            ${rkh(pp, ' limited units')}
          </div>
          <div>
            <b>${d.u != null ? (d.u * 100).toFixed(1) + '%' : '–'}</b>
            <small>average usage</small>
            ${uu ? rkh(uu) : ''}
          </div>
          <div>
            <b>${sg(gp)}</b>
            <small>places: performance rank vs revenue rank</small>
          </div>
        </div>
      </div>

      <div class="cs">
        <h4>Timeline</h4>
        <div class="cg">
          <div><b>${d.d}</b><small>debut banner start</small></div>
          <div><b>${d.a}</b><small>patches since debut</small></div>
        </div>
      </div>

      <small class="mut">Revenue is a Japan-only estimate. Ranks compare the ${D.length} limited units. Gaps use those ranks, so they can differ slightly from the workbook.</small>
    </div>
  `;

  fixImgs($('#card'));
}

$('#tb').addEventListener('click', e => {
  const t = e.target.closest('tr');
  if (!t || !t.dataset.n) return;
  showCard(t.dataset.n);
  draw();
  $('#card').scrollIntoView({ block: 'center' });
});

const probe = new Image();
probe.onerror = () => {
  $('#icn').hidden = false;
};
probe.src = ICON(1102);

['key', 'tm', 'solo', 'nm', 'ic'].forEach(i => $('#' + i).addEventListener('change', draw));

// cohorts
$('#coh').innerHTML = [[0, 5], [6, 10], [11, 15], [16, 20], [21, 31]].map(([a, b]) => {
  const g = D.filter(d => d.a >= a && d.a <= b);
  const t = g.filter(d => d.t >= 6).length;
  const pl = g.filter(d => d.t >= 4).length;
  const pc = v => Math.round(100 * v / g.length);

  return `
    <div class="row">
      <div>${b > 30 ? a + '+' : a + '–' + b} <span class="mut">(${g.length})</span></div>
      <div>
        <div class="bar" style="width:${pc(t)}%"></div>
        <div class="bar b2" style="width:${pc(pl)}%"></div>
        <span class="mut" style="font-size:13px">${pc(t)}% top tier, ${pc(pl)}% playable</span>
      </div>
    </div>
  `;
}).join('');

// model
$('#mod').innerHTML = [
  ['Debuted longer ago', 0.70, '< 0.001'],
  ['Main push (provisional)', 0.52, '< 0.001'],
  ['Performance index', 0.40, '0.003'],
  ['JP likes', 0.08, '0.49']
].map(([n, b, p]) => `
  <div class="row" style="grid-template-columns:150px 1fr">
    <div>${n}</div>
    <div>
      <div class="bar" style="width:${b / 0.7 * 100}%;${b < 0.1 ? 'background:var(--line)' : ''}"></div>
      <span class="mut" style="font-size:13px">β = ${b.toFixed(2)}, p ${p.startsWith('<') ? p : '= ' + p}</span>
    </div>
  </div>
`).join('');

// table
const cols = [
  ['n', 'Character'],
  ['a', 'Patches ago'],
  ['r', 'Revenue ¥B'],
  ['l', 'JP likes (K)'],
  ['p', 'Performance'],
  ['m', 'Main push']
];

let sk = 'r';
let sd = -1;

$('#th').innerHTML = cols.map(c => `<th data-k="${c[0]}">${c[1]}</th>`).join('');

$('#th').addEventListener('click', e => {
  const k = e.target.dataset.k;
  if (!k) return;
  sd = k === sk ? -sd : (k === 'n' ? 1 : -1);
  sk = k;
  tab();
});

$('#q').addEventListener('input', tab);

function tab() {
  const q = $('#q').value.toLowerCase();
  const v = D
    .filter(d => d.n.toLowerCase().includes(q))
    .sort((a, b) => (a[sk] > b[sk] ? 1 : a[sk] < b[sk] ? -1 : 0) * sd);

  $('#cnt').textContent = v.length + ' characters';
  $('#tb').innerHTML = v.map(d => `
    <tr data-n="${d.n}" style="cursor:pointer" class="${d.m ? 'm' : ''}">
      <td>${d.n}</td>
      <td>${d.a}</td>
      <td>${d.r.toFixed(2)}</td>
      <td>${d.l}</td>
      <td>${d.p}</td>
      <td>${d.m ? 'Yes' : ''}</td>
    </tr>
  `).join('');
}

showCard('Acheron');
draw();
tab();
