// BioQuest DSE — 5** HKDSE Biology Enrichment Data Module (Part B: Ch 23–28, 30–34)
// Strictly HKDSE Biology EMI Syllabus (Compulsory + Elective E1) & HKEAA Marking Scheme
window.BIO_ENRICH_B = {
  flashcards: [
    // === Ch 23: Infectious Diseases (f181–f183) ===
    {
      id: 'f181',
      deck: 'Compulsory Core',
      q: 'How do refrigeration (≤4°C) and thorough cooking (100°C) differ in their biological principles for preventing food-borne infectious diseases?',
      zh: '低溫冷藏（≤4°C）同徹底煮熟（100°C）預防經食物傳播傳染病嘅生物學原理有咩分別？',
      a: '1. Storing food at **low temperature (≤4°C)** only **suppresses / slows down bacterial growth and reproduction** (it does **not kill** pathogens; activity resumes when warmed).\n2. **Cooking food thoroughly** / **boiling drinking water thoroughly** uses **high temperature** to **kill pathogens** directly.\n3. **Separating raw and cooked food** also **prevents cross-contamination**.',
      hook: '口訣：「雪櫃只係減慢（slows down），高溫徹底先殺菌（kills）」；生熟分開防 cross-contamination。',
      trap: '切忌寫「雪櫃可以殺死細菌（kills bacteria）」或只寫「cook food」而漏咗「thoroughly」。'
    },
    {
      id: 'f182',
      deck: 'Compulsory Core',
      q: 'Explain the biological principles behind (a) avoiding crowded places and (b) maintaining good indoor ventilation in preventing droplet-borne diseases.',
      zh: '解釋（a）避免去人多擠迫地方同（b）保持室內空氣流通預防飛沫傳播疾病嘅生物學原理。',
      a: '1. **Avoiding crowded places** **increases the distance between people**, lowering the chance of **droplets containing pathogens** reaching a healthy person\'s **mucous membranes** (eyes, nose, mouth).\n2. **Good ventilation** promotes **air flow** so **droplets suspended in air** are blown away, **preventing the accumulation of pathogens** to a high concentration.\n3. Wearing a **surgical mask** acts as a **physical barrier** trapping droplets.',
      hook: '避人多 = 拉遠距離（increases distance）；通風 = 吹走飛沫防積聚（prevents accumulation of pathogens）。',
      trap: '寫「通風令空氣清新」零分！必寫「promotes air flow」+「prevents accumulation of pathogens」。'
    },
    {
      id: 'f183',
      deck: 'Compulsory Core',
      q: 'Distinguish between a vector and a pathogen in malaria / dengue fever, and contrast the biological principles of pesticide, insect repellent, and removing stagnant water.',
      zh: '區分瘧疾／登革熱入面嘅媒介（vector）同病原體（pathogen），並比較殺蟲劑、驅蚊劑同清除積水嘅原理。',
      a: '1. A **vector** (e.g. female mosquito) only **carries and transmits** the **pathogen** (e.g. malaria protist / dengue virus); the vector itself is **NOT the pathogen**.\n2. **Pesticide / insecticide** **kills** adult vectors; **DEET-containing insect repellent** only **repels** mosquitoes (does not kill them) to prevent bites.\n3. **Removing stagnant / standing water** eliminates **breeding grounds** for mosquitoes to lay eggs; **larvicidal oil** kills **mosquito larvae** / blocks their breathing at the water surface.',
      hook: 'Vector = 運貨車，Pathogen = 貨物；Pesticide = 殺死，Repellent = 趕走，清積水 = 滅 breeding ground。',
      trap: '千萬唔好將蚊當成 pathogen，亦唔好將 insect repellent 當成 pesticide（唔會噴殺蟲劑落皮膚）。'
    },

    // === Ch 24: Non-infectious Diseases (f184–f186) ===
    {
      id: 'f184',
      deck: 'Compulsory Core',
      q: 'How does a malignant tumour differ from a benign tumour, and why does chemotherapy cause hair loss and anaemia?',
      zh: '惡性腫瘤（癌症）同良性腫瘤有咩分別？點解化療會導致脫髮同貧血？',
      a: '1. Both form by **uncontrolled mitotic cell division**, but a **benign tumour** is surrounded by a **connective tissue capsule** and remains **localised**, whereas a **malignant tumour** lacks a capsule, grows faster, **invades** neighbouring tissues, and undergoes **metastasis** (detaches and spreads via **blood** or **lymph** to form new tumours).\n2. **Chemotherapy** uses **anti-cancer drugs** travelling in blood to kill **actively dividing cells**.\n3. It therefore damages **actively dividing cells in hair follicles** (**hair loss**) and **stem cells in red bone marrow** (reduced RBC production → **anaemia**).',
      hook: '良性有膠囊（capsule）乖乖留原地；惡性無膠囊會入侵（invade）＋擴散（metastasis）。化療專打「actively dividing cells」。',
      trap: '切忌話癌細胞行 meiosis！兩種腫瘤都係 mitotic cell division；已擴散癌症單靠 surgery 唔夠，需用 chemotherapy。'
    },
    {
      id: 'f185',
      deck: 'Compulsory Core',
      q: 'Explain how plaque buildup and two cigarette-smoke chemicals (nicotine and carbon monoxide) increase the risk of a heart attack.',
      zh: '解釋斑塊（plaque）積聚同香煙中嘅尼古丁、一氧化碳點樣增加心臟病發風險。',
      a: '1. Excess bad cholesterol/fats deposit on the inner wall of **coronary arteries** to form **plaque**, which **narrows the lumen**, hardens the arterial wall (loss of **elasticity**), and may trigger a **blood clot**, reducing **oxygen and nutrients** to **cardiac muscle** so cells die (**heart attack**).\n2. **Nicotine** increases **blood viscosity** (higher clot risk) and causes **vasoconstriction**, raising blood pressure and **heart workload**.\n3. **Carbon monoxide (CO)** binds **irreversibly** to **haemoglobin** more readily than oxygen, reducing **oxygen-carrying capacity** of blood so the heart beats faster/harder.',
      hook: '心臟病搵 Nicotine（血稠＋血管收縮）＋ CO（搶血紅蛋白）；肺癌先搵 Tar（焦油含 carcinogens）。',
      trap: '必寫「narrow the lumen of the artery」（唔係 narrow the artery）；串「plaque」唔好串成「plague」（黑死病）！'
    },
    {
      id: 'f186',
      deck: 'Compulsory Core',
      q: 'Compare Type 1 and Type 2 diabetes mellitus, and explain why insulin must be injected rather than taken orally.',
      zh: '比較一型同二型糖尿病嘅成因與飯後胰島素水平，並解釋點解胰島素要注射而唔可以口服。',
      a: '1. **Type 1 (insulin-dependent)**: **autoimmune disease** destroying **insulin-producing cells** in the **pancreas** → produces **no / insufficient insulin**.\n2. **Type 2 (non-insulin-dependent)**: pancreas secretes insulin, but **target cells (liver / muscle cells)** lose **insulin receptors** and become **insensitive / resistant to insulin** (**insulin resistance**); persistent high blood glucose continuously stimulates the pancreas, so post-meal blood insulin is **higher than in a healthy individual**.\n3. **Insulin** is **protein in nature** and would be digested by **proteases** in the alimentary canal if taken orally.',
      hook: '飯後血液胰島素高低排序：Type 2 > Healthy > Type 1！記住糖尿病只可「control」，唔可以寫「cure」。',
      trap: '唔好用 out-of-syllabus「beta cells」或「口服胰島素」；必寫「insulin-producing cells」同「protein in nature」。'
    },

    // === Ch 25: Body Defence (f187–f189) ===
    {
      id: 'f187',
      deck: 'Coord & Immunity',
      q: 'Explain the cause of all four symptoms of inflammation (redness, heat, swelling, pain) and their defensive functions at a skin wound.',
      zh: '解釋傷口發炎反應四個症狀（紅、熱、腫、痛）嘅機制，以及佢哋點樣幫身體防禦病原體。',
      a: '1. Damaged cells release **histamine**.\n2. Histamine causes **vasodilation of arterioles** → **increased blood flow** to the wound → **redness** and **heat**, bringing more **phagocytes**.\n3. Histamine **increases permeability of capillary walls** → more plasma leaks out so **more tissue fluid accumulates** → **swelling**, which **presses against pain receptors / nerve endings** → **pain**.\n4. Extra tissue fluid **dilutes toxins**, and more **phagocytes** **squeeze through capillary walls** to **engulf and digest** pathogens.',
      hook: 'Histamine 雙殺：Arterioles 擴張（紅＋熱）＋ Capillaries 通透度升（組織液多→稀釋毒素＋腫→壓痛覺受體→痛）。',
      trap: '微血管無肌肉，絕對唔可以寫「capillaries dilate」！必寫「vasodilation of arterioles」＋「increased permeability of capillary walls」。'
    },
    {
      id: 'f188',
      deck: 'Coord & Immunity',
      q: 'State the roles of helper T cells, B lymphocytes, killer T cells, and the 4 actions of antibodies in the specific immune response.',
      zh: '講出輔助 T 細胞、B 淋巴細胞、殺手 T 細胞嘅角色，以及抗體嘅 4 種作用。',
      a: '1. **Helper T cells** recognise foreign **antigens** and release **lymphokines** to activate **B cells**, **phagocytes**, and other **T cells** (destroyed by **HIV** in **AIDS**).\n2. Activated **B cells** **divide and differentiate** into **plasma cells** (secrete **antibodies**) and **memory B cells**; activated T cells **divide and differentiate** into **killer T cells** (destroy **infected host cells**) and **memory T cells**.\n3. **4 Antibody actions**: **lysis** (break down bacterial cell walls), **enhanced phagocytosis**, **agglutination** (2 **antigen-binding sites** cross-link pathogens), and **neutralisation of toxins**.',
      hook: 'Helper T = 樂團指揮（出 lymphokines）；B 變 Plasma 出抗體打細胞外；Killer T 直接殺受感染宿主細胞。',
      trap: 'B／T 細胞激活必寫「divide and differentiate」；分清 active site（酶）、antigen receptor（淋巴細胞）、antigen-binding site（抗體）。'
    },
    {
      id: 'f189',
      deck: 'Coord & Immunity',
      q: 'Contrast artificial active immunity (vaccination) with artificial passive immunity (serum injection), and state 4 graph differences of a secondary vs primary immune response.',
      zh: '比較人工主動免疫（疫苗）同人工被動免疫（血清注射），並講出二次免疫反應曲線嘅 4 個比較特徵。',
      a: '1. **Vaccination (artificial active)**: introduces **antigens** → induces **primary immune response** producing **memory B and T cells** (**immunological memory**) → slow onset (**latent period**), **long-lasting**.\n2. **Serum injection (artificial passive)**: introduces ready-made **antibodies** → **immediate protection** (instant vertical spike on graph), **no memory cells**, **short-lived**.\n3. **Secondary vs Primary response** (upon exposure to the **same antigen**): **shorter latent period**, **faster rate of increase**, **higher peak / larger amount of antibodies**, and **sustained for a longer period of time**.',
      hook: '主動有記憶（memory cells）長效但慢熱；被動即食抗體（serum）即刻垂直升但短效。比較二次反應一定要有「-er」！',
      trap: '免疫記憶靠「memory cells」而唔係殘留 antibodies！若圖表顯示兩者同喺 Day 0 上升，唔好硬寫「shorter latent period」。'
    },

    // === Ch 26: Basic Genetics (f190–f192) ===
    {
      id: 'f190',
      deck: 'Genetics & Mutation',
      q: 'Describe the process of DNA replication and give 3 structural reasons why DNA is well-suited for storing genetic information.',
      zh: '描述 DNA 複製嘅過程，並講出 3 個令 DNA 適合儲存遺傳資訊嘅結構特點。',
      a: '1. **Replication**: Enzymes break **hydrogen bonds** so the two strands unwind and separate; each original strand acts as a **template**; **free nucleotides** bind by **complementary base pairing** (`A–T`, `C–G`); **DNA polymerase** joins adjacent nucleotides along the **sugar-phosphate backbone** → **two identical DNA molecules**, each with **one original strand and one newly synthesised strand**.\n2. **Suitability**: (i) huge number of nucleotides stores vast information in its **base sequence**; (ii) **chemically stable** (strong backbone bonds + numerous **hydrogen bonds**); (iii) **complementary base pairing** allows **exact DNA replication**.',
      hook: '複製四步：斷氫鍵解旋 → 做 template → 互補配對（A-T, C-G）→ DNA polymerase 接骨幹。每條新 DNA 都係「一舊一新」。',
      trap: '配對記住要寫「complementary」（-PLE- 唔係 -PLI-）；計算題若 C=20%，則 G=20%，A=T=(100-40)/2=30%。'
    },
    {
      id: 'f191',
      deck: 'Genetics & Mutation',
      q: 'In Practical 26.1 (extracting DNA from onion cells), state the biological function of the blender, liquid detergent, hot water bath, and cold ethanol.',
      zh: '喺洋蔥 DNA 提取實驗入面，攪拌機、洗潔精、熱水浴同冰凍乙醇（cold ethanol）各有咩作用？',
      a: '1. **Blender**: mechanically breaks down the tough plant **cell walls**.\n2. **Liquid detergent**: dissolves **phospholipids** in the **cell membrane** and **nuclear membrane** to **release DNA**.\n3. **Hot water bath**: **denatures DNase** (DNA-digesting enzymes) to prevent breakdown of DNA.\n4. **Cold ethanol** (added gently as upper layer): DNA is **insoluble / less soluble in ethanol**, causing DNA to **precipitate out** at the interface as **fine white strands / threads**.',
      hook: '四寶口訣：機碎壁（cell wall）、潔溶膜（phospholipids）、熱煮酶（denatures DNase）、凍酒析出（precipitate out）。',
      trap: '抽出嚟肉眼見到嘅係「fine white strands / threads」，絕對唔係雙螺旋結構（double helix 光學顯微鏡都睇唔到）！'
    },
    {
      id: 'f192',
      deck: 'Genetics & Mutation',
      q: 'How do Meiosis I and Meiosis II give rise to the Law of Segregation, and why may an observed offspring ratio deviate from an expected 3:1 ratio?',
      zh: '減數分裂 I 同 II 點樣實現分離定律（Law of Segregation）？點解實際子代比例可能偏離預期 3:1？',
      a: '1. **Alleles** are alternative forms of the same gene at the **same gene locus** on **homologous chromosomes**.\n2. During **Meiosis I**, **homologous chromosomes separate**; during **Meiosis II**, **sister chromatids separate** → each **gamete** receives **only ONE allele** from each pair (**Law of Segregation**).\n3. Real ratios deviate from 3:1 because **fertilisation is a random process** and the **sample size (number of offspring) is too small**.',
      hook: 'MI 分同源染色體，MII 分姊妹染色單體 → 配子每對只攞 1 個 allele。實際比例唔準 = random fertilisation + small sample size。',
      trap: '遺傳圖解定義符號必寫「Let T be the allele for tallness」（唔係 T = tall）；記住「Dominant ≠ 更常見」（如五隻手指係 recessive）！'
    },

    // === Ch 27: Molecular Genetics (f193–f195) ===
    {
      id: 'f193',
      deck: 'Genetics & Mutation',
      q: 'Describe the process of transcription in the nucleus and state 4 key structural/functional differences between DNA and mRNA.',
      zh: '描述細胞核內嘅轉錄（transcription）過程，並列出 DNA 同 mRNA 嘅 4 個主要分別。',
      a: '1. **Transcription**: **Hydrogen bonds** break so a gene segment of DNA **unwinds and unzips**; one strand acts as the **template strand**; **free ribonucleotides** bind by **complementary base pairing** (`A–U`, `T–A`, `C–G`, `G–C`); **RNA polymerase** catalyses joining of adjacent ribonucleotides into single-stranded **mRNA**, which exits via **nuclear pores** while DNA **rewinds**.\n2. **DNA vs mRNA**: **deoxyribose** vs **ribose**; **thymine (T)** vs **uracil (U)**; **double-stranded** vs **single-stranded**; **stable / permanent in nucleus** vs **temporary, smaller molecular size moving to cytoplasm**.',
      hook: '記「cm 秘技」：coding strand 同 mRNA 序列完全相同（identical），只係 U 取代 T！',
      trap: 'DNA 叫 triplet code、mRNA 叫 codon、tRNA 叫 anticodon，切勿混淆；mRNA 同 coding strand 係「identical except U replaces T」，唔好只寫「similar」！'
    },
    {
      id: 'f194',
      deck: 'Genetics & Mutation',
      q: 'State 4 reasons why a gene mutation inside DNA may cause NO change in an organism\'s phenotype.',
      zh: '講出 4 個原因，解釋點解 DNA 發生基因突變後，生物嘅表現型（phenotype）可能完全冇變。',
      a: '1. The mutation occurs in a **non-coding region** of DNA (between genes).\n2. Because the **genetic code is degenerate**, the mutated triplet still **codes for the same amino acid** (**silent mutation**), leaving the polypeptide unchanged.\n3. The substituted amino acid does **not significantly alter the 3D conformation / active site** of the protein, so function is unchanged.\n4. The mutated allele is **recessive** and is masked by a **dominant** normal allele in a **heterozygote**.',
      hook: '四不變口訣：① 非編碼區（non-coding）、② 簡併同胺基酸（degenerate / silent）、③ 唔改 3D 結構、④ 隱性被顯性遮住。',
      trap: '切忌寫「突變令生物更適應環境」！正確寫法係突變提供「genetic variation / new alleles」，增加「物種（species）」適應轉變環境嘅機會。'
    },
    {
      id: 'f195',
      deck: 'Genetics & Mutation',
      q: 'Compare the gamete outcomes of non-disjunction in Meiosis I vs Meiosis II, and explain how Down syndrome arises.',
      zh: '比較減數分裂 I 同減數分裂 II 發生不分離（non-disjunction）所產生嘅配子結果，並解釋唐氏綜合症嘅成因。',
      a: '1. **Meiosis I non-disjunction**: **homologous chromosomes fail to separate** → **all 4 gametes** are abnormal (two `n+1`, two `n-1`).\n2. **Meiosis II non-disjunction**: **sister chromatids fail to separate** in one cell → **2 normal gametes (`n`)** and **2 abnormal gametes** (one `n+1`, one `n-1`).\n3. **Down syndrome**: **non-disjunction** at **chromosome 21** yields an `n+1` gamete (2 copies of chr 21); **fertilisation** with a normal `n` gamete forms a **zygote** with **3 copies of chromosome 21** (**47 chromosomes, `2n+1`**), passed by **mitosis** to **all body cells**.',
      hook: 'MI 出錯「全軍覆沒」（4/4 異常）；MII 出錯「一半生還」（2 正常、2 異常）。唐氏係 2n+1（47 條），絕對唔係 3n！',
      trap: '體細胞（somatic cell）突變唔會遺傳俾下一代；只有配子（gamete）突變經受精後先會經 mitosis 傳到子代全身細胞。'
    },

    // === Ch 28: Biotechnology (f196–f198) ===
    {
      id: 'f196',
      deck: 'Genetics & Mutation',
      q: 'Describe how recombinant DNA technology produces human insulin using bacteria, and why the same restriction enzyme is essential.',
      zh: '描述重組 DNA 技術點樣用細菌生產人類胰島素，以及點解必須用同一種限制酶（same restriction enzyme）。',
      a: '1. Isolate the **gene of interest** (human insulin gene) from human cells and a **plasmid** (small, circular, **independently replicating** extrachromosomal DNA) from bacteria.\n2. Cut BOTH with the **same restriction enzyme** to produce **complementary sticky ends**.\n3. Insert the gene into the cut plasmid and join the backbones with **DNA ligase** to form a **recombinant plasmid**, then **reintroduce** it into bacterial **host cells**.\n4. Because the **genetic code is universal**, bacteria express the gene to mass-produce **human insulin** (identical sequence → **no immune rejection**, rapid growth, lower cost).',
      hook: '重組兩寶：Same restriction enzyme 剪出 complementary sticky ends；DNA ligase 做膠水黏合；Universal genetic code 令細菌睇得明人類基因。',
      trap: '漏寫「same」restriction enzyme 會失分！亦唔好混淆 restriction enzyme（剪）同 DNA ligase（黏）。'
    },
    {
      id: 'f197',
      deck: 'Genetics & Mutation',
      q: 'Explain the principle of gel electrophoresis in DNA fingerprinting, and state the functions of loading dye and buffer solution.',
      zh: '解釋 DNA 指紋分析入面凝膠電泳（gel electrophoresis）嘅原理，以及加樣染料（loading dye）同緩衝溶液（buffer）嘅作用。',
      a: '1. DNA from **nucleated cells** (e.g. **white blood cells**, buccal cells) is cut with a **restriction enzyme** across **highly variable non-coding regions** with **repetitive base sequences** into fragments of different lengths.\n2. Samples are loaded into **wells** near the **negative pole** of an **agarose gel**; **loading dye** increases density so DNA **sinks into wells**, while **buffer solution** **conducts electricity**.\n3. DNA is **negatively charged** (due to **phosphate groups**) and **migrates towards the positive pole**; **smaller / shorter fragments** pass through gel pores more easily, **moving faster and travelling further** (separation by **molecular size**).',
      hook: 'DNA 帶負電（磷酸基）→ 由負極跑去正極；「短細跑得快又遠（smaller moves faster and further）」。',
      trap: '成熟紅血球（mature RBC）無細胞核，驗血抽 DNA 係抽 white blood cells！井（wells）必放 negative pole，放錯會倒走！'
    },
    {
      id: 'f198',
      deck: 'Genetics & Mutation',
      q: 'How are DNA fingerprints used in (a) parentage testing and (b) deducing evolutionary relationships, and what are TWO limitations of gene therapy?',
      zh: 'DNA 指紋點樣用於（a）親子鑑定同（b）推斷演化關係？基因治療（gene therapy）又有邊兩個主要局限？',
      a: '1. **Parentage testing**: every DNA band of the child must match either the biological mother or the biological father; after matching maternal bands, **all remaining bands** must be present in the **biological father**.\n2. **Evolutionary relationships**: species sharing **more DNA bands in common** have **more similar DNA** and thus a **closer evolutionary relationship**.\n3. **Gene therapy limitations**: (i) **cannot rectify every cell** in the body unless performed at the **zygote** stage; (ii) can only add a **functional gene**, **cannot remove extra genes** (e.g. duplication mutations).',
      hook: '親子鑑定先劃走阿媽啲帶，剩低每一條都一定要喺生父度搵到！基因治療「改唔晒全身細胞＋刪唔走多出基因」。',
      trap: '辨認失蹤者／遇難者唔可以用配偶（spouse）DNA（無血緣關係），要用個人物品（牙刷）或血親（父母子女兄弟姊妹）。'
    },

    // === Ch 30: Origin of Life & Evidence for Evolution (f199–f201) ===
    {
      id: 'f199',
      deck: 'Genetics & Mutation',
      q: 'Describe how fossils form in sedimentary rocks and state 4 limitations of the fossil record as evidence for evolution.',
      zh: '描述沉積岩化石嘅形成過程，並列出化石紀錄作為演化證據嘅 4 個局限。',
      a: '1. **Fossilisation**: Dead organism is quickly **buried by sediments** (prevents scavenging and slows **bacterial decomposition** under low O2); **soft body parts decay** leaving **porous hard parts** (bones, teeth, shells); sediments compress into **sedimentary rocks** while **minerals deposit in empty spaces** of hard parts, turning them rock-like.\n2. **Limitations**: (i) **incomplete record** with **missing links / intermediate forms**; (ii) **soft-bodied organisms** rarely fossilise; (iii) **unfavourable conditions** (e.g. warm moist rainforests → rapid decay); (iv) **damaged / destroyed** by **erosion / earth crust movements** or buried in **inaccessible areas**.',
      hook: '化石形成：快埋避腐爛 → 軟組織爛剩硬骨 → 壓成沉積岩 → 礦物質填滿孔隙。下層岩更古老、結構更簡單。',
      trap: '化石只能反映物種「存在嘅年代（when it existed）」，唔可以反映單一生物嘅「壽命（lifespan）」！'
    },
    {
      id: 'f200',
      deck: 'Genetics & Mutation',
      q: 'Explain how pentadactyl limbs (comparative anatomy) and comparative embryology provide evidence for evolution.',
      zh: '解釋五指肢（同源結構）同比較胚胎學點樣提供演化證據。',
      a: '1. **Pentadactyl limbs** of different mammals (e.g. human, bat, whale, horse) are **homologous structures** sharing the **same basic internal structural plan** (anatomy), indicating descent from a **common ancestor**.\n2. Over time they were modified structurally to perform **different functions** to **adapt to different habitats / ways of life** (e.g. reduced limb bones in whales/snakes also show ancestral limbs).\n3. **Comparative embryology**: early embryos of vertebrates (fish, amphibians, reptiles, birds, mammals) all show **gill pouches** and a **tail**, suggesting a **common ancestor**.',
      hook: '同源（homologous）= 內在結構相同（common ancestor）、外在功能唔同（adapt to different habitats）。',
      trap: '鳥翼 vs 蝴蝶翼只係功能相似但內部結構完全唔同（analogous structures），唔可以證明有共同祖先！'
    },
    {
      id: 'f201',
      deck: 'Genetics & Mutation',
      q: 'Why is comparing DNA base sequences MORE accurate than comparing amino acid sequences for deducing phylogenetic relationships, and why is cytochrome c suitable?',
      zh: '點解比較 DNA 鹼基序列比比較胺基酸序列更能準確推斷親緣（演化）關係？點解細胞色素 c（cytochrome c）適合用來比較？',
      a: '1. The **genetic code is degenerate** — **more than one triplet code / codon** can code for the **same amino acid**.\n2. Thus two species may share an **identical amino acid sequence** in a protein while still having **different DNA base sequences**; comparing **DNA base sequences** detects these hidden genetic differences.\n3. **Cytochrome c** is a protein **common to all eukaryotes** (present in all compared species), enabling valid comparison.\n4. Assumption: greater similarity → **more recent common ancestor** → **closer evolutionary / phylogenetic relationship**.',
      hook: 'DNA 更準因為「degenerate genetic code」會遮住無聲差異；演化學術語 phylogenetic relationship = evolutionary relationship。',
      trap: '比較演化樹切忌只寫「share a common ancestor」（整棵樹都有共同祖先）！必寫「share a MORE RECENT common ancestor」！'
    },

    // === Ch 31: Mechanism of Evolution (f202–f204) ===
    {
      id: 'f202',
      deck: 'Genetics & Mutation',
      q: 'Using Neo-Darwinism, state the 4 sources of genetic variation with exact stages and structures for the two meiotic mechanisms.',
      zh: '根據新達爾文主義（Neo-Darwinism），列出遺傳變異嘅 4 個來源，並準確寫出減數分裂兩個機制嘅階段同結構。',
      a: '1. **Mutation** (random, sudden, permanent change in DNA/chromosomes).\n2. **Independent assortment of homologous chromosomes** during **Metaphase I** of meiosis.\n3. **Crossing over** between **non-sister chromatids of homologous chromosomes** during **Prophase I** of meiosis (creates **new combinations of alleles**).\n4. **Random fertilisation of gametes**.\n(Note: Nature selects **phenotypes / adaptive features**, thereby indirectly selecting the underlying **alleles**.)',
      hook: '口訣：「Meta = Middle 排隊分（Independent assortment of homologous chromosomes）；Pro = Pair up 交叉換（Crossing over of non-sister chromatids）」。',
      trap: '寫「crossing over between sister chromatids」即錯！必寫「non-sister chromatids of homologous chromosomes」＋「Prophase I」。'
    },
    {
      id: 'f203',
      deck: 'Genetics & Mutation',
      q: 'Write the 5-step HKEAA natural selection framework for the evolution of antibiotic-resistant bacteria.',
      zh: '寫出解釋抗藥性細菌演化嘅 5 步 HKEAA 自然選擇標準框架。',
      a: '1. **Pre-existing variation**: Most bacteria are **non-resistant**, while a few are **antibiotic-resistant** due to random **mutation**.\n2. **Selection pressure**: **Application / indiscriminate use of antibiotics** acts as a **selection pressure**.\n3. **Selective advantage**: **Antibiotic-resistant** bacteria have a **selective advantage** and a **higher chance to survive**, while non-resistant ones are killed.\n4. **Reproduction**: Surviving resistant bacteria face **less competition for resources** and **reproduce** rapidly (by **binary fission**), passing favourable **alleles / genes** to offspring.\n5. **Dominance**: **Over many generations**, the **proportion** (and **allele frequency** in the **gene pool**) of resistant bacteria increases until they **dominate the population**.',
      hook: '五步滿分公式：講明兩種變異 → 選擇壓力 → 選擇優勢存活 → 競爭減少＋繁殖傳基因 → 歷經多代比例／等位基因頻率上升。',
      trap: '千祈唔好寫「細菌為咗生存而突變」或「用 mitosis 繁殖」（細菌無核，係 binary fission）；必寫「proportion / allele frequency」增加。'
    },
    {
      id: 'f204',
      deck: 'Genetics & Mutation',
      q: 'Why is the theory of inheritance of acquired characteristics (e.g. giraffe neck stretching / mouse tail-cutting) biologically invalid?',
      zh: '從現代遺傳學角度解釋，點解「後天獲得性狀遺傳」（如長頸鹿拉長頸／剪老鼠尾）嘅理論係錯誤嘅。',
      a: '1. Neck stretching or tail cutting produces **acquired characteristics**.\n2. These only alter the **phenotype**, **NOT the genotype / genetic composition** of the organism (including its **gamete-producing cells**).\n3. Therefore, **acquired characteristics cannot be inherited / passed on to offspring** via gametes.',
      hook: '後天特徵只改表現型（phenotype），唔改基因型（genotype）同配子細胞，所以一定唔會遺傳！',
      trap: '回答自然選擇時亦切忌寫「characteristics are passed directly to offspring」，要寫「favourable alleles / genes are passed on via reproduction / gametes」。'
    },

    // === Ch 32: Regulation of Body Temperature (f205–f207) ===
    {
      id: 'f205',
      deck: 'E1 Human Physiology',
      q: 'Compare the skin\'s physiological responses in hot vs cold conditions, specifying exact blood vessels and heat transfer modes.',
      zh: '比較炎熱同寒冷環境下皮膚嘅生理反應，指明準確血管名稱同散熱方式。',
      a: '1. **Arterioles & shunt vessels**: In heat, **vasodilation of arterioles** supplying **superficial capillaries** (+ shunt vessels constrict) → **more blood flows to skin surface** → increases heat loss by **conduction, convection, and radiation** (reverse in cold: **vasoconstriction of arterioles**).\n2. **Sweat glands**: In heat, **more sweat secreted** → more **evaporation of sweat** absorbs heat from skin (reverse in cold).\n3. **Erector muscles**: In cold, **contract** → hairs **erect** → trap a **thicker layer of still air** (**heat insulator**) → reduces heat loss by **conduction and convection** ONLY (reverse in heat: relax, hairs lie flat).',
      hook: '記住 3 大細節：收縮擴張係 Arterioles；散熱靠 Evaporation of sweat；立毛靜止空氣只減 Conduction & Convection（唔包 Radiation）！',
      trap: '微血管無肌肉，絕不可寫「capillaries constrict/dilate」；問 physiological response 時切忌答著衫、郁動等 behavioural response！'
    },
    {
      id: 'f206',
      deck: 'E1 Human Physiology',
      q: 'Why does a runner\'s skin temperature DROP on a hot breezy day while core temperature rises, whereas drinking ice water causes skin temperature to RISE while core temperature drops?',
      zh: '點解喺有風嘅熱天跑步時皮膚溫度會跌而核心體溫升？相反飲冰水後點解核心體溫跌但皮膚溫度反而升？',
      a: '1. **Hot breezy race**: Muscle respiration raises **core temp** → **thermoreceptors in hypothalamus** → **heat loss centre** sends **nerve impulses** to **sweat glands** → more sweat secreted; breeze lowers local humidity → rapid **evaporation of sweat** removes heat from skin → **skin temp drops**.\n2. **Drinking ice water**: Ice water absorbed in small intestine cools blood → **core temp drops** → **thermoreceptors in hypothalamus** → **heat gain centre** sends **nerve impulses** → **vasoconstriction of arterioles** (and reduced sweating) → less heat lost from skin → **skin temp rises**.',
      hook: '兩個經典反直覺題都係由「hypothalamus thermoreceptors」偵測血溫主導！飲冰水前等 15 分鐘係要「equilibrate with surroundings」。',
      trap: '切忌寫「brain sends messages」；必寫「thermoreceptors in hypothalamus」→「heat gain / heat loss centre」→「nerve impulses」。'
    },
    {
      id: 'f207',
      deck: 'E1 Human Physiology',
      q: 'Explain the hormonal negative feedback control of thyroxine in prolonged cold, and why high relative humidity at 36°C causes heat stroke.',
      zh: '解釋長期寒冷下甲狀腺素（thyroxine）嘅負反饋調節，以及點解 36°C 高濕度環境特別容易中暑。',
      a: '1. **Thyroxine loop**: Low core temp → **hypothalamus** stimulates **pituitary gland** → stimulates **thyroid gland** to secrete more **thyroxine** → increases **basal metabolic rate (BMR) / respiration rate** → more **heat production**. High thyroxine / restored temp **inhibits** hypothalamus and pituitary (**negative feedback**).\n2. **Hot humid heat stroke**: At 36°C, **temperature difference** between body (37°C) and air is **small** → **conduction, convection, and radiation** become ineffective; high **relative humidity** slows **evaporation of sweat** → **heat gain exceeds heat loss** → enzymes **denature** → thermoregulation fails (**no sweating**) → fatal overheating.',
      hook: '高溫令溫差細（傳導對流輻射廢咗）→ 焗靠蒸發汗水；高濕度連蒸發都封埋 → 必中暑（體溫升→酶變性→停出汗）！',
      trap: '串啱「thyroxine」（-XINE 唔係 -SINE），寫增加「respiration rate / BMR」（唔係 respiratory rate 呼吸頻率）；高濕度下汗腺仍會出汗，只係蒸發慢！'
    },

    // === Ch 33: Water Regulation (f208–f210) ===
    {
      id: 'f208',
      deck: 'E1 Human Physiology',
      q: 'Explain how ultrafiltration occurs at the glomerulus and why urea concentration increases along the nephron even though ~50% of urea is reabsorbed.',
      zh: '解釋腎小球點樣進行超濾（ultrafiltration），以及點解約一半尿素被重吸收，尿液尿素濃度依然高過腎小球濾液。',
      a: '1. **Ultrafiltration**: **Pumping action of the heart** and the **afferent arteriole** having a **wider diameter** than the **efferent arteriole** create **high hydrostatic pressure** in the **glomerulus**, forcing water and small molecules (glucose, amino acids, salts, urea) across thin **differentially permeable** walls into **Bowman\'s capsule** (**glomerular filtrate**); **plasma proteins** (large **molecular size**) and **blood cells** stay in blood.\n2. **Urea concentration rises**: Although ~50% of urea is reabsorbed by **diffusion**, a **greater proportion of water** (~99%) is reabsorbed by **osmosis** than urea, making remaining urea more concentrated.',
      hook: '入球寬出球窄 → 高靜水壓（high hydrostatic pressure）擠出小分子；尿素變濃因為「重吸收水嘅比例遠大過尿素」！',
      trap: '蛋白質留喺血度必寫「molecular size too large」；唔好將「ultrafiltration」當動詞寫「ultrafiltrate」（寫 filtered）。'
    },
    {
      id: 'f209',
      deck: 'E1 Human Physiology',
      q: 'Trace the exact ADH negative feedback pathway after heavy sweating (dehydration) and explain why we must write "proportion" rather than "amount" of water reabsorbed.',
      zh: '寫出大量流汗後抗利尿激素（ADH）嘅完整負反饋路徑，並解釋點解必寫「proportion」而唔係「amount」。',
      a: '1. Heavy sweating **decreases the water potential of blood** → detected by **osmoreceptors in the hypothalamus**.\n2. Stimulates the **pituitary gland** to **release more ADH** into blood.\n3. The **wall of the collecting duct** becomes **more permeable to water**.\n4. A **larger proportion of water is reabsorbed** into blood by **osmosis** → **smaller volume of more concentrated urine** → blood water potential rises back to normal.\n5. **Why "proportion"**: Reabsorbing 90 mL out of 100 mL (90%) is a **larger proportion** than 100 mL out of 1000 mL (10%), even though absolute volume is smaller.',
      hook: 'ADH 五句金律：blood water potential ↓ → osmoreceptors in hypothalamus → pituitary releases more ADH → wall of collecting duct more permeable to water → larger proportion of water reabsorbed by osmosis！',
      trap: '三大重災扣分點：① 下丘腦「製造」、腦下垂體「釋放（releases）」ADH；② 必寫全「wall of collecting duct more permeable to water」；③ 必寫「proportion」！'
    },
    {
      id: 'f210',
      deck: 'E1 Human Physiology',
      q: 'Explain the mechanism and counter-current design of haemodialysis, and why untreated diabetes mellitus causes frequent urination.',
      zh: '解釋血液透析（洗腎機）嘅原理與逆流設計，並解釋點解未受控糖尿病患者會尿頻。',
      a: '1. **Haemodialysis**: Blood flows through **differentially permeable dialysis tubing** bathed in **dialysis fluid** containing the **same concentration of useful substances** (glucose, amino acids, mineral salts → prevents net loss) and **no urea** → urea is removed by **diffusion** ONLY (NOT ultrafiltration/active transport). **Counter-current flow** (opposite directions) maintains a **steep concentration gradient along the entire length**.\n2. **Diabetic frequent urination**: Blood glucose exceeds the **upper limit of reabsorption** (all **carrier proteins** for **active transport** in PCT are saturated) → unreabsorbed glucose stays in filtrate, **lowering the water potential of filtrate** → **smaller proportion of water reabsorbed by osmosis** → **larger volume of urine**.',
      hook: '洗腎只靠「diffusion」＋「opposite directions（逆流）」保整段濃度梯度！糖尿病尿頻 = 濾液留糖拉低 filtrate water potential → 水重吸收比例降！',
      trap: '洗腎機係非活體膜，絕無 active transport，亦非 ultrafiltration；必寫明「water potential of filtrate」而唔係淨寫「water potential」。'
    },

    // === Ch 34: Regulation of Gas Content in Blood (f211–f213) ===
    {
      id: 'f211',
      deck: 'E1 Human Physiology',
      q: 'Explain the chemical control of breathing during exercise and why ventilation rate stays high immediately after strenuous exercise.',
      zh: '解釋運動期間呼吸嘅化學調節機制，以及點解劇烈運動剛結束後通氣率（ventilation rate）仍然維持高水平。',
      a: '1. **During exercise**: Higher **aerobic respiration** in **skeletal muscles** produces more **CO2**, which dissolves in plasma forming carbonic acid / H+ ions → **blood pH falls**.\n2. **Chemoreceptors** in **aortic bodies**, **carotid bodies**, and **medulla oblongata** detect the fall in pH → send more nerve impulses to the **respiratory centre in the medulla oblongata**.\n3. Sends more nerve impulses to **intercostal muscles** and **diaphragm muscles** → contract **more frequently** (higher **breathing rate**) and **more forcefully** (greater **depth / tidal volume**) → higher **ventilation rate** removes CO2 faster.\n4. **After exercise**: **Lactic acid** from **anaerobic respiration** diffuses into blood, keeping **blood pH low** → sustains high ventilation to inhale extra O2 to **repay the oxygen debt** (break down lactic acid in **liver**).',
      hook: '運動中靠有氧呼吸嘅 CO2 降 pH；運動後靠無氧呼吸嘅 lactic acid 降 pH → 繼續大口吸氣還 oxygen debt！',
      trap: '人類骨骼肌無氧呼吸（lactic acid fermentation）只產生 lactic acid，絕無 CO2！控制中心必寫埋「in the medulla oblongata」。'
    },
    {
      id: 'f212',
      deck: 'E1 Human Physiology',
      q: 'Explain how the SA node and AV node coordinate the heartbeat, and state the exact pressure changes that open/close heart valves and produce heart sounds.',
      zh: '解釋竇房結（SA node）同房室結（AV node）點樣協調心跳，並講出控制心瓣開關同心音嘅壓力變化。',
      a: '1. Cardiac muscle is **myogenic**: the **SA node (pacemaker)** in the **right atrium** spontaneously generates **electrical impulses** → both **atria contract simultaneously** (**atrial systole**).\n2. Impulses pause (~0.1 s) at the **AV node** (allows atria to empty into ventricles) then travel down the septum to the **apex** → both **ventricles contract simultaneously from bottom upwards** (**ventricular systole**).\n3. **Valves & sounds**: When ventricular pressure > atrial pressure, **tricuspid & bicuspid valves** are forced closed (**1st heart sound, "lub"**); when ventricular pressure > arterial pressure, **semilunar valves** open. During **diastole**, ventricles relax so ventricular pressure < arterial pressure → **semilunar valves** forced closed (**2nd heart sound, "dub"**).',
      hook: '血永遠由高壓流向低壓，瓣膜全部係被動「被壓開／被壓閂」！閂房室瓣 = 第一心音（大聲），閂半月瓣 = 第二心音（細聲）。',
      trap: 'SA/AV node 發出嘅係「electrical impulses」（唔係 nerve impulses！）；半月瓣關上係因為心室放鬆令心室壓跌低過動脈壓，唔係動脈收縮！'
    },
    {
      id: 'f213',
      deck: 'E1 Human Physiology',
      q: 'Contrast the effects of the sympathetic nerve, vagus nerve, and adrenaline on cardiac output, and contrast venous vs arterial stretch receptor reflexes.',
      zh: '比較交感神經、迷走神經同腎上腺素對心輸出量（cardiac output）嘅影響，並對比靜脈同動脈牽張感受器嘅反射。',
      a: '1. **Cardiac output** = **heart rate** × **stroke volume**.\n2. **Sympathetic nerve** (from **cardioacceleratory centre** in **medulla oblongata** → **SA node**): increases **both heart rate AND force of contraction (stroke volume)**; also stimulates **adrenal glands** to secrete **adrenaline** (further boosts heart rate & force) → **increases cardiac output**.\n3. **Vagus nerve** (from **cardioinhibitory centre** → **SA node**): **decreases heart rate** → **decreases cardiac output**.\n4. **High venous return** (stretch receptors in **venae cavae**) → cardioacceleratory → sympathetic → **increases cardiac output**; **High BP** (stretch receptors in **aorta / carotid arteries**) → cardioinhibitory → **vagus nerve** → **decreases cardiac output**.',
      hook: '腔靜脈（venae cavae）血多要快啲泵去肺（交感神經加速）；主動脈／頸動脈血壓太高要減速保血管（迷走神經減慢）！',
      trap: 'HKDSE 必寫「vagus nerve」（唔好只寫 parasympathetic nerve）！同埋必寫「cardiovascular centre in the medulla oblongata」。'
    }
  ],

  mcqs: [
    // === Ch 23 (m81–m82) ===
    {
      id: 'm81',
      topic: 'Coord & Immunity',
      q: 'Which of the following pairs correctly matches an infectious disease with its primary mode of transmission?',
      opts: [
        'Hepatitis A — body fluids',
        'Athlete\'s foot — physical contact',
        'Cholera — mosquito vector',
        'Hepatitis B — contaminated food and water'
      ],
      ans: 1,
      exp: 'Athlete\'s foot（香港腳）係由真菌（fungi）引起，經直接皮膚接觸或共用拖鞋等 physical contact 傳播（B 正確）。A/D 調轉咗：Hepatitis A 係 food and water，Hepatitis B 先係 body fluids；C 錯，Cholera 係經受污染食水傳播，唔係蚊媒。'
    },
    {
      id: 'm82',
      topic: 'Coord & Immunity',
      q: 'Which statement correctly explains the biological principle of a measure used to control infectious diseases?',
      opts: [
        'Storing raw meat at 4°C kills bacteria present on the meat surface.',
        'Applying DEET-containing insect repellent to skin kills adult mosquitoes upon contact.',
        'Spraying larvicidal oil onto stagnant water prevents mosquito larvae from developing into adult vectors.',
        'Washing hands with liquid soap kills all viruses instantly by dissolving their cell walls.'
      ],
      ans: 2,
      exp: 'C 正確：larvicidal oil（蚊油）覆蓋水面阻隔呼吸／殺死蚊幼蟲（larvae），阻止佢哋發育成帶病媒介成蚊。A 錯：4°C 低溫只會 suppress/slow down 細菌生長繁殖，唔會殺菌；B 錯：insect repellent 只係驅趕（repels）蚊，殺死係 pesticide；D 錯：洗手液主要係沖走（removes）病原體，而且病毒並無細胞壁。'
    },

    // === Ch 24 (m83–m84) ===
    {
      id: 'm83',
      topic: 'Coord & Immunity',
      q: 'After drinking a standard glucose solution in a glucose tolerance test, which of the following correctly arranges the peak blood insulin concentration of three individuals in DESCENDING order?',
      opts: [
        'Healthy individual > Type 2 diabetic > Type 1 diabetic',
        'Type 2 diabetic > Healthy individual > Type 1 diabetic',
        'Type 1 diabetic > Type 2 diabetic > Healthy individual',
        'Healthy individual > Type 1 diabetic > Type 2 diabetic'
      ],
      ans: 1,
      exp: 'B 正確！二型糖尿病患者（Type 2）嘅目標細胞對胰島素唔敏感（insulin resistance），血糖持續偏高，不斷刺激胰臟分泌更多胰島素，令血液胰島素累積至高過健康人士；健康人士血糖快跌，透過 negative feedback 停止過度分泌；一型糖尿病患者（Type 1）胰臟無法分泌足夠胰島素，故最低。'
    },
    {
      id: 'm84',
      topic: 'Coord & Immunity',
      q: 'Which of the following correctly links a chemical in cigarette smoke or a treatment procedure to its effect on cardiovascular disease?',
      opts: [
        'Tar binds irreversibly to haemoglobin, reducing the oxygen-carrying capacity of blood.',
        'Nicotine dissolves plaque on the inner wall of coronary arteries, causing vasodilation.',
        'Carbon monoxide binds irreversibly to haemoglobin more readily than oxygen, increasing the workload of the heart.',
        'Balloon angioplasty shatters the coronary plaque into small fragments that dissolve in blood plasma.'
      ],
      ans: 2,
      exp: 'C 正確：一氧化碳（CO）比氧氣更易同血紅蛋白（haemoglobin）不可逆地結合，減低血液載氧量，迫使心臟跳得更快更用力（增加 heart workload）。A 錯：焦油（tar）含致癌物導致肺癌，搶血紅蛋白嘅係 CO；B 錯：nicotine 係引起 vasoconstriction 同增加血黏度；D 錯：通波仔（balloon angioplasty）係將斑塊壓平（compress/flatten）貼牆並放 stent，絕唔係打碎（否則碎塊會塞微血管）。'
    },

    // === Ch 25 (m85–m86) ===
    {
      id: 'm85',
      topic: 'Coord & Immunity',
      q: 'Which of the following descriptions about non-specific defence mechanisms is CORRECT?',
      opts: [
        'Mucus in the trachea is a chemical barrier that kills trapped bacteria using lysozyme.',
        'Histamine causes vasodilation of capillaries at a wound to increase blood flow.',
        'The trachea is lined with closely packed epidermal cells bearing beating cilia.',
        'Histamine increases the permeability of capillary walls, allowing more plasma and phagocytes to leave the capillaries.'
      ],
      ans: 3,
      exp: 'D 正確！組織胺（histamine）增加微血管壁通透度，令更多血漿滲出形成組織液（稀釋毒素＋導致腫脹）同更多吞噬細胞擠出微血管。A 錯：mucus 只係黏住病原體嘅 physical barrier；B 錯：微血管無肌肉，擴張嘅係 arterioles（vasodilation of arterioles）；C 錯：人類體內表層叫 epithelium / epithelial cells，epidermis 只用於皮膚。'
    },
    {
      id: 'm86',
      topic: 'Coord & Immunity',
      q: 'A patient who has just stepped on a rusty nail is given an injection of serum containing antibodies against tetanus toxin. Which curve feature best represents the blood antibody concentration of this patient immediately after injection?',
      opts: [
        'A latent period of several days followed by a slow rise and sustained high plateau.',
        'An immediate vertical spike to a high level followed by a gradual decline with no memory cell formation.',
        'A gradual primary rise followed by a much steeper and higher secondary peak without a second exposure.',
        'A slow rise that stays permanently above the effective immune level due to plasma cells.'
      ],
      ans: 1,
      exp: 'B 正確！注射含抗體嘅血清（serum）屬於人工被動免疫（artificial passive immunity），即時提供現成抗體，所以曲線會即時垂直飆升（instantaneous spike），但因為無激活自身 B 細胞形成 memory cells，抗體分解後濃度便逐漸下跌，屬短效保護。'
    },

    // === Ch 26 (m87–m88) ===
    {
      id: 'm87',
      topic: 'Genetics & Ecology',
      q: 'A double-stranded DNA molecule extracted from onion cells contains 18% guanine (G). What is the percentage of thymine (T) in this DNA molecule?',
      opts: [
        '18%',
        '32%',
        '36%',
        '64%'
      ],
      ans: 1,
      exp: 'B 正確！根據互補鹼基配對（complementary base pairing），C = G = 18%，所以 C + G = 36%。餘下 100% − 36% = 64% 由 A 同 T 平均分配，因此 T = A = 64% ÷ 2 = 32%。'
    },
    {
      id: 'm88',
      topic: 'Genetics & Ecology',
      q: 'In humans, six-fingered hands (polydactyly) are controlled by a dominant allele (P), while five-fingered hands are controlled by a recessive allele (p). A heterozygous six-fingered parent and a five-fingered parent already have three five-fingered children. What is the probability that their fourth child will be six-fingered?',
      opts: [
        '0%',
        '25%',
        '50%',
        '100%'
      ],
      ans: 2,
      exp: 'C 正確！Pp × pp 嘅配子組合係 1 Pp（六指）: 1 pp（五指），即每次受精生出六指嘅概率都係 50%。因為受精係隨機獨立事件（random fertilisation; independent event），之前三個仔女嘅結果完全唔影響第四胎嘅概率！亦提醒大家「Dominant ≠ 較常見」。'
    },

    // === Ch 27 (m89–m90) ===
    {
      id: 'm89',
      topic: 'Genetics & Ecology',
      q: 'A segment of a DNA template strand has the base sequence 3\'-TAC GGA CTT-5\'. Which of the following correctly gives the corresponding mRNA codons and tRNA anticodons?',
      opts: [
        'mRNA: AUG CCU GAA ; tRNA anticodons: UAC GGA CUU',
        'mRNA: ATG CCT GAA ; tRNA anticodons: UAC GGA CUU',
        'mRNA: UAC GGA CUU ; tRNA anticodons: AUG CCU GAA',
        'mRNA: AUG CCU GAA ; tRNA anticodons: TAC GGA CTT'
      ],
      ans: 0,
      exp: 'A 正確！轉錄時按模板鏈（template strand: TAC GGA CTT）互補配對（A–U, T–A, C–G, G–C），得出 mRNA codons = AUG CCU GAA；翻譯時 tRNA anticodons 再同 mRNA codons 互補配對（RNA 含 U 不含 T），得出 UAC GGA CUU。B/D 含 T 於 RNA 中（必錯），C 將 mRNA 同 tRNA 調轉。'
    },
    {
      id: 'm90',
      topic: 'Genetics & Ecology',
      q: 'Which of the following statements about Down syndrome and non-disjunction is CORRECT?',
      opts: [
        'Body cells of an individual with Down syndrome are triploid (3n) with 69 chromosomes.',
        'Non-disjunction of one homologous pair during Meiosis II produces 4 abnormal gametes.',
        'Non-disjunction of one homologous pair during Meiosis I produces 4 abnormal gametes (two n+1 and two n-1).',
        'A gene mutation occurring in a skin cell of a parent can be passed on to the offspring via gametes.'
      ],
      ans: 2,
      exp: 'C 正確！減數分裂 I（Meiosis I）中同源染色體未能分離，會令全部 4 個配子都異常（兩個 n+1、兩個 n-1）。A 錯：唐氏綜合症係多咗一條 21 號染色體（2n+1 = 47 條），唔係 3n；B 錯：Meiosis II 不分離會產生 2 個正常（n）同 2 個異常配子；D 錯：體細胞（somatic cell）突變唔會遺傳俾子代。'
    },

    // === Ch 28 (m91–m92) ===
    {
      id: 'm91',
      topic: 'Genetics & Ecology',
      q: 'When performing gel electrophoresis for DNA fingerprinting, a student accidentally connects the positive electrode to the end with the wells and forgets to add loading dye. What will happen?',
      opts: [
        'DNA fragments will migrate further into the gel because they are positively charged.',
        'DNA samples may float out of the wells into the buffer, and any DNA in the wells will migrate backwards out of the gel towards the positive pole.',
        'Longer DNA fragments will travel faster towards the negative pole than shorter fragments.',
        'Restriction enzymes will become denatured by the reversed electric field.'
      ],
      ans: 1,
      exp: 'B 正確！Loading dye 含高密度物質令 DNA 沉入 wells，漏加會令樣本浮走；而 DNA 因為 phosphate groups 帶負電，會被吸引向正極（positive pole），若將正極駁喺 wells 嗰邊，DNA 就會向反方向移出凝膠外！正常應將 wells 放近 negative pole，等短片段更快移向 positive pole。'
    },
    {
      id: 'm92',
      topic: 'Genetics & Ecology',
      q: 'In a parentage test, a child\'s DNA fingerprint shows 6 bands. Three bands match the biological mother. Man X shares 4 bands with the child (including 2 maternal bands and 2 non-maternal bands), whereas Man Y shares 3 bands with the child (matching all 3 non-maternal bands). Who is the biological father?',
      opts: [
        'Man X, because he shares a larger total number of bands with the child.',
        'Man Y, because all remaining non-maternal bands of the child are present in Man Y.',
        'Both Man X and Man Y could be the biological father.',
        'Neither man can be the biological father because a father must share at least 4 bands.'
      ],
      ans: 1,
      exp: 'B 正確！親子鑑定嘅鐵則唔係鬥「總共有幾多條相同帶」，而係剔除同生母相符嘅 3 條帶之後，餘下全部非母系帶（全部 3 條）都必須出現喺生父嘅 DNA 指紋中。Man X 缺咗 1 條非母系帶（必排除），Man Y 齊全涵蓋晒所有 3 條非母系帶，故 Man Y 先係生父。'
    },

    // === Ch 30 (m93–m94) ===
    {
      id: 'm93',
      topic: 'Genetics & Ecology',
      q: 'Which of the following statements about fossils and evidence for evolution is CORRECT?',
      opts: [
        'Fossils found in lower sedimentary rock layers are generally younger and more complex than those in upper layers.',
        'Radioisotope dating of a fossilised skeleton reveals the exact lifespan of that individual organism.',
        'The wing of a bird and the wing of a butterfly are homologous structures proving descent from a recent common ancestor.',
        'Reduced limb bones buried inside whales provide comparative anatomical evidence of descent from limbed ancestors.'
      ],
      ans: 3,
      exp: 'D 正確！鯨魚同蛇體內殘留嘅退化肢骨（reduced / vestigial limb bones）屬於比較解剖學證據，顯示佢哋由具四肢嘅共同祖先演化而來。A 錯：較深／下層沉積岩較古老、化石較簡單；B 錯：放射性同位素定年只測到物種存在嘅年代，測唔到壽命（lifespan）；C 錯：鳥翼同蝴蝶翼內部構造完全不同（analogous），非同源結構。'
    },
    {
      id: 'm94',
      topic: 'Genetics & Ecology',
      q: 'On an evolutionary tree, Species P and Q branch off from Node 2 (higher up), while Species R branches off earlier from Node 1 (closer to the root). Which explanation correctly accounts for why P is more closely related to Q than to R?',
      opts: [
        'Species P and Q share a common ancestor, whereas P and R do not share any common ancestor.',
        'Species P and Q share a more recent common ancestor than P and R do.',
        'Species P and Q live in the same habitat, so they evolved identical analogous structures.',
        'Species R has fewer genes than Species P and Q.'
      ],
      ans: 1,
      exp: 'B 正確！演化樹上所有物種喺樹根都有共同祖先，所以 A 係經典扣分伏！正確必須寫 P 同 Q 擁有「more recent common ancestor」（更近嘅共同祖先／分支點更近），因此佢哋嘅 DNA 鹼基序列更相似、親緣關係更近。'
    },

    // === Ch 31 (m95–m96) ===
    {
      id: 'm95',
      topic: 'Genetics & Ecology',
      q: 'During industrialisation in northern UK, dark peppered moths increased greatly in proportion while light peppered moths declined. Which statement best explains this change according to Neo-Darwinism?',
      opts: [
        'Black smoke caused light moths to mutate into dark moths so that they could survive better.',
        'Dark moths were better camouflaged on darkened tree trunks, giving them a selective advantage to survive, reproduce, and increase the allele frequency of the dark allele over generations.',
        'Dark moths acquired darker wings from soot coating their bodies and passed this acquired trait to their offspring.',
        'Nature directly selected the dark genotype without acting on the moths\' phenotypes.'
      ],
      ans: 1,
      exp: 'B 正確！變異（淺色與深色）原本已因隨機突變存在；工業黑煙令樹幹變黑（選擇壓力），深色蛾有更佳偽裝（camouflage / selective advantage），較難被雀鳥捕食，存活及繁殖機會更高，將有利等位基因傳俾後代，令深色等位基因頻率（allele frequency）同比例上升。A 犯咗目的論突變錯誤；C 係後天獲得性狀遺傳謬誤；D 錯：自然選擇係透過 phenotype 間接選擇 genotype。'
    },
    {
      id: 'm96',
      topic: 'Genetics & Ecology',
      q: 'Which of the following correctly describes a source of genetic variation during meiosis?',
      opts: [
        'Crossing over between sister chromatids of the same chromosome during Metaphase I.',
        'Independent assortment of non-homologous chromatids during Prophase I.',
        'Crossing over between non-sister chromatids of homologous chromosomes during Prophase I.',
        'Independent assortment of homologous chromosomes during Prophase II.'
      ],
      ans: 2,
      exp: 'C 正確！減數分裂兩個精準 HKEAA 寫法：① Prophase I 嘅 crossing over between non-sister chromatids of homologous chromosomes；② Metaphase I 嘅 independent assortment of homologous chromosomes。其餘選項嘅階段或結構名稱全部調亂。'
    },

    // === Ch 32 (m97–m98) ===
    {
      id: 'm97',
      topic: 'E1',
      q: 'A person sits in a warm room (30°C) for 15 minutes and then drinks a large glass of ice-cold water. Which combination of changes is expected shortly afterwards?',
      opts: [
        'Core temperature decreases; arterioles in skin undergo vasoconstriction; skin temperature increases.',
        'Core temperature decreases; arterioles in skin undergo vasodilation; skin temperature decreases.',
        'Core temperature increases; sweat glands secrete more sweat; skin temperature decreases.',
        'Core temperature decreases; capillaries in skin constrict directly; skin temperature decreases.'
      ],
      ans: 0,
      exp: 'A 正確！冰水經小腸吸收令血溫（核心體溫）下降 → 下丘腦溫覺感受器（thermoreceptors）偵測 → 產熱中樞（heat gain centre）發神經脈衝 → 皮膚微動脈收縮（vasoconstriction of arterioles）＋減少出汗 → 皮膚散熱減少，所以皮膚溫度反而上升！D 錯在微血管（capillaries）無肌肉唔會收縮。'
    },
    {
      id: 'm98',
      topic: 'E1',
      q: 'Why does high relative humidity (e.g. 95%) raise the "real-feel" temperature much more at 36°C than at 24°C?',
      opts: [
        'Sweat glands stop secreting sweat completely when relative humidity reaches 95%.',
        'At 36°C, the temperature difference between the body and air is much smaller, so the body relies heavily on evaporation of sweat, which is severely hindered by high humidity.',
        'At 36°C, hair erector muscles contract to trap a thicker layer of still air that blocks radiation.',
        'High humidity stimulates the thyroid gland to secrete more thyroxine, raising basal metabolic rate.'
      ],
      ans: 1,
      exp: 'B 正確！喺 36°C 時，體溫（37°C）與環境溫差極細，傳導、對流、輻射散熱效率大跌，身體幾乎全靠汗水蒸發（evaporation of sweat）散熱；高濕度大幅減慢蒸發，因此體感升溫效應遠大於 24°C。A 錯：高濕度下汗腺仍照常出汗，只係蒸發唔到；C 錯：靜止空氣層只減傳導同對流（非輻射），且熱天立毛肌會放鬆。'
    },

    // === Ch 33 (m99–m100) ===
    {
      id: 'm99',
      topic: 'E1',
      q: 'An athlete drinks 1 litre of plain water instead of an isotonic sports drink right after light exercise. Which sequence of changes occurs in the body?',
      opts: [
        'Blood water potential increases → hypothalamus releases less ADH → collecting duct wall becomes more permeable to water → larger volume of dilute urine.',
        'Blood water potential increases → pituitary gland releases less ADH → wall of collecting duct becomes less permeable to water → smaller proportion of water reabsorbed.',
        'Blood water potential decreases → pituitary gland releases more ADH → wall of collecting duct becomes less permeable to water → smaller volume of concentrated urine.',
        'Blood water potential increases → pituitary gland releases less ADH → wall of collecting duct becomes less permeable to water → larger proportion of water reabsorbed.'
      ],
      ans: 1,
      exp: 'B 正確！飲大量清水令血液水勢上升 → 下丘腦滲透壓感受器偵測 → 刺激腦下垂體釋放較少 ADH（pituitary gland releases less ADH）→ 集合管壁對水嘅通透度下降 → 較小比例水分經滲透被重吸收 → 產生較大體積較稀尿液。記住 MCQ 捷徑：ADH 同集合管通透度一定「同向變化」，A/C 反向即時淘汰！'
    },
    {
      id: 'm100',
      topic: 'E1',
      q: 'Which statement correctly explains a clinical observation related to kidney function or haemodialysis?',
      opts: [
        'Presence of plasma proteins in urine indicates failure of active transport in the proximal convoluted tubule.',
        'Drinking caffeine increases urine volume because it dilates the afferent arteriole, raising glomerular hydrostatic pressure and ultrafiltration rate.',
        'In a dialysis machine, urea is removed from blood by ultrafiltration and active transport into dialysis fluid.',
        'Drinking sea water reduces urine volume because high salt concentration lowers the water potential of glomerular filtrate.'
      ],
      ans: 1,
      exp: 'B 正確！咖啡因令入球小動脈（afferent arteriole）擴張，增加腎小球血流量與靜水壓，提高超濾率（濾液增加），若重吸收率不變，尿量就會增加。A 錯：尿液出現血漿蛋白係腎小球／鮑氏囊受損；C 錯：洗腎機只靠 diffusion；D 錯：飲海水令濾液留有過量鹽分，拉低濾液水勢，減少水重吸收比例，反而排出更大體積高鹽尿導致脫水！'
    },

    // === Ch 34 (m101–m102) ===
    {
      id: 'm101',
      topic: 'E1',
      q: 'During the cardiac cycle, what directly causes the semilunar valves to close and produce the second heart sound ("dub")?',
      opts: [
        'Contraction of the muscular walls of the aorta and pulmonary artery forcing blood backwards.',
        'Relaxation of the ventricles during diastole, causing ventricular pressure to drop below arterial pressure.',
        'Contraction of the atria raising atrial pressure above ventricular pressure.',
        'Nerve impulses from the vagus nerve closing the semilunar valves directly.'
      ],
      ans: 1,
      exp: 'B 正確！心室舒張期（diastole）開始時，心室放鬆、容積擴大，令心室血壓急跌至低於主動脈及肺動脈血壓（P_ventricles < P_arteries），血液傾向倒流從而被動壓閂半月瓣，發出第二心音（"dub"）。切忌答「動脈收縮」（A 錯）。'
    },
    {
      id: 'm102',
      topic: 'E1',
      q: 'Which statement about the regulation of blood gas content and cardiac output during strenuous exercise is CORRECT?',
      opts: [
        'Anaerobic respiration in skeletal muscles produces extra CO2, which lowers blood pH.',
        'The SA node sends nerve impulses to the AV node to increase ventricular contraction rate.',
        'Stretch receptors in the venae cavae detect increased venous return and stimulate the cardioacceleratory centre via the sympathetic nerve to increase cardiac output.',
        'Stretch receptors in the aorta detect high blood pressure and stimulate the sympathetic nerve to further increase heart rate.'
      ],
      ans: 2,
      exp: 'C 正確！運動時靜脈回流（venous return）增加，刺激腔靜脈（venae cavae）嘅牽張感受器 → 心加速中樞 → 經交感神經（sympathetic nerve）加快心跳及加強收縮力，提高心輸出量以加快送缺氧血去肺換氣。A 錯：骨骼肌無氧呼吸只產 lactic acid（無 CO2）；B 錯：SA node 發出係 electrical impulses（心肌具肌源性）；D 錯：主動脈高血壓係刺激心抑制中樞經 vagus nerve 減慢心跳。'
    }
  ],

  structuredQs: [
    // === Ch 23 (sq43) ===
    {
      id: 'sq43',
      topic: 'Coord & Immunity',
      marks: 4,
      q: 'During an outbreak of a droplet-borne viral disease, health authorities advise citizens to avoid crowded places and maintain good indoor ventilation. Explain the biological principle behind EACH of these two preventive measures. (4 marks)',
      zh: '喺飛沫傳播病毒爆發期間，當局呼籲市民避免前往擠迫場所同保持室內通風。解釋呢兩項預防措施各自嘅生物學原理。（4 分）',
      hint: '每項措施分兩步寫：行為改變咗咩物理條件（距離／空氣流動）→ 點樣減低病原體接觸黏膜或積聚濃度？',
      model: 'Avoiding crowded places increases the distance between people (1), which lowers the chance of droplets containing pathogens reaching a healthy person\'s mucous membranes (1). Maintaining good indoor ventilation promotes air flow so that droplets suspended in air are blown away (1), preventing the accumulation of pathogens to a high concentration (1).',
      keywords: [
        { label: 'Increases distance between people', alts: ['increases the distance', 'increase distance', 'greater distance', 'further apart'] },
        { label: 'Lowers chance of droplets reaching mucous membranes', alts: ['droplets', 'mucous membrane', 'reach a healthy person', 'lower chance of inhaling'] },
        { label: 'Promotes air flow / blows suspended droplets away', alts: ['air flow', 'blown away', 'suspended in air', 'dilute droplets'] },
        { label: 'Prevents accumulation of pathogens', alts: ['prevent accumulation', 'prevents the accumulation', 'accumulation of pathogens', 'high concentration'] }
      ]
    },

    // === Ch 24 (sq44) ===
    {
      id: 'sq44',
      topic: 'Coord & Immunity',
      marks: 4,
      q: 'In a glucose tolerance test, Subject X\'s blood glucose level remains abnormally high for 4 hours after drinking a glucose solution, while Subject X\'s blood insulin level rises to a peak twice as high as that of a healthy individual. Identify which type of diabetes Subject X has, and explain why Subject X\'s blood insulin level is higher than that of the healthy individual. (4 marks)',
      zh: '喺葡萄糖耐量測試中，受試者 X 飲用葡萄糖水後 4 小時血糖仍持續偏高，而其血液胰島素峰值更係健康人士嘅兩倍。指出受試者 X 患哪一型糖尿病，並解釋點解其血液胰島素高過健康人士。（4 分）',
      hint: '先辨認 Type 2 → 目標細胞對胰島素唔敏感 → 血糖持續偏高 → 不斷刺激胰臟分泌累積；對比健康人士嘅負反饋。',
      model: 'Subject X has Type 2 (non-insulin-dependent) diabetes mellitus (1). The target cells (liver and muscle cells) are insensitive / resistant to insulin (due to reduced or defective insulin receptors), so excess glucose is not effectively taken up and converted to glycogen, causing blood glucose level to remain high (1). The persistently high blood glucose continuously stimulates the pancreas to secrete more insulin (1), so insulin accumulates in the blood to a higher level than in a healthy individual (whose blood glucose falls quickly, reducing insulin secretion via negative feedback) (1).',
      keywords: [
        { label: 'Type 2 / non-insulin-dependent diabetes', alts: ['type 2', 'non-insulin-dependent', 'non insulin dependent'] },
        { label: 'Target cells insensitive / resistant to insulin', alts: ['insensitive to insulin', 'insulin resistance', 'resistant to insulin', 'insulin receptors'] },
        { label: 'Persistently high blood glucose continuously stimulates pancreas', alts: ['continuously stimulates', 'blood glucose remains high', 'stimulates the pancreas', 'secrete more insulin'] },
        { label: 'Insulin accumulates (vs negative feedback in healthy person)', alts: ['accumulates', 'negative feedback', 'higher level', 'stops secreting'] }
      ]
    },

    // === Ch 25 (sq45) ===
    {
      id: 'sq45',
      topic: 'Coord & Immunity',
      marks: 5,
      q: 'Explain how vaccination protects a healthy individual against a specific infectious disease upon future exposure to the live pathogen. (5 marks)',
      zh: '解釋接種疫苗點樣保護健康人士喺日後接觸活病原體時免受該特定傳染病侵害。（5 分）',
      hint: '必含 5 個核心得分點：疫苗含抗原 → 激活淋巴細胞分裂及分化（初級免疫反應）→ 記憶細胞（免疫記憶）→ 再次接觸「相同抗原」→ 二次免疫反應（用比較級 -er 描述抗體量與速度）。',
      model: 'The vaccine contains antigens (from weakened or killed pathogens) which stimulate specific B lymphocytes and T lymphocytes to divide and differentiate (1). This induces a primary immune response that produces memory B cells and memory T cells, establishing immunological memory (1). Upon subsequent exposure to the same antigen (live pathogen) (1), the memory cells recognise it rapidly and trigger a secondary immune response, producing a larger amount of antibodies (and killer T cells) in a shorter period of time (with a shorter latent period and lasting longer) (1). The pathogens are destroyed before they can reproduce sufficiently to cause symptoms (1).',
      keywords: [
        { label: 'Vaccine contains antigens → B/T cells divide and differentiate', alts: ['contains antigens', 'divide and differentiate', 'b lymphocytes', 't lymphocytes'] },
        { label: 'Primary immune response → memory cells / immunological memory', alts: ['memory cells', 'memory b', 'immunological memory', 'primary immune response'] },
        { label: 'Subsequent exposure to the SAME antigen', alts: ['same antigen', 'same pathogen', 'subsequent exposure'] },
        { label: 'Secondary immune response: larger amount in shorter time', alts: ['secondary immune response', 'larger amount of antibodies', 'shorter period of time', 'faster rate'] },
        { label: 'Destroy pathogens before causing symptoms', alts: ['before they can reproduce', 'cause symptoms', 'destroy pathogens', 'prevent symptoms'] }
      ]
    },

    // === Ch 26 (sq46) ===
    {
      id: 'sq46',
      topic: 'Genetics & Ecology',
      marks: 5,
      q: 'Describe the process of DNA replication prior to cell division. (5 marks)',
      zh: '描述細胞分裂前 DNA 複製（DNA replication）嘅完整過程。（5 分）',
      hint: '順序寫齊：斷氫鍵解旋 → 各自做模板 → 游離核苷酸互補配對（寫明 A-T, C-G）→ DNA 聚合酶連接骨幹 → 產生兩條相同 DNA（各含一條舊鏈一條新鏈）。',
      model: 'Enzymes break the hydrogen bonds between complementary base pairs, causing the two DNA strands to unwind and separate (1). Each separated original strand acts as a template (1). Free nucleotides in the nucleus bind to the exposed bases on each template strand by complementary base pairing, with adenine (A) pairing with thymine (T) and cytosine (C) pairing with guanine (G) (1). DNA polymerase catalyses the joining of adjacent nucleotides along the sugar-phosphate backbone (1). Two identical DNA molecules are formed, each consisting of one original strand and one newly synthesised strand (1).',
      keywords: [
        { label: 'Break hydrogen bonds → unwind and separate', alts: ['hydrogen bonds', 'unwind', 'unzip', 'separate'] },
        { label: 'Each original strand acts as a template', alts: ['template', 'acts as a template', 'template strand'] },
        { label: 'Free nucleotides bind by complementary base pairing (A-T, C-G)', alts: ['free nucleotides', 'complementary base pairing', 'pairs with t', 'a with t'] },
        { label: 'DNA polymerase joins nucleotides along sugar-phosphate backbone', alts: ['dna polymerase', 'sugar-phosphate backbone', 'joining of adjacent nucleotides'] },
        { label: 'Two identical DNA molecules (one original + one new strand)', alts: ['two identical dna', 'one original strand', 'newly synthesised', 'newly synthesized'] }
      ]
    },

    // === Ch 27 (sq47) ===
    {
      id: 'sq47',
      topic: 'Genetics & Ecology',
      marks: 4,
      q: 'Explain how Down syndrome arises via non-disjunction during meiosis and results in every body cell of the child carrying the chromosome mutation. (4 marks)',
      zh: '解釋唐氏綜合症點樣透過減數分裂期間嘅不分離（non-disjunction）產生，並導致孩子全身每個體細胞都帶有該染色體突變。（4 分）',
      hint: '寫明不分離發生喺邊條染色體（21 號）→ 產生多一條染色體嘅配子（n+1）→ 與正常配子受精形成 47 條（2n+1）受精卵 → 經有絲分裂傳到全部體細胞。',
      model: 'During meiosis (failure of homologous chromosomes to separate in meiosis I, or sister chromatids in meiosis II), non-disjunction occurs at chromosome 21 (1). This produces an abnormal gamete containing two copies of chromosome 21 (n + 1 = 24 chromosomes) (1). When this abnormal gamete fuses with a normal gamete (n = 23) during fertilisation, the resulting zygote has three copies of chromosome 21 (total 47 chromosomes, 2n + 1) (1). The zygote divides repeatedly by mitosis, passing the extra chromosome 21 to all body cells of the child (1).',
      keywords: [
        { label: 'Non-disjunction at chromosome 21 during meiosis', alts: ['non-disjunction', 'nondisjunction', 'chromosome 21', 'fail to separate'] },
        { label: 'Abnormal gamete with 2 copies of chr 21 (n+1)', alts: ['abnormal gamete', 'two copies of chromosome 21', 'n+1', 'n + 1', '24 chromosomes'] },
        { label: 'Fertilisation with normal gamete → zygote with 3 copies (47 / 2n+1)', alts: ['fertilisation', 'fertilization', 'three copies', '47 chromosomes', '2n+1', '2n + 1'] },
        { label: 'Zygote divides by mitosis → passed to all body cells', alts: ['mitosis', 'all body cells', 'every cell'] }
      ]
    },

    // === Ch 28 (sq48) ===
    {
      id: 'sq48',
      topic: 'Genetics & Ecology',
      marks: 5,
      q: 'Describe how recombinant DNA technology is used to mass-produce human insulin using bacteria, and explain why the human gene can be expressed by bacteria. (5 marks)',
      zh: '描述點樣利用重組 DNA 技術以細菌大規模生產人類胰島素，並解釋點解細菌能夠表達人類基因。（5 分）',
      hint: '分離目標基因同質粒 → 用「同一種」限制酶切出互補黏端 → DNA 連接酶接合 → 導入細菌宿主 → 遺傳密碼通用性（universal genetic code）令細菌合成人類胰島素。',
      model: 'Isolate the gene of interest (human insulin gene) from human cells and isolate a plasmid from bacteria (1). Cut both the human DNA and the plasmid using the same restriction enzyme to produce complementary sticky ends (1). Insert the insulin gene into the cut-open plasmid and join them using DNA ligase to form a recombinant plasmid (1). Reintroduce the recombinant plasmid into bacterial host cells and culture them (1). Because the genetic code is universal across living organisms, the bacteria can transcribe and translate the human gene to mass-produce human insulin (1).',
      keywords: [
        { label: 'Isolate insulin gene (gene of interest) and bacterial plasmid', alts: ['gene of interest', 'insulin gene', 'plasmid'] },
        { label: 'Cut both with the SAME restriction enzyme → complementary sticky ends', alts: ['same restriction enzyme', 'complementary sticky ends', 'sticky ends'] },
        { label: 'Join using DNA ligase → recombinant plasmid', alts: ['dna ligase', 'ligase', 'recombinant plasmid', 'recombinant dna'] },
        { label: 'Reintroduce into bacterial host cells', alts: ['reintroduce', 'host cell', 'host cells', 'bacterial cell'] },
        { label: 'Universal genetic code allows expression of human insulin', alts: ['genetic code is universal', 'universal genetic code', 'universal'] }
      ]
    },

    // === Ch 30 (sq49) ===
    {
      id: 'sq49',
      topic: 'Genetics & Ecology',
      marks: 4,
      q: 'Two primate species have an identical amino acid sequence in a segment of cytochrome c, yet scientists still compare their DNA base sequences to deduce their phylogenetic relationship. Explain why cytochrome c is suitable for comparing eukaryotes, and why comparing DNA base sequences is more accurate than comparing amino acid sequences. (4 marks)',
      zh: '兩個靈長類物種喺細胞色素 c 某片段有完全相同嘅胺基酸序列，但科學家仍堅持比較佢哋嘅 DNA 鹼基序列以推斷親緣關係。解釋點解細胞色素 c 適合比較真核生物，以及點解比較 DNA 鹼基序列更準確。（4 分）',
      hint: '先答 cytochrome c 為所有真核生物共有 → 再用「簡併遺傳密碼（degenerate genetic code）」解釋點解相同胺基酸序列底下仍可有不同 DNA 鹼基序列。',
      model: 'Cytochrome c is a protein common to all eukaryotes (present in all compared species), enabling valid comparison (1). The genetic code is degenerate, meaning more than one triplet code / codon can code for the same amino acid (1). Therefore, two species may have an identical amino acid sequence in a protein while still having different DNA base sequences (1). Comparing DNA base sequences directly detects these hidden genetic differences, providing a more accurate deduction of their evolutionary / phylogenetic relationship (1).',
      keywords: [
        { label: 'Cytochrome c is common to all eukaryotes', alts: ['common to all eukaryotes', 'present in all', 'common protein', 'all eukaryotes'] },
        { label: 'Genetic code is degenerate (multiple triplets → same amino acid)', alts: ['degenerate', 'more than one triplet', 'more than one codon', 'same amino acid'] },
        { label: 'Same amino acid sequence can still have different DNA base sequences', alts: ['different dna base', 'different base sequence', 'same amino acid sequence'] },
        { label: 'Detects hidden genetic differences → more accurate evolutionary relationship', alts: ['hidden', 'more accurate', 'evolutionary relationship', 'phylogenetic relationship'] }
      ]
    },

    // === Ch 31 (sq50) ===
    {
      id: 'sq50',
      topic: 'Genetics & Ecology',
      marks: 5,
      q: 'A farmer repeatedly sprays an insecticide on a crop field to kill a pest beetle. Initially 98% of the beetles die, but after two years the insecticide becomes ineffective. Using the mechanism of natural selection, explain how the beetle population became predominantly insecticide-resistant. (5 marks)',
      zh: '農夫反覆向農田噴灑殺蟲劑消滅害蟲甲蟲。起初 98% 甲蟲死亡，兩年後殺蟲劑卻失效。用自然選擇機制解釋甲蟲種群點樣演變成以抗藥性為主。（5 分）',
      hint: '套用 5 步自然選擇框架：點名兩種預先存在變異 → 殺蟲劑作選擇壓力 → 抗藥甲蟲具選擇優勢存活 → 競爭減少＋繁殖傳遞有利等位基因 → 多代後比例／等位基因頻率上升。',
      model: 'There were pre-existing genetic variations in the beetle population: most beetles were non-resistant, while a few were insecticide-resistant due to random mutation (1). Repeated spraying of the insecticide acted as a selection pressure (1). Insecticide-resistant beetles had a selective advantage and a higher chance to survive, whereas non-resistant beetles were killed (1). Surviving resistant beetles faced less competition for resources and had a higher chance to reproduce, passing the favourable alleles / genes for resistance to their offspring (1). Over many generations, the proportion (and allele frequency) of insecticide-resistant beetles increased until they dominated the population (1).',
      keywords: [
        { label: 'Pre-existing variation: resistant vs non-resistant (due to mutation)', alts: ['non-resistant', 'insecticide-resistant', 'random mutation', 'pre-existing'] },
        { label: 'Insecticide acts as a selection pressure', alts: ['selection pressure', 'selecting agent'] },
        { label: 'Selective advantage → higher chance to survive', alts: ['selective advantage', 'higher chance to survive', 'survival advantage', 'survive'] },
        { label: 'Less competition + reproduce, passing favourable alleles to offspring', alts: ['reproduce', 'favourable alleles', 'favorable alleles', 'pass on', 'less competition'] },
        { label: 'Over many generations, proportion / allele frequency increases', alts: ['over many generations', 'proportion', 'allele frequency', 'dominate'] }
      ]
    },

    // === Ch 32 (sq51) ===
    {
      id: 'sq51',
      topic: 'E1',
      marks: 5,
      q: 'During an investigation in a warm room, a subject drank a large cup of ice water. Shortly afterwards, the subject\'s core body temperature dropped while skin temperature increased. Explain why the subject\'s skin temperature increased after drinking ice water. (5 marks)',
      zh: '喺溫暖房間嘅實驗中，受試者飲咗一大杯冰水，隨即核心體溫下降，但皮膚溫度反而上升。解釋點解飲冰水後皮膚溫度會上升。（5 分）',
      hint: '冰水小腸吸收冷卻血液 → 核心體溫跌 → 下丘腦溫覺感受器 → 產熱中樞發神經脈衝 → 皮膚微動脈收縮（＋減少出汗）→ 減少散熱 → 皮膚溫度回升。',
      model: 'Ice water is absorbed into the blood in the small intestine, cooling the blood flowing to the brain so core body temperature decreases (1). This drop in blood temperature is detected by thermoreceptors in the hypothalamus (1). The heat gain centre in the hypothalamus is stimulated and sends nerve impulses to the skin (1). Arterioles supplying superficial capillaries undergo vasoconstriction (and sweat glands secrete less sweat) (1). Less heat is lost from the skin surface to the surroundings (by conduction, convection, radiation, and evaporation of sweat), causing skin temperature to rise (1).',
      keywords: [
        { label: 'Ice water absorbed into blood → cools blood / lowers core temp', alts: ['absorbed into the blood', 'cools the blood', 'core temperature decreases', 'blood temperature decreases', 'core body temperature drops'] },
        { label: 'Detected by thermoreceptors in hypothalamus', alts: ['thermoreceptors in the hypothalamus', 'thermoreceptors', 'hypothalamus'] },
        { label: 'Heat gain centre sends nerve impulses', alts: ['heat gain centre', 'heat gain center', 'nerve impulses'] },
        { label: 'Vasoconstriction of arterioles (and reduced sweating)', alts: ['vasoconstriction of arterioles', 'vasoconstriction', 'arterioles', 'less sweat'] },
        { label: 'Less heat lost from skin → skin temperature rises', alts: ['less heat is lost', 'reduces heat loss', 'reduced heat loss', 'skin temperature rises', 'skin temperature increases'] }
      ]
    },

    // === Ch 33 (sq52) ===
    {
      id: 'sq52',
      topic: 'E1',
      marks: 5,
      q: 'After running 5 km on a hot day without drinking water, a runner produces a small volume of dark yellow urine. Explain the hormonal mechanism responsible for this change in urine volume and concentration. (5 marks)',
      zh: '跑手喺炎熱天氣下無飲水跑完 5 公里，排出少量深黃色尿液。解釋引致尿量同尿液濃度變化嘅激素調節機制。（5 分）',
      hint: '流汗失水降血液水勢 → 下丘腦滲透壓感受器 → 腦下垂體釋放更多 ADH → 集合管壁對水通透度升 → 較大比例水分經滲透重吸收 → 少量濃尿。',
      model: 'Heavy sweating causes water loss, which decreases the water potential of blood (1). This is detected by osmoreceptors in the hypothalamus (1). The pituitary gland is stimulated to release more antidiuretic hormone (ADH) into the blood (1). ADH increases the permeability of the wall of the collecting duct to water (1). Consequently, a larger proportion of water is reabsorbed from the filtrate into the blood by osmosis, producing a smaller volume of more concentrated urine (1).',
      keywords: [
        { label: 'Water potential of blood decreases', alts: ['water potential of blood decreases', 'water potential of blood drops', 'lower blood water potential', 'decreases the water potential of blood'] },
        { label: 'Detected by osmoreceptors in hypothalamus', alts: ['osmoreceptors', 'hypothalamus'] },
        { label: 'Pituitary gland releases more ADH', alts: ['pituitary gland', 'releases more adh', 'release more adh', 'more adh'] },
        { label: 'Wall of collecting duct becomes more permeable to water', alts: ['collecting duct', 'more permeable to water', 'water permeability'] },
        { label: 'Larger proportion of water reabsorbed by osmosis → smaller volume of concentrated urine', alts: ['larger proportion of water', 'greater proportion of water', 'osmosis', 'smaller volume of more concentrated urine'] }
      ]
    },

    // === Ch 34 (sq53) ===
    {
      id: 'sq53',
      topic: 'E1',
      marks: 5,
      q: 'Explain why a sprinter\'s ventilation rate remains high for several minutes immediately after finishing a 400 m race, and state its physiological significance. (5 marks)',
      zh: '解釋點解短跑選手跑完 400 米後首幾分鐘通氣率仍然維持高水平，並講出其生理意義。（5 分）',
      hint: '劇烈運動行無氧呼吸產乳酸 → 乳酸擴散入血降低血液 pH → 化學感受器 → 延腦呼吸中樞發更多神經脈衝 → 呼吸肌更頻密更有力收縮 → 吸額外氧氣償還氧債（於肝臟分解乳酸）。',
      model: 'During the strenuous sprint, skeletal muscles also carry out anaerobic respiration (lactic acid fermentation), producing lactic acid (1). Lactic acid diffuses into the blood, lowering blood pH (1). Chemoreceptors in the aortic bodies, carotid bodies, and medulla oblongata detect the low blood pH and stimulate the respiratory centre in the medulla oblongata (1). The respiratory centre sends more nerve impulses to the intercostal muscles and diaphragm muscles to contract more frequently and more forcefully, keeping ventilation rate high (1). Significance: this inhales extra oxygen to repay the oxygen debt for the breakdown / metabolism of lactic acid in the liver (1).',
      keywords: [
        { label: 'Anaerobic respiration in skeletal muscles produces lactic acid', alts: ['anaerobic respiration', 'lactic acid fermentation', 'lactic acid'] },
        { label: 'Lactic acid diffuses into blood → lowers blood pH', alts: ['lowers blood ph', 'blood ph falls', 'low blood ph', 'blood becomes more acidic'] },
        { label: 'Chemoreceptors → respiratory centre in medulla oblongata', alts: ['chemoreceptors', 'respiratory centre', 'respiratory center', 'medulla oblongata'] },
        { label: 'Intercostal & diaphragm muscles contract more frequently and forcefully', alts: ['intercostal', 'diaphragm', 'more frequently', 'more forcefully'] },
        { label: 'Extra O2 to repay oxygen debt / break down lactic acid in liver', alts: ['oxygen debt', 'repay', 'liver', 'breakdown of lactic acid'] }
      ]
    }
  ],

  essays: [
    {
      id: 'es10',
      year: '5** Core Mastery Essay',
      title: 'Discuss how the human body defends against invading bacteria using non-specific and specific defence mechanisms, and compare how vaccination and serum injection confer protection against infectious diseases. (11–12 marks)',
      zh: '論述人體點樣透過非特異性同特異性防禦機制對抗入侵細菌，並比較疫苗接種同血清注射提供保護嘅異同。（11–12 分）',
      paragraphs: [
        'Paragraph 1 — Non-specific Defence Mechanisms (First & Second Lines): Intact physical barriers prevent pathogen entry, including closely packed epidermal cells and dead cornified cells of the skin, as well as mucus-secreting cells and ciliated epithelial cells lining the respiratory tract. Chemical barriers such as sebum, hydrochloric acid in gastric juice, and lysozyme in tears, saliva, and sweat kill or inhibit pathogens. If bacteria enter through a skin wound, blood clotting (platelets, clotting factors, calcium ions converting soluble fibrinogen into insoluble fibrin mesh) seals the wound as a scab. Concurrently, damaged cells release histamine to trigger the inflammatory response: vasodilation of arterioles increases blood flow (redness and heat), while increased permeability of capillary walls lets more plasma leak out to dilute toxins (swelling and pain) and enables phagocytes to squeeze through capillary walls to engulf and digest bacteria using hydrolytic enzymes from lysosomes.',
        'Paragraph 2 — Specific Defence Mechanisms (Immune Response): When bacteria breach non-specific defences, their foreign surface antigens trigger a specific immune response. Helper T cells recognise foreign antigens and release lymphokines to coordinate B cells, phagocytes, and other T cells. Activated B lymphocytes divide and differentiate into plasma cells, which secrete specific Y-shaped antibodies, and memory B cells. Antibodies destroy extracellular bacteria through four mechanisms: lysis of bacterial cell walls, agglutination (cross-linking pathogens via two antigen-binding sites), enhancing phagocytosis, and neutralising bacterial toxins. Meanwhile, activated T lymphocytes divide and differentiate into killer T cells (which directly destroy infected host cells) and memory T cells.',
        'Paragraph 3 — Active (Vaccination) vs Passive (Serum Injection) Protection: Vaccination provides artificial active immunity by introducing harmless antigens (weakened/killed pathogens, extracted antigens, or inactivated toxins) to trigger a primary immune response and form memory B and T cells (immunological memory). Although protection takes time to develop (latent period), subsequent exposure to the same antigen triggers a secondary immune response with a shorter latent period, faster rate of increase, higher peak amount of antibodies, and longer duration, giving long-lasting immunity. By contrast, serum injection provides artificial passive immunity by supplying ready-made specific antibodies directly: it confers immediate protection (instant spike on an antibody-time curve), which is vital for acute exposure, but no memory cells are formed, so protection is short-lived as antibodies gradually break down.'
      ],
      connectors: [
        'If bacteria enter through a skin wound',
        'Concurrently',
        'When bacteria breach non-specific defences',
        'Meanwhile',
        'By contrast',
        'Consequently'
      ],
      cmark: [
        'Distinguished skin epidermis from respiratory epithelium, and classified mucus strictly as a physical barrier',
        'Wrote vasodilation of arterioles (NOT capillaries) + increased permeability of capillary walls',
        'Included "divide and differentiate" for both B and T cells, and specified helper T lymphokines + 4 antibody actions',
        'Contrasted vaccination vs serum injection across antigen/antibody introduced, speed of onset, memory cells, and duration',
        'Used comparative "-er" terms (shorter, faster, higher, longer) for the secondary immune response upon exposure to the same antigen'
      ]
    },
    {
      id: 'es11',
      year: '5** Core Mastery Essay',
      title: 'Explain how the base sequence of DNA determines an organism\'s phenotype, how mutations and meiosis generate genetic variation for natural selection, and how recombinant DNA technology exploits the universal genetic code in medicine. (11–12 marks)',
      zh: '解釋 DNA 鹼基序列點樣決定生物表現型、突變與減數分裂點樣為自然選擇提供遺傳變異，以及重組 DNA 技術點樣利用遺傳密碼通用性應用於醫學。（11–12 分）',
      paragraphs: [
        'Paragraph 1 — From DNA Base Sequence to Phenotype (Transcription & Translation): A gene is a specific segment of DNA whose base sequence carries a triplet, degenerate, non-overlapping, and universal genetic code. During transcription in the nucleus, hydrogen bonds break so the gene unwinds and unzips; RNA polymerase catalyses the joining of free ribonucleotides complementary to the template strand (A–U, T–A, C–G, G–C) to form single-stranded mRNA. Because of its smaller molecular size, mRNA exits through nuclear pores to ribosomes in the cytoplasm for translation. Each mRNA codon pairs with a complementary anticodon on a tRNA carrying a specific amino acid, assembling amino acids in a precise sequence into a polypeptide that folds into a structural or functional protein (such as an enzyme) controlling metabolism and thus phenotype.',
        'Paragraph 2 — Sources of Genetic Variation & Natural Selection (Neo-Darwinism): Under Neo-Darwinism, genetic variations arise through random mutation (sudden, permanent changes in DNA/chromosomes creating new alleles), independent assortment of homologous chromosomes during Metaphase I, crossing over between non-sister chromatids of homologous chromosomes during Prophase I, and random fertilisation of gametes. When an environmental change imposes a selection pressure (such as antibiotic use or darkened tree trunks), individuals with pre-existing favourable phenotypes have a selective advantage and a higher chance to survive, face less competition, and reproduce, passing favourable alleles to their offspring. Over many generations, the proportion of well-adapted individuals and the allele frequency of favourable alleles increase in the gene pool, driving evolution.',
        'Paragraph 3 — Recombinant DNA Technology in Medicine (Human Insulin): Because the genetic code is universal (the same triplet codes for the same amino acid in humans and bacteria), human genes can be expressed in bacterial host cells. To mass-produce human insulin for Type 1 diabetes patients, the human insulin gene (gene of interest) and a bacterial plasmid (small, circular, independently replicating vector) are cut with the same restriction enzyme to generate complementary sticky ends. DNA ligase joins the gene into the plasmid to form a recombinant plasmid, which is reintroduced into bacterial host cells. Cultured transgenic bacteria act as biological factories producing human insulin identical in amino acid sequence to natural human insulin—eliminating immune rejection associated with animal insulin while lowering cost through rapid bacterial reproduction.'
      ],
      connectors: [
        'During transcription in the nucleus',
        'Because of its smaller molecular size',
        'When an environmental change imposes a selection pressure',
        'Over many generations',
        'Because the genetic code is universal',
        'while lowering cost'
      ],
      cmark: [
        'Distinguished DNA triplet code, mRNA codon, and tRNA anticodon accurately (and stated ribosomes assemble, not produce, amino acids)',
        'Named both exact meiotic mechanisms: independent assortment of homologous chromosomes (Metaphase I) + crossing over between non-sister chromatids of homologous chromosomes (Prophase I)',
        'Avoided purposeful/acquired-trait phrasing — stated pre-existing random variations, selection pressure, selective advantage, and rising allele frequency over generations',
        'Specified SAME restriction enzyme producing complementary sticky ends + DNA ligase + universal genetic code',
        'Linked recombinant human insulin to identical amino acid sequence (no immune rejection) and rapid bacterial reproduction'
      ]
    },
    {
      id: 'es12',
      year: '5** Elective E1 Mastery Essay',
      title: 'Explain how the human body coordinates thermoregulation, osmoregulation, ventilation rate, and cardiac output to maintain homeostasis during and immediately after strenuous running on a warm day. (11–12 marks)',
      zh: '解釋人體喺溫暖日子進行劇烈跑步期間同剛結束後，點樣協調體溫調節、滲透調節、通氣率同心輸出量以維持體內平衡。（11–12 分）',
      paragraphs: [
        'Paragraph 1 — Regulation of Ventilation Rate & Cardiac Output (Medulla Oblongata): During strenuous running, vigorous skeletal muscle contraction elevates aerobic respiration, releasing more CO2 into blood plasma and lowering blood pH. Chemoreceptors in the aortic bodies, carotid bodies, and medulla oblongata detect this fall in pH and stimulate the respiratory centre in the medulla oblongata, which sends more nerve impulses to intercostal muscles and diaphragm muscles so they contract more frequently and forcefully, raising ventilation rate to remove CO2 faster and supply more O2. Simultaneously, low blood pH and elevated venous return (detected by stretch receptors in the venae cavae, enhanced by skeletal muscles squeezing veins and deeper negative thoracic pressure) stimulate the cardioacceleratory centre in the medulla oblongata. More nerve impulses travel via the sympathetic nerve to the myogenic SA node (and adrenal glands to secrete adrenaline), increasing both heart rate and force of contraction (stroke volume) to boost cardiac output. Immediately after the sprint, lactic acid from anaerobic respiration keeps blood pH low, sustaining high ventilation to inhale extra O2 and repay the oxygen debt in the liver.',
        'Paragraph 2 — Thermoregulation (Hypothalamus): Elevated respiration also generates large amounts of heat, raising core blood temperature. Thermoreceptors in the hypothalamus detect this rise and stimulate the heat loss centre, which sends nerve impulses to the skin. Arterioles supplying superficial capillaries undergo vasodilation (while shunt vessels constrict), directing more warm blood to the skin surface to increase heat loss by conduction, convection, and radiation. Concurrently, sweat glands secrete more sweat so evaporation of sweat absorbs heat from the skin surface, while hair erector muscles relax so hairs lie flat and trap a thinner layer of still air. (If relative humidity is very high, evaporation of sweat is hindered, risking heat stroke where enzymes denature and sweating fails.)',
        'Paragraph 3 — Osmoregulation & Integrated Water Conservation (ADH Negative Feedback): Prolonged heavy sweating and water vapour lost in exhaled air decrease the water potential of blood. Osmoreceptors in the hypothalamus detect this fall and stimulate the pituitary gland to release more antidiuretic hormone (ADH) into the blood (while activating the thirst centre). ADH increases the permeability of the wall of the collecting duct to water, so a larger proportion of water is reabsorbed from the glomerular filtrate into the blood by osmosis. Consequently, a smaller volume of more concentrated urine is excreted, conserving water and returning blood water potential towards normal via negative feedback.'
      ],
      connectors: [
        'Simultaneously',
        'Immediately after the sprint',
        'Elevated respiration also generates',
        'Concurrently',
        'Prolonged heavy sweating',
        'Consequently'
      ],
      cmark: [
        'Clearly separated control centres: medulla oblongata for ventilation/heartbeat vs hypothalamus for thermoregulation/osmoregulation',
        'Specified aerobic respiration for CO2 production during exercise and anaerobic respiration for lactic acid (NO CO2) + oxygen debt after exercise',
        'Used exact E1 terms: vasodilation of arterioles, evaporation of sweat, sympathetic nerve to SA node, adrenal glands / adrenaline',
        'Used full ADH precision: pituitary gland releases more ADH → wall of collecting duct more permeable to water → larger proportion of water reabsorbed by osmosis',
        'Integrated all four physiological systems coherently with explicit negative feedback homeostasis links'
      ]
    }
  ],

  traps: [
    // === Ch 23 (t54–t55) ===
    {
      id: 't54',
      cat: 'Disease & Core',
      bad: '"Mosquitoes are the pathogen that causes dengue fever and malaria; Hepatitis A is transmitted by body fluids."',
      good: '"A mosquito is the **vector** that carries and transmits the **pathogen** (virus/protist). **Hepatitis A** is transmitted via **contaminated food and water**, whereas **Hepatitis B** is transmitted via **body fluids**."',
      why: 'Vector（媒介）≠ Pathogen（病原體）；甲型肝炎經飲食（A = Alimentary），乙型肝炎經體液（B = Blood / Body fluids）。'
    },
    {
      id: 't55',
      cat: 'Disease & Core',
      bad: '"Storing meat at 4°C kills bacteria, and spraying pesticide onto skin repels mosquitoes."',
      good: '"Low temperature (≤4°C) only **suppresses / slows down bacterial growth and reproduction** (**cook thoroughly** at high temperature to **kill** them); **insect repellent** (e.g. DEET) **repels** mosquitoes on skin, whereas **pesticides kill** insects."',
      why: '家庭雪櫃溫度絕對殺唔死細菌！另外 pesticide（殺蟲劑）同 insect repellent（驅蚊劑）原理同用途完全不同。'
    },

    // === Ch 24 (t56–t57) ===
    {
      id: 't56',
      cat: 'Disease & Core',
      bad: '"Plague deposits on the coronary artery and narrows the artery by vasoconstriction."',
      good: '"**Plaque** deposits on the **inner wall** of the coronary artery and **narrows the lumen of the artery** (physical blockage, NOT vasoconstriction)."',
      why: '第一錯串字（plaque 斑塊 ≠ plague 黑死病）；第二漏寫「lumen」；第三斑塊阻塞唔係平滑肌收縮（vasoconstriction）。'
    },
    {
      id: 't57',
      cat: 'Disease & Core',
      bad: '"Tar in cigarette smoke reduces oxygen-carrying capacity; Type 1 diabetes is cured by taking insulin pills orally."',
      good: '"**Carbon monoxide** binds **irreversibly** to **haemoglobin** to reduce **oxygen-carrying capacity** (**tar** contains **carcinogens** causing lung cancer). Diabetes is **controlled** (no permanent cure), and **insulin** must be **injected** because it is **protein in nature** and would be digested by proteases."',
      why: '切忌撈亂香煙化學物（Tar→癌、Nicotine/CO→心臟病），同埋 HKDSE 必寫胰島素係蛋白質唔可以口服、糖尿病只可 control 唔可 cure。'
    },

    // === Ch 25 (t58–t59) ===
    {
      id: 't58',
      cat: 'Immunity',
      bad: '"Mucus is a chemical barrier in the trachea epidermis, and histamine causes capillaries to dilate during inflammation."',
      good: '"**Mucus** is a **physical barrier** secreted on the tracheal **epithelium** (epidermis is skin only); **histamine** causes **vasodilation of arterioles** and **increased permeability of capillary walls**."',
      why: '三大高頻伏：黏液只黏唔殺（physical）、氣管內壁叫 epithelium（唔係 epidermis）、微血管無肌肉唔會 dilate！'
    },
    {
      id: 't59',
      cat: 'Immunity',
      bad: '"Vaccination leaves antibodies permanently in blood for memory, so the secondary response produces a high antibody level in a short time."',
      good: '"Vaccination creates **memory B and T cells** (**immunological memory**); upon exposure to the **same antigen**, the **secondary immune response** produces a **larger amount of antibodies** in a **shorter period of time** (with a **faster rate** and **longer duration**)."',
      why: '抗體會分解，真正提供免疫記憶嘅係 memory cells！比較二次同初級反應一定要用比較級（-er）＋指明 same antigen。'
    },

    // === Ch 26 (t60–t61) ===
    {
      id: 't60',
      cat: 'Genetics',
      bad: '"Let T = tall. Because five-fingered hands are much more common than six-fingered hands, five-fingered hands must be dominant."',
      good: '"Let **T be the allele for tallness** (letters represent **alleles**, not characters). **Dominant ≠ more common**: always deduce dominance strictly from genetic cross data (five-fingered hands are actually **recessive**)."',
      why: '遺傳圖解漏寫「allele for」會扣分；而性狀喺人口中幾常見同顯隱性並無必然關係。'
    },
    {
      id: 't61',
      cat: 'Genetics',
      bad: '"Red blood cells have no nucleus, and a double recessive individual is simply called homozygous."',
      good: '"**Mature red blood cells** (and **mature xylem vessels**) lack a nucleus. Always specify **homozygous recessive** (or **homozygous dominant**) — avoid vague \'homozygous\' or slang \'double recessive\'."',
      why: '未成熟紅血球同幼嫩木質部仍有細胞核，必加「mature」；單寫「homozygous」無法分辨顯定隱，必須講明。'
    },

    // === Ch 27 (t62–t63) ===
    {
      id: 't62',
      cat: 'Genetics',
      bad: '"DNA codons are similar to mRNA triplets, and ribosomes produce amino acids during translation."',
      good: '"Use **triplet code** (DNA), **codon** (mRNA), and **anticodon** (tRNA). **mRNA** is **identical** to the **coding strand except uracil (U) replaces thymine (T)**; **ribosomes assemble amino acids** into a **polypeptide**."',
      why: '三個分子嘅三聯體名稱絕不可混用；mRNA 同 coding strand 係「identical except U replaces T」（唔係 similar）；核糖體係「組裝」唔係「製造」胺基酸。'
    },
    {
      id: 't63',
      cat: 'Genetics',
      bad: '"Down syndrome patients are 3n, and mutation helps an individual adapt to its environment."',
      good: '"Down syndrome is **2n + 1 (47 chromosomes; 3 copies of chromosome 21)**, NOT 3n. **Mutation** generates **genetic variation / new alleles**, increasing the chance that **some individuals in a species** adapt to a changing environment via **natural selection**."',
      why: '3n 係三倍體（69 條）大錯特錯！突變係隨機發生，唔會主動幫某個個體適應環境，只能為「物種」提供變異素材。'
    },

    // === Ch 28 (t64–t65) ===
    {
      id: 't64',
      cat: 'Genetics',
      bad: '"Cut donor DNA and plasmid with restriction enzymes, then use restriction enzyme to join them together."',
      good: '"Cut both donor DNA and plasmid with the **same restriction enzyme** to produce **complementary sticky ends**, then join the sugar-phosphate backbones using **DNA ligase**."',
      why: '漏寫「same」就唔會產生互補黏端（complementary sticky ends），基因就插唔入質粒！負責黏合嘅酶係 DNA ligase。'
    },
    {
      id: 't65',
      cat: 'Genetics',
      bad: '"Load DNA extracted from red blood cells into wells near the positive pole; larger fragments travel further."',
      good: '"Extract DNA from **white blood cells** (nucleated); load into **wells near the negative pole** so **negatively charged DNA** migrates towards the **positive pole**; **smaller / shorter fragments** move faster and **travel further**."',
      why: '成熟紅血球無 DNA；DNA 帶負電必由負極行去正極；凝膠孔隙令短片段跑得更快更遠。'
    },

    // === Ch 30 (t66) ===
    {
      id: 't66',
      cat: 'Evolution',
      bad: '"Species R and S are more closely related than Q and S because R and S share a common ancestor and similar DNA."',
      good: '"Species R and S share a **more recent common ancestor** (and have a **more similar DNA base sequence**) than Q and S do."',
      why: '演化樹上全部物種都有共同祖先，必寫「more recent common ancestor」；亦必寫明「DNA base sequence」（或「amino acid sequence」對應題幹）。'
    },

    // === Ch 31 (t67) ===
    {
      id: 't67',
      cat: 'Evolution',
      bad: '"Bacteria mutated to become resistant in order to survive antibiotics, and reproduced by mitosis to increase their total number."',
      good: '"**Antibiotic-resistant** bacteria already existed due to **random mutation** before antibiotic use; they survived, reproduced by **binary fission**, and their **proportion** (and **allele frequency** in the **gene pool**) increased **over many generations**."',
      why: '三大自然選擇致命錯誤：目的論突變（變異必先隨機存在）、原核細菌無 mitosis（係 binary fission）、應寫「proportion / allele frequency」而非單純總數。'
    },

    // === Ch 32 (t68–t69) ===
    {
      id: 't68',
      cat: 'E1',
      bad: '"In cold weather, skin capillaries constrict, sweating stops heat loss, and erect hairs trap still air to cut radiation."',
      good: '"**Arterioles** supplying superficial capillaries undergo **vasoconstriction**; less **evaporation of sweat** reduces heat loss; erect hairs trap a **thicker layer of still air** reducing heat loss by **conduction and convection ONLY** (not radiation)."',
      why: '微血管唔會收縮；散熱靠「汗水蒸發」非單純出汗；靜止空氣層只阻隔傳導同對流，唔阻隔輻射！'
    },
    {
      id: 't69',
      cat: 'E1',
      bad: '"Thyrosine increases respiratory rate to produce heat; blood flow to skin increases during exercise in order to lose heat."',
      good: '"**Thyroxine** increases **metabolic / respiration rate** (not respiratory/breathing rate). When asked **why** blood flow rises (mechanism), trace **muscle respiration → higher core temp → hypothalamus thermoreceptors → heat loss centre → nerve impulses → vasodilation of arterioles**."',
      why: '串錯 thyroxine 或撈亂 respiration rate（細胞呼吸）同 respiratory rate（呼吸頻率）會即失分；答「why」必答生理機制，唔係只答意義（significance）。'
    },

    // === Ch 33 (t70) ===
    {
      id: 't70',
      cat: 'E1',
      bad: '"The pituitary gland produces more ADH, making the collecting duct more permeable so a larger amount of water is reabsorbed."',
      good: '"The **hypothalamus produces** ADH and the **pituitary gland releases** more ADH, making the **wall of the collecting duct more permeable to water**, so a **larger proportion of water is reabsorbed by osmosis**."',
      why: 'E1 滲透調節四重扣分地雷：pituitary 係 releases（非 produces）、必寫 wall of collecting duct + to water、必寫 proportion（非 amount/volume）！'
    },

    // === Ch 34 (t71) ===
    {
      id: 't71',
      cat: 'E1',
      bad: '"The SA node sends nerve impulses, parasympathetic nerve slows heartbeat, and anaerobic respiration in skeletal muscle makes CO2 to lower blood pH."',
      good: '"The **SA node** generates **electrical impulses** (**myogenic**); the **vagus nerve** (from the **cardiovascular centre in the medulla oblongata**) slows heart rate; **anaerobic respiration** in skeletal muscle produces **lactic acid only (NO CO2)**, which lowers blood pH."',
      why: 'SA node 係心肌（electrical impulses）；迷走神經必寫 vagus nerve；骨骼肌無氧呼吸絕唔產生 CO2（有氧呼吸先產 CO2）。'
    }
  ],

  feynman: [
    {
      id: 'fy17',
      title: 'Inflammation & Specific Immune Coordination',
      zh: '傷口發炎反應 → 輔助 T 細胞協調 B／T 淋巴細胞與抗體作用',
      prompt: 'Teach a friend step-by-step what happens when bacteria enter through a skin cut: how histamine causes inflammation, how helper T cells coordinate B cells (antibodies) and killer T cells, and how memory cells protect against future infection.',
      links: [
        { label: 'Histamine causes vasodilation of arterioles (redness/heat) & increased capillary permeability (swelling/pain)', alts: ['histamine', 'vasodilation of arterioles', 'permeability of capillary', 'tissue fluid'] },
        { label: 'Phagocytes squeeze through capillary walls to engulf and digest bacteria', alts: ['phagocyte', 'squeeze through', 'engulf and digest', 'phagocytosis'] },
        { label: 'Helper T cells recognise foreign antigens and release lymphokines', alts: ['helper t', 'lymphokines', 'foreign antigen'] },
        { label: 'B cells divide and differentiate into plasma cells secreting antibodies & memory B cells', alts: ['divide and differentiate', 'plasma cells', 'antibodies', 'memory b'] },
        { label: 'Antibodies act via lysis, agglutination, enhanced phagocytosis, or toxin neutralisation', alts: ['agglutination', 'lysis', 'neutralis', 'neutraliz', 'enhanced phagocytosis'] },
        { label: 'Killer T cells destroy infected host cells; memory cells give faster/larger secondary response to same antigen', alts: ['killer t', 'infected host cell', 'secondary immune response', 'same antigen', 'immunological memory'] }
      ],
      model: 'When bacteria enter a cut, damaged cells release histamine, causing vasodilation of arterioles (more blood flow → redness and heat) and increased permeability of capillary walls (more tissue fluid → dilutes toxins, swelling presses on pain receptors → pain). Phagocytes squeeze through capillary walls to engulf and digest bacteria. For specific defence, helper T cells recognise foreign bacterial antigens and release lymphokines to activate B cells, phagocytes, and other T cells. Activated B cells divide and differentiate into plasma cells (secreting specific antibodies that cause lysis, agglutination, enhanced phagocytosis, and toxin neutralisation) and memory B cells, while activated T cells form killer T cells (destroying infected host cells) and memory T cells. These memory cells establish immunological memory so future exposure to the same antigen triggers a faster, stronger, longer-lasting secondary immune response.'
    },
    {
      id: 'fy18',
      title: 'Gene Expression & Neo-Darwinian Natural Selection',
      zh: '轉錄與翻譯（基因 → 蛋白質）＋ 新達爾文主義自然選擇機制',
      prompt: 'Explain in plain, exam-precise English how a DNA base sequence builds a protein (transcription & translation), how random mutations and meiosis create genetic variation, and how natural selection shifts allele frequency over generations.',
      links: [
        { label: 'Transcription in nucleus: RNA polymerase builds mRNA complementary to DNA template strand (A–U)', alts: ['transcription', 'rna polymerase', 'template strand', 'complementary base pairing', 'uracil'] },
        { label: 'mRNA leaves via nuclear pores to ribosomes; tRNA anticodons pair with mRNA codons to assemble amino acids', alts: ['nuclear pore', 'translation', 'ribosome', 'anticodon', 'codon', 'amino acid sequence'] },
        { label: 'Variation from random mutation, independent assortment (Metaphase I), crossing over (Prophase I), random fertilisation', alts: ['mutation', 'independent assortment', 'crossing over', 'non-sister chromatids', 'random fertilisation', 'random fertilization'] },
        { label: 'Environmental selection pressure gives favourable phenotypes a selective advantage to survive', alts: ['selection pressure', 'selective advantage', 'favourable', 'favorable', 'survive'] },
        { label: 'Survivors face less competition and reproduce, passing favourable alleles to offspring', alts: ['less competition', 'reproduce', 'pass', 'favourable alleles', 'favorable alleles'] },
        { label: 'Over many generations, proportion and allele frequency increase in the gene pool', alts: ['over many generations', 'proportion', 'allele frequency', 'gene pool'] }
      ],
      model: 'During transcription in the nucleus, a gene unwinds and RNA polymerase joins free ribonucleotides complementary to the DNA template strand (with U pairing with A) to form single-stranded mRNA. mRNA exits through nuclear pores to ribosomes for translation, where tRNA molecules match complementary anticodons to mRNA codons and deliver specific amino acids to be assembled into a polypeptide determining phenotype. Random mutations, independent assortment of homologous chromosomes (Metaphase I), crossing over between non-sister chromatids of homologous chromosomes (Prophase I), and random fertilisation create pre-existing genetic variations. Under an environmental selection pressure, individuals with favourable phenotypes have a selective advantage, survive, face less competition, and reproduce, passing favourable alleles to offspring. Over many generations, their proportion and allele frequency in the gene pool increase until they dominate the population.'
    },
    {
      id: 'fy19',
      title: 'Thermoregulation & Osmoregulation Under Hot Exercise',
      zh: '炎熱運動下嘅雙重下丘腦負反饋：散熱機制 ＋ ADH 水分調節',
      prompt: 'Walk through how the hypothalamus coordinates BOTH heat loss (thermoregulation) and water conservation (ADH osmoregulation) in a runner exercising on a hot day.',
      links: [
        { label: 'Muscle respiration raises core blood temperature → detected by thermoreceptors in hypothalamus', alts: ['respiration', 'core', 'thermoreceptors', 'hypothalamus'] },
        { label: 'Heat loss centre sends nerve impulses → vasodilation of arterioles to superficial capillaries (conduction/convection/radiation)', alts: ['heat loss centre', 'heat loss center', 'nerve impulses', 'vasodilation of arterioles', 'superficial capillaries'] },
        { label: 'Sweat glands secrete more sweat → evaporation of sweat removes heat from skin', alts: ['sweat gland', 'evaporation of sweat', 'evaporation'] },
        { label: 'Heavy sweating lowers water potential of blood → detected by osmoreceptors in hypothalamus', alts: ['water potential of blood', 'osmoreceptors', 'blood water potential'] },
        { label: 'Pituitary gland releases more ADH → wall of collecting duct becomes more permeable to water', alts: ['pituitary gland', 'releases more adh', 'more adh', 'collecting duct', 'more permeable to water'] },
        { label: 'Larger proportion of water reabsorbed by osmosis → smaller volume of more concentrated urine (negative feedback)', alts: ['larger proportion of water', 'greater proportion of water', 'osmosis', 'concentrated urine', 'negative feedback'] }
      ],
      model: 'During hot-weather running, skeletal muscle contraction increases respiration and heat production, raising core blood temperature. Thermoreceptors in the hypothalamus detect this rise and stimulate the heat loss centre to send nerve impulses causing vasodilation of arterioles supplying superficial capillaries (increasing heat loss by conduction, convection, and radiation) and greater sweat secretion so evaporation of sweat absorbs heat from the skin. However, heavy sweating decreases the water potential of blood. Osmoreceptors in the hypothalamus detect this drop and stimulate the pituitary gland to release more ADH into the blood. ADH makes the wall of the collecting duct more permeable to water, so a larger proportion of water is reabsorbed into the blood by osmosis, producing a smaller volume of more concentrated urine and restoring blood water potential via negative feedback.'
    },
    {
      id: 'fy20',
      title: 'Cardiac Cycle Valves & Blood Gas Control in Exercise',
      zh: '心動週期心瓣壓差開關 ＋ 延腦對通氣率與心輸出量嘅協同控制',
      prompt: 'Explain how the SA/AV nodes and chamber pressure differences drive one cardiac cycle, and how the medulla oblongata elevates both ventilation rate and cardiac output during and right after a 400 m sprint.',
      links: [
        { label: 'Myogenic SA node generates electrical impulses → atria contract; AV node delay → ventricles contract bottom-up', alts: ['sa node', 'electrical impulses', 'myogenic', 'av node', 'pacemaker'] },
        { label: 'Pressure differences passively close cuspid valves (1st sound) during ventricular systole and semilunar valves (2nd sound) during diastole', alts: ['cuspid', 'bicuspid', 'semilunar', 'first heart sound', 'second heart sound', 'diastole'] },
        { label: 'Aerobic respiration releases CO2 (and anaerobic releases lactic acid) → blood pH falls', alts: ['aerobic respiration', 'lactic acid', 'blood ph falls', 'lowers blood ph', 'low blood ph'] },
        { label: 'Chemoreceptors (aortic/carotid bodies & medulla) → respiratory centre in medulla oblongata → intercostal & diaphragm muscles contract more frequently/forcefully', alts: ['chemoreceptors', 'aortic bodies', 'carotid bodies', 'respiratory centre', 'medulla oblongata', 'intercostal'] },
        { label: 'Venous return (venae cavae stretch receptors) & low pH → sympathetic nerve to SA node (+ adrenaline) → higher heart rate & stroke volume (cardiac output)', alts: ['venous return', 'venae cavae', 'sympathetic nerve', 'adrenaline', 'cardiac output', 'stroke volume'] },
        { label: 'Post-exercise lactic acid keeps ventilation high to inhale extra O2 and repay oxygen debt in liver', alts: ['oxygen debt', 'repay', 'liver'] }
      ],
      model: 'Cardiac muscle is myogenic: the SA node in the right atrium spontaneously generates electrical impulses causing simultaneous atrial contraction, followed by a brief delay at the AV node before impulses spread from the ventricular apex upwards for ventricular systole. When ventricular pressure exceeds atrial pressure, tricuspid and bicuspid valves snap shut (first heart sound) and semilunar valves open; when ventricles relax in diastole, ventricular pressure falls below arterial pressure, closing semilunar valves (second heart sound). During a 400 m sprint, higher aerobic respiration produces more CO2, lowering blood pH. Chemoreceptors in the aortic bodies, carotid bodies, and medulla oblongata stimulate the respiratory centre in the medulla oblongata to send more nerve impulses to intercostal and diaphragm muscles, making them contract more frequently and forcefully to increase ventilation rate. Meanwhile, low blood pH and higher venous return (detected by venae cavae stretch receptors) stimulate the cardioacceleratory centre to act via the sympathetic nerve on the SA node (and stimulate adrenal glands to secrete adrenaline), boosting heart rate, stroke volume, and cardiac output. After the race, lactic acid from anaerobic respiration keeps blood pH low so ventilation stays high to inhale extra O2 and repay the oxygen debt in the liver.'
    }
  ]
};
