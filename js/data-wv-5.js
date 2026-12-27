/* 일반물리 코넬 노트 데이터 (wv5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "wv-reflection-impedance",
 "s": "wv",
 "area": "경계·도플러·빔",
 "title": "반사·투과와 음향 임피던스",
 "kw": [
  "acoustic impedance",
  "rayl",
  "intensity reflection coefficient",
  "transmission coefficient",
  "normal incidence",
  "specular reflection",
  "scattering",
  "coupling gel"
 ],
 "cues": [
  [
   "경계에서 음파가 반사되는 근본 원인은 무엇이고, \"음속이 다르니까\"라는 설명은 왜 부족한가?",
   "수직 입사에서 반사를 정하는 것은 두 매질의 음향 임피던스(acoustic impedance) Z = ρc의 차이다. 밀도와 음속이 둘 다 달라도 곱 ρc가 같으면 수직 입사 반사는 0이다. 음속 차이가 직접 만드는 것은 반사가 아니라 비스듬한 입사에서의 굴절(refraction)이다."
  ],
  [
   "Z = ρc가 왜 매질이 음파에 \"버티는 정도\"인가? 무엇이 Z를 정하나?",
   "Z는 압력 진폭과 입자 속도 진폭의 비(p/u)다. 밀도가 크면 입자를 같은 속도로 흔드는 데 더 큰 압력이 들고, 단단할수록(음속이 클수록) 같은 움직임에 더 큰 압력이 생긴다. 그래서 Z는 매질(밀도·탄성)만이 정하고 진동수와는 무관하다."
  ],
  [
   "반사율 공식 R = ((Z₂ − Z₁)/(Z₂ + Z₁))²를 쓰기 전에 확인할 조건은?",
   "수직 입사(normal incidence), 경계가 파장보다 크고 매끈한 정반사(specular reflection), 세기(intensity) 비를 묻는지다. 괄호 안 값만 쓰면 압력 진폭 반사 계수이고, 세기는 그 제곱이다. 비스듬하면 굴절과 각도 의존성이 끼므로 이 식만으로 끝나지 않는다."
  ],
  [
   "영상에 아주 밝은 에코와 그 뒤의 검은 그림자가 보이면 어떤 원리를 먼저 떠올려야 하나?",
   "임피던스 차이가 큰 경계(조직-뼈, 조직-공기)를 먼저 의심한다. 반사로 대부분의 에너지가 되돌아오고(뼈는 흡수도 큼) 그 뒤로 갈 에너지가 거의 없어 음영(shadow)이 생긴다. 밝기는 Z 자체가 아니라 Z의 \"차이\"와 입사 각도가 정한다."
  ],
  [
   "OpenStax 표 17.5 값(지방 1.34×10⁶, 근육 1.70×10⁶ rayl)으로 지방-근육 경계의 세기 반사율은?",
   "(1.70 − 1.34)/(1.70 + 1.34) = 0.36/3.04 = 0.118이고, 제곱하면 0.014, 약 1.4 %다. 나머지 약 98.6 %는 투과한다. 연부조직끼리의 경계는 약하게 반사해서 깊은 곳까지 볼 수 있다."
  ],
  [
   "초음파 검사에서 탐촉자와 피부 사이에 젤(coupling gel)을 바르는 이유를 임피던스로 설명하라.",
   "공기의 Z(약 429 rayl)는 연부조직(약 1.7×10⁶ rayl)의 수천분의 일이라 공기층이 있으면 세기의 약 99.9 %가 반사된다. 젤은 Z가 조직과 비슷한 물질로 공기층을 없애 에너지가 조직으로 들어가게 한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 음파가 두 매질의 경계를 만나면 일부는 **반사(reflection)**, 나머지는 **투과(transmission)**된다. 에너지 보존: R + T = 1.\n- 수직 입사에서 반사량을 정하는 단 하나의 양은 **음향 임피던스(acoustic impedance) Z = ρc** 의 차이다. 단위 **rayl** = kg/(m²·s).\n- 세기 반사율(intensity reflection coefficient): R = ((Z₂ − Z₁)/(Z₂ + Z₁))². 세기 투과율 T = 1 − R = 4Z₁Z₂/(Z₁ + Z₂)².\n- 연부조직끼리는 Z가 비슷해 반사가 수 % 이하, 조직-뼈는 수십 %, 조직-공기는 거의 100 %.\n\n## 2. 원리 (모델과 직관)\n### 왜 Z가 반사를 정하나\n줄 두 개를 이어 붙이고 파동을 보내는 장면을 떠올리자. 이음매 양쪽 줄이 \"똑같이 반응\"하면 파동은 아무 일 없다는 듯 넘어간다. 한쪽이 무겁거나 뻣뻣해서 반응이 다르면, 경계에서 양쪽 운동을 맞추려고 되돌아가는 파동이 생긴다. 소리에서는 경계 양쪽의 **압력**과 **입자 속도**가 연속이어야 하고, 각 매질은 Z = p/u라는 고유한 비율을 고집한다. 두 비율이 다르면 이 두 조건을 동시에 맞추기 위해 반사파가 필요해진다.\n- 밀도 ρ가 크면 같은 입자 속도를 내는 데 큰 압력이 필요하다.\n- 탄성(체적탄성률 B)이 크면 음속 c = √(B/ρ)가 커지고, Z = ρc = √(ρB)도 커진다.\n- 따라서 Z는 **매질이 정하고**, 음원의 진동수와는 무관하다.\n\n### 압력 진폭과 세기 구분\n- 압력 진폭 반사 계수 r = (Z₂ − Z₁)/(Z₂ + Z₁). 부호가 음수면(Z₂ < Z₁, 예: 조직 → 공기) 반사파의 위상이 뒤집힌다.\n- 세기는 진폭의 제곱에 비례하므로 R = r². 시험에서 \"percentage of intensity reflected\"는 반드시 제곱.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 경계에서 |\n|---|---|---|\n| 진동수 f | 음원(변환자) | 그대로 유지 |\n| 음속 c | 매질(밀도·탄성) | 바뀜 → 파장 λ = c/f도 바뀜 |\n| 임피던스 Z = ρc | 매질 | 차이가 반사량을 정함 |\n| 반사 방향 | 경계면 모양·입사각 | 정반사는 입사각 = 반사각 |\n| 굴절 | 음속 차이 + 비스듬한 입사 | 상세는 \"굴절과 스넬의 법칙\" |\n\n### 실제 값 (OpenStax College Physics 2e 표 17.5)\n| 매질 | 밀도 (kg/m³) | 음속 (m/s) | Z (rayl) |\n|---|---|---|---|\n| 공기 | 1.3 | 330 | 429 |\n| 물 | 1000 | 1500 | 1.5×10⁶ |\n| 혈액 | 1060 | 1570 | 1.66×10⁶ |\n| 지방 | 925 | 1450 | 1.34×10⁶ |\n| 근육(평균) | 1075 | 1590 | 1.70×10⁶ |\n| 뼈(변동 큼) | 1400–1900 | 4080 | 5.7×10⁶ ~ 7.8×10⁶ |\n| 티탄산바륨(변환자 재료) | 5600 | 5500 | 30.8×10⁶ |\n\n### 정반사와 산란\n- **정반사(specular reflection)**: 경계가 파장보다 크고 매끈할 때 거울처럼 반사. 빔이 경계에 수직일 때 가장 잘 탐촉자로 돌아온다(각도 의존).\n- **산란(scattering)**: 경계나 입자가 파장과 비슷하거나 더 작을 때 여러 방향으로 퍼짐. 각도에 덜 민감해 장기 내부의 질감(텍스처)을 만든다. 입자가 파장보다 훨씬 작으면 Rayleigh 산란으로 세기가 대략 f⁴에 비례한다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: 세기(%)인가, 압력 진폭인가, 투과인가\n② Z가 없으면 Z = ρc로 만든다 (단위 rayl = kg/(m²·s))\n③ R = ((Z₂ − Z₁)/(Z₂ + Z₁))², T = 1 − R\n④ 왕복(들어갔다 나오기)이면 투과를 두 번 곱한다: T²\n⑤ 검산: 0 ≤ R ≤ 1, Z₁ = Z₂면 R = 0, Z 순서를 바꿔도 R은 같다\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nZ = {'air': 429, 'fat': 1.34e6, 'blood': 1.66e6, 'muscle': 1.70e6,\n     'bone(low)': 5.7e6, 'BaTiO3': 30.8e6}   # OpenStax 2e 표 17.5\ndef R(z1, z2):\n    return ((z2 - z1) / (z2 + z1)) ** 2\npairs = [('blood', 'muscle'), ('fat', 'muscle'), ('muscle', 'bone(low)'),\n         ('muscle', 'air'), ('BaTiO3', 'muscle')]\nfor a, b in pairs:\n    print(f'{a:>8} -> {b:<9} R = {R(Z[a], Z[b])*100:7.3f} %')\nassert R(Z['fat'], Z['muscle']) == R(Z['muscle'], Z['fat'])   # 방향 무관\nassert R(Z['muscle'], Z['air']) > 0.998\n~~~\n\n~~~python\nimport math\nz1, z2 = 1.70e6, 429          # 근육 -> 공기\nr = (z2 - z1) / (z2 + z1)      # 압력 진폭 계수 (음수 = 위상 반전)\nR = r ** 2\nT = 4 * z1 * z2 / (z1 + z2) ** 2\nprint(f'r = {r:.4f} (phase inverted), R = {R:.5f}, T = {T:.2e}')\nassert math.isclose(R + T, 1.0)\nprint(f'round-trip T^2 = {T**2:.2e} = {10*math.log10(T**2):.0f} dB')\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"밀도가 가장 큰 조직이 가장 밝다\"**: 밝기는 Z 자체가 아니라 경계 양쪽 Z의 **차이**가 정한다. 균일한 뼈 내부는 경계가 없어 반사도 없다.\n- **제곱 누락**: (Z₂ − Z₁)/(Z₂ + Z₁)는 압력 진폭 계수다. 지방-근육에서 11.8 %라고 쓰면 틀리고, 세기는 1.4 %다.\n- **\"경계에서 진동수가 바뀐다\"**: 진동수는 음원이 정한다. 바뀌는 것은 속력과 파장.\n- **\"음속이 다르면 반드시 반사\"**: 수직 입사 반사는 ρc의 차이가 정한다. 음속이 달라도 ρc가 같으면 반사 0(비스듬하면 굴절은 생김).\n- **투과를 한 번만 곱함**: 에코는 경계를 두 번 지난다. 깊은 구조의 신호는 T를 왕복 두 번 곱한다.\n\n## 6. 초음파로 가는 다리\n- **젤(coupling gel)**: 공기층(R ≈ 99.9 %)을 없애는 것이 목적. 왕복 기준으로 공기층이 있으면 신호가 약 −60 dB(백만분의 일)로 줄어든다.\n- **정합층(matching layer)**: 변환자 재료(Z ≈ 30.8×10⁶)와 조직(≈ 1.7×10⁶) 사이 반사율이 약 80 %라서, 중간 Z(이론상 두 Z의 기하평균 √(Z₁Z₂))를 가진 얇은 층(두께 λ/4)을 넣어 두 경계의 반사파가 상쇄 간섭하도록 설계한다.\n- 반사가 약한 연부조직 경계 덕분에 깊은 곳까지 에코를 받을 수 있다. 반사가 너무 강하면 그 뒤가 안 보이는 음영이 생긴다(상세는 \"영상 인공물의 물리\").\n\n> 메타인지 포인트: \"반사 = 임피던스 차이, 굴절 = 음속 차이 + 비스듬함, 진동수 = 음원\"이라는 세 칸을 섞지 않고 말할 수 있는지 점검하라. 계산 후에는 반드시 R이 0~1 사이인지, Z가 비슷하면 R이 작게 나왔는지 확인하라.",
 "sum": "수직 입사에서 반사량은 두 매질의 음향 임피던스(acoustic impedance) Z = ρc 차이로 정해지며, 세기 반사율은 R = ((Z₂ − Z₁)/(Z₂ + Z₁))², 투과율은 T = 1 − R이다. 연부조직끼리는 반사가 수 % 이하라 깊은 곳까지 보이고, 조직-공기는 약 99.9 % 반사되므로 coupling gel로 공기층을 없앤다.",
 "terms": [
  {
   "en": "acoustic impedance",
   "ko": "음향 임피던스",
   "d": "Z = ρc. 매질이 음파에 버티는 정도. 수직 입사 반사량을 결정. SPI 단골"
  },
  {
   "en": "rayl",
   "ko": "레일(임피던스 단위)",
   "d": "kg/(m²·s). 연부조직은 약 1.6~1.7×10⁶ rayl(= 1.6~1.7 MRayl)"
  },
  {
   "en": "intensity reflection coefficient",
   "ko": "세기 반사율",
   "d": "R = ((Z₂ − Z₁)/(Z₂ + Z₁))². WebAssign에서 \"percentage of intensity reflected\""
  },
  {
   "en": "intensity transmission coefficient",
   "ko": "세기 투과율",
   "d": "T = 1 − R = 4Z₁Z₂/(Z₁ + Z₂)²"
  },
  {
   "en": "normal incidence",
   "ko": "수직 입사",
   "d": "빔이 경계면에 수직(입사각 0°). 반사율 식이 그대로 성립하는 조건"
  },
  {
   "en": "specular reflection",
   "ko": "정반사",
   "d": "크고 매끈한 경계에서 거울처럼 반사. 각도 의존이 큼"
  },
  {
   "en": "scattering",
   "ko": "산란",
   "d": "파장 이하 크기의 구조에서 여러 방향으로 퍼짐. 장기 실질의 질감을 만듦"
  },
  {
   "en": "Rayleigh scattering",
   "ko": "레일리 산란",
   "d": "산란체가 파장보다 훨씬 작을 때. 세기 ∝ f⁴. (레이-리)"
  },
  {
   "en": "coupling gel",
   "ko": "젤(결합제)",
   "d": "탐촉자와 피부 사이 공기층을 없애 투과를 돕는 물질"
  },
  {
   "en": "matching layer",
   "ko": "정합층",
   "d": "변환자 면의 중간 임피던스 층. 이론상 Z = √(Z₁Z₂), 두께 λ/4"
  },
  {
   "en": "acoustic shadow",
   "ko": "음향 음영",
   "d": "강한 반사·감쇠 구조 뒤에 에코가 거의 없는 어두운 영역"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A tissue sample has a density of 1040 kg/m³ and a speed of sound of 1540 m/s (example values). Determine its acoustic impedance. Express your answer in rayl to three significant figures.",
   "steps": [
    "① Z = ρc",
    "② Z = 1040 kg/m³ × 1540 m/s = 1,601,600 kg/(m²·s)",
    "③ 유효숫자 3자리 → 1.60×10⁶ rayl",
    "④ 검산: 연부조직 범위(1.3~1.7×10⁶) 안 ✓"
   ],
   "ans": "1.60×10⁶ rayl",
   "py": "rho, c = 1040, 1540\nZ = rho * c\nassert Z == 1601600\nprint(f'Z = {Z:.3g} rayl')"
  },
  {
   "lvl": 2,
   "q": "Using OpenStax values Z_fat = 1.34×10⁶ rayl and Z_muscle = 1.70×10⁶ rayl, what percentage of the incident intensity is reflected at a fat–muscle boundary at normal incidence? What percentage is transmitted? Round to two significant figures.",
   "steps": [
    "① R = ((Z₂ − Z₁)/(Z₂ + Z₁))²",
    "② (1.70 − 1.34)/(1.70 + 1.34) = 0.36/3.04 = 0.1184",
    "③ R = 0.1184² = 0.0140 → 1.4 %",
    "④ T = 1 − R = 0.986 → 99 % (98.6 %)",
    "⑤ 검산: 연부조직끼리 → 반사 작음 ✓"
   ],
   "ans": "반사 약 1.4 %, 투과 약 99 % (98.6 %)",
   "py": "z1, z2 = 1.34e6, 1.70e6\nR = ((z2 - z1) / (z2 + z1)) ** 2\nT = 1 - R\nassert round(R * 100, 1) == 1.4\nassert round(T * 100, 1) == 98.6\nprint(f'R = {R*100:.1f} %, T = {T*100:.1f} %')"
  },
  {
   "lvl": 2,
   "q": "정성 문제: 두 경계 A, B가 있다. A는 Z₂ = 1.1 Z₁, B는 Z₂ = 1.2 Z₁이다(임피던스 차이가 2배). 세기 반사율은 대략 몇 배가 되나? 왜 그런가?",
   "steps": [
    "① R = ((k − 1)/(k + 1))², k = Z₂/Z₁",
    "② A: (0.1/2.1)² = 0.00227",
    "③ B: (0.2/2.2)² = 0.00826",
    "④ 비 = 3.64 ≈ 4배",
    "⑤ 이유: 차이가 작으면 R ≈ (ΔZ/2Z)² → 차이의 제곱에 비례"
   ],
   "ans": "약 3.6배(작은 차이에서는 차이의 제곱에 비례해 거의 4배)",
   "py": "def R(k):\n    return ((k - 1) / (k + 1)) ** 2\nratio = R(1.2) / R(1.1)\nassert 3.5 < ratio < 3.7\nprint(f'R_A = {R(1.1):.5f}, R_B = {R(1.2):.5f}, ratio = {ratio:.2f}')"
  },
  {
   "lvl": 3,
   "q": "A transducer is placed on skin with a thin layer of air (Z = 429 rayl) instead of gel; take the tissue as Z = 1.70×10⁶ rayl. (a) What fraction of the intensity is transmitted into tissue at the air–tissue boundary? (b) An echo must cross this boundary twice. Express the round-trip transmission in dB.",
   "steps": [
    "① T = 4Z₁Z₂/(Z₁ + Z₂)²",
    "② 4 × 429 × 1.70×10⁶ / (1.700429×10⁶)² = 1.01×10⁻³",
    "③ (a) 약 0.10 % 투과",
    "④ 왕복 T² = 1.02×10⁻⁶",
    "⑤ (b) 10 log₁₀(1.02×10⁻⁶) = −59.9 dB ≈ −60 dB",
    "⑥ 검산: 공기층 하나로 신호가 백만분의 일 → 젤이 필요 ✓"
   ],
   "ans": "(a) 약 1.0×10⁻³ (0.10 %) (b) 약 −60 dB",
   "py": "import math\nz1, z2 = 429, 1.70e6\nT = 4 * z1 * z2 / (z1 + z2) ** 2\ndB = 10 * math.log10(T ** 2)\nassert math.isclose(T, 1.01e-3, rel_tol=0.01)\nassert round(dB) == -60\nprint(f'T = {T:.2e}, round trip = {dB:.1f} dB')"
  },
  {
   "lvl": 3,
   "q": "The transducer crystal has Z = 30.8×10⁶ rayl and soft tissue has Z = 1.70×10⁶ rayl (OpenStax). (a) What percentage of intensity reflects at a direct crystal–tissue contact? (b) A single matching layer is ideally designed with Z_m = √(Z₁Z₂). Find Z_m to two significant figures.",
   "steps": [
    "① (a) (30.8 − 1.70)/(30.8 + 1.70) = 29.1/32.5 = 0.895",
    "② R = 0.895² = 0.802 → 약 80 %",
    "③ (b) Z_m = √(30.8 × 1.70) ×10⁶ = √52.36 ×10⁶",
    "④ Z_m = 7.2×10⁶ rayl",
    "⑤ 의미: 두 경계 반사율이 같아지고, λ/4 두께면 두 반사파가 상쇄 간섭"
   ],
   "ans": "(a) 약 80 % (b) 약 7.2×10⁶ rayl",
   "py": "import math\nz1, z2 = 30.8, 1.70   # MRayl\nR = ((z1 - z2) / (z1 + z2)) ** 2\nzm = math.sqrt(z1 * z2)\nRa = ((z1 - zm) / (z1 + zm)) ** 2\nRb = ((zm - z2) / (zm + z2)) ** 2\nassert round(R * 100) == 80\nassert round(zm, 1) == 7.2 and math.isclose(Ra, Rb)\nprint(f'direct R = {R*100:.0f} %, Zm = {zm:.1f} MRayl, each face R = {Ra*100:.0f} %')"
  }
 ],
 "traps": [
  {
   "wrong": "지방-근육 경계의 반사율 = (1.70 − 1.34)/(1.70 + 1.34) = 11.8 %.",
   "why": "괄호 안 값은 압력 진폭 반사 계수다. 세기는 진폭의 제곱에 비례하므로 제곱해야 한다.",
   "fix": "R = 0.118² = 0.014 → 약 1.4 %",
   "py": "r = (1.70 - 1.34) / (1.70 + 1.34)\nprint(f'amplitude r = {r*100:.1f} %, intensity R = {r*r*100:.1f} %')\nassert round(r * r * 100, 1) == 1.4"
  },
  {
   "wrong": "소리가 근육에서 지방으로 들어가면 음속이 바뀌므로 진동수도 바뀐다.",
   "why": "진동수는 음원(변환자)이 정한다. 경계 양쪽은 같은 박자로 흔들려야 하므로 f는 유지되고, 바뀌는 것은 속력과 파장 λ = c/f다.",
   "fix": "f는 그대로, λ가 음속에 비례해 변한다(5 MHz: 근육 0.318 mm → 지방 0.290 mm).",
   "py": "f = 5e6\nfor name, c in (('muscle', 1590), ('fat', 1450)):\n    print(name, round(c / f * 1e3, 3), 'mm')\nassert round(1450 / f * 1e3, 3) == 0.29"
  },
  {
   "wrong": "뼈는 밀도가 제일 크니까 뼈 안쪽 어디서든 가장 강한 에코가 나온다.",
   "why": "반사는 경계에서 Z가 \"달라질 때\" 생긴다. 균일한 매질 내부에는 반사가 없다. 강한 에코는 조직-뼈 \"표면\"에서 생긴다.",
   "fix": "밝기는 Z 차이(와 입사각)로 판단. 뼈 표면은 밝고, 그 뒤는 음영."
  },
  {
   "wrong": "두 매질의 음속이 다르니 수직 입사에서도 반드시 반사가 생긴다.",
   "why": "수직 입사 반사는 ρc의 차이가 정한다. 밀도가 더 작고 음속이 더 커서 ρc가 같으면 반사는 0이다. 음속 차이는 비스듬한 입사에서 굴절을 만든다.",
   "fix": "예: ρ = 1000, c = 1500 과 ρ = 1250, c = 1200 은 둘 다 Z = 1.5×10⁶ → R = 0",
   "py": "z1 = 1000 * 1500\nz2 = 1250 * 1200\nR = ((z2 - z1) / (z2 + z1)) ** 2\nprint('Z1 =', z1, 'Z2 =', z2, 'R =', R)\nassert R == 0"
  }
 ],
 "essay": {
  "q": "음향 임피던스가 경계에서의 반사·투과를 결정하는 원리를 설명하고, 연부조직 경계·뼈·공기의 차이와 초음파 검사에서 젤과 정합층을 쓰는 이유를 연결하라.",
  "intro": "경계에서 압력과 입자 속도가 양쪽 모두 연속이어야 하는데, 각 매질은 Z = ρc라는 고유한 압력/속도 비를 가지므로 두 Z가 다르면 반사파가 생긴다.",
  "body": [
   "수직 입사 세기 반사율은 R = ((Z₂ − Z₁)/(Z₂ + Z₁))², 투과율은 T = 1 − R이며, 괄호 안 값은 압력 진폭 계수라 세기는 제곱해야 한다. R은 Z의 차이에만 의존하고 진동수와는 무관하다.",
   "연부조직끼리는 Z가 비슷해 반사가 수 % 이하(지방-근육 약 1.4 %)라 깊은 곳까지 에코를 얻는다. 조직-뼈는 수십 %가 반사되고 그 뒤에 음영이 생기며, 조직-공기는 약 99.9 %가 반사된다.",
   "젤은 탐촉자와 피부 사이 공기층을 없애 왕복 약 −60 dB의 손실을 막는다. 변환자 재료와 조직 사이 반사율이 약 80 %이므로, 중간 Z(이론상 √(Z₁Z₂))와 λ/4 두께의 정합층을 넣어 반사를 줄인다.",
   "정반사는 큰 매끈한 경계에서 각도 의존적으로, 산란은 작은 구조에서 각도에 덜 민감하게 생겨 각각 장기 경계선과 실질 질감을 만든다."
  ],
  "concl": "따라서 영상의 밝기와 음영은 Z의 차이로 해석하고, 에너지를 조직에 넣는 장치(젤·정합층)는 Z 차이를 줄이는 설계로 이해할 수 있다.",
  "kw": [
   "acoustic impedance",
   "ρc",
   "reflection",
   "transmission",
   "제곱",
   "gel",
   "matching layer",
   "specular"
  ]
 },
 "rel": [
  "wv-sound-speed-tissue",
  "wv-attenuation",
  "ea-pulse-echo-timing"
 ],
 "runs": [
  "blood -> muscle    R =   0.014 %\n     fat -> muscle    R =   1.402 %\n  muscle -> bone(low) R =  29.218 %\n  muscle -> air       R =  99.899 %\n  BaTiO3 -> muscle    R =  80.171 %",
  "r = -0.9995 (phase inverted), R = 0.99899, T = 1.01e-03\nround-trip T^2 = 1.02e-06 = -60 dB"
 ]
},
{
 "id": "wv-refraction-snell",
 "s": "wv",
 "area": "경계·도플러·빔",
 "title": "굴절과 스넬의 법칙",
 "kw": [
  "refraction",
  "Snell's law",
  "angle of incidence",
  "normal",
  "critical angle",
  "total internal reflection",
  "refraction artifact"
 ],
 "cues": [
  [
   "굴절이 일어나려면 어떤 두 조건이 동시에 필요한가? 하나라도 빠지면?",
   "① 두 매질의 전파 속력이 달라야 하고 ② 입사가 비스듬해야(oblique incidence) 한다. 수직 입사(0°)면 속력이 달라도 꺾이지 않고, 속력이 같으면 각도가 있어도 꺾이지 않는다. 임피던스 차이는 반사를 정할 뿐 굴절과는 다른 조건이다."
  ],
  [
   "파면(wavefront) 모델로 왜 느린 매질 쪽에서 법선 쪽으로 꺾이는지 설명하라.",
   "비스듬히 들어오는 파면은 한쪽 끝이 먼저 경계를 넘는다. 먼저 넘은 쪽이 느린 매질에서 느려지면 아직 빠른 매질에 있는 쪽이 따라잡으며 파면이 돌아가, 진행 방향이 법선(normal) 쪽으로 꺾인다. 빠른 매질로 들어가면 반대로 법선에서 멀어진다."
  ],
  [
   "소리용 스넬의 법칙을 쓰고, 빛의 n₁ sin θ₁ = n₂ sin θ₂와 어떻게 대응하나?",
   "sin θ₁ / c₁ = sin θ₂ / c₂ (각도는 법선 기준). 빛의 굴절률은 n = c/v라서 n이 크면 느린 매질이다. 두 식 모두 \"느린 쪽에서 법선에 가깝다\"는 같은 내용이다."
  ],
  [
   "임계각(critical angle)은 언제 존재하고, 넘으면 무슨 일이 생기나?",
   "느린 매질에서 빠른 매질로 갈 때만 존재하며 sin θc = c₁/c₂다. 입사각이 θc를 넘으면 투과파가 없고 전부 반사되는 전반사(total internal reflection)가 된다. 빠른 → 느린 방향에는 임계각이 없다."
  ],
  [
   "지방(1450 m/s)에서 근육(1590 m/s)으로 30°로 입사하면 굴절각은? (OpenStax 표 17.5 음속)",
   "sin θ₂ = sin 30° × 1590/1450 = 0.548이므로 θ₂ ≈ 33.2°다. 빠른 매질로 들어가니 법선에서 멀어진 것이 맞다."
  ],
  [
   "초음파 장비가 굴절 때문에 구조물을 엉뚱한 곳에 그리는 이유는 무엇인가?",
   "장비는 소리가 직선으로 갔다고 가정하고 에코를 빔 방향 선 위에 그린다. 실제 빔이 경계에서 꺾였다면 반사체는 꺾인 경로 위에 있으므로 옆으로 밀려 보이거나 겹쳐 보인다(굴절 인공물, refraction artifact)."
  ]
 ],
 "notes": "## 1. 한눈에\n- **굴절(refraction)**: 파동이 속력이 다른 매질로 **비스듬히** 들어갈 때 진행 방향이 꺾이는 현상.\n- 소리의 **스넬의 법칙(Snell's law)**: sin θ₁ / c₁ = sin θ₂ / c₂. 각도는 경계면이 아니라 **법선(normal)** 기준.\n- 느린 매질 쪽 각도가 작다(법선에 가깝다). 빠른 매질로 들어가면 법선에서 멀어진다.\n- 느린 → 빠른 매질에서 sin θc = c₁/c₂를 넘으면 **전반사(total internal reflection)**.\n- 반사는 임피던스(Z) 차이, 굴절은 **속력 차이 + 비스듬한 입사**. 두 가지는 동시에 일어날 수 있지만 원인이 다르다.\n\n## 2. 원리 (모델과 직관)\n### 행진하는 줄 모델\n군인들이 줄을 맞춰 포장도로에서 진흙밭으로 비스듬히 걸어 들어간다고 하자. 먼저 진흙에 닿은 쪽 군인은 느려지고 아직 포장도로에 있는 쪽은 원래 속도로 걷는다. 그 결과 줄 전체가 돌아가며 진행 방향이 꺾인다. 정면으로(수직) 들어가면 모두 동시에 느려지니 방향은 그대로다. 이것이 굴절의 전부다.\n\n### 식이 나오는 이유\n경계를 따라 파면이 이어져야 하므로, 경계 위에서 잰 파면 간격(λ/sin θ)이 양쪽에서 같아야 한다. 진동수 f는 같으므로 λ = c/f를 넣으면 sin θ₁ / c₁ = sin θ₂ / c₂가 된다. 진동수 불변이라는 사실이 굴절 법칙의 뿌리다.\n\n### 무엇이 무엇을 결정하나\n| 조건 | 결과 |\n|---|---|\n| 수직 입사(θ₁ = 0°) | 속력이 달라도 꺾이지 않음 (반사는 Z 차이로 생길 수 있음) |\n| c₁ = c₂, 비스듬한 입사 | 꺾이지 않음 |\n| c₂ > c₁ (빠른 매질로) | θ₂ > θ₁, 법선에서 멀어짐, 임계각 존재 |\n| c₂ < c₁ (느린 매질로) | θ₂ < θ₁, 법선 쪽으로, 임계각 없음 |\n| θ₁ > θc (c₂ > c₁) | 투과 없음, 전반사 |\n\n### 빛과의 대응\n빛은 굴절률 n = c/v로 쓰고 n₁ sin θ₁ = n₂ sin θ₂. n이 크다 = 느리다. 그래서 \"느린 쪽이 법선에 가깝다\"는 규칙 하나로 빛과 소리를 함께 기억할 수 있다(상세는 \"빛의 반사와 굴절\").\n\n### 실제 값으로 감 잡기 (음속: OpenStax 2e 표 17.5, 연부조직 평균 1540 m/s)\n| 경계 | 속력비 c₂/c₁ | 30° 입사 시 θ₂ | 임계각 |\n|---|---|---|---|\n| 지방(1450) → 근육(1590) | 1.097 | 약 33.2° | 약 65.8° |\n| 근육(1590) → 지방(1450) | 0.912 | 약 27.1° | 없음 |\n| 연부조직(1540) → 뼈(4080) | 2.65 | sin 값 > 1 → 전반사 | 약 22.2° |\n\n연부조직끼리는 속력 차이가 10 % 안팎이라 꺾임이 몇 도 정도다. 하지만 깊이 수 cm를 지나면 옆으로 mm 단위의 위치 오차가 된다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 각도가 법선 기준인지 확인 (경계면 기준이면 90°에서 뺀다)\n② 어느 쪽이 빠른지: 빠른 쪽으로 가면 각이 커져야 한다\n③ sin θ₂ = sin θ₁ × c₂ / c₁   (계산기는 degree 모드!)\n④ sin θ₂ > 1 이면 투과 없음 → 전반사, 임계각 sin θc = c₁/c₂\n⑤ 검산: θ₁ = 0 → θ₂ = 0, c₁ = c₂ → θ₂ = θ₁\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\ndef refract(theta1_deg, c1, c2):\n    s = math.sin(math.radians(theta1_deg)) * c2 / c1\n    return None if s > 1 else math.degrees(math.asin(s))   # None = 전반사\nfor th in (0, 10, 30, 60, 70):\n    t2 = refract(th, 1450, 1590)\n    print(f'fat->muscle {th:>2} deg ->', 'total reflection' if t2 is None else f'{t2:.1f} deg')\ncrit = math.degrees(math.asin(1450 / 1590))\nprint(f'critical angle fat->muscle = {crit:.1f} deg')\nassert refract(0, 1450, 1590) == 0 and refract(70, 1450, 1590) is None\nassert math.isclose(refract(30, 1540, 1540), 30)\n~~~\n\n~~~python\nimport math\n# 굴절로 인한 옆 위치 오차: 지방->근육, 20도 입사, 경계 뒤 5.0 cm 경로\nth1 = 20\nth2 = math.degrees(math.asin(math.sin(math.radians(th1)) * 1590 / 1450))\ndev = th2 - th1\nshift_mm = 50 * math.sin(math.radians(dev))\nprint(f'theta2 = {th2:.2f} deg, deviation = {dev:.2f} deg, shift = {shift_mm:.1f} mm')\nassert 1.7 < shift_mm < 1.9\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"임피던스가 다르면 굴절한다\"**: 임피던스 차이는 반사량을 정한다. 굴절은 속력 차이가 정한다.\n- **각도 기준 실수**: 문제의 그림이 경계면과의 각도를 줄 때가 있다. 법선 기준으로 바꾸지 않으면 완전히 다른 답이 나온다.\n- **분수 뒤집기**: sin θ₂ = sin θ₁ × c₁/c₂로 쓰면 빠른 매질에서 각이 작아지는 이상한 결과. 검산 규칙 \"빠른 쪽 각이 크다\"로 잡아낸다.\n- **빛 규칙의 잘못된 이식**: 빛에서 \"굴절률이 큰 쪽이 법선에 가깝다\"를 \"숫자가 큰 쪽이 법선에 가깝다\"로 외우면, 소리에서 c가 큰 쪽을 법선 쪽으로 잘못 보낸다. 기준은 언제나 \"느린 쪽\".\n- **계산기 라디안 모드**: sin 30을 라디안으로 계산하면 −0.988. 공학용 계산기 모드를 시험 전에 확인.\n\n## 6. 초음파로 가는 다리\n- 장비는 직선 전파와 1540 m/s를 가정하므로, 굴절된 경로의 반사체를 빔 축 위에 그려 **옆으로 밀린 상, 겹친 상**이 생길 수 있다(굴절 인공물). 둥근 구조의 가장자리에서 빔이 꺾여 그 뒤가 어두워지는 현상도 굴절이 원인이다. 상세는 \"영상 인공물의 물리\".\n- 빔을 경계에 수직에 가깝게 대면 굴절이 줄고(정반사 에코도 커짐), 위치 오차가 줄어든다.\n- 렌즈로 빔을 모으는 원리(음향 렌즈)도 굴절이다. 상세는 \"회절과 빔: 근거리장·원거리장\".\n\n## 7. 영어 문제 문장 읽기\n- \"measured from the normal\" = 법선 기준, \"with respect to the surface/interface\" = 면 기준(90°에서 빼기).\n- \"angle of transmission\", \"transmitted angle\", \"refracted angle\"은 모두 굴절각.\n- \"Will the beam bend toward or away from the normal?\" → 속력부터 비교해 한 단어로 답한 뒤 계산.\n- \"no transmitted wave\", \"the wave is totally reflected\" → 전반사 상황, 임계각을 확인하라는 신호.\n\n> 메타인지 포인트: 굴절 문제를 보면 ① 법선 기준 각도인가 ② 어느 쪽이 빠른가 ③ 답의 각이 커져야 하나 작아져야 하나를 계산 전에 먼저 말해 보라. 이 예측과 계산이 어긋나면 분수를 뒤집었거나 모드가 틀린 것이다.",
 "sum": "굴절(refraction)은 속력이 다른 매질로 비스듬히 들어갈 때 생기며, 소리는 Snell's law sin θ₁/c₁ = sin θ₂/c₂(법선 기준)를 따른다. 느린 쪽이 법선에 가깝고, 느린 → 빠른 매질에서는 sin θc = c₁/c₂를 넘으면 전반사가 된다. 장비는 직선 전파를 가정하므로 굴절은 위치가 밀린 굴절 인공물을 만든다.",
 "terms": [
  {
   "en": "refraction",
   "ko": "굴절",
   "d": "속력이 다른 매질로 비스듬히 들어갈 때 방향이 꺾임"
  },
  {
   "en": "Snell's law",
   "ko": "스넬의 법칙",
   "d": "소리: sin θ₁/c₁ = sin θ₂/c₂, 빛: n₁ sin θ₁ = n₂ sin θ₂"
  },
  {
   "en": "normal",
   "ko": "법선",
   "d": "경계면에 수직인 선. 입사각·굴절각은 모두 법선 기준"
  },
  {
   "en": "angle of incidence",
   "ko": "입사각",
   "d": "입사 빔과 법선 사이 각. WebAssign 그림이 면 기준이면 90°에서 뺄 것"
  },
  {
   "en": "angle of refraction / transmission angle",
   "ko": "굴절각(투과각)",
   "d": "투과한 빔과 법선 사이 각"
  },
  {
   "en": "oblique incidence",
   "ko": "비스듬한 입사",
   "d": "입사각이 0°가 아님. 굴절의 필요 조건"
  },
  {
   "en": "critical angle",
   "ko": "임계각",
   "d": "sin θc = c₁/c₂ (c₂ > c₁일 때만). 넘으면 투과 없음"
  },
  {
   "en": "total internal reflection",
   "ko": "전반사",
   "d": "임계각을 넘는 입사에서 모두 반사. 광섬유의 원리"
  },
  {
   "en": "index of refraction",
   "ko": "굴절률",
   "d": "빛: n = c/v. 클수록 느림"
  },
  {
   "en": "refraction artifact",
   "ko": "굴절 인공물",
   "d": "빔이 꺾였는데 장비가 직선으로 가정해 구조를 옆으로 밀리게 그림"
  },
  {
   "en": "wavefront",
   "ko": "파면",
   "d": "같은 위상의 점들을 이은 면. 굴절을 설명하는 기본 그림"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An ultrasound beam travels from fat (c = 1450 m/s) into muscle (c = 1590 m/s), striking the boundary at 30.0° from the normal. Determine the angle of transmission. Round to the nearest 0.1°.",
   "steps": [
    "① sin θ₂ = sin θ₁ × c₂/c₁",
    "② sin θ₂ = 0.500 × 1590/1450 = 0.5483",
    "③ θ₂ = arcsin(0.5483) = 33.2°",
    "④ 검산: 빠른 매질로 → 각이 커짐 ✓"
   ],
   "ans": "약 33.2°",
   "py": "import math\ns = math.sin(math.radians(30.0)) * 1590 / 1450\nth2 = math.degrees(math.asin(s))\nassert round(th2, 1) == 33.2\nprint(f'theta2 = {th2:.1f} deg')"
  },
  {
   "lvl": 2,
   "q": "What is the critical angle for sound going from fat (1450 m/s) into muscle (1590 m/s)? Does a critical angle exist for sound going from muscle into fat? Explain.",
   "steps": [
    "① 느린 → 빠른 매질이므로 임계각 존재",
    "② sin θc = c₁/c₂ = 1450/1590 = 0.9119",
    "③ θc = 65.8°",
    "④ 근육 → 지방은 빠른 → 느린 매질: θ₂ < θ₁이 항상 가능 → 임계각 없음"
   ],
   "ans": "약 65.8°; 근육 → 지방 방향에는 임계각이 없다",
   "py": "import math\ntc = math.degrees(math.asin(1450 / 1590))\nassert round(tc, 1) == 65.8\ns = math.sin(math.radians(89.9)) * 1450 / 1590\nassert s < 1   # muscle->fat: always transmits\nprint(f'critical angle = {tc:.1f} deg')"
  },
  {
   "lvl": 2,
   "q": "정성 문제: 입사각 10°에서 두 번째 매질의 음속이 첫 매질의 2배라면 굴절각은 대략 얼마인가? 작은 각에서 굴절각과 음속비의 관계를 말하라.",
   "steps": [
    "① sin θ₂ = 2 × sin 10° = 0.3473",
    "② θ₂ = 20.3°",
    "③ 작은 각에서 sin θ ≈ θ → θ₂ ≈ (c₂/c₁) θ₁",
    "④ 음속비 2배 → 굴절각 거의 2배"
   ],
   "ans": "약 20°(20.3°); 작은 각에서는 굴절각이 음속비에 거의 비례",
   "py": "import math\nth2 = math.degrees(math.asin(2 * math.sin(math.radians(10))))\nassert round(th2, 1) == 20.3\nassert abs(th2 / 10 - 2) < 0.05\nprint(f'theta2 = {th2:.1f} deg (ratio {th2/10:.2f})')"
  },
  {
   "lvl": 3,
   "q": "초음파 빔이 지방(1450 m/s)에서 근육(1590 m/s)으로 법선 기준 20.0°로 들어간 뒤 근육 속에서 5.0 cm 더 진행해 작은 반사체에 닿는다. 장비가 빔이 꺾이지 않았다고 가정하면, 반사체는 옆(빔과 수직 방향)으로 대략 몇 mm 어긋나게 표시되나? (예시 상황, 경로 길이를 같게 보는 근사)",
   "steps": [
    "① sin θ₂ = sin 20.0° × 1590/1450 = 0.3750",
    "② θ₂ = 22.03°, 꺾인 각 Δθ = 2.03°",
    "③ 옆 어긋남 ≈ L sin Δθ = 50 mm × sin 2.03°",
    "④ ≈ 1.8 mm",
    "⑤ 검산: 연부조직 경계 → 몇 도, mm 단위 오차 ✓"
   ],
   "ans": "약 1.8 mm",
   "py": "import math\nth2 = math.degrees(math.asin(math.sin(math.radians(20.0)) * 1590 / 1450))\nshift = 50 * math.sin(math.radians(th2 - 20.0))\nassert round(shift, 1) == 1.8\nprint(f'deviation = {th2-20:.2f} deg, shift = {shift:.1f} mm')"
  },
  {
   "lvl": 2,
   "q": "Light travels from air (n = 1.00) into water (n = 1.33; OpenStax College Physics 2e Table 25.1 lists 1.333) at 45.0° from the normal. Find the angle of refraction to the nearest 0.1°, and state whether light bends toward or away from the normal.",
   "steps": [
    "① n₁ sin θ₁ = n₂ sin θ₂",
    "② sin θ₂ = 1.00 × sin 45.0° / 1.33 = 0.5317",
    "③ θ₂ = 32.1°",
    "④ 물이 느린 매질(n 큼) → 법선 쪽으로 꺾임"
   ],
   "ans": "약 32.1°, 법선 쪽으로(toward the normal)",
   "py": "import math\nth2 = math.degrees(math.asin(math.sin(math.radians(45.0)) / 1.33))\nassert round(th2, 1) == 32.1 and th2 < 45\nprint(f'theta2 = {th2:.1f} deg (toward normal)')"
  }
 ],
 "traps": [
  {
   "wrong": "근육과 지방은 임피던스가 다르므로, 빔을 경계에 수직으로 대도 굴절 때문에 상이 옆으로 밀린다.",
   "why": "수직 입사(0°)에서는 sin 0° = 0이라 속력이 달라도 꺾이지 않는다. 임피던스 차이는 반사만 만든다.",
   "fix": "굴절에는 속력 차이와 비스듬한 입사가 둘 다 필요. 수직 입사 → 굴절각 0°, 위치 오차 없음.",
   "py": "import math\nth2 = math.degrees(math.asin(math.sin(0) * 1590 / 1450))\nprint('theta2 at normal incidence =', th2)\nassert th2 == 0"
  },
  {
   "wrong": "지방(1450) → 근육(1590), 30° 입사: sin θ₂ = sin 30° × 1450/1590 = 0.456 → θ₂ = 27.1°.",
   "why": "음속비를 뒤집었다. 빠른 매질로 들어가면 법선에서 멀어져야(각이 커져야) 하는데 작아졌다.",
   "fix": "sin θ₂ = sin θ₁ × c₂/c₁ = 0.548 → 33.2°. \"빠른 쪽 각이 크다\"로 검산."
  },
  {
   "wrong": "그림에서 빔이 경계면과 60°를 이루므로 입사각 60°를 스넬의 법칙에 넣는다.",
   "why": "스넬의 법칙의 각은 법선 기준이다. 경계면과 60°면 법선과는 30°다.",
   "fix": "입사각 = 90° − 60° = 30°로 바꾼 뒤 계산."
  },
  {
   "wrong": "빛은 굴절률이 큰 쪽에서 법선에 가까우니, 소리도 음속 숫자가 큰 쪽에서 법선에 가깝다.",
   "why": "굴절률은 n = c/v라서 n이 크다는 것은 \"느리다\"는 뜻이다. 음속이 크면 빠른 매질이므로 법선에서 멀다.",
   "fix": "공통 규칙: 느린 쪽이 법선에 가깝다. 소리는 c가 작은 쪽, 빛은 n이 큰 쪽."
  }
 ],
 "essay": {
  "q": "굴절이 일어나는 조건과 스넬의 법칙이 성립하는 이유를 파면 모델로 설명하고, 임계각·전반사와 초음파 굴절 인공물을 연결하라.",
  "intro": "굴절은 파동이 속력이 다른 매질로 비스듬히 들어갈 때 파면의 한쪽이 먼저 속력이 바뀌어 진행 방향이 돌아가는 현상이다.",
  "body": [
   "경계 위에서 파면 간격이 양쪽에서 이어져야 하고 진동수가 유지되므로 sin θ₁/c₁ = sin θ₂/c₂(법선 기준)가 성립한다. 따라서 수직 입사이거나 속력이 같으면 꺾이지 않는다.",
   "느린 매질 쪽 각이 작아 법선에 가깝다. 빛의 n₁ sin θ₁ = n₂ sin θ₂도 n = c/v이므로 같은 규칙이다.",
   "느린 → 빠른 매질로 갈 때 sin θc = c₁/c₂인 임계각이 있고, 이를 넘으면 투과 없이 전반사된다. 연부조직 → 뼈는 속력비가 커서 임계각이 약 22°로 작다.",
   "장비는 직선 전파를 가정하므로 꺾인 경로의 반사체를 빔 축 위에 그려 옆으로 밀린 상이나 겹친 상을 만든다. 연부조직 경계의 몇 도 꺾임도 수 cm 깊이에서는 mm 단위 오차가 된다."
  ],
  "concl": "굴절은 반사(임피던스)와 원인이 다른 속력 차이의 결과이며, 빔을 경계에 수직에 가깝게 맞추는 것이 굴절 오차를 줄이는 기본 원리다.",
  "kw": [
   "refraction",
   "Snell",
   "normal",
   "critical angle",
   "total internal reflection",
   "속력",
   "artifact"
  ]
 },
 "rel": [
  "wv-reflection-impedance",
  "ea-light-reflection-refraction",
  "ea-artifacts"
 ],
 "runs": [
  "fat->muscle  0 deg -> 0.0 deg\nfat->muscle 10 deg -> 11.0 deg\nfat->muscle 30 deg -> 33.2 deg\nfat->muscle 60 deg -> 71.7 deg\nfat->muscle 70 deg -> total reflection\ncritical angle fat->muscle = 65.8 deg",
  "theta2 = 22.03 deg, deviation = 2.03 deg, shift = 1.8 mm"
 ]
},
{
 "id": "wv-attenuation",
 "s": "wv",
 "area": "경계·도플러·빔",
 "title": "감쇠: 흡수·산란·반사",
 "kw": [
  "attenuation",
  "attenuation coefficient",
  "absorption",
  "scattering",
  "dB/cm/MHz",
  "half-value layer",
  "penetration depth",
  "time gain compensation"
 ],
 "cues": [
  [
   "감쇠(attenuation)를 이루는 세 과정은 무엇이고, 그중 에너지가 열로 바뀌는 것은?",
   "흡수(absorption), 산란(scattering), 반사(reflection)다. 흡수는 음파 에너지가 조직의 열로 바뀌는 과정이고, 산란·반사는 에너지를 빔 밖 다른 방향으로 돌려 앞으로 가는 세기를 줄인다. 연부조직에서는 흡수가 큰 몫을 차지한다."
  ],
  [
   "감쇠량(dB) = α × f × L 식에서 무엇이 무엇을 결정하나? 이 식이 성립하는 근거는?",
   "α(dB/cm/MHz)는 조직이, f는 변환자가, L은 경로 길이(왕복이면 깊이의 2배)가 정한다. 연부조직에서 감쇠가 주파수에 거의 비례한다는 실험적 근사(약 0.5 dB/cm/MHz)에 기대므로, 조직이나 주파수 범위가 다르면 근사가 흔들린다."
  ],
  [
   "감쇠가 dB로 거리에 \"더해지는\" 것과 세기가 지수함수로 줄어드는 것이 같은 이야기인 이유는?",
   "cm마다 같은 비율로 세기가 줄면 I = I₀ × 10^(−αfL/10) 꼴의 지수 감소다. 비율의 곱은 로그에서 합이 되므로 dB로 쓰면 거리에 비례해 더해진다. 그래서 dB는 \"곱을 덧셈으로\" 바꾸는 도구다."
  ],
  [
   "깊은 장기를 볼 때 낮은 주파수를, 얕은 구조에서 높은 주파수를 고르는 판단 근거는?",
   "감쇠(dB)는 주파수에 비례하므로 고주파는 빨리 약해져 깊은 곳 에코가 잡음에 묻힌다. 반대로 고주파는 파장이 짧아 분해능이 좋다. 그래서 \"필요한 깊이까지 닿는 가장 높은 주파수\"를 고르는 절충(trade-off)이다."
  ],
  [
   "연부조직, 5 MHz에서 반가층(half-value layer)은 대략 몇 cm인가?",
   "세기가 절반이 되는 손실은 약 3 dB이므로 HVL = 3 dB / (0.5 dB/cm/MHz × 5 MHz) = 1.2 cm다. 주파수가 2배면 HVL은 절반이 된다."
  ],
  [
   "깊은 곳 에코가 약하게 들어오는 것을 장비는 어떻게 보정하며, 그것이 감쇠 자체를 줄이나?",
   "시간 이득 보정(TGC, time gain compensation)으로 늦게 도착한(깊은) 에코의 증폭을 키워 화면 밝기를 고르게 맞춘다. 수신 증폭이므로 조직 속 감쇠나 환자에게 가는 출력은 바꾸지 않는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **감쇠(attenuation)** = 빔이 진행하며 세기가 줄어드는 것 = **흡수(absorption) + 산란(scattering) + 반사(reflection)**.\n- 연부조직 실용식: 감쇠(dB) ≈ α × f × L, α ≈ **0.5 dB/cm/MHz**(평균 근사), f는 MHz, L은 cm. **펄스-에코는 왕복이라 L = 2 × 깊이**.\n- 남는 세기 비율 = 10^(−dB/10). 3 dB ≈ 절반, 10 dB = 1/10, 20 dB = 1/100.\n- 주파수가 높을수록 감쇠가 커져 **투과 깊이(penetration depth)는 줄고, 분해능은 좋아진다** — 초음파의 기본 절충.\n\n## 2. 원리 (모델과 직관)\n### 세 갈래로 빠져나가는 에너지\n- **흡수**: 압축·희박을 반복하는 조직 안의 마찰(점성)과 이완 과정이 음파 에너지를 열로 바꾼다. 진동이 빠를수록(고주파) 같은 거리에서 더 많은 주기를 겪어 더 많이 잃는다는 직관.\n- **산란**: 파장과 비슷하거나 작은 구조가 에너지를 사방으로 흩는다. 장기 실질의 질감 에코가 여기서 온다.\n- **반사**: 임피던스가 다른 경계에서 되돌아감(상세는 \"반사·투과와 음향 임피던스\").\n- 영상은 \"되돌아온 에너지\"로 만들어지므로, 반사와 산란은 신호이자 동시에 앞으로 가는 빔의 손실이다.\n\n### 왜 dB인가\ncm마다 같은 \"비율\"로 줄어든다 → 세기는 지수 감소 → 로그를 취하면 직선. 그래서 감쇠를 dB로 쓰면 경로를 나눠 **더하기만** 하면 된다. 예: 앞의 2 cm에서 5 dB, 뒤의 3 cm에서 7.5 dB → 총 12.5 dB.\n\n### 무엇이 무엇을 결정하나\n| 양 | 정하는 것 | 2배가 되면 |\n|---|---|---|\n| α (dB/cm/MHz) | 조직 종류 | 감쇠 dB 2배 |\n| f (MHz) | 변환자·사용자 선택 | 감쇠 dB 2배, HVL 절반 |\n| L (cm) | 깊이 × 2 (왕복) | 감쇠 dB 2배 |\n| 남는 세기 비율 | 10^(−dB/10) | dB가 2배면 비율은 제곱(0.1 → 0.01) |\n\n### 조직별 차이 (Stanford RAD 225 강의 자료, Duck의 표 인용; 대략값, 출처마다 다름)\n| 매질 | α (dB/cm/MHz) | 의미 |\n|---|---|---|\n| 물 | 0.0022 | 거의 감쇠 없음 → 방광·낭종 뒤가 밝아짐 |\n| 혈액 | 0.14 | 낮음 |\n| 간 | 0.45 | 연부조직 평균에 가까움 |\n| 연부조직(평균) | 0.5 | 계산 기본값 |\n| 근육 | 1 | 높음 |\n| 뼈 | 10 | 매우 높음 → 뒤에 음영 |\n| 공기(폐) | 12 | 매우 높음 |\n\n이 차이가 영상에서 \"뒤쪽이 밝아짐(posterior enhancement)\"과 \"뒤쪽 음영(shadowing)\"을 만든다. 상세는 \"영상 인공물의 물리\".\n\n### 반가층(half-value layer)\n세기가 절반으로 줄어드는 두께. 10 log₁₀(1/2) ≈ −3.01 dB이므로 HVL ≈ 3 / (α f) cm. 연부조직 3 MHz면 2 cm, 10 MHz면 0.6 cm.\n\n## 3. 문제 푸는 절차\n~~~text\n① 편도인가 왕복인가? 에코(반사 신호)면 L = 2 × 깊이\n② dB = α (dB/cm/MHz) × f (MHz) × L (cm)\n③ 비율이 필요하면 I/I₀ = 10^(−dB/10)\n④ 깊이를 묻는다면 d = (허용 dB) / (2 α f)\n⑤ 검산: f 2배 → dB 2배, 3 dB ≈ 절반, 10 dB = 1/10\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nalpha = 0.5          # dB/cm/MHz (연부조직 근사)\ndef loss_db(f_mhz, depth_cm, round_trip=True):\n    L = 2 * depth_cm if round_trip else depth_cm\n    return alpha * f_mhz * L\nfor f in (2.5, 5.0, 10.0):\n    db = loss_db(f, 6.0)\n    print(f'{f:>4} MHz, 6 cm echo: {db:4.0f} dB -> remaining {10**(-db/10):.1e}')\n    print(f'      HVL = {3.01/(alpha*f):.2f} cm')\nassert loss_db(10, 6) == 2 * loss_db(5, 6)\n~~~\n\n~~~python\nimport math\n# dB가 거리에 비례 <-> 세기는 지수 감소: 0.1 cm 계단으로 비율을 곱해 확인\nf, alpha, L = 5.0, 0.5, 4.0        # MHz, dB/cm/MHz, cm (편도)\nstep = 0.1\nI = 1.0\nfor _ in range(round(L / step)):\n    I *= 10 ** (-alpha * f * step / 10)\ndb = -10 * math.log10(I)\nprint(f'after {L} cm: I/I0 = {I:.4f}, loss = {db:.2f} dB')\nassert math.isclose(db, alpha * f * L)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **왕복 누락**: 깊이 6 cm의 에코는 12 cm를 지난다. 편도로 계산하면 감쇠를 절반으로 과소평가.\n- **dB를 %로 착각**: 30 dB 손실은 \"30 % 손실\"이 아니라 남는 세기 1/1000(0.1 %)이다.\n- **\"고주파가 에너지가 커서 더 깊이 간다\"**: 반대다. 감쇠 dB가 주파수에 비례하므로 고주파는 얕게만 간다.\n- **\"뼈가 밝은 것은 감쇠가 작아서\"**: 뼈 표면이 밝은 것은 반사가 크기 때문이고, 뼈 자체는 감쇠가 매우 커 뒤가 음영이다.\n- **0.5 dB/cm/MHz를 법칙처럼**: 평균 근사다. 근육·간·혈액·물은 크게 다르고 출처마다 값이 조금씩 다르다.\n- **TGC가 감쇠를 없앤다**: TGC는 수신 증폭으로 화면 밝기만 맞춘다. 잡음까지 함께 증폭되므로 깊이 한계 자체는 남는다.\n\n## 6. 초음파로 가는 다리\n- 주파수 선택: 복부처럼 깊은 곳은 낮은 MHz, 표재 구조는 높은 MHz. 진단 초음파는 대략 2–15 MHz 범위에서 이 절충으로 고른다.\n- OpenStax College Physics 2e 17.7은 \"유효 스캔 깊이 ≈ 파장 500개\"라는 경험칙을 소개한다(7 MHz에서 약 0.11 m). 감쇠가 주파수에 비례한다는 사실과 같은 방향의 이야기다.\n- 영어 시험 문장 감각: \"Which change will increase penetration?\" → 주파수 낮추기. \"attenuation coefficient in soft tissue is approximately one-half the frequency\" → 0.5 dB/cm × f(MHz)와 같은 말. \"total attenuation\" 문제는 먼저 round trip인지 one way인지 표시하고 시작한다.\n- TGC, 전체 이득(gain), 출력(output power)의 차이는 \"신호·증폭·이득(dB)과 동적 범위\"에서, 흡수가 만드는 열은 \"생물학적 효과와 ALARA\"에서 이어진다.\n\n> 메타인지 포인트: 감쇠 문제에서 ① 왕복인가 ② 답이 dB인가 비율인가 ③ 주파수를 2배로 하면 어떻게 되나를 먼저 소리 내어 정하라. 3 dB = 절반, 10 dB = 1/10 두 기준점으로 모든 답의 크기를 암산 검산할 수 있으면 이해한 것이다.",
 "sum": "감쇠(attenuation)는 흡수(열로 변환)·산란·반사로 빔 세기가 줄어드는 것이며, 연부조직에서는 약 0.5 dB/cm/MHz × f × 경로(왕복이면 깊이 2배)로 근사한다. 고주파일수록 감쇠가 커져 투과 깊이와 반가층(half-value layer)이 줄지만 분해능은 좋아지는 절충이 있고, 조직별 α 차이가 음영과 후방 증강을 만든다.",
 "terms": [
  {
   "en": "attenuation",
   "ko": "감쇠",
   "d": "진행하며 세기·진폭이 줄어드는 것 = 흡수 + 산란 + 반사"
  },
  {
   "en": "attenuation coefficient",
   "ko": "감쇠 계수",
   "d": "α, 단위 dB/cm/MHz(주파수 정규화) 또는 dB/cm"
  },
  {
   "en": "absorption",
   "ko": "흡수",
   "d": "음파 에너지가 열로 바뀌는 과정. 생물학적 열효과와 연결"
  },
  {
   "en": "scattering",
   "ko": "산란",
   "d": "작은 구조가 에너지를 사방으로 흩음. 실질 질감 에코의 원천"
  },
  {
   "en": "half-value layer (half-intensity depth)",
   "ko": "반가층",
   "d": "세기가 절반(약 3 dB 손실)이 되는 두께 ≈ 3/(αf)"
  },
  {
   "en": "penetration depth",
   "ko": "투과 깊이",
   "d": "쓸 만한 에코를 얻는 최대 깊이. 주파수가 높으면 얕아짐"
  },
  {
   "en": "decibel (dB)",
   "ko": "데시벨",
   "d": "세기 비의 로그 표현 10 log₁₀(I/I₀). 손실을 더하기로 계산"
  },
  {
   "en": "time gain compensation (TGC)",
   "ko": "시간 이득 보정",
   "d": "깊은(늦은) 에코를 더 증폭해 화면 밝기를 고르게. SPI 단골"
  },
  {
   "en": "posterior acoustic enhancement",
   "ko": "후방 음향 증강",
   "d": "감쇠가 작은 구조(액체) 뒤가 주변보다 밝아짐"
  },
  {
   "en": "acoustic shadowing",
   "ko": "음향 음영",
   "d": "감쇠·반사가 큰 구조(뼈·결석·공기) 뒤가 어두워짐"
  },
  {
   "en": "trade-off",
   "ko": "절충",
   "d": "\"higher frequency: better resolution, less penetration\" — 시험 문장 그대로 자주 나옴"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 5.0 MHz ultrasound beam travels 4.0 cm (one way) through soft tissue with an attenuation coefficient of 0.5 dB/cm/MHz. What is the total attenuation in dB, and what fraction of the original intensity remains?",
   "steps": [
    "① dB = α f L",
    "② 0.5 × 5.0 × 4.0 = 10 dB",
    "③ I/I₀ = 10^(−10/10) = 0.10",
    "④ 검산: 10 dB = 1/10 ✓"
   ],
   "ans": "10 dB, 남는 세기 0.10 (10 %)",
   "py": "db = 0.5 * 5.0 * 4.0\nfrac = 10 ** (-db / 10)\nassert db == 10 and abs(frac - 0.10) < 1e-12\nprint(f'{db:.0f} dB, remaining {frac:.2f}')"
  },
  {
   "lvl": 2,
   "q": "A 3.0 MHz transducer receives an echo from a reflector 6.0 cm deep in soft tissue (0.5 dB/cm/MHz). Ignoring reflection loss at the target, what is the round-trip attenuation in dB and what percentage of intensity survives? Round to two significant figures.",
   "steps": [
    "① 왕복 L = 2 × 6.0 = 12 cm",
    "② dB = 0.5 × 3.0 × 12 = 18 dB",
    "③ I/I₀ = 10^(−1.8) = 0.0158",
    "④ ≈ 1.6 %",
    "⑤ 검산: 20 dB(1 %)보다 조금 덜 → 1 %보다 조금 큼 ✓"
   ],
   "ans": "18 dB, 약 1.6 %",
   "py": "db = 0.5 * 3.0 * (2 * 6.0)\npct = 100 * 10 ** (-db / 10)\nassert db == 18 and round(pct, 1) == 1.6\nprint(f'{db:.0f} dB, {pct:.1f} % remains')"
  },
  {
   "lvl": 2,
   "q": "Qualitative: An echo path loses 10 dB at 2.5 MHz. If the operator switches to 5.0 MHz with everything else the same, what happens to the attenuation in dB and to the fraction of intensity that remains?",
   "steps": [
    "① dB ∝ f → 2배 주파수 → 20 dB",
    "② 비율: 10 dB → 0.1, 20 dB → 0.01",
    "③ dB는 2배, 남는 비율은 제곱(0.1² = 0.01)"
   ],
   "ans": "감쇠 dB는 2배(20 dB), 남는 세기는 1/10 → 1/100(제곱)",
   "py": "db1 = 10\ndb2 = db1 * (5.0 / 2.5)\nr1, r2 = 10 ** (-db1 / 10), 10 ** (-db2 / 10)\nassert db2 == 20 and abs(r2 - r1 ** 2) < 1e-12\nprint(f'{db1} dB -> {db2:.0f} dB, remaining {r1} -> {r2:.2f}')"
  },
  {
   "lvl": 3,
   "q": "어떤 장비가 왕복 감쇠 60 dB까지의 에코를 쓸 만하게 받는다고 하자(예시 값). 연부조직(0.5 dB/cm/MHz)에서 2.5 MHz와 10 MHz의 최대 영상 깊이를 각각 구하고, 주파수 선택의 절충을 한 문장으로 말하라.",
   "steps": [
    "① 60 = 0.5 × f × 2d → d = 60/f (cm)",
    "② 2.5 MHz: d = 24 cm",
    "③ 10 MHz: d = 6.0 cm",
    "④ 주파수 4배 → 깊이 1/4",
    "⑤ 절충: 고주파는 분해능 ↑, 깊이 ↓"
   ],
   "ans": "2.5 MHz 약 24 cm, 10 MHz 약 6.0 cm; 고주파는 분해능은 좋지만 깊이가 얕다",
   "py": "def max_depth(f, budget=60, alpha=0.5):\n    return budget / (2 * alpha * f)\nd1, d2 = max_depth(2.5), max_depth(10)\nassert d1 == 24 and d2 == 6\nprint(f'2.5 MHz: {d1:.0f} cm, 10 MHz: {d2:.1f} cm')"
  },
  {
   "lvl": 2,
   "q": "Determine the half-value layer (half-intensity depth) in soft tissue at 4.0 MHz, using 0.5 dB/cm/MHz. Express your answer in cm to two significant figures.",
   "steps": [
    "① 절반 = 10 log₁₀(0.5) = −3.01 dB",
    "② HVL = 3.01 / (0.5 × 4.0)",
    "③ HVL = 1.5 cm",
    "④ 검산: 주파수 ↑ → HVL ↓ ✓"
   ],
   "ans": "약 1.5 cm",
   "py": "import math\ndb_half = -10 * math.log10(0.5)\nhvl = db_half / (0.5 * 4.0)\nassert round(hvl, 1) == 1.5\nprint(f'HVL = {hvl:.2f} cm')"
  }
 ],
 "traps": [
  {
   "wrong": "5 MHz, 깊이 6 cm의 에코: 감쇠 = 0.5 × 5 × 6 = 15 dB.",
   "why": "에코는 반사체까지 갔다가 돌아온다. 경로는 깊이의 2배다.",
   "fix": "L = 12 cm → 30 dB (남는 세기 1/1000)",
   "py": "one_way = 0.5 * 5 * 6\nround_trip = 0.5 * 5 * 12\nprint(one_way, 'dB (wrong) vs', round_trip, 'dB')\nassert round_trip == 2 * one_way == 30"
  },
  {
   "wrong": "감쇠가 30 dB이므로 세기의 30 %를 잃고 70 %가 남는다.",
   "why": "dB는 비율의 로그다. 10 dB마다 1/10이 곱해진다.",
   "fix": "30 dB → 10^(−3) = 0.001 → 0.1 %만 남음",
   "py": "frac = 10 ** (-30 / 10)\nprint('remaining fraction =', frac)\nassert abs(frac - 0.001) < 1e-15"
  },
  {
   "wrong": "고주파는 에너지가 크고 파장이 짧아 조직을 더 잘 뚫으므로 깊은 장기에 쓴다.",
   "why": "연부조직 감쇠는 주파수에 거의 비례해 커진다. 고주파는 같은 깊이에서 더 많은 dB를 잃는다.",
   "fix": "깊은 장기는 낮은 주파수, 표재 구조는 높은 주파수. 고주파의 장점은 분해능이다."
  },
  {
   "wrong": "TGC를 올리면 깊은 곳의 감쇠가 줄어 더 깊이 볼 수 있다.",
   "why": "TGC는 수신된 신호를 증폭할 뿐 조직 속 감쇠를 바꾸지 않는다. 잡음도 같이 증폭되므로 신호가 잡음보다 약해지면 볼 수 없다.",
   "fix": "더 깊이 보려면 주파수를 낮추는 것이 근본 대책. TGC는 깊이별 밝기 균일화 도구."
  }
 ],
 "essay": {
  "q": "초음파 감쇠의 세 가지 원인과 dB/cm/MHz 근사식의 의미를 설명하고, 주파수 선택에서 투과 깊이와 분해능의 절충, 조직별 감쇠 차이가 영상에 나타나는 방식을 서술하라.",
  "intro": "감쇠는 빔이 조직을 지나며 흡수(열로 변환), 산란, 반사로 세기를 잃는 현상이며, 연부조직에서는 손실이 주파수와 경로 길이에 거의 비례한다.",
  "body": [
   "실용식은 감쇠(dB) ≈ α f L이고 연부조직 평균 α는 약 0.5 dB/cm/MHz의 근사값이다. 펄스-에코에서는 경로가 왕복이므로 L은 깊이의 2배이며, 남는 세기는 10^(−dB/10)이다.",
   "dB는 cm마다 같은 비율로 줄어드는 지수 감소를 로그로 바꾼 것이라 경로별 손실을 더하기만 하면 된다. 3 dB는 절반, 10 dB는 1/10이다.",
   "주파수가 2배면 dB 손실도 2배이고 반가층은 절반이 되어 투과 깊이가 줄지만, 파장이 짧아져 분해능은 좋아진다. 그래서 필요한 깊이까지 닿는 가장 높은 주파수를 고른다.",
   "조직별 α는 물·혈액은 매우 작고 근육·뼈·공기는 크다(Duck의 값 등). 감쇠가 작은 액체 뒤는 밝아지고(후방 증강), 큰 뼈·공기 뒤는 어두워진다(음영).",
   "TGC는 깊은 에코를 더 증폭해 밝기를 고르게 할 뿐 감쇠 자체를 줄이지 않는다."
  ],
  "concl": "감쇠는 주파수·조직·경로가 곱으로 결정하며, 이를 dB로 다루면 주파수 선택과 영상 밝기 해석을 한 틀로 설명할 수 있다.",
  "kw": [
   "attenuation",
   "absorption",
   "scattering",
   "dB/cm/MHz",
   "왕복",
   "half-value layer",
   "frequency",
   "TGC"
  ]
 },
 "rel": [
  "wv-decibels",
  "wv-intensity-power",
  "ea-signals-gain"
 ],
 "runs": [
  "2.5 MHz, 6 cm echo:   15 dB -> remaining 3.2e-02\n      HVL = 2.41 cm\n 5.0 MHz, 6 cm echo:   30 dB -> remaining 1.0e-03\n      HVL = 1.20 cm\n10.0 MHz, 6 cm echo:   60 dB -> remaining 1.0e-06\n      HVL = 0.60 cm",
  "after 4.0 cm: I/I0 = 0.1000, loss = 10.00 dB"
 ]
}
);
