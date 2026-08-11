/* FlexReport — dados ilustrativos GRCh38/HG38 (protótipo) */
window.FR = window.FR || {};

FR.CHROM_ORDER = [
  "1","2","3","4","5","6","7","8","9","10","11","12",
  "13","14","15","16","17","18","19","20","21","22","X","Y"
];

/** Comprimentos aproximados GRCh38 (bp) */
FR.CHROM_LENGTH = {
  "1": 248956422, "2": 242193529, "3": 198295559, "4": 190214555,
  "5": 181538259, "6": 170805979, "7": 159345973, "8": 145138636,
  "9": 138394717, "10": 133797422, "11": 135086622, "12": 133275309,
  "13": 114364328, "14": 107043718, "15": 101991189, "16": 90338345,
  "17": 83257441, "18": 80373285, "19": 58617616, "20": 64444167,
  "21": 46709983, "22": 50818468, "X": 156040895, "Y": 57227415
};

/**
 * Bandas citogenéticas simplificadas (start, end, name, stain).
 * stain: gneg | gpos25 | gpos50 | gpos75 | gpos100 | acen | stalk | gvar
 */
FR.CYTOBANDS = {
  "1": [
    [0, 2300000, "p36.33", "gneg"], [2300000, 5400000, "p36.32", "gpos25"],
    [5400000, 7200000, "p36.31", "gneg"], [7200000, 9200000, "p36.23", "gpos25"],
    [9200000, 12700000, "p36.22", "gneg"], [12700000, 16200000, "p36.21", "gpos50"],
    [16200000, 20400000, "p36.13", "gneg"], [20400000, 23900000, "p36.12", "gpos25"],
    [23900000, 28000000, "p36.11", "gneg"], [28000000, 30200000, "p35.3", "gpos25"],
    [30200000, 32400000, "p35.2", "gneg"], [32400000, 34600000, "p35.1", "gpos25"],
    [34600000, 44100000, "p34.3", "gneg"], [44100000, 50700000, "p34.2", "gpos50"],
    [50700000, 56100000, "p34.1", "gneg"], [56100000, 59000000, "p33", "gpos75"],
    [59000000, 69000000, "p32.3", "gneg"], [69000000, 84900000, "p32.2", "gpos50"],
    [84900000, 88400000, "p32.1", "gneg"], [88400000, 92000000, "p31.3", "gpos50"],
    [92000000, 94500000, "p31.2", "gneg"], [94500000, 99500000, "p31.1", "gpos100"],
    [99500000, 102400000, "p22.3", "gneg"], [102400000, 107200000, "p22.2", "gpos50"],
    [107200000, 111800000, "p22.1", "gneg"], [111800000, 116100000, "p21.3", "gpos50"],
    [116100000, 117800000, "p21.2", "gneg"], [117800000, 120700000, "p21.1", "gpos100"],
    [120700000, 121700000, "p13.3", "gneg"], [121700000, 123900000, "p13.2", "gpos50"],
    [123900000, 125100000, "p13.1", "gneg"], [125100000, 143200000, "p12", "gpos50"],
    [143200000, 147500000, "p11.2", "gneg"], [121500000, 123400000, "p11.1", "acen"],
    [123400000, 125100000, "q11", "acen"], [125100000, 143200000, "q12", "gvar"],
    [143200000, 147500000, "q21.1", "gneg"], [147500000, 150600000, "q21.2", "gpos50"],
    [150600000, 155000000, "q21.3", "gneg"], [155000000, 156500000, "q22", "gpos50"],
    [155000000, 156500000, "q23.1", "gneg"], [156500000, 159000000, "q23.2", "gpos25"],
    [159000000, 160500000, "q23.3", "gneg"], [160500000, 165500000, "q24.1", "gpos50"],
    [165500000, 167500000, "q24.2", "gneg"], [167500000, 172000000, "q24.3", "gpos75"],
    [172000000, 176000000, "q25.1", "gneg"], [176000000, 180500000, "q25.2", "gpos50"],
    [180500000, 185800000, "q25.3", "gneg"], [185800000, 191500000, "q31.1", "gpos100"],
    [191500000, 193800000, "q31.2", "gneg"], [193800000, 198700000, "q31.3", "gpos100"],
    [198700000, 207100000, "q32.1", "gneg"], [207100000, 211500000, "q32.2", "gpos50"],
    [211500000, 214500000, "q32.3", "gneg"], [214500000, 223100000, "q41", "gpos100"],
    [223100000, 224300000, "q42.11", "gneg"], [224300000, 226100000, "q42.12", "gpos25"],
    [226100000, 229500000, "q42.13", "gneg"], [229500000, 234600000, "q42.2", "gpos50"],
    [234600000, 236500000, "q42.3", "gneg"], [236500000, 243700000, "q43", "gpos75"],
    [243700000, 248956422, "q44", "gneg"]
  ],
  "2": [
    [0, 4400000, "p25.3", "gneg"], [4400000, 6900000, "p25.2", "gpos50"],
    [6900000, 12100000, "p25.1", "gneg"], [12100000, 16700000, "p24.3", "gpos75"],
    [16700000, 19200000, "p24.2", "gneg"], [19200000, 24000000, "p24.1", "gpos75"],
    [24000000, 27900000, "p23.3", "gneg"], [27900000, 30000000, "p23.2", "gpos25"],
    [30000000, 35500000, "p23.1", "gneg"], [35500000, 41600000, "p22.3", "gpos50"],
    [41600000, 47600000, "p22.2", "gneg"], [47600000, 52700000, "p22.1", "gpos50"],
    [52700000, 55000000, "p21", "gneg"], [55000000, 64000000, "p16.3", "gpos100"],
    [64000000, 70000000, "p16.2", "gneg"], [70000000, 73900000, "p16.1", "gpos100"],
    [73900000, 79900000, "p15", "gneg"], [79900000, 84900000, "p14", "gpos50"],
    [84900000, 88600000, "p13.3", "gneg"], [88600000, 92200000, "p13.2", "gpos50"],
    [92200000, 94000000, "p13.1", "gneg"], [94000000, 95000000, "p12", "gpos75"],
    [95000000, 96800000, "p11.2", "gneg"], [96800000, 93300000, "p11.1", "acen"],
    [93300000, 96800000, "q11.1", "acen"], [96800000, 102100000, "q11.2", "gneg"],
    [102100000, 106700000, "q12.1", "gpos50"], [106700000, 109600000, "q12.2", "gneg"],
    [109600000, 113200000, "q12.3", "gpos75"], [113200000, 118700000, "q13", "gneg"],
    [118700000, 122400000, "q14.1", "gpos50"], [122400000, 129800000, "q14.2", "gneg"],
    [129800000, 133500000, "q14.3", "gpos50"], [133500000, 138900000, "q21.1", "gneg"],
    [138900000, 142200000, "q21.2", "gpos50"], [142200000, 148000000, "q21.3", "gneg"],
    [148000000, 150300000, "q22.1", "gpos25"], [150300000, 155200000, "q22.2", "gneg"],
    [155200000, 160300000, "q22.3", "gpos75"], [160300000, 165500000, "q23.1", "gneg"],
    [165500000, 169600000, "q23.2", "gpos50"], [169600000, 178000000, "q23.3", "gneg"],
    [178000000, 186000000, "q24.1", "gpos75"], [186000000, 191200000, "q24.2", "gneg"],
    [191200000, 197400000, "q24.3", "gpos75"], [197400000, 203300000, "q31.1", "gneg"],
    [203300000, 208200000, "q31.2", "gpos50"], [208200000, 215300000, "q31.3", "gneg"],
    [215300000, 221500000, "q32.1", "gpos75"], [221500000, 225200000, "q32.2", "gneg"],
    [225200000, 230100000, "q32.3", "gpos75"], [230100000, 235600000, "q33.1", "gneg"],
    [235600000, 237300000, "q33.2", "gpos50"], [237300000, 242193529, "q37.3", "gneg"]
  ],
  "7": [
    [0, 2800000, "p22.3", "gneg"], [2800000, 4500000, "p22.2", "gpos50"],
    [4500000, 7300000, "p22.1", "gneg"], [7300000, 15800000, "p21.3", "gpos100"],
    [15800000, 20900000, "p21.2", "gneg"], [20900000, 25500000, "p21.1", "gpos100"],
    [25500000, 28000000, "p15.3", "gneg"], [28000000, 28800000, "p15.2", "gpos50"],
    [28800000, 35000000, "p15.1", "gneg"], [35000000, 37200000, "p14.3", "gpos75"],
    [37200000, 43300000, "p14.2", "gneg"], [43300000, 45400000, "p14.1", "gpos50"],
    [45400000, 48600000, "p13", "gneg"], [48600000, 50500000, "p12.3", "gpos75"],
    [50500000, 54000000, "p12.2", "gneg"], [54000000, 58000000, "p12.1", "gpos75"],
    [58000000, 59900000, "p11.2", "gneg"], [59900000, 60100000, "p11.1", "acen"],
    [60100000, 61000000, "q11.1", "acen"], [61000000, 67000000, "q11.21", "gneg"],
    [67000000, 72200000, "q11.22", "gpos50"], [72200000, 77500000, "q11.23", "gneg"],
    [77500000, 86400000, "q21.11", "gpos100"], [86400000, 88500000, "q21.12", "gneg"],
    [88500000, 91500000, "q21.13", "gpos75"], [91500000, 98000000, "q21.2", "gneg"],
    [98000000, 104000000, "q21.3", "gpos100"], [104000000, 107400000, "q22.1", "gneg"],
    [107400000, 114600000, "q22.2", "gpos50"], [114600000, 117400000, "q22.3", "gneg"],
    [117400000, 121100000, "q31.1", "gpos75"], [121100000, 124000000, "q31.2", "gneg"],
    [124000000, 127600000, "q31.31", "gpos75"], [127600000, 129500000, "q31.32", "gneg"],
    [129500000, 132600000, "q31.33", "gpos75"], [132600000, 138100000, "q32.1", "gneg"],
    [138100000, 143100000, "q32.2", "gpos25"], [143100000, 147900000, "q32.3", "gneg"],
    [147900000, 152600000, "q33", "gpos50"], [152600000, 155100000, "q34", "gneg"],
    [155100000, 159345973, "q36.3", "gpos50"]
  ],
  "9": [
    [0, 2200000, "p24.3", "gneg"], [2200000, 4600000, "p24.2", "gpos50"],
    [4600000, 9000000, "p24.1", "gneg"], [9000000, 14200000, "p23", "gpos75"],
    [14200000, 16600000, "p22.3", "gneg"], [16600000, 18500000, "p22.2", "gpos25"],
    [18500000, 19900000, "p22.1", "gneg"], [19900000, 25600000, "p21.3", "gpos100"],
    [25600000, 28000000, "p21.2", "gneg"], [28000000, 33200000, "p21.1", "gpos100"],
    [33200000, 36300000, "p13.3", "gneg"], [36300000, 37900000, "p13.2", "gpos25"],
    [37900000, 39000000, "p13.1", "gneg"], [39000000, 40000000, "p12", "gpos50"],
    [40000000, 43000000, "p11.2", "gneg"], [43000000, 49000000, "p11.1", "acen"],
    [49000000, 50700000, "q12", "gvar"], [50700000, 66000000, "q13", "gpos25"],
    [66000000, 68700000, "q21.11", "gneg"], [68700000, 72200000, "q21.12", "gpos25"],
    [72200000, 77500000, "q21.13", "gneg"], [77500000, 80400000, "q21.2", "gpos50"],
    [80400000, 86300000, "q21.31", "gneg"], [86300000, 90100000, "q21.32", "gpos50"],
    [90100000, 91800000, "q21.33", "gneg"], [91800000, 93900000, "q22.1", "gpos50"],
    [93900000, 99700000, "q22.2", "gneg"], [99700000, 106300000, "q22.31", "gpos75"],
    [106300000, 111300000, "q22.32", "gneg"], [111300000, 115000000, "q22.33", "gpos50"],
    [115000000, 117700000, "q31.1", "gneg"], [117700000, 122500000, "q31.2", "gpos50"],
    [122500000, 128300000, "q31.3", "gneg"], [128300000, 130600000, "q32", "gpos50"],
    [130600000, 135500000, "q33.1", "gneg"], [135500000, 138394717, "q34.3", "gneg"]
  ],
  "11": [
    [0, 2800000, "p15.5", "gneg"], [2800000, 10700000, "p15.4", "gpos50"],
    [10700000, 12700000, "p15.3", "gneg"], [12700000, 16200000, "p15.2", "gpos50"],
    [16200000, 21700000, "p15.1", "gneg"], [21700000, 26100000, "p14.3", "gpos100"],
    [26100000, 27200000, "p14.2", "gneg"], [27200000, 31000000, "p14.1", "gpos75"],
    [31000000, 36400000, "p13", "gneg"], [36400000, 43500000, "p12", "gpos100"],
    [43500000, 48800000, "p11.2", "gneg"], [48800000, 51600000, "p11.12", "gpos75"],
    [51600000, 53400000, "p11.11", "acen"], [53400000, 55700000, "q11", "acen"],
    [55700000, 59900000, "q12.1", "gneg"], [59900000, 61700000, "q12.2", "gpos75"],
    [61700000, 63400000, "q12.3", "gneg"], [63400000, 65900000, "q13.1", "gpos50"],
    [65900000, 70500000, "q13.2", "gneg"], [70500000, 75300000, "q13.3", "gpos50"],
    [75300000, 77400000, "q13.4", "gneg"], [77400000, 85900000, "q13.5", "gpos50"],
    [85900000, 88600000, "q14.1", "gneg"], [88600000, 93000000, "q14.2", "gpos50"],
    [93000000, 97400000, "q14.3", "gneg"], [97400000, 102100000, "q21", "gpos100"],
    [102100000, 110600000, "q22.1", "gneg"], [110600000, 112500000, "q22.2", "gpos50"],
    [112500000, 115100000, "q22.3", "gneg"], [115100000, 120700000, "q23.1", "gpos100"],
    [120700000, 123500000, "q23.2", "gneg"], [123500000, 129500000, "q23.3", "gpos100"],
    [129500000, 130800000, "q24.1", "gneg"], [130800000, 135086622, "q25", "gpos50"]
  ],
  "13": [
    [0, 4500000, "p13", "stalk"], [4500000, 10000000, "p12", "gvar"],
    [10000000, 16500000, "p11.2", "stalk"], [16500000, 18000000, "p11.1", "acen"],
    [18000000, 18300000, "q11", "acen"], [18300000, 27800000, "q12.11", "gneg"],
    [27800000, 32200000, "q12.12", "gpos50"], [32200000, 34000000, "q12.13", "gneg"],
    [34000000, 40100000, "q12.2", "gpos25"], [40100000, 45300000, "q12.3", "gneg"],
    [45300000, 51400000, "q13.1", "gpos50"], [51400000, 55300000, "q13.2", "gneg"],
    [55300000, 59600000, "q13.3", "gpos50"], [59600000, 62300000, "q14.11", "gneg"],
    [62300000, 65700000, "q14.12", "gpos50"], [65700000, 68600000, "q14.13", "gneg"],
    [68600000, 73300000, "q14.2", "gpos50"], [73300000, 77200000, "q14.3", "gneg"],
    [77200000, 79000000, "q21.1", "gpos100"], [79000000, 87700000, "q21.2", "gneg"],
    [87700000, 95000000, "q21.31", "gpos100"], [95000000, 98200000, "q21.32", "gneg"],
    [98200000, 100500000, "q21.33", "gpos75"], [100500000, 104800000, "q22.1", "gneg"],
    [104800000, 107000000, "q22.2", "gpos50"], [107000000, 110300000, "q22.3", "gneg"],
    [110300000, 114364328, "q34", "gpos50"]
  ],
  "17": [
    [0, 3400000, "p13.3", "gneg"], [3400000, 6500000, "p13.2", "gpos50"],
    [6500000, 10700000, "p13.1", "gneg"], [10700000, 16000000, "p12", "gpos75"],
    [16000000, 22200000, "p11.2", "gneg"], [22200000, 24000000, "p11.1", "acen"],
    [24000000, 26000000, "q11.1", "acen"], [26000000, 31800000, "q11.2", "gneg"],
    [31800000, 38100000, "q12", "gpos50"], [38100000, 42100000, "q21.1", "gneg"],
    [42100000, 44900000, "q21.2", "gpos50"], [44900000, 50200000, "q21.31", "gneg"],
    [50200000, 54600000, "q21.32", "gpos50"], [54600000, 57100000, "q21.33", "gneg"],
    [57100000, 62600000, "q22", "gpos50"], [62600000, 68000000, "q23.1", "gneg"],
    [68000000, 70900000, "q23.2", "gpos75"], [70900000, 74900000, "q23.3", "gneg"],
    [74900000, 77600000, "q24.1", "gpos50"], [77600000, 80000000, "q24.2", "gneg"],
    [80000000, 83257441, "q25.3", "gpos50"]
  ],
  "19": [
    [0, 3000000, "p13.3", "gneg"], [3000000, 6900000, "p13.2", "gpos25"],
    [6900000, 14000000, "p13.12", "gneg"], [14000000, 20000000, "p13.11", "gpos50"],
    [20000000, 24400000, "p12", "gvar"], [24400000, 26500000, "p11", "acen"],
    [26500000, 27600000, "q11", "acen"], [27600000, 32400000, "q12", "gvar"],
    [32400000, 35500000, "q13.11", "gneg"], [35500000, 38700000, "q13.12", "gpos25"],
    [38700000, 43400000, "q13.13", "gneg"], [43400000, 45200000, "q13.2", "gpos25"],
    [45200000, 51200000, "q13.31", "gneg"], [51200000, 53600000, "q13.32", "gpos50"],
    [53600000, 56300000, "q13.33", "gneg"], [56300000, 58617616, "q13.43", "gpos25"]
  ],
  "22": [
    [0, 4300000, "p13", "stalk"], [4300000, 9400000, "p12", "gvar"],
    [9400000, 12200000, "p11.2", "stalk"], [12200000, 15000000, "p11.1", "acen"],
    [15000000, 17400000, "q11.1", "acen"], [17400000, 21700000, "q11.21", "gneg"],
    [21700000, 23900000, "q11.22", "gpos25"], [23900000, 25900000, "q11.23", "gneg"],
    [25900000, 29600000, "q12.1", "gpos50"], [29600000, 32200000, "q12.2", "gneg"],
    [32200000, 37600000, "q12.3", "gpos50"], [37600000, 41000000, "q13.1", "gneg"],
    [41000000, 44200000, "q13.2", "gpos50"], [44200000, 48400000, "q13.31", "gneg"],
    [48400000, 49400000, "q13.32", "gpos50"], [49400000, 50818468, "q13.33", "gneg"]
  ],
  "X": [
    [0, 4300000, "p22.33", "gneg"], [4300000, 6000000, "p22.32", "gpos50"],
    [6000000, 9500000, "p22.31", "gneg"], [9500000, 17300000, "p22.2", "gpos50"],
    [17300000, 19200000, "p22.13", "gneg"], [19200000, 22000000, "p22.12", "gpos50"],
    [22000000, 24900000, "p22.11", "gneg"], [24900000, 29400000, "p21.3", "gpos100"],
    [29400000, 31500000, "p21.2", "gneg"], [31500000, 37800000, "p21.1", "gpos100"],
    [37800000, 42500000, "p11.4", "gneg"], [42500000, 47600000, "p11.3", "gpos75"],
    [47600000, 52400000, "p11.23", "gneg"], [52400000, 58500000, "p11.22", "gpos50"],
    [58500000, 62000000, "p11.21", "gneg"], [62000000, 61000000, "p11.1", "acen"],
    [61000000, 66000000, "q11.1", "acen"], [66000000, 72000000, "q12", "gpos50"],
    [72000000, 76800000, "q13.1", "gneg"], [76800000, 85400000, "q13.2", "gpos50"],
    [85400000, 92000000, "q13.3", "gneg"], [92000000, 97500000, "q21.1", "gpos100"],
    [97500000, 103300000, "q21.2", "gneg"], [103300000, 109600000, "q21.31", "gpos100"],
    [109600000, 117500000, "q21.32", "gneg"], [117500000, 121500000, "q21.33", "gpos75"],
    [121500000, 129500000, "q22.1", "gneg"], [129500000, 135500000, "q22.2", "gpos50"],
    [135500000, 139500000, "q22.3", "gneg"], [139500000, 147500000, "q23", "gpos75"],
    [147500000, 154500000, "q24", "gneg"], [154500000, 156040895, "q28", "gpos50"]
  ]
};

/** Gera bandas sintéticas para cromossomos sem detalhe completo */
FR.ensureBands = function (chr) {
  if (FR.CYTOBANDS[chr] && FR.CYTOBANDS[chr].length) return FR.CYTOBANDS[chr];
  const len = FR.CHROM_LENGTH[chr];
  const cen = Math.floor(len * 0.42);
  const stains = ["gneg", "gpos25", "gneg", "gpos50", "gneg", "gpos75", "gneg", "gpos100"];
  const bands = [];
  let pos = 0;
  let i = 0;
  while (pos < cen - len * 0.02) {
    const end = Math.min(cen - Math.floor(len * 0.02), pos + Math.floor(len / 14));
    bands.push([pos, end, `p${14 - i}`, stains[i % stains.length]]);
    pos = end;
    i++;
  }
  bands.push([pos, cen, "p11.1", "acen"]);
  bands.push([cen, cen + Math.floor(len * 0.02), "q11.1", "acen"]);
  pos = cen + Math.floor(len * 0.02);
  i = 0;
  while (pos < len) {
    const end = Math.min(len, pos + Math.floor(len / 12));
    bands.push([pos, end, `q${i + 12}`, stains[i % stains.length]]);
    pos = end;
    i++;
  }
  FR.CYTOBANDS[chr] = bands;
  return bands;
};

FR.bandAt = function (chr, position) {
  const bands = FR.ensureBands(chr);
  for (const [start, end, name, stain] of bands) {
    if (position >= start && position < end) {
      return { name: `${chr}${name}`, stain, start, end };
    }
  }
  const last = bands[bands.length - 1];
  return { name: `${chr}${last[2]}`, stain: last[3], start: last[0], end: last[1] };
};

FR.PANELS = {
  cardio: ["MYH7", "MYBPC3", "TNNT2", "TNNI3", "TPM1", "LMNA", "SCN5A", "PKP2", "DSP", "DSG2", "RYR2", "TTN"],
  onco: ["BRCA1", "BRCA2", "TP53", "PTEN", "PALB2", "CHEK2", "ATM", "MLH1", "MSH2", "APC", "MUTYH", "CDH1"],
  neuro: ["SCN1A", "SCN2A", "KCNQ2", "CDKL5", "MECP2", "STXBP1", "PCDH19", "CACNA1A", "GRIN2A", "TSC1", "TSC2", "NF1"],
  custom: ["BRCA1", "MYH7", "SCN1A", "LDLR"]
};

FR.GENE_CATALOG = [
  "BRCA1","BRCA2","TP53","PTEN","PALB2","CHEK2","ATM","MLH1","MSH2","APC","MUTYH","CDH1",
  "MYH7","MYBPC3","TNNT2","TNNI3","TPM1","LMNA","SCN5A","PKP2","DSP","DSG2","RYR2","TTN",
  "SCN1A","SCN2A","KCNQ2","CDKL5","MECP2","STXBP1","PCDH19","CACNA1A","GRIN2A","TSC1","TSC2","NF1",
  "LDLR","APOB","PCSK9","HBB","CFTR","FBN1","COL3A1","SMAD3"
];

/**
 * Variantes demo — coordenadas ilustrativas GRCh38
 * class: P | LP | VUS | LB | B
 */
FR.VARIANTS = [
  {
    id: "var-001",
    gene: "BRCA1",
    transcript: "NM_007294.4",
    hgvs_c: "c.5266dupC",
    hgvs_p: "p.Gln1756ProfsTer74",
    chr: "17",
    pos: 43057051,
    ref: "G",
    alt: "GC",
    zygosity: "Heterozigota",
    consequence: "frameshift",
    class: "P",
    acmg: ["PVS1", "PM2", "PP5"],
    inheritance: "AD",
    depth: 142,
    vaf: 0.48,
    diseases: [
      { name: "Câncer de mama hereditário", omim: "604370" },
      { name: "Câncer de ovário hereditário", omim: "113705" }
    ],
    phenotypes: [
      { id: "HP:0003002", label: "Breast carcinoma" },
      { id: "HP:0100615", label: "Ovarian neoplasm" },
      { id: "HP:0002861", label: "Melanoma" }
    ],
    clinvar: "Pathogenic",
    gnomad: "ausente / ultrarraro"
  },
  {
    id: "var-002",
    gene: "BRCA2",
    transcript: "NM_000059.4",
    hgvs_c: "c.9976A>T",
    hgvs_p: "p.Lys3326Ter",
    chr: "13",
    pos: 32398489,
    ref: "A",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "stop gained",
    class: "LB",
    acmg: ["BS1", "BP6"],
    inheritance: "AD",
    depth: 118,
    vaf: 0.51,
    diseases: [
      { name: "Susceptibilidade a neoplasias (baixa penetrância / risco residual)", omim: "612555" }
    ],
    phenotypes: [
      { id: "HP:0003002", label: "Breast carcinoma" }
    ],
    clinvar: "Benign / Likely benign",
    gnomad: "0.8% AF (EUR)"
  },
  {
    id: "var-003",
    gene: "TP53",
    transcript: "NM_000546.6",
    hgvs_c: "c.743G>A",
    hgvs_p: "p.Arg248Gln",
    chr: "17",
    pos: 7674220,
    ref: "C",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "P",
    acmg: ["PS3", "PM1", "PM2", "PP2", "PP5"],
    inheritance: "AD",
    depth: 96,
    vaf: 0.46,
    diseases: [
      { name: "Síndrome de Li-Fraumeni", omim: "151623" }
    ],
    phenotypes: [
      { id: "HP:0002664", label: "Neoplasm" },
      { id: "HP:0002896", label: "Neoplasm of the liver" },
      { id: "HP:0002667", label: "Osteosarcoma" },
      { id: "HP:0012125", label: "Prostate cancer" }
    ],
    clinvar: "Pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-004",
    gene: "MYH7",
    transcript: "NM_000257.4",
    hgvs_c: "c.1988G>A",
    hgvs_p: "p.Arg663His",
    chr: "14",
    pos: 23429278,
    ref: "C",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "LP",
    acmg: ["PS4", "PM1", "PM2", "PP3"],
    inheritance: "AD",
    depth: 204,
    vaf: 0.49,
    diseases: [
      { name: "Cardiomiopatia hipertrófica", omim: "192600" },
      { name: "Cardiomiopatia dilatada 1S", omim: "613426" }
    ],
    phenotypes: [
      { id: "HP:0001639", label: "Hypertrophic cardiomyopathy" },
      { id: "HP:0001644", label: "Dilated cardiomyopathy" },
      { id: "HP:0001688", label: "Sinus bradycardia" },
      { id: "HP:0011712", label: "Left ventricular noncompaction" }
    ],
    clinvar: "Likely pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-005",
    gene: "MYBPC3",
    transcript: "NM_000256.3",
    hgvs_c: "c.1504C>T",
    hgvs_p: "p.Arg502Trp",
    chr: "11",
    pos: 47350074,
    ref: "G",
    alt: "A",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "P",
    acmg: ["PS4", "PM1", "PM5", "PP3"],
    inheritance: "AD",
    depth: 167,
    vaf: 0.47,
    diseases: [
      { name: "Cardiomiopatia hipertrófica 4", omim: "115197" }
    ],
    phenotypes: [
      { id: "HP:0001639", label: "Hypertrophic cardiomyopathy" },
      { id: "HP:0001640", label: "Cardiomegaly" },
      { id: "HP:0005110", label: "Atrial fibrillation" }
    ],
    clinvar: "Pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-006",
    gene: "SCN5A",
    transcript: "NM_198056.2",
    hgvs_c: "c.5350G>A",
    hgvs_p: "p.Glu1784Lys",
    chr: "3",
    pos: 38550338,
    ref: "C",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "LP",
    acmg: ["PS3", "PM1", "PP3"],
    inheritance: "AD",
    depth: 133,
    vaf: 0.44,
    diseases: [
      { name: "Síndrome do QT longo 3", omim: "603830" },
      { name: "Síndrome de Brugada 1", omim: "601144" }
    ],
    phenotypes: [
      { id: "HP:0001663", label: "Ventricular fibrillation" },
      { id: "HP:0001657", label: "Prolonged QT interval" },
      { id: "HP:0011712", label: "Left ventricular noncompaction" },
      { id: "HP:0004756", label: "Ventricular tachycardia" }
    ],
    clinvar: "Likely pathogenic",
    gnomad: "ultrarraro"
  },
  {
    id: "var-007",
    gene: "LMNA",
    transcript: "NM_170707.4",
    hgvs_c: "c.1129C>T",
    hgvs_p: "p.Arg377Cys",
    chr: "1",
    pos: 156136155,
    ref: "C",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "VUS",
    acmg: ["PM2", "PP3"],
    inheritance: "AD",
    depth: 121,
    vaf: 0.50,
    diseases: [
      { name: "Emery-Dreifuss / laminopatia cardíaca (possível)", omim: "181350" }
    ],
    phenotypes: [
      { id: "HP:0001644", label: "Dilated cardiomyopathy" },
      { id: "HP:0001678", label: "Atrioventricular block" },
      { id: "HP:0003701", label: "Proximal muscle weakness" }
    ],
    clinvar: "Uncertain significance",
    gnomad: "ausente"
  },
  {
    id: "var-008",
    gene: "SCN1A",
    transcript: "NM_001165963.4",
    hgvs_c: "c.3788A>G",
    hgvs_p: "p.Glu1263Gly",
    chr: "2",
    pos: 166848824,
    ref: "T",
    alt: "C",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "LP",
    acmg: ["PS2", "PM2", "PP3"],
    inheritance: "AD",
    depth: 88,
    vaf: 0.42,
    diseases: [
      { name: "Síndrome de Dravet", omim: "607208" },
      { name: "Epilepsia generalizada com crises febris plus", omim: "604403" }
    ],
    phenotypes: [
      { id: "HP:0001250", label: "Seizure" },
      { id: "HP:0002373", label: "Febrile seizure" },
      { id: "HP:0002123", label: "Generalized myoclonic seizure" },
      { id: "HP:0001249", label: "Intellectual disability" }
    ],
    clinvar: "Likely pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-009",
    gene: "MECP2",
    transcript: "NM_004992.4",
    hgvs_c: "c.473C>T",
    hgvs_p: "p.Thr158Met",
    chr: "X",
    pos: 154031022,
    ref: "G",
    alt: "A",
    zygosity: "Heterozigota (XX)",
    consequence: "missense",
    class: "P",
    acmg: ["PS3", "PM1", "PM5", "PP5"],
    inheritance: "XLD",
    depth: 76,
    vaf: 0.39,
    diseases: [
      { name: "Síndrome de Rett", omim: "312750" }
    ],
    phenotypes: [
      { id: "HP:0001250", label: "Seizure" },
      { id: "HP:0001257", label: "Spasticity" },
      { id: "HP:0001263", label: "Global developmental delay" },
      { id: "HP:0002376", label: "Developmental regression" },
      { id: "HP:0001189", label: "Hand stereotypy" }
    ],
    clinvar: "Pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-010",
    gene: "LDLR",
    transcript: "NM_000527.5",
    hgvs_c: "c.313+1G>A",
    hgvs_p: "p.?",
    chr: "19",
    pos: 11105566,
    ref: "G",
    alt: "A",
    zygosity: "Heterozigota",
    consequence: "splice donor",
    class: "P",
    acmg: ["PVS1", "PM2", "PP5"],
    inheritance: "AD",
    depth: 155,
    vaf: 0.52,
    diseases: [
      { name: "Hipercolesterolemia familiar", omim: "143890" }
    ],
    phenotypes: [
      { id: "HP:0003124", label: "Hypercholesterolemia" },
      { id: "HP:0002621", label: "Atherosclerosis" },
      { id: "HP:0010980", label: "Hypertriglyceridemia" },
      { id: "HP:0002536", label: "Corneal arcus" }
    ],
    clinvar: "Pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-011",
    gene: "TTN",
    transcript: "NM_001267550.2",
    hgvs_c: "c.59926+1G>A",
    hgvs_p: "p.?",
    chr: "2",
    pos: 178640000,
    ref: "C",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "splice donor",
    class: "VUS",
    acmg: ["PVS1_Moderate", "PM2"],
    inheritance: "AD",
    depth: 110,
    vaf: 0.45,
    diseases: [
      { name: "Cardiomiopatia dilatada (possível, truncamento TTN)", omim: "604145" }
    ],
    phenotypes: [
      { id: "HP:0001644", label: "Dilated cardiomyopathy" },
      { id: "HP:0003198", label: "Myopathy" }
    ],
    clinvar: "Uncertain significance",
    gnomad: "ausente"
  },
  {
    id: "var-012",
    gene: "PALB2",
    transcript: "NM_024675.4",
    hgvs_c: "c.3113G>A",
    hgvs_p: "p.Trp1038Ter",
    chr: "16",
    pos: 23632683,
    ref: "C",
    alt: "T",
    zygosity: "Heterozigota",
    consequence: "stop gained",
    class: "P",
    acmg: ["PVS1", "PM2", "PP5"],
    inheritance: "AD",
    depth: 129,
    vaf: 0.48,
    diseases: [
      { name: "Predisposição ao câncer de mama", omim: "114480" },
      { name: "Anemia de Fanconi N (bialélico)", omim: "610832" }
    ],
    phenotypes: [
      { id: "HP:0003002", label: "Breast carcinoma" },
      { id: "HP:0002896", label: "Neoplasm of the liver" },
      { id: "HP:0100615", label: "Ovarian neoplasm" }
    ],
    clinvar: "Pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-013",
    gene: "PKP2",
    transcript: "NM_004572.4",
    hgvs_c: "c.2146-1G>C",
    hgvs_p: "p.?",
    chr: "12",
    pos: 32822544,
    ref: "C",
    alt: "G",
    zygosity: "Heterozigota",
    consequence: "splice acceptor",
    class: "LP",
    acmg: ["PVS1", "PM2"],
    inheritance: "AD",
    depth: 98,
    vaf: 0.43,
    diseases: [
      { name: "Displasia arritmogênica do VD", omim: "609040" }
    ],
    phenotypes: [
      { id: "HP:0011663", label: "Right ventricular cardiomyopathy" },
      { id: "HP:0001663", label: "Ventricular fibrillation" },
      { id: "HP:0004756", label: "Ventricular tachycardia" }
    ],
    clinvar: "Likely pathogenic",
    gnomad: "ausente"
  },
  {
    id: "var-014",
    gene: "ATM",
    transcript: "NM_000051.4",
    hgvs_c: "c.7271T>G",
    hgvs_p: "p.Val2424Gly",
    chr: "11",
    pos: 108329402,
    ref: "T",
    alt: "G",
    zygosity: "Heterozigota",
    consequence: "missense",
    class: "VUS",
    acmg: ["PM2", "PP3", "BP1"],
    inheritance: "AD / AR",
    depth: 140,
    vaf: 0.49,
    diseases: [
      { name: "Predisposição a câncer de mama (moderada)", omim: "114480" },
      { name: "Ataxia-telangiectasia (bialélico)", omim: "208900" }
    ],
    phenotypes: [
      { id: "HP:0003002", label: "Breast carcinoma" },
      { id: "HP:0001251", label: "Ataxia" },
      { id: "HP:0000518", label: "Cataract" }
    ],
    clinvar: "Conflicting / VUS",
    gnomad: "0.01%"
  },
  {
    id: "var-015",
    gene: "CHEK2",
    transcript: "NM_007194.4",
    hgvs_c: "c.1100delC",
    hgvs_p: "p.Thr367MetfsTer15",
    chr: "22",
    pos: 28695868,
    ref: "AG",
    alt: "A",
    zygosity: "Heterozigota",
    consequence: "frameshift",
    class: "LP",
    acmg: ["PS3", "PM2", "PP5"],
    inheritance: "AD",
    depth: 112,
    vaf: 0.46,
    diseases: [
      { name: "Predisposição a câncer de mama", omim: "609265" }
    ],
    phenotypes: [
      { id: "HP:0003002", label: "Breast carcinoma" },
      { id: "HP:0100006", label: "Neoplasm of the central nervous system" },
      { id: "HP:0010787", label: "Colorectal neoplasm" }
    ],
    clinvar: "Pathogenic / Likely pathogenic",
    gnomad: "0.4% AF (NFE) — risco moderado"
  }
];

FR.CLASS_LABEL = {
  P: "Patogênica",
  LP: "Provavelmente patogênica",
  VUS: "Significado incerto (VUS)",
  LB: "Provavelmente benigna",
  B: "Benigna"
};

FR.CLASS_COLOR = {
  P: "#c43c2c",
  LP: "#d97706",
  VUS: "#6b5ce7",
  LB: "#2f8f62",
  B: "#2f8f62"
};
