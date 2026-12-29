window.BIO_ENRICH_A = {
  flashcards: [
    // Ch 04: Movement of substances (f151–f153)
    {
      id: 'f151',
      deck: 'Compulsory Core',
      q: 'Explain how the fluid mosaic model accounts for the differential permeability and stability of the cell membrane.',
      zh: '流動鑲嵌模型如何解釋細胞膜的選擇透性與穩定性？',
      a: 'Phospholipids form a **phospholipid bilayer** (**hydrophilic heads** face outwards towards water; **hydrophobic tails** point inwards) and **move laterally** (**fluidity**), while **membrane proteins** are **interspersed** (**mosaic**). **Non-polar / lipid-soluble** molecules and small gases (O₂, CO₂) cross the bilayer directly; **polar molecules** and **ions** are repelled by hydrophobic tails and cross via **channel proteins** (specific diameter & charge distribution) or **carrier proteins** (specific shape). **Cholesterol** stabilises the membrane and maintains fluidity.',
      hook: '親水頭向外＋疏水尾向內；膽固醇穩膜；極性／離子要走通道或載體蛋白',
      trap: 'Never cite chemistry terms like "cation/anion" or "transmembrane protein"; write "positively/negatively charged ions" and "interspersed membrane proteins".'
    },
    {
      id: 'f152',
      deck: 'Compulsory Core',
      q: 'In a plasmolysed plant cell soaked in concentrated sucrose solution, what fills the gap between the cell wall and the detached cell membrane, and why?',
      zh: '質壁分離植物細胞的細胞壁與細胞膜之間的空隙充滿甚麼物質？為何？',
      a: 'The gap is filled with the **external concentrated sucrose solution** (NOT air or a vacuum). Because the **cell wall is fully permeable** (freely permeable), sucrose solution passes freely through it, whereas the **cell membrane is differentially permeable** and shrinks inwards as water leaves the vacuole and cytoplasm **by osmosis** down the **water potential** gradient.',
      hook: '空隙係高滲蔗糖液！細胞壁全透，細胞膜選擇透先向內縮',
      trap: 'NEVER say the gap contains air or vacuum; NEVER use "osmosis" as a verb ("water osmosis out" = 0 marks).'
    },
    {
      id: 'f153',
      deck: 'Compulsory Core',
      q: 'Compare active transport with diffusion/osmosis, and outline how phagocytosis takes in large solid particles.',
      zh: '比較主動轉運與擴散／滲透，並概述吞噬作用步驟',
      a: '**Active transport** moves substances **against a concentration gradient** (or faster along it) using **specific carrier proteins** that **change shape** and **energy from respiration** (**living cells only**; e.g. mineral uptake in roots, glucose/amino acid absorption in ileum). **Diffusion/osmosis** are **passive** and occur in non-living membranes too (gas exchange of O₂/CO₂ is **diffusion only**). In **phagocytosis** (active, relies on membrane **fluidity**), **pseudopodia** surround and **engulf** the particle → fuse to form a **food vacuole** → **lysosome** fuses and releases **hydrolytic enzymes** to digest it.',
      hook: '主動轉運＝活細胞＋載體蛋白＋呼吸能量；氣體永遠只靠擴散；吞噬＝偽足→食泡→溶酶體',
      trap: 'Never claim oxygen or carbon dioxide crosses air sacs by active transport — gases move ONLY by diffusion.'
    },

    // Ch 05: Enzymes (f154–f156)
    {
      id: 'f154',
      deck: 'Compulsory Core',
      q: 'Why does cooling an enzyme from 100°C back to 40°C fail to restore activity, whereas warming it from 0°C to 40°C succeeds?',
      zh: '為何 100°C 降溫回 40°C 酶不能恢復活性，而 0°C 升溫回 40°C 卻可以？',
      a: 'At **0°C**, the enzyme is only **inactive** (**reversible**): low temperature merely reduces the **kinetic energy** of enzyme and substrate molecules, lowering **collision frequency** and **enzyme-substrate complex** formation, while the **active site** shape remains unchanged. At **100°C** (or extreme **pH**), the enzyme is **denatured** (**irreversible**): the **3D conformation** and **active site** shape change permanently, so the **complementary** substrate can no longer bind.',
      hook: '0°C＝暫時失活（可逆，動能低）；100°C／極端 pH＝變性（不可逆，活性部位變形）',
      trap: 'NEVER say enzymes are "killed" (they are non-living proteins) and spell "complementary" with -PLE-, not -PLI-.'
    },
    {
      id: 'f155',
      deck: 'Compulsory Core',
      q: 'Compare the experimental design of Practical 5.2 (amylase + starch vs temperature) and Practical 5.3 (invertase + sucrose vs pH).',
      zh: '比較實驗 5.2（溫度對澱粉酶）與 5.3（pH 對蔗糖酶）的測量方法與關鍵步驟',
      a: 'Practical 5.2 measures **substrate disappearance** (iodine test turns from **blue-black** to **brown/yellowish-brown** at end point; **relative rate = 1/t**). Equilibrate enzyme and starch tubes **separately** in each water bath for 5 min before mixing so both **reach the required temperature** first; refine **optimum temperature** using **smaller temperature intervals**. Practical 5.3 measures **product formation** (sucrose = non-reducing; glucose/fructose = **reducing sugars** → deeper **brick-red precipitate** in **Benedict\'s test**). Add **buffer solution BEFORE** enzyme and substrate meet.',
      hook: '5.2 測底物消失（1/t，先分開水浴 5 分鐘）；5.3 測產物生成（本立德磚紅沉澱，先落緩衝液）',
      trap: 'Never mix enzyme and substrate BEFORE temperature equilibration or BEFORE adding pH buffer.'
    },
    {
      id: 'f156',
      deck: 'Compulsory Core',
      q: 'State two mechanisms by which enzyme inhibitors act, and explain how biological washing powders remove protein stains.',
      zh: '抑制劑如何降低酶活性？生物洗衣粉如何去除蛋白污漬？',
      a: '**Inhibitors** (e.g. heavy metal ions Cu²⁺, Pb²⁺, cyanide) either (1) bind directly to and **occupy the active site** (similar shape to substrate) or (2) bind elsewhere on the enzyme and **change the shape of the active site** → lower **enzyme-substrate complex** formation (**gentler initial slope** on product-vs-time graph). **Biological washing powders** contain **protease** which **catalyses** the breakdown of **insoluble** protein stains into **soluble amino acids / short peptides** that dissolve in water and are washed away at lower temperatures.',
      hook: '抑制劑＝霸佔活性部位 或 令活性部位變形；蛋白酶將不溶蛋白→可溶胺基酸沖走',
      trap: 'Never write "enzyme reacts with substrate" — write "enzyme catalyses the breakdown of..." and place enzyme above the arrow.'
    },

    // Ch 07: Nutrition in humans (f157–f159)
    {
      id: 'f157',
      deck: 'Digestion & Circulation',
      q: 'Why does bile aid lipid digestion even though it contains NO digestive enzymes, and what happens if bile is boiled?',
      zh: '膽汁不含消化酶為何仍能幫助消化脂質？煮沸膽汁會否失效？',
      a: 'Bile is **produced by the liver**, **stored and concentrated in the gall bladder**, and **released** via the bile duct into the **duodenum**. **Bile salts** **emulsify** large lipid globules into **small oil droplets** (**physical digestion**), increasing **surface area to volume ratio** for faster **pancreatic lipase** action. **Sodium hydrogencarbonate** neutralises **acidic chyme** to provide an **alkaline optimum pH**. **Bile pigments** (from old RBC **haemoglobin**) are **excretion** waste. Because bile has **no enzymes**, **boiled bile still emulsifies lipids** normally.',
      hook: '肝造、膽囊儲與釋放；膽鹽乳化（物理）增 SA:V；無酶→煲滾照樣有效！',
      trap: 'NEVER say the gall bladder "produces/secretes" bile, and NEVER claim boiled bile is "denatured".'
    },
    {
      id: 'f158',
      deck: 'Digestion & Circulation',
      q: 'Where are intestinal carbohydrases and proteases located, and what are the exact products of amylase vs maltase?',
      zh: '腸液有沒有游離消化酶？澱粉酶與麥芽糖酶的產物有何分別？',
      a: '**Intestinal juice** itself contains water, mucus, and sodium hydrogencarbonate with **NO free enzymes**. Instead, **carbohydrases** (**maltase**, **lactase**, **sucrase**) and **proteases** are **embedded in the cell membrane** of the **epithelial cells** lining the **microvilli**. **Salivary amylase** (mouth) and **pancreatic amylase** (duodenum) hydrolyse starch to **maltose** ONLY (NEVER glucose directly); **maltase** then hydrolyses **maltose → glucose**.',
      hook: '腸酶鑲喺微絨毛細胞膜上；澱粉酶只切到麥芽糖，麥芽糖酶先切到葡萄糖',
      trap: 'Never write "starch → glucose" in the mouth or by amylase, and always specify "salivary amylase" or "pancreatic amylase".'
    },
    {
      id: 'f159',
      deck: 'Digestion & Circulation',
      q: 'Compare how water-soluble digested food, water, and lipids are absorbed in the ileum and transported to the heart.',
      zh: '比較水溶性養分、水分與脂質在小腸迴腸的吸收及運送路線',
      a: '**Monosaccharides**, **amino acids**, minerals, and water-soluble vitamins enter **blood capillaries** in **villi** by **diffusion** and **active transport** (epithelial cells have numerous **mitochondria**) → **hepatic portal vein** → **liver** → **hepatic vein** → **vena cava** → heart. Solute uptake lowers blood **water potential**, so **water** enters blood capillaries **by osmosis**. **Fatty acids and glycerol** enter epithelial cells, **recombine into lipid droplets**, enter the **lacteal** by **diffusion** → **lymph vessels** → veins near heart.',
      hook: '水溶：微血管→肝門靜脈→肝（主動+擴散）；水：滲透；脂：上皮內重組→乳糜管→淋巴管',
      trap: 'NEVER write "one-cell-thick cell wall" for villus epithelium — animal cells have NO cell wall! Write "one-cell-thick epithelium".'
    },

    // Ch 08: Gas exchange in humans (f160–f162)
    {
      id: 'f160',
      deck: 'Plants, Gas & Ecology',
      q: 'How does the respiratory tract clean incoming air, and what is the structural significance of the C-shaped cartilage in the trachea?',
      zh: '呼吸道如何淨化空氣？氣管 C 形軟骨有何結構意義？',
      a: '**Mucus-secreting cells** secrete sticky **mucus** that **traps dust particles and pathogens/bacteria** and moistens air. **Ciliated epithelial cells** have **cilia** that **beat in a wave-like action** to **sweep mucus** (upwards in trachea, backwards in nasal cavity) towards the **pharynx** to be swallowed (acid in stomach kills bacteria) or coughed out. **C-shaped cartilage** keeps the **trachea open** (prevents collapse during inhalation), while its **open dorsal end faces the oesophagus** so swallowing is not obstructed.',
      hook: '黏液黏塵菌、纖毛掃去咽喉；C形軟骨撐開防塌陷，開口向背（食道）唔頂吞嚥',
      trap: 'NEVER say "cilia trap dust" — mucus traps dust; cilia only sweep mucus.'
    },
    {
      id: 'f161',
      deck: 'Plants, Gas & Ecology',
      q: 'Compare how O₂ and CO₂ are mainly transported in human blood, and explain why carbon monoxide (CO) is fatal.',
      zh: '比較氧氣與二氧化碳在血液的主要運輸方式，並解釋一氧化碳中毒',
      a: '**O₂ (~98%)** binds reversibly to **haemoglobin** inside **red blood cells** (**biconcave disc** for large SA:V & short diffusion distance; **no nucleus** for more haemoglobin) to form **oxyhaemoglobin** (**bright red**; dissociates at low-O₂ body cells → **dark red**). **CO₂ (~70%)** enters RBCs where an **enzyme** catalyses reaction with water to form **hydrogencarbonate ions (HCO₃⁻)**, which diffuse into **blood plasma** for transport (reversed at lungs). **CO** has a **higher affinity** for haemoglobin and binds **irreversibly**, **lowering oxygen-carrying capacity** of blood.',
      hook: 'O₂＝紅血球內氧合血紅蛋白；CO₂＝紅血球內酶轉成 HCO₃⁻ 溶於血漿運；CO 不可逆霸位',
      trap: 'Write "hydrogencarbonate" as ONE word; deoxygenated blood is "dark/dull red", NEVER blue.'
    },
    {
      id: 'f162',
      deck: 'Plants, Gas & Ecology',
      q: 'How do you identify inhalation vs exhalation on a Lung Air Pressure vs Time graph, and what are 3 limitations of the Bell Jar model?',
      zh: '如何在肺氣壓時間圖分辨吸氣與呼氣？鐘罩模型有何局限？',
      a: 'Compare the curve against the **atmospheric pressure** line: **below** atm = **inhalation** (volume expands FIRST → pressure drops < atm → air rushes in); **above** atm = **exhalation** (volume drops → pressure > atm → air forced out). **Bell jar limitations**: (1) rigid glass wall vs movable **rib cage**; (2) **air-filled** jar space vs **fluid-filled pleural cavity**; (3) rubber sheet pulled from flat to downwards vs **dome-shaped to flattened diaphragm**; (4) air enters first to inflate balloons vs human lungs expanding first passively.',
      hook: '氣壓圖睇大氣壓線：線下＝吸氣、線上＝呼氣（先變體積再變壓）',
      trap: 'NEVER read a rising pressure curve as inhalation, and NEVER say "lungs contract" or "air diffuses into lungs".'
    },

    // Ch 09: Transport in humans (f163–f165)
    {
      id: 'f163',
      deck: 'Digestion & Circulation',
      q: 'State TWO major advantages of double circulation in humans and link them to metabolic rate.',
      zh: '雙循環對人類有何兩大優勢？與代謝率有何關係？',
      a: '1. **Complete separation of oxygenated and deoxygenated blood** prevents mixing, maintaining a **high oxygen concentration / oxygen-carrying capacity** delivered to body cells. 2. **Different blood pressures** in the two circuits: the **thick muscular left ventricle** generates **high blood pressure** for rapid long-distance **systemic circulation**, while the thinner **right ventricle** generates lower pressure for short-distance **pulmonary circulation**. This supports a **high metabolic rate** needed to generate heat and **maintain a constant body temperature**.',
      hook: '缺氧充氧完全分隔＋體肺循環分壓（左心室厚壓高）→ 撐起高代謝率維持恆溫',
      trap: 'Spell it "systemic circulation", NEVER "systematic circulation"!'
    },
    {
      id: 'f164',
      deck: 'Digestion & Circulation',
      q: 'Explain how tissue fluid is formed at the arterial end of a capillary and how it returns at the venous end and via lymph capillaries.',
      zh: '解釋組織液如何在微血管動脈端形成，並在靜脈端及淋巴微血管回收',
      a: 'At the **arterial end**, blood **hydrostatic pressure** is higher than tissue fluid pressure, **forcing plasma components** (water, glucose, amino acids, minerals) out across the **differentially permeable** capillary wall (**RBCs**, **platelets**, and **plasma proteins** are too large; **phagocytes** squeeze out via **amoeboid movement**). At the **venous end**, retained **plasma proteins** keep **blood water potential lower** than tissue fluid → **~90% returns by osmosis** (plus lower blood hydrostatic pressure). Remaining **~10%** enters **blind-ended lymph capillaries** as **lymph**, preventing **oedema**.',
      hook: '動脈端＝高靜水壓「逼」出（血漿蛋白留低）；靜脈端＝水勢低「吸」回 90%（滲透）＋10%入盲端淋巴管',
      trap: 'Tissue fluid forms by HIGH HYDROSTATIC PRESSURE (not osmosis/diffusion); material exchange happens along the ENTIRE capillary length.'
    },
    {
      id: 'f165',
      deck: 'Digestion & Circulation',
      q: 'Compare blood composition in the hepatic portal vein, hepatic vein, and renal vein, and count membranes crossed by O₂ vs CO₂ at capillaries.',
      zh: '比較肝門靜脈、肝靜脈、腎靜脈的血液成分，及微血管穿膜數目',
      a: 'Highest **glucose after a carbohydrate meal** = **hepatic portal vein** (direct from ileum villi). Highest **glucose after 24 h fasting** = **hepatic vein** (liver converts stored **glycogen → glucose**). Lowest **urea** = **renal vein** (kidneys excrete **some**, NOT all, urea in urine). **Membranes crossed**: O₂ from RBC to body cell = **4 cell membranes** (RBC → 2 endothelial membranes of capillary wall → body cell); CO₂ from body cell to plasma as HCO₃⁻ = **5 cell membranes** (enters then exits RBC).',
      hook: '飯後高糖＝肝門靜脈；斷食高糖＝肝靜脈；低尿素＝腎靜脈（非零）；O₂ 穿 4 膜、CO₂ 轉 HCO₃⁻ 穿 5 膜',
      trap: 'NEVER say the renal vein has zero urea, and NEVER forget the capillary wall cell has TWO membranes (inner + outer).'
    },

    // Ch 11: Transpiration, transport & support in plants (f166–f168)
    {
      id: 'f166',
      deck: 'Plants, Gas & Ecology',
      q: 'Where is xylem located in root, stem, and leaf (eosin stain), and how do bark ringing + radioactive ³²P prove minerals travel in xylem?',
      zh: '紅墨水染色顯示木質部在根、莖、葉的位置？如何證明礦物質經木質部運送？',
      a: 'With **eosin solution**, red-stained **xylem** appears in: **root** = central cross/star shape; **stem** = **inner side** of each **vascular bundle**; **leaf** = **upper side** of veins/midrib. Removing a ring of outer bark removes **phloem** while leaving inner **xylem** intact; watering soil with **radioactive phosphate (³²P)** still yields **radioactivity in leaves above the ring**, proving **minerals** (as well as water) are transported upwards in **xylem**.',
      hook: '紅墨水定位：根十字、莖內側、葉脈上側；環剝去韌皮部＋³²P 葉仍有輻射→證木質部運水及礦物質',
      trap: 'ALWAYS write "transport of water AND minerals in xylem", and NEVER use the word "translocation" for xylem.'
    },
    {
      id: 'f167',
      deck: 'Plants, Gas & Ecology',
      q: 'Why are organic nutrients translocated as sucrose in phloem, and how do sieve tubes differ structurally from xylem vessels?',
      zh: '為何韌皮部以蔗糖形式轉運有機養分？篩管與木質部導管有何結構差異？',
      a: '**Sucrose** is **soluble** and **more inert / unreactive** than glucose, so it is not consumed by cells along the transport pathway. **Phloem sieve tubes** are **living cells** with **no nucleus** (and minimal cytoplasm to **reduce resistance to flow**; supported by nucleated **companion cells**), **no lignin**, performing **bidirectional, active (energy-requiring) translocation**. **Xylem vessels** are **dead, hollow cells** with **lignified cell walls** (prevent collapse under **negative pressure** of **transpiration pull**) performing **unidirectional, passive** transport.',
      hook: '蔗糖似支票唔易中途被用；篩管活但無核（伴細胞有核）、無木質素、雙向主動；木質部死、木質素防塌、單向被動',
      trap: 'NEVER claim sieve tubes have a nucleus just because they are living, and NEVER write "phloem transports starch/glucose".'
    },
    {
      id: 'f168',
      deck: 'Plants, Gas & Ecology',
      q: 'Summarise the 3 experimental proofs of phloem translocation and explain seasonal reversal of translocation direction.',
      zh: '總結韌皮部轉運的三大實驗證據，並解釋季節性轉運方向逆轉',
      a: '1. **Bark ringing**: removes outer **phloem**, blocking downward organic nutrients → **accumulation** stimulates cell division → stem **swells above ring**, shrinks below. 2. **Aphid experiment**: cut aphid mouthpart left in phloem exudes sap containing **sucrose & amino acids**. 3. **Radioactive ¹⁴CO₂**: illuminated leaf makes radioactive sucrose → stem cross-section exposes **photographic film** at outer vascular bundles (**phloem**). **Seasons**: summer = downward from leaves to roots/tubers (stored as **starch**); early spring = starch → **sucrose** translocated **upwards** to growing buds.',
      hook: '三證據：環剝上腫、蚜蟲口針滴蔗糖、¹⁴CO₂ 菲林黑影在韌皮部；夏向下儲澱粉、春向上供新芽',
      trap: 'In plants, the outer layer is the "epidermis" (NEVER write "epithelium", which is animal tissue).'
    },

    // Ch 14: Human reproduction (f169–f171)
    {
      id: 'f169',
      deck: 'Repro, Growth & Cells',
      q: 'Explain the roles of the scrotum, epididymis, and the 3 accessory glands ("SPC") in the male reproductive system.',
      zh: '解釋陰囊、副睾及三個附屬腺體（SPC）在男性生殖系統的功能',
      a: '**Scrotum** holds testes outside the abdomen at a **slightly lower temperature** (~35–36°C vs 37°C), **more suitable for sperm development**. **Epididymis** temporarily **stores sperms** and allows them to **mature and become motile**. Along the duct order **SPC** (**seminal vesicle**, **prostate gland**, **Cowper\'s gland**) **add secretions** (**seminal fluid**) which: (1) provide **nutrients** to nourish sperms, (2) provide a **liquid medium** for swimming, and (3) are **slightly alkaline** to **neutralise acidic vaginal secretions**.',
      hook: '陰囊降溫造精；副睾儲精變游得；SPC 加精液＝供養分＋游水介質＋微鹼中和陰道酸',
      trap: 'Sperms NEVER enter or get stored inside the seminal vesicle, prostate, or Cowper\'s gland — they only add secretions!'
    },
    {
      id: 'f170',
      deck: 'Repro, Growth & Cells',
      q: 'Compare adaptive features of a sperm vs an ovum, and state the TWO mechanisms that move an ovum along the oviduct.',
      zh: '比較精子與卵子的適應特徵，並說出輸卵管運送卵子的兩種機制',
      a: '**Sperm** (smallest human cell, **motile**): **head** with **haploid nucleus** (23 chromosomes) + **acrosome** (**hydrolytic enzymes** digest outer layers/membrane of ovum); **mid-piece** packed with **mitochondria** (**aerobic respiration** releases energy for swimming); **tail** beats to propel forward. **Ovum** (largest cell, spherical, **immotile**): **haploid nucleus**, abundant **cytoplasm with food reserves** for early embryo, **jelly coat** & follicle cells. Collected by **funnel-shaped opening of oviduct** and moved **towards the uterus** by (1) **beating action of cilia** and (2) **rhythmic contraction of the muscular wall**.',
      hook: '精子＝頂體酶＋中段線粒體＋尾；卵子＝大、無尾、多儲備；輸卵管靠纖毛擺動＋肌肉收縮推向子宮',
      trap: 'Always specify direction ("towards the uterus"), write "ovum" (not "egg"), and distinguish "motile" (self-propelled) from "mobile".'
    },
    {
      id: 'f171',
      deck: 'Repro, Growth & Cells',
      q: 'How do you read cycle length and ovulation day from a uterine lining thickness graph ("5 + 9 + 14" rule)?',
      zh: '如何從子宮內膜厚度圖計算月經週期長度及排卵日？',
      a: '**Day 1** = **start of menstruation** (sharp drop in thickness; Days 1–5). **Cycle length** = days between two consecutive starts (or two consecutive troughs/ends) of menstruation (~28 days). **Days 6–14**: **oestrogen** stimulates **repair and thickening** of the **uterine lining** (spongy, rich in blood vessels). **Ovulation** = **Day 14** from menstruation start (or **+9 days after menstruation ends**), when the **mature follicle ruptures** and the lining is **still thickening** (NOT yet at peak). Remaining follicle cells form the **yellow body** (remains if fertilised; **degenerates** if not).',
      hook: '5+9+14 法則：Day 1 係經期開始；排卵＝經期結束後 +9 日（內膜仍升緊，未到最高點！）',
      trap: 'NEVER say the "uterine wall" sheds (it is the "uterine lining"), and NEVER pick the maximum thickness peak as ovulation.'
    },

    // Ch 15: Growth and development (f172–f174)
    {
      id: 'f172',
      deck: 'Repro, Growth & Cells',
      q: 'Distinguish growth from development, and explain how to measure dry mass continuously over time accurately.',
      zh: '分辨生長與發育，並解釋如何連續並準確地量度生物的乾重',
      a: '**Growth** is a **permanent, irreversible increase in size and dry mass** via **mitotic cell division** and **cell enlargement**. **Development** is an **increase in complexity** via **differentiation** (enabling **division of labour**). **Dry mass** (**biomass** = organic matter only; heated in oven slightly above **100°C** until **constant mass**) is most accurate but **kills the organism**. To track continuously: grow a **large sample** from the **same batch** under **identical conditions**, randomly sample a **group** at each interval, dry to constant mass, and take the **average**.',
      hook: '生長＝永久不可逆增體積乾重；發育＝分化增複雜度；連續乾重＝同批大量樣本分批烘至恆重取平均',
      trap: 'Fresh mass is inaccurate because water content fluctuates (transpiration/drinking), and "deceleration phase" still has positive growth.'
    },
    {
      id: 'f173',
      deck: 'Repro, Growth & Cells',
      q: 'State THREE roles of water in seed germination, and describe the 3 growth regions behind the root cap in primary growth.',
      zh: '列舉水分在種子萌發的三大作用，及根尖初生生長三個區域的特徵',
      a: '**Water in germination**: (1) enters via **micropyle**, softens and **ruptures seed coat** as cotyledons swell; (2) **activates enzymes** and acts as a **reactant for hydrolysis** of insoluble food into soluble forms; (3) acts as a **transport medium** carrying soluble nutrients to **plumule** and **radicle**. **Root tip regions** (behind dead **root cap**): 1. **Region of cell division** (**apical meristem**: small **cuboidal** cells, thin walls, dense cytoplasm, no vacuole, active mitosis); 2. **Region of elongation** (cells absorb water **by osmosis** into small vacuoles, stretching **thin elastic walls**); 3. **Region of differentiation** (large central vacuole, thick rigid walls, specialise into xylem/phloem/root hairs).',
      hook: '水＝破種皮＋活化水解＋運送；根尖三區：分裂（方、無液泡）→伸長（滲透拉長薄壁）→分化（厚壁特化）',
      trap: 'Remember R = Radicle → Root; P = Plumule → Shoot; shoot tips have NO root cap.'
    },
    {
      id: 'f174',
      deck: 'Repro, Growth & Cells',
      q: 'How does an undifferentiated cell differentiate into a xylem vessel vs a phloem sieve tube, and how do annual rings form in secondary growth?',
      zh: '未分化細胞如何分化成木質部導管與韌皮部篩管？年輪如何形成？',
      a: '**Xylem vessel**: cell **dies** (loses nucleus, cytoplasm, membrane), **end walls disappear** (continuous hollow tube), walls thicken with extra cellulose and **lignin** (**lignification**). **Phloem sieve tube**: remains **living**, end walls form **sieve plates with sieve pores**, loses **nucleus** (supported by **companion cell**). **Secondary growth** (in **region of differentiation** of **woody plants only**): **vascular cambium** divides by mitosis to form **secondary xylem** inwards (much faster → **wood**) and **secondary phloem** outwards. **Spring/summer** = **wider, lighter** xylem vessels; **autumn/winter** = **narrower, darker** vessels → 1 light + 1 dark band = **1 annual ring**.',
      hook: '木質部＝死、無端壁、木質化；篩管＝活、篩板孔、無核；形成層只在木本分化區，春夏闊淺＋秋冬窄深＝年輪',
      trap: 'NEVER say secondary growth happens in the region of cell division or in herbaceous plants.'
    },

    // Ch 21: Photosynthesis (f175–f177)
    {
      id: 'f175',
      deck: 'Photo & Resp',
      q: 'Outline the 3 main events of photochemical reactions on the thylakoid membrane and state what they supply to the stroma.',
      zh: '概述類囊體膜上光化學反應的三大步驟，及向基質供應的產物',
      a: '1. **Light absorption & electron transport**: **chlorophyll** absorbs light energy → electrons are **excited** to a higher energy level and pass downhill along an **electron transport chain (ETC)**, releasing energy. 2. **Photophosphorylation**: released energy converts **ADP + Pᵢ → ATP**. 3. **Photolysis of water**: light energy splits water into **electrons** (replace lost chlorophyll electrons), **hydrogen** (accepted by **NADP**, which is **reduced to NADPH**), and **oxygen gas** (**by-product** proven by ¹⁸O). Supplies **ATP** (energy) and **NADPH** (reducing power) to the **stroma**.',
      hook: '類囊體三步：葉綠素激發電子走 ETC → 光磷酸化造 ATP → 光解水補電子、還原 NADP→NADPH、放 O₂',
      trap: 'Write NADPH (P for Photosynthesis), NEVER NADH; oxygen comes from WATER, not CO₂.'
    },
    {
      id: 'f176',
      deck: 'Photo & Resp',
      q: 'Explain the Calvin cycle in the stroma and predict what happens to 5-C and 3-C compounds when light is suddenly turned OFF vs when CO₂ drops.',
      zh: '解釋基質中的卡爾文循環，並預測突然關燈或降 CO₂ 時 5-C 與 3-C 的變化',
      a: 'In the **stroma**: CO₂ is fixed by a **5-C compound** → **3-C compound** → **reduced to triose phosphate (TP)** using **ATP** and **NADPH** → most TP **regenerates the 5-C compound** (using **ATP**), while some TP forms **glucose**; **ADP** and **NADP** return to thylakoids. **Light → Dark**: no ATP/NADPH → 3-C cannot form TP & 5-C cannot regenerate, yet 5-C still fixes CO₂ into 3-C → **3-C rises, 5-C drops**. **High → Low CO₂** (in light): less CO₂ fixed into 3-C, yet existing 3-C still converts to TP & regenerates 5-C → **3-C drops, 5-C rises**.',
      hook: '關燈無 ATP/NADPH → 3-C 積聚升、5-C 耗盡跌；無 CO₂ → 5-C 積聚升、3-C 耗盡跌（永遠雙向解釋生成＋消耗）',
      trap: 'NEVER write "3-C compound reduces TP" (wrong voice!) — write "3-C compound is reduced to TP".'
    },
    {
      id: 'f177',
      deck: 'Photo & Resp',
      q: 'How are photosynthetic intermediates used to make starch, sucrose, lipids, and proteins, and how do sun plants differ from shade plants?',
      zh: '光合作用產物如何轉化為澱粉、蔗糖、脂質與蛋白質？陽生 vs 陰生植物有何分別？',
      a: '**TP** forms **glucose** (respiration) → condensed to **insoluble starch** (storage; does **not** affect cell **water potential**), **soluble inert sucrose** (phloem translocation), **cellulose** (cell walls), or **glycerol & fatty acids** (lipids). **Intermediates combine with nitrates** (and sulphates) absorbed from soil to form **amino acids** → **condensation** → **proteins**. **Shade plants** have a **lower compensation point** (net food gain at low light). **Sun plants** have a **higher maximum photosynthetic rate** (faster growth, thicker **palisade mesophyll**) and higher respiration rate.',
      hook: '澱粉不溶唔影響水勢；硝酸鹽「結合」中間物成胺基酸；陰生＝低補償點、陽生＝高最大光合速率',
      trap: 'NEVER say "nitrate is converted to amino acids" (must say "combines with intermediates") and NEVER say plants store glycogen.'
    },

    // Ch 22: Respiration (f178–f180)
    {
      id: 'f178',
      deck: 'Photo & Resp',
      q: 'Summarise the 4 stages of aerobic respiration and explain why absence of O₂ halts the link reaction and Krebs cycle.',
      zh: '總結需氧呼吸四階段，並解釋缺氧為何會令連接反應與克雷伯氏循環停頓',
      a: '1. **Glycolysis** (**cytoplasm**, no O₂): glucose → 2 TP → **2 pyruvate**, **net 2 ATP**, **2 NADH**. 2. **Link reaction** (**matrix**): pyruvate → **acetyl-CoA** + CO₂ + **NADH**. 3. **Krebs cycle** (**matrix**): 2-C acetyl + 4-C → 6-C oxidised back to 4-C, releasing CO₂, **ATP**, **NADH**, **FADH**. 4. **Oxidative phosphorylation** (**cristae / inner membrane**): **NADH/FADH** oxidised → e⁻ pass down **ETC** releasing energy for **ATP**; **O₂** acts as **final hydrogen and electron acceptor** forming **water**. Without O₂, ETC stops → **NAD & FAD cannot be regenerated** → link reaction & Krebs cycle stop.',
      hook: '胞質糖酵解→基質連接+克氏循環→內膜脊氧化磷酸化；缺 O₂ 無最終受體→停 ETC→無再生 NAD/FAD→停克氏',
      trap: 'Capitalise "Krebs cycle" (with s), write "releases energy" (NEVER "produces energy"), and put "energy" (not ATP) in the word equation.'
    },
    {
      id: 'f179',
      deck: 'Photo & Resp',
      q: 'Explain lactic acid fermentation in human skeletal muscles, oxygen debt, and why slow jogging aids recovery faster than sitting.',
      zh: '解釋骨骼肌乳酸發酵、氧債，以及為何慢跑比靜坐更快清除乳酸',
      a: 'During strenuous exercise, **skeletal muscles** carry out **anaerobic respiration (lactic acid fermentation)** **in addition to** aerobic respiration to supply **additional energy** quickly: pyruvate is reduced by **NADH** → **lactic acid**, **regenerating NAD** so **glycolysis** continues (only **2 ATP**; most energy **locked up in lactic acid**; **NO CO₂**; NEVER in **cardiac muscle**). Lactic acid lowers pH, **inhibiting enzyme activity** → **muscle fatigue/cramp**. **Panting** supplies extra O₂ to repay **oxygen debt** (liver oxidises lactic acid or converts it to glycogen). **Slow jogging** keeps heartbeat/breathing rate high and **squeezes veins** for faster venous return to the liver.',
      hook: '骨骼肌「同時」做缺氧呼吸再生 NAD（心肌唔會！）；喘氣還氧債去肝分解；慢跑擠壓靜脈加快回流',
      trap: 'NEVER say skeletal muscles "switch to" anaerobic respiration (they do it IN ADDITION TO aerobic); yeast switches when O₂ is absent.'
    },
    {
      id: 'f180',
      deck: 'Photo & Resp',
      q: 'Distinguish KOH/NaOH, hydrogencarbonate indicator, and sodium hydrogencarbonate, and list 4 key design precautions in respiration practicals.',
      zh: '分辨 KOH、碳酸氫鹽指示劑與碳酸氫鈉，並記住呼吸實驗四大設計要點',
      a: '**KOH / NaOH / soda lime** = **absorbs CO₂** (in respirometers, isolates O₂ uptake). **Hydrogencarbonate indicator** = **detects CO₂** (**red** at 0.04% → **yellow** high CO₂ → **purple** low CO₂). **Sodium hydrogencarbonate** = **provides CO₂** (for aquatic photosynthesis). **4 Precautions**: (1) **sterilise seeds with disinfectant** (kill surface microbes so their respiration doesn\'t release CO₂/heat); (2) **half-fill inverted vacuum flask** with **cotton wool plug** (leaves O₂ space, traps warm air, lets dense CO₂ escape); (3) for potted plant, **black cloth** + **plastic bag around pot/soil**; (4) **boil & cool glucose + paraffin oil layer** (drives out & blocks O₂).',
      hook: 'KOH 吸 CO₂、指示劑測 CO₂（紅轉黃）、NaHCO₃ 供 CO₂；消毒殺菌、倒置半滿真空瓶＋棉花塞、石蠟油隔氧',
      trap: 'Always state INITIAL and FINAL colour ("changes from red to yellow"), and NEVER say KOH is an indicator.'
    }
  ],

  mcqs: [
    // Ch 04 (m61–m62)
    {
      id: 'm61',
      topic: 'Core & Plants',
      q: 'A dialysis tubing containing X% solution S is connected to a capillary tube and immersed in a beaker of Y% solution S. The liquid level in the capillary tube rises steadily and eventually stops rising. Which deduction is CORRECT?',
      opts: [
        'X < Y, and replacing the capillary tube with a wider one makes the liquid level rise faster.',
        'X > Y, solute S cannot pass through the dialysis tubing, and using a longer piece of dialysis tubing makes the liquid level rise faster.',
        'X > Y, and the liquid stops rising only when the sucrose concentrations inside and outside become equal.',
        'Solute S diffuses into the tubing by osmosis until equilibrium is reached.'
      ],
      ans: 1,
      exp: '液面上升代表有淨水分藉滲透進入透析管 → 管外（Y%）水勢較高，故 X > Y 且溶質 S 不能穿過透析管。液面最終停止並非因為濃度相等，而是因為上升水柱的靜水壓（hydrostatic pressure）抵銷滲透吸水。改用更長的透析管可增加表面積（larger surface area），加快滲透速率。'
    },
    {
      id: 'm62',
      topic: 'Core & Plants',
      q: 'A student mounts a strip of red onion epidermis in concentrated sucrose solution and observes a clear gap between the cell wall and the shrunken red cytoplasm. What occupies this gap, and why should potato strips in an osmosis practical be cut ONLY AFTER all sucrose solutions are prepared?',
      opts: [
        'Air occupies the gap; preparing solutions first prevents osmosis between potato cells and air.',
        'A vacuum occupies the gap; preparing solutions first increases the accuracy of the balance.',
        'The external concentrated sucrose solution occupies the gap; preparing solutions first prevents water evaporation from exposed potato cells.',
        'Cell sap occupies the gap; preparing solutions first prevents enzymes in potato cells from denaturing.'
      ],
      ans: 2,
      exp: '細胞壁為全透性（fully permeable），故外面的高滲蔗糖溶液可穿過細胞壁填滿細胞壁與收縮細胞膜之間的空隙（非空氣或真空）。薯仔條暴露於空氣失水屬蒸發（evaporation），而非「與空氣滲透」，故須先配好溶液再切薯條。'
    },

    // Ch 05 (m63–m64)
    {
      id: 'm63',
      topic: 'Core & Plants',
      q: 'Two identical samples of an amylase solution (optimum temperature 40°C) are incubated separately for 15 minutes — Sample P at 0°C and Sample Q at 100°C. Both samples are then brought to 40°C and mixed with starch solution. What will be observed?',
      opts: [
        'Sample P breaks down starch rapidly because low temperature only makes the enzyme reversibly inactive, whereas Sample Q shows no activity because 100°C irreversibly denatures the enzyme.',
        'Both Sample P and Sample Q show no activity because both 0°C and 100°C denature the active site.',
        'Both Sample P and Sample Q break down starch rapidly once returned to their optimum temperature of 40°C.',
        'Sample Q breaks down starch faster than Sample P because heating increases the kinetic energy of amylase permanently.'
      ],
      ans: 0,
      exp: '0°C 只會降低酶與底物的動能，令酶暫時失活（inactive，可逆），活性部位形狀不變，回升至 40°C 即恢復活性；100°C 則令酶變性（denatured，不可逆），3D 構象及活性部位永久改變，降溫回 40°C 亦無法恢復。'
    },
    {
      id: 'm64',
      topic: 'Core & Plants',
      q: 'An enzyme-catalysed hydrolysis reaction is carried out with a fixed, limited amount of substrate. Compared with the control (no inhibitor), how does adding a small amount of a competitive inhibitor affect the Product Formed vs Time graph?',
      opts: [
        'The initial slope is steeper and the final plateau is higher.',
        'The initial slope is identical but the final plateau is lower.',
        'The initial slope is steeper and the reaction stops earlier.',
        'The initial slope is gentler and it takes longer to reach the same final maximum amount of product.'
      ],
      ans: 3,
      exp: '抑制劑（inhibitor）減低酶-底物複合物形成速率，因此「產物量對時間」曲線的初始斜率較平緩（gentler initial slope）；由於底物總量固定，最終只要時間足夠，仍會達到相同的最高產物水平，只是所需時間更長。'
    },

    // Ch 07 (m65–m66)
    {
      id: 'm65',
      topic: 'Digestion & Circulation',
      q: 'In an investigation on bile, equal volumes of vegetable oil are shaken for 30 s with unboiled bile salt solution (Tube A), distilled water (Tube B), and boiled-and-cooled bile salt solution (Tube C), then left to stand for 1 minute. What is the expected result?',
      opts: [
        'Only Tube A forms a stable milky emulsion; Tube C separates into two layers because boiling denatures bile salts.',
        'Both Tube A and Tube C form a stable milky emulsion because bile contains no enzymes and bile salts are not denatured by boiling.',
        'Tube A turns clear because bile salts chemically hydrolyse oil into soluble fatty acids and glycerol.',
        'Tube B forms a milky emulsion while oil sinks to the bottom of Tube C.'
      ],
      ans: 1,
      exp: '高頻陷阱！膽汁不含任何消化酶（NO enzymes），膽鹽（bile salts）屬非酶物質，煮沸不會變性（not denatured），因此煮沸後的膽鹽仍能將油乳化（emulsify）成穩定的乳狀液（milky emulsion）。'
    },
    {
      id: 'm66',
      topic: 'Digestion & Circulation',
      q: 'In a practical testing pepsin on identical egg white cubes at 37°C: Tube A (pepsin + dilute HCl), Tube B (pepsin + water), Tube C (boiled pepsin + dilute HCl), and Tube D (water + dilute HCl). Why can NO valid conclusion be drawn from comparing Tube B with Tube D alone?',
      opts: [
        'Because neither tube contains a protein substrate.',
        'Because pepsin is completely denatured in neutral water.',
        'Because two independent variables (presence of pepsin AND presence of dilute HCl) differ between Tube B and Tube D.',
        'Because egg white cubes are already soluble in water.'
      ],
      ans: 2,
      exp: '公平測試（fair test）每次比較只能有一個自變項（independent variable）。試管 B（胃蛋白酶＋水）與試管 D（水＋稀鹽酸）同時有兩個自變項不同（有否胃蛋白酶 及 有否稀鹽酸），故不能得出有效結論。正確配對：A vs D（證胃蛋白酶作用）、A vs B（證酸性 pH）、A vs C（證具熱敏感酶性質）。'
    },

    // Ch 08 (m67–m68)
    {
      id: 'm67',
      topic: 'Core & Plants',
      q: 'On a Lung Air Pressure vs Time graph showing a horizontal dashed line for atmospheric pressure, which statement is CORRECT?',
      opts: [
        'The entire region where the curve lies below the atmospheric pressure line represents inhalation, and lung volume is at its maximum when the curve crosses back up to atmospheric pressure.',
        'The rising portion of the curve always represents inhalation, and the falling portion always represents exhalation.',
        'Lung air pressure drops to zero at the end of every exhalation.',
        'Air rushes into the lungs first, causing the rib cage to move upwards and outwards.'
      ],
      ans: 0,
      exp: '肺氣壓時間圖（Lung Air Pressure vs Time）最常見陷阱：絕不可當作體積圖睇升跌！只要肺氣壓低於大氣壓（curve below atm），空氣便被壓入肺部（inhalation）；當曲線由下回升並剛觸及大氣壓線時，吸氣結束，肺體積達最大值。'
    },
    {
      id: 'm68',
      topic: 'Core & Plants',
      q: 'Which of the following statements about human gas exchange and gas transport is CORRECT?',
      opts: [
        'Carbon dioxide makes up the largest proportion of gases in exhaled air.',
        'Oxygen crosses the air sac epithelium into blood capillaries mainly by active transport.',
        'Most carbon dioxide is converted into hydrogencarbonate ions inside red blood cells and transported in blood plasma.',
        'Cilia in the trachea trap dust particles while mucus beats upwards towards the pharynx.'
      ],
      ans: 2,
      exp: '呼出氣體佔比最大永遠是氮氣（78%），二氧化碳只是增幅最大（0.04% → 4%）；肺泡氣體交換只靠擴散（diffusion only）；黏液（mucus）負責黏塵菌，纖毛（cilia）負責掃動黏液。約 70% 二氧化碳進入紅血球經酶轉化為碳酸氫根離子（hydrogencarbonate ions），再擴散入血漿運送。'
    },

    // Ch 09 (m69–m70)
    {
      id: 'm69',
      topic: 'Digestion & Circulation',
      q: 'A healthy person eats a rice-rich lunch at 12:00 noon and then fasts for 24 hours. Which pair correctly identifies the blood vessel with the HIGHEST blood glucose concentration at 1:30 pm (after the meal) and at 11:30 am the next day (after prolonged fasting)?',
      opts: [
        '1:30 pm: hepatic vein; 11:30 am next day: hepatic portal vein',
        '1:30 pm: hepatic portal vein; 11:30 am next day: hepatic vein',
        '1:30 pm: aorta; 11:30 am next day: renal vein',
        '1:30 pm: hepatic artery; 11:30 am next day: vena cava'
      ],
      ans: 1,
      exp: '進食高澱粉餐後，小腸絨毛大量吸收葡萄糖並直接流入肝門靜脈（hepatic portal vein），故此時肝門靜脈血糖最高（肝臟會將多餘葡萄糖轉為糖原儲存）。長期斷食後小腸無糖吸收，肝臟分解儲存的糖原（glycogen）釋放葡萄糖入肝靜脈（hepatic vein），故肝靜脈血糖最高。'
    },
    {
      id: 'm70',
      topic: 'Digestion & Circulation',
      q: 'Which of the following statements about tissue fluid and material exchange at a capillary bed is CORRECT?',
      opts: [
        'Tissue fluid is formed at the arterial end of a capillary by osmosis.',
        'Oxygen diffuses out only at the arterial end, while carbon dioxide diffuses in only at the venous end.',
        'An oxygen molecule diffusing from inside a red blood cell into a body cell crosses 4 cell membranes.',
        'Blood leaving the kidneys in the renal vein contains zero urea.'
      ],
      ans: 2,
      exp: '氧分子由紅血球進入體細胞共穿過 4 層細胞膜：（1）紅血球膜 →（2）微血管單層內皮細胞內側膜 →（3）該內皮細胞外側膜 →（4）體細胞膜。組織液在動脈端由高靜水壓逼出（非滲透）；物質交換沿整條微血管發生；腎靜脈尿素濃度最低但並非零。'
    },

    // Ch 11 (m71–m72)
    {
      id: 'm71',
      topic: 'Core & Plants',
      q: 'A complete ring of outer bark is removed from the stem of a potted woody plant, and the soil is watered with a solution containing radioactive phosphate (³²P). What will be observed after several weeks?',
      opts: [
        'Radioactivity is detected in the leaves above the ring, and the stem swells above the ring.',
        'No radioactivity is detected in the leaves above the ring, and the stem swells below the ring.',
        'Radioactivity is detected in the leaves above the ring, and the stem swells below the ring.',
        'The leaves above the ring wilt immediately because xylem has been removed.'
      ],
      ans: 0,
      exp: '環剝樹皮（bark ringing）去除外層的韌皮部（phloem），保留內層木質部（xylem）。水和礦物質（含放射性 ³²P 磷酸鹽）仍可經木質部向上運至葉片（葉片測到輻射且維持堅挺）；葉片製造的有機養分向下轉運受阻，在環剝處上方積聚，導致上方莖部膨大（swells above the ring）。'
    },
    {
      id: 'm72',
      topic: 'Core & Plants',
      q: 'Which comparison between xylem vessels and phloem sieve tubes is completely CORRECT?',
      opts: [
        'Xylem vessels are living with lignified walls; sieve tubes are dead with a large nucleus.',
        'Xylem vessels carry out bidirectional translocation; sieve tubes carry out unidirectional passive transport.',
        'Xylem vessels lack lignin; sieve tubes contain a nucleus and carry starch.',
        'Xylem vessels are dead with lignified walls for passive upward transport of water and minerals; sieve tubes are living without a nucleus for active bidirectional translocation of sucrose and amino acids.'
      ],
      ans: 3,
      exp: '木質部導管（xylem vessels）為死細胞、具木質化細胞壁防蒸騰拉力負壓塌陷，單向被動運送水分及礦物質；韌皮部篩管（sieve tubes）為活細胞但無細胞核（減低阻力，由伴細胞支援），無木質素，進行雙向主動轉運（translocation）蔗糖與胺基酸。'
    },

    // Ch 14 (m73–m74)
    {
      id: 'm73',
      topic: 'Core & Plants',
      q: 'A woman has a regular 28-day menstrual cycle, and her menstruation ends on 4 May (Day 5). On which date is ovulation most likely to occur, and what is the condition of the uterine lining on that day?',
      opts: [
        '18 May; the uterine lining is at its maximum thickness.',
        '13 May; the uterine lining is still thickening and has not yet reached maximum thickness.',
        '18 May; the uterine lining has just begun to break down.',
        '13 May; the uterine lining is at its minimum thickness.'
      ],
      ans: 1,
      exp: '「5 + 9 + 14」法則：Day 1 為經期開始日，排卵約在 Day 14，即經期結束後 +9 日（4 May + 9 日 = 13 May）。排卵當天子宮內膜仍在持續增厚中（still thickening），尚未達到最高厚度（最高點在排卵後約第 20–24 日）。'
    },
    {
      id: 'm74',
      topic: 'Core & Plants',
      q: 'Which statement about the human male and female reproductive systems is CORRECT?',
      opts: [
        'Sperms are stored and nourished inside the seminal vesicle and prostate gland before ejaculation.',
        'During menstruation, the entire thick muscular uterine wall breaks down and is discharged.',
        'The ovum is immotile and is propelled towards the uterus by the beating action of cilia and rhythmic muscular contractions of the oviduct.',
        'The testes are located in the scrotum to keep them slightly warmer than core body temperature.'
      ],
      ans: 2,
      exp: '卵子無尾不能自行游動（immotile），須靠輸卵管（oviduct）纖毛擺動及肌肉節律性收縮推向子宮。精子儲於副睾（epididymis），不會進入附屬腺體；月經剝落的是子宮內膜（uterine lining）而非整個子宮壁；陰囊溫度比核心體溫略低（~35–36°C）。'
    },

    // Ch 15 (m75–m76)
    {
      id: 'm75',
      topic: 'Core & Plants',
      q: 'Which statement about growth curves and plant meristems is CORRECT?',
      opts: [
        'During the deceleration phase of a sigmoid growth curve, death rate exceeds growth rate so population size decreases.',
        'Secondary growth increases girth via the vascular cambium located in the region of differentiation of woody plants only.',
        'Herbaceous plants undergo secondary growth at the apical meristem to form wood.',
        'Fresh mass is more accurate than dry mass because it includes water uptake during cell enlargement.'
      ],
      ans: 1,
      exp: '次生生長（secondary growth）只發生於木本植物（woody plants only），由分化區（region of differentiation）維管束內的維管形成層（vascular cambium）分裂形成次生木質部與次生韌皮部，增加莖粗度（girth）。減速期（deceleration phase）斜率仍為正（生長率 > 死亡率）；乾重才是最準確的生長指標。'
    },
    {
      id: 'm76',
      topic: 'Core & Plants',
      q: 'How do cells in the region of elongation of a root tip mainly increase root length, and what produces the lighter-coloured bands of annual rings in a woody tree trunk?',
      opts: [
        'Cells absorb water by osmosis into small vacuoles, stretching thin elastic cell walls; wider secondary xylem vessels formed rapidly in spring/summer appear lighter.',
        'Cells divide rapidly by meiosis; secondary phloem formed in winter appears lighter.',
        'Extra lignin is deposited to stretch rigid walls; narrower, densely packed xylem vessels formed in winter appear lighter.',
        'Root cap cells fuse with the apical meristem; crushed central pith forms the lighter bands.'
      ],
      ans: 0,
      exp: '伸長區細胞藉滲透作用（osmosis）吸水進入多個小液泡，內部膨壓拉長仍薄且具彈性的細胞壁（thin, elastic cell walls）令細胞伸長。春夏溫暖濕潤，維管形成層快速形成管腔較闊的次生木質部導管，故年輪顯淺色（lighter）；秋冬窄而密則顯深色（darker）。'
    },

    // Ch 21 (m77–m78)
    {
      id: 'm77',
      topic: 'Photo & Resp',
      q: 'A photosynthesising plant kept in bright light with a constant supply of CO₂ is suddenly transferred to complete darkness. How do the amounts of 3-C compound and 5-C compound in the chloroplast stroma change immediately afterwards?',
      opts: [
        'Both 3-C compound and 5-C compound decrease immediately.',
        'Both 3-C compound and 5-C compound increase immediately.',
        '3-C compound decreases while 5-C compound increases.',
        '3-C compound increases while 5-C compound decreases.'
      ],
      ans: 3,
      exp: '突然關燈 → 光化學反應停止 → 缺乏 ATP 及 NADPH。一方面，3-C 化合物不能被還原為 TP，且 5-C 化合物不能由 TP 再生；另一方面，5-C 仍能繼續固定 CO₂ 生成 3-C（此步不需 ATP/NADPH）。因此 3-C 積聚上升，5-C 被消耗下降。'
    },
    {
      id: 'm78',
      topic: 'Photo & Resp',
      q: 'Which statement about photosynthesis practicals and reactions is CORRECT?',
      opts: [
        'Light energy and chlorophyll are the raw materials of photosynthesis.',
        'In Practical 21.7, dilute sodium hydrogencarbonate solution is added to absorb carbon dioxide from the water.',
        'Boiling a leaf in hot alcohol inside a hot water bath with the Bunsen burner turned off decolourises the leaf by dissolving chlorophyll.',
        'The Calvin cycle is called the dark reaction because it can only occur in complete darkness.'
      ],
      ans: 2,
      exp: '熱酒精水浴（必須關掉本生燈，因酒精易燃）可溶解葉綠素令葉片脫色（decolourise），免遮蓋碘液顏色變化。光能與葉綠素是必要條件（necessary conditions），只有二氧化碳和水才是原料（raw materials）；碳酸氫鈉溶液供應 CO₂；卡爾文循環不直接需光，在光照下照常進行。'
    },

    // Ch 22 (m79–m80)
    {
      id: 'm79',
      topic: 'Photo & Resp',
      q: 'Liver cells are separated into isolated mitochondria and cytosol (cytoplasm without organelles). Cyanide (an inhibitor of the electron transport chain) is added to both fractions. Which outcome is expected when pyruvate is supplied to mitochondria and glucose is supplied to cytosol?',
      opts: [
        'Mitochondria produce CO₂ normally, while cytosol stops producing lactic acid.',
        'Mitochondria stop producing CO₂ (because NAD cannot be regenerated when ETC is blocked), while cytosol still produces lactic acid.',
        'Both mitochondria and cytosol produce CO₂ and ethanol.',
        'Neither fraction shows any chemical reaction because cyanide inhibits glycolysis.'
      ],
      ans: 1,
      exp: '細胞分離經典題！氰化物（cyanide）抑制線粒體內膜的電子傳遞鏈（ETC），令 NADH/FADH 無法氧化再生 NAD/FAD，因此線粒體內的連接反應與克雷伯氏循環停頓，不再釋放 CO₂。細胞質液（cytosol）中的糖酵解及乳酸發酵不涉及 ETC，故加入葡萄糖與氰化物後仍能產生乳酸。'
    },
    {
      id: 'm80',
      topic: 'Photo & Resp',
      q: 'Live mealworms are placed on a wire gauze above KOH solution in a sealed boiling tube connected to a capillary tube containing a coloured water droplet (kept in a constant-temperature water bath). Why does the droplet move towards the mealworms?',
      opts: [
        'Aerobic respiration consumes O₂ and releases CO₂; KOH absorbs the CO₂, decreasing total gas volume and air pressure inside below atmospheric pressure.',
        'Heat released by the mealworms expands the air inside, pulling the droplet inwards.',
        'KOH releases O₂ into the tube, causing water to move by osmosis.',
        'Mealworms carry out anaerobic respiration, absorbing CO₂ directly from the air.'
      ],
      ans: 0,
      exp: '呼吸計（respirometer）5 分標準邏輯鏈：麵包蟲進行需氧呼吸消耗 O₂ 並釋出 CO₂ → 釋出的 CO₂ 被 KOH（CO₂ 吸收劑）吸收 → 管內氣體總體積減少 → 管內氣壓下降並低於大氣壓 → 較高的外在氣壓將液滴推向麵包蟲方向（反映 O₂ 消耗速率）。'
    }
  ],

  structuredQs: [
    // Ch 04 (sq33)
    {
      id: 'sq33',
      topic: 'Core & Plants',
      marks: 4,
      q: 'A strip of red onion epidermis is immersed in concentrated sucrose solution for 15 minutes. Explain why the cells become plasmolysed and identify the substance occupying the space between the cell wall and the cell membrane. (4 marks)',
      zh: '解釋紅洋蔥表皮細胞浸於濃蔗糖溶液 15 分鐘後出現質壁分離的原因，並指出細胞壁與細胞膜之間的物質。',
      hint: 'Lower water potential outside → net water movement out by osmosis across differentially permeable membrane → vacuole/cytoplasm shrink, cell membrane detaches from cell wall (flaccid) → external sucrose solution fills gap because cell wall is fully permeable.',
      model: 'The concentrated sucrose solution has a lower water potential than the cytoplasm/cell sap of the red onion cells (hypertonic to the cells). Therefore, there is a net movement of water molecules out of the cells by osmosis across the differentially permeable cell membrane. The vacuole and cytoplasm shrink, pulling the cell membrane away (detached) from the cell wall (plasmolysis) so the cells become flaccid. The space between the cell wall and cell membrane is filled with the external concentrated sucrose solution because the cell wall is fully permeable.',
      keywords: [
        { label: 'lower water potential outside / hypertonic to cell', alts: ['lower water potential', 'hypertonic'] },
        { label: 'net movement of water out by osmosis across differentially permeable membrane', alts: ['net movement of water', 'by osmosis', 'differentially permeable'] },
        { label: 'vacuole/cytoplasm shrinks → cell membrane detaches from cell wall (flaccid)', alts: ['detaches from the cell wall', 'pulls away from the cell wall', 'cell membrane away', 'flaccid'] },
        { label: 'external sucrose solution fills gap because cell wall is fully permeable', alts: ['sucrose solution', 'fully permeable', 'freely permeable'] }
      ]
    },

    // Ch 05 (sq34)
    {
      id: 'sq34',
      topic: 'Core & Plants',
      marks: 4,
      q: 'An enzyme with an optimum temperature of 40°C is heated to 100°C and then cooled back to 40°C, while a second identical sample is kept at 0°C and then warmed to 40°C. Explain the difference in their enzymatic activity after returning to 40°C. (4 marks)',
      zh: '解釋為何將最適溫度為 40°C 的酶加熱至 100°C 再降回 40°C 不會恢復活性，而 0°C 回溫至 40°C 卻可恢復活性。',
      hint: '100°C: denatured → 3D conformation/active site changes → substrate cannot bind/form enzyme-substrate complex → irreversible. 0°C: inactive only (low kinetic energy, active site unchanged) → reversible upon warming.',
      model: 'At 100°C, the enzyme is denatured; its 3D conformation and the shape of its active site are altered so the complementary substrate can no longer bind to form an enzyme-substrate complex. Because denaturation is irreversible, cooling back to 40°C does not restore activity. In contrast, at 0°C the enzyme is only inactive due to low kinetic energy and low collision frequency, while its active site remains unchanged; this is reversible, so warming to 40°C restores kinetic energy and enzyme activity.',
      keywords: [
        { label: 'denatured at 100°C → active site shape/3D conformation changes', alts: ['denatured', 'shape of its active site', 'active site changes', 'conformation'] },
        { label: 'substrate cannot bind / no enzyme-substrate complex; irreversible', alts: ['enzyme-substrate complex', 'irreversible', 'cannot bind'] },
        { label: 'at 0°C enzyme is only inactive (low kinetic energy), active site unchanged', alts: ['inactive', 'kinetic energy', 'unchanged'] },
        { label: 'reversible → activity restored upon warming to 40°C', alts: ['reversible', 'restores', 'regains'] }
      ]
    },

    // Ch 07 (sq35)
    {
      id: 'sq35',
      topic: 'Digestion & Circulation',
      marks: 4,
      q: 'A patient has a gallstone completely blocking the bile duct, while the pancreatic duct remains open. Explain why bile normally aids lipid digestion despite containing no enzymes, and predict TWO changes in the patient\'s faeces. (4 marks)',
      zh: '病人膽管被膽石完全阻塞（胰管暢通）。解釋膽汁雖無酶但如何協助脂質消化，並預測糞便的兩項變化。',
      hint: 'Bile salts emulsify lipids into small oil droplets → ↑ SA:V for pancreatic lipase; NaHCO₃ neutralises acidic chyme for alkaline optimum pH; faeces become fatty (poor lipid digestion/absorption) and pale-coloured (lack of bile pigments).',
      model: 'Bile salts emulsify large lipid globules into small oil droplets (physical digestion), increasing the surface area to volume ratio for pancreatic lipase to act on faster. Sodium hydrogencarbonate in bile also neutralises acidic chyme to provide an alkaline optimum pH for lipase. With the bile duct blocked, less lipid is digested and absorbed, resulting in fatty (greasy) faeces; without bile pigments entering the duodenum, the faeces also become pale-coloured.',
      keywords: [
        { label: 'bile salts emulsify lipids into small oil droplets', alts: ['emulsify', 'emulsification', 'small oil droplets', 'bile salts'] },
        { label: 'increases surface area to volume ratio for lipase', alts: ['surface area', 'sa:v', 'lipase'] },
        { label: 'alkaline medium / neutralises acidic chyme (or fatty faeces from poor digestion)', alts: ['alkaline', 'neutralises', 'fatty', 'greasy'] },
        { label: 'pale-coloured faeces due to lack of bile pigments', alts: ['pale', 'bile pigments', 'colourless'] }
      ]
    },

    // Ch 08 (sq36)
    {
      id: 'sq36',
      topic: 'Core & Plants',
      marks: 5,
      q: 'Describe the mechanism of inhalation in humans. (5 marks)',
      zh: '描述人類吸氣（Inhalation）的機制。',
      hint: '5-step causal chain: intercostal muscles contract (ribs up & out) + diaphragm muscles contract (flattens) → thoracic & lung volume increases → lung air pressure drops below atmospheric pressure → air forced into lungs.',
      model: 'During inhalation, the intercostal muscles contract, pulling the rib cage upwards and outwards. Simultaneously, the diaphragm muscles contract, causing the dome-shaped diaphragm to become flattened. As a result, the volume of the thoracic cavity and the lungs increases. The air pressure inside the lungs decreases and becomes lower than the atmospheric pressure. Consequently, air is forced into the lungs from the atmosphere.',
      keywords: [
        { label: 'intercostal muscles contract → rib cage moves upwards and outwards', alts: ['intercostal muscles contract', 'upwards and outwards'] },
        { label: 'diaphragm muscles contract → diaphragm flattens', alts: ['diaphragm muscles contract', 'flattened', 'flattens'] },
        { label: 'volume of thoracic cavity and lungs increases', alts: ['volume of the thoracic cavity', 'thoracic volume increases', 'lung volume increases', 'volume increases'] },
        { label: 'air pressure inside lungs decreases below atmospheric pressure', alts: ['lower than the atmospheric pressure', 'below atmospheric pressure', 'pressure decreases'] },
        { label: 'air is forced / rushes into the lungs', alts: ['air is forced into', 'air rushes into', 'enters the lungs'] }
      ]
    },

    // Ch 09 (sq37)
    {
      id: 'sq37',
      topic: 'Digestion & Circulation',
      marks: 4,
      q: 'A patient with severe protein deficiency has an abnormally low plasma protein concentration in the blood. Explain how tissue fluid is normally formed and returned to blood, and why this patient develops oedema. (4 marks)',
      zh: '解釋組織液正常如何形成及回流血液，並從水勢角度解釋血漿蛋白過低為何導致水腫。',
      hint: 'Arterial end: high hydrostatic pressure forces plasma out (plasma proteins stay in blood). Venous end: retained plasma proteins lower blood water potential → water returns by osmosis. Low plasma proteins → higher blood water potential → less water returns by osmosis → tissue fluid accumulates (oedema).',
      model: 'At the arterial end of a capillary, high hydrostatic pressure forces water and small plasma components out across the differentially permeable capillary wall to form tissue fluid, while large plasma proteins remain in the blood. Normally, retained plasma proteins make the blood water potential at the venous end lower than that of tissue fluid, drawing water back into the capillary by osmosis. When plasma protein concentration is abnormally low, the blood water potential is higher (less negative) than normal, so less water returns by osmosis and excess tissue fluid accumulates in intercellular spaces, causing oedema.',
      keywords: [
        { label: 'arterial end high hydrostatic pressure forces plasma out', alts: ['hydrostatic pressure', 'arterial end', 'forces'] },
        { label: 'plasma proteins retained → normally lower blood water potential at venous end', alts: ['plasma proteins', 'lower water potential', 'venous end'] },
        { label: 'water normally returns by osmosis', alts: ['by osmosis', 'drawn back', 'returns'] },
        { label: 'low plasma protein → higher blood water potential → less osmotic return → accumulation / oedema', alts: ['higher water potential', 'less water returns', 'accumulates', 'oedema'] }
      ]
    },

    // Ch 11 (sq38)
    {
      id: 'sq38',
      topic: 'Core & Plants',
      marks: 4,
      q: 'A complete ring of bark is removed from the stem of a woody plant. After three weeks, the leaves above the ring remain green and turgid, whereas the stem swells above the ring and shrinks below it. Explain these observations. (4 marks)',
      zh: '木本植物環剝樹皮三週後，上方葉片保持翠綠堅挺，但環剝處上方莖膨大而下方萎縮。解釋這些現象。',
      hint: 'Bark removal removes outer phloem but leaves inner xylem intact → water & minerals still ascend via xylem (leaves turgid & photosynthesise) → downward translocation of organic nutrients/sucrose blocked → accumulates above ring (cell division/swelling), while tissues below starve and shrink.',
      model: 'Removing the outer bark removes the phloem while leaving the inner xylem intact. Water and minerals are still transported upwards through the xylem to the leaves, so the leaves remain turgid and continue carrying out photosynthesis to produce organic nutrients. However, downward translocation of organic nutrients (sucrose) through the phloem is blocked at the cut end, causing accumulation of organic nutrients above the ring which stimulates cell division and swelling. Tissues below the ring receive no organic nutrients from the leaves and therefore shrink.',
      keywords: [
        { label: 'removes phloem while leaving xylem intact', alts: ['removes the phloem', 'phloem is removed', 'xylem intact'] },
        { label: 'water and minerals still transported upwards in xylem → leaves stay turgid', alts: ['water and minerals', 'upwards through the xylem', 'turgid'] },
        { label: 'downward translocation of organic nutrients blocked → accumulates above ring → swelling', alts: ['translocation', 'organic nutrients', 'accumulation', 'accumulates'] },
        { label: 'tissues below receive no organic nutrients → shrink', alts: ['below the ring', 'no organic nutrients', 'shrink', 'starve'] }
      ]
    },

    // Ch 14 (sq39)
    {
      id: 'sq39',
      topic: 'Core & Plants',
      marks: 4,
      q: 'Explain how an ovum released from an ovary is transported towards the uterus, and explain TWO ways seminal fluid increases the chance of fertilisation. (4 marks)',
      zh: '解釋排出的卵子如何運向子宮，並解釋精液如何從兩方面提高受精機會。',
      hint: 'Ovum collected by funnel-shaped opening of oviduct → propelled by beating cilia + rhythmic muscular contraction of oviduct. Seminal fluid: nutrients for sperms + liquid medium for swimming + slightly alkaline to neutralise acidic vaginal secretions.',
      model: 'Upon ovulation, the immotile ovum is collected by the funnel-shaped opening of the oviduct and propelled towards the uterus by the wave-like beating action of cilia on the ciliated epithelium and rhythmic contraction of the muscular wall of the oviduct. Seminal fluid increases the chance of fertilisation by providing a liquid medium for sperms to swim in (and nutrients to nourish sperms) and by being slightly alkaline, which neutralises the acidic vaginal secretions that would otherwise kill or inactivate sperms.',
      keywords: [
        { label: 'funnel-shaped opening of oviduct collects ovum', alts: ['funnel-shaped', 'funnel', 'oviduct'] },
        { label: 'beating cilia + rhythmic muscular contraction of oviduct wall', alts: ['cilia', 'muscular contraction', 'contraction of the muscular'] },
        { label: 'seminal fluid provides nutrients / liquid medium for swimming', alts: ['liquid medium', 'swim', 'nutrients', 'nourish'] },
        { label: 'slightly alkaline → neutralises acidic vaginal secretions', alts: ['alkaline', 'neutralises', 'acidic'] }
      ]
    },

    // Ch 15 (sq40)
    {
      id: 'sq40',
      topic: 'Core & Plants',
      marks: 4,
      q: 'In the region of differentiation of a plant root, undifferentiated cells specialise into xylem vessels and phloem sieve tubes. State FOUR structural differences between a mature xylem vessel and a mature phloem sieve tube and relate them to their transport functions. (4 marks)',
      zh: '指出成熟木質部導管與韌皮部篩管的四項結構差異，並聯繫其運輸功能。',
      hint: '1. Dead (no cytoplasm/membrane) vs living (for active translocation); 2. End walls disappear (continuous hollow tube) vs sieve plates with sieve pores; 3. Lignified cell walls (prevent collapse under negative pressure) vs non-lignified; 4. No companion cells vs supported by nucleated companion cells (sieve tubes lack nucleus to reduce resistance).',
      model: 'Xylem vessels become dead cells losing cytoplasm and cell membranes to allow unimpeded passive flow of water and minerals, whereas phloem sieve tubes remain living cells to carry out active translocation of organic nutrients. Adjacent xylem end walls disappear completely to form a continuous hollow tube, whereas sieve tube end walls form perforated sieve plates with sieve pores. Xylem cell walls are thickened with lignin to prevent collapse under the negative pressure of transpiration pull, whereas sieve tubes lack lignin. Sieve tubes lose their nucleus to reduce flow resistance and rely on adjacent nucleated companion cells, whereas dead xylem vessels have no companion cells.',
      keywords: [
        { label: 'xylem dead vs phloem sieve tube living', alts: ['dead', 'living'] },
        { label: 'xylem end walls disappear (hollow tube) vs sieve plates with pores', alts: ['end walls disappear', 'hollow tube', 'sieve plates', 'sieve pores'] },
        { label: 'xylem lignified (prevents collapse) vs phloem no lignin', alts: ['lignin', 'lignified', 'collapse'] },
        { label: 'sieve tube lacks nucleus (reduced resistance) + companion cells', alts: ['companion cell', 'no nucleus', 'lack a nucleus', 'reduce resistance'] }
      ]
    },

    // Ch 21 (sq41)
    {
      id: 'sq41',
      topic: 'Photo & Resp',
      marks: 4,
      q: 'Explain the functional interrelationship between the thylakoid membrane and the stroma of a chloroplast, and explain why the level of 3-C compound rises immediately when a photosynthesising plant is placed in darkness. (4 marks)',
      zh: '解釋葉綠體類囊體膜與基質的功能互補關係，並解釋突然置於黑暗中 3-C 化合物即時上升的原因。',
      hint: 'Thylakoid supplies ATP & NADPH to stroma for Calvin cycle; stroma returns ADP & NADP to thylakoid. In darkness: no ATP/NADPH → 3-C cannot be reduced to TP; meanwhile 5-C still fixes CO₂ to form 3-C → 3-C accumulates.',
      model: 'Photochemical reactions on the thylakoid membrane produce ATP and NADPH, which are supplied to the stroma to drive the Calvin cycle (carbon fixation). In return, the stroma regenerates ADP and NADP, which return to the thylakoid membrane for reuse. When light is switched off, ATP and NADPH are no longer produced, so the 3-C compound cannot be reduced to triose phosphate (TP). Meanwhile, the existing 5-C compound continues fixing carbon dioxide to form more 3-C compound (a step requiring no ATP or NADPH), causing the 3-C compound to accumulate.',
      keywords: [
        { label: 'thylakoid produces ATP & NADPH for stroma (Calvin cycle)', alts: ['atp and nadph', 'nadph', 'photochemical'] },
        { label: 'stroma returns ADP & NADP to thylakoid for reuse', alts: ['adp and nadp', 'adp', 'nadp'] },
        { label: 'in darkness no ATP/NADPH → 3-C cannot be reduced to TP', alts: ['cannot be reduced', 'cannot be converted to tp', 'triose phosphate', 'no atp'] },
        { label: '5-C compound still fixes CO₂ to form 3-C → accumulates', alts: ['5-c', 'fixes', 'accumulates', 'continues'] }
      ]
    },

    // Ch 22 (sq42)
    {
      id: 'sq42',
      topic: 'Photo & Resp',
      marks: 5,
      q: 'Live mealworms are placed on a wire gauze above KOH solution in a sealed respirometer connected to a U-tube manometer (control side contains dead sterilised mealworms and KOH). Explain why the coloured liquid rises in the arm connected to the live mealworms. (5 marks)',
      zh: '活麵包蟲置於含 KOH 溶液的密封呼吸計中（對照組為已消毒死蟲＋KOH）。解釋為何連接活蟲一側的液面上升。',
      hint: '5-step chain: live mealworms carry out aerobic respiration (consume O₂, release CO₂) → CO₂ absorbed by KOH → total gas volume decreases → internal air pressure drops below control flask pressure → higher pressure in control arm pushes liquid up towards live mealworms.',
      model: 'The live mealworms carry out aerobic respiration, consuming oxygen and releasing carbon dioxide. The carbon dioxide released is completely absorbed by the KOH solution. Consequently, the total volume of gas inside the experimental tube decreases. This causes the air pressure inside the experimental tube to decrease and become lower than the air pressure in the control tube. The higher air pressure on the control side therefore pushes the coloured liquid upwards in the arm connected to the live mealworms.',
      keywords: [
        { label: 'aerobic respiration consumes O₂ and releases CO₂', alts: ['aerobic respiration', 'consumes oxygen', 'takes in oxygen', 'releases carbon dioxide'] },
        { label: 'CO₂ released is absorbed by KOH solution', alts: ['absorbed by koh', 'absorbed by the koh', 'koh absorbs', 'absorbs carbon dioxide'] },
        { label: 'total volume of gas inside decreases', alts: ['volume of gas', 'total volume', 'volume decreases'] },
        { label: 'air pressure inside drops below control/atmospheric pressure', alts: ['lower than', 'pressure decreases', 'air pressure inside'] },
        { label: 'higher external/control pressure pushes liquid upwards', alts: ['pushes', 'liquid rises', 'upwards'] }
      ]
    }
  ],

  essays: [
    {
      id: 'es7',
      year: '5** Core Mastery Essay',
      title: 'From Starch Meal to Cellular ATP: Enzymatic Digestion, Ileum Absorption & Aerobic Respiration',
      zh: '由澱粉餐到細胞 ATP：酶消化、迴腸吸收與需氧呼吸的完整歷程（Ch 4+5+7+22 跨課整合）',
      paragraphs: [
        'Paragraph 1 — Physical & Enzymatic Digestion (Ch 5 + Ch 7): Chewing in the mouth increases surface area while salivary amylase (neutral optimum pH) catalyses the preliminary hydrolysis of starch into maltose by lowering activation energy via complementary active-site binding. After passing through the oesophagus by peristalsis (antagonistic circular and longitudinal muscles) and churning in the stomach, acidic chyme enters the duodenum, where sodium hydrogencarbonate in bile and pancreatic juice neutralises it to an alkaline optimum pH for pancreatic amylase (starch → maltose). Finally, maltase embedded in the epithelial cell membranes of ileum microvilli hydrolyses maltose into soluble glucose.',
        'Paragraph 2 — Absorption & Transport to Body Cells (Ch 4 + Ch 7 + Ch 9): In the long, folded ileum, numerous villi and microvilli provide a huge surface area and a one-cell-thick epithelium shortens diffusion distance. Glucose crosses the differentially permeable cell membrane into blood capillaries by diffusion (via carrier/channel proteins) and active transport (using specific carrier proteins and ATP from abundant epithelial mitochondria); solute uptake lowers blood water potential so water follows by osmosis. Glucose travels via the hepatic portal vein to the liver (excess stored as glycogen), then via the hepatic vein, vena cava, heart (double circulation), and aorta to body cells via tissue fluid.',
        'Paragraph 3 — Complete Oxidative Breakdown to ATP (Ch 22): Inside body cells, glucose undergoes glycolysis in the cytoplasm (no O₂ needed) to yield 2 pyruvate, net 2 ATP, and 2 NADH. In the presence of oxygen, pyruvate enters the mitochondrial matrix for the link reaction (decarboxylation & oxidation → acetyl-CoA, CO₂, NADH) and Krebs cycle (regenerating 4-C compound, releasing CO₂, ATP, NADH, FADH). Finally, oxidative phosphorylation on the folded inner membrane (cristae) oxidises NADH and FADH along the electron transport chain to synthesise large amounts of ATP, with oxygen acting as the final hydrogen and electron acceptor to form water.'
      ],
      connectors: ['Following physical mastication,', 'Once hydrolysed into soluble glucose,', 'Upon entering body cells,', 'In the final stage on the cristae,'],
      cmark: [
        'Continuous prose paragraphs tracing every step without skipping maltose → glucose',
        'Correctly specified salivary/pancreatic amylase vs membrane-bound maltase',
        'Paired structural adaptations of ileum villi + mitochondria cristae with functions',
        'Exact HKEAA terms: complementary active site, differentially permeable, hepatic portal vein, final hydrogen and electron acceptor'
      ]
    },
    {
      id: 'es8',
      year: '5** Core Mastery Essay',
      title: 'Passive vs Active Transport Across Membranes & Bulk Flow in Humans and Flowering Plants',
      zh: '跨膜被動與主動轉運及動植物體液輸送機制比較（Ch 4+8+9+11 跨課整合）',
      paragraphs: [
        'Paragraph 1 — Membrane Selectivity & Passive Processes (Ch 4 + Ch 8): The cell membrane is a differentially permeable phospholipid bilayer with interspersed proteins. Diffusion is the passive net movement of particles down a concentration gradient (no energy needed) and is the SOLE mechanism for gas exchange of oxygen and carbon dioxide across the one-cell-thick air sac and capillary walls (dissolved in a thin water film, steep gradient maintained by ventilation and dense capillaries). Osmosis is the passive net movement of water from higher to lower water potential across a differentially permeable membrane — driving water absorption in the ileum, root hair uptake, plant turgidity (support), and the return of ~90% of tissue fluid at the venous end of human capillaries due to retained plasma proteins.',
        'Paragraph 2 — Active Transport & Phloem Translocation (Ch 4 + Ch 7 + Ch 11): Active transport requires specific carrier proteins and energy from respiration (living cells only) to move substances against a concentration gradient (or increase uptake efficiency), such as mineral ion absorption by root hair cells and complete glucose/amino acid absorption in ileum villi. Similarly, translocation of organic nutrients (soluble, chemically inert sucrose and amino acids) in living phloem sieve tubes (lacking nuclei to reduce resistance, supported by companion cells) is an active, bidirectional process moving food upwards to buds or downwards to roots/storage organs.',
        'Paragraph 3 — Pressure-Driven Bulk Flow Contrast (Ch 8 + Ch 9 + Ch 11): Unlike diffusion/osmosis, bulk flow moves fluids down pressure gradients. In humans, ventricular contraction creates high hydrostatic pressure at the arterial end of capillaries to force plasma out as tissue fluid (excluding RBCs, platelets, and plasma proteins), while intercostal and diaphragm muscle contractions alter thoracic volume and lung air pressure for ventilation. In plants, passive unidirectional water and mineral transport in dead, lignified xylem vessels (lignin prevents collapse) is driven upwards by negative pressure from transpiration pull.'
      ],
      connectors: ['In contrast to passive diffusion,', 'Whereas passive transport can occur in non-living membranes,', 'Distinct from transmembrane transport,', 'Collectively, these mechanisms ensure that'],
      cmark: [
        'Clear distinction between diffusion, osmosis, active transport, and pressure-driven bulk flow',
        'Explicitly noted gases move ONLY by diffusion and tissue fluid forms by hydrostatic pressure (not osmosis)',
        'Contrasted dead lignified xylem (unidirectional, passive) with living phloem sieve tubes (bidirectional, active)',
        'Zero confusion between cell wall (fully permeable) and cell membrane (differentially permeable)'
      ]
    },
    {
      id: 'es9',
      year: '5** Core Mastery Essay',
      title: 'Photosynthesis & Aerobic Respiration: Biochemical Coupling, Dry Mass & Ecosystem Energy Flow',
      zh: '光合作用與需氧呼吸：生化偶聯、植物乾重變化與生態能量流動（Ch 11+15+21+22 跨課整合）',
      paragraphs: [
        'Paragraph 1 — Anabolic Energy Capture in Chloroplasts (Ch 21): Photosynthesis is an anabolic process in chlorophyll-containing cells converting light energy into chemical energy. On the thylakoid membrane (stacked into grana for large surface area), chlorophyll absorbs light to excite electrons down an electron transport chain for photophosphorylation (ADP + Pi → ATP), while photolysis of water releases oxygen gas, replaces lost electrons, and reduces NADP to NADPH. In the stroma, the Calvin cycle fixes CO₂ onto a 5-C compound to form a 3-C compound, which is reduced using ATP and NADPH into triose phosphate (TP) — regenerating the 5-C compound and forming glucose (stored as insoluble starch that does not affect water potential, translocated as inert sucrose, or combined with nitrates to form amino acids and proteins).',
        'Paragraph 2 — Catabolic Energy Release in Cytoplasm & Mitochondria (Ch 22): Aerobic respiration is a catabolic, oxidative, step-by-step enzyme-controlled process occurring continuously in all living cells. Glucose is split via glycolysis in the cytoplasm (through TP to pyruvate, net 2 ATP, 2 NADH), followed by the link reaction and Krebs cycle in the mitochondrial matrix (releasing CO₂, NADH, FADH, ATP) and oxidative phosphorylation along electron carriers on the folded cristae, where oxygen serves as the final hydrogen and electron acceptor forming water and maximising ATP yield (with remaining energy released as heat).',
        'Paragraph 3 — Dry Mass Dynamics & Ecosystem Interdependence (Ch 15 + Ch 21 + Ch 22): The balance between the two processes governs plant growth (dry mass = organic matter). During early seed germination without green leaves (or below the light compensation point), respiration exceeds photosynthesis, causing a net loss of organic matter; once green leaves unfold in bright light above the compensation point (especially in sun plants with thick palisade mesophyll), photosynthesis exceeds respiration, yielding net gain of organic matter. At the ecosystem level, materials (CO₂, H₂O, O₂, organic food) are recycled between both pathways, whereas energy flow is strictly one-way (sunlight → chemical energy → ATP → heat lost), requiring continuous solar input.'
      ],
      connectors: ['Operating in the opposite metabolic direction,', 'Bridging both pathways,', 'At the whole-organism and ecosystem levels,', 'Consequently, while matter is recycled,'],
      cmark: [
        'Accurately paired NADP/NADPH (photosynthesis) vs NAD/FAD (respiration) without confusion',
        'Linked both organelle ultrastructures (grana/stroma vs cristae/matrix) to their exact stages',
        'Connected compensation point and germinating seedling dry mass curve to net organic matter gain/loss',
        'Explicitly contrasted cyclic recycling of matter with one-way flow of energy'
      ]
    }
  ],

  traps: [
    {
      id: 't36',
      cat: 'Osmosis',
      bad: '"Water molecules osmosis out, and the water potential of the potato is 0.35 M."',
      good: '"Water molecules **move out by osmosis**; the potato\'s water potential is **equal to the water potential of 0.35 M sucrose solution**."',
      why: 'Osmosis is a NOUN (never a verb), and M (molarity) is a concentration unit, NOT a water potential unit!'
    },
    {
      id: 't37',
      cat: 'Osmosis',
      bad: '"The gap in a plasmolysed cell contains air, and potato strips left in air lose water by osmosis."',
      good: '"The gap is filled with **external sucrose solution** (cell wall is **fully permeable**); water loss to air is **evaporation**."',
      why: 'Osmosis requires aqueous solution on both sides of a differentially permeable membrane.'
    },
    {
      id: 't38',
      cat: 'Enzymes',
      bad: '"The enzyme reacts with its complimentary substrate at optimum PH."',
      good: '"The enzyme **catalyses** the breakdown of its **complementary** substrate at optimum **pH**."',
      why: 'Enzymes are chemically unchanged catalysts (write above arrow); spell complementary (-PLE-) and pH (small p, capital H).'
    },
    {
      id: 't39',
      cat: 'Enzymes',
      bad: '"At optimum temperature the rate is higher; mix sucrose and invertase first, then add buffer."',
      good: '"At optimum temperature the rate is **highest / maximum**; always **add buffer BEFORE** mixing enzyme and substrate (or equilibrate temp separately)."',
      why: 'Mixing before equilibrating temp/pH allows premature reaction under uncontrolled conditions, invalidating the fair test.'
    },
    {
      id: 't40',
      cat: 'Digestion',
      bad: '"Salivary amylase digests starch into glucose; gall bladder secretes bile, so boiled bile is denatured."',
      good: '"Salivary amylase hydrolyses starch into **maltose**; **liver produces** bile (**gall bladder stores & releases** it), and bile has **no enzymes** so boiled bile still emulsifies lipids."',
      why: 'Three classic Ch 7 traps in one! Maltase on intestinal epithelial membranes converts maltose to glucose.'
    },
    {
      id: 't41',
      cat: 'Digestion',
      bad: '"Villi have a one-cell-thick cell wall; passing out faeces is excretion."',
      good: '"Villi have a **one-cell-thick epithelium** (animal cells lack cell walls); faeces = **egestion** (undigested), while urea & bile pigments = **excretion** (**metabolic waste**)."',
      why: 'HKEAA strictly penalises "cell wall" in animal structures and mixing egestion with excretion.'
    },
    {
      id: 't42',
      cat: 'Gas Exchange',
      bad: '"Cilia trap dust; lungs contract so air diffuses into the lungs."',
      good: '"**Mucus** traps dust and **cilia sweep mucus**; **intercostal & diaphragm muscles** change thoracic **volume** FIRST → **pressure gradient** forces air in/out."',
      why: 'Lungs contain no muscle, and ventilation is pressure-driven bulk flow (diffusion only occurs at air sacs & body cells).'
    },
    {
      id: 't43',
      cat: 'Gas Exchange',
      bad: '"CO₂ has the largest proportion in exhaled air; a rising curve on a lung air pressure graph means inhalation."',
      good: '"**Nitrogen (78%)** is largest in both (CO₂ has the **greatest increase**); on a pressure graph, **below atm = inhalation**, **above atm = exhalation**."',
      why: 'Never read a pressure graph like a volume graph, and write "water vapour" (not "water") for exhaled air.'
    },
    {
      id: 't44',
      cat: 'Circulation',
      bad: '"In systematic circulation, tissue fluid forms by osmosis and O₂ only leaves at the arterial end."',
      good: '"In **systemic circulation**, tissue fluid forms by **high hydrostatic pressure**; **material exchange** occurs along the **entire length of the capillary**."',
      why: 'Only tissue fluid formation (arterial end) and return (venous end) are end-specific; diffusion occurs everywhere a gradient exists.'
    },
    {
      id: 't45',
      cat: 'Circulation',
      bad: '"The renal vein has zero urea; all white blood cells enter tissue fluid; tissue fluid has low blood pressure."',
      good: '"Renal vein has the **lowest** urea (NOT zero); only **phagocytes** squeeze out via **amoeboid movement**; write **pressure of tissue fluid**."',
      why: 'Kidneys remove some (not all) urea, and tissue fluid is not blood so never call its pressure "blood pressure".'
    },
    {
      id: 't46',
      cat: 'Plants',
      bad: '"Xylem carries out translocation of water only."',
      good: '"Xylem carries out **transport of water and minerals**; **translocation** refers ONLY to **organic nutrients** in **phloem**."',
      why: 'Bark ringing + radioactive ³²P proves minerals travel in xylem; "translocation" is strictly reserved for phloem.'
    },
    {
      id: 't47',
      cat: 'Plants',
      bad: '"Phloem sieve tubes have a nucleus because they are living, and they transport glucose/starch."',
      good: '"**Sieve tubes have NO nucleus** (to reduce resistance; **companion cells** have a nucleus) and translocate soluble, inert **sucrose** (and amino acids)."',
      why: 'Starch is insoluble (for storage only) and glucose is too reactive to translocate efficiently.'
    },
    {
      id: 't48',
      cat: 'Repro & Growth',
      bad: '"The uterine wall breaks down during menstruation, and ovulation occurs at the maximum thickness peak."',
      good: '"Only the **uterine lining** breaks down; **Day 1** = start of menstruation; **ovulation** (~Day 14 / +9 days after end) occurs while the lining is **still thickening**."',
      why: 'Lining continues thickening AFTER ovulation (Days 15–28) to prepare for implantation.'
    },
    {
      id: 't49',
      cat: 'Repro & Growth',
      bad: '"Sperms are stored in the seminal vesicle/prostate gland; deceleration phase means population shrinks."',
      good: '"Sperms are stored in the **epididymis** (glands only **add secretions**); in **deceleration phase**, growth slows but remains **positive** (**growth rate > death rate**)."',
      why: 'Deceleration means positive but decreasing slope — NOT negative growth.'
    },
    {
      id: 't50',
      cat: 'Repro & Growth',
      bad: '"Secondary growth occurs in the region of cell division of herbaceous and woody plants."',
      good: '"Secondary growth occurs via **vascular cambium** in the **region of differentiation** of **woody plants only**."',
      why: 'Vascular bundles (containing vascular cambium) only exist after differentiation, and herbaceous stems never form wood.'
    },
    {
      id: 't51',
      cat: 'Photo & Resp',
      bad: '"Light and chlorophyll are raw materials; 3-C reduces TP; nitrate is converted to amino acids."',
      good: '"Only **CO₂ & water** are raw materials (light/chlorophyll = **necessary conditions**); **3-C is reduced to TP**; **nitrate combines with photosynthetic intermediates**."',
      why: 'Watch voice ("is reduced to") and verb ("combines with", since nitrate has no carbon skeleton!).'
    },
    {
      id: 't52',
      cat: 'Photo & Resp',
      bad: '"Photochemical reactions produce NADH, and dark reactions happen only at night."',
      good: '"Photochemical reactions produce **NADPH** (**P = Photosynthesis**); the Calvin cycle does **not require light directly** (runs in light, stops soon in dark when ATP/NADPH run out)."',
      why: 'Never mix NADPH (photosynthesis) with NADH (respiration), or treat "dark reaction" as "night-only".'
    },
    {
      id: 't53',
      cat: 'Photo & Resp',
      bad: '"Skeletal muscles switch to anaerobic respiration; cardiac muscle makes lactic acid; KOH is a CO₂ indicator."',
      good: '"Skeletal muscles run anaerobic **IN ADDITION TO** aerobic (never **cardiac muscle**); **KOH** absorbs CO₂, **hydrogencarbonate indicator** detects CO₂, **NaHCO₃** provides CO₂."',
      why: 'Only yeast switches to anaerobic when O₂ is absent; always give initial → final indicator colour (e.g. red → yellow).'
    }
  ],

  feynman: [
    {
      id: 'fy13',
      title: 'Why Boiled Bile Still Aids Digestion While Boiled Pepsin Fails',
      zh: '用自己說話解釋：點解煲滾咗嘅膽汁仲幫到消化，但煲滾咗嘅胃蛋白酶會失效？',
      prompt: 'Teach a classmate why boiling destroys pepsin\'s ability to shrink an egg white cube, yet boiling bile salt solution has zero effect on its ability to emulsify vegetable oil.',
      links: [
        { label: 'Pepsin is a protein enzyme → boiling denatures it (irreversible active site change)', alts: ['protein', 'denatur', 'active site', 'irreversible'] },
        { label: 'Substrate cannot bind / no enzyme-substrate complex → egg white stays insoluble', alts: ['enzyme-substrate', 'cannot bind', 'complementary', 'insoluble'] },
        { label: 'Bile contains NO digestive enzymes (bile salts are non-enzymatic, not denatured by heat)', alts: ['no enzymes', 'no digestive enzymes', 'not an enzyme', 'not denatured'] },
        { label: 'Boiled bile salts still emulsify lipids into small oil droplets (physical digestion)', alts: ['emulsif', 'oil droplets', 'physical digestion'] },
        { label: 'Increases surface area to volume ratio for faster pancreatic lipase action', alts: ['surface area', 'sa:v', 'lipase'] }
      ],
      model: 'Pepsin is a protein enzyme, so boiling denatures it irreversibly — altering its 3D conformation and active site shape so egg white protein can no longer bind to form an enzyme-substrate complex and stays insoluble. In contrast, bile contains no digestive enzymes; bile salts are not denatured by boiling and still physically emulsify large lipid globules into small oil droplets, increasing the surface area to volume ratio for faster chemical digestion by pancreatic lipase.'
    },
    {
      id: 'fy14',
      title: 'Capillary Pressure vs Osmosis: Tissue Fluid & Oedema',
      zh: '解釋微血管點樣用靜水壓「逼出」組織液，又點樣靠水勢「吸返」90% 防止水腫',
      prompt: 'Explain in simple causal steps how tissue fluid forms at the arterial end, how most of it returns at the venous end, what happens to the rest, and why low plasma protein causes oedema.',
      links: [
        { label: 'Arterial end: high hydrostatic pressure forces plasma components out across capillary wall', alts: ['hydrostatic pressure', 'arterial end', 'forces'] },
        { label: 'RBCs, platelets & plasma proteins are too large and stay inside capillary', alts: ['plasma proteins', 'too large', 'remain'] },
        { label: 'Venous end: retained plasma proteins make blood water potential lower than tissue fluid', alts: ['water potential', 'venous end', 'lower'] },
        { label: '~90% returns to blood by osmosis; remaining ~10% enters blind-ended lymph capillaries', alts: ['osmosis', 'lymph', 'blind-ended'] },
        { label: 'Low plasma proteins → higher blood water potential → less osmotic return → oedema', alts: ['oedema', 'accumulat', 'less water'] }
      ],
      model: 'At the arterial end of a capillary, high hydrostatic pressure forces water and small soluble plasma components out across the differentially permeable capillary wall to form tissue fluid, while large plasma proteins, RBCs, and platelets stay inside. Because plasma proteins remain in the blood, the blood water potential at the venous end is lower than that of tissue fluid, drawing about 90% of the water back into the capillary by osmosis; the remaining 10% drains into blind-ended lymph capillaries as lymph. If plasma protein levels drop, blood water potential becomes less negative (higher), so less water returns by osmosis and excess tissue fluid accumulates, causing oedema.'
    },
    {
      id: 'fy15',
      title: 'Bark Ringing Paradox: Green Leaves Above, Swollen Stem Above, Starving Roots Below',
      zh: '用自己說話解釋：點解環剝樹皮後上面啲葉仲生勾勾，但切口上方會腫、下方會縮？',
      prompt: 'Explain to a friend what tissues are removed vs left behind during bark ringing of a woody tree, and trace both water/minerals and sucrose to explain every observation.',
      links: [
        { label: 'Outer bark contains secondary phloem (removed), while inner wood is xylem (intact)', alts: ['phloem', 'xylem', 'intact', 'wood'] },
        { label: 'Water & minerals still travel upwards passively in dead lignified xylem (transpiration pull)', alts: ['water and minerals', 'upwards', 'transpiration pull', 'ligni'] },
        { label: 'Leaves stay turgid and keep photosynthesising to produce organic nutrients (sucrose)', alts: ['turgid', 'photosynthes', 'sucrose', 'organic nutrients'] },
        { label: 'Downward active translocation in phloem is blocked → nutrients accumulate above ring → swelling', alts: ['translocation', 'blocked', 'accumulat', 'swell'] },
        { label: 'Tissues/roots below ring receive no organic nutrients → shrink and eventually die', alts: ['below', 'no organic', 'shrink', 'starve'] }
      ],
      model: 'In a woody stem, secondary phloem lies in the outer bark while secondary xylem forms the hard central wood. Removing a ring of bark removes the phloem but leaves the dead, lignified xylem vessels intact, so water and minerals still travel upwards passively by transpiration pull; leaves stay turgid and continue photosynthesising. However, downward active translocation of organic nutrients (inert sucrose) in the phloem is blocked at the cut, causing nutrients to accumulate above the ring and stimulate cell division and swelling, while tissues below the ring receive no organic food and shrink.'
    },
    {
      id: 'fy16',
      title: 'Why No Oxygen Stops the Krebs Cycle & Why Slow Jogging Beats Sitting After a Sprint',
      zh: '解釋缺氧點解會令克雷伯氏循環停頓，同埋衝完 100 米點解慢跑散乳酸快過坐低',
      prompt: 'Explain why the link reaction and Krebs cycle halt without O₂ (even though neither uses O₂ directly), what skeletal muscles do during a 100 m sprint, and why slow jogging clears lactic acid faster.',
      links: [
        { label: 'O₂ is the final hydrogen and electron acceptor in oxidative phosphorylation (ETC)', alts: ['final', 'acceptor', 'electron transport', 'oxidative phosphorylation'] },
        { label: 'Without O₂, NADH & FADH cannot be oxidised to regenerate NAD & FAD → link & Krebs stop', alts: ['regenerate', 'nad', 'fad', 'krebs'] },
        { label: 'Skeletal muscles run lactic acid fermentation IN ADDITION TO aerobic respiration to regenerate NAD for glycolysis', alts: ['in addition', 'lactic acid', 'glycolysis', 'skeletal'] },
        { label: 'Panting after sprint supplies extra O₂ to repay oxygen debt (liver breaks down lactic acid)', alts: ['oxygen debt', 'panting', 'liver'] },
        { label: 'Slow jogging maintains higher heart/breathing rate and squeezes veins → faster venous return & O₂ delivery', alts: ['venous return', 'squeeze', 'veins', 'heartbeat', 'blood flow'] }
      ],
      model: 'Oxygen is the final hydrogen and electron acceptor at the end of the electron transport chain on the cristae. Without oxygen, oxidative phosphorylation stops, so NADH and FADH cannot be oxidised back to regenerate NAD and FAD; without NAD and FAD, the link reaction and Krebs cycle immediately halt. During a 100 m sprint, skeletal muscles perform lactic acid fermentation in addition to aerobic respiration so pyruvate reduces using NADH to regenerate NAD for glycolysis (2 ATP), building up lactic acid and an oxygen debt. After the sprint, panting supplies extra oxygen so the liver can oxidise lactic acid or convert it to glycogen; slow jogging clears lactic acid faster than sitting because it keeps heart rate and breathing rate higher and contracting leg muscles squeeze veins to speed venous return to the liver.'
    }
  ]
};
