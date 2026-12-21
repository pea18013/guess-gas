/* 猜氣 · 未知氣體實驗室 — gas library and test definitions */
const TEST_LIMIT = 12;
const GUESS_LIMIT = 5;
const MAX_TESTS_PER_BATCH = 3;
const THREE_STAR_LIMIT = 6;
const TWO_STAR_LIMIT = 12;

const TEST_DEFS = [
  { id: "appearance", stage: "junior", group: "chemical", name: "外觀", desc: "觀察常溫常壓下的顏色與狀態。", defaultResult: "無色氣體" },
  { id: "odor", stage: "junior", group: "chemical", name: "氣味（模擬）", desc: "以虛擬感測器模擬氣味；現實中切勿直接嗅聞未知氣體。", defaultResult: "幾乎無味" },
  { id: "density", stage: "junior", group: "chemical", name: "密度（相對空氣）", desc: "以空氣密度 = 1.00；由分子量估算，顯示至小數點後一位。", defaultResult: null, cost: 2 },
  { id: "water", stage: "junior", group: "chemical", name: "水溶性／與水作用", desc: "觀察氣體在水中的溶解性或反應；結果只記錄溶解、氣泡、煙霧、顏色或沉澱等現象。", defaultResult: "難溶", cost: 2 },
  { id: "litmus", stage: "junior", group: "chemical", name: "濕石蕊試紙", desc: "觀察酸性、鹼性或漂白反應。", defaultResult: "不變色" },
  { id: "combustion", stage: "junior", group: "chemical", name: "燃燒與助燃", desc: "以燃燒木條與餘燼測試可燃性、助燃性與自燃性；火焰顏色、煙霧由「火焰顏色」檢驗提供。不直接顯示反應生成物。", defaultResult: "不燃；使火焰熄滅；不助燃", cost: 2 },
  { id: "flame", stage: "junior", group: "chemical", name: "火焰顏色", desc: "若樣本可燃，點燃觀察火焰顏色與煙霧（模擬）。", defaultResult: "不可燃（無火焰）" },
  { id: "limewater", stage: "junior", group: "chemical", name: "澄清石灰水", desc: "把氣體通入澄清石灰水；觀察是否變混濁或出現沉澱。", defaultResult: "無明顯變化" },
  { id: "ki", stage: "senior", group: "chemical", name: "澱粉—碘化鉀試紙", desc: "測試氧化性；陽性會變藍。", defaultResult: "試紙不變藍" },
  { id: "kmno4", stage: "senior", group: "chemical", name: "酸性高錳酸鉀", desc: "測試還原性或烯烴；陽性會褪色。", defaultResult: "紫紅色不褪" },
  { id: "agno3", stage: "senior", group: "chemical", name: "硝酸銀（含氨水確認）", desc: "通入硝酸銀溶液；觀察沉澱顏色，必要時加入氨水測試溶解性。醛類可能出現銀鏡。", defaultResult: "無沉澱" },
  { id: "cuo", stage: "senior", group: "chemical", name: "灼熱氧化銅", desc: "通過灼熱的黑色氧化銅；觀察固體顏色、水珠與檢驗劑變色等現象。", defaultResult: "黑色氧化銅沒有明顯變化" },
  { id: "bromine", stage: "senior", group: "chemical", name: "溴水", desc: "通入橙紅色溴水。", defaultResult: "橙紅色不褪" },
  { id: "marsh", stage: "university", group: "chemical", name: "馬氏試砷法", desc: "模擬馬氏試砷法：樣本與鋅／酸產生的還原性氫氣混合後通過加熱管，觀察管壁會出現哪種鏡（砷、銻、硒、碲、矽、鍺、錫、鉍等）。", defaultResult: "無鏡" },
  { id: "leadAcetate", stage: "senior", group: "chemical", name: "醋酸鉛試紙", desc: "以濕潤醋酸鉛試紙測試；觀察是否變黑。", defaultResult: "試紙不變黑" },
  { id: "whiteFume", stage: "senior", group: "chemical", name: "濃鹽酸白煙", desc: "以玻璃棒蘸濃鹽酸靠近樣本；觀察是否產生白煙。", defaultResult: "無白煙" },
  { id: "nessler", stage: "senior", group: "chemical", name: "Nessler 試劑", desc: "通入 Nessler 試劑；觀察是否出現沉澱或顏色變化。", defaultResult: "無明顯變化" },
  { id: "pdcl2", stage: "senior", group: "chemical", name: "氯化鈀試紙", desc: "以濕潤氯化鈀試紙接觸樣本；觀察是否變黑。", defaultResult: "試紙不變黑" },
  { id: "fehling", stage: "senior", group: "chemical", name: "Fehling／Benedict 試液", desc: "與 Fehling 或 Benedict 試液共熱；觀察是否出現磚紅色沉澱。", defaultResult: "無磚紅色沉澱" },
  { id: "schiff", stage: "senior", group: "chemical", name: "Schiff 試劑", desc: "通入 Schiff 試劑；觀察是否出現粉紅色。", defaultResult: "無粉紅色" },
  { id: "dnph", stage: "senior", group: "chemical", name: "2,4-DNPH 試劑", desc: "加入 2,4-DNPH 試劑；觀察是否出現黃色或橙色沉澱。", defaultResult: "無黃色或橙色沉澱" },
  { id: "baCl2", stage: "senior", group: "chemical", name: "氯化鋇（先氧化）", desc: "先以過氧化氫氧化樣本，再加入氯化鋇溶液；觀察是否出現白色沉澱。", defaultResult: "無白色沉澱" },
  { id: "cucl", stage: "senior", group: "chemical", name: "氯化亞銅氨溶液", desc: "通入氨性氯化亞銅溶液；觀察是否出現紅色沉澱。", defaultResult: "無紅色沉澱" },
  { id: "ir", group: "instrument", name: "紅外光譜：官能團區", desc: "只看 4000–1500 cm⁻¹ 的官能團特徵吸收帶。", defaultResult: "此區無明顯吸收", cost: 3 },
  { id: "irFingerprint", group: "instrument", name: "紅外光譜：指紋區", desc: "只看 1500 cm⁻¹ 以下的指紋吸收帶。", defaultResult: "此區無明顯吸收", cost: 3 },
  { id: "ms", group: "instrument", name: "質譜：分子離子峰", desc: "只看分子離子峰 M⁺ 的 m/z 與同位素型態；碎片要另外檢驗。", defaultResult: "無分子離子峰", cost: 3 },
  { id: "msFragments", group: "instrument", name: "質譜：碎片峰", desc: "只看主要碎片離子峰；分子離子峰要另外檢驗。", defaultResult: "無明顯碎片峰", cost: 3 },
  { id: "uvvis", group: "instrument", name: "紫外—可見吸收", desc: "200 nm 以上有無明顯吸收。", defaultResult: "200 nm 以上無明顯吸收" },
  { id: "para", group: "instrument", name: "順磁性", desc: "測試是否有未成對電子。", defaultResult: "抗磁性" },
  { id: "dipole", group: "instrument", name: "偶極矩", desc: "測定分子極性。", defaultResult: "0 D（非極性）", cost: 3 },
  { id: "discharge", group: "instrument", name: "放電光譜", desc: "低壓放電管的特徵顏色（教學簡化）。", defaultResult: "無明顯特徵顏色" },
  { id: "radioactivity", group: "instrument", name: "放射性檢測", desc: "以 α／β／γ 偵測器測量樣本的放射性。", defaultResult: "無明顯放射性（背景水平）" }
];

const GAS_LIBRARY = [
  {
    id: "h2", formula: "H2", name: "氫氣", mw: 2.016, accept: ["H2"], kind: "元素氣體",
    tests: {
        combustion: "可燃；點燃有「噗」聲；不助燃",
        flame: "淡藍色（幾乎無色）",
        cuo: "黑色固體變紅；管壁出現水珠，白色粉末變藍",
        ms: "M⁺ m/z 2",
        discharge: "粉紅／淡紫色",
            pdcl2: "試紙變黑",
      },
    info: "最輕的氣體；用於合成氨、燃料電池與氫化反應。與空氣混合極易爆炸。"
  },
  {
    id: "he", formula: "He", name: "氦氣", mw: 4.003, accept: ["He"], kind: "元素氣體",
    tests: {
        ms: "M⁺ m/z 4",
        discharge: "米白／橙黃色"
      },
    info: "惰性稀有氣體；用於低溫超導冷卻、氣球與呼吸混合氣。"
  },
  {
    id: "ch4", formula: "CH4", name: "甲烷", mw: 16.04, accept: ["CH4"], kind: "有機氣體",
    tests: {
        combustion: "可燃；不助燃",
        flame: "淡藍色",
        cuo: "黑色固體變紅；管壁出現水珠",
        ir: "3019、2917、1534 cm⁻¹",
        irFingerprint: "1306 cm⁻¹",
        ms: "M⁺ m/z 16",
        msFragments: "碎片 15、14"
      },
    info: "天然氣主成分；用作燃料。與空氣混合可燃，也是溫室氣體。"
  },
  {
    id: "nh3", formula: "NH3", name: "氨", mw: 17.03, accept: ["NH3"], kind: "無機氣體",
    tests: {
        whiteFume: "白煙",
        nessler: "黃褐色沉澱",
        odor: "強烈刺鼻（氨味）",
        water: "極易溶（1:700）",
        litmus: "變藍",
        combustion: "在氧中可燃；不助燃",
        flame: "淡黃綠色",
        cuo: "黑色固體變紅；管壁出現水珠",
        ir: "3337、1627 cm⁻¹",
        irFingerprint: "950 cm⁻¹",
        ms: "M⁺ m/z 17",
        msFragments: "碎片 16、15",
        dipole: "1.47 D",
            bromine: "橙紅色褪去",
            uvvis: "200–220 nm 有明顯吸收",
            agno3: "先產生褐色沉澱；過量氨水溶解",
      },
    info: "刺激性、具腐蝕性；用於肥料、製冷與工業合成。高濃度有毒，會刺激呼吸道。"
  },
  {
    id: "ne", formula: "Ne", name: "氖氣", mw: 20.18, accept: ["Ne"], kind: "元素氣體",
    tests: {
            ms: "M⁺ m/z 20、22（Ne 同位素）",
        discharge: "橙紅色"
      },
    info: "惰性稀有氣體；放電時發橙紅光，用於霓虹燈與雷射。"
  },
  {
    id: "co", formula: "CO", name: "一氧化碳", mw: 28.01, accept: ["CO"], kind: "無機氣體",
    tests: {
        pdcl2: "試紙變黑",
        combustion: "可燃；不助燃",
        flame: "淡藍色",
        cuo: "黑色固體變紅；沒有明顯水珠",
        ir: "2143 cm⁻¹",
        ms: "M⁺ m/z 28",
        msFragments: "碎片 12、16",
        dipole: "0.112 D"
      },
    info: "無色無味但劇毒，會與血紅素結合。用於冶金與化學合成。"
  },
  {
    id: "n2", formula: "N2", name: "氮氣", mw: 28.01, accept: ["N2"], kind: "元素氣體",
    tests: {
        ms: "M⁺ m/z 28",
        msFragments: "碎片 14",
        discharge: "紫色"
      },
    info: "空氣主成分；用於惰性保護、低溫冷凍與氣體填充。"
  },
  {
    id: "no", formula: "NO", name: "一氧化氮", mw: 30.01, accept: ["NO"], kind: "無機氣體",
    tests: {
        combustion: "不燃；在空氣中逐漸變成紅棕色；不助燃",
        ir: "1876 cm⁻¹",
        ms: "M⁺ m/z 30",
        msFragments: "碎片 14、16",
        para: "順磁性（一個未成對電子）",
        dipole: "0.159 D",
            kmno4: "紫紅色褪去",
            uvvis: "200–250 nm 有吸收（γ 帶）",
      },
    info: "無色氣體，接觸空氣會變成紅棕色 NO₂。是重要的信號分子，也有毒性。"
  },
  {
    id: "o2", formula: "O2", name: "氧氣", mw: 32, accept: ["O2"], kind: "元素氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        combustion: "不燃；強力助燃（餘燼復燃，燃燒木條更旺）",
        ms: "M⁺ m/z 32",
        msFragments: "碎片 16",
        para: "順磁性（兩個未成對電子）",
        discharge: "淡藍白色"
      },
    info: "支持燃燒；用於醫療、鋼鐵、潛水與氧化反應。高濃度環境會增加火災風險。"
  },
  {
    id: "h2s", formula: "H2S", name: "硫化氫", mw: 34.08, accept: ["H2S"], kind: "無機氣體",
    tests: {
        baCl2: "白色沉澱",
        odor: "臭蛋味",
        water: "可溶（1:2.6）",
        litmus: "弱酸性：淡紅",
        combustion: "可燃",
        flame: "淡藍色",
        kmno4: "紫紅色褪去，溶液出現淡黃色混濁",
        agno3: "黑色沉澱；不溶於氨水",
        bromine: "橙紅色褪去",
        leadAcetate: "試紙變黑",
        ir: "2615 cm⁻¹",
        irFingerprint: "1183 cm⁻¹",
        ms: "M⁺ m/z 34",
        msFragments: "碎片 33、32",
        dipole: "0.97 D",
            pdcl2: "試紙變黑",
            cuo: "黑色固體仍黑（CuS）；管壁出現水珠",
            nessler: "黑色沉澱",
            uvvis: "200–230 nm 有明顯吸收",
      },
    info: "臭蛋味、劇毒；高濃度會嗅覺疲勞。天然氣與硫化物腐敗時可能產生。"
  },
  {
    id: "hcl", formula: "HCl", name: "氯化氫", mw: 36.46, accept: ["HCl"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "極易溶（1:500）；冒白煙",
        litmus: "變紅",
        agno3: "白色沉澱；溶於稀氨水",
        ir: "2886 cm⁻¹",
        ms: "M⁺ m/z 36/38（3:1）",
        msFragments: "Cl⁺ 35/37",
        dipole: "1.08 D",
            cuo: "黑色固體變白（CuCl）；管壁出現水珠，白色粉末變藍",
      },
    info: "刺鼻、腐蝕性；溶於水形成鹽酸。用於化工合成、金屬清潔與 PVC 製造。"
  },
  {
    id: "ar", formula: "Ar", name: "氬氣", mw: 39.95, accept: ["Ar"], kind: "元素氣體",
    tests: {
        ms: "M⁺ m/z 40",
        discharge: "紫羅蘭色"
      },
    info: "惰性稀有氣體；用於焊接保護、照明與絕緣氣體。"
  },
  {
    id: "co2", formula: "CO2", name: "二氧化碳", mw: 44.01, accept: ["CO2"], kind: "無機氣體",
    tests: {
        water: "可溶（1:1）",
        litmus: "變紅（弱酸性）",
        limewater: "乳白色混濁；過量時沉澱溶解",
        ir: "2349 cm⁻¹",
        irFingerprint: "667 cm⁻¹",
        ms: "M⁺ m/z 44",
        msFragments: "碎片 28、16",
            discharge: "藍白色",
      },
    info: "溫室氣體；用於飲料碳酸化、乾冰與滅火。高濃度會造成窒息。"
  },
  {
    id: "n2o", formula: "N2O", name: "氧化亞氮", mw: 44.01, accept: ["N2O"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        odor: "微甜味",
            water: "可溶（約 1:0.7）",
        combustion: "不燃；可助燃（餘燼復燃）",
        ir: "2224 cm⁻¹",
        irFingerprint: "1285、589 cm⁻¹",
        ms: "M⁺ m/z 44",
        msFragments: "碎片 30、28、16",
        dipole: "0.166 D"
      },
    info: "俗稱笑氣；用作麻醉與推進劑，也可助燃。濫用有缺氧與神經損傷風險。"
  },
  {
    id: "no2", formula: "NO2", name: "二氧化氮", mw: 46.01, accept: ["NO2"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "紅棕色",
        odor: "刺鼻",
        water: "與水反應；紅棕色氣體逐漸褪色",
        litmus: "變紅",
        combustion: "不燃；強氧化性，可助燃某些物質",
        ki: "試紙變藍（強氧化性）",
        ir: "1618 cm⁻¹",
        irFingerprint: "1318、750 cm⁻¹",
        ms: "M⁺ m/z 46",
        msFragments: "碎片 30、16",
        uvvis: "200–400 nm 強吸收；可見光吸收（紅棕色）",
        para: "順磁性（一個未成對電子）",
        dipole: "0.316 D",
            kmno4: "紫紅色褪去",
            bromine: "橙紅色褪去",
      },
    info: "紅棕色刺激性氣體；主要空氣污染物之一，遇水形成硝酸。與 N₂O₄ 存在平衡。"
  },
  {
    id: "o3", formula: "O3", name: "臭氧", mw: 48, accept: ["O3"], kind: "元素氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "淡藍色",
        odor: "雷雨後般的腥味",
        water: "微溶",
        litmus: "漂白",
        combustion: "不燃；強氧化性，可助燃",
        ki: "試紙變藍（強氧化性）",
        irFingerprint: "1042、701 cm⁻¹",
        ms: "M⁺ m/z 48",
        msFragments: "碎片 32、16",
        uvvis: "200–300 nm 強吸收；可見光有弱 Chappuis 帶",
        dipole: "0.533 D"
      },
    info: "強氧化劑；平流層臭氧可阻擋紫外線，地面臭氧則是污染物，會刺激呼吸道。"
  },
  {
    id: "hf", formula: "HF", name: "氟化氫", mw: 20.01, accept: ["HF"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "極易溶；冒白煙",
        litmus: "變紅",
        limewater: "白色沉澱",
            ir: "3961 cm⁻¹",
        ms: "M⁺ m/z 20",
        msFragments: "F⁺ 19",
        dipole: "1.82 D"
      },
    info: "劇毒且腐蝕性強；溶於水成氫氟酸，能侵蝕玻璃，灼傷可深入組織。"
  },
  {
    id: "sih4", formula: "SiH4", name: "矽烷", mw: 32.12, accept: ["SiH4"], kind: "無機氣體",
    tests: {
        odor: "微弱刺鼻（純度不定）",
            water: "難溶；緩慢與水反應，放出氫氣",
        combustion: "自燃；在空氣中自行燃燒",
            flame: "淡藍白色；冒白色煙霧（SiO2）",
        marsh: "通過加熱管後，管壁出現褐黑色矽鏡（Si）",
        ir: "2189 cm⁻¹",
        irFingerprint: "914 cm⁻¹",
        ms: "M⁺ m/z 32",
        msFragments: "碎片 31、30、28",
            bromine: "劇烈反應（可能燃燒）；橙紅色褪去",
      },
    info: "在空氣中會自燃；半導體製程用來沉積矽薄膜。"
  },
  {
    id: "ph3", formula: "PH3", name: "磷化氫", mw: 34, accept: ["PH3"], kind: "無機氣體",
    tests: {
            odor: "蒜臭／魚腥味（不純時；純品幾乎無味）",
        water: "微溶",
        combustion: "可燃；含雜質時易自燃",
        flame: "淡黃綠色，冒白色煙霧",
        kmno4: "紫紅色褪去",
        agno3: "黑色沉澱；不溶於氨水",
        ir: "2321 cm⁻¹",
        irFingerprint: "992 cm⁻¹",
        ms: "M⁺ m/z 34",
        msFragments: "碎片 33、31",
        dipole: "0.574 D",
            bromine: "劇烈反應（可能燃燒）；橙紅色褪去",
            uvvis: "UV 有強吸收（約 185–250 nm）",
      },
    info: "劇毒、可燃；用於半導體與燻蒸。純磷化氫氣味很淡，不純時有蒜臭。"
  },
  {
    id: "hcn", formula: "HCN", name: "氰化氫", mw: 27.03, accept: ["HCN"], kind: "無機氣體",
    tests: {
        odor: "苦杏仁味（部分人無法聞出）",
        water: "極易溶",
        litmus: "弱酸性：淡紅",
        combustion: "可燃",
        flame: "淡藍色",
        agno3: "白色沉澱；溶於氨水",
        ir: "3311、2097 cm⁻¹",
        irFingerprint: "712 cm⁻¹",
        ms: "M⁺ m/z 27",
        msFragments: "碎片 26、25",
        dipole: "2.98 D"
      },
    info: "劇毒，會抑制細胞呼吸；沸點接近室溫。用於化學合成與燻蒸。"
  },
  {
    id: "hcho", formula: "CH2O", name: "甲醛", mw: 30.03, accept: ["CH2O","HCHO"], kind: "有機氣體",
    tests: {
        nessler: "黃色逐漸轉灰黑色沉澱",
        fehling: "磚紅色沉澱",
        schiff: "粉紅色",
        dnph: "黃色沉澱",
        odor: "刺激嗆鼻",
        water: "極易溶",
        combustion: "可燃",
        flame: "淡藍色",
        kmno4: "紫紅色褪去",
        agno3: "與氨性硝酸銀共熱後，管壁出現銀色鏡面",
        bromine: "橙紅色褪去",
        ir: "2782、1740、1500 cm⁻¹",
        irFingerprint: "1249 cm⁻¹",
        ms: "M⁺ m/z 30",
        msFragments: "碎片 29、28",
        uvvis: "250–300 nm 有吸收（C=O n→π*）",
        dipole: "2.33 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "刺激性、致癌；甲醛水溶液即福馬林。常用於樹脂與消毒，但需嚴格防護。"
  },
  {
    id: "c2h2", formula: "C2H2", name: "乙炔", mw: 26.04, accept: ["C2H2","HCCH"], kind: "有機氣體",
    tests: {
        cucl: "紅色沉澱",
        odor: "幾乎無味（工業品有大蒜味）",
        water: "微溶",
        combustion: "可燃",
        flame: "明亮黃白色，有黑煙",
        kmno4: "紫紅色褪去",
        agno3: "加入氨性硝酸銀後，出現白色／類白色沉澱",
        bromine: "橙紅色褪去",
        ir: "3374 cm⁻¹",
        irFingerprint: "730 cm⁻¹",
        ms: "M⁺ m/z 26",
        msFragments: "碎片 25、24",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "焊接用氣；與氧燃燒溫度高。與空氣混合易爆，受壓可能分解。"
  },
  {
    id: "c2h4", formula: "C2H4", name: "乙烯", mw: 28.05, accept: ["C2H4","H2CCH2"], kind: "有機氣體",
    tests: {
        odor: "微弱甜味",
        water: "微溶",
        combustion: "可燃",
        flame: "明亮黃色，有黑煙",
        kmno4: "紫紅色褪去",
        bromine: "橙紅色褪去",
        ir: "3105、3020 cm⁻¹",
        irFingerprint: "1444、949 cm⁻¹",
        ms: "M⁺ m/z 28",
        msFragments: "碎片 27、26",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "植物荷爾蒙；用於聚乙烯製造與水果催熟。易燃，與空氣混合會爆炸。"
  },
  {
    id: "c2h6", formula: "C2H6", name: "乙烷", mw: 30.07, accept: ["C2H6","CH3CH3"], kind: "有機氣體",
    tests: {
        combustion: "可燃",
        flame: "淡藍色",
        ir: "2954 cm⁻¹",
        irFingerprint: "1468、1379、823 cm⁻¹",
        ms: "M⁺ m/z 30",
        msFragments: "碎片 29、28、15",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "天然氣成分之一；常用作裂解製乙烯的原料。"
  },
  {
    id: "c3h8", formula: "C3H8", name: "丙烷", mw: 44.1, accept: ["C3H8","CH3CH2CH3"], kind: "有機氣體",
    tests: {
        combustion: "可燃",
        flame: "淡藍色",
        ir: "2968 cm⁻¹",
        irFingerprint: "1462、1378、1054 cm⁻¹",
        ms: "M⁺ m/z 44",
        msFragments: "碎片 43、29、27",
        dipole: "0.08 D（極弱極性）",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "液化石油氣主要成分之一；用於烹飪、取暖與汽車燃料。"
  },
  {
    id: "f2", formula: "F2", name: "氟氣", mw: 38, accept: ["F2"], kind: "元素氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "淡黃色",
        odor: "刺鼻",
        water: "與水劇烈反應；冒白煙並產生氣泡",
        litmus: "先紅後漂白",
        combustion: "不燃；強氧化性，可助燃",
        ki: "試紙變藍（強氧化性）",
        ms: "M⁺ m/z 38",
        msFragments: "碎片 19",
        uvvis: "可見光藍區有弱吸收（淡黃色）",
            limewater: "白色沉澱",
            discharge: "紫紅色",
      },
    info: "極強氧化劑；劇毒、腐蝕性強，能與許多物質猛烈反應。"
  },
  {
    id: "cl2", formula: "Cl2", name: "氯氣", mw: 70.9, accept: ["Cl2"], kind: "元素氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "黃綠色",
        odor: "刺鼻、漂白味",
        water: "可溶（1:2）；溶液呈淺黃綠色，有漂白味",
        litmus: "先紅後漂白",
        combustion: "不燃；一般不助燃；強氧化性",
        ki: "試紙變藍（強氧化性）",
        agno3: "白色沉澱；溶於稀氨水",
        ms: "M⁺ m/z 70/72/74（9:6:1）",
        msFragments: "Cl⁺ 35/37",
        uvvis: "吸收可見藍光（呈黃綠色）；UV 約 330 nm",
            discharge: "淡白綠色（較高壓為綠色）",
      },
    info: "黃綠色、劇毒；用於水處理、漂白與 PVC 製造。高濃度會嚴重刺激呼吸道。"
  },
  {
    id: "hbr", formula: "HBr", name: "溴化氫", mw: 80.91, accept: ["HBr"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "極易溶；冒白煙",
        litmus: "變紅",
        agno3: "淡黃色沉澱；溶於濃氨水",
        ir: "2559 cm⁻¹",
        ms: "M⁺ m/z 80/82（1:1）",
        msFragments: "Br⁺ 79/81",
        dipole: "0.82 D",
            kmno4: "紫紅色褪去",
      },
    info: "刺激性、腐蝕性；溶於水成氫溴酸。用於製藥與無機合成。"
  },
  {
    id: "hi", formula: "HI", name: "碘化氫", mw: 127.91, accept: ["HI"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "極易溶；冒白煙",
        litmus: "變紅",
        agno3: "黃色沉澱；不溶於氨水",
        ir: "2309 cm⁻¹",
        ms: "M⁺ m/z 128",
        msFragments: "I⁺ 127",
        dipole: "0.44 D",
            bromine: "橙紅色褪去；溶液呈棕色（I₂）",
            kmno4: "紫紅色褪去",
            uvvis: "UV 有強吸收（約 200–370 nm）",
      },
    info: "刺激性；溶於水形成氫碘酸。見光或受熱會分解出碘。"
  },
  {
    id: "bf3", formula: "BF3", name: "三氟化硼", mw: 67.81, accept: ["BF3"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "與水劇烈反應；冒白煙",
        litmus: "變紅",
            irFingerprint: "1454、691、480 cm⁻¹",
        ms: "M⁺ m/z 68",
        msFragments: "碎片 49、30",
            limewater: "白色沉澱",
      },
    info: "強路易斯酸；用於有機合成、半導體與樹脂固化。遇水放熱並具腐蝕性。"
  },
  {
    id: "sif4", formula: "SiF4", name: "四氟化矽", mw: 104.08, accept: ["SiF4"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "與水反應；產生白色膠狀沉澱，冒白煙",
        litmus: "變紅",
            irFingerprint: "1030、389 cm⁻¹",
        ms: "M⁺ m/z 104",
        msFragments: "碎片 85、66、47",
            limewater: "白色膠狀沉澱",
      },
    info: "刺激性；遇水水解成氟矽酸與二氧化矽。用於半導體製程。"
  },
  {
    id: "cf4", formula: "CF4", name: "四氟化碳", mw: 88, accept: ["CF4"], kind: "無機氣體",
    tests: {
        irFingerprint: "1283、631 cm⁻¹",
        ms: "M⁺ m/z 88",
        msFragments: "碎片 69、50"
      },
    info: "高度穩定、溫室效應強；用於半導體蝕刻與冷媒研究。"
  },
  {
    id: "sf6", formula: "SF6", name: "六氟化硫", mw: 146.06, accept: ["SF6"], kind: "無機氣體",
    tests: {
        irFingerprint: "948、615 cm⁻¹",
        ms: "M⁺ m/z 146",
        msFragments: "碎片 127、108、89、70"
      },
    info: "極穩定的溫室氣體；用於高壓電氣設備的絕緣與滅弧。"
  },
  {
    id: "cos", formula: "COS", name: "硫化羰", mw: 60.07, accept: ["COS","OCS"], kind: "無機氣體",
    tests: {
        baCl2: "白色沉澱",
        odor: "臭蛋味",
            water: "微溶；緩慢水解成 H2S 與 CO2",
        combustion: "可燃",
        flame: "淡藍色",
        ir: "2062 cm⁻¹",
        irFingerprint: "859 cm⁻¹",
        ms: "M⁺ m/z 60",
        msFragments: "碎片 32、28、16",
        dipole: "0.71 D",
            limewater: "白色沉澱",
            uvvis: "UV 有強吸收（約 200–250 nm，峰約 223 nm）",
      },
    info: "有臭味、可燃；常以微量出現在大氣與工業製程中，用於半導體。"
  },
  {
    id: "cocl2", formula: "COCl2", name: "光氣", mw: 98.92, accept: ["COCl2"], kind: "無機氣體",
    tests: {
        odor: "乾草／霉味",
        water: "與水反應；冒白煙並產生氣泡",
        litmus: "變紅",
        agno3: "白色沉澱；溶於稀氨水",
        ir: "1827 cm⁻¹",
        irFingerprint: "849、580 cm⁻¹",
        ms: "M⁺ m/z 98/100/102",
        msFragments: "碎片 63、35",
        dipole: "1.17 D",
            uvvis: "UV 有強吸收（約 200–315 nm）",
      },
    info: "極毒氣體，會嚴重損傷肺部；曾用作化學武器。化工上為重要中間體。"
  },
  {
    id: "kr", formula: "Kr", name: "氪氣", mw: 83.8, accept: ["Kr"], kind: "元素氣體",
    tests: {
        ms: "M⁺ m/z 84；同位素 86、82、83、80",
        discharge: "灰藍／白色"
      },
    info: "惰性稀有氣體；用於照明、雷射與閃光燈。"
  },
  {
    id: "xe", formula: "Xe", name: "氙氣", mw: 131.29, accept: ["Xe"], kind: "元素氣體",
    tests: {
        ms: "M⁺ m/z 131；同位素高峰 129、132、134、136",
        discharge: "藍紫色",
            water: "微溶",
      },
    info: "惰性稀有氣體；用於照明、麻醉、離子推進器與探測器。"
  },
  {
    id: "ch3cl", formula: "CH3Cl", name: "氯甲烷", mw: 50.49, accept: ["CH3Cl","ClCH3"], kind: "有機氣體",
    tests: {
        odor: "微甜／醚味",
        water: "微溶",
        combustion: "可燃",
            flame: "淡藍綠色（邊緣帶綠）",
        ir: "3039、2960 cm⁻¹",
        irFingerprint: "732 cm⁻¹",
        ms: "M⁺ m/z 50/52（3:1）",
        msFragments: "Cl⁺ 35/37；CH₃⁺ 15",
        dipole: "1.87 D"
      },
    info: "易燃、有毒；曾用作冷媒與燻蒸劑，現受管制。也是製備有機矽的原料。"
  },
  {
    id: "ch3br", formula: "CH3Br", name: "溴甲烷", mw: 94.94, accept: ["CH3Br","BrCH3"], kind: "有機氣體",
    tests: {
        odor: "甜味／氯仿味",
        water: "微溶",
        ir: "3060、2930 cm⁻¹",
        irFingerprint: "611 cm⁻¹",
        ms: "M⁺ m/z 94/96（1:1）",
        msFragments: "Br⁺ 79/81；CH₃⁺ 15",
        dipole: "1.81 D",
            uvvis: "約 200–260 nm 有吸收（C–Br n→σ*）",
      },
    info: "有毒且會破壞臭氧層；曾用作土壤燻蒸劑，現受嚴格管制。"
  },
  {
    id: "clo2", formula: "ClO2", name: "二氧化氯", mw: 67.45, accept: ["ClO2"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "黃綠色至橙黃色",
        odor: "刺鼻",
        water: "可溶；溶液呈黃綠色",
        litmus: "先紅後漂白",
        combustion: "不燃；強氧化性，可助燃",
        ki: "試紙變藍（強氧化性）",
        irFingerprint: "1110、945、447 cm⁻¹",
        ms: "M⁺ m/z 67/69（3:1）",
        msFragments: "Cl⁺ 35/37",
        uvvis: "可見光與 UV 有強吸收（呈黃綠色）",
        para: "順磁性（一個未成對電子）",
        dipole: "1.78 D"
      },
    info: "強氧化劑，用於消毒、漂白與造紙；不穩定，受熱或見光可能爆炸。"
  },
  {
    id: "ch3f", formula: "CH3F", name: "氟甲烷", mw: 34.03, accept: ["CH3F","FCH3"], kind: "有機氣體",
    tests: {
        odor: "微甜／醚味",
        water: "微溶",
        combustion: "可燃",
        flame: "淡藍色",
        ir: "2968、2840 cm⁻¹",
        irFingerprint: "1180、1040 cm⁻¹",
        ms: "M⁺ m/z 34",
        msFragments: "碎片 33、15",
        dipole: "1.85 D"
      },
    info: "最簡單的含氟有機物；常溫下為氣體，易燃。是強效溫室氣體，工業上用作冷媒與合成原料。"
  },
  {
    id: "rn", formula: "Rn", name: "氡氣", mw: 222.02, accept: ["Rn"], kind: "元素氣體",
    tests: {
        ms: "M⁺ m/z 222；同位素 220、219",
        radioactivity: "α 放射性（氡-222，半衰期約 3.8 天）",
            water: "微溶",
      },
    info: "放射性稀有氣體，主要同位素為氡-222；由鐳衰變產生。室內積累會增加肺癌風險。"
  },
  {
    id: "b2h6", formula: "B2H6", name: "乙硼烷", mw: 27.67, accept: ["B2H6"], kind: "無機氣體",
    tests: {
        odor: "特殊甜味／刺鼻",
        water: "與水反應；產生氣泡",
        litmus: "變紅（弱酸性）",
        combustion: "極易燃；可自燃",
            flame: "綠色；冒白色煙霧（B2O3）",
        ir: "2525、1600 cm⁻¹",
        irFingerprint: "1170 cm⁻¹",
            ms: "M⁺ m/z 28/27/26（B 同位素；28 為主）",
            msFragments: "碎片 27、26、23、11",
            kmno4: "紫紅色褪去",
      },
    info: "無色、極易燃的氣體，遇水水解。高毒，用於有機合成與半導體摻雜。"
  },
  {
    id: "nf3", formula: "NF3", name: "三氟化氮", mw: 71, accept: ["NF3"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        combustion: "不燃；高溫下分解，具強氧化性",
            irFingerprint: "1032、907、647、492 cm⁻¹",
        ms: "M⁺ m/z 71",
        msFragments: "碎片 52、33、14",
        dipole: "0.234 D"
      },
    info: "無色、幾乎無味的強溫室氣體；高溫下分解並具強氧化性，與還原劑不相容；用於半導體與 LCD 清洗。高濃度有窒息風險。"
  },
  {
    id: "ash3", formula: "AsH3", name: "砷化氫", mw: 77.95, accept: ["AsH3"], kind: "無機氣體",
    tests: {
        odor: "蒜臭／魚腥味",
        water: "微溶",
        combustion: "可燃",
        flame: "淡藍色；冒白色煙霧",
        kmno4: "紫紅色褪去",
        agno3: "黑色沉澱；不溶於氨水",
        bromine: "橙紅色褪去",
        marsh: "通過加熱管後，管壁出現黑褐色砷鏡（As）",
        ir: "2126 cm⁻¹",
        irFingerprint: "906 cm⁻¹",
        ms: "M⁺ m/z 78",
        msFragments: "碎片 77、75",
        dipole: "0.20 D"
      },
    info: "劇毒、可燃；常溫下為無色氣體。半導體製程中用於砷摻雜。"
  },
  {
    id: "h2se", formula: "H2Se", name: "硒化氫", mw: 80.98, accept: ["H2Se"], kind: "無機氣體",
    tests: {
        odor: "腐敗蛋味／蒜味",
        water: "可溶",
        litmus: "變紅（弱酸性）",
        combustion: "可燃",
            flame: "淡藍色；冒白色煙霧",
      kmno4: "紫紅色褪去",
      agno3: "黑色沉澱；不溶於氨水",
      bromine: "橙紅色褪去",
      marsh: "通過加熱管後，管壁出現紅棕色硒鏡（Se）",
      leadAcetate: "試紙變黑",
      ir: "2358 cm⁻¹",
      irFingerprint: "1034 cm⁻¹",
      ms: "M⁺ m/z 80/82（Se 同位素；82 為主）",
      dipole: "0.67 D",
            msFragments: "SeH⁺ 79/81、Se⁺ 78/80",
            uvvis: "UV 有吸收（約 200–260 nm）",
      },
    info: "劇毒、具惡臭；比硫化氫更強的還原劑。用於硒化合物合成與半導體研究。"
  },
  {
    id: "h2te", formula: "H2Te", name: "碲化氫", mw: 129.62, accept: ["H2Te"], kind: "無機氣體",
    tests: {
        odor: "腐敗蒜味",
        water: "可溶",
        litmus: "變紅",
        combustion: "可燃",
            flame: "淡藍色；冒白色煙霧",
      kmno4: "紫紅色褪去",
      agno3: "黑色沉澱；不溶於氨水",
      bromine: "橙紅色褪去",
      marsh: "通過加熱管後，管壁出現灰黑色碲鏡（Te）",
      leadAcetate: "試紙變黑",
      ir: "2100 cm⁻¹",
        irFingerprint: "900 cm⁻¹",
        ms: "M⁺ m/z 128/130/132（Te 同位素）",
        dipole: "約 0.2 D",
            msFragments: "HTe⁺ 129/131/133、Te⁺ 128/130/132",
            uvvis: "UV 有強吸收（240 nm 附近，長波尾至約 400 nm）",
      },
    info: "不穩定、劇毒的無色氣體；容易分解，主要用於研究。"
  },
  {
    id: "ch3sh", formula: "CH3SH", name: "甲硫醇", mw: 48.11, accept: ["CH3SH","CH4S"], kind: "有機氣體",
    tests: {
        baCl2: "白色沉澱",
        odor: "腐爛椰菜／臭鼬味",
        water: "微溶",
        combustion: "可燃",
        flame: "淡藍色",
        kmno4: "紫紅色褪去",
        agno3: "淡黃色沉澱；不溶於氨水",
        bromine: "橙紅色褪去",
        ir: "2950、2575 cm⁻¹",
        irFingerprint: "1430、704 cm⁻¹",
        ms: "M⁺ m/z 48",
        msFragments: "碎片 47、15",
        dipole: "1.52 D",
            uvvis: "約 235 nm 有吸收（S–H n→σ*）",
      },
    info: "極臭、易燃的有機氣體；天然氣加臭劑與有機合成中間體。"
  },
  {
    id: "c2h5cl", formula: "C2H5Cl", name: "氯乙烷", mw: 64.51, accept: ["C2H5Cl","CH3CH2Cl"], kind: "有機氣體",
    tests: {
        odor: "醚味／微甜",
        water: "微溶",
        combustion: "可燃",
            flame: "淡綠色，帶煙",
        ir: "2980 cm⁻¹",
            irFingerprint: "1450、1280、786、680 cm⁻¹",
        ms: "M⁺ m/z 64/66（3:1）",
        msFragments: "碎片 63/65、29",
        dipole: "2.05 D"
      },
    info: "易燃、有毒；曾用作局部麻醉與冷媒，現多用於化工合成。"
  },
  {
    id: "c2n2", formula: "C2N2", name: "氰氣", mw: 52.03, accept: ["C2N2","NCCN"], kind: "無機氣體",
    tests: {
        odor: "刺激苦杏仁味",
            water: "可溶；水解成 HCN 與氰酸",
        combustion: "可燃",
        flame: "粉紅／紫紅色",
        ir: "2158 cm⁻¹",
        ms: "M⁺ m/z 52",
        msFragments: "碎片 26、25",
            litmus: "變紅（水解生成 HCN／氰酸）",
            agno3: "白色沉澱；溶於氨水",
            uvvis: "UV 有吸收（約 200–230 nm；210/220 nm 帶）",
      },
    info: "氰氣，無色、劇毒、可燃；用於有機合成與焊接。"
  },
  {
    id: "geh4", formula: "GeH4", name: "甲鍺烷", mw: 76.66, accept: ["GeH4"], kind: "無機氣體",
    tests: {
        odor: "微弱惡臭",
        combustion: "自燃；在空氣中燃燒",
            flame: "淡藍色；冒白色煙霧",
        marsh: "通過加熱管後，管壁出現灰黑色鍺鏡（Ge）",
        ir: "2115 cm⁻¹",
        irFingerprint: "930 cm⁻¹",
        ms: "M⁺ m/z 74/76/78（Ge 同位素）",
            msFragments: "GeH₃⁺ 73/75/77、GeH₂⁺ 72/74/76、Ge⁺ 70/72/74",
      },
    info: "甲鍺烷；自燃、劇毒，用於半導體鍺摻雜。"
  },
  {
    id: "si2h6", formula: "Si2H6", name: "乙矽烷", mw: 62.22, accept: ["Si2H6"], kind: "無機氣體",
    tests: {
        odor: "刺激性",
        combustion: "自燃",
        flame: "淡藍色",
        marsh: "通過加熱管後，管壁出現褐黑色矽鏡（Si）",
        ir: "2150 cm⁻¹",
        irFingerprint: "860 cm⁻¹",
        ms: "M⁺ m/z 62",
            msFragments: "碎片 60、61、59、31",
      },
    info: "乙矽烷；自燃，用於半導體矽薄膜沉積。"
  },
  {
    id: "cof2", formula: "COF2", name: "碳醯氟", mw: 66.01, accept: ["COF2"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "與水反應；冒白煙並產生氣泡",
        litmus: "變紅",
        limewater: "白色沉澱",
        ir: "1925 cm⁻¹",
            irFingerprint: "1249、965、626 cm⁻¹",
        ms: "M⁺ m/z 66",
            msFragments: "碎片 47、28、31、19",
        dipole: "0.95 D",
            uvvis: "200–230 nm 有弱吸收",
      },
    info: "碳醯氟；劇毒、腐蝕性，遇水生成 HF 與 CO₂。用於有機合成。"
  },
  {
    id: "so2f2", formula: "SO2F2", name: "硫醯氟", mw: 102.06, accept: ["SO2F2"], kind: "無機氣體",
    tests: {
        water: "難溶",
            irFingerprint: "1269、885、848、544 cm⁻¹",
        ms: "M⁺ m/z 102",
        msFragments: "碎片 83、64、48",
            dipole: "約 1.11 D",
            ir: "1502 cm⁻¹",
      },
    info: "硫醯氟；無色、無味的溫室氣體，用作薰蒸劑。"
  },
  {
    id: "nocl", formula: "NOCl", name: "亞硝醯氯", mw: 65.46, accept: ["NOCl"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "黃色",
        odor: "刺鼻",
        water: "與水反應；冒白煙",
        litmus: "變紅",
        combustion: "不燃；強氧化性",
        ki: "試紙變藍（強氧化性）",
        agno3: "白色沉澱；溶於稀氨水",
        ir: "1800 cm⁻¹",
        irFingerprint: "595、332 cm⁻¹",
        ms: "M⁺ m/z 65/67（3:1）",
        msFragments: "碎片 30、35/37",
        uvvis: "可見光吸收（黃色）",
        dipole: "1.90 D"
      },
    info: "亞硝醯氯；黃色、劇毒、腐蝕性氣體，用於有機合成。"
  },
  {
    id: "pf3", formula: "PF3", name: "三氟化磷", mw: 87.95, accept: ["PF3"], kind: "無機氣體",
    tests: {
            odor: "幾乎無味／無味",
            water: "與水緩慢反應；不發煙",
        litmus: "變紅",
            irFingerprint: "892、860、694 cm⁻¹",
        ms: "M⁺ m/z 88",
        msFragments: "碎片 69、50、31",
        dipole: "1.03 D",
            kmno4: "紫紅色褪去",
            bromine: "橙紅色褪去",
            limewater: "白色沉澱",
      },
    info: "三氟化磷；無色、劇毒的氣體，較重要的配位化學試劑。"
  },
  {
    id: "pf5", formula: "PF5", name: "五氟化磷", mw: 125.97, accept: ["PF5"], kind: "無機氣體",
    tests: {
        odor: "刺激性",
        water: "與水劇烈反應；冒大量白煙",
        litmus: "變紅",
            irFingerprint: "1024、945、575 cm⁻¹",
        ms: "M⁺ m/z 126",
        msFragments: "碎片 107、88、69",
            appearance: "無色氣體；遇濕空氣發白煙",
            limewater: "白色沉澱",
      },
    info: "五氟化磷；強路易斯酸，遇水劇烈反應，用於催化與半導體。"
  },
  {
    id: "sef6", formula: "SeF6", name: "六氟化硒", mw: 192.95, accept: ["SeF6"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        water: "難溶",
            irFingerprint: "780、437 cm⁻¹",
            ms: "M⁺ m/z 190/191/192/194/196（Se 同位素；194 為主）",
            msFragments: "碎片 175、156（⁸⁰Se）；173、154（⁷⁸Se）",
            odor: "特殊惡臭（repulsive）",
      },
    info: "六氟化硒；無色、帶特殊惡臭的有毒氣體，常溫相當惰性，無重要商業用途。"
  },
  {
    id: "clf3", formula: "ClF3", name: "三氟化氯", mw: 92.45, accept: ["ClF3"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        odor: "刺激性",
        water: "與水劇烈反應；冒白煙並產生氣泡",
        litmus: "先紅後漂白",
        combustion: "不燃；極強氧化性，可助燃",
        ki: "試紙變藍（強氧化性）",
        agno3: "白色沉澱；溶於稀氨水",
            irFingerprint: "752、702、530 cm⁻¹",
        ms: "M⁺ m/z 92/94（3:1）",
            msFragments: "碎片 54/56（ClF⁺）、35/37（Cl⁺）",
        dipole: "約 0.6 D",
            limewater: "白色沉澱",
            uvvis: "200–470 nm 有吸收（207 nm 極大；290/340 nm 弱帶）",
      },
    info: "三氟化氯；極強氧化劑與氟化劑，劇毒、腐蝕性，遇水猛烈反應。"
  },
  {
    id: "f2o", formula: "F2O", name: "二氟化氧", mw: 54, accept: ["F2O","OF2"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
            odor: "特殊臭味（peculiar, foul）",
            water: "微溶；緩慢水解（生成 HF、O2）",
        combustion: "不燃；強氧化性，可助燃",
        ki: "試紙變藍（強氧化性）",
            irFingerprint: "928、831、461 cm⁻¹",
        ms: "M⁺ m/z 54",
        msFragments: "碎片 38、19",
        dipole: "0.30 D",
            limewater: "白色沉澱",
            uvvis: "210–546 nm 有吸收（弱）",
      },
    info: "二氟化氧；無色、強氧化性、劇毒氣體。用於特殊氟化反應。"
  },
  {
    id: "so2", formula: "SO2", name: "二氧化硫", mw: 64.06, accept: ["SO2"], kind: "無機氣體",
    tests: {
        baCl2: "白色沉澱",
        odor: "刺激性嗆鼻",
        water: "可溶（1:40）",
        litmus: "變紅",
        limewater: "白色沉澱；過量時溶解",
        kmno4: "紫紅色褪去",
        bromine: "橙紅色褪去",
        irFingerprint: "1362、1151、518 cm⁻¹",
        ms: "M⁺ m/z 64",
        msFragments: "碎片 48、32、16",
        uvvis: "290–320 nm 有吸收",
        dipole: "1.63 D",
            agno3: "白色沉澱；溶於稀氨水",
      },
    info: "刺激性、窒息性氣體；主要空氣污染物，溶於水形成亞硫酸。用於硫酸製造、漂白與防腐。"
  },
  {
    id: "bcl3", formula: "BCl3", name: "三氯化硼", mw: 117.17, accept: ["BCl3"], kind: "無機氣體",
    tests: {
        appearance: "無色氣體；遇濕空氣發白煙",
        odor: "刺鼻",
        water: "與水反應；冒白煙",
        litmus: "變紅",
        agno3: "白色沉澱；溶於稀氨水",
        irFingerprint: "958、660 cm⁻¹",
            ms: "M⁺ m/z 115/116/117/118/120（B/Cl 同位素）",
        msFragments: "碎片 81、46、35/37"
      },
    info: "強路易斯酸，遇水猛烈水解產生 HCl；用於有機合成與半導體製程。"
  },
  {
    id: "n2f4", formula: "N2F4", name: "四氟化二氮", mw: 104.01, accept: ["N2F4"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
            odor: "霉味（特殊惡臭）",
        water: "難溶",
        combustion: "不燃；強氧化性",
            irFingerprint: "1014、968、939、700、459 cm⁻¹",
        ms: "M⁺ m/z 104",
        msFragments: "碎片 66、52、33、14",
            dipole: "約 0.26 D",
            ki: "試紙變藍（強氧化性）",
      },
    info: "四氟化二氮；無色、強氧化性氣體，用於有機氟化與合成。"
  },
  {
    id: "cl2o", formula: "Cl2O", name: "一氧化二氯", mw: 86.9, accept: ["Cl2O","OCl2"], kind: "無機氣體",
    tests: {
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        appearance: "黃褐色",
        odor: "刺激性",
        water: "可溶；溶液呈淡黃色，有漂白味",
        litmus: "先紅後漂白",
        combustion: "不燃；強氧化性，可助燃",
        ki: "試紙變藍（強氧化性）",
            irFingerprint: "671、631、296 cm⁻¹",
        ms: "M⁺ m/z 86/88/90（Cl 同位素）",
            msFragments: "碎片 51、35/37、70/72（Cl₂⁺）",
            dipole: "約 0.78 D",
            uvvis: "220–380 nm 有強吸收；可見光弱吸收（黃褐色）",
      },
    info: "一氧化二氯；黃褐色、強氧化性氣體，易爆；用於漂白與化學合成。"
  },
  {
    id: "gef4", formula: "GeF4", name: "四氟化鍺", mw: 148.63, accept: ["GeF4"], kind: "無機氣體",
    tests: {
            odor: "蒜味（刺激性）",
        water: "與水反應；產生白色沉澱，冒白煙",
        litmus: "變紅",
        irFingerprint: "820、680 cm⁻¹",
            ms: "M⁺ m/z 146/148/149/150/152（Ge 同位素）",
            msFragments: "碎片 131/112/93（⁷⁴Ge）、129/110/91（⁷²Ge）、127/108/89（⁷⁰Ge）",
            appearance: "無色氣體；遇濕空氣強烈發白煙",
            limewater: "白色沉澱",
      },
    info: "四氟化鍺；無色、遇水水解的刺激性氣體，用於半導體。"
  },
  {
    id: "ch5n", formula: "CH5N", name: "甲胺", mw: 31.06, accept: ["CH5N","CH3NH2"], kind: "有機氣體",
    tests: {
        whiteFume: "白煙",
        nessler: "黃色沉澱",
        odor: "魚腥味／氨味",
        water: "極易溶",
        litmus: "變藍",
        combustion: "可燃",
        flame: "淡黃色",
        ir: "3360、2820、1600 cm⁻¹",
        irFingerprint: "1040 cm⁻¹",
        ms: "M⁺ m/z 31",
        msFragments: "碎片 30、29、15",
        dipole: "1.31 D"
      },
    info: "無色、魚腥味、易燃的鹼性氣體；用於製藥、農藥與有機合成。"
  },
  {
    id: "c2h7n", formula: "C2H7N", name: "二甲胺", mw: 45.08, accept: ["C2H7N","(CH3)2NH","CH3NHCH3"], kind: "有機氣體",
    tests: {
        whiteFume: "白煙",
        nessler: "白色沉澱",
        odor: "魚腥味／氨味",
        water: "極易溶",
        litmus: "變藍",
        combustion: "可燃",
        flame: "淡黃色",
        ir: "3300、2820 cm⁻¹",
        irFingerprint: "1460、1020 cm⁻¹",
        ms: "M⁺ m/z 45",
        msFragments: "碎片 44、43、30",
        dipole: "1.03 D"
      },
    info: "無色、魚腥味、易燃的鹼性氣體；用於製藥與有機合成。"
  },
  {
    id: "c3h9n", formula: "C3H9N", name: "三甲胺", mw: 59.11, accept: ["C3H9N","(CH3)3N","N(CH3)3"], kind: "有機氣體",
    tests: {
        whiteFume: "白煙",
        nessler: "白色沉澱",
        odor: "強烈魚腥味",
        water: "極易溶",
        litmus: "變藍",
        combustion: "可燃",
        flame: "淡黃色",
        ir: "2960、2820 cm⁻¹",
        irFingerprint: "1460、1020 cm⁻¹",
        ms: "M⁺ m/z 59",
        msFragments: "碎片 58、44、30",
        dipole: "0.612 D"
      },
    info: "無色、魚腥味、易燃的鹼性氣體；用於有機合成與殺菌。"
  },
  {
    id: "c2h6o", formula: "C2H6O", name: "二甲醚", mw: 46.07, accept: ["C2H6O","CH3OCH3"], kind: "有機氣體",
    tests: {
        odor: "醚味",
        water: "可溶",
        combustion: "可燃",
        flame: "淡藍色",
        ir: "2950、2820 cm⁻¹",
        irFingerprint: "1460、1150、925 cm⁻¹",
        ms: "M⁺ m/z 46",
        msFragments: "碎片 45、29、15",
        dipole: "1.30 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色、醚味、易燃氣體；用於溶劑、冷媒與燃料。"
  },
  {
    id: "c2h4o", formula: "C2H4O", name: "環氧乙烷", mw: 44.05, accept: ["C2H4O","(CH2)2O"], kind: "有機氣體",
    tests: {
        odor: "微甜／醚味",
        water: "可溶",
        combustion: "可燃",
        flame: "淡黃色",
        ir: "3050 cm⁻¹",
        irFingerprint: "1260、880、840 cm⁻¹",
        ms: "M⁺ m/z 44",
        msFragments: "碎片 43、29、15",
        dipole: "1.89 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色醚味氣體；致癌、易燃，用於醫療器械滅菌與化工。"
  },
  {
    id: "c3h6", formula: "C3H6", name: "丙烯", mw: 42.08, accept: ["C3H6"], kind: "有機氣體",
    tests: {
        odor: "微弱甜味",
        water: "微溶",
        combustion: "可燃",
        flame: "明亮黃色，有黑煙",
        kmno4: "紫紅色褪去",
        bromine: "橙紅色褪去",
        ir: "3010、1640 cm⁻¹",
        irFingerprint: "1378、990、912 cm⁻¹",
        ms: "M⁺ m/z 42",
        msFragments: "碎片 41、39、27",
        dipole: "0.366 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色、易燃氣體；聚丙烯原料。"
  },
  {
    id: "c3h4", formula: "C3H4", name: "丙炔", mw: 40.06, accept: ["C3H4","CH3CCH"], kind: "有機氣體",
    tests: {
        cucl: "紅色沉澱",
        odor: "微弱甜味",
        water: "微溶",
        combustion: "可燃",
        flame: "明亮黃色，有黑煙",
        kmno4: "紫紅色褪去",
        agno3: "加入氨性硝酸銀後，出現白色／淡黃色沉澱",
        bromine: "橙紅色褪去",
        ir: "3320、2120 cm⁻¹",
        irFingerprint: "1450、630 cm⁻¹",
        ms: "M⁺ m/z 40",
        msFragments: "碎片 39、38、15",
        dipole: "0.75 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色、易燃氣體；有機合成原料。"
  },
  {
    id: "c4h6", formula: "C4H6", name: "1,3-丁二烯", mw: 54.09, accept: ["C4H6"], kind: "有機氣體",
    tests: {
        odor: "微甜／芳香味",
        water: "難溶",
        combustion: "可燃",
        flame: "明亮黃色，有黑煙",
        kmno4: "紫紅色褪去",
        bromine: "橙紅色褪去",
        ir: "3090、3010、1640、1595 cm⁻¹",
        irFingerprint: "990、910 cm⁻¹",
        ms: "M⁺ m/z 54",
        msFragments: "碎片 53、39、27",
            uvvis: "約 217 nm 有強吸收（共軛雙鍵 π→π*）",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色、易燃氣體；合成橡膠與塑膠原料。"
  },
  {
    id: "c4h8", formula: "C4H8", name: "1-丁烯", mw: 56.11, accept: ["C4H8"], kind: "有機氣體",
    tests: {
        odor: "微弱甜味",
        water: "微溶",
        combustion: "可燃",
        flame: "明亮黃色，有黑煙",
        kmno4: "紫紅色褪去",
        bromine: "橙紅色褪去",
        ir: "3080、2980、1640 cm⁻¹",
        irFingerprint: "990、910 cm⁻¹",
        ms: "M⁺ m/z 56",
        msFragments: "碎片 55、41、29",
        dipole: "約 0.34 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色、易燃氣體；聚烯烴原料。"
  },
  {
    id: "c4h10", formula: "C4H10", name: "丁烷", mw: 58.12, accept: ["C4H10","CH3CH2CH2CH3"], kind: "有機氣體",
    tests: {
        combustion: "可燃",
        flame: "淡藍色",
        ir: "2960、2930 cm⁻¹",
        irFingerprint: "1460、1380、1050 cm⁻¹",
        ms: "M⁺ m/z 58",
        msFragments: "碎片 43、29、15",
        dipole: "約 0.05 D",
            cuo: "黑色固體變紅；管壁出現水珠",
      },
    info: "無色、易燃氣體；打火機與液化石油氣成分。"
  },
  {
    id: "c2h3cl", formula: "C2H3Cl", name: "氯乙烯", mw: 62.5, accept: ["C2H3Cl"], kind: "有機氣體",
    tests: {
        odor: "微甜／醚味",
        water: "微溶",
        combustion: "可燃",
        flame: "淡黃色",
        ir: "3090、2980、1610 cm⁻¹",
        irFingerprint: "940、720 cm⁻¹",
        ms: "M⁺ m/z 62/64（3:1）",
        msFragments: "碎片 61/63、35/37",
        dipole: "1.45 D",
            bromine: "橙紅色褪去",
            kmno4: "紫紅色褪去",
      },
    info: "氯乙烯；致癌、易燃，是 PVC 的單體。"
  },
  {
    id: "c2h3f", formula: "C2H3F", name: "氟乙烯", mw: 46.04, accept: ["C2H3F"], kind: "有機氣體",
    tests: {
        odor: "微甜／醚味",
            water: "難溶",
        combustion: "可燃",
        flame: "淡藍色",
        ir: "3100、3000、1640 cm⁻¹",
        irFingerprint: "940、900 cm⁻¹",
        ms: "M⁺ m/z 46",
        msFragments: "碎片 45、19",
        dipole: "1.42 D",
            bromine: "橙紅色褪去",
            kmno4: "紫紅色褪去",
      },
    info: "無色、易燃氣體；氟聚合物原料。"
  },
  {
    id: "c2h2f2", formula: "C2H2F2", name: "1,1-二氟乙烯", mw: 64.03, accept: ["C2H2F2","CH2CF2"], kind: "有機氣體",
    tests: {
        odor: "醚味",
        water: "微溶",
        combustion: "可燃",
        flame: "淡藍色",
        ir: "3150、1750 cm⁻¹",
        irFingerprint: "1300、950、840 cm⁻¹",
        ms: "M⁺ m/z 64",
        msFragments: "碎片 63、45、33",
        dipole: "1.34 D",
            bromine: "橙紅色褪去",
            kmno4: "紫紅色褪去",
      },
    info: "1,1-二氟乙烯；易燃氣體，聚偏二氟乙烯（PVDF）單體。"
  },
  {
    id: "c2f4", formula: "C2F4", name: "四氟乙烯", mw: 100.02, accept: ["C2F4","CF2CF2"], kind: "有機氣體",
    tests: {
        water: "難溶",
        combustion: "可燃；可能發生爆炸性自聚",
        flame: "淡藍色",
        irFingerprint: "1337、1186、1018 cm⁻¹",
        ms: "M⁺ m/z 100",
        msFragments: "碎片 81、50、31",
            bromine: "橙紅色褪去",
            kmno4: "紫紅色褪去",
      },
    info: "四氟乙烯；無色、易燃氣體，PTFE（鐵氟龍）單體，可能自聚。"
  },
  {
    id: "c3f6", formula: "C3F6", name: "六氟丙烯", mw: 150.02, accept: ["C3F6"], kind: "有機氣體",
    tests: {
        water: "難溶",
        ir: "1790 cm⁻¹",
        irFingerprint: "1350、1250、1180 cm⁻¹",
        ms: "M⁺ m/z 150",
        msFragments: "碎片 131、100、81",
        dipole: "約 0.4 D",
            bromine: "橙紅色褪去",
            kmno4: "紫紅色褪去",
      },
    info: "六氟丙烯；無色氣體，用於氟橡膠與氟塑料。"
  },
  {
    id: "asf5", formula: "AsF5", name: "五氟化砷", mw: 169.91, accept: ["AsF5"], kind: "無機氣體",
    tests: {
        appearance: "無色氣體；遇濕空氣發白煙",
        odor: "刺激性",
        water: "與水劇烈反應；冒大量白煙",
        litmus: "變紅",
        marsh: "與還原劑劇烈反應（可能爆炸），無法形成鏡",
        irFingerprint: "811、786 cm⁻¹",
        ms: "M⁺ m/z 170",
        msFragments: "碎片 151、132、113、94、75",
            limewater: "白色沉澱",
      },
    info: "五氟化砷；無色、強路易斯酸性與氟化性氣體，遇水劇烈水解，與還原劑接觸可能劇烈反應甚至爆炸；用於有機合成與半導體。"
  },
  {
    id: "ch5as", formula: "CH5As", name: "甲基砷化氫", mw: 91.97, accept: ["CH5As","CH3AsH2"], kind: "有機氣體",
    tests: {
        odor: "蒜臭／魚腥味",
            water: "難溶",
        combustion: "可燃",
            flame: "淡藍色；冒白色煙霧",
        kmno4: "紫紅色褪去",
        agno3: "黑色沉澱；不溶於氨水",
        bromine: "橙紅色褪去",
        marsh: "通過加熱管後，管壁出現黑褐色砷鏡（As）",
        ir: "2970、2920、2120 cm⁻¹",
        irFingerprint: "1400、900 cm⁻¹",
        ms: "M⁺ m/z 92",
        msFragments: "碎片 91、77、75、15",
        dipole: "0.84 D"
      },
    info: "甲基砷化氫（甲基胂）；無色、劇毒、易燃且具蒜臭的氣體；馬氏試砷法呈現砷鏡。"
  },
  {
    id: "sbh3", formula: "SbH3", name: "銻化氫", mw: 124.78, accept: ["SbH3"], kind: "無機氣體",
    tests: {
        odor: "腐敗蛋味／刺激",
        water: "微溶",
        combustion: "可燃",
            flame: "淡藍綠色（或藍白色）",
        kmno4: "紫紅色褪去",
        agno3: "黑色沉澱；不溶於氨水",
        bromine: "橙紅色褪去",
        marsh: "通過加熱管後，管壁出現烏黑色銻鏡（Sb）",
        ir: "1894 cm⁻¹",
        irFingerprint: "831 cm⁻¹",
        ms: "M⁺ m/z 124/126（Sb 同位素）",
        msFragments: "Sb⁺ 121/123",
        dipole: "0.12 D"
      },
    info: "銻化氫（stibine）；無色、劇毒、易燃且不穩定；受熱分解，馬氏試砷法可生成烏黑色銻鏡。"
  },
  {
    id: "snh4", formula: "SnH4", name: "錫化氫", mw: 122.74, accept: ["SnH4"], kind: "無機氣體",
    tests: {
        odor: "不適惡臭",
        combustion: "自燃；在空氣中自行燃燒",
        flame: "淡灰藍色",
        marsh: "通過加熱管後，管壁出現銀灰色錫鏡（Sn）",
        ir: "1910 cm⁻¹",
        irFingerprint: "675 cm⁻¹",
        ms: "M⁺ m/z 120/122/124（Sn 同位素）",
        msFragments: "Sn⁺ 116/118/120",
            agno3: "黑色沉澱；不溶於氨水",
            kmno4: "紫紅色褪去",
      },
    info: "錫化氫（stannane）；無色、劇毒、可自燃且極不穩定；受熱分解，管壁生成銀灰色錫鏡。"
  },
  {
    id: "bih3", formula: "BiH3", name: "鉍化氫", mw: 212.00, accept: ["BiH3"], kind: "無機氣體",
    tests: {
        odor: "魚腥味",
        combustion: "可燃",
        flame: "淡藍色",
        agno3: "黑色沉澱；不溶於氨水",
        marsh: "通過加熱管後，管壁出現銀灰色鉍鏡（Bi）",
        ir: "1733 cm⁻¹",
        irFingerprint: "727、751 cm⁻¹",
        ms: "M⁺ m/z 212",
        msFragments: "碎片 209",
        dipole: "約 0.1 D"
      },
    info: "鉍化氫（bismuthine）；無色、魚腥味、可燃且極不穩定；受熱分解，管壁生成銀灰色鉍鏡。"
  },
  {
    id: "ccl3f", formula: "CCl3F", name: "三氯氟甲烷", mw: 137.37, accept: ["CCl3F","CFCl3"], kind: "有機氣體",
    tests: {
        odor: "醚味",
            irFingerprint: "1080、840、535、401 cm⁻¹",
        ms: "M⁺ m/z 136/138/140（Cl 同位素）",
        msFragments: "碎片 101/103/105、66",
        dipole: "0.45 D",
            water: "微溶",
      },
    info: "CFC-11；曾用作冷媒與發泡劑，會破壞臭氧層，已被淘汰。"
  },
  {
    id: "ccl2f2", formula: "CCl2F2", name: "二氯二氟甲烷", mw: 120.91, accept: ["CCl2F2","CF2Cl2"], kind: "有機氣體",
    tests: {
            irFingerprint: "1150、1100、880、660、500 cm⁻¹",
        ms: "M⁺ m/z 120/122/124（Cl 同位素）",
        msFragments: "碎片 101/103、85/87、66",
        dipole: "0.51 D",
      },
    info: "CFC-12；常見舊式冷媒與噴霧推進劑，會破壞臭氧層。"
  },
  {
    id: "chclf2", formula: "CHClF2", name: "氯二氟甲烷", mw: 86.47, accept: ["CHClF2","CHF2Cl"], kind: "有機氣體",
    tests: {
        odor: "微甜味",
            ir: "3000 cm⁻¹",
            irFingerprint: "1310、1100、760、480 cm⁻¹",
        ms: "M⁺ m/z 86/88（Cl 同位素）",
        msFragments: "碎片 67/69、51、31",
        dipole: "1.41 D",
            water: "微溶",
      },
    info: "HCFC-22；常見冷氣冷媒，臭氧層破壞力低於 CFC，但仍受管制。"
  },
  {
    id: "chf3", formula: "CHF3", name: "三氟甲烷", mw: 70.01, accept: ["CHF3"], kind: "有機氣體",
    tests: {
            ir: "3030 cm⁻¹",
            irFingerprint: "1150、700、510 cm⁻¹",
        ms: "M⁺ m/z 70",
        msFragments: "碎片 51、31",
        dipole: "1.65 D",
      },
    info: "HFC-23；冷媒與半導體製程副產物，是很強的溫室氣體。"
  },
  {
    id: "ch2f2", formula: "CH2F2", name: "二氟甲烷", mw: 52.02, accept: ["CH2F2"], kind: "有機氣體",
    tests: {
        combustion: "可燃",
        flame: "淡藍色",
            ir: "3015 cm⁻¹",
            irFingerprint: "1110、1090、530 cm⁻¹",
        ms: "M⁺ m/z 52",
        msFragments: "碎片 33、32",
        dipole: "1.97 D",
            water: "微溶",
      },
    info: "HFC-32；常見冷媒組分，可燃，溫暖化潛勢較低。"
  },
  {
    id: "c2h3f3", formula: "C2H3F3", name: "1,1,1-三氟乙烷", mw: 84.04, accept: ["C2H3F3","CH3CF3"], kind: "有機氣體",
    tests: {
        combustion: "可燃",
        flame: "淡藍色",
            ir: "2990 cm⁻¹",
            irFingerprint: "1300、970、960、545 cm⁻¹",
        ms: "M⁺ m/z 84",
        msFragments: "碎片 69、64、33",
            dipole: "約 2.34 D",
      },
    info: "HFC-143a；常見冷媒混合物組分，易燃，溫暖化潛勢高。"
  },
  {
    id: "c2h2f4", formula: "C2H2F4", name: "1,1,1,2-四氟乙烷", mw: 102.03, accept: ["C2H2F4","CH2FCF3","CF3CH2F"], kind: "有機氣體",
    tests: {
        odor: "微甜／醚味",
            ir: "2980 cm⁻¹",
            irFingerprint: "1280、1120、1020、980、840、660 cm⁻¹",
        ms: "M⁺ m/z 102",
        msFragments: "碎片 83、69、51、33",
        dipole: "2.06 D",
      },
    info: "HFC-134a；汽車與雪櫃常用冷媒，溫暖化潛勢高。"
  },
  {
    id: "c2hf5", formula: "C2HF5", name: "五氟乙烷", mw: 120.02, accept: ["C2HF5","CHF2CF3"], kind: "有機氣體",
    tests: {
            ir: "2980 cm⁻¹",
            irFingerprint: "1350、1150、800、680 cm⁻¹",
        ms: "M⁺ m/z 120",
        msFragments: "碎片 101、69、51",
        dipole: "1.56 D",
      },
    info: "HFC-125；滅火劑與冷媒混合物組分，溫暖化潛勢高。"
  },
  {
    id: "c2h4f2", formula: "C2H4F2", name: "1,1-二氟乙烷", mw: 66.05, accept: ["C2H4F2","CH3CHF2"], kind: "有機氣體",
    tests: {
        combustion: "可燃",
        flame: "淡藍色",
            ir: "2980 cm⁻¹",
            irFingerprint: "1430、1180、1030、560 cm⁻¹",
        ms: "M⁺ m/z 66",
        msFragments: "碎片 51、33、31",
        dipole: "約 2.1 D",
      },
    info: "HFC-152a；噴霧推進劑與冷媒，易燃，溫暖化潛勢較低。"
  },
  {
    id: "c3hf7", formula: "C3HF7", name: "1,1,1,2,3,3,3-七氟丙烷", mw: 170.03, accept: ["C3HF7","CF3CHFCF3"], kind: "有機氣體",
    tests: {
            ir: "3000 cm⁻¹",
            irFingerprint: "1250、1120、880、750、530 cm⁻¹",
        ms: "M⁺ m/z 170",
        msFragments: "碎片 151、131、100、69、51",
            dipole: "約 1.46 D",
      },
    info: "HFC-227ea（FM-200）；潔淨氣體滅火劑，也用於冷媒。"
  },
  {
    id: "cbrf3", formula: "CBrF3", name: "一溴三氟甲烷", mw: 148.91, accept: ["CBrF3"], kind: "有機氣體",
    tests: {
            irFingerprint: "1100、760、650、550 cm⁻¹",
        ms: "M⁺ m/z 148/150（Br 同位素）",
            msFragments: "碎片 69、50、31",
        dipole: "0.65 D",
      },
    info: "Halon 1301；滅火劑，會破壞臭氧層，已受管制。"
  },
  {
    id: "cbrclf2", formula: "CBrClF2", name: "一溴一氯二氟甲烷", mw: 165.36, accept: ["CBrClF2"], kind: "有機氣體",
    tests: {
            irFingerprint: "1100、860、700、520 cm⁻¹",
        ms: "M⁺ m/z 164/166/168（Br/Cl 同位素）",
            msFragments: "碎片 85/87、129/131、50",
        dipole: "約 0.6 D",
      },
    info: "Halon 1211；手提滅火器用，會破壞臭氧層，已受管制。"
  },
  {
    id: "sf4", formula: "SF4", name: "四氟化硫", mw: 108.06, accept: ["SF4"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
        water: "與水劇烈反應；冒白煙",
        litmus: "變紅",
        limewater: "白色沉澱",
        kmno4: "紫紅色褪去",
        bromine: "橙紅色褪去",
        baCl2: "白色沉澱",
            irFingerprint: "890、730、560 cm⁻¹",
        ms: "M⁺ m/z 108",
        msFragments: "碎片 89、70、51、32",
        dipole: "0.63 D",
            agno3: "白色沉澱；溶於稀氨水",
      },
    info: "四氟化硫；強氟化劑，遇水劇烈反應，具毒性。"
  },
  {
    id: "clcn", formula: "ClCN", name: "氯化氰", mw: 61.47, accept: ["ClCN","CNCl"], kind: "無機氣體",
    tests: {
        odor: "刺激性",
            water: "可溶；緩慢水解（生成 HCl／氰酸）",
        litmus: "變紅",
        agno3: "白色沉澱；溶於稀氨水",
            ir: "2200 cm⁻¹",
        irFingerprint: "780、450 cm⁻¹",
        ms: "M⁺ m/z 61/63（Cl 同位素）",
        msFragments: "碎片 35/37、26",
        dipole: "2.1 D",
      },
    info: "氯化氰；劇毒氣體，曾用作化學戰劑，也是化工中間體。"
  },
  {
    id: "wf6", formula: "WF6", name: "六氟化鎢", mw: 297.84, accept: ["WF6"], kind: "無機氣體",
    tests: {
        odor: "刺鼻",
            water: "與水劇烈反應；冒白煙並出現黃色沉澱",
        litmus: "變紅",
        limewater: "白色沉澱",
            irFingerprint: "712、258 cm⁻¹",
            ms: "M⁺ m/z 296/297/298/300（W 同位素）",
            msFragments: "碎片 277/279/281、258/260/262、239/241/243",
        dipole: "0 D（非極性）",
            appearance: "無色氣體；遇濕空氣發白煙",
      },
    info: "六氟化鎢；半導體鎢沉積用氣體，遇水劇烈水解，具毒性。"
  }
];

// 隨機抽樣難度分級：core = 中學核心、senior = 高中延伸、extension = 大學／工業延伸。
const GAS_LEVELS = {
  // 元素氣體
  h2: "core", he: "core", ne: "core", n2: "core", o2: "core", ar: "core", o3: "core", cl2: "core",
  f2: "senior", kr: "senior", xe: "senior", rn: "extension",
  // 無機氣體
  nh3: "core", co: "core", no: "core", h2s: "core", hcl: "core", co2: "core", n2o: "core", no2: "core", so2: "core",
  hf: "senior", hbr: "senior", hi: "senior", hcn: "senior", bf3: "senior", sif4: "senior", cf4: "senior", sf6: "senior", cocl2: "senior", clo2: "senior",
  sih4: "extension", ph3: "extension", cos: "extension", b2h6: "extension", nf3: "extension", ash3: "extension", h2se: "extension", h2te: "extension",
  c2n2: "extension", geh4: "extension", si2h6: "extension", cof2: "extension", so2f2: "extension", nocl: "extension", pf3: "extension", pf5: "extension",
  sef6: "extension", clf3: "extension", f2o: "extension", bcl3: "extension", n2f4: "extension", cl2o: "extension", gef4: "extension", asf5: "extension",
  sbh3: "extension", snh4: "extension", bih3: "extension", sf4: "extension", clcn: "extension", wf6: "extension",
  // 有機氣體
  ch4: "core", c2h2: "core", c2h4: "core", c2h6: "core", c3h8: "core", c4h10: "core",
  hcho: "senior", ch3cl: "senior", ch3br: "senior", ch3f: "senior", ch3sh: "senior", c2h5cl: "senior",
  ch5n: "senior", c2h7n: "senior", c3h9n: "senior", c2h6o: "senior", c2h4o: "senior", c3h6: "senior",
  c3h4: "senior", c4h6: "senior", c4h8: "senior", c2h3cl: "senior",
  c2h3f: "extension", c2h2f2: "extension", c2f4: "extension", c3f6: "extension", ch5as: "extension",
  ccl3f: "extension", ccl2f2: "extension", chclf2: "extension", chf3: "extension", ch2f2: "extension",
  c2h3f3: "extension", c2h2f4: "extension", c2hf5: "extension", c2h4f2: "extension", c3hf7: "extension",
  cbrf3: "extension", cbrclf2: "extension"
};
