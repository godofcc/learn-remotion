export const KEYFRAME_YEARS = [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025] as const;

export type Country = {
  code: string;
  flag: string;
  name: string;
  values: number[];
};

export const COUNTRIES: Country[] = [
  {
    code: "US",
    flag: "🇺🇸",
    name: "United States",
    values: [5963, 7640, 10250, 13036, 14992, 18238, 21060, 27360],
  },
  {
    code: "CN",
    flag: "🇨🇳",
    name: "China",
    values: [360, 734, 1211, 2286, 6087, 11226, 14688, 19370],
  },
  {
    code: "JP",
    flag: "🇯🇵",
    name: "Japan",
    values: [3133, 5449, 4888, 4831, 5759, 4444, 5040, 4210],
  },
  {
    code: "DE",
    flag: "🇩🇪",
    name: "Germany",
    values: [1764, 2591, 1942, 2843, 3399, 3357, 3889, 4456],
  },
  {
    code: "IN",
    flag: "🇮🇳",
    name: "India",
    values: [320, 366, 468, 820, 1675, 2103, 2667, 3737],
  },
  {
    code: "GB",
    flag: "🇬🇧",
    name: "United Kingdom",
    values: [1093, 1235, 1665, 2538, 2491, 2928, 2764, 3340],
  },
  {
    code: "FR",
    flag: "🇫🇷",
    name: "France",
    values: [1275, 1607, 1366, 2196, 2647, 2439, 2640, 3050],
  },
  {
    code: "BR",
    flag: "🇧🇷",
    name: "Brazil",
    values: [462, 786, 655, 892, 2209, 1802, 1476, 2173],
  },
];