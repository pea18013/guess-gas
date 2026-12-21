/* English localization data for 猜氣 / Guess Gas. Loaded after guess-gas-data.js. */
const KIND_EN = {
  "元素氣體": "Elemental gas",
  "無機氣體": "Inorganic gas",
  "有機氣體": "Organic gas"
};
const KIND_EN_PLURAL = {
  "元素氣體": "Elemental gases",
  "無機氣體": "Inorganic gases",
  "有機氣體": "Organic gases"
};
const GAS_EN = {
  h2: { name: "Hydrogen", info: "The lightest gas; used in ammonia synthesis, fuel cells and hydrogenation. Forms highly explosive mixtures with air." },
  he: { name: "Helium", info: "Inert noble gas; used for cryogenic superconducting cooling, balloons and breathing mixtures." },
  ch4: { name: "Methane", info: "Main component of natural gas; used as fuel. Flammable with air and a greenhouse gas." },
  nh3: { name: "Ammonia", info: "Pungent and corrosive; used in fertilisers, refrigeration and industrial synthesis. Toxic at high concentrations and irritates the respiratory tract." },
  ne: { name: "Neon", info: "Inert noble gas; glows orange-red in a discharge tube; used in neon signs and lasers." },
  co: { name: "Carbon monoxide", info: "Colourless, odourless but highly toxic; binds to haemoglobin. Used in metallurgy and chemical synthesis." },
  n2: { name: "Nitrogen", info: "Main component of air; used as an inert blanket, cryogenic coolant and filler gas." },
  no: { name: "Nitric oxide", info: "Colourless gas that becomes red-brown NO₂ in air. An important signalling molecule; also toxic." },
  o2: { name: "Oxygen", info: "Supports combustion; used in medicine, steelmaking, diving and oxidation reactions. High concentrations increase fire risk." },
  h2s: { name: "Hydrogen sulphide", info: "Rotten-egg odour and highly toxic; causes olfactory fatigue at high concentrations. May form from decaying sulphur compounds and natural gas." },
  hcl: { name: "Hydrogen chloride", info: "Pungent and corrosive; dissolves in water to form hydrochloric acid. Used in chemical synthesis, metal cleaning and PVC production." },
  ar: { name: "Argon", info: "Inert noble gas; used as a welding shield, in lighting and as an insulating gas." },
  co2: { name: "Carbon dioxide", info: "Greenhouse gas; used in carbonating drinks, dry ice and fire extinguishers. High concentrations cause suffocation." },
  n2o: { name: "Nitrous oxide", info: "Laughing gas; used as an anaesthetic and propellant; also supports combustion. Abuse risks hypoxia and nerve damage." },
  no2: { name: "Nitrogen dioxide", info: "Red-brown irritant gas; a major air pollutant; forms nitric acid in water. In equilibrium with N₂O₄." },
  o3: { name: "Ozone", info: "Strong oxidant; stratospheric ozone blocks ultraviolet light, while ground-level ozone is a pollutant and irritates the airways." },
  hf: { name: "Hydrogen fluoride", info: "Highly toxic and corrosive; dissolves in water to form hydrofluoric acid; attacks glass and can cause deep burns." },
  sih4: { name: "Silane", info: "Ignites spontaneously in air; used to deposit silicon films in semiconductor manufacturing." },
  ph3: { name: "Phosphine", info: "Highly toxic and flammable; used in semiconductors and fumigation. Pure phosphine has little odour; impure samples smell of garlic." },
  hcn: { name: "Hydrogen cyanide", info: "Highly toxic; inhibits cellular respiration; its boiling point is near room temperature. Used in chemical synthesis and fumigation." },
  hcho: { name: "Formaldehyde", info: "Irritant and carcinogenic; aqueous formaldehyde is formalin. Used in resins and disinfection, but requires strict precautions." },
  c2h2: { name: "Acetylene", info: "Welding gas; burns with oxygen at high temperature. Explosive with air and may decompose under pressure." },
  c2h4: { name: "Ethylene", info: "Plant hormone; used in polyethylene manufacture and fruit ripening. Flammable and explosive with air." },
  c2h6: { name: "Ethane", info: "A component of natural gas; used as a feedstock for ethylene production by cracking." },
  c3h8: { name: "Propane", info: "Main component of LPG; used for cooking, heating and vehicle fuel." },
  f2: { name: "Fluorine", info: "Extremely strong oxidant; highly toxic and corrosive; reacts violently with many substances." },
  cl2: { name: "Chlorine", info: "Yellow-green and highly toxic; used in water treatment, bleaching and PVC manufacture. High concentrations irritate the respiratory tract." },
  hbr: { name: "Hydrogen bromide", info: "Pungent and corrosive; dissolves in water to form hydrobromic acid. Used in pharmaceuticals and inorganic synthesis." },
  hi: { name: "Hydrogen iodide", info: "Irritant; dissolves in water to form hydroiodic acid. Decomposes to iodine on exposure to light or heat." },
  bf3: { name: "Boron trifluoride", info: "Strong Lewis acid; used in organic synthesis, semiconductors and resin curing. Reacts exothermically with water and is corrosive." },
  sif4: { name: "Silicon tetrafluoride", info: "Irritant; hydrolyses in water to fluorosilicic acid and silica. Used in semiconductor processes." },
  cf4: { name: "Carbon tetrafluoride", info: "Very stable and a strong greenhouse gas; used in semiconductor etching and refrigerant research." },
  sf6: { name: "Sulphur hexafluoride", info: "Extremely stable greenhouse gas; used for insulation and arc quenching in high-voltage equipment." },
  cos: { name: "Carbonyl sulphide", info: "Odorous and flammable; occurs in trace amounts in air and industrial processes; used in semiconductors." },
  cocl2: { name: "Phosgene", info: "Extremely toxic gas that severely damages the lungs; formerly used as a chemical weapon. An important industrial intermediate." },
  kr: { name: "Krypton", info: "Inert noble gas; used in lighting, lasers and flash lamps." },
  xe: { name: "Xenon", info: "Inert noble gas; used in lighting, anaesthesia, ion thrusters and detectors." },
  ch3cl: { name: "Chloromethane", info: "Flammable and toxic; formerly used as a refrigerant and fumigant, now regulated. Also a feedstock for silicones." },
  ch3br: { name: "Bromomethane", info: "Toxic and ozone-depleting; formerly used as a soil fumigant, now strictly regulated." },
  clo2: { name: "Chlorine dioxide", info: "Strong oxidant used for disinfection, bleaching and papermaking; unstable and may explode on heating or exposure to light." },
  ch3f: { name: "Fluoromethane", info: "The simplest fluorinated organic compound; a flammable gas at room temperature. A potent greenhouse gas, used industrially as a refrigerant and synthesis feedstock." },
  rn: { name: "Radon", info: "Radioactive noble gas, mainly radon-222; produced by radium decay. Accumulation indoors increases the risk of lung cancer." },
  b2h6: { name: "Diborane", info: "Colourless, extremely flammable gas; hydrolyses in water. Highly toxic; used in organic synthesis and semiconductor doping." },
  nf3: { name: "Nitrogen trifluoride", info: "Colourless, almost odourless potent greenhouse gas; decomposes at high temperature and is strongly oxidising; incompatible with reducing agents; used in semiconductor and LCD cleaning. High concentrations cause suffocation." },
  ash3: { name: "Arsine", info: "Highly toxic and flammable; a colourless gas at room temperature. Used for arsenic doping in semiconductor manufacturing." },
  h2se: { name: "Hydrogen selenide", info: "Highly toxic with a foul odour; a stronger reducing agent than hydrogen sulphide. Used in selenium compound synthesis and semiconductor research." },
  h2te: { name: "Hydrogen telluride", info: "Unstable, highly toxic colourless gas; decomposes easily; mainly used in research." },
  ch3sh: { name: "Methanethiol", info: "Extremely foul-smelling, flammable organic gas; a natural-gas odourant and organic synthesis intermediate." },
  c2h5cl: { name: "Chloroethane", info: "Flammable and toxic; formerly used as a local anaesthetic and refrigerant, now mainly in chemical synthesis." },
  c2n2: { name: "Cyanogen", info: "Cyanogen; colourless, highly toxic and flammable; used in organic synthesis and welding." },
  geh4: { name: "Germane", info: "Germane; spontaneously flammable and highly toxic; used for germanium doping in semiconductors." },
  si2h6: { name: "Disilane", info: "Disilane; spontaneously flammable; used to deposit silicon films in semiconductor manufacturing." },
  cof2: { name: "Carbonyl fluoride", info: "Carbonyl fluoride; highly toxic and corrosive; forms HF and CO₂ with water. Used in organic synthesis." },
  so2f2: { name: "Sulphuryl fluoride", info: "Sulphuryl fluoride; a colourless, odourless greenhouse gas used as a fumigant." },
  nocl: { name: "Nitrosyl chloride", info: "Nitrosyl chloride; a yellow, highly toxic, corrosive gas used in organic synthesis." },
  pf3: { name: "Phosphorus trifluoride", info: "Phosphorus trifluoride; a colourless, highly toxic gas; an important ligand in coordination chemistry." },
  pf5: { name: "Phosphorus pentafluoride", info: "Phosphorus pentafluoride; a strong Lewis acid that reacts vigorously with water; used in catalysis and semiconductors." },
  sef6: { name: "Selenium hexafluoride", info: "Selenium hexafluoride; a colourless, toxic gas with a repulsive odour; relatively inert at room temperature and has no major commercial use." },
  clf3: { name: "Chlorine trifluoride", info: "Chlorine trifluoride; an extremely strong oxidant and fluorinating agent; highly toxic and corrosive; reacts violently with water." },
  f2o: { name: "Oxygen difluoride", info: "Oxygen difluoride; a colourless, strongly oxidising, highly toxic gas. Used in special fluorination reactions." },
  so2: { name: "Sulphur dioxide", info: "Irritant, suffocating gas; a major air pollutant; dissolves in water to form sulphurous acid. Used in sulphuric acid manufacture, bleaching and preservation." },
  bcl3: { name: "Boron trichloride", info: "Strong Lewis acid; hydrolyses violently in water to HCl; used in organic synthesis and semiconductor processing." },
  n2f4: { name: "Dinitrogen tetrafluoride", info: "Dinitrogen tetrafluoride; a colourless, strongly oxidising gas; used in organic fluorination and synthesis." },
  cl2o: { name: "Dichlorine monoxide", info: "Dichlorine monoxide; a yellow-brown, strongly oxidising gas, explosive; used in bleaching and chemical synthesis." },
  gef4: { name: "Germanium tetrafluoride", info: "Germanium tetrafluoride; a colourless, water-hydrolysing irritant gas; used in semiconductors." },
  ch5n: { name: "Methylamine", info: "Colourless, fishy-smelling, flammable basic gas; used in pharmaceuticals, pesticides and organic synthesis." },
  c2h7n: { name: "Dimethylamine", info: "Colourless, fishy-smelling, flammable basic gas; used in pharmaceuticals and organic synthesis." },
  c3h9n: { name: "Trimethylamine", info: "Colourless, fishy-smelling, flammable basic gas; used in organic synthesis and sterilisation." },
  c2h6o: { name: "Dimethyl ether", info: "Colourless, ethereal-smelling, flammable gas; used as a solvent, refrigerant and fuel." },
  c2h4o: { name: "Ethylene oxide", info: "Colourless ethereal gas; carcinogenic and flammable; used in medical device sterilisation and the chemical industry." },
  c3h6: { name: "Propene", info: "Colourless, flammable gas; feedstock for polypropylene." },
  c3h4: { name: "Propyne", info: "Colourless, flammable gas; organic synthesis feedstock." },
  c4h6: { name: "1,3-Butadiene", info: "Colourless, flammable gas; feedstock for synthetic rubber and plastics." },
  c4h8: { name: "1-Butene", info: "Colourless, flammable gas; polyolefin feedstock." },
  c4h10: { name: "Butane", info: "Colourless, flammable gas; component of lighters and LPG." },
  c2h3cl: { name: "Vinyl chloride", info: "Vinyl chloride; carcinogenic and flammable; the monomer for PVC." },
  c2h3f: { name: "Vinyl fluoride", info: "Vinyl fluoride; a colourless, flammable gas; feedstock for fluoropolymers." },
  c2h2f2: { name: "Vinylidene fluoride", info: "Vinylidene fluoride; a flammable gas; monomer for polyvinylidene fluoride (PVDF)." },
  c2f4: { name: "Tetrafluoroethylene", info: "Tetrafluoroethylene; a colourless, flammable gas; monomer for PTFE (Teflon); may polymerise explosively." },
  c3f6: { name: "Hexafluoropropene", info: "Hexafluoropropene; a colourless gas used in fluororubbers and fluoroplastics." },
  asf5: { name: "Arsenic pentafluoride", info: "Arsenic pentafluoride; a colourless, strongly Lewis-acidic and fluorinating gas; hydrolyses violently in water; may react violently or explode with reducing agents; used in organic synthesis and semiconductors." },
  ch5as: { name: "Methylarsine", info: "Methylarsine (methylarsenic hydride); a colourless, highly toxic, flammable gas with a garlic odour; forms an arsenic mirror in the Marsh test." },
  sbh3: { name: "Stibine", info: "Stibine; colourless, highly toxic, flammable and unstable; decomposes on heating; can form a black antimony mirror in the Marsh test." },
  snh4: { name: "Stannane", info: "Stannane; colourless, highly toxic, spontaneously flammable and very unstable; decomposes on heating, depositing a silver-grey tin mirror." },
  bih3: { name: "Bismuthine", info: "Bismuthine; colourless, fishy-smelling, flammable and very unstable; decomposes on heating, depositing a silver-grey bismuth mirror." },
  ccl3f: { name: "Trichlorofluoromethane (CFC-11)", info: "CFC-11; formerly used as a refrigerant and foaming agent; ozone-depleting and now phased out." },
  ccl2f2: { name: "Dichlorodifluoromethane (CFC-12)", info: "CFC-12; a common old refrigerant and aerosol propellant; ozone-depleting." },
  chclf2: { name: "Chlorodifluoromethane (HCFC-22)", info: "HCFC-22; a common air-conditioning refrigerant; less ozone-depleting than CFCs but still regulated." },
  chf3: { name: "Trifluoromethane (HFC-23)", info: "HFC-23; a refrigerant and semiconductor-process by-product; a very potent greenhouse gas." },
  ch2f2: { name: "Difluoromethane (HFC-32)", info: "HFC-32; a common refrigerant blend component; flammable and with a lower global-warming potential." },
  c2h3f3: { name: "1,1,1-Trifluoroethane (HFC-143a)", info: "HFC-143a; a common refrigerant-blend component; extremely flammable and with a high global-warming potential." },
  c2h2f4: { name: "1,1,1,2-Tetrafluoroethane (HFC-134a)", info: "HFC-134a; a common refrigerant for cars and refrigerators; high global-warming potential." },
  c2hf5: { name: "Pentafluoroethane (HFC-125)", info: "HFC-125; used in fire suppression and refrigerant blends; high global-warming potential." },
  c2h4f2: { name: "1,1-Difluoroethane (HFC-152a)", info: "HFC-152a; an aerosol propellant and refrigerant; flammable and with a lower global-warming potential." },
  c3hf7: { name: "1,1,1,2,3,3,3-Heptafluoropropane (HFC-227ea)", info: "HFC-227ea (FM-200); a clean-agent fire suppressant, also used as a refrigerant." },
  cbrf3: { name: "Bromotrifluoromethane (Halon 1301)", info: "Halon 1301; a fire suppressant; ozone-depleting and now regulated." },
  cbrclf2: { name: "Bromochlorodifluoromethane (Halon 1211)", info: "Halon 1211; used in hand-held fire extinguishers; ozone-depleting and now regulated." },
  sf4: { name: "Sulphur tetrafluoride", info: "Sulphur tetrafluoride; a strong fluorinating agent that reacts vigorously with water; toxic." },
  clcn: { name: "Cyanogen chloride", info: "Cyanogen chloride; a highly toxic gas formerly used as a chemical warfare agent and now a chemical intermediate." },
  wf6: { name: "Tungsten hexafluoride", info: "Tungsten hexafluoride; a gas used for tungsten deposition in semiconductors; hydrolyses vigorously in water; toxic." }
};
const TEST_EN = {
  appearance: {
    name: "Appearance",
    desc: "Observe the colour and state at room temperature and pressure.",
    defaultResult: "Colourless gas"
  },
  odor: {
    name: "Odour (simulated)",
    desc: "A virtual sensor simulates odour; never sniff an unknown gas in real life.",
    defaultResult: "Almost odourless"
  },
  density: {
    name: "Density (relative to air)",
    desc: "Air density = 1.00; estimated from molar mass and shown to one decimal place.",
    defaultResult: null
  },
  water: {
    name: "Water solubility / reaction with water",
    desc: "Observe solubility or reaction with water; results record only observable changes such as dissolving, bubbles, fumes, colour or precipitate.",
    defaultResult: "Sparingly soluble"
  },
  litmus: {
    name: "Moist litmus paper",
    desc: "Observe acidic, alkaline or bleaching behaviour.",
    defaultResult: "No colour change"
  },
  combustion: {
    name: "Combustion and support of combustion",
    desc: "Use a burning splint and glowing embers to test flammability, support of combustion and spontaneous ignition; flame colour and smoke are reported by 'Flame colour'. Reaction products are not shown directly.",
    defaultResult: "Not flammable; extinguishes flame; does not support combustion"
  },
  flame: {
    name: "Flame colour",
    desc: "If the sample is flammable, ignite it and observe flame colour and smoke (simulated).",
    defaultResult: "Not flammable (no flame)"
  },
  limewater: {
    name: "Limewater",
    desc: "Bubble the gas through clear limewater; observe turbidity or precipitate.",
    defaultResult: "No obvious change"
  },
  ki: {
    name: "Starch–potassium iodide paper",
    desc: "Tests oxidising power; a positive result turns the paper blue.",
    defaultResult: "Paper does not turn blue"
  },
  kmno4: {
    name: "Acidified potassium manganate(VII)",
    desc: "Tests reducing power or unsaturation; a positive result decolourises the solution.",
    defaultResult: "Purple colour persists"
  },
  agno3: {
    name: "Silver nitrate (with ammonia confirmation)",
    desc: "Bubble the gas into silver nitrate solution; observe precipitate colour and, if needed, solubility in aqueous ammonia. Aldehydes may give a silver mirror.",
    defaultResult: "No precipitate"
  },
  cuo: {
    name: "Heated copper(II) oxide",
    desc: "Pass the gas over heated black copper(II) oxide; observe solid colour, water droplets and indicator colour changes.",
    defaultResult: "No obvious change to the black copper oxide"
  },
  bromine: {
    name: "Bromine water",
    desc: "Bubble the gas through orange-red bromine water.",
    defaultResult: "Orange-red colour persists"
  },
  marsh: {
    name: "Marsh test",
    desc: "Simulates the Marsh test: the sample is mixed with reducing hydrogen from zinc/acid and passed through a heated tube; observe which mirror forms (As, Sb, Se, Te, Si, Ge, Sn, Bi, etc.).",
    defaultResult: "No mirror"
  },
  leadAcetate: {
    name: "Lead(II) acetate paper",
    desc: "Test with moist lead(II) acetate paper; observe whether it turns black.",
    defaultResult: "Paper does not turn black"
  },
  whiteFume: {
    name: "White fumes with concentrated HCl",
    desc: "Hold a glass rod moistened with concentrated hydrochloric acid near the sample; observe whether white fumes form.",
    defaultResult: "No white fumes"
  },
  nessler: {
    name: "Nessler's reagent",
    desc: "Bubble the gas into Nessler's reagent; observe any precipitate or colour change.",
    defaultResult: "No obvious change"
  },
  pdcl2: {
    name: "Palladium(II) chloride paper",
    desc: "Expose moist palladium(II) chloride paper to the sample; observe whether it turns black.",
    defaultResult: "Paper does not turn black"
  },
  fehling: {
    name: "Fehling's / Benedict's solution",
    desc: "Heat with Fehling's or Benedict's solution; observe any brick-red precipitate.",
    defaultResult: "No brick-red precipitate"
  },
  schiff: {
    name: "Schiff's reagent",
    desc: "Bubble the gas into Schiff's reagent; observe whether a pink colour appears.",
    defaultResult: "No pink colour"
  },
  dnph: {
    name: "2,4-DNPH reagent",
    desc: "Add 2,4-DNPH reagent; observe whether a yellow or orange precipitate forms.",
    defaultResult: "No yellow or orange precipitate"
  },
  baCl2: {
    name: "Barium chloride (after oxidation)",
    desc: "Oxidise the sample with hydrogen peroxide, then add barium chloride solution; observe whether a white precipitate forms.",
    defaultResult: "No white precipitate"
  },
  cucl: {
    name: "Ammoniacal copper(I) chloride",
    desc: "Bubble the gas into ammoniacal copper(I) chloride solution; observe whether a red precipitate forms.",
    defaultResult: "No red precipitate"
  },
  ir: {
    name: "IR spectrum: functional-group region",
    desc: "Only functional-group bands between 4000 and 1500 cm⁻¹.",
    defaultResult: "No obvious absorption in this region"
  },
  irFingerprint: {
    name: "IR spectrum: fingerprint region",
    desc: "Only fingerprint bands below 1500 cm⁻¹.",
    defaultResult: "No obvious absorption in this region"
  },
  ms: {
    name: "Mass spectrum: molecular ion peak",
    desc: "Only the molecular ion M⁺ m/z and isotope pattern; fragments require a separate test.",
    defaultResult: "No molecular ion peak"
  },
  msFragments: {
    name: "Mass spectrum: fragment peaks",
    desc: "Only main fragment ion peaks; the molecular ion requires a separate test.",
    defaultResult: "No obvious fragment peaks"
  },
  uvvis: {
    name: "UV–visible absorption",
    desc: "Whether there is significant absorption above 200 nm.",
    defaultResult: "No significant absorption above 200 nm"
  },
  para: {
    name: "Paramagnetism",
    desc: "Tests for unpaired electrons.",
    defaultResult: "Diamagnetic"
  },
  dipole: {
    name: "Dipole moment",
    desc: "Measures molecular polarity.",
    defaultResult: "0 D (nonpolar)"
  },
  discharge: {
    name: "Discharge emission",
    desc: "Characteristic colour in a low-pressure discharge tube (simplified).",
    defaultResult: "No characteristic colour"
  },
  radioactivity: {
    name: "Radioactivity test",
    desc: "Measures radioactivity with an α/β/γ detector.",
    defaultResult: "No significant radioactivity (background level)"
  }
};
const RESULT_EN = {
  "0 D（非極性）": "0 D (nonpolar)",
  "0.08 D（極弱極性）": "0.08 D (very weakly polar)",
  "200–300 nm 強吸收；可見光有弱 Chappuis 帶": "Strong absorption at 200–300 nm; weak visible Chappuis band",
  "200–400 nm 強吸收；可見光吸收（紅棕色）": "Strong absorption at 200–400 nm; visible absorption (red-brown)",
  "250–300 nm 有吸收（C=O n→π*）": "Absorption at 250–300 nm (C=O n→π*)",
  "290–320 nm 有吸收": "Absorption at 290–320 nm",
  "α 放射性（氡-222，半衰期約 3.8 天）": "α radioactivity (radon-222, half-life about 3.8 days)",
  "不燃；一般不助燃；強氧化性": "Not flammable; generally does not support combustion; strongly oxidising",
  "不燃；可助燃（餘燼復燃）": "Not flammable; supports combustion (rekindles embers)",
  "不燃；在空氣中逐漸變成紅棕色；不助燃": "Not flammable; gradually turns red-brown in air; does not support combustion",
  "不燃；強力助燃（餘燼復燃，燃燒木條更旺）": "Not flammable; strongly supports combustion (rekindles embers and makes a burning splint burn more brightly)",
  "不燃；強氧化性": "Not flammable; strongly oxidising",
  "不燃；強氧化性，可助燃": "Not flammable; strongly oxidising; supports combustion",
  "不燃；強氧化性，可助燃某些物質": "Not flammable; strongly oxidising; supports combustion of some substances",
  "不燃；極強氧化性，可助燃": "Not flammable; extremely strongly oxidising; supports combustion",
  "不燃；高溫下分解，具強氧化性": "Not flammable; decomposes at high temperature and is strongly oxidising",
  "不適惡臭": "Unpleasant foul odour",
  "乳白色混濁；過量時沉澱溶解": "Milky turbidity; precipitate dissolves in excess",
  "乾草／霉味": "Hay / musty odour",
  "先紅後漂白": "Turns red, then bleaches",
  "刺激嗆鼻": "Irritating and choking",
  "刺激性": "Irritating",
  "刺激性嗆鼻": "Irritating and choking",
  "刺激苦杏仁味": "Irritating bitter-almond odour",
  "刺鼻": "Pungent",
  "刺鼻、漂白味": "Pungent, bleaching odour",
  "加入氨性硝酸銀後，出現白色／淡黃色沉澱": "White / pale yellow precipitate forms with ammoniacal silver nitrate",
  "加入氨性硝酸銀後，出現白色／類白色沉澱": "White / off-white precipitate forms with ammoniacal silver nitrate",
  "可溶": "Soluble",
  "可溶（1:1.5）": "Soluble (1:1.5)",
  "可溶（1:1）": "Soluble (1:1)",
  "可溶（1:2.6）": "Soluble (1:2.6)",
  "可溶（1:2）；溶液呈淺黃綠色，有漂白味": "Soluble (1:2); pale yellow-green solution with a bleaching odour",
  "可溶（1:40）": "Soluble (1:40)",
  "可溶；溶液呈淡黃色，有漂白味": "Soluble; pale yellow solution with a bleaching odour",
  "可溶；溶液呈黃綠色": "Soluble; yellow-green solution",
  "可燃": "Flammable",
  "可燃；不助燃": "Flammable; does not support combustion",
  "可燃；可能發生爆炸性自聚": "Flammable; may polymerise explosively",
  "可燃；含雜質時易自燃": "Flammable; impure samples ignite easily",
  "可燃；點燃有「噗」聲；不助燃": "Flammable; burns with a pop; does not support combustion",
  "可見光吸收（黃色）": "Visible absorption (yellow)",
  "可見光與 UV 有強吸收（呈黃綠色）": "Strong visible and UV absorption (yellow-green)",
  "可見光藍區有弱吸收（淡黃色）": "Weak absorption in the blue visible region (pale yellow)",
  "吸收可見藍光（呈黃綠色）；UV 約 330 nm": "Absorbs blue visible light (yellow-green); UV about 330 nm",
  "在氧中可燃；不助燃": "Flammable in oxygen; does not support combustion",
  "幾乎無味（工業品有大蒜味）": "Almost odourless (industrial grade smells of garlic)",
  "弱酸性：淡紅": "Weakly acidic: pale red",
  "強烈刺鼻（氨味）": "Strongly pungent (ammonia odour)",
  "強烈魚腥味": "Strong fishy odour",
  "微弱刺鼻（純度不定）": "Faintly pungent (purity varies)",
  "微弱惡臭": "Faint foul odour",
  "微弱甜味": "Faint sweet odour",
  "微溶": "Slightly soluble",
  "微甜味": "Faint sweet odour",
  "微甜／芳香味": "Faint sweet / aromatic odour",
  "微甜／醚味": "Faint sweet / ethereal odour",
  "明亮淡藍色": "Bright pale blue",
  "明亮黃白色，有黑煙": "Bright yellow-white, black smoke",
  "明亮黃色，有黑煙": "Bright yellow, black smoke",
  "極易溶": "Very soluble",
  "極易溶（1:500）；冒白煙": "Very soluble (1:500); white fumes",
  "極易溶（1:700）": "Very soluble (1:700)",
  "極易溶；冒白煙": "Very soluble; white fumes",
  "極易燃；可自燃": "Extremely flammable; may ignite spontaneously",
  "橙紅色": "Orange-red",
  "橙紅色褪去": "Orange-red colour disappears",
  "淡灰藍色": "Pale grey-blue",
  "淡紫色": "Pale violet",
  "淡藍白色": "Pale blue-white",
  "淡藍色": "Pale blue",
  "淡藍色（幾乎無色）": "Pale blue (almost colourless)",
  "淡藍色；冒白色煙霧": "Pale blue; white smoke",
  "淡黃綠色": "Pale yellow-green",
  "淡黃綠色，冒白色煙霧": "Pale yellow-green, white smoke",
  "淡黃色": "Pale yellow",
  "淡黃色沉澱；不溶於氨水": "Pale yellow precipitate; insoluble in aqueous ammonia",
  "淡黃色沉澱；溶於濃氨水": "Pale yellow precipitate; soluble in concentrated aqueous ammonia",
  "漂白": "Bleaches",
  "灰藍／白色": "Grey-blue / white",
  "無色氣體；遇濕空氣發白煙": "Colourless gas; white fumes in moist air",
  "特殊甜味／刺鼻": "Unusual sweet / pungent odour",
  "甜味／氯仿味": "Sweet / chloroform-like odour",
  "白煙": "White fumes",
  "白色沉澱": "White precipitate",
  "白色沉澱；溶於氨水": "White precipitate; soluble in aqueous ammonia",
  "白色沉澱；溶於稀氨水": "White precipitate; soluble in dilute aqueous ammonia",
  "白色沉澱；過量時溶解": "White precipitate; dissolves in excess",
  "磚紅色沉澱": "Brick-red precipitate",
  "米白／橙黃色": "Off-white / orange-yellow",
  "粉紅色": "Pink",
  "粉紅／淡紫色": "Pink / pale violet",
  "粉紅／紫紅色": "Pink / purple-red",
  "紅棕色": "Red-brown",
  "紅色沉澱": "Red precipitate",
  "紫紅色褪去": "Purple colour disappears",
  "紫紅色褪去，溶液出現淡黃色混濁": "Purple colour disappears; pale yellow turbidity appears",
  "紫羅蘭色": "Violet",
  "紫色": "Purple",
  "綠色（硼的特徵）": "Green (characteristic of boron)",
  "腐敗蒜味": "Rotten garlic odour",
  "腐敗蛋味／刺激": "Rotten egg / irritant odour",
  "腐敗蛋味／蒜味": "Rotten egg / garlic odour",
  "腐爛椰菜／臭鼬味": "Rotten cabbage / skunk odour",
  "自燃": "Spontaneously flammable",
  "自燃；在空氣中燃燒": "Spontaneously flammable; burns in air",
  "自燃；在空氣中自行燃燒": "Spontaneously flammable; burns unaided in air",
  "臭蛋味": "Rotten-egg odour",
  "與氨性硝酸銀共熱後，管壁出現銀色鏡面": "After heating with ammoniacal silver nitrate, a silver mirror forms on the tube wall",
  "與水劇烈反應；冒大量白煙": "Reacts vigorously with water; dense white fumes",
  "與水劇烈反應；冒白煙": "Reacts vigorously with water; white fumes",
  "與水劇烈反應；冒白煙並出現白色沉澱": "Reacts vigorously with water; white fumes and a white precipitate",
  "與水劇烈反應；冒白煙並產生氣泡": "Reacts vigorously with water; white fumes and bubbles",
  "與水反應；冒白煙": "Reacts with water; white fumes",
  "與水反應；冒白煙並產生氣泡": "Reacts with water; white fumes and bubbles",
  "與水反應；產生氣泡": "Reacts with water; bubbles",
  "與水反應；產生白色沉澱，冒白煙": "Reacts with water; white precipitate and white fumes",
  "與水反應；產生白色膠狀沉澱，冒白煙": "Reacts with water; white gelatinous precipitate and white fumes",
  "與水反應；紅棕色氣體逐漸褪色": "Reacts with water; the red-brown gas gradually fades",
  "與還原劑劇烈反應（可能爆炸），無法形成鏡": "Reacts violently with the reducing agent (may explode); no mirror forms",
  "苦杏仁味（部分人無法聞出）": "Bitter-almond odour (some people cannot detect it)",
  "蒜臭／魚腥味": "Garlicky / fishy odour",
  "藍紫色": "Blue-violet",
  "試紙變藍（強氧化性）": "Paper turns blue (strongly oxidising)",
  "試紙變黑": "Paper turns black",
  "變紅": "Turns red",
  "變紅（弱酸性）": "Turns red (weakly acidic)",
  "變藍": "Turns blue",
  "通過加熱管後，管壁出現灰黑色碲鏡（Te）": "After passing through the heated tube, a grey-black tellurium mirror (Te) forms on the tube wall",
  "通過加熱管後，管壁出現灰黑色鍺鏡（Ge）": "After passing through the heated tube, a grey-black germanium mirror (Ge) forms on the tube wall",
  "通過加熱管後，管壁出現烏黑色銻鏡（Sb）": "After passing through the heated tube, a black antimony mirror (Sb) forms on the tube wall",
  "通過加熱管後，管壁出現紅棕色硒鏡（Se）": "After passing through the heated tube, a red-brown selenium mirror (Se) forms on the tube wall",
  "通過加熱管後，管壁出現褐黑色矽鏡（Si）": "After passing through the heated tube, a brown-black silicon mirror (Si) forms on the tube wall",
  "通過加熱管後，管壁出現銀灰色鉍鏡（Bi）": "After passing through the heated tube, a silver-grey bismuth mirror (Bi) forms on the tube wall",
  "通過加熱管後，管壁出現銀灰色錫鏡（Sn）": "After passing through the heated tube, a silver-grey tin mirror (Sn) forms on the tube wall",
  "通過加熱管後，管壁出現黑褐色砷鏡（As）": "After passing through the heated tube, a black-brown arsenic mirror (As) forms on the tube wall",
  "醚味": "Ethereal odour",
  "醚味／微甜": "Ethereal / faint sweet odour",
  "難溶": "Sparingly soluble",
  "雷雨後般的腥味": "Ozone-like odour after a thunderstorm",
  "順磁性（一個未成對電子）": "Paramagnetic (one unpaired electron)",
  "順磁性（兩個未成對電子）": "Paramagnetic (two unpaired electrons)",
  "魚腥味": "Fishy odour",
  "魚腥味／氨味": "Fishy / ammonia odour",
  "黃綠色": "Yellow-green",
  "黃綠色至橙黃色": "Yellow-green to orange-yellow",
  "黃色": "Yellow",
  "黃色沉澱": "Yellow precipitate",
  "黃色沉澱；不溶於氨水": "Yellow precipitate; insoluble in aqueous ammonia",
  "黃色逐漸轉灰黑色沉澱": "Yellow colour gradually turns into a grey-black precipitate",
  "黃褐色": "Yellow-brown",
  "黃褐色沉澱": "Yellow-brown precipitate",
  "黑色固體變紅；沒有明顯水珠": "Black solid turns red; no obvious water droplets",
  "黑色固體變紅；管壁出現水珠": "Black solid turns red; water droplets on tube wall",
  "黑色固體變紅；管壁出現水珠，白色粉末變藍": "Black solid turns red; water droplets on tube wall and white powder turns blue",
  "黑色沉澱；不溶於氨水": "Black precipitate; insoluble in aqueous ammonia",
  "200–220 nm 有明顯吸收": "Strong absorption at 200–220 nm",
  "先產生褐色沉澱；過量氨水溶解": "Brown precipitate forms first; dissolves in excess aqueous ammonia",
  "200–250 nm 有吸收（γ 帶）": "Absorption at 200–250 nm (γ band)",
  "黑色固體仍黑（CuS）；管壁出現水珠": "Solid remains black (CuS); water droplets on tube wall",
  "黑色沉澱": "Black precipitate",
  "200–230 nm 有明顯吸收": "Strong absorption at 200–230 nm",
  "黑色固體變白（CuCl）；管壁出現水珠，白色粉末變藍": "Black solid turns white (CuCl); water droplets on tube wall and white powder turns blue",
  "藍白色": "Blue-white",
  "可溶（約 1:0.7）": "Soluble (about 1:0.7)",
  "難溶；緩慢與水反應，放出氫氣": "Sparingly soluble; reacts slowly with water, releasing hydrogen",
  "淡藍白色；冒白色煙霧（SiO2）": "Pale blue-white; white smoke (SiO₂)",
  "劇烈反應（可能燃燒）；橙紅色褪去": "Reacts violently (may ignite); orange-red colour disappears",
  "蒜臭／魚腥味（不純時；純品幾乎無味）": "Garlicky / fishy odour (when impure; pure gas is almost odourless)",
  "UV 有強吸收（約 185–250 nm）": "Strong UV absorption (about 185–250 nm)",
  "紫紅色": "Purple-red",
  "淡白綠色（較高壓為綠色）": "Pale white-green (green at higher pressure)",
  "橙紅色褪去；溶液呈棕色（I₂）": "Orange-red colour disappears; solution turns brown (I₂)",
  "UV 有強吸收（約 200–370 nm）": "Strong UV absorption (about 200–370 nm)",
  "白色膠狀沉澱": "White gelatinous precipitate",
  "微溶；緩慢水解成 H2S 與 CO2": "Slightly soluble; slowly hydrolyses to H₂S and CO₂",
  "UV 有強吸收（約 200–250 nm，峰約 223 nm）": "Strong UV absorption (about 200–250 nm, peak near 223 nm)",
  "UV 有強吸收（約 200–315 nm）": "Strong UV absorption (about 200–315 nm)",
  "淡藍綠色（邊緣帶綠）": "Pale blue-green (green-edged)",
  "約 200–260 nm 有吸收（C–Br n→σ*）": "Absorption at about 200–260 nm (C–Br n→σ*)",
  "綠色；冒白色煙霧（B2O3）": "Green; white smoke (B₂O₃)",
  "UV 有吸收（約 200–260 nm）": "UV absorption (about 200–260 nm)",
  "UV 有強吸收（240 nm 附近，長波尾至約 400 nm）": "Strong UV absorption (near 240 nm, tail to about 400 nm)",
  "約 235 nm 有吸收（S–H n→σ*）": "Absorption at about 235 nm (S–H n→σ*)",
  "淡綠色，帶煙": "Pale green, smoky",
  "可溶；水解成 HCN 與氰酸": "Soluble; hydrolyses to HCN and cyanic acid",
  "變紅（水解生成 HCN／氰酸）": "Turns red (hydrolysis forms HCN / cyanic acid)",
  "UV 有吸收（約 200–230 nm；210/220 nm 帶）": "UV absorption (about 200–230 nm; 210/220 nm bands)",
  "200–230 nm 有弱吸收": "Weak absorption at 200–230 nm",
  "幾乎無味／無味": "Almost odourless / odourless",
  "與水緩慢反應；不發煙": "Reacts slowly with water; does not fume",
  "特殊惡臭（repulsive）": "Repulsive odour",
  "200–470 nm 有吸收（207 nm 極大；290/340 nm 弱帶）": "Absorption at 200–470 nm (maximum at 207 nm; weak bands at 290/340 nm)",
  "特殊臭味（peculiar, foul）": "Peculiar, foul odour",
  "微溶；緩慢水解（生成 HF、O2）": "Slightly soluble; slowly hydrolyses to HF and O₂",
  "210–546 nm 有吸收（弱）": "Weak absorption at 210–546 nm",
  "霉味（特殊惡臭）": "Musty odour (repulsive)",
  "220–380 nm 有強吸收；可見光弱吸收（黃褐色）": "Strong absorption at 220–380 nm; weak visible absorption (yellow-brown)",
  "蒜味（刺激性）": "Garlic-like odour (irritating)",
  "無色氣體；遇濕空氣強烈發白煙": "Colourless gas; dense white fumes in moist air",
  "約 217 nm 有強吸收（共軛雙鍵 π→π*）": "Strong absorption near 217 nm (conjugated diene π→π*)",
  "淡藍綠色（或藍白色）": "Pale blue-green (or blue-white)",
  "可溶；緩慢水解（生成 HCl／氰酸）": "Soluble; slowly hydrolyses (forming HCl / cyanic acid)",
  "與水劇烈反應；冒白煙並出現黃色沉澱": "Reacts vigorously with water; white fumes and yellow precipitate",
  "M⁺ m/z 20、22（Ne 同位素）": "M⁺ m/z 20, 22 (Ne isotopes)",
  "M⁺ m/z 28/27/26（B 同位素；28 為主）": "M⁺ m/z 28/27/26 (B isotopes; 28 major)",
  "M⁺ m/z 190/191/192/194/196（Se 同位素；194 為主）": "M⁺ m/z 190/191/192/194/196 (Se isotopes; 194 major)",
  "M⁺ m/z 146/148/149/150/152（Ge 同位素）": "M⁺ m/z 146/148/149/150/152 (Ge isotopes)",
  "M⁺ m/z 296/297/298/300（W 同位素）": "M⁺ m/z 296/297/298/300 (W isotopes)",
  "M⁺ m/z 115/116/117/118/120（B/Cl 同位素）": "M⁺ m/z 115/116/117/118/120 (B/Cl isotopes)"
};
const UI = {
  zh: {
    metaTitle: "猜氣 · 未知氣體實驗室",
    metaDescription: "猜氣：用化學檢驗與儀器檢驗，推理出未知純氣體的化學式。",
    brandTitle: "猜氣",
    brandSubtitle: "未知氣體實驗室",
    galleryButtonAria: "氣體圖鑑",
    helpButtonAria: "遊玩說明",
    themeToLightAria: "切換至淺色外觀",
    themeToDarkAria: "切換至深色外觀",
    languageToEnAria: "切換至英文版",
    languageToZhAria: "切換至中文版",
    sampleUnknown: "未知純氣體",
    progressAria: "已破解 {solved}/{total}，打開氣體圖鑑",
    statsAria: "本局使用狀況",
    statCost: "消耗",
    statGuesses: "猜測",
    statStars: "3★ 收藏",
    runBestShort: "最高",
    runBestAria: "本局最高可得 {stars}★",
    newSample: "換一個樣本",
    giveUp: "公布答案",
    logAria: "實驗紀錄",
    chemicalButton: "🧪 化學檢驗",
    instrumentButton: "🔬 儀器檢驗",
    formulaLabel: "輸入未知氣體的化學式",
    formulaPlaceholder: "輸入化學式，例如 CO₂",
    identifyButton: "鑑定",
    formulaHelper: "只接受化學式，可用 CO2 或 CO₂；大小寫不拘。",
    formulaHelperEmpty: "檢驗額度已用完；仍可輸入化學式或公布答案。",
    nextButton: "下一個樣本",
    closeAria: "關閉",
    closeButton: "關閉",
    noscript: "這個遊戲需要啟用 JavaScript。",
    testGroupChemical: "化學檢驗",
    testGroupInstrument: "儀器檢驗",
    testGroupChemicalTitle: "化學檢驗",
    testGroupInstrumentTitle: "儀器檢驗",
    testChip: "{group} {points}",
    testUsedBadge: "已完成",
    testSearchLabel: "搜尋檢驗名稱",
    testSearchPlaceholder: "搜尋檢驗名稱",
    testsDesc: "每項檢驗消耗 1–3 點；本次最多可選 {max} 項。本局剩餘 {left} 點額度。",
    testsEmpty: "找不到符合的檢驗項目。",
    selectionInfo: "已選 {selected}／{max} · 本次 {points}",
    runTests: "開始檢驗",
    introBrief: "BRIEF",
    introLead: "樣本已送入檢驗室。請用<strong>化學檢驗</strong>或<strong>儀器檢驗</strong>收集線索，再於下方輸入化學式。",
    introLimits: "本局有 {testLimit} 點檢驗額度、{guessLimit} 次猜測；每次最多可同時選 {batch} 項檢驗。水溶性、燃燒與密度每項消耗 2 點；其餘化學檢驗與其他儀器每項消耗 1 點；質譜兩項、紅外光譜兩項與偶極矩每項消耗 3 點。同一樣本不能重複做同一項。",
    introStars: "評星：本局消耗點數＋猜測次數不超過 {threeStar} 得 3★、不超過 {twoStar} 得 2★；成功猜中至少 1★，猜不中 0★。每個模式下，只有目前模式中曾獲 3★ 的氣體會從該模式抽樣排除。",
    introAllMastered: "「{mode}」的 {total} 種氣體都已達 3★，這個樣本是複習模式。",
    guessCorrect: "你提交了 <span class=\"guess-formula\">{formula}</span>，<strong>正確。</strong>",
    guessWrong: "你提交了 <span class=\"guess-formula\">{formula}</span>。這不是這個樣本。{ending}",
    guessRemaining: "還有 <strong>{left}</strong> 次猜測機會。",
    guessFinal: "猜測次數已用完，公布答案。",
    resultSolved: "✓ 鑑定成功",
    resultFailed: "正確答案（猜測次數已用完）",
    resultGaveUp: "正確答案（已公布）",
    resultVariants: "亦接受：{variants}",
    resultMetaUsed: "本局消耗 {used} / {limit} 點",
    resultMetaGuesses: "猜測 {count} / {limit}",
    resultMetaSolved: "已破解 {solved} / {total}",
    resultMetaFailed: "已記錄為尚未猜中",
    resultMetaCollected: "已收進圖鑑",
    resultPracticeButton: "🧪 用此氣體自由練習",
    resultStarsAria: "本局 {earned}★，最高 {best}★",
    resultStarsCopy: "本局 {earned}★ · 最高 {best}★",
    resultMolarMass: "分子量 {mw}",
    galleryTitle: "氣體圖鑑",
    galleryEyebrow: "GALLERY",
    gallerySummary: "已挑戰 <strong>{tried}</strong>／{total} 種 · 已破解 <strong>{solved}</strong>／{total} 種 · 3★ <strong>{mastered}</strong>／{total} 種{suffix}。",
    galleryAllMasteredSuffix: "，全部已達 3★",
    galleryNote: "圖鑑顯示每種氣體玩過的最高星級；目前模式的抽樣池會排除該模式已達 3★ 的氣體。預設只顯示已挑戰的氣體，選「全部」才會顯示尚未破解卡片。☆☆☆ 表示尚未猜中。點開已破解／已挑戰的氣體後，可按「自由檢驗」無限次測試。",
    galleryFilterAria: "篩選氣體",
    galleryFilterSolved: "已破解",
    galleryFilterAttempted: "已挑戰",
    galleryFilterAll: "全部",
    gallerySearchLabel: "搜尋氣體",
    gallerySearchPlaceholder: "搜尋化學式或名稱",
    galleryNoMatch: "沒有符合篩選或搜尋的氣體。",
    galleryJumpAria: "分組跳轉",
    galleryJumpTo: "跳到{group}",
    spectrumCaptionIR: "IR 峰位示意（cm⁻¹）",
    spectrumCaptionMS: "質譜峰位示意（m/z）",
    galleryEmpty: "尚未挑戰任何氣體。完成第一個樣本後，它會出現在這裡。",
    gallerySolvedAria: "查看 {formula} {name}，最高 {stars}★",
    galleryAttemptedAria: "查看 {formula} {name}，尚未猜中，最高 0★",
    galleryAttemptedStatus: "尚未猜中",
    galleryLockedAria: "尚未破解",
    galleryLockedName: "尚未破解",
    galleryVariants: " · 亦接受：{variants}",
    galleryMeta: "{kind} · 分子量 {mw}{variants}",
    galleryPracticeButton: "🧪 自由檢驗",
    galleryPracticeAria: "對 {formula} {name} 進行自由檢驗",
    galleryFootStars: "3★ {mastered}／{total}",
    practiceTitle: "自由檢驗",
    practiceEyebrow: "PRACTICE",
    practiceIntro: "<strong>{formula} {name}</strong>：可自由執行全部檢驗；做過的項目會顯示「已檢驗」。不消耗額度、不計星等，也不影響目前進度。",
    practiceSectionChemical: "化學檢驗",
    practiceSectionInstrument: "儀器檢驗",
    practiceSectionCount: "{count} 項",
    practiceRun: "檢驗",
    practiceRunAria: "對這個氣體執行 {name}",
    practiceTested: "已檢驗",
    practiceTestedAria: "已檢驗：{name}",
    practicePending: "尚未檢驗",
    practiceFoot: "自由練習模式",
    practiceBack: "返回圖鑑",
    practiceBackResult: "返回結果",
    modeLabel: "模式",
    modeAria: "選擇難度模式",
    modeEasy: "簡單",
    modeNormal: "普通",
    modeChallenge: "挑戰",
    modeHintEasy: "只抽中學核心 · {count} 種",
    modeHintNormal: "中學核心＋高中延伸 · {count} 種",
    modeHintChallenge: "全部 {count} 種",
    confirmModeSwitch: "切換模式會放棄目前樣本並開始新樣本，是否繼續？",
    toastModeSwitched: "已切換至{mode}模式，並開始新樣本。",
    "sample.progress": "已破解 {solved}/{total}",
    noTestPointsTitle: "檢驗額度已用完",
    toastNoPoints: "檢驗額度已用完，直接輸入化學式或公布答案。",
    toastMaxSelection: "一次最多選 {max} 項。",
    toastNotEnoughPoints: "檢驗額度不足（剩餘 {left} 點）。",
    toastNoTests: "沒有可進行的檢驗。",
    toastTestsDone: "已完成 {count} 項檢驗（消耗 {points}）。",
    toastTestsDoneEmpty: "已完成檢驗；檢驗額度已用完。",
    toastEmptyFormula: "請輸入化學式，例如 CO2 或 CH4。",
    toastInvalidFormula: "請輸入化學式（只接受化學式，不是名稱），例如 CO2 或 CH4。",
    toastAllMastered: "全部 {total} 種氣體都已達 3★！",
    toastCorrect: "答對了！本局 {stars}★，已收進圖鑑。",
    toastFailed: "猜測次數已用完，已公布答案；本局 0★。",
    toastWrong: "不是這個樣本，還有 {left} 次猜測。",
    confirmGiveUp: "要公布這個樣本的答案嗎？公布後不會計入已破解，圖鑑會記錄為尚未猜中。",
    toastGaveUp: "已公布答案；本局 0★。",
    confirmNewSample: "要放棄目前樣本，換一個樣本嗎？",
    toastReviewMode: "「{mode}」的 {total} 種氣體已達 3★，進入複習模式。",
    toastModeMastered: "「{mode}」的 {total} 種氣體已全部達到 3★，之後進入複習模式。",
    confirmReset: "要清除所有已破解、已挑戰紀錄、星級和目前樣本，重新開始嗎？",
    toastReset: "已清除進度，開始新樣本。",
    helpEyebrow: "HOW TO PLAY",
    helpTitle: "玩法說明",
    helpReset: "清除進度",
    helpClose: "關閉",
    helpHtml: `
      <section class="help-section">
        <h3>任務</h3>
        <p>每局會從目前模式隨機抽一種純氣體。透過化學檢驗與儀器檢驗找線索，然後在下方輸入它的化學式。鑑定成功就能增加「已破解」數量，並依本局消耗額度與猜測次數取得星級。</p>
      </section>
      <section class="help-section">
        <h3>次數</h3>
        <p>每局有 {testLimit} 點檢驗額度與 {guessLimit} 次猜測。每次最多可同時選 {batch} 項檢驗；水溶性、燃燒與密度每項消耗 2 點，其餘化學檢驗與其他儀器每項消耗 1 點，質譜兩項、紅外光譜兩項與偶極矩每項消耗 3 點。同一樣本不能重複做同一項。猜測次數用完或按「公布答案」後，該樣本不會計入已破解，圖鑑會記錄為尚未猜中（0★）。</p>
        <p>紅外光譜與質譜各拆成兩項：紅外分「官能團區」與「指紋區」，質譜分「分子離子峰」與「碎片峰」。這些強儀器每項都要各自消耗 3 點檢驗額度。</p>
        <p>化學檢驗大致依初中、高中、大學的學習順序排列；儀器檢驗維持原有次序。</p>
      </section>
      <section class="help-section">
        <h3>模式</h3>
        <p>簡單模式只會從中學核心氣體抽樣（{coreCount} 種）；普通模式包括中學核心與高中延伸（{normalCount} 種）；挑戰模式包括全部 {challengeCount} 種氣體。圖鑑仍顯示全部 100 種，星級與進度也由全部 100 種共用。</p>
        <p>切換模式會放棄目前樣本並開始該模式的新樣本；若目前樣本已有檢驗或猜測紀錄，會先確認。</p>
      </section>
      <section class="help-section">
        <h3>星級</h3>
        <p>每次成功猜中，以「本局消耗點數＋猜測次數」評級：不超過 {threeStar} 得 3★、不超過 {twoStar} 得 2★、其餘得 1★；猜不中或公布答案為 0★。每種氣體只保留最高星級，失敗不會降低已取得的最高星級。</p>
        <p>「未知純氣體」旁的「最高」會即時顯示：若現在停止檢驗並以一次猜測答對，本局最高可拿的星級；再做檢驗或猜錯會令它下降。頂部的「3★ 收藏」則是已收集的 3★ 氣體數。</p>
        <p>每個模式的抽樣池只排除該模式中已取得 3★ 的氣體；1★、2★或尚未猜中的氣體仍可能再次出現。若目前模式內全部氣體都取得 3★，該模式會進入複習模式；全部 100 種都取得 3★ 則是整體複習模式。</p>
      </section>
      <section class="help-section">
        <h3>化學式輸入</h3>
        <p>只接受化學式，例如 <code>CO2</code>、<code>CH4</code>、<code>H2</code>；<code>CO₂</code>、<code>CH₄</code> 也可以。大小寫與空格不拘，亦可加 <code>(g)</code>。</p>
        <p>部分氣體接受其他化學式寫法（例如 <code>OF2</code> 與 <code>F2O</code>）；答對後可在結果卡或圖鑑看到「亦接受」清單。</p>
        <p>本題庫每個分子式只收錄一種常溫氣態代表，例如 <code>C2H4O</code> 代表環氧乙烷、<code>C2H7N</code> 代表二甲胺；同分異構物不重複收錄，以免同一個化學式對應兩個答案。</p>
      </section>
      <section class="help-section">
        <h3>進度</h3>
        <p>已猜對的氣體會收錄到圖鑑；所有已挑戰的氣體都會顯示最高星級。進度、星級、模式與目前樣本儲存在這個瀏覽器的 localStorage；清除瀏覽器資料會遺失進度。</p>
      </section>
      <section class="help-section">
        <h3>圖鑑</h3>
        <p>右上角的書本按鈕，或樣本欄的「已破解」按鈕，都可以打開「氣體圖鑑」。圖鑑預設只顯示已挑戰的氣體；頂部可按「已破解／已挑戰／全部」篩選、搜尋化學式或名稱，並用分組按鈕跳到元素、無機、有機氣體。分組固定按元素、無機、有機順序；選「全部」才會顯示尚未破解卡片。答對的氣體會顯示 1★ 至 3★；尚未猜中的已挑戰氣體會顯示「尚未猜中」與 0★；從未挑戰的欄位顯示為「尚未破解」。點擊卡片可展開資料。</p>
        <p>展開已破解或已挑戰的氣體後，可按「自由檢驗」進入練習模式：不消耗檢驗額度、不計星等、不影響目前進度。全部化學與儀器檢驗都可自由執行；做過的項目會顯示「已檢驗」。練習頁可用搜尋框篩選 32 項檢驗（只比對檢驗名稱）；結果卡也有「用此氣體自由練習」按鈕可直接進入。</p>
      </section>
      <section class="help-section">
        <h3>觀察</h3>
        <p>化學檢驗結果只描述可直接觀察的顏色、沉澱、氣泡、煙霧、氣味與燃燒現象，不直接寫出反應生成物的名稱；透過試劑判讀的酸鹼性、氧化性等結果仍會保留。紅外光譜與質譜的文字結果下方會附上峰位示意棒狀圖；圖形只表示峰位，不表示真實強度，數值以文字結果為準。</p>
      </section>
      <section class="help-section">
        <h3>安全</h3>
        <p class="warning">本遊戲全部是虛擬模擬。現實中切勿嗅聞、點燃或混合未知氣體；不少氣體有毒、腐蝕性或會爆炸。光譜與數值為教學簡化，不可作為真實實驗依據。</p>
      </section>
    `
  },
  en: {
    metaTitle: "Guess Gas · Unknown Gas Laboratory",
    metaDescription: "Guess Gas: use chemical and instrumental tests to deduce the formula of an unknown pure gas.",
    brandTitle: "Guess Gas",
    brandSubtitle: "Unknown Gas Laboratory",
    galleryButtonAria: "Gas gallery",
    helpButtonAria: "How to play",
    themeToLightAria: "Switch to light theme",
    themeToDarkAria: "Switch to dark theme",
    languageToEnAria: "Switch to English",
    languageToZhAria: "Switch to Chinese",
    sampleUnknown: "Unknown pure gas",
    progressAria: "Solved {solved}/{total}; open the gas gallery",
    statsAria: "Current run usage",
    statCost: "Used",
    statGuesses: "Guesses",
    statStars: "3★ total",
    runBestShort: "Best",
    runBestAria: "Best possible rating this run: {stars}★",
    newSample: "New sample",
    giveUp: "Reveal answer",
    logAria: "Experiment log",
    chemicalButton: "🧪 Chemical tests",
    instrumentButton: "🔬 Instrumental tests",
    formulaLabel: "Enter the formula of the unknown gas",
    formulaPlaceholder: "Enter a formula, e.g. CO₂",
    identifyButton: "Identify",
    formulaHelper: "Formulas only; CO2 or CO₂ is accepted, case-insensitive.",
    formulaHelperEmpty: "No test points left; you can still enter a formula or reveal the answer.",
    nextButton: "Next sample",
    closeAria: "Close",
    closeButton: "Close",
    noscript: "This game requires JavaScript.",
    testGroupChemical: "Chemical test",
    testGroupInstrument: "Instrumental test",
    testGroupChemicalTitle: "Chemical tests",
    testGroupInstrumentTitle: "Instrumental tests",
    testChip: "{group} · {points}",
    testUsedBadge: "Done",
    testSearchLabel: "Search test names",
    testSearchPlaceholder: "Search test names",
    testsDesc: "Each test costs 1–3 points; select up to {max} now. Remaining points: {left}.",
    testsEmpty: "No matching tests.",
    selectionInfo: "Selected {selected}/{max} · This batch: {points}",
    runTests: "Run tests",
    introBrief: "BRIEF",
    introLead: "The sample is in the lab. Use <strong>chemical tests</strong> or <strong>instrumental tests</strong> to gather clues, then enter its formula below.",
    introLimits: "This run has {testLimit} test points and {guessLimit} guesses; up to {batch} tests can be selected at once. Water solubility, combustion and density cost 2 points each; other chemical tests and other instruments cost 1 point each; the two mass-spectrum tests, two IR tests and dipole moment cost 3 points each. A test cannot be repeated on the same sample.",
    introStars: "Stars: test points used + guesses ≤ {threeStar} gives 3★, ≤ {twoStar} gives 2★; a successful identification earns at least 1★ and a miss gives 0★. In each mode, only gases that have reached 3★ in that mode are excluded from its sampling.",
    introAllMastered: "All {total} gases in {mode} have reached 3★; this sample is in review mode.",
    guessCorrect: "You submitted <span class=\"guess-formula\">{formula}</span>. <strong>Correct.</strong>",
    guessWrong: "You submitted <span class=\"guess-formula\">{formula}</span>. This is not the sample. {ending}",
    guessRemaining: "You have <strong>{left}</strong> guesses left.",
    guessFinal: "No guesses left; the answer will be revealed.",
    resultSolved: "✓ Identified",
    resultFailed: "Correct answer (no guesses left)",
    resultGaveUp: "Correct answer (revealed)",
    resultVariants: "Also accepted: {variants}",
    resultMetaUsed: "Points used this run: {used} / {limit}",
    resultMetaGuesses: "Guesses: {count} / {limit}",
    resultMetaSolved: "Solved: {solved} / {total}",
    resultMetaFailed: "Recorded as not yet guessed",
    resultMetaCollected: "Added to the gallery",
    resultPracticeButton: "🧪 Free practice with this gas",
    resultStarsAria: "This run: {earned}★; best: {best}★",
    resultStarsCopy: "This run: {earned}★ · Best: {best}★",
    resultMolarMass: "Molar mass {mw}",
    galleryTitle: "Gas gallery",
    galleryEyebrow: "GALLERY",
    gallerySummary: "Tried <strong>{tried}</strong>/{total} · Solved <strong>{solved}</strong>/{total} · 3★ <strong>{mastered}</strong>/{total}{suffix}.",
    galleryAllMasteredSuffix: ", all at 3★",
    galleryNote: "The gallery shows each gas's best star rating; the current mode's sampling pool excludes gases that have reached 3★ in that mode. By default only attempted gases are shown; choose All to reveal unsolved cards. ☆☆☆ means not yet guessed. Expand a solved or attempted gas to run its free practice tests as often as you like.",
    galleryFilterAria: "Filter gases",
    galleryFilterSolved: "Solved",
    galleryFilterAttempted: "Attempted",
    galleryFilterAll: "All",
    gallerySearchLabel: "Search gases",
    gallerySearchPlaceholder: "Search formula or name",
    galleryNoMatch: "No gases match the current filter or search.",
    galleryJumpAria: "Jump to group",
    galleryJumpTo: "Jump to {group}",
    spectrumCaptionIR: "Schematic IR peaks (cm⁻¹)",
    spectrumCaptionMS: "Schematic MS peaks (m/z)",
    galleryEmpty: "No gas has been tried yet. The first sample will appear here once completed.",
    gallerySolvedAria: "View {formula} {name}; best: {stars}★",
    galleryAttemptedAria: "View {formula} {name}; not yet guessed; best: 0★",
    galleryAttemptedStatus: "Not yet guessed",
    galleryLockedAria: "Not yet solved",
    galleryLockedName: "Not yet solved",
    galleryVariants: " · Also accepted: {variants}",
    galleryMeta: "{kind} · Molar mass {mw}{variants}",
    galleryPracticeButton: "🧪 Free practice",
    galleryPracticeAria: "Practise tests on {formula} {name}",
    galleryFootStars: "3★ {mastered}/{total}",
    practiceTitle: "Free practice",
    practiceEyebrow: "PRACTICE",
    practiceIntro: "<strong>{formula} {name}</strong>: run any test freely. Completed tests are marked \"Tested\". No points, stars or progress are affected.",
    practiceSectionChemical: "Chemical tests",
    practiceSectionInstrument: "Instrumental tests",
    practiceSectionCount: "{count} tests",
    practiceRun: "Test",
    practiceRunAria: "Run {name} on this gas",
    practiceTested: "Tested",
    practiceTestedAria: "Tested: {name}",
    practicePending: "Not tested",
    practiceFoot: "Free practice mode",
    practiceBack: "Back to gallery",
    practiceBackResult: "Back to result",
    modeLabel: "Mode",
    modeAria: "Choose difficulty mode",
    modeEasy: "Easy",
    modeNormal: "Normal",
    modeChallenge: "Challenge",
    modeHintEasy: "Core secondary only · {count} gases",
    modeHintNormal: "Core + senior · {count} gases",
    modeHintChallenge: "All {count} gases",
    confirmModeSwitch: "Switching mode abandons the current sample and starts a new one. Continue?",
    toastModeSwitched: "Switched to {mode} mode; new sample started.",
    "sample.progress": "Solved {solved}/{total}",
    noTestPointsTitle: "No test points left",
    toastNoPoints: "No test points left. Enter a formula or reveal the answer.",
    toastMaxSelection: "You can select at most {max} tests at once.",
    toastNotEnoughPoints: "Not enough test points ({left} left).",
    toastNoTests: "No tests can be run.",
    toastTestsDone: "Completed {count} tests ({points} used).",
    toastTestsDoneEmpty: "Tests completed; no test points left.",
    toastEmptyFormula: "Enter a formula, e.g. CO2 or CH4.",
    toastInvalidFormula: "Enter a formula (not a name), e.g. CO2 or CH4.",
    toastAllMastered: "All {total} gases have reached 3★!",
    toastCorrect: "Correct! {stars}★ this run; added to the gallery.",
    toastFailed: "No guesses left; answer revealed; 0★ this run.",
    toastWrong: "Not this sample; {left} guesses left.",
    confirmGiveUp: "Reveal the answer for this sample? It will not count as solved and will be recorded as not yet guessed.",
    toastGaveUp: "Answer revealed; 0★ this run.",
    confirmNewSample: "Abandon the current sample and start a new one?",
    toastReviewMode: "All {total} gases in {mode} have reached 3★; review mode.",
    toastModeMastered: "All {total} gases in {mode} have reached 3★; review mode will begin.",
    confirmReset: "Clear all solved and tried records, stars and the current sample, and start over?",
    toastReset: "Progress cleared; new sample started.",
    helpEyebrow: "HOW TO PLAY",
    helpTitle: "How to play",
    helpReset: "Reset progress",
    helpClose: "Close",
    helpHtml: `
      <section class="help-section">
        <h3>Mission</h3>
        <p>Each run selects a random pure gas from the current mode. Use chemical and instrumental tests to gather clues, then enter its formula below. A correct identification increases your Solved count and earns stars based on the points used and guesses made.</p>
      </section>
      <section class="help-section">
        <h3>Limits</h3>
        <p>Each run has {testLimit} test points and {guessLimit} guesses. Up to {batch} tests can be selected at once; water solubility, combustion and density cost 2 points each, other chemical tests and other instruments cost 1 point each, and the two MS tests, two IR tests and dipole moment cost 3 points each. A test cannot be repeated on the same sample. If you use all guesses or reveal the answer, the sample is not counted as solved; the gallery records it as not yet guessed (0★).</p>
        <p>IR and MS are each split into two tests: IR into functional-group and fingerprint regions, and MS into molecular ion and fragment peaks. Each of these strong instruments costs 3 points.</p>
        <p>Chemical tests are arranged roughly in junior-secondary, senior-secondary and university order; instrumental tests keep their original order.</p>
      </section>
      <section class="help-section">
        <h3>Modes</h3>
        <p>Easy mode draws only from core secondary gases ({coreCount}); Normal mode includes core and senior gases ({normalCount}); Challenge mode includes all {challengeCount} gases. The gallery still lists all 100 gases, and stars and progress are shared across all 100.</p>
        <p>Switching mode abandons the current sample and starts a new sample in that mode; if the current sample already has tests or guesses, the game will confirm first.</p>
      </section>
      <section class="help-section">
        <h3>Stars</h3>
        <p>A successful identification is rated by test points used + guesses: at most {threeStar} gives 3★, at most {twoStar} gives 2★, and anything else gives 1★. A miss or a revealed answer gives 0★. Only the best rating for each gas is kept; failing never lowers a previously earned best rating.</p>
        <p>The Best value beside the sample title shows the maximum rating if you stop testing and guess correctly next; more tests or a wrong guess will lower it. The 3★ total value at the top is the number of collected 3★ gases.</p>
        <p>Each mode excludes only gases that have reached 3★ in that mode from its own pool; 1★, 2★ and not-yet-guessed gases may reappear. When every gas in the current mode has 3★, that mode enters review mode; when all 100 gases have 3★, the whole game is in review mode.</p>
      </section>
      <section class="help-section">
        <h3>Formula input</h3>
        <p>Only formulas are accepted, e.g. <code>CO2</code>, <code>CH4</code>, <code>H2</code>; <code>CO₂</code> and <code>CH₄</code> also work. Case and spaces do not matter, and <code>(g)</code> may be added.</p>
        <p>Some gases accept alternative formula spellings (e.g. <code>OF2</code> and <code>F2O</code>); after a correct answer, the accepted alternatives are shown on the result card or in the gallery.</p>
        <p>Each formula has one representative gaseous substance at room temperature: <code>C2H4O</code> is ethylene oxide and <code>C2H7N</code> is dimethylamine, for example. Structural isomers are not duplicated, so one formula never maps to two answers.</p>
      </section>
      <section class="help-section">
        <h3>Progress</h3>
        <p>Correctly identified gases are collected in the gallery; every tried gas shows its best star rating. Progress, stars, the mode and the current sample are stored in this browser's localStorage; clearing browser data erases progress.</p>
      </section>
      <section class="help-section">
        <h3>Gallery</h3>
        <p>The book button in the top right, or the Solved button in the sample panel, opens the Gas gallery. By default the gallery shows only attempted gases; the top of the gallery lets you filter Solved / Attempted / All, search by formula or name, and jump to Elemental, Inorganic or Organic gases. Group order is fixed to Elemental, Inorganic, Organic; choose All to reveal unsolved cards. Correctly identified gases show 1★ to 3★; tried but not yet guessed gases show Not yet guessed and 0★; never-tried entries show Not yet solved. Tap a card to expand its details.</p>
        <p>Expanding a solved or attempted gas shows Free practice: no test points, stars or current progress are affected. All chemical and instrumental tests can be run freely; completed tests are marked Tested. The practice page has a search field for the 32 tests (test names only); result cards also have a Free practice with this gas button that opens practice directly.</p>
      </section>
      <section class="help-section">
        <h3>Observation</h3>
        <p>Chemical-test results describe directly observable colours, precipitates, bubbles, fumes, odours and combustion behaviour. They do not name reaction products; interpretations from specific reagents, such as acidity, alkalinity and oxidising power, are retained. IR and MS results include a schematic peak-position bar chart; the chart shows positions only, not true intensities, and the numeric text is authoritative.</p>
      </section>
      <section class="help-section">
        <h3>Safety</h3>
        <p class="warning">Everything in this game is a virtual simulation. Never sniff, ignite or mix unknown gases in real life; many gases are toxic, corrosive or explosive. Spectra and numerical values are simplified for teaching and must not be used as a guide to real experiments.</p>
      </section>
    `
  }
};
