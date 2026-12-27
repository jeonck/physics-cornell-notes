/* 일반물리 코넬 노트 데이터 (mc5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "mc-density-elasticity",
 "s": "mc",
 "area": "물질·유체·열",
 "title": "밀도와 탄성: 응력·변형·탄성률",
 "kw": [
  "density",
  "stress",
  "strain",
  "Young's modulus",
  "bulk modulus",
  "compressibility",
  "Hooke's law",
  "elastic limit"
 ],
 "cues": [
  [
   "매질의 음속을 결정하는 두 성질은 무엇이고, 각각 음속을 어느 방향으로 바꾸는가?",
   "강성(stiffness, 유체·연부조직에서는 체적탄성률 bulk modulus B)과 관성(밀도 density ρ)이다. c = √(B/ρ)이므로 강성이 크면 빨라지고 밀도가 크면 느려진다. 고체·액체가 기체보다 빠른 것은 밀도 때문이 아니라 B가 압도적으로 크기 때문이다."
  ],
  [
   "응력(stress)과 변형(strain)은 각각 무엇이고, 탄성률이 “물체”가 아니라 “물질”의 성질인 이유는?",
   "응력 = F/A(단위 Pa), 변형 = ΔL/L₀(무차원)이다. 둘 다 크기를 나눠 정규화했기 때문에 그 비인 탄성률(elastic modulus)은 시료의 굵기·길이와 무관한 물질 성질이 된다. 반면 용수철 상수 k = YA/L₀는 모양에 따라 달라지는 물체의 성질이다."
  ],
  [
   "후크 법칙(Hooke's law)을 그대로 써도 되는 조건은 무엇이고, 벗어나면 무슨 일이 생기나?",
   "응력이 비례 한계·탄성 한계(elastic limit) 안에 있고 변형이 작을 때만 응력 ∝ 변형이 성립한다. 한계를 넘으면 하중을 치워도 원래 길이로 돌아오지 않는 소성 변형(plastic deformation)이 생기고, 더 가면 파단된다."
  ],
  [
   "문제를 보고 Young's modulus, shear modulus, bulk modulus 중 무엇을 쓸지 어떻게 고르나?",
   "힘이 길이 방향으로 늘이거나 누르면 Y, 면에 평행하게 비틀면 전단 탄성률 S, 사방에서 같은 압력이 부피를 줄이면 B를 쓴다. 유체는 전단을 버티지 못하므로 B만 의미가 있고, 그래서 유체 속에서는 종파(longitudinal wave)만 전파된다."
  ],
  [
   "압축률(compressibility)은 무엇이고 물 1.0 L에 1.0×10⁷ Pa를 더하면 부피는 대략 얼마나 줄어드나?",
   "압축률 = 1/B로, 압력 1 Pa당 부피 변화 비율이다. 물의 B = 2.2×10⁹ Pa(OpenStax College Physics 2e 표 5.3)이므로 ΔV/V = 1.0×10⁷/2.2×10⁹ ≈ 0.45 %, 즉 약 4.5 mL 줄어든다. ‘비압축성’은 근사일 뿐이다."
  ],
  [
   "지방은 근육보다 밀도가 작은데도 음속이 더 느리다. 이것이 알려 주는 것은 무엇인가?",
   "OpenStax 17.7절 표에서 지방 925 kg/m³·1450 m/s, 근육 1075 kg/m³·1590 m/s이다. 밀도만 보면 지방이 빨라야 하지만 실제로는 지방의 강성(B = ρc²)이 훨씬 작아서 느리다. 음속은 밀도 하나가 아니라 강성과 밀도의 비가 결정한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 밀도(density) ρ = m/V: 단위 부피에 든 질량, 즉 매질의 **관성**. 단위 kg/m³ (1 g/cm³ = 1000 kg/m³, 1 g/mL = 1 g/cm³).\n- 응력(stress) = F/A [Pa = N/m²], 변형(strain) = ΔL/L₀ [무차원], 탄성률(elastic modulus) = 응력/변형 [Pa]. 탄성률은 매질의 **강성(stiffness)**.\n- 후크 법칙(Hooke's law): 탄성 한계 안에서 응력 ∝ 변형. 물체 단위로 쓰면 F = kx, 물질 단위로 쓰면 F/A = Y·ΔL/L₀ 이고 둘은 k = YA/L₀ 로 이어진다.\n- 이 주제의 목적지: c = √(B/ρ). 소리(초음파)의 속력은 매질의 **강성 ÷ 관성**으로 정해진다.\n\n## 2. 원리 (모델과 직관)\n### 질량-용수철 사슬 모델\n매질을 작은 덩어리(질량 = 관성)가 용수철(강성)로 이어진 사슬로 생각하자. 한 덩어리를 밀면 용수철이 눌리고, 눌린 용수철이 이웃 덩어리를 민다. 용수철이 **뻣뻣할수록** 이웃이 빨리 반응하고, 덩어리가 **무거울수록** 가속이 늦다. 그래서 전달 속력은 √(강성/관성) 꼴이 된다. 같은 구조가 용수철 진동의 ω = √(k/m)에도 나온다(상세는 '단순조화운동: 용수철 진동').\n\n### 세 가지 탄성률 (값: OpenStax College Physics 2e 표 5.3, 단위 ×10⁹ Pa)\n| 이름 | 하중 방식 | 변형 | 식 | 예 |\n|---|---|---|---|---|\n| Young's modulus Y | 길이 방향 인장·압축 | ΔL/L₀ | F/A = Y·ΔL/L₀ | 강철 210, 뼈(인장) 16, 힘줄 1 |\n| shear modulus S | 면에 평행한 힘(비틀기) | Δx/L₀ | F/A = S·Δx/L₀ | 강철 80, 유리 20 |\n| bulk modulus B | 사방에서 같은 압력 | ΔV/V₀ | ΔP = −B·ΔV/V₀ | 물 2.2, 수은 25, 강철 130 |\n\n- 유체는 전단을 버티지 못한다(S ≈ 0). 그래서 유체 속 파동은 종파(longitudinal wave)뿐이고, 연부조직도 진단 초음파에서는 주로 종파로 다룬다.\n- 압축률(compressibility) = 1/B. 물을 ‘비압축성’이라고 부르는 것은 근사다. B가 유한하기 때문에 아주 조금 압축되고, **바로 그 압축 덕분에 소리가 전달된다.**\n- 부호: ΔP > 0이면 ΔV < 0이므로 식에 − 가 붙는다. 크기만 물으면 |ΔV|/V = ΔP/B.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 결정하지 않는 것 |\n|---|---|---|\n| 밀도 ρ | 물질의 종류, 온도·압력 | 시료의 크기 |\n| 탄성률 Y, S, B | 물질(원자·분자 결합의 세기) | 시료의 모양·크기 |\n| 용수철 상수 k = YA/L₀ | 물질 + 모양(A, L₀) | 가한 힘 |\n| 늘어난 길이 ΔL | 힘 F, 원래 길이 L₀, 면적 A, Y | — |\n| 음속 c = √(B/ρ) | 매질의 강성과 밀도 | 진동수, 진폭 |\n\n## 3. 문제 푸는 절차\n~~~text\n① 하중 방식 판별: 늘이기·누르기 → Y, 비틀기 → S, 사방 압력 → B\n② 단위 통일: cm² → ×10⁻⁴ m², mm² → ×10⁻⁶ m², GPa → ×10⁹ Pa\n③ 응력 = F/A → 변형 = 응력/탄성률 → ΔL = 변형 × L₀\n④ 검산: 변형은 무차원이고 탄성 범위면 대개 1 % 미만, Pa/Pa 상쇄 확인\n⑤ 음속 문제: 강성이 몇 배, 밀도가 몇 배인지 먼저 비율로 판단 → c ∝ √(B/ρ)\n~~~\n\n## 4. 파이썬으로 계산·검산\n표의 밀도·음속으로 거꾸로 강성 B = ρc²를 계산해 보면 ‘지방이 왜 느린가’가 숫자로 보인다.\n~~~python\nimport math\n# OpenStax College Physics 17.7절 표: (밀도 kg/m^3, 음속 m/s)\nmedia = {'water': (1000, 1500), 'fat': (925, 1450), 'muscle': (1075, 1590)}\nfor name, (rho, c) in media.items():\n    B_GPa = rho * c**2 / 1e9\n    print(f'{name:7s} rho={rho} kg/m^3  c={c} m/s  B=rho*c^2={B_GPa:.2f} GPa')\n# 표 5.3의 물 B = 2.2 GPa로 예측한 음속\nc_water = math.sqrt(2.2e9 / 1000)\nprint(f'sqrt(B/rho) for water = {c_water:.0f} m/s')\nassert abs(c_water - 1500) / 1500 < 0.02          # 2 % 안에서 일치\n# 비례 관계: B 4배 -> c 2배, rho 2배 -> c 1/sqrt(2)배\nassert math.isclose(math.sqrt(4), 2.0)\nassert math.isclose(math.sqrt(1/2), 0.7071, rel_tol=1e-4)\n~~~\n같은 힘이라도 강성이 다르면 늘어나는 양이 수만 배 차이 난다.\n~~~python\nimport math\nF_N, A_m2, L0_m = 500, 0.50e-4, 0.15     # 500 N, 0.50 cm^2, 15 cm (예시 값)\nfor name, Y_Pa in [('tendon', 1e9), ('bone(tension)', 16e9), ('steel', 210e9)]:\n    stress = F_N / A_m2\n    dL_mm = stress / Y_Pa * L0_m * 1e3\n    print(f'{name:14s} stress={stress:.1e} Pa  dL={dL_mm:.4f} mm')\nassert math.isclose(F_N / A_m2 / 1e9 * L0_m, 1.5e-3)  # 힘줄 1.5 mm\n~~~\n\n## 5. 흔한 오개념과 함정\n- **“밀도가 크면 소리가 빠르다.”** 밀도는 분모다. 고체에서 빠른 이유는 강성이 크기 때문. 지방(밀도 작음)이 근육보다 느린 것이 반례다.\n- **일상어 elastic과 물리의 탄성률.** 일상에서 ‘탄력 있다’는 잘 늘어난다는 뜻이지만, 탄성률이 큰 물질은 **덜** 늘어난다(뻣뻣하다). 고무의 Y는 강철보다 훨씬 작다.\n- **면적 단위 실수.** 0.50 cm² = 0.50×10⁻⁴ m². cm²를 그대로 넣으면 응력이 10⁴배 틀린다. 지름을 주면 A = π(d/2)²로 반지름부터.\n- **변형률을 %로 쓰고 그대로 곱하기.** 0.80 %는 0.0080이다.\n- **비압축성 = 음속 무한대?** 비압축은 근사일 뿐이다. B = 2.2×10⁹ Pa라는 유한한 값이 물의 음속 약 1.5×10³ m/s를 만든다.\n- **실험(밀도 측정)에서의 유효숫자.** 질량은 저울로 정밀하게 재도 부피를 자로 재면 부피 쪽 유효숫자가 결과를 제한한다. 결과의 자릿수는 가장 거친 측정에 맞춘다.\n\n## 6. 초음파로 가는 다리\n| 매질 (OpenStax 17.7절 표) | 밀도 kg/m³ | 음속 m/s | 읽을 점 |\n|---|---|---|---|\n| 공기 | 1.3 | 330 | 강성이 극히 작음 → 느리고 임피던스 낮음 |\n| 물 | 1000 | 1500 | 연부조직과 비슷 |\n| 지방 | 925 | 1450 | 밀도 작지만 강성이 더 작아 느림 |\n| 근육(평균) | 1075 | 1590 | 강성이 커서 빠름 |\n| 뼈(편차 큼) | 1400–1900 | 4080 | 강성이 매우 커서 매우 빠름 |\n- 장비는 연부조직 평균 1540 m/s를 가정해 깊이를 계산한다. 실제 음속이 다르면 깊이 표시가 어긋난다 → 상세는 '매질별 음속과 1540 m/s 가정'.\n- 탄성 영상(elastography)은 조직의 ‘딱딱함’을 영상화하는 기법이다. 원리의 뿌리는 이 주제와 같다: 전단파의 속력은 √(S/ρ)이므로 속력을 재면 강성을 거꾸로 추정할 수 있다(다리 수준의 개념).\n- 밀도 × 음속 = 음향 임피던스 Z = ρc 가 반사량을 정한다 → '반사·투과와 음향 임피던스'.\n\n> 메타인지 포인트: ‘고체는 빽빽해서 소리가 빠르다’는 설명이 입에서 나오면 경고 신호다. 스스로 “밀도가 2배면 음속은? 강성이 4배면?”을 즉답(1/√2배, 2배)할 수 있는지, 그리고 지방·근육 표를 보고 B = ρc²로 강성 차이를 설명할 수 있는지로 이해를 점검하라.",
 "sum": "밀도는 관성, 탄성률(Young·shear·bulk modulus)은 강성이며, 응력(F/A)과 변형(ΔL/L₀)의 비로 정의돼 물질 고유의 성질이 된다. 후크 법칙은 탄성 한계 안에서만 성립한다. 음속은 c = √(B/ρ)로 강성이 클수록 빠르고 밀도가 클수록 느리며, 이것이 조직별 음속 차이와 1540 m/s 가정의 물리적 뿌리다.",
 "terms": [
  {
   "en": "density",
   "ko": "밀도",
   "d": "ρ = m/V, 단위 kg/m³. 매질의 관성. g/cm³ ↔ kg/m³는 ×1000"
  },
  {
   "en": "stress",
   "ko": "응력",
   "d": "단위 면적당 힘 F/A, 단위 Pa. 압력과 같은 차원"
  },
  {
   "en": "strain",
   "ko": "변형(률)",
   "d": "ΔL/L₀ 처럼 원래 크기 대비 변화 비율. 무차원. 퍼센트로 주면 소수로 바꿀 것"
  },
  {
   "en": "Young's modulus",
   "ko": "영률(인장 탄성률)",
   "d": "길이 방향 응력/변형. 강철 210×10⁹ Pa, 힘줄 1×10⁹ Pa(OpenStax 표 5.3)"
  },
  {
   "en": "shear modulus",
   "ko": "전단 탄성률",
   "d": "면에 평행한 힘에 대한 강성. 유체는 거의 0 → 유체에는 횡파가 거의 없음"
  },
  {
   "en": "bulk modulus",
   "ko": "체적 탄성률",
   "d": "ΔP = −B·ΔV/V₀. 유체·연부조직 음속 c = √(B/ρ)의 강성 항"
  },
  {
   "en": "compressibility",
   "ko": "압축률",
   "d": "1/B. 잘 눌리는 정도. 공기는 매우 크고 물은 매우 작다"
  },
  {
   "en": "Hooke's law",
   "ko": "후크 법칙",
   "d": "F = kx 또는 응력 ∝ 변형. 탄성 한계 안에서만"
  },
  {
   "en": "elastic limit",
   "ko": "탄성 한계",
   "d": "이 이상 하중을 주면 원래 모양으로 돌아오지 않음(plastic deformation)"
  },
  {
   "en": "stiffness",
   "ko": "강성",
   "d": "변형에 버티는 정도. 강성↑ → 음속↑. SPI에서도 “stiffness ↑, propagation speed ↑”로 출제"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 0.250 kg tissue phantom has a volume of 2.38×10⁻⁴ m³. Determine its density in kg/m³. Round to three significant figures.",
   "steps": [
    "① ρ = m/V",
    "② ρ = 0.250 kg / 2.38×10⁻⁴ m³ = 1050.4 kg/m³",
    "③ 유효숫자 3자리 → 1.05×10³ kg/m³",
    "④ 검산: 물(1000)보다 약간 큼 — 연부조직다운 값 ✓"
   ],
   "ans": "1.05×10³ kg/m³",
   "py": "m_kg, V_m3 = 0.250, 2.38e-4\nrho = m_kg / V_m3\nassert abs(rho - 1050) < 1\nassert float(f'{rho:.3g}') == 1050.0\nprint(f'rho = {rho:.4g} kg/m^3 -> 1.05e3 kg/m^3')"
  },
  {
   "lvl": 2,
   "q": "A tendon (Young's modulus 1.0×10⁹ Pa, OpenStax Table 5.3) has a cross-sectional area of 0.50 cm² and a length of 15 cm. A force of 500 N (example value) stretches it. How much does it elongate? Express your answer in mm.",
   "steps": [
    "① A = 0.50 cm² = 0.50×10⁻⁴ m²",
    "② 응력 = F/A = 500/0.50×10⁻⁴ = 1.0×10⁷ Pa",
    "③ 변형 = 응력/Y = 1.0×10⁷/1.0×10⁹ = 0.010",
    "④ ΔL = 0.010 × 0.15 m = 1.5×10⁻³ m = 1.5 mm",
    "⑤ 검산: 변형 1 % — 탄성 범위의 작은 변형 ✓"
   ],
   "ans": "약 1.5 mm",
   "py": "F, A, L0, Y = 500, 0.50e-4, 0.15, 1.0e9\nstress = F / A\nstrain = stress / Y\ndL_mm = strain * L0 * 1e3\nassert abs(stress - 1.0e7) < 1\nassert abs(dL_mm - 1.5) < 1e-9\nprint(f'stress={stress:.1e} Pa, strain={strain:.3f}, dL={dL_mm:.1f} mm')"
  },
  {
   "lvl": 2,
   "q": "The bulk modulus of a medium is increased by a factor of 4 while its density stays the same. By what factor does the speed of sound change? What if instead the density doubles while the bulk modulus stays the same?",
   "steps": [
    "① c = √(B/ρ) → c ∝ √B, c ∝ 1/√ρ",
    "② B ×4 → c ×√4 = ×2",
    "③ ρ ×2 → c ×1/√2 ≈ ×0.707",
    "④ 검산: 강성↑ 빨라짐, 관성↑ 느려짐 — 방향 일치 ✓"
   ],
   "ans": "B 4배 → 2배, ρ 2배 → 약 0.707배",
   "py": "import math\ndef c(B, rho):\n    return math.sqrt(B / rho)\nbase = c(2.2e9, 1000)\nassert math.isclose(c(4 * 2.2e9, 1000) / base, 2.0)\nr = c(2.2e9, 2000) / base\nassert math.isclose(r, 1 / math.sqrt(2))\nprint(f'B x4 -> x{c(4*2.2e9,1000)/base:.3f}, rho x2 -> x{r:.3f}')"
  },
  {
   "lvl": 2,
   "q": "물 1.00 L에 압력을 1.0×10⁷ Pa(대기압의 약 100배, 예시) 더 가하면 부피는 몇 mL 줄어드는가? 물의 B = 2.2×10⁹ Pa(OpenStax 표 5.3).",
   "steps": [
    "① |ΔV| = V₀·ΔP/B",
    "② ΔP/B = 1.0×10⁷/2.2×10⁹ = 4.5×10⁻³",
    "③ |ΔV| = 1.00×10⁻³ m³ × 4.5×10⁻³ = 4.5×10⁻⁶ m³",
    "④ 1 mL = 10⁻⁶ m³ → 4.5 mL (0.45 %)",
    "⑤ 검산: 100기압에도 0.5 % 미만 — ‘거의 비압축’과 일치 ✓"
   ],
   "ans": "약 4.5 mL (2 유효숫자)",
   "py": "V0_m3, dP, B = 1.00e-3, 1.0e7, 2.2e9\ndV_mL = V0_m3 * dP / B * 1e6\nassert abs(dV_mL - 4.545) < 0.01\nprint(f'dV = {dV_mL:.1f} mL ({dP/B*100:.2f} %)')"
  },
  {
   "lvl": 3,
   "q": "가상의 연부조직이 B = 2.5×10⁹ Pa, ρ = 1060 kg/m³라고 하자(예시 값). ① 음속을 구하라. ② 장비는 1540 m/s를 가정한다. 실제 깊이 4.00 cm인 경계가 지방(1450 m/s, OpenStax 17.7절 표)만 지나온다면 화면에는 몇 cm로 표시되는가?",
   "steps": [
    "① c = √(B/ρ) = √(2.5×10⁹/1060) = √(2.36×10⁶) ≈ 1.54×10³ m/s",
    "② 왕복 시간 t = 2d/c_실제 = 2 × 0.0400/1450 = 5.517×10⁻⁵ s",
    "③ 표시 깊이 = c_가정 × t / 2 = 1540 × 5.517×10⁻⁵ / 2 = 0.04248 m",
    "④ 표시 깊이 ≈ 4.25 cm (실제보다 약 6 % 깊게)",
    "⑤ 검산: 실제가 느리면 시간이 길어져 더 깊게 표시 ✓ (비율 1540/1450)"
   ],
   "ans": "① 약 1.54×10³ m/s ② 약 4.25 cm",
   "py": "import math\nc = math.sqrt(2.5e9 / 1060)\nassert abs(c - 1535.7) < 1\nt_s = 2 * 0.0400 / 1450\nd_disp_cm = 1540 * t_s / 2 * 100\nassert abs(d_disp_cm - 4.00 * 1540 / 1450) < 1e-9\nassert abs(d_disp_cm - 4.25) < 0.005\nprint(f'c = {c:.0f} m/s, displayed depth = {d_disp_cm:.2f} cm')"
  }
 ],
 "traps": [
  {
   "wrong": "소리는 공기보다 물에서 빠르다. 물이 공기보다 약 770배 빽빽하기(밀도가 크기) 때문이다.",
   "why": "밀도는 c = √(B/ρ)의 분모라서 그 자체로는 소리를 느리게 만든다. 물이 빠른 이유는 체적탄성률이 공기보다 훨씬 더 크게 증가하기 때문이다.",
   "fix": "‘강성 ÷ 관성’으로 설명한다: 물은 밀도도 크지만 강성이 그보다 압도적으로 커서 c가 커진다.",
   "py": "import math\n# 밀도만 770배 늘고 강성이 같다면 음속은 오히려 줄어든다\nprint(round(math.sqrt(1 / 770), 4), '배')\nassert math.sqrt(1 / 770) < 1"
  },
  {
   "wrong": "0.50 cm²인 힘줄에 500 N이 걸리면 응력은 500/0.50 = 1000 Pa이다.",
   "why": "면적을 m²로 바꾸지 않았다. 1 cm² = 10⁻⁴ m²이므로 응력이 10⁴배 작게 나왔다.",
   "fix": "A = 0.50×10⁻⁴ m² → 응력 = 1.0×10⁷ Pa.",
   "py": "A_m2 = 0.50 * 1e-4\nprint(500 / A_m2, 'Pa')\nassert abs(500 / A_m2 - 1.0e7) < 1"
  },
  {
   "wrong": "강철은 탄성률이 매우 크니까 ‘탄력이 좋아서’ 고무보다 잘 늘어난다.",
   "why": "탄성률은 같은 응력에서 변형이 얼마나 작은지를 나타내는 강성이다. 탄성률이 크면 덜 늘어난다. 일상어 ‘탄력’과 물리 용어 modulus를 혼동했다.",
   "fix": "Y가 클수록 ΔL = (F/A)·L₀/Y 가 작다. 강철은 고무보다 훨씬 덜 늘어난다."
  },
  {
   "wrong": "물은 비압축성이므로 B = ∞이고, 따라서 물속 음속도 무한대여야 한다.",
   "why": "비압축성은 흐름 문제에서 쓰는 근사다. 실제 B는 2.2×10⁹ Pa로 유한하며, 미세한 압축·팽창이 바로 소리 그 자체다.",
   "fix": "c = √(2.2×10⁹/1000) ≈ 1.48×10³ m/s, 표값 1500 m/s와 2 % 이내로 일치.",
   "py": "import math\nc = math.sqrt(2.2e9 / 1000)\nprint(round(c), 'm/s')\nassert 1400 < c < 1600"
  }
 ],
 "essay": {
  "q": "밀도와 탄성률이 매질의 음속을 결정하는 원리를 질량-용수철 모델로 설명하고, 지방·근육·뼈·공기의 음속 차이와 초음파 장비의 1540 m/s 가정이 가지는 의미를 연결하라.",
  "intro": "매질은 관성(밀도)을 가진 작은 덩어리들이 강성(탄성률)을 가진 용수철로 이어진 계로 볼 수 있고, 파동의 속력은 이 둘의 비 c = √(B/ρ)로 정해진다.",
  "body": [
   "응력 F/A와 변형 ΔL/L₀를 정의하고, 그 비인 탄성률(Young·shear·bulk modulus)이 시료 모양과 무관한 물질 성질임을 설명한다. 유체는 전단 강성이 없어 B만 남고 종파만 전파된다.",
   "강성이 크면 이웃 덩어리가 빨리 반응해 빨라지고, 밀도가 크면 가속이 늦어 느려진다. 따라서 ‘빽빽해서 빠르다’는 설명은 틀렸다.",
   "OpenStax 표의 지방(925 kg/m³, 1450 m/s)과 근육(1075 kg/m³, 1590 m/s)을 B = ρc²로 비교하면 지방이 밀도는 작아도 강성이 훨씬 작아 느리다. 뼈는 강성이 매우 커 4080 m/s, 공기는 강성이 극히 작아 330 m/s다.",
   "장비는 연부조직 평균 1540 m/s를 가정해 왕복 시간을 깊이로 바꾸므로, 실제 음속이 다른 조직을 지나면 깊이가 어긋나 표시된다(느리면 깊게)."
  ],
  "concl": "결국 조직별 음속 차이와 깊이 오차는 모두 ‘강성 ÷ 관성’이라는 한 가지 원리에서 나온다.",
  "kw": [
   "density",
   "bulk modulus",
   "stiffness",
   "c = √(B/ρ)",
   "stress",
   "strain",
   "1540",
   "종파"
  ]
 },
 "rel": [
  "wv-wave-speed-medium",
  "wv-sound-speed-tissue",
  "mc-pressure-buoyancy"
 ],
 "runs": [
  "water   rho=1000 kg/m^3  c=1500 m/s  B=rho*c^2=2.25 GPa\nfat     rho=925 kg/m^3  c=1450 m/s  B=rho*c^2=1.94 GPa\nmuscle  rho=1075 kg/m^3  c=1590 m/s  B=rho*c^2=2.72 GPa\nsqrt(B/rho) for water = 1483 m/s",
  "tendon         stress=1.0e+07 Pa  dL=1.5000 mm\nbone(tension)  stress=1.0e+07 Pa  dL=0.0938 mm\nsteel          stress=1.0e+07 Pa  dL=0.0071 mm"
 ]
},
{
 "id": "mc-pressure-buoyancy",
 "s": "mc",
 "area": "물질·유체·열",
 "title": "압력·파스칼 원리·부력",
 "kw": [
  "pressure",
  "pascal",
  "gauge pressure",
  "absolute pressure",
  "Pascal's principle",
  "Archimedes' principle",
  "buoyant force",
  "mmHg"
 ],
 "cues": [
  [
   "정지한 유체 속 압력이 깊이에만 의존하고 용기의 모양이나 넓이와 무관한 이유는?",
   "각 높이의 얇은 유체 층이 정지해 있으려면 아래쪽 압력이 그 위 유체 기둥의 무게를 받쳐야 한다. 단위 면적당 위 기둥 무게는 ρgh라서 면적이 약분되고, P = P₀ + ρgh가 된다. 같은 깊이면 용기 모양과 상관없이 압력이 같다."
  ],
  [
   "부력(buoyant force)은 왜 생기고, 크기는 무엇이 결정하는가?",
   "물체 아랫면이 윗면보다 깊어 압력이 크므로 위로 향하는 순힘이 생긴다. 크기는 잠긴 부피만큼 밀려난 유체의 무게 F_B = ρ_유체·V_잠김·g이다(Archimedes’ principle). 물체의 재질·질량·깊이는 직접 관여하지 않는다."
  ],
  [
   "어떤 물체가 뜰지 가라앉을지, 뜬다면 얼마나 잠길지는 어떻게 판단하나?",
   "물체의 평균 밀도와 유체 밀도를 비교한다. 평균 밀도가 작으면 뜨고, 뜬 상태에서는 무게 = 부력이므로 잠긴 비율 = ρ_물체/ρ_유체이다. 무게가 아니라 밀도로 판단해야 한다."
  ],
  [
   "계기압(gauge pressure)과 절대압(absolute pressure) 중 무엇을 써야 하는지 어떻게 고르나?",
   "대기압을 기준(0)으로 잰 값이 계기압이고, 혈압·타이어 압력이 여기에 해당한다. 절대압 = 계기압 + 대기압이며, 이상기체 법칙처럼 분자 충돌 전체를 다루는 식에는 반드시 절대압을 넣는다."
  ],
  [
   "1 atm을 Pa, mmHg, psi로 말하고, 혈압 120 mmHg는 몇 kPa인가?",
   "1 atm = 1.013×10⁵ Pa = 760 mmHg ≈ 14.7 psi이므로 1 mmHg ≈ 133 Pa이다. 120 mmHg × 133.3 Pa ≈ 1.60×10⁴ Pa = 16.0 kPa이다."
  ],
  [
   "혈압 커프를 심장 높이에 맞추는 물리적 이유는 무엇이고, 20 cm 낮으면 대략 얼마나 차이 나나?",
   "혈액도 유체라서 높이차만큼 ρgh의 정수압 차가 더해진다. 혈액 밀도 1.05×10³ kg/m³(OpenStax 표 11.1)로 1050 × 9.8 × 0.20 ≈ 2.1×10³ Pa ≈ 15 mmHg만큼 높게 읽힌다. 기준 높이를 맞춰야 비교가 가능하다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 압력(pressure) P = F/A, 단위 파스칼 Pa = N/m². 압력은 **스칼라**이고, 유체는 닿는 모든 면에 수직으로 밀어낸다.\n- 정지 유체: P = P₀ + ρgh. 깊이 h와 유체 밀도 ρ만 중요하고 용기의 모양·넓이는 상관없다.\n- 계기압(gauge) = 절대압(absolute) − 대기압. 혈압·타이어 압력은 계기압.\n- 파스칼 원리(Pascal's principle): 밀폐된 유체의 한 곳에 더한 압력 변화는 유체 전체에 그대로 전달된다 → 유압 장치.\n- 아르키메데스 원리(Archimedes' principle): 부력 F_B = ρ_유체·V_잠김·g = 밀려난 유체의 무게.\n\n## 2. 원리 (모델과 직관)\n### 유체 기둥 모델\n깊이 h에 있는 넓이 A의 가상 바닥을 생각하자. 그 위 유체의 질량은 ρAh, 무게는 ρAhg. 바닥이 이 무게를 받쳐야 하므로 추가 압력 = ρAhg/A = ρgh. **A가 약분된다** — 그래서 좁은 관이든 넓은 호수든 같은 깊이면 같은 압력이다. 수은 기압계·혈압계(mmHg)도 이 원리로 ‘기둥 높이’를 압력 단위로 쓴다.\n\n### 부력은 압력 차이의 결과\n잠긴 상자의 윗면은 깊이 h₁, 아랫면은 h₂ > h₁. 아랫면이 받는 위쪽 힘 ρgh₂A가 윗면의 아래쪽 힘 ρgh₁A보다 크다. 순힘 = ρg(h₂ − h₁)A = ρgV. 옆면 힘은 서로 상쇄. 그래서 부력은 **깊이와 무관**(비압축 유체에서 완전히 잠긴 뒤)하고, **잠긴 부피**와 **유체 밀도**만 결정한다.\n\n### 압력 단위 환산\n| 단위 | 1 atm과의 관계 | 주로 쓰는 곳 |\n|---|---|---|\n| Pa (N/m²) | 1.013×10⁵ Pa | SI 계산 |\n| mmHg (torr) | 760 mmHg | 혈압, 도플러 압력차 |\n| psi (lb/in²) | 약 14.7 psi | 미국 타이어·가스통 |\n| cmH₂O | 1 cmH₂O = ρgh ≈ 98 Pa | 호흡기 압력 |\n- 1 mmHg = 1.013×10⁵/760 ≈ 133 Pa. 수은(밀도 13.6×10³ kg/m³, OpenStax 표 11.1) 76.0 cm 기둥의 ρgh가 1 atm과 맞는지 아래 코드로 확인.\n\n### 무엇이 무엇을 결정하나\n| 결과 | 결정하는 것 | 무관한 것 |\n|---|---|---|\n| 깊이 h의 압력 | P₀, ρ_유체, g, h | 용기 모양·넓이 |\n| 부력 크기 | ρ_유체, V_잠김, g | 물체 재질·질량·(완전 잠김 후) 깊이 |\n| 뜨는지 여부 | ρ_물체(평균) 대 ρ_유체 | 물체의 무게 그 자체 |\n| 뜰 때 잠긴 비율 | ρ_물체/ρ_유체 | 물체 크기 |\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: 압력(계기·절대?), 힘, 부력, 잠긴 비율\n② 깊이 압력: P = P₀ + ρgh  (계기압이면 ρgh만)\n③ 부력: F_B = ρ_유체 V_잠김 g → 뜨면 F_B = mg\n④ 유압: P 같음 → F₂/F₁ = A₂/A₁ (반지름 비의 제곱)\n⑤ 단위: mmHg ↔ Pa (133.3), cm → m, g/cm³ → ×1000\n⑥ 검산: 물 10 m ≈ 1 atm 추가, 부력 ≤ 완전 잠김 시 값\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\ng = 9.8\nP_atm = 1.013e5\nmmHg_Pa = P_atm / 760\n# 수은 76.0 cm 기둥의 rho*g*h가 1 atm인지\nP_hg = 13.6e3 * g * 0.760\nprint(f'1 mmHg = {mmHg_Pa:.1f} Pa, Hg column = {P_hg:.4g} Pa')\nassert abs(P_hg - P_atm) / P_atm < 0.005\n# 깊이별 계기압(물 1000, 해수 1025 kg/m^3)\nfor h_m in (1, 10, 12):\n    print(f'h={h_m:2d} m  water={1000*g*h_m/1e3:6.1f} kPa  seawater={1025*g*h_m/1e3:6.1f} kPa')\n# 커프가 심장보다 20 cm 낮을 때 더해지는 압력(혈액 1.05e3)\nextra_mmHg = 1050 * g * 0.20 / mmHg_Pa\nprint(f'cuff 20 cm below heart: +{extra_mmHg:.1f} mmHg')\nassert 15 < extra_mmHg < 16\n~~~\n~~~python\n# 해수에 뜬 얼음: 잠긴 비율 = rho_ice / rho_sea (OpenStax 표 11.1)\nfrac = 0.917 / 1.025\nprint(f'submerged fraction = {frac:.3f} ({frac*100:.1f} %)')\nassert abs(frac - 0.895) < 0.001\n~~~\n\n### 겉보기 무게와 밀도 측정 (실험에서 자주 쓰는 판단)\n- 물속에 매단 물체의 저울 눈금 = 겉보기 무게(apparent weight) = mg − F_B. 줄어든 몫이 곧 부력이다.\n- 완전히 잠기면 V_잠김 = V_물체 이므로 ρ_물체/ρ_물 = mg/(mg − 겉보기 무게) = 공기 중 무게/잃은 무게. 부피를 자로 재기 어려운 불규칙한 물체의 밀도를 이렇게 구한다(아르키메데스의 왕관 문제).\n- 예: 공기 중 2.70 N, 물속 1.70 N(예시) → 잃은 무게 1.00 N → 상대 밀도 2.70 → ρ ≈ 2.70×10³ kg/m³ (알루미늄 2.7×10³, OpenStax 표 11.1과 일치).\n- 판단 순서: ‘잠긴 부피를 아는가?’ → 알면 F_B 바로 계산, 모르면 무게 측정값 차이에서 F_B를 먼저 얻는다.\n\n## 5. 흔한 오개념과 함정\n- **“깊이 들어갈수록 부력이 커진다.”** 완전히 잠긴 뒤에는 위아래 압력이 똑같이 늘어 **차이**는 그대로다. 부력이 커지는 것은 잠기는 부피가 늘어나는 동안뿐.\n- **“무거운 것은 가라앉는다.”** 강철 배가 뜨는 이유는 평균 밀도(빈 공간 포함)가 물보다 작기 때문. 기준은 무게가 아니라 밀도.\n- **“압력은 아래로만 작용한다.”** 압력은 방향이 없는 스칼라이고, 유체는 모든 면을 수직으로 민다. 그래서 위로 향하는 부력이 생긴다.\n- **계기압을 이상기체 법칙에 넣기.** 타이어 32 psi(계기압)는 절대압으로 약 46.7 psi다. → '이상기체 법칙과 기체 분자 운동'.\n- **유압에서 반지름 비를 그대로 쓰기.** 힘 비는 면적 비 = 반지름 비의 **제곱**. 반지름 10배 → 힘 100배. 대신 움직인 거리는 1/100 (에너지 보존).\n- **mmHg는 수은 기준.** 같은 압력을 물·혈액 기둥으로 나타내면 밀도 비만큼(약 13배) 높아진다.\n\n## 6. 초음파로 가는 다리\n- 음압(acoustic pressure)은 주변 압력 위에서 압축(compression, +)·희박(rarefaction, −)으로 흔들리는 압력 변화다. 압력의 정의(F/A, 스칼라, 모든 방향)가 그대로 쓰인다 → 상세는 '소리: 압축·희박과 압력 진폭'.\n- 혈압 단위 mmHg는 도플러로 잰 속도에서 압력차를 추정하는 계산에 그대로 나온다 → '유체 흐름: 연속 방정식과 베르누이'.\n- 흐름을 만드는 것은 압력 자체가 아니라 **압력차(pressure gradient)**다 → '점성·저항·층류와 난류(혈류역학 기초)'.\n\n> 메타인지 포인트: ‘부력은 깊이에 따라 커진다’, ‘무거우면 가라앉는다’ 같은 직관이 남아 있는지 점검하라. 부력을 압력 차이(아랫면 − 윗면)로 유도해서 말로 설명할 수 있고, 계기압·절대압을 각각 어떤 식에 넣는지 즉답할 수 있으면 이해한 것이다.",
 "sum": "압력은 단위 면적당 수직 힘인 스칼라이며, 정지 유체에서는 P = P₀ + ρgh로 깊이에만 의존한다. 혈압처럼 대기압 기준 값이 계기압이고 기체 법칙에는 절대압을 쓴다. 파스칼 원리는 밀폐 유체의 압력 전달, 아르키메데스 원리는 위아래 압력 차에서 나오는 부력 ρ_유체·V_잠김·g를 설명한다.",
 "terms": [
  {
   "en": "pressure",
   "ko": "압력",
   "d": "P = F/A. 스칼라. 단위 Pa = N/m²"
  },
  {
   "en": "pascal (Pa)",
   "ko": "파스칼",
   "d": "1 N/m². 1 atm = 1.013×10⁵ Pa, kPa로 자주 표기"
  },
  {
   "en": "gauge pressure",
   "ko": "계기압",
   "d": "대기압을 0으로 잰 압력. 혈압·타이어 압력"
  },
  {
   "en": "absolute pressure",
   "ko": "절대압",
   "d": "계기압 + 대기압. 기체 법칙에 사용"
  },
  {
   "en": "hydrostatic pressure",
   "ko": "정수압",
   "d": "정지 유체의 무게로 생기는 압력 ρgh"
  },
  {
   "en": "Pascal's principle",
   "ko": "파스칼 원리",
   "d": "밀폐 유체에 더한 압력 변화가 전체에 그대로 전달. 유압 리프트·브레이크"
  },
  {
   "en": "Archimedes' principle",
   "ko": "아르키메데스 원리",
   "d": "부력 = 밀려난 유체의 무게. WebAssign의 “apparent weight” 문제"
  },
  {
   "en": "buoyant force",
   "ko": "부력",
   "d": "F_B = ρ_fluid·V_submerged·g. 위 방향"
  },
  {
   "en": "mmHg (torr)",
   "ko": "수은주 밀리미터",
   "d": "1 mmHg ≈ 133 Pa. 혈압과 도플러 압력차 단위"
  },
  {
   "en": "psi",
   "ko": "제곱인치당 파운드",
   "d": "pound per square inch. 1 atm ≈ 14.7 psi. 미국 일상 단위"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Convert a systolic blood pressure of 120 mmHg to kilopascals. Use 1 atm = 760 mmHg = 1.013×10⁵ Pa. Round to three significant figures.",
   "steps": [
    "① 1 mmHg = 1.013×10⁵/760 = 133.3 Pa",
    "② 120 × 133.3 = 1.600×10⁴ Pa",
    "③ = 16.0 kPa",
    "④ 검산: 1 atm(101 kPa)의 약 1/6 — 120/760 ≈ 0.158 ✓"
   ],
   "ans": "16.0 kPa (계기압)",
   "py": "mmHg = 1.013e5 / 760\nP_kPa = 120 * mmHg / 1e3\nassert abs(P_kPa - 16.0) < 0.05\nprint(f'{P_kPa:.1f} kPa')"
  },
  {
   "lvl": 2,
   "q": "A diver is 12.0 m below the surface of seawater (density 1025 kg/m³). Determine (a) the gauge pressure and (b) the absolute pressure. Take atmospheric pressure as 1.013×10⁵ Pa and g = 9.80 m/s².",
   "steps": [
    "① 계기압 = ρgh = 1025 × 9.80 × 12.0",
    "② = 1.205×10⁵ Pa ≈ 1.21×10⁵ Pa",
    "③ 절대압 = 1.013×10⁵ + 1.205×10⁵ = 2.22×10⁵ Pa",
    "④ 검산: 물 약 10 m당 1 atm → 12 m면 약 2.2 atm ✓"
   ],
   "ans": "(a) 1.21×10⁵ Pa (b) 2.22×10⁵ Pa",
   "py": "rho, g, h, P0 = 1025, 9.80, 12.0, 1.013e5\nPg = rho * g * h\nPa = P0 + Pg\nassert abs(Pg - 1.2054e5) < 10\nassert abs(Pa - 2.22e5) < 0.005e5\nprint(f'gauge={Pg:.3e} Pa, absolute={Pa:.3e} Pa')"
  },
  {
   "lvl": 2,
   "q": "In a hydraulic lift, the small piston has a radius of 2.0 cm and the large piston a radius of 20 cm. What force on the small piston can support a car weighing 1.5×10⁴ N? If the car rises 0.10 m, how far must the small piston move?",
   "steps": [
    "① 파스칼: F₁/A₁ = F₂/A₂",
    "② 면적 비 = (20/2.0)² = 100",
    "③ F₁ = 1.5×10⁴/100 = 1.5×10² N",
    "④ 부피 보존: d₁ = 100 × 0.10 m = 10 m",
    "⑤ 검산: 일 F₁d₁ = F₂d₂ = 1.5×10³ J — 에너지 공짜 없음 ✓"
   ],
   "ans": "150 N (1.5×10² N), 작은 피스톤 10 m 이동",
   "py": "import math\nratio = (20 / 2.0) ** 2\nF1 = 1.5e4 / ratio\nd1 = ratio * 0.10\nassert math.isclose(F1, 150.0)\nassert math.isclose(F1 * d1, 1.5e4 * 0.10)\nprint(f'F1={F1:.0f} N, d1={d1:.0f} m')"
  },
  {
   "lvl": 2,
   "q": "A sealed rubber ball is fully submerged in water at 1.0 m depth and then pushed down to 2.0 m (treat water as incompressible and the ball volume as fixed). What happens to the buoyant force? What would happen if the same ball were fully submerged in a liquid twice as dense?",
   "steps": [
    "① F_B = ρ_유체 V g: 깊이 항이 없다",
    "② 깊이 2배 → 위·아래 압력이 똑같이 증가 → 차이 불변 → F_B 같음",
    "③ 유체 밀도 2배 → F_B 2배",
    "④ 검산: 아랫면−윗면 압력차 = ρg(높이) 로 깊이와 무관 ✓"
   ],
   "ans": "깊이 변화: 그대로(×1), 밀도 2배 유체: 2배",
   "py": "g, V, H = 9.8, 1e-4, 0.05   # 공 부피, 위아래 높이차(예시)\ndef net(rho, depth_top):\n    return rho * g * (depth_top + H) - rho * g * depth_top\nassert abs(net(1000, 1.0) - net(1000, 2.0)) < 1e-9\nassert abs(net(2000, 1.0) / net(1000, 1.0) - 2) < 1e-12\nprint('depth x2 -> x1, density x2 -> x2')"
  },
  {
   "lvl": 3,
   "q": "정맥 수액 백(IV bag)의 수액이 바늘 끝에서 정맥압보다 높은 계기압을 가져야 들어간다. 정맥압을 15 mmHg(예시), 수액 밀도를 1.00×10³ kg/m³라 할 때 백을 바늘보다 최소 몇 cm 높이 걸어야 하는가? (흐름 저항은 무시)",
   "steps": [
    "① 필요 조건: ρgh ≥ P_정맥",
    "② P_정맥 = 15 × 133.3 = 2.0×10³ Pa",
    "③ h = P/(ρg) = 2000/(1000 × 9.8) = 0.204 m",
    "④ 약 20 cm 이상 (실제로는 저항 때문에 더 높게 건다)",
    "⑤ 검산: 1 mmHg ≈ 13.6 mmH₂O → 15 mmHg ≈ 20 cmH₂O ✓"
   ],
   "ans": "약 20 cm (0.20 m) 이상",
   "py": "mmHg = 1.013e5 / 760\nh_m = 15 * mmHg / (1000 * 9.8)\nassert abs(h_m - 0.204) < 0.001\nassert abs(15 * 13.6 / 10 - h_m * 100) < 0.5\nprint(f'h = {h_m*100:.0f} cm')"
  }
 ],
 "traps": [
  {
   "wrong": "잠수부가 더 깊이 내려가면 수압이 커지므로 받는 부력도 커진다.",
   "why": "부력은 위아래 압력의 ‘차이’에서 나온다. 깊어지면 윗면·아랫면 압력이 같은 만큼 늘어 차이는 그대로다(비압축 유체, 부피 일정 가정).",
   "fix": "F_B = ρ_유체 V_잠김 g — 깊이 항이 없다. (부력조절조끼처럼 부피가 압축되면 오히려 줄 수 있다.)"
  },
  {
   "wrong": "쇠는 물보다 무거우므로 쇠로 만든 배는 가라앉아야 한다.",
   "why": "뜨고 가라앉음은 무게가 아니라 평균 밀도로 정해진다. 배는 속의 공기까지 포함한 평균 밀도가 물보다 작다.",
   "fix": "평균 밀도 = 전체 질량/전체 부피 < ρ_물 이면 뜬다. 뜰 때 잠긴 비율 = ρ_평균/ρ_물."
  },
  {
   "wrong": "혈압 120 mmHg는 120/760 atm이므로 혈관 속 절대압은 약 0.16 atm이다.",
   "why": "혈압은 대기압을 0으로 둔 계기압이다. 0.16 atm은 대기압보다 ‘더’ 높은 몫이다.",
   "fix": "절대압 ≈ 1.00 + 0.16 = 1.16 atm. 계기압인지 절대압인지 먼저 표시해 둔다.",
   "py": "gauge_atm = 120 / 760\nprint(round(1 + gauge_atm, 2), 'atm absolute')\nassert abs(1 + gauge_atm - 1.16) < 0.005"
  },
  {
   "wrong": "유압 피스톤 반지름이 10배이므로 힘도 10배로 커진다.",
   "why": "압력이 같을 때 힘은 면적에 비례하고, 면적은 반지름의 제곱에 비례한다.",
   "fix": "힘 비 = (10)² = 100배. 대신 작은 피스톤은 100배 더 멀리 움직인다."
  }
 ],
 "essay": {
  "q": "정지 유체에서 압력이 깊이에 따라 증가하는 원리를 유도하고, 이것이 부력(아르키메데스 원리)과 혈압 측정 시 커프 높이 문제로 어떻게 이어지는지 설명하라.",
  "intro": "정지 유체의 각 층은 그 위 유체 기둥의 무게를 받쳐야 하므로, 압력은 깊이에 비례해 P = P₀ + ρgh로 커진다.",
  "body": [
   "넓이 A인 가상의 바닥 위 유체 무게 ρAhg를 넓이로 나누면 ρgh가 되고 A가 약분되므로, 압력은 깊이와 밀도만으로 정해지고 용기 모양과 무관하다. 압력은 스칼라로 모든 면을 수직으로 민다.",
   "잠긴 물체의 아랫면은 윗면보다 깊어 압력이 크고, 그 차이 ρg(h₂ − h₁)A = ρ_유체 V g가 위 방향 부력이다. 그래서 부력은 깊이·재질과 무관하고, 뜰지는 평균 밀도로 판단한다.",
   "혈압은 계기압이며 단위 mmHg는 수은 기둥 높이다(1 mmHg ≈ 133 Pa). 혈액도 유체이므로 커프가 심장보다 h만큼 낮으면 ρ_혈액 g h(20 cm면 약 15 mmHg)가 더해져 높게 읽힌다.",
   "기체 법칙처럼 분자 충돌 전체를 다룰 때는 절대압, 혈압·타이어처럼 대기와의 차이가 중요할 때는 계기압을 쓴다."
  ],
  "concl": "깊이 압력 ρgh 하나가 부력, 유압, 혈압 측정 기준 높이를 모두 설명한다.",
  "kw": [
   "ρgh",
   "gauge pressure",
   "absolute pressure",
   "buoyant force",
   "Archimedes",
   "Pascal",
   "mmHg",
   "밀도"
  ]
 },
 "rel": [
  "mc-density-elasticity",
  "mc-fluid-flow-bernoulli",
  "mc-gas-laws"
 ],
 "runs": [
  "1 mmHg = 133.3 Pa, Hg column = 1.013e+05 Pa\nh= 1 m  water=   9.8 kPa  seawater=  10.0 kPa\nh=10 m  water=  98.0 kPa  seawater= 100.5 kPa\nh=12 m  water= 117.6 kPa  seawater= 120.5 kPa\ncuff 20 cm below heart: +15.4 mmHg",
  "submerged fraction = 0.895 (89.5 %)"
 ]
},
{
 "id": "mc-fluid-flow-bernoulli",
 "s": "mc",
 "area": "물질·유체·열",
 "title": "유체 흐름: 연속 방정식과 베르누이",
 "kw": [
  "flow rate",
  "continuity equation",
  "Bernoulli's principle",
  "Venturi effect",
  "stenosis",
  "ideal fluid",
  "pressure gradient"
 ],
 "cues": [
  [
   "관이 좁아지는 협착부(stenosis)에서 유속이 빨라지는 근본 이유는 무엇인가?",
   "질량 보존이다. 비압축 유체는 중간에 쌓이거나 사라질 수 없어서 어느 단면이든 같은 시간에 같은 부피가 지나가야 한다. 따라서 Q = Av가 일정하고(continuity equation), 면적 A가 줄면 속도 v가 그만큼 커진다."
  ],
  [
   "빨라진 곳에서 압력이 낮아지는 이유를 뉴턴 법칙과 에너지 보존으로 각각 설명하라.",
   "유체 조각이 협착부로 들어가며 가속하려면 뒤쪽 압력이 앞쪽보다 커야 하므로(뉴턴 2법칙) 빠른 곳의 압력이 낮다. 에너지로 보면 단위 부피당 압력 에너지 P와 운동 에너지 ½ρv²의 합이 일정하므로, 운동 에너지가 늘면 압력 몫이 준다(Bernoulli)."
  ],
  [
   "베르누이 방정식(Bernoulli's equation)을 그대로 쓸 수 있는 조건은 무엇인가?",
   "비압축성, 점성(마찰) 손실 무시, 정상류(steady flow), 같은 흐름선 위의 두 점이라는 이상 유체(ideal fluid) 조건이다. 길고 가는 관처럼 점성 손실이 지배적이면 대신 압력차 = 유량 × 저항(Poiseuille) 모델을 쓴다."
  ],
  [
   "문제에서 연속 방정식과 베르누이 방정식 중 무엇을 먼저 쓸지 어떻게 판단하나?",
   "면적·지름과 속도·유량만 나오면 연속 방정식 하나로 끝난다. 압력이나 압력차를 물으면 먼저 연속 방정식으로 각 지점 속도를 구한 뒤 베르누이에 넣고, 높이 차가 있으면 ρgh 항을 포함한다."
  ],
  [
   "혈관 지름이 1/2로 좁아지면 속도는 몇 배가 되는가? 지름이 1/3이면?",
   "면적은 지름의 제곱에 비례하므로 지름 1/2이면 면적 1/4, 속도 4배이다. 지름 1/3이면 면적 1/9, 속도 9배이다(이상 연속 방정식 기준)."
  ],
  [
   "도플러로 잰 협착부 최고 속도에서 압력차를 추정하는 “간이 베르누이 식” ΔP ≈ 4v²의 4는 어디서 나오나?",
   "½ρv²에서 혈액 밀도 약 1060 kg/m³(OpenStax 17.7절 표)를 넣으면 v = 1 m/s일 때 530 Pa ≈ 3.98 mmHg이다. 그래서 v를 m/s로 넣으면 ΔP(mmHg) ≈ 4v²이며, 근위 속도와 점성 손실을 무시한 근사이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 유량(flow rate) Q = Av, 단위 m³/s (1 L = 10⁻³ m³, 1 L/min = 1.667×10⁻⁵ m³/s). A는 단면적, v는 평균 속도.\n- 연속 방정식(continuity equation): A₁v₁ = A₂v₂ — **질량(부피) 보존**.\n- 베르누이 방정식(Bernoulli's equation): P + ½ρv² + ρgh = 일정 — **에너지 보존**(단위 부피당, J/m³ = Pa).\n- 수평 관이면: 빠른 곳 = 압력 낮은 곳. 벤투리관(Venturi tube)은 이 압력 차로 유속을 잰다.\n\n## 2. 원리 (모델과 직관)\n### 연속 방정식 = 질량 보존\n비압축 유체가 관을 꽉 채우고 흐르면, 1초 동안 단면 1을 지난 부피는 단면 2도 지나야 한다. 사람들이 좁은 문을 지날 때 빨리 걸어야 줄이 밀리지 않는 것과 같다. 면적은 반지름(지름)의 **제곱**에 비례하므로 속도 변화는 지름 변화보다 훨씬 크다.\n\n### 베르누이 = 에너지 보존, 뉴턴 2법칙\n| 항 | 의미 | 단위 |\n|---|---|---|\n| P | 단위 부피당 압력 에너지(이웃 유체가 해 주는 일) | Pa = J/m³ |\n| ½ρv² | 단위 부피당 운동 에너지(동압) | Pa |\n| ρgh | 단위 부피당 중력 위치 에너지 | Pa |\n- 원인-결과를 바로 세우자: 유체 조각은 **압력이 높은 곳에서 낮은 곳으로 밀려 가속**된다. 협착부 입구에서 속도가 커졌다는 것은 그 앞쪽 압력이 더 높았다는 뜻이다. ‘빠르니까 압력이 낮다’와 ‘압력차가 있으니까 빨라졌다’는 같은 사실의 두 표현이다.\n- 조건: 비압축·비점성·정상류·같은 흐름선. 실제 혈액은 점성이 있어 긴 관에서는 압력이 계속 떨어진다 → '점성·저항·층류와 난류(혈류역학 기초)'.\n\n### 협착 정도와 속도 (이상 연속 방정식)\n| 면적 감소 | 남은 면적 비 | 속도 배수 | 동압 ½ρv² 배수 |\n|---|---|---|---|\n| 50 % | 0.50 | 2 | 4 |\n| 75 % | 0.25 | 4 | 16 |\n| 90 % | 0.10 | 10 | 100 |\n- 지름 감소율과 면적 감소율을 구분하라. 지름 50 % 감소 = 면적 75 % 감소.\n\n## 3. 문제 푸는 절차\n~~~text\n① 그림: 지점 1(넓은 곳)·지점 2(좁은 곳), 높이 차 표시\n② 연속: v₂ = v₁·A₁/A₂ = v₁·(d₁/d₂)²\n③ 압력: P₁ − P₂ = ½ρ(v₂² − v₁²) + ρg(h₂ − h₁)\n④ 단위: cm → m, L/min → m³/s, Pa ↔ mmHg (133.3)\n⑤ 검산: 좁은 곳 v가 큰가? 수평이면 좁은 곳 P가 낮은가? 부호 확인\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\n# 지름 비에 따른 속도 배수(연속 방정식)\nv1 = 0.40   # m/s (예시)\nfor d_ratio in (1.0, 0.75, 0.5, 1/3):\n    v2 = v1 / d_ratio**2\n    print(f'd2/d1={d_ratio:.2f}  v2={v2:.2f} m/s  x{v2/v1:.1f}')\nassert math.isclose(v1 / 0.5**2, 1.6)\n# 간이 베르누이의 계수 4는 어디서? 0.5*rho*(1 m/s)^2 를 mmHg로\nmmHg = 1.013e5 / 760\nfor rho in (1050, 1060):          # OpenStax 표 11.1 / 17.7절 표\n    print(f'rho={rho}: 0.5*rho*1^2 = {0.5*rho/mmHg:.2f} mmHg')\nassert abs(0.5 * 1060 / mmHg - 4.0) < 0.05\n~~~\n~~~python\n# 근위 속도 무시가 얼마나 차이를 내나 (v2 = 3.0 m/s, 가상 값)\nmmHg = 1.013e5 / 760\nrho, v2 = 1060, 3.0\nfor v1 in (0.0, 0.5, 1.0):\n    dP = 0.5 * rho * (v2**2 - v1**2) / mmHg\n    print(f'v1={v1:.1f} m/s -> dP={dP:.1f} mmHg (4v^2 gives {4*v2**2:.0f})')\nassert abs(0.5 * rho * (v2**2 - 1.0**2) / mmHg - 31.8) < 0.1\n~~~\n\n### 높이 차가 있을 때와 갈라지는 관\n- 세로 관에서는 ρgh 항이 살아 있다. 같은 굵기(속도 같음)의 관을 따라 위로 h만큼 올라가면 압력은 ρgh만큼 낮아진다 — 흐르고 있어도 정수압 관계가 그대로 더해진다.\n- 관이 여러 갈래로 나뉘면 연속 방정식은 ‘들어온 유량 = 나간 유량의 합’ Q = Q₁ + Q₂ + … 이 된다. 갈래 하나하나는 가늘어도 **총 단면적**이 크면 평균 속도는 오히려 느려진다. 대동맥에서 수많은 모세혈관으로 갈라질 때 총 단면적이 커져 흐름이 느려지는 것이 같은 원리다.\n- 벤투리 유량계(Venturi meter)는 넓은 곳과 목의 압력차 ΔP만 재서 v를 거꾸로 구한다. 실험에서 압력차가 클수록 유속이 크다는 비례가 아니라 ΔP ∝ v²(제곱)임을 확인하는 것이 포인트다.\n\n| 상황 | 먼저 쓸 식 | 다음 단계 |\n|---|---|---|\n| 지름·속도만 주어짐 | 연속 A₁v₁ = A₂v₂ | 끝 |\n| 압력차를 물음(수평) | 연속으로 v 구함 | P₁ − P₂ = ½ρ(v₂² − v₁²) |\n| 높이 차 포함 | 연속 | ρg(h₂ − h₁) 항 추가 |\n| 관이 갈라짐 | Q = ΣQᵢ, 총 면적으로 평균 속도 | 각 갈래 속도 |\n| 길고 가는 관·점성 큼 | ΔP = Q·R (Poiseuille) | 베르누이는 쓰지 않음 |\n\n## 5. 흔한 오개념과 함정\n- **“좁아지면 압력이 높아진다(호스 끝을 막으면 세게 나오니까).”** 호스 끝을 막을 때 높아지는 것은 막은 곳 **뒤쪽(상류)** 압력이다. 좁은 출구 안에서는 유속이 크고 압력은 낮다.\n- **지름과 면적 혼동.** 지름(반지름) 1/2 → 속도 4배. 2배로 답하면 제곱을 빠뜨린 것.\n- **유량과 유속 혼동.** 직렬로 이어진 관에서는 유량 Q가 어디서나 같고, 유속 v가 단면에 따라 다르다.\n- **베르누이를 아무 데나.** 길고 가는 혈관에서는 점성 손실이 커서 이상 베르누이만으로는 압력 강하를 설명할 수 없다.\n- **간이 식 4v²에 cm/s를 넣기.** 300 cm/s를 넣으면 360,000 mmHg라는 말도 안 되는 값이 된다. 반드시 m/s.\n- **mph 속도가 주어진 문제.** 1 mph = 0.447 m/s. 단위부터 SI로.\n\n## 6. 초음파로 가는 다리\n- 협착부에서는 속도가 크게 오른다. 스펙트럼 도플러로 협착부 최고 속도를 재면 연속 방정식·베르누이로 협착 정도와 압력차를 추정할 수 있다. 이것이 SPI의 혈류역학(hemodynamics)·도플러 문항의 물리적 바탕이다.\n- 속도가 아주 크면 펄스 도플러에서 앨리어싱(aliasing)이 생길 수 있다 → '앨리어싱과 나이퀴스트 한계'.\n- 협착 바로 뒤에서는 흐름이 흐트러져 난류(turbulence)가 생기기 쉽다 → '점성·저항·층류와 난류(혈류역학 기초)'.\n- 간이 베르누이 ΔP ≈ 4v²는 근사식이다. 근위 속도·점성을 무시한다는 가정을 알고 쓰는 것이 핵심이며, 임상 해석은 기관 프로토콜을 따른다.\n\n> 메타인지 포인트: ‘빠르면 압력이 낮다’를 외웠을 뿐인지, 유체 조각에 작용하는 압력차로 가속을 설명할 수 있는지 점검하라. 지름 비가 주어졌을 때 속도 배수와 동압 배수(4제곱)를 바로 말할 수 있고, 4v²의 4를 직접 유도할 수 있으면 이해한 것이다.",
 "sum": "연속 방정식 A₁v₁ = A₂v₂는 비압축 유체의 질량 보존이라 협착부에서 속도가 면적에 반비례해 커진다. 베르누이 방정식 P + ½ρv² + ρgh = 일정은 단위 부피당 에너지 보존이며, 수평 관에서는 빠른 곳의 압력이 낮다. 혈류에서는 도플러로 잰 협착부 속도로 압력차를 ΔP ≈ 4v²(mmHg, m/s)로 근사하는 다리가 된다.",
 "terms": [
  {
   "en": "flow rate (volume flow rate)",
   "ko": "유량",
   "d": "Q = Av, 단위 m³/s 또는 L/min. 심박출량(cardiac output)도 유량"
  },
  {
   "en": "continuity equation",
   "ko": "연속 방정식",
   "d": "A₁v₁ = A₂v₂. 비압축 유체의 질량 보존"
  },
  {
   "en": "Bernoulli's principle",
   "ko": "베르누이 원리",
   "d": "같은 흐름선에서 P + ½ρv² + ρgh 일정. 빠른 곳 압력이 낮다"
  },
  {
   "en": "Venturi effect",
   "ko": "벤투리 효과",
   "d": "좁은 목에서 속도↑ 압력↓. 벤투리관으로 유속 측정"
  },
  {
   "en": "stenosis",
   "ko": "협착",
   "d": "혈관이 좁아진 곳. 협착부 속도 증가가 도플러의 단서"
  },
  {
   "en": "ideal fluid",
   "ko": "이상 유체",
   "d": "비압축·비점성·정상류 가정. 베르누이 적용 조건"
  },
  {
   "en": "pressure gradient",
   "ko": "압력 경사(압력차)",
   "d": "흐름을 만드는 원인. SPI 혈류역학 핵심어"
  },
  {
   "en": "dynamic pressure",
   "ko": "동압",
   "d": "½ρv². 속도 에너지의 압력 표현"
  },
  {
   "en": "simplified Bernoulli equation",
   "ko": "간이 베르누이 식",
   "d": "ΔP ≈ 4v² (mmHg, v in m/s). 근위 속도·점성 무시 근사"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Water flows at 0.40 m/s through a pipe of radius 1.0 cm and then enters a narrower section of radius 0.50 cm. Determine (a) the volume flow rate and (b) the speed in the narrow section.",
   "steps": [
    "① Q = Av = π(0.010 m)² × 0.40 m/s = 1.26×10⁻⁴ m³/s",
    "② 연속: v₂ = v₁(r₁/r₂)² = 0.40 × (1.0/0.50)²",
    "③ v₂ = 0.40 × 4 = 1.6 m/s",
    "④ 검산: 반지름 1/2 → 면적 1/4 → 속도 4배 ✓"
   ],
   "ans": "(a) 1.3×10⁻⁴ m³/s (b) 1.6 m/s",
   "py": "import math\nQ = math.pi * 0.010**2 * 0.40\nv2 = 0.40 * (1.0 / 0.50) ** 2\nassert abs(Q - 1.257e-4) < 1e-7\nassert math.isclose(v2, 1.6)\nprint(f'Q={Q:.2e} m^3/s, v2={v2:.1f} m/s')"
  },
  {
   "lvl": 2,
   "q": "Blood moves through an artery of radius 0.40 cm with an average speed of 0.30 m/s (example values). Determine the volume flow rate in liters per minute. Round to two significant figures.",
   "steps": [
    "① A = π(0.0040 m)² = 5.03×10⁻⁵ m²",
    "② Q = Av = 5.03×10⁻⁵ × 0.30 = 1.51×10⁻⁵ m³/s",
    "③ ×1000 L/m³ × 60 s/min = 0.905 L/min",
    "④ 유효숫자 2자리 → 0.90 L/min",
    "⑤ 검산: m³/s → L/min 은 ×6×10⁴ ✓"
   ],
   "ans": "약 0.90 L/min",
   "py": "import math\nQ = math.pi * 0.0040**2 * 0.30\nQ_Lmin = Q * 1000 * 60\nassert abs(Q_Lmin - 0.905) < 0.001\nprint(f'Q = {Q:.3e} m^3/s = {Q_Lmin:.2f} L/min')"
  },
  {
   "lvl": 2,
   "q": "Water (density 1000 kg/m³) flows horizontally through a Venturi tube. Its speed is 2.0 m/s in the wide section and 6.0 m/s in the throat. Determine the pressure difference P_wide − P_throat.",
   "steps": [
    "① 수평 → ρgh 항 상쇄",
    "② P₁ − P₂ = ½ρ(v₂² − v₁²)",
    "③ = ½ × 1000 × (36 − 4) = 1.6×10⁴ Pa",
    "④ 검산: 좁은 목(빠른 곳)의 압력이 낮다 → 양수 ✓"
   ],
   "ans": "1.6×10⁴ Pa (넓은 곳이 더 높음)",
   "py": "dP = 0.5 * 1000 * (6.0**2 - 2.0**2)\nassert abs(dP - 1.6e4) < 1e-9\nprint(f'dP = {dP:.1e} Pa')"
  },
  {
   "lvl": 2,
   "q": "If the diameter of a stenosis is one-third of the normal vessel diameter, by what factor does the blood speed increase (ideal continuity)? By what factor does the dynamic pressure ½ρv² increase?",
   "steps": [
    "① A ∝ d² → 면적 비 = (1/3)² = 1/9",
    "② v ∝ 1/A → 속도 9배",
    "③ ½ρv² ∝ v² → 81배",
    "④ 검산: 지름보다 속도, 속도보다 동압이 훨씬 민감 ✓"
   ],
   "ans": "속도 9배, 동압 81배",
   "py": "area_ratio = (1 / 3) ** 2\nv_factor = 1 / area_ratio\nassert abs(v_factor - 9) < 1e-12\nassert abs(v_factor**2 - 81) < 1e-9\nprint(f'v x{v_factor:.0f}, dynamic pressure x{v_factor**2:.0f}')"
  },
  {
   "lvl": 3,
   "q": "스펙트럼 도플러로 판막 협착부 최고 속도가 3.0 m/s(가상 값)로 측정되었다. ① 간이 베르누이 식으로 압력차를 mmHg로 추정하라. ② 근위 속도 1.0 m/s를 포함하고 혈액 밀도 1060 kg/m³(OpenStax 17.7절 표)로 계산하면 얼마인가? 두 값의 차이가 생기는 이유는?",
   "steps": [
    "① 간이: ΔP ≈ 4v² = 4 × 3.0² = 36 mmHg",
    "② 완전: ΔP = ½ρ(v₂² − v₁²) = ½ × 1060 × (9.0 − 1.0) = 4240 Pa",
    "③ 4240 Pa ÷ 133.3 Pa/mmHg = 31.8 mmHg",
    "④ 차이 원인: 간이 식은 v₁을 0으로 두고 계수 4로 반올림",
    "⑤ 검산: v₁ ≪ v₂ 일수록 두 값이 가까워짐 ✓"
   ],
   "ans": "① 약 36 mmHg ② 약 32 mmHg (근위 속도 무시로 간이 식이 과대 추정)",
   "py": "mmHg = 1.013e5 / 760\nsimple = 4 * 3.0**2\nfull = 0.5 * 1060 * (3.0**2 - 1.0**2) / mmHg\nassert simple == 36.0\nassert abs(full - 31.8) < 0.1\nprint(f'simplified={simple:.0f} mmHg, full={full:.1f} mmHg')"
  }
 ],
 "traps": [
  {
   "wrong": "관이 좁아지면 물이 꽉 끼어서 좁은 곳의 압력이 더 높아진다.",
   "why": "좁은 곳에서 유속이 커지려면 유체가 앞쪽으로 가속돼야 하고, 그러려면 뒤쪽(넓은 곳) 압력이 더 높아야 한다. 즉 좁은 곳의 압력이 낮다.",
   "fix": "수평 관: P_넓은 − P_좁은 = ½ρ(v_좁은² − v_넓은²) > 0."
  },
  {
   "wrong": "혈관 반지름이 절반으로 줄었으니 협착부 속도는 2배가 된다.",
   "why": "연속 방정식에서 속도는 면적에 반비례하고, 면적은 반지름의 제곱에 비례한다.",
   "fix": "면적 1/4 → 속도 4배.",
   "py": "print(1 / 0.5**2)\nassert 1 / 0.5**2 == 4.0"
  },
  {
   "wrong": "도플러 최고 속도가 250 cm/s이므로 ΔP = 4 × 250² = 250,000 mmHg이다.",
   "why": "간이 베르누이 식의 계수 4는 v를 m/s로 넣을 때만 성립한다(½ × 1060 × 1² Pa ≈ 4 mmHg).",
   "fix": "250 cm/s = 2.5 m/s → ΔP ≈ 4 × 2.5² = 25 mmHg.",
   "py": "v = 250 / 100\nprint(4 * v**2, 'mmHg')\nassert 4 * v**2 == 25.0"
  },
  {
   "wrong": "심장에서 먼 가는 혈관까지 베르누이 식으로 압력을 계산하면 속도가 같은 곳은 압력도 같다.",
   "why": "베르누이는 점성 손실이 없는 이상 유체를 가정한다. 길고 가는 관에서는 점성 때문에 같은 속도라도 하류로 갈수록 압력이 계속 떨어진다.",
   "fix": "점성이 지배하는 구간은 ΔP = Q·R(푸아죄유 저항)으로 다룬다. 상세는 점성·저항·층류와 난류 주제."
  }
 ],
 "essay": {
  "q": "연속 방정식과 베르누이 방정식이 각각 어떤 보존 법칙에서 나오는지 설명하고, 이를 이용해 혈관 협착부에서 일어나는 속도·압력 변화와 도플러 압력차 추정(ΔP ≈ 4v²)을 설명하라. 적용 한계도 쓰라.",
  "intro": "관 속 유체 흐름은 질량 보존(연속 방정식)과 에너지 보존(베르누이 방정식)이라는 두 보존 법칙으로 기술된다.",
  "body": [
   "비압축 유체에서는 어느 단면이든 같은 시간에 같은 부피가 지나야 하므로 Q = Av가 일정하다. 면적은 지름의 제곱에 비례하므로 지름이 1/2이면 속도는 4배가 된다.",
   "유체 조각이 협착부로 들어가며 가속하려면 뒤쪽 압력이 더 높아야 한다. 단위 부피당 에너지로 쓰면 P + ½ρv² + ρgh가 일정하여, 수평 관에서 빠른 곳의 압력이 낮다.",
   "협착부 최고 속도를 도플러로 재면 ½ρv²로 압력차를 추정할 수 있다. 혈액 밀도 약 1060 kg/m³에서 ½ρ(1 m/s)² ≈ 4 mmHg이므로 ΔP(mmHg) ≈ 4v²(m/s)가 된다.",
   "이 식은 근위 속도와 점성 손실을 무시한 근사이며, 길고 가는 관이나 난류가 큰 곳에서는 맞지 않는다. 단위는 반드시 m/s로 넣는다."
  ],
  "concl": "협착부의 고속 제트와 압력 강하는 질량·에너지 보존의 직접적인 결과이며, 근사의 가정을 알고 쓸 때 도플러 수치가 의미를 갖는다.",
  "kw": [
   "continuity",
   "Q = Av",
   "Bernoulli",
   "½ρv²",
   "stenosis",
   "4v²",
   "pressure gradient",
   "에너지 보존"
  ]
 },
 "rel": [
  "mc-viscosity-hemodynamics",
  "mc-pressure-buoyancy",
  "wv-doppler-ultrasound"
 ],
 "runs": [
  "d2/d1=1.00  v2=0.40 m/s  x1.0\nd2/d1=0.75  v2=0.71 m/s  x1.8\nd2/d1=0.50  v2=1.60 m/s  x4.0\nd2/d1=0.33  v2=3.60 m/s  x9.0\nrho=1050: 0.5*rho*1^2 = 3.94 mmHg\nrho=1060: 0.5*rho*1^2 = 3.98 mmHg",
  "v1=0.0 m/s -> dP=35.8 mmHg (4v^2 gives 36)\nv1=0.5 m/s -> dP=34.8 mmHg (4v^2 gives 36)\nv1=1.0 m/s -> dP=31.8 mmHg (4v^2 gives 36)"
 ]
}
);
