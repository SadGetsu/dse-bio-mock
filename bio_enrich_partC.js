// BioQuest DSE — 5** HKDSE Biology Enrichment Data Module (Part C: Ch 10, Ch 20, Ch 35)
// Strictly HKDSE Biology EMI Syllabus (Compulsory + Elective E1) & HKEAA Marking Scheme
window.BIO_ENRICH_C = {
  flashcards: [
    // === Ch 10: Nutrition and Gas Exchange in Plants (f214–f216) ===
    {
      id: 'f214',
      deck: 'Plants, Gas & Ecology',
      q: 'State the functions and deficiency symptoms of the 4 core major minerals (N, P, Mg, K) in plants, and explain the key precautions in the mineral deficiency conical flask practical.',
      zh: '講出植物 4 種核心主要礦物質（N、P、Mg、K）嘅功能同缺乏症狀，並解釋礦物質缺乏錐形瓶實驗嘅關鍵注意事項。',
      a: '1. **Nitrogen (N)**: synthesises **amino acids / proteins**, **nucleic acids**, and **chlorophyll** → deficiency: **poor growth** and **yellowing of leaves (chlorosis)**.\n2. **Phosphorus (P)**: synthesises **nucleic acids**, **ATP**, and **phospholipids** in **cell membranes** → deficiency: **poor growth** (especially **poor root growth**) and **purple patches** on leaves.\n3. **Magnesium (Mg)**: essential component of **chlorophyll** → deficiency: **poor growth** and **yellowing of leaves (chlorosis)**.\n4. **Potassium (K)**: promotes **photosynthesis** and **transport of substances** → deficiency: **poor growth** and **curled leaves** with **dead / brown edges**.\n5. **Practical precautions**: **Complete nutrient solution** serves as the **control setup**; **young, healthy seedlings** have minimal mineral reserves and show newly developed symptoms; **aluminium foil** **excludes light** to prevent growth of **algae** (which compete for minerals and coat roots); **pumping air** supplies **dissolved oxygen** for root **respiration** to release **energy** for **active transport**; using **several seedlings** per flask increases **reliability**.',
      hook: '四礦速記：N（蛋白/DNA/葉綠素→黃葉）、P（DNA/ATP/磷脂→紫斑＋根差）、Mg（葉綠素→黃葉）、K（光合＋運輸→捲葉枯邊）。實驗必背：錫紙防藻搶礦、打氣供氧做 active transport！',
      trap: '用多棵幼苗係增加「reliability（可靠性）」，唔係 accuracy！另外記得氮（N）同鎂（Mg）缺乏都會引起 chlorosis（黃葉）。'
    },
    {
      id: 'f215',
      deck: 'Plants, Gas & Ecology',
      q: 'Explain how water and mineral ions are absorbed by a dicot root, and list the key adaptive features of roots and root hair cells.',
      zh: '解釋雙子葉植物根部點樣吸收水分同礦物質離子，並列出根部與根毛細胞嘅主要適應特徵。',
      a: '1. **Water absorption**: Dissolved solutes in **cell sap** and **cytoplasm** lower the **water potential** of **root hair cells** below that of **soil water** → water enters across the **differentially permeable cell membrane** down the **water potential gradient** by **osmosis** → moves **inwards across the cortex from cell to cell** by **osmosis** into the central **xylem**, then upwards by **transpiration pull**.\n2. **Mineral absorption**: Normally absorbed **against the concentration gradient** by **active transport** (requiring **energy** from **respiration**); if soil mineral concentration exceeds root hair cells (e.g. after heavy fertiliser application), absorbed down the gradient by **diffusion**.\n3. **Adaptations**: **No waxy cuticle** on root **epidermis** (cuticle is **impermeable to water**); **one-cell-thick** epidermis with **thin cell walls** (**shortens diffusion distance**); **highly branched roots** and **numerous long, fine root hairs** (**increases surface area** and penetrates tiny **soil spaces**); **numerous mitochondria** supply energy for **active transport**.',
      hook: '水＝水勢差＋差異透性膜行 osmosis（細胞壁之間流動無穿膜則屬 diffusion）；礦＝通常逆濃度靠呼吸供能行 active transport。',
      trap: '「高度分支（highly branched）」係指整個根系（roots），單一 root hair cell 只有一條幼長延伸，並無分支！'
    },
    {
      id: 'f216',
      deck: 'Plants, Gas & Ecology',
      q: 'Explain the stomatal opening mechanism under light, gas exchange pathways in leaves/stems/roots, and how to calculate the actual (gross) rate of photosynthesis from a light intensity graph.',
      zh: '解釋光線下氣孔打開嘅機制、葉／莖／根嘅氣體交換途徑，以及點樣從光強度圖表計算真正（總）光合作用速率。',
      a: '1. **Stomatal opening**: **Guard cells** contain **chloroplasts** → carry out **photosynthesis** under light to produce soluble **glucose** → **water potential** decreases below neighbouring epidermal cells → water enters by **osmosis** → guard cells become **turgid** → their **thicker, less stretchable inner cell wall** causes them to **curve outwards** → **stoma opens**.\n2. **Gas exchange**: In leaves, CO2 **diffuses** through **stomata** into **substomatal air spaces**, **dissolves** in the thin **water film** on **spongy mesophyll** cells, and diffuses into cells. Herbaceous/young woody stems use **stomata**; **mature woody stems** use **lenticels** (pores lined with **loosely packed cork cells**); roots exchange gases across the entire **cuticle-free epidermis** (impaired in **waterlogged soil**).\n3. **Compensation point & Gross rate**: At the **compensation point**, **rate of photosynthesis = rate of respiration** → **no net gas exchange**. **Actual (gross) rate of photosynthesis = Net CO2 uptake rate + Rate of respiration** (magnitude of dark CO2 release at zero light).',
      hook: '保衛細胞開門五步：光合產糖 → 水勢跌 → osmosis 吸水變 turgid → 內壁厚外拉彎 → 氣孔開！記住「總光合＝淨吸收＋暗呼吸」。',
      trap: '補償點切忌寫「no gas exchange」，必寫「no net gas exchange」；讀圖計最大總光合速率時唔好漏加零光強下嘅呼吸速率！'
    },

    // === Ch 20: Ecology (f217–f219) ===
    {
      id: 'f217',
      deck: 'Plants, Gas & Ecology',
      q: 'Compare the 5 biotic relationships (with graph identifiers for predation vs competition) and contrast primary succession with secondary succession.',
      zh: '比較 5 種生物間關係（包括捕食與競爭曲線嘅辨認特徵），並比較原生演替同次生演替嘅異同。',
      a: '1. **Biotic relationships**: **Predation (`+ / -`)**: predator curve **lags behind** prey curve and has a **lower peak** (energy loss / higher prey reproductive rate). **Competition (`- / -`)**: both species reach a **lower maximum abundance / slower growth rate than when cultured separately**; **intraspecific competition** (same species, identical **niche**) is **keener** than **interspecific competition**. **Symbiosis**: **commensalism (`+ / 0`)** (barnacles on whale, epiphytes on trees), **mutualism (`+ / +`)** (lichen = algae + fungi, SO2 **indicator species**; **leguminous plants** + **nitrogen-fixing bacteria** in **root nodules**), **parasitism (`+ / -`)** (tapeworm with hooks/suckers; dodder tapping host **phloem**).\n2. **Primary vs Secondary succession**: **Primary succession** starts on a **bare area** with **no pre-existing community or soil** (e.g. bare rock: **pioneer community** of **lichens and mosses** → acid/weathering + humus form soil → grasses/herbs → shrubs → **climax community** woodland). **Secondary succession** follows disturbance (e.g. **hill fire**, **landslide**) where **soil, humus, seeds, and underground vegetative organs** remain → starts with herbs and proceeds **much faster** as taller woody plants **overshade and outcompete** herbs for sunlight.',
      hook: '捕食睇「lag behind ＋ 獵物峰值較高」；競爭睇「混養比單養低（- / -）」。原生演替由裸岩地衣苔蘚開始慢得多；次生演替已有泥土種子快得多！',
      trap: '唔好寫「predator 永遠少過 prey」（某啲低谷捕食者可暫高於獵物），必寫「peak 較低並滯後」；寄生（parasitism）一般唔會即時殺死宿主。'
    },
    {
      id: 'f218',
      deck: 'Plants, Gas & Ecology',
      q: 'Explain why energy flow is unidirectional (~10% rule), why growing crops feeds more people than rearing cattle, and compare pyramid of numbers with pyramid of biomass.',
      zh: '解釋點解能量流係單向（約 10% 定律）、點解種植農作物比飼養牛隻能養活更多人，並比較數量金字塔同生物量金字塔。',
      a: '1. **Unidirectional energy flow**: Light energy is captured by **producers** via **photosynthesis**, transferred along **trophic levels** by **feeding** (ingestion, digestion, absorption, assimilation), and **cannot be recycled**. Only ~**10%** transfers to the next level due to: (i) **heat lost during respiration**, (ii) **uneaten / unconsumed parts** (bones, roots, wood), (iii) **undigested materials** lost in **faeces (egestion)**, and (iv) **excretory products** (urea) — limiting food chains to ~4–5 trophic levels.\n2. **Crops vs Cattle**: Eating crops directly involves a **shorter food chain / fewer trophic levels** → **less energy is lost** → **more energy is available** to humans.\n3. **Ecological pyramids**: **Pyramid of numbers** counts individuals (ignores organism **size** → easily **inverted**, e.g. 1 tree → many caterpillars → many parasites). **Pyramid of biomass** measures total **dry mass of organic matter** per unit area (accounts for size, usually **upright**, though destructive; rare snapshot inversion occurs in `phytoplankton → zooplankton` because **phytoplankton** have a very **high turnover rate**).',
      hook: '能量單向不循環（只剩 ~10%）；失能四因記「呼（heat）、剩（uneaten）、糞（egestion）、尿（excretion）」。種穀養人多＝食物鏈更短失能更少！',
      trap: '生物量（biomass）必寫「dry mass of organic matter（乾重，不含水）」；食物鏈箭咀必由「被食者指向食者（is eaten by）」，且不含太陽同分解者！'
    },
    {
      id: 'f219',
      deck: 'Plants, Gas & Ecology',
      q: 'Summarise the 4 key bacteria types in the nitrogen cycle, explain how ploughing improves soil fertility, and contrast quadrat, line transect, and belt transect sampling.',
      zh: '總結氮循環 4 種關鍵細菌與過程，解釋翻土（ploughing）點樣提高土壤肥力，並比較樣方、樣線同樣帶抽樣法。',
      a: '1. **Nitrogen cycle bacteria**: (i) **Putrefying bacteria (decomposers)**: organic nitrogen (proteins/urea) → **ammonium compounds** (**decomposition / putrefaction**); (ii) **Nitrifying bacteria** (aerobic): ammonium compounds → *(nitrites)* → **nitrates** (**nitrification**); (iii) **Nitrogen-fixing bacteria** (aerobic, free-living or in **root nodules** of **leguminous plants**): N2 gas → **ammonium compounds** (**nitrogen fixation**); (iv) **Denitrifying bacteria** (**anaerobic**, e.g. waterlogged soil): **nitrates** → N2 gas (**denitrification**, lowers fertility).\n2. **Ploughing**: Loosens soil to increase **aeration (O2)** → promotes aerobic putrefying, nitrifying, and nitrogen-fixing bacteria, **inhibits anaerobic denitrifying bacteria**, and supports root **aerobic respiration** for **active transport** of minerals.\n3. **Field sampling**: **Random quadrat** estimates **abundance** (**percentage frequency**, **density**, **percentage coverage** via transparent grid sheet) for plants/sessile animals ONLY (**unsuitable for fast-moving animals** like crabs). Across an **environmental gradient**, **line transect** records **distribution** only; **belt transect** places **quadrats at regular intervals** along the transect to record BOTH **distribution and abundance** (plotted as a **kite diagram**; sample from **low tide to high tide** on rocky shores).',
      hook: '氮循環四菌三好一壞：好氧三雄（Putrefying、Nitrifying、Nitrogen-fixing）增硝酸鹽；厭氧壞蛋（Denitrifying）將硝酸鹽變返 N2。翻土增氧＝助三雄抑壞蛋！',
      trap: '切忌串錯「quadrat」做「quadrant」；蟹等快速移動動物會進出樣方邊界，唔可以用 quadrat 計數！'
    },

    // === Ch 35: Hormonal Control of the Reproductive Cycle (f220–f222) ===
    {
      id: 'f220',
      deck: 'E1 Human Physiology',
      q: 'State the sources and functions of the 4 menstrual cycle hormones, how to identify their unlabelled curves by timing, and how oestrogen switches from negative to positive feedback.',
      zh: '講出控制月經週期 4 種激素嘅來源與功能、點樣按時間特徵辨認無標籤曲線，以及雌激素點樣由負反饋轉為正反饋。',
      a: '1. **Pituitary gland** (secretes): **Follicle-stimulating hormone (FSH)** stimulates **follicle development**; **luteinising hormone (LH)** stimulates **ovulation** and transformation of the **ruptured follicle** into a **yellow body**.\n2. **Ovaries** (secrete): **Oestrogen** (from **developing follicles** & yellow body) stimulates **repair and thickening of the uterine lining**; **progesterone** (from **yellow body**) **maintains the thickness of the uterine lining**.\n3. **Curve ID by timing (NEVER by height)**: **FSH** rises slightly on **Days 1–5**, dips, then peaks at Day 14; **oestrogen** rises *after* FSH and peaks **just before Day 14** (2nd lower rise after ovulation); **LH** shows one sharp **peak at Day 14**; **progesterone** stays very low in Days 1–14 and rises markedly **only after Day 14**.\n4. **Oestrogen feedback switch**: Rising low/moderate oestrogen exerts **negative feedback** inhibiting pituitary **FSH**; once oestrogen reaches a **very high peak just before Day 14**, it exerts **positive feedback** on the pituitary gland, triggering a surge of **LH** (and FSH) → **ovulation** and **yellow body** formation.',
      hook: '認線睇「時間順序」唔睇高低：FSH（Day 1-5 先微升）→ Oestrogen（Day 14 前搶先登頂觸發唯一正反饋）→ LH（Day 14 尖峰排卵）→ Progesterone（排卵後先升）。',
      trap: '切忌話「FSH 製造濾泡」或「排卵製造卵子」：濾泡出生前已形成，必寫「stimulates follicle development」同「releases a mature ovum」。'
    },
    {
      id: 'f221',
      deck: 'E1 Human Physiology',
      q: 'Compare hormonal events after Day 14 when (a) NO fertilisation occurs vs (b) implantation occurs, and explain why hCG is detectable in a pregnant woman\'s urine.',
      zh: '比較第 14 日之後（a）無受精與（b）胚胎着床後嘅激素變化，並解釋點解孕婦尿液可驗出 hCG。',
      a: '1. **Days 15–24 (luteal phase)**: The **yellow body** secretes **progesterone** and **oestrogen**, **maintaining the uterine lining** and exerting **negative feedback** to inhibit pituitary **FSH** (no new follicle development) and **LH** (no further ovulation).\n2. **No fertilisation (Days 25–28)**: With LH suppressed, the **yellow body degenerates** → **progesterone and oestrogen fall sharply** → uterine lining **cannot be maintained** and breaks down (**menstruation** to conserve energy) AND **inhibition on the pituitary gland is removed** → **FSH** rises to restart the next cycle.\n3. **Implantation (pregnancy)**: Developing **placenta** secretes **human chorionic gonadotrophin (hCG)** → **prevents degeneration of the yellow body** → yellow body keeps secreting **progesterone and oestrogen** → uterine lining stays thick (**no menstruation**). Around **Week 10**, the mature **placenta** directly secretes **oestrogen and progesterone**, and the yellow body degenerates.\n4. **Urinary hCG test**: **hCG** has a **small molecular size** → filtered into **glomerular filtrate** via **ultrafiltration** in the kidney and is **not completely reabsorbed** along kidney tubules → remains in **urine** (and is pregnancy-specific).',
      hook: '無受精：黃體退化 → 孕酮跌 → 內膜剝落（來經）＋解除對腦下垂體抑制（重啟 FSH）。着床後：胎盤出 hCG 保黃體，第 10 週起胎盤親自接班出孕酮雌激素！',
      trap: '沒有任何激素「刺激」來經！來經係由孕酮下跌觸發；亦切忌寫「breakdown of the uterus」，必寫「breakdown of the uterine lining」。'
    },
    {
      id: 'f222',
      deck: 'E1 Human Physiology',
      q: 'Explain the mechanisms of combined and progesterone-only contraceptive pills, distinguish treatments for female/male infertility, and explain the hormonal profile at menopause.',
      zh: '解釋混合避孕丸同單一孕酮避孕丸嘅避孕機制，區分男女不育治療方法，並解釋更年期嘅激素水平特徵。',
      a: '1. **Combined oral contraceptive pills**: Contain **synthetic oestrogen and progesterone** → high levels exert **negative feedback** inhibiting pituitary secretion of **FSH** (no **follicle development**) and **LH** (no **ovulation**) → no fertilisation. **21 active + 7 hormone-free pills** allow hormone drop so **menstruation** still occurs. Reversible, >99% effective, but **no STD protection**.\n2. **Progesterone-only pills (breastfeeding women)**: Avoids oestrogen entering **breast milk**; (i) makes **cervical mucus thick / viscous** (physical barrier blocking sperm) and (ii) inhibits **FSH and LH** by negative feedback.\n3. **Infertility treatments**: **Fertility drugs (FSH & LH)** treat failure to develop follicles/ovulate (risk: **multiple births**); **progesterone taken *after* ovulation** maintains the uterine lining to treat **implantation failure**; **blocked oviducts** require **in vitro fertilisation (IVF)** (hormones cannot bypass blockage); male **blocked sperm ducts / low sperm count** can use **artificial insemination**.\n4. **Menopause (~age 50)**: Few/no functional follicles remain → **oestrogen drops very low** → **negative feedback inhibition on pituitary is removed** → **continuously high FSH** (yet **infertile** as no follicles can mature).',
      hook: '孕酮時間決定用途：排卵前食＝負反饋抑 FSH/LH（避孕）；排卵後食＝維持子宮內膜（助着床）。輸卵管阻塞一定要做 IVF；更年期＝無濾泡→低雌激素→解除抑制→高 FSH！',
      trap: '切忌寫「sperm mobility」，必寫「sperm motility（活力）」；亦唔好用 FSH/LH 單獨治療 blocked oviducts。'
    }
  ],

  mcqs: [
    // === Ch 10 (m103–m105) ===
    {
      id: 'm103',
      topic: 'Core & Plants',
      q: 'In an investigation on mineral requirements of young seedlings grown in conical flasks containing nutrient solutions, each flask is wrapped with aluminium foil and air is continuously pumped into the solution. Which of the following correctly matches these two precautions with their biological purposes?',
      opts: [
        'Aluminium foil keeps the solution warm; pumping air supplies carbon dioxide to roots for photosynthesis.',
        'Aluminium foil prevents growth of algae that compete for minerals; pumping air supplies dissolved oxygen to root cells for respiration to release energy for active transport.',
        'Aluminium foil prevents evaporation of water; pumping air increases the water potential of the nutrient solution for osmosis.',
        'Aluminium foil prevents decomposition of minerals by light; pumping air increases diffusion of oxygen into leaves through stomata.'
      ],
      ans: 1,
      exp: 'B 正確！包鋁箔紙（aluminium foil）係為咗阻隔光線（excludes light），防止藻類（algae）生長搶奪礦物質並覆蓋根部減少吸收表面積；持續打氣（pumping air）提供溶氧（dissolved oxygen）俾根細胞做呼吸作用，釋放能量進行礦物質嘅主動運輸（active transport）。根部無葉綠體唔會行光合作用（A 錯）。'
    },
    {
      id: 'm104',
      topic: 'Core & Plants',
      q: 'On a graph of net CO2 uptake against light intensity for a shade plant, the plant shows a net CO2 release of 2.0 mg CO2 h^-1 in complete darkness, crosses the x-axis at 1.5 arbitrary units of light, and plateaus at a net CO2 uptake of 3.5 mg CO2 h^-1. Assuming respiration rate remains constant, what is the actual (gross) maximum rate of photosynthesis of this plant, and what is the significance of its low compensation point?',
      opts: [
        '3.5 mg CO2 h^-1; it carries out no gas exchange at high light intensity.',
        '1.5 mg CO2 h^-1; it has a higher respiration rate than sun plants.',
        '5.5 mg CO2 h^-1; even in dim habitats, its photosynthetic rate easily exceeds its respiration rate to achieve a net gain of food for growth.',
        '5.0 mg CO2 h^-1; it requires more light energy than sun plants to start photosynthesis.'
      ],
      ans: 2,
      exp: 'C 正確！真正（總）最大光合作用速率＝最大淨 CO2 吸收速率＋呼吸速率（0 光強下嘅 CO2 釋放量）＝ 3.5 + 2.0 = 5.5 mg CO2 h^-1（唔係直接讀平台值 3.5！）。陰生植物（shade plants）嘅低補償點（1.5 單位）令佢喺昏暗環境下，光合作用速率已經輕易高於呼吸作用速率，達致食物淨增長（net gain of food）以支持生長同存活。'
    },
    {
      id: 'm105',
      topic: 'Core & Plants',
      q: 'Four tightly stoppered boiling tubes (A–D) each contain 5 cm^3 of red hydrogen carbonate indicator and are placed under uniform bright light for 2 hours: Tube A (leaf, wrapped in aluminium foil), Tube B (leaf, wrapped in muslin cloth so photosynthesis equals respiration), Tube C (leaf, uncovered), Tube D (no leaf, uncovered). Which row correctly gives the final indicator colours in Tubes A, B, C, and D, and the reason dilute NaHCO3 solution is used in a separate Hydrilla pressure-sensor experiment?',
      opts: [
        'A: yellow, B: remains red, C: purple, D: remains red; dilute NaHCO3 provides dissolved CO2 so CO2 is not limiting.',
        'A: purple, B: remains red, C: yellow, D: remains red; dilute NaHCO3 absorbs CO2 released by respiration.',
        'A: yellow, B: colourless, C: purple, D: red; dilute NaHCO3 tests for relative O2 concentration.',
        'A: yellow, B: remains red, C: purple, D: yellow; dilute NaHCO3 supplies dissolved O2 to Hydrilla.'
      ],
      ans: 0,
      exp: 'A 正確！Tube A 黑暗只做呼吸→淨釋放 CO2（>0.03%）→轉黃（yellow）；Tube B 處於補償點（無淨氣體交換，CO2 ≈ 0.03%）→維持紅色（remains red）；Tube C 強光下光合 > 呼吸→淨吸收 CO2（<0.03%）→轉紫（purple）；Tube D 對照組→維持紅色（remains red）。另切忌撈亂兩種化學物：hydrogen carbonate indicator 測相對 CO2 濃度，而稀 sodium hydrogen carbonate（NaHCO3）溶液係提供溶於水嘅 CO2 俾水蘊草（Hydrilla）行光合作用。'
    },

    // === Ch 20 (m106–m108) ===
    {
      id: 'm106',
      topic: 'Genetics & Ecology',
      q: 'Two closely related species of protozoa, Species X and Species Y, are cultured separately and together under identical conditions with a limited food supply. When cultured together, both species show a slower growth rate and reach a lower maximum population size than when cultured separately, and Species Y eventually declines to zero while Species X plateaus. Which ecological relationship is illustrated, and which pair below shows mutualism?',
      opts: [
        'Predation; barnacles attached to a whale.',
        'Interspecific competition; nitrogen-fixing bacteria living in root nodules of leguminous plants.',
        'Intraspecific competition; dodder penetrating the phloem of a host plant.',
        'Commensalism; algae and fungi forming a lichen on tree bark.'
      ],
      ans: 1,
      exp: 'B 正確！兩種不同物種混養時雙方增長率同最高數量均低於單獨培養（- / -），而且勝出者 X 喺敗者 Y 消失後維持高平台（唔會跟住餓死崩盤），屬於種間競爭（interspecific competition）及競爭排斥。豆科植物（leguminous plants）根瘤（root nodules）內嘅固氮細菌供氮俾植物、植物供有機養分與棲息地，屬互利共生（mutualism, + / +）。A 錯（藤壺附鯨魚係片利共生 commensalism）；C 錯（兩種屬 interspecific，兔絲子係寄生 parasitism）；D 錯（地衣係 mutualism）。'
    },
    {
      id: 'm107',
      topic: 'Genetics & Ecology',
      q: 'Which of the following statements about energy flow and ecological pyramids is CORRECT?',
      opts: [
        'Energy is continuously recycled in an ecosystem by decomposers breaking down dead bodies.',
        'A larger percentage of energy is lost between oak trees and caterpillars than between microscopic phytoplankton and shrimps because most of an oak tree\'s biomass is unconsumed or indigestible.',
        'A pyramid of biomass is always upright in every habitat at every single moment in time.',
        'Feeding humans on beef rather than rice from the same area of farmland supports more people because cattle store more chemical energy than rice.'
      ],
      ans: 1,
      exp: 'B 正確！（2012 DSE 經典概念）蝦吞食整個微細浮游植物，而毛蟲只食樹葉，橡樹大部分生物量（樹幹、樹枝、樹根、木質部纖維素）未被食用或無法消化，故由橡樹到毛蟲嘅能量流失百分比遠高於浮游植物到蝦。A 錯：能量係單向流動並以熱散失，唔會循環（只有物質循環）；C 錯：海洋浮游植物因極高周轉率（high turnover rate），單一時間點嘅生物量金字塔可出現倒置（inverted）；D 錯：直接食穀物食物鏈較短，失能較少，可養活更多人。'
    },
    {
      id: 'm108',
      topic: 'Genetics & Ecology',
      q: 'A potted crop is over-watered daily so that its soil becomes continuously waterlogged (anaerobic). How does this condition affect soil bacteria in the nitrogen cycle and mineral uptake by the plant?',
      opts: [
        'Activity of nitrifying bacteria increases, raising soil nitrate content for passive diffusion into roots.',
        'Activity of nitrogen-fixing bacteria increases while putrefying bacteria convert nitrates into ammonium compounds.',
        'Anaerobic denitrifying bacteria become more active (converting nitrates into N2 gas), aerobic nitrifying bacteria are inhibited, and root active transport of minerals decreases due to reduced aerobic respiration.',
        'Denitrifying bacteria are inhibited, preventing loss of nitrates, so soil fertility increases.'
      ],
      ans: 2,
      exp: 'C 正確！土壤積水（waterlogged）令空氣間隙被水填滿而缺氧（anaerobic）：（1）厭氧反硝化細菌（denitrifying bacteria）更活躍，將有用嘅硝酸鹽（nitrates）轉返做無用嘅氮氣（N2）；（2）好氧硝化細菌（nitrifying bacteria）與固氮細菌受抑制，減少硝酸鹽補充；（3）根細胞缺氧減弱有氧呼吸，缺乏 ATP 進行礦物質主動運輸（active transport），故土壤肥力與礦物吸收俱降。'
    },

    // === Ch 35 (m109–m110) ===
    {
      id: 'm109',
      topic: 'E1',
      q: 'On an unlabelled 28-day graph showing blood concentrations of the four menstrual cycle hormones (drawn on different y-axis scales), Hormone P rises slightly during Days 1–5 and peaks at Day 14; Hormone Q rises after P and reaches its peak just before Day 14; Hormone R stays very low until Day 14 and rises markedly during Days 15–24. Which identification and feedback relationship is CORRECT?',
      opts: [
        'P = LH, Q = progesterone, R = oestrogen; high Q inhibits P by negative feedback just before Day 14.',
        'P = FSH, Q = oestrogen, R = progesterone; very high Q just before Day 14 exerts positive feedback on the pituitary gland to trigger a surge of LH and FSH.',
        'P = oestrogen, Q = FSH, R = LH; high R stimulates ovulation on Day 14.',
        'P = FSH, Q = LH, R = oestrogen; falling R stimulates the pituitary gland to trigger menstruation.'
      ],
      ans: 1,
      exp: 'B 正確！認曲線必睇「時間點」：P 喺 Day 1–5 微升啟動濾泡發育、Day 14 再出峰＝FSH；Q 喺 FSH 之後升並喺 Day 14 前先登頂＝oestrogen（雌激素）；R 喺 Day 1–14 極低、排卵後由黃體分泌先大幅上升＝progesterone（孕酮）。當 oestrogen（Q）喺 Day 14 前升到極高水平，會由負反饋轉為正反饋（positive feedback）刺激腦下垂體大舉分泌 LH 同 FSH，引發排卵！'
    },
    {
      id: 'm110',
      topic: 'E1',
      q: 'Which of the following statements about pregnancy, hormonal contraception, infertility treatments, and menopause is CORRECT?',
      opts: [
        'Injecting FSH and LH alone is an effective treatment for a woman whose infertility is caused by blocked oviducts.',
        'Synthetic progesterone can only be used as a contraceptive and is never prescribed to help infertile women conceive.',
        'After menopause, the absence of developing follicles causes blood oestrogen to fall very low, removing negative feedback inhibition on the pituitary gland so blood FSH stays continuously high.',
        'In a pregnant woman, hCG is secreted by the yellow body throughout the entire pregnancy to stimulate breakdown of the uterine lining.'
      ],
      ans: 2,
      exp: 'C 正確！更年期（menopause）卵巢已無功能濾泡發育→雌激素（oestrogen）跌至極低→解除對腦下垂體嘅負反饋抑制（removal of negative feedback inhibition）→腦下垂體持續分泌高水平 FSH（但因無濾泡可成熟排卵，依然不育）。A 錯：輸卵管阻塞屬物理阻隔，單靠激素無法繞過，必須用體外受精（IVF）；B 錯：孕酮於「排卵後」服用可維持子宮內膜厚度，用於治療着床失敗；D 錯：hCG 由發育中嘅胎盤（placenta）分泌，作用係防止黃體退化以維持子宮內膜（阻止來經），並於約第 10 週起由胎盤直接分泌孕酮與雌激素。'
    }
  ],

  structuredQs: [
    // === Ch 10 (sq54) ===
    {
      id: 'sq54',
      topic: 'Core & Plants',
      marks: 5,
      q: 'In a mineral deficiency investigation, young healthy seedlings are grown in conical flasks containing different nutrient solutions. Explain why (a) each conical flask is wrapped completely with aluminium foil (3 marks), and (b) air is continuously pumped into each nutrient solution (2 marks). (5 marks)',
      zh: '喺植物礦物質缺乏實驗中，將幼嫩健康幼苗置於盛載不同營養液嘅錐形瓶內。解釋點解（a）每個錐形瓶都要用鋁箔紙完全包住（3 分），以及（b）需要持續向營養液打入空氣（2 分）。（5 分）',
      hint: '(a) 鋁箔紙阻光 → 防藻類生長 → 藻類會搶奪礦物質 + 覆蓋根部減少吸收表面積；(b) 打氣供溶氧 → 根細胞呼吸釋放能量 → 進行礦物質離子嘅主動運輸。',
      model: '(a) Wrapping the flask with aluminium foil excludes light from entering the nutrient solution (1). This prevents the growth of algae in the solution (1), which would otherwise absorb / compete for mineral ions in the solution and coat the roots to reduce the surface area for absorption (1). (b) Continuously pumping air supplies dissolved oxygen to the root cells for respiration (1) to release energy for the active transport of mineral ions into the roots (1).',
      keywords: [
        { label: 'Aluminium foil excludes light', alts: ['excludes light', 'exclude light', 'blocks light', 'block light'] },
        { label: 'Prevents growth of algae', alts: ['growth of algae', 'algal growth', 'algae', 'prevent algae'] },
        { label: 'Algae would compete for / absorb minerals (or coat roots reducing surface area)', alts: ['compete for mineral', 'absorb mineral', 'reduce surface area', 'reduce the surface area'] },
        { label: 'Pumping air supplies dissolved oxygen to root cells for respiration', alts: ['dissolved oxygen', 'oxygen for respiration', 'oxygen to the root', 'for respiration'] },
        { label: 'Releases energy / ATP for active transport of mineral ions', alts: ['active transport', 'release energy', 'releases energy', 'atp'] }
      ]
    },

    // === Ch 20 (sq55) ===
    {
      id: 'sq55',
      topic: 'Genetics & Ecology',
      marks: 5,
      q: 'A hillside woodland in Hong Kong was completely burnt by a hill fire, leaving bare ash-covered soil. Over the next 15 years, grasses and herbs dominated during the first 3 years, after which shrubs and trees gradually became dominant. Identify the type of ecological succession that occurred, explain the shift in dominant vegetation from herbs to woody plants, and explain why this succession proceeds much faster than succession on newly exposed bare volcanic rock. (5 marks)',
      zh: '香港一片山坡林地遭山火徹底焚毀，剩下覆蓋灰燼嘅泥土。隨後 15 年內，首 3 年由草本植物主導，之後灌木同喬木逐漸成為優勢種。指出此演替類型、解釋優勢植被由草本轉為木本植物嘅原因，並解釋點解呢個過程比新露出裸露火山岩上嘅演替快得多。（5 分）',
      hint: '次生演替（原有群落被毀但泥土尚存）→ 草本生長快先主導 → 木本長高遮光（overshade）並競爭淘汰草本 → 相比裸岩原生演替，泥土／腐殖質／種子及地下營養器官早已存在，唔使由地衣風化造土開始。',
      model: 'Secondary succession occurred because a pre-existing community was destroyed by fire while soil remained intact (1). Initially, surviving seeds and underground vegetative organs of grasses and herbs germinated and grew faster (requiring fewer resources) to become the dominant species (1). Later, woody plants (shrubs and trees) grew taller, overshading the herbs and outcompeting them for sunlight (1), so woody plants replaced herbs as the new dominant community (1). This succession proceeds much faster than primary succession on bare rock because soil, humus / minerals, water-holding capacity, and propagules (seeds and roots) are already present (no need to wait for lichens and weathering to form soil) (1).',
      keywords: [
        { label: 'Secondary succession (pre-existing community destroyed, soil remains)', alts: ['secondary succession', 'pre-existing community'] },
        { label: 'Herbs germinate from surviving seeds/organs and grow faster initially', alts: ['grow faster', 'grew faster', 'surviving seeds', 'underground vegetative'] },
        { label: 'Woody plants grow taller, overshade and outcompete herbs for sunlight', alts: ['overshade', 'overshading', 'outcompete', 'outcompeting'] },
        { label: 'Woody plants replace herbs as the new dominant species / community', alts: ['replace herbs', 'replaced herbs', 'new dominant', 'climax community'] },
        { label: 'Faster because soil, humus / minerals, and seeds are already present', alts: ['already present', 'humus', 'seeds and roots', 'form soil'] }
      ]
    },

    // === Ch 35 (sq56) ===
    {
      id: 'sq56',
      topic: 'E1',
      marks: 4,
      q: 'A 56-year-old post-menopausal woman has a blood test showing a very low concentration of oestrogen and a persistently high concentration of follicle-stimulating hormone (FSH). Explain how this hormonal pattern arises and why she is infertile despite having a high blood FSH level. (4 marks)',
      zh: '一位 56 歲已更年期女性嘅驗血報告顯示，其血液雌激素（oestrogen）濃度極低，但促卵泡激素（FSH）濃度卻持續偏高。解釋呢個激素模式嘅成因，以及點解即使血液 FSH 偏高佢依然不育。（4 分）',
      hint: '更年期卵巢無剩餘功能濾泡發育 → 無法分泌足夠雌激素 → 解除雌激素對腦下垂體嘅負反饋抑制 → 腦下垂體持續分泌高水平 FSH → 因無濾泡可成熟排卵，故無法受精（不育）。',
      model: 'At menopause, few or no functional follicles remain in the ovaries, so no follicles develop (1). Without developing follicles, oestrogen secretion drops to a very low level (1). Consequently, the negative feedback inhibition exerted by oestrogen on the pituitary gland is removed, causing the pituitary gland to continuously secrete a high level of FSH (1). Despite high FSH, she is infertile because there are no functional follicles left to mature and release a mature ovum (no ovulation), so fertilisation cannot occur (1).',
      keywords: [
        { label: 'No functional follicles remain / no follicles develop in ovaries', alts: ['no functional follicles', 'no follicles develop', 'few or no functional follicles', 'no follicles remain'] },
        { label: 'Oestrogen secretion drops to a very low level', alts: ['oestrogen secretion drops', 'estrogen secretion drops', 'low level of oestrogen', 'low oestrogen'] },
        { label: 'Negative feedback inhibition on pituitary gland is removed → high FSH', alts: ['negative feedback', 'inhibition', 'removed', 'pituitary gland'] },
        { label: 'No mature ovum released (no ovulation) → fertilisation cannot occur', alts: ['no ovulation', 'no ovum', 'fertilisation cannot occur', 'fertilization cannot occur'] }
      ]
    }
  ],

  essays: [
    {
      id: 'es13',
      year: '5** Core Mastery Essay',
      title: 'Discuss how dicot roots and leaves are adapted for absorption and gas exchange (including how hydrogencarbonate indicator demonstrates net gas exchange across light intensities), and explain how the carbon and nitrogen cycles sustain ecosystems and are disrupted by eutrophication and human activities. (11–12 marks)',
      zh: '論述雙子葉植物根部同葉片點樣適應吸收與氣體交換（包括碳酸氫鹽指示劑如何顯示不同光強下嘅淨氣體交換），並解釋碳循環與氮循環點樣維持生態系統自給自足，以及如何受富營養化與人類活動破壞。（11–12 分）',
      paragraphs: [
        'Paragraph 1 — Root & Leaf Adaptations and Hydrogencarbonate Indicator Investigation: Dicot roots maximise water and mineral absorption by having a one-cell-thick epidermis with thin cell walls (shortening diffusion distance) and no waxy cuticle (since cuticle is impermeable to water), highly branched roots with numerous long, fine root hairs (increasing surface area and penetrating soil spaces), and abundant mitochondria supplying energy from respiration for active transport of dissolved mineral ions against concentration gradients, while water enters down a water potential gradient by osmosis into the central xylem. Dicot leaves facilitate gas exchange via a broad, thin blade (large surface area, short diffusion distance), numerous stomata mainly on the lower epidermis regulated by chloroplast-containing guard cells (which become turgid and curve outwards along their thicker inner walls under light), loosely packed spongy mesophyll with large air spaces, and a thin water film for gases to dissolve. Using tightly stoppered boiling tubes containing red hydrogencarbonate indicator (which detects relative CO2 concentration around 0.03%): in darkness (aluminium foil), respiration alone causes net CO2 release (>0.03%), turning the indicator yellow; at the compensation point (muslin cloth), rate of photosynthesis equals rate of respiration so there is no net gas exchange (~0.03%) and the indicator remains red; under bright light (uncovered), photosynthesis exceeds respiration causing net CO2 uptake (<0.03%), turning the indicator purple.',
        'Paragraph 2 — Carbon & Nitrogen Cycles Sustaining Self-Sustaining Ecosystems: While energy flows unidirectionally (~10% transferred per trophic level, continuously lost as heat in respiration), continuous cycling of inorganic materials makes ecosystems self-sustaining. In the carbon cycle, producers are the sole biological sink removing atmospheric inorganic CO2 via photosynthesis to synthesise organic carbon compounds (carbohydrates, lipids, proteins), which transfer along consumers by feeding; CO2 returns to the atmosphere through respiration of all organisms, decomposition by decomposers, and combustion of fossil fuels. In the nitrogen cycle, atmospheric N2 gas cannot be used directly by plants: nitrogen-fixing bacteria (free-living in soil or mutualistic inside root nodules of leguminous plants) fix N2 into ammonium compounds; putrefying bacteria (decomposers) break down organic proteins and urea in dead bodies and wastes into ammonium compounds; aerobic nitrifying bacteria oxidise ammonium compounds into soluble nitrates via nitrification for root absorption and assimilation into amino acids, nucleic acids, and chlorophyll. Conversely, anaerobic denitrifying bacteria in poorly aerated, waterlogged soil convert nitrates back into N2 gas, lowering soil fertility.',
        'Paragraph 3 — Disruption by Eutrophication & Human Activities: Human disturbances rapidly upset these material cycles and disturb ecological balance. Excessive runoff of chemical fertilisers (rich in nitrates/phosphates) and untreated organic sewage into rivers or coastal waters triggers eutrophication and an algal bloom (red tide) as microscopic algae multiply rapidly. Dense surface algae block sunlight from reaching submerged aquatic plants, causing them to die; subsequently, when massive numbers of algae and plants die, aerobic decomposers (bacteria) multiply to break down the abundant organic matter, consuming huge amounts of dissolved oxygen (DO) via aerobic respiration. Sharp DO depletion suffocates fish and aquatic invertebrates, collapsing food webs. Simultaneously, widespread deforestation reduces photosynthetic CO2 uptake while excessive combustion of fossil fuels accelerates CO2 release, driving global warming and soil erosion—underscoring the need for sustainable development, legislation, sewage control, and the 4Rs (Reduce, Reuse, Recycle, Replace).'
      ],
      connectors: [
        'Using tightly stoppered boiling tubes',
        'While energy flows unidirectionally',
        'In the carbon cycle',
        'In the nitrogen cycle',
        'Conversely',
        'Subsequently',
        'Simultaneously'
      ],
      cmark: [
        'Distinguished root adaptations (no waxy cuticle, highly branched roots + unbranched root hair cells, osmosis vs active transport) from leaf adaptations (guard cell thicker inner wall, spongy mesophyll air spaces, water film)',
        'Included the intermediate CO2 concentration step (<0.03% / ~0.03% / >0.03%) and exact colours (purple, remains red, yellow) for hydrogencarbonate indicator, plus "no net gas exchange" at compensation point',
        'Contrasted unidirectional energy flow with cyclical material cycling across both the carbon cycle and all 4 nitrogen-cycle bacteria types (putrefying, nitrifying, nitrogen-fixing, anaerobic denitrifying)',
        'Traced the full causal chain of eutrophication / algal bloom: excess minerals/organic sewage → algal bloom → blocks light → plant/algal death → aerobic microbial decomposition consumes dissolved O2 → suffocation of aquatic life',
        'Used HKEAA preferred terms throughout ("combustion of fossil fuels", "organic food", "disturb ecological balance", "sustainable development")'
      ]
    },
    {
      id: 'es14',
      year: '5** Elective E1 Mastery Essay',
      title: 'Explain how pituitary and ovarian hormones interact through negative and positive feedback to regulate the human menstrual cycle, how pregnancy is hormonally maintained after implantation, and how these hormonal principles are applied in contraception and infertility treatments. (11–12 marks)',
      zh: '解釋腦下垂體與卵巢激素點樣透過負反饋與正反饋調節人類月經週期、着床後懷孕點樣獲激素維持，以及呢啲激素原理點樣應用於避孕同不育治療。（11–12 分）',
      paragraphs: [
        'Paragraph 1 — Hormonal Regulation & Dual Feedback of the 28-Day Menstrual Cycle: Four hormones from the pituitary gland (FSH, LH) and ovaries (oestrogen, progesterone) synchronise ovarian follicle maturation with uterine lining preparation. During Days 1–5, rising pituitary FSH stimulates development of immature follicles in the ovary; developing follicles secrete oestrogen, which stimulates repair and thickening of the uterine lining. Initially, low-to-moderate rising oestrogen exerts negative feedback on the pituitary gland, inhibiting FSH secretion to prevent excessive follicle development. Just before Day 14, however, oestrogen secreted by the mature follicle reaches a very high peak and switches to positive feedback on the pituitary gland, stimulating a sharp surge of LH (and FSH). High LH triggers ovulation (rupture of the mature follicle to release the mature ovum) and stimulates the ruptured follicle to transform into a yellow body. During Days 15–24, the yellow body secretes progesterone and oestrogen, maintaining the thickness of the uterine lining for implantation while exerting negative feedback to inhibit pituitary FSH and LH so no further follicles mature or ovulate. If no fertilisation occurs, suppressed LH causes the yellow body to degenerate around Days 25–28; progesterone and oestrogen drop sharply, so the uterine lining cannot be maintained and breaks down (menstruation, conserving energy), while removal of inhibition allows FSH to rise again and restart the cycle.',
        'Paragraph 2 — Implantation, hCG & Hormonal Maintenance of Pregnancy: When fertilisation occurs, the diploid zygote divides repeatedly by mitosis into an embryo that implants into the thickened uterine lining. The developing placenta secretes human chorionic gonadotrophin (hCG), a pregnancy-specific hormone whose small molecular size allows it to pass into glomerular filtrate during ultrafiltration and remain partly unreabsorbed in urine for pregnancy testing. Crucially, hCG takes over from LH to prevent degeneration of the yellow body, so the yellow body continues secreting progesterone and oestrogen to maintain the thickened uterine lining—explaining why menstruation stops. Around Week 10 of pregnancy, the placenta is fully developed and takes over directly to secrete oestrogen and progesterone, after which the yellow body degenerates and hCG declines while high progesterone maintains the uterine lining until just before birth.',
        'Paragraph 3 — Applications in Hormonal Contraception & Infertility Treatments: Understanding these feedback loops enables reversible fertility control and assisted reproduction. Combined oral contraceptive pills contain synthetic oestrogen and progesterone; their persistently high levels exert negative feedback on the pituitary gland, inhibiting FSH and LH secretion so neither follicle development nor ovulation occurs (21 active + 7 hormone-free pills permit withdrawal menstruation; morning-after pills use high-dose synthetic progesterone to delay or prevent ovulation before fertilisation). For breastfeeding mothers, progesterone-only pills avoid oestrogen entering breast milk while thickening cervical mucus into a physical barrier against sperm and inhibiting FSH/LH—though hormonal contraceptives offer no protection against sexually transmitted diseases (STDs). Conversely, infertility due to failure of follicle development or ovulation can be treated with fertility drugs containing FSH and LH (carrying a risk of multiple births from multiple mature follicles), while synthetic progesterone taken specifically after ovulation thickens and maintains the uterine lining to overcome implantation failure. Where oviducts are physically blocked, hormones alone cannot enable fertilisation, so in vitro fertilisation (IVF)—using FSH/LH to harvest multiple ova for fertilisation in glassware followed by embryo transfer into the uterus—is required.'
      ],
      connectors: [
        'Initially',
        'Just before Day 14, however',
        'If no fertilisation occurs',
        'When fertilisation occurs',
        'Crucially',
        'Around Week 10 of pregnancy',
        'Conversely',
        'Where oviducts are physically blocked'
      ],
      cmark: [
        'Explicitly traced oestrogen\'s dual feedback switch: low/rising oestrogen = negative feedback inhibiting FSH; very high peak just before Day 14 = positive feedback triggering LH/FSH surge',
        'Used precise HKEAA verbs: pituitary secretes FSH/LH, stimulates follicle development, releases mature ovum, breakdown of the uterine lining (not uterus), yellow body degenerates',
        'Explained BOTH consequences of yellow body degeneration: drop in progesterone triggers menstruation AND removal of inhibition restarts pituitary FSH',
        'Explained hCG source (developing placenta), function (prevents yellow body degeneration), Week 10 placental takeover, and urinary detection (small size, ultrafiltration, incomplete reabsorption)',
        'Contrasted progesterone timing (before ovulation = contraception via negative feedback; after ovulation = implantation support), breastfeeding progesterone-only pills (thick cervical mucus), fertility drug multiple-birth risk, and IVF for blocked oviducts'
      ]
    }
  ],

  traps: [
    // === Ch 10 (t72–t74) ===
    {
      id: 't72',
      cat: 'Plants',
      bad: '"At the compensation point, there is no gas exchange; at the plateau of a net CO2 uptake graph, the y-value equals the maximum true rate of photosynthesis."',
      good: '"At the **compensation point**, there is **no net gas exchange** (rate of photosynthesis = rate of respiration; both still run). **Actual (gross) maximum rate of photosynthesis = Plateau net CO2 uptake + Rate of respiration** (magnitude of dark CO2 release)."',
      why: '補償點植物依然24小時做緊呼吸同進行緊光合，漏寫「net」即零分！計真正最大光合速率必加暗處呼吸速率。'
    },
    {
      id: 't73',
      cat: 'Plants',
      bad: '"In Tube B the hydrogen carbonate indicator remains unchanged; in Tube C it turns purple because O2 concentration is higher than CO2; we add hydrogen carbonate indicator to Hydrilla to supply CO2."',
      good: '"In Tube B the indicator **remains red** (CO2 ≈ 0.03%). In Tube C it turns **purple** because **CO2 concentration is lower than atmospheric (~0.03%)** (never compare O2 against CO2 directly). Supply dissolved CO2 to Hydrilla using **dilute sodium hydrogen carbonate (NaHCO3) solution** (NOT indicator)."',
      why: '指示劑必寫原色「remains red」；必寫「CO2 濃度低於大氣（<0.03%）」唔好直接比較 O2 同 CO2；更切忌將 indicator 同 NaHCO3 溶液撈亂！'
    },
    {
      id: 't74',
      cat: 'Plants',
      bad: '"A root hair cell is highly branched to increase absorbtion; phloem transports food; every arrow to a single palisade cell is labelled \'palisade mesophyll\'."',
      good: '"**Roots** are **highly branched** (each **root hair cell** has ONE unbranched extension) to increase **absorption** (note spelling `-pt-`); **phloem** transports **organic food**; arrow to 1 cell = **palisade mesophyll cell** (bracket over tissue layer = **palisade mesophyll**)."',
      why: '單一根毛細胞無分支；串錯 absorbtion（應係 absorption）同漏寫「organic」food 都會扣分；標示單一細胞必加「cell」！'
    },

    // === Ch 20 (t75–t77) ===
    {
      id: 't75',
      cat: 'Ecology',
      bad: '"Energy is recycled by decomposers; in the food chain Sun → Lion → Rabbit → Grass, burning of fossil fuels also returns CO2."',
      good: '"**Materials are recycled**, whereas **energy flows unidirectionally** and is **lost as heat** (never recycled). Food chains exclude the Sun/decomposers and arrows mean **\'is eaten by\'** (`Grass → Rabbit → Lion`). Write **combustion of fossil fuels** (preferred over \'burning\')."',
      why: '能量絕不可循環！箭咀方向倒轉成條食物鏈全錯；而「combustion of fossil fuels」係 HKEAA 標準評分關鍵字。'
    },
    {
      id: 't76',
      cat: 'Ecology',
      bad: '"Predator population is always lower than prey; on a mixed-culture competition graph, both populations decrease; interspecific competition is keener than intraspecific competition."',
      good: '"The **peak of the predator curve is lower than and lags behind the prey peak**. In mixed culture, both competitors reach a **lower abundance / slower growth rate than when cultured separately**. **Intraspecific competition** (same species, identical **niche**) is **keener** than interspecific competition."',
      why: '捕食曲線某啲時刻捕食者可暫多過獵物，應比較峰值同滯後；競爭必須同「單獨培養」作比較；同種個體生態位完全重疊，競爭更劇烈！'
    },
    {
      id: 't77',
      cat: 'Ecology',
      bad: '"Use a random quadrant to count fast-moving crabs on a rocky shore; crabs and vultures are decomposers that turn dead matter into inorganic minerals."',
      good: '"Spell **quadrat** (no `n`); quadrats are **unsuitable for fast-moving animals** (e.g. crabs move in/out of the confined area before counting finishes). Only microscopic **decomposers** (bacteria & fungi) convert **organic matter into inorganic minerals** (macroscopic scavengers/detritivores only fragment dead organic matter)."',
      why: '串成「quadrant（象限）」會扣分；蟹會亂走無法用樣方點算；分解者只指能將有機變無機嘅細菌與真菌！'
    },

    // === Ch 35 (t78–t80) ===
    {
      id: 't78',
      cat: 'E1',
      bad: '"Menstruation lasts 28 days and involves breakdown of the uterus stimulated by oestrogen; FSH stimulates the ovary to produce new follicles and ovulation produces an ovum."',
      good: '"**Menstruation** (Days 1–5) is the **breakdown of the uterine lining** triggered by a **fall in progesterone (and oestrogen)** (entire ~28 days = **menstrual cycle**). Follicles form before birth: **FSH stimulates follicle development**, and **ovulation releases** a mature ovum."',
      why: '四大 E1 致命詞彙伏：子宮本身無剝落（係 uterine lining）；月經≠月經週期；無激素刺激來經（係孕酮跌）；濾泡與卵子係「發育／釋放」唔係「新製造」！'
    },
    {
      id: 't79',
      cat: 'E1',
      bad: '"On a combined hormone graph, the tallest curve must be LH; the pituitary gland produces and secretes ADH, FSH, and LH."',
      good: '"Y-axis scales may differ, so identify unlabelled curves strictly by **timing of rises and peaks** (FSH early Days 1–5; oestrogen peak *before* Day 14; LH sharp peak *at* Day 14; progesterone high *only after* Day 14). The pituitary gland **secretes FSH & LH**, whereas it **releases ADH** (produced by the hypothalamus)."',
      why: '試卷常將 4 條曲線用不同 y 軸比例疊畫，睇高低必中伏！另外必須區分 pituitary **secretes** FSH/LH vs **releases** ADH。'
    },
    {
      id: 't80',
      cat: 'E1',
      bad: '"Progesterone is only used for contraception; blocked oviducts can be cured by injecting FSH and LH; male infertility may be caused by low sperm mobility."',
      good: '"**Progesterone** taken **before ovulation** inhibits FSH/LH (**contraception**), whereas taken **after ovulation** maintains the uterine lining (treats **implantation failure**). **Blocked oviducts** require **in vitro fertilisation (IVF)**. Write **sperm motility** (NOT mobility)."',
      why: '孕酮唔同時機作用完全相反；物理性輸卵管阻塞注射幾多 FSH/LH 都無法令精子游過去，必用 IVF；精子活力拼法係 motility！'
    }
  ],

  feynman: [
    {
      id: 'fy21',
      title: 'Stomatal Opening Mechanism & Hydrogencarbonate Indicator Gas Exchange',
      zh: '保衛細胞氣孔開關機制 ＋ 葉片氣體交換與碳酸氫鹽指示劑變色邏輯',
      prompt: 'Teach a friend step-by-step (1) how guard cells open a stoma in bright light and how CO2 reaches photosynthetic mesophyll cells, and (2) how red hydrogencarbonate indicator changes colour in bright light, at the compensation point, and in darkness (always linking colour → CO2 level vs 0.03% → relative rates of photosynthesis & respiration).',
      links: [
        { label: 'Guard cells contain chloroplasts → photosynthesis produces glucose → water potential decreases', alts: ['guard cells', 'chloroplasts', 'glucose', 'water potential decreases', 'lower water potential'] },
        { label: 'Water enters guard cells by osmosis → become turgid → thicker inner wall curves outwards → stoma opens', alts: ['osmosis', 'turgid', 'thicker inner', 'curve outwards', 'stoma opens'] },
        { label: 'CO2 diffuses through stoma into substomatal air space → dissolves in water film on mesophyll cells', alts: ['substomatal air space', 'air spaces', 'water film', 'mesophyll'] },
        { label: 'Bright light: photosynthesis > respiration → net CO2 uptake (<0.03%) → indicator turns purple', alts: ['purple', 'net uptake of co2', 'net co2 uptake', 'lower than 0.03', '0.03%'] },
        { label: 'Compensation point (dim light): photosynthesis = respiration → no net gas exchange (~0.03%) → remains red', alts: ['compensation point', 'no net gas exchange', 'remains red', 'equals'] },
        { label: 'Darkness: respiration only → net CO2 release (>0.03%) → indicator turns yellow', alts: ['yellow', 'respiration only', 'net release of co2', 'net co2 release', 'higher than 0.03'] }
      ],
      model: 'Under bright light, guard cells (which contain chloroplasts) carry out photosynthesis to produce soluble glucose, so their water potential decreases below that of neighbouring epidermal cells. Water enters guard cells by osmosis, making them turgid; because their inner cell wall is thicker and less stretchable than the outer wall, the guard cells curve outwards and the stoma opens. Atmospheric CO2 diffuses through the stoma into the substomatal air space, dissolves in the thin water film on spongy mesophyll cells, and diffuses into photosynthetic cells. In a tightly stoppered tube with red hydrogencarbonate indicator: under bright light, the rate of photosynthesis exceeds the rate of respiration, causing a net uptake of CO2 so CO2 concentration drops below 0.03% and the indicator turns purple. At the compensation point (dim light), the rate of photosynthesis equals the rate of respiration, so there is no net gas exchange (CO2 stays ~0.03%) and the indicator remains red. In darkness, respiration occurs alone (no photosynthesis), causing a net release of CO2 (>0.03%) so the indicator turns yellow.'
    },
    {
      id: 'fy22',
      title: 'Menstrual Cycle: Oestrogen Feedback Switch & Progesterone Maintenance',
      zh: '月經週期雌激素「負→正反饋」切換、排卵黃體形成與孕酮／hCG 內膜維持機制',
      prompt: 'Walk through the hormonal logic of a 28-day menstrual cycle: how FSH starts follicle development, why oestrogen switches from negative feedback to positive feedback before Day 14 to trigger ovulation and yellow body formation, how progesterone maintains the uterine lining, and what differs between no fertilisation (menstruation + cycle restart) and implantation (hCG + placenta).',
      links: [
        { label: 'Pituitary secretes FSH → stimulates follicle development → developing follicles secrete oestrogen (repairs & thickens uterine lining)', alts: ['pituitary', 'fsh', 'follicle development', 'oestrogen', 'estrogen', 'repair and thicken'] },
        { label: 'Low/rising oestrogen exerts negative feedback inhibiting FSH; very high oestrogen just before Day 14 exerts positive feedback triggering LH (and FSH) surge', alts: ['negative feedback', 'positive feedback', 'very high', 'lh surge', 'surge of lh'] },
        { label: 'High LH stimulates ovulation (release of mature ovum) and transforms ruptured follicle into yellow body', alts: ['ovulation', 'release', 'ruptured follicle', 'yellow body'] },
        { label: 'Yellow body secretes progesterone & oestrogen → maintains uterine lining + negative feedback inhibits FSH & LH', alts: ['progesterone', 'maintains', 'inhibit fsh', 'inhibiting fsh', 'inhibit pituitary'] },
        { label: 'No fertilisation: yellow body degenerates → progesterone drops → breakdown of uterine lining (menstruation) & removal of inhibition restarts FSH', alts: ['degenerates', 'menstruation', 'breakdown of the uterine lining', 'removal of inhibition', 'restarts'] },
        { label: 'Implantation: developing placenta secretes hCG → prevents yellow body degeneration (Week 10 placenta directly secretes progesterone & oestrogen)', alts: ['implantation', 'placenta', 'hcg', 'prevents degeneration', 'week 10'] }
      ],
      model: 'During Days 1–5, the pituitary gland secretes FSH to stimulate follicle development in the ovary. Developing follicles secrete oestrogen, which stimulates repair and thickening of the uterine lining. Initially, low-to-moderate rising oestrogen exerts negative feedback on the pituitary gland, inhibiting FSH secretion. Just before Day 14, however, oestrogen reaches a very high level and switches to positive feedback on the pituitary gland, triggering a sharp surge of LH (and FSH). High LH stimulates ovulation (rupture of the mature follicle to release the mature ovum) and stimulates the ruptured follicle to transform into a yellow body. The yellow body secretes progesterone and oestrogen, which maintains the thickness of the uterine lining and exerts negative feedback inhibiting FSH and LH so no new follicles develop or ovulate. If no fertilisation occurs, the yellow body degenerates around Days 25–28; progesterone and oestrogen fall sharply, causing breakdown of the uterine lining (menstruation), while removal of inhibition allows the pituitary gland to secrete FSH again and restart the cycle. If implantation occurs, the developing placenta secretes hCG, which prevents degeneration of the yellow body so progesterone stays high and menstruation stops; around Week 10, the fully developed placenta directly secretes oestrogen and progesterone to maintain pregnancy.'
    }
  ]
};
