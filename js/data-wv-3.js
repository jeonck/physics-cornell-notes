/* 일반물리 코넬 노트 데이터 (wv3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "wv-sound-speed-tissue",
 "s": "wv",
 "area": "파동·소리",
 "title": "매질별 음속과 1540 m/s 가정",
 "kw": [
  "speed of sound",
  "bulk modulus",
  "stiffness",
  "density",
  "temperature dependence",
  "soft tissue 1540 m/s",
  "range error",
  "propagation speed artifact"
 ],
 "cues": [
  [
   "음속을 결정하는 매질의 두 성질은 무엇이고, 각각 음속을 어느 방향으로 바꾸는가?",
   "강성(stiffness, 유체는 부피탄성률 bulk modulus B)과 밀도(density ρ)다. 유체에서 v = √(B/ρ)이므로 강성이 클수록 빨라지고, 같은 강성이라면 밀도가 클수록 느려진다. 진동수나 진폭은 음속을 정하지 않는다."
  ],
  [
   "뼈는 연부조직보다 밀도가 큰데 왜 음속이 훨씬 빠른가?",
   "밀도는 분모에 있지만 뼈의 강성이 밀도보다 훨씬 큰 비율로 커서 √(강성/밀도)가 커지기 때문이다. OpenStax College Physics 2e 표 17.5에서 뼈는 약 4080 m/s, 연부조직 평균은 1540 m/s다. \"무거우면 느리다\"는 강성이 같을 때만 맞는 말이다."
  ],
  [
   "음속 문제를 받으면 공식을 고르기 전에 무엇부터 확인해야 하는가?",
   "① 매질이 무엇인지(공기·물·조직·고체) ② 공기라면 온도가 주어졌는지 ③ 펄스-에코처럼 왕복(round trip)인지 편도인지 ④ 단위(μs, cm, °F)다. 공기 온도식은 공기에만, v = √(B/ρ)는 유체에, d = ct/2는 왕복 반사 시간에만 쓴다."
  ],
  [
   "v = 331 m/s + (0.6 m/s/°C)·T 식은 어떤 조건에서 쓸 수 있고, 연부조직에 쓰면 왜 안 되는가?",
   "건조한 공기에서 섭씨온도 T에 대해 0~50 °C 근처에서 쓰는 근사식이다(Physics Classroom). 기체의 음속이 절대온도의 제곱근에 비례하는 성질을 직선으로 근사한 것이라, 액체에 가까운 연부조직에는 적용되지 않는다."
  ],
  [
   "\"연부조직에서 왕복 13 μs당 깊이 1 cm\"는 어디서 나오는가?",
   "1540 m/s = 1.54 mm/μs이므로 1 cm를 가는 데 약 6.5 μs, 돌아오는 데 6.5 μs가 걸려 합이 약 13 μs다. 장비는 d = c·t/2에 c = 1540 m/s를 넣어 깊이를 계산한다."
  ],
  [
   "실제 음속이 1540 m/s보다 느린 지방층(약 1450 m/s) 아래의 구조물은 화면에서 어떻게 표시되는가?",
   "실제로는 반사 시간이 더 길어지는데 장비는 1540 m/s로 환산하므로 구조물을 실제보다 깊게 표시한다(range error, propagation speed artifact). 표시 깊이/실제 깊이 = 1540/c_실제로, 지방 층에서는 약 6 % 깊게 나온다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 음속(speed of sound)은 **매질(medium)**이 정한다. 음원(변환자)이 정하는 것은 진동수 f이고, 파장 λ = v/f는 결과로 따라온다.\n- 매질 안에서는 **강성(stiffness)**과 **밀도(density)**의 줄다리기: 유체는 v = √(B/ρ), 고체 막대는 v = √(Y/ρ) (OpenStax University Physics Vol. 1, 17.2).\n- 일반적인 순서: 기체 < 액체·연부조직 < 고체. 강성이 밀도보다 훨씬 크게 늘어나기 때문이다.\n- 공기의 음속은 **온도**에 따라 변한다(0 °C 331 m/s, 20 °C 343 m/s).\n- 초음파 장비는 모든 조직을 **1540 m/s로 가정**해 시간을 깊이로 바꾼다. 실제 음속이 다르면 깊이가 틀리게 표시된다.\n\n## 2. 원리: 무엇이 무엇을 결정하나\n소리는 매질 입자가 이웃을 밀어 압축을 전달하는 과정이다. **복원력이 셀수록(강성 큼)** 다음 입자가 빨리 반응하고, **관성이 클수록(밀도 큼)** 반응이 굼뜨다. 그래서 속력은 \"복원력/관성\"의 제곱근 꼴이 된다.\n\n| 양 | 결정하는 것 | 바뀌지 않는 것 |\n|---|---|---|\n| 음속 v | 매질의 강성과 밀도(기체는 온도) | 진동수, 진폭, 출력 |\n| 진동수 f | 음원(변환자, 펄서) | 매질이 바뀌어도 유지 |\n| 파장 λ | v와 f 둘 다: λ = v/f | — |\n| 표시 깊이 | 왕복 시간 + 장비의 가정 1540 m/s | 실제 음속이 달라도 장비 가정은 그대로 |\n\n### 매질별 음속 (교과서 값)\n| 매질 | 음속 (m/s) | 출처 |\n|---|---|---|\n| 공기 0 °C | 331 | OpenStax College Physics 2e 표 17.1 |\n| 공기 20 °C | 343 | 같은 책 17.2 본문 |\n| 물(민물) 20 °C | 1480 | 표 17.1 |\n| 지방 (fat) | 1450 | 표 17.5 |\n| 연부조직 평균 (human tissue) | 1540 | 표 17.1 |\n| 혈액 (blood) | 1570 | 표 17.5 |\n| 근육 평균 (muscle) | 1590 | 표 17.5 |\n| 뼈 (bone, 변동 큼) | 4080 | 표 17.5 |\n| 강철 (steel) | 5960 | 표 17.1 |\n\n- 같은 책 안에서도 물은 표 17.1에서 1480, 표 17.5에서 1500으로 나온다. 온도·반올림 조건이 다른 표이므로 **문제에 주어진 값이나 같은 표의 값을 일관되게** 쓰는 것이 원칙이다.\n- 연부조직끼리는 지방 1450 ~ 근육 1590으로 차이가 ±몇 % 수준이다. 그래서 평균 1540 하나로 가정해도 영상이 크게 어긋나지 않는다. 뼈·공기는 차이가 커서 가정 자체가 무너진다(이때는 반사·감쇠가 더 큰 문제 — 상세는 \"반사·투과와 음향 임피던스\").\n\n~~~python\nimport math\n# 유체: v = sqrt(B/rho). 예시 값 B = 2.2e9 Pa, rho = 1000 kg/m^3 (물에 가까운 값)\nB_Pa, rho = 2.2e9, 1000.0\nv = math.sqrt(B_Pa / rho)\nprint(f'v = {v:.0f} m/s  (표 17.1의 물 1480 m/s와 비슷)')\n# 비례 관계: 강성 4배 -> 2배, 밀도 2배 -> 1/sqrt(2)배\nassert math.isclose(math.sqrt(4*B_Pa/rho) / v, 2.0)\nassert math.isclose(math.sqrt(B_Pa/(2*rho)) / v, 1/math.sqrt(2))\nprint('B x4 -> v x2,  rho x2 -> v x', round(1/math.sqrt(2), 3))\n~~~\n\n### 공기의 온도 의존\n- 정확한 꼴: v = 331 m/s × √(T/273 K) (T는 켈빈, OpenStax 식 17.2). 기체 분자의 평균 속력이 √T에 비례하는 것과 같은 뿌리다.\n- 강의·WebAssign에서 자주 쓰는 근사: v ≈ 331 m/s + (0.6 m/s/°C)·T(°C) (Physics Classroom, 50 °C 근처까지).\n- 미국 문제에서 온도가 °F로 나오면 먼저 T(°C) = (T(°F) − 32) × 5/9로 바꾼다.\n\n~~~python\nimport math\ndef v_exact(tc):\n    return 331 * math.sqrt((tc + 273.15) / 273.15)\ndef v_lin(tc):\n    return 331 + 0.6 * tc\nfor tc in (0, 20, 37):\n    print(f'{tc:>3} C: exact {v_exact(tc):.1f}  linear {v_lin(tc):.1f} m/s')\nassert abs(v_exact(20) - 343) < 1 and abs(v_lin(20) - 343) < 1\n~~~\n\n## 3. 1540 m/s 가정과 거리 오차\n- 장비의 깊이 계산: d = c·t/2, c = 1540 m/s로 고정 → 왕복 13 μs ≈ 1 cm.\n- 실제 음속 c_실제가 더 느리면 같은 깊이에서 시간이 더 걸리고, 장비는 그 시간을 1540으로 환산하니 **더 깊게** 표시한다. 빠르면 **더 얕게**.\n- 비율: 표시 깊이 / 실제 깊이 = 1540 / c_실제.\n- 이 현상을 영상 인공물로 부르면 range error, speed error, propagation speed artifact 등 여러 이름이 쓰인다(상세는 \"영상 인공물의 물리\").\n\n~~~python\ntrue_cm = 5.0\nfor name, c in (('fat', 1450), ('tissue', 1540), ('blood', 1570), ('muscle', 1590)):\n    t_us = 2 * (true_cm / 100) / c * 1e6\n    shown_cm = 1540 * (t_us * 1e-6) / 2 * 100\n    print(f'{name:<7} t = {t_us:5.1f} us  shown = {shown_cm:.2f} cm')\n    assert abs(shown_cm / true_cm - 1540 / c) < 1e-9\n~~~\n\n## 4. 문제 푸는 절차\n~~~text\n① 매질 확인: 공기(온도 필요?) / 유체(B, ρ) / 조직(1540 가정?) / 고체\n② 단위 정리: °F → °C, μs → s, cm → m, MPa → Pa\n③ 식 선택: v = √(B/ρ), v = 331 + 0.6T, d = c·t/2(왕복), λ = v/f\n④ 비례로 먼저 예측: 강성 ×4 → v ×2, 밀도 ×2 → v ×0.71\n⑤ 검산: 기체 수백 m/s, 액체·조직 1400~1600 m/s, 고체 수천 m/s 범위인가?\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"밀도가 크면 무조건 느리다\"**: 강성이 같을 때만 맞다. 뼈·금속은 밀도가 크지만 강성이 압도적으로 커서 빠르다.\n- **\"고주파일수록 빠르다\"**: 진단 범위에서 음속은 진동수와 무관하게 매질이 정한다. 주파수를 올리면 파장이 짧아질 뿐이다.\n- **왕복 누락**: 깊이 = c·t로 계산하면 2배 깊게 나온다. 펄스-에코는 항상 d = ct/2.\n- **\"장비가 1540을 쓰니 깊이는 항상 정확하다\"**: 가정이 맞을 때만 정확하다. 지방층 아래 구조는 깊게, 빠른 매질 아래는 얕게 표시된다.\n- **물 값 섞어 쓰기**: 한 문제에서 1480과 1500을 섞으면 유효숫자 셋째 자리가 흔들린다. 주어진 값 하나로 일관되게.\n- **온도 단위**: 95 °F를 그대로 넣으면 v = 388 m/s 같은 터무니없는 값이 나온다. 크기 검산으로 잡을 수 있다.\n\n## 6. 초음파로 가는 다리\n- 변환자 진동수는 그대로인데 조직마다 음속이 다르니 파장도 조직마다 다르다. 축 분해능(axial resolution)이 파장·펄스 길이에 묶여 있는 이유다.\n- 장비 화면의 깊이 눈금은 \"측정\"이 아니라 \"시간 × 가정 음속\"의 계산 결과다. 측정값을 해석할 때 이 가정을 의식하는 것이 SPI의 기본기다.\n- 음속이 다른 층의 경계에서 비스듬히 지나면 굴절이 생긴다(상세는 \"굴절과 스넬의 법칙\").\n\n> 메타인지 포인트: \"음속은 무엇이 정하나?\"에 매질·강성·밀도로 답하고, \"진동수가 바뀌면?\"에 \"음속 그대로, 파장만 바뀜\"이라고 즉답할 수 있는지 확인하세요. 또 표시 깊이 오차의 방향(느린 매질 → 깊게)을 공식 없이 시간 논리로 설명할 수 있어야 진짜로 아는 것입니다.",
 "sum": "음속은 매질의 강성과 밀도가 정하며 유체에서는 v = √(B/ρ)이고, 강성이 크게 늘어나는 고체·뼈가 가장 빠르다. 공기 음속은 온도에 따라 331 m/s(0 °C)에서 343 m/s(20 °C)로 바뀐다. 초음파 장비는 모든 조직을 1540 m/s로 가정해 d = ct/2로 깊이를 계산하므로, 실제 음속이 느린 지방층 아래는 깊게(range error) 표시된다.",
 "terms": [
  {
   "en": "speed of sound (propagation speed)",
   "ko": "음속(전파 속도)",
   "d": "파동이 매질을 지나가는 속력. 매질이 결정. SPI에서는 propagation speed라는 표현이 흔함"
  },
  {
   "en": "bulk modulus (B)",
   "ko": "부피탄성률",
   "d": "압축에 저항하는 정도(강성). 유체의 음속 v = √(B/ρ)의 분자"
  },
  {
   "en": "stiffness",
   "ko": "강성",
   "d": "변형에 대한 저항. 클수록 음속이 빠름. 초음파 교재에서 compressibility(압축률)의 반대 개념"
  },
  {
   "en": "Young's modulus (Y)",
   "ko": "영률",
   "d": "고체의 인장·압축 탄성률. 막대에서 v = √(Y/ρ)"
  },
  {
   "en": "density (ρ)",
   "ko": "밀도",
   "d": "단위 부피당 질량(kg/m³). 강성이 같다면 밀도가 클수록 음속이 느림"
  },
  {
   "en": "soft tissue average",
   "ko": "연부조직 평균 음속",
   "d": "1540 m/s = 1.54 mm/μs. 장비가 깊이 계산에 쓰는 가정값"
  },
  {
   "en": "13-microsecond rule",
   "ko": "13 μs 규칙",
   "d": "연부조직에서 왕복 13 μs마다 깊이 1 cm. 시험에서 \"13 μs/cm\"로 자주 나옴"
  },
  {
   "en": "range error / propagation speed artifact",
   "ko": "거리 오차 / 음속 인공물",
   "d": "실제 음속이 1540 m/s와 달라 반사체 깊이가 틀리게 표시되는 현상"
  },
  {
   "en": "round-trip time",
   "ko": "왕복 시간",
   "d": "펄스가 반사체까지 갔다 돌아오는 시간. 깊이 = c·t/2"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "On a hot Austin afternoon the air temperature is 95 °F. Using v = 331 m/s + (0.6 m/s/°C)T, determine the speed of sound in air. Express your answer in m/s to three significant figures.",
   "steps": [
    "① °F → °C: (95 − 32) × 5/9 = 35 °C",
    "② v = 331 + 0.6 × 35 = 331 + 21 = 352 m/s",
    "③ 검산: 20 °C의 343 m/s보다 조금 큼 ✓"
   ],
   "ans": "352 m/s",
   "py": "tc = (95 - 32) * 5 / 9\nv = 331 + 0.6 * tc\nassert abs(tc - 35) < 1e-9 and round(v) == 352\nprint(f'T = {tc:.0f} C, v = {v:.0f} m/s')"
  },
  {
   "lvl": 2,
   "q": "A liquid has a bulk modulus of 2.25 × 10⁹ Pa and a density of 1.00 × 10³ kg/m³ (example values). Calculate the speed of sound in the liquid. Round to three significant figures.",
   "steps": [
    "① 식: v = √(B/ρ)",
    "② B/ρ = 2.25×10⁹ / 1.00×10³ = 2.25×10⁶ m²/s²",
    "③ v = √(2.25×10⁶) = 1.50×10³ m/s",
    "④ 검산: 액체 범위 1400~1600 m/s ✓"
   ],
   "ans": "1.50 × 10³ m/s",
   "py": "import math\nv = math.sqrt(2.25e9 / 1.00e3)\nassert math.isclose(v, 1500.0)\nprint(f'v = {v:.3g} m/s')"
  },
  {
   "lvl": 2,
   "q": "Material A and material B have the same density, but A is four times stiffer (four times the bulk modulus). Material C has the same stiffness as B but twice the density. How do the sound speeds in A and C compare with the speed in B?",
   "steps": [
    "① v ∝ √(B/ρ)",
    "② A: √4 = 2 → v_A = 2 v_B",
    "③ C: √(1/2) = 0.707 → v_C ≈ 0.71 v_B",
    "④ 판단: 강성은 빠르게, 밀도는 느리게 하는 방향"
   ],
   "ans": "v_A = 2.0 v_B, v_C ≈ 0.71 v_B",
   "py": "import math\nvB = 1.0\nvA = vB * math.sqrt(4 / 1)\nvC = vB * math.sqrt(1 / 2)\nassert math.isclose(vA, 2.0) and abs(vC - 0.71) < 0.005\nprint(f'vA/vB = {vA:.1f}, vC/vB = {vC:.2f}')"
  },
  {
   "lvl": 3,
   "q": "지방층 두께가 실제로 3.0 cm이고 지방의 음속을 1450 m/s(OpenStax 표 17.5)로 본다. ① 펄스가 지방층을 왕복하는 시간(μs)과 ② 1540 m/s를 가정하는 장비가 표시하는 지방층 두께(cm)를 구하라.",
   "steps": [
    "① t = 2d/c = 2 × 0.030 m / 1450 m/s = 4.14×10⁻⁵ s ≈ 41 μs",
    "② 표시 두께 = 1540 × t / 2 = 1540 × 4.14×10⁻⁵ / 2 = 0.0319 m",
    "③ 또는 비율: 3.0 cm × 1540/1450 = 3.19 cm ≈ 3.2 cm",
    "④ 판단: 느린 매질 → 실제보다 두껍게(깊게) 표시 ✓"
   ],
   "ans": "① 약 41 μs ② 약 3.2 cm (실제보다 약 6 % 두껍게)",
   "py": "d_m, c = 0.030, 1450\nt_s = 2 * d_m / c\nshown_cm = 1540 * t_s / 2 * 100\nassert round(t_s * 1e6) == 41 and round(shown_cm, 1) == 3.2\nprint(f't = {t_s*1e6:.1f} us, shown = {shown_cm:.2f} cm, ratio = {shown_cm/3.0:.3f}')"
  },
  {
   "lvl": 3,
   "q": "An echo returns 65 μs after the pulse is transmitted. (a) What depth does a scanner that assumes 1540 m/s display? (b) If the sound actually traveled at 1450 m/s the whole way, what is the true depth? Give both in cm to two significant figures.",
   "steps": [
    "① (a) d = c·t/2 = 1540 × 65×10⁻⁶ / 2 = 0.050 m = 5.0 cm",
    "② 13 μs/cm 규칙 검산: 65/13 = 5.0 cm ✓",
    "③ (b) d = 1450 × 65×10⁻⁶ / 2 = 0.0471 m ≈ 4.7 cm",
    "④ 판단: 실제가 더 얕은데 화면은 깊게 표시"
   ],
   "ans": "(a) 5.0 cm (b) 4.7 cm",
   "py": "t = 65e-6\nshown_cm = 1540 * t / 2 * 100\ntrue_cm = 1450 * t / 2 * 100\nassert round(shown_cm, 1) == 5.0 and round(true_cm, 1) == 4.7\nassert abs(65 / 13 - 5.0) < 1e-9\nprint(f'shown {shown_cm:.2f} cm, true {true_cm:.2f} cm')"
  }
 ],
 "traps": [
  {
   "wrong": "뼈는 연부조직보다 밀도가 크다. v = √(B/ρ)에서 ρ가 분모이므로 뼈의 음속은 연부조직보다 느리다.",
   "why": "밀도만 보고 강성 B의 변화를 무시했다. 뼈는 강성이 밀도보다 훨씬 큰 비율로 커서 √(B/ρ)가 커진다.",
   "fix": "두 성질을 함께 본다. 교과서 값으로 뼈 약 4080 m/s, 연부조직 1540 m/s(OpenStax 표 17.5·17.1)로 뼈가 약 2.6배 빠르다.",
   "py": "print(round(4080 / 1540, 2), 'x faster')\nassert 4080 > 1540"
  },
  {
   "wrong": "반사파가 13 μs 뒤에 돌아왔다. d = c·t = 1540 m/s × 13 μs = 2.0 cm.",
   "why": "펄스-에코는 왕복 시간이다. 편도 거리로 바꾸려면 2로 나눠야 한다.",
   "fix": "d = c·t/2 = 1540 × 13×10⁻⁶ / 2 = 0.010 m = 1.0 cm",
   "py": "d_cm = 1540 * 13e-6 / 2 * 100\nassert round(d_cm, 1) == 1.0\nprint(d_cm, 'cm')"
  },
  {
   "wrong": "7.5 MHz 변환자는 3.5 MHz 변환자보다 진동수가 높으니 조직 안에서 소리가 더 빨리 간다.",
   "why": "음속은 매질이 정하며 진단 범위에서 진동수와 무관하다. 진동수가 바뀌면 바뀌는 것은 파장이다.",
   "fix": "두 경우 모두 약 1540 m/s. 파장만 λ = 1540/f로 0.44 mm → 0.21 mm처럼 짧아진다.",
   "py": "for f in (3.5e6, 7.5e6):\n    print(f/1e6, 'MHz ->', round(1540 / f * 1e3, 2), 'mm')\nassert 1540 / 7.5e6 < 1540 / 3.5e6"
  },
  {
   "wrong": "장비가 연부조직 평균 1540 m/s를 쓰므로 지방이 두꺼운 환자에서도 깊이 측정은 정확하다.",
   "why": "1540은 가정값일 뿐이다. 실제 음속이 느리면 반사 시간이 길어지고 장비는 그 시간을 1540으로 환산해 더 깊게 표시한다.",
   "fix": "표시 깊이/실제 깊이 = 1540/c_실제. 지방(1450 m/s) 경로라면 약 1.06배 깊게 표시된다(range error)."
  }
 ],
 "essay": {
  "q": "음속을 결정하는 물리적 요인을 강성과 밀도로 설명하고, 초음파 장비가 1540 m/s를 가정할 때 생기는 깊이 오차의 원리와 방향을 서술하라.",
  "intro": "음속은 음원이 아니라 매질이 정하며, 매질의 강성(복원력)과 밀도(관성)의 비율의 제곱근으로 결정된다.",
  "body": [
   "유체에서 v = √(B/ρ)이다. 강성이 클수록 압축이 빨리 전달되고, 밀도가 클수록 입자의 관성 때문에 느려진다. 고체·뼈는 밀도도 크지만 강성이 훨씬 크게 늘어나 가장 빠르다(뼈 약 4080 m/s, 연부조직 1540 m/s).",
   "기체의 음속은 온도에 의존해 공기에서 0 °C 331 m/s, 20 °C 343 m/s이며, 근사식 v ≈ 331 + 0.6T를 쓴다. 진동수는 음원이 정하므로 매질이 바뀌어도 유지되고 파장이 λ = v/f로 바뀐다.",
   "장비는 깊이를 d = c·t/2, c = 1540 m/s로 계산한다(왕복 13 μs당 1 cm). 실제 음속이 느린 지방층을 지나면 반사 시간이 길어져 구조물이 실제보다 깊게, 빠른 매질에서는 얕게 표시된다.",
   "표시 깊이/실제 깊이 = 1540/c_실제이므로 지방에서는 약 6 % 오차가 난다. 연부조직 간 음속 차이가 수 % 수준이라 평균 가정이 대체로 통하지만, 측정값 해석 시 가정을 의식해야 한다."
  ],
  "concl": "따라서 음속은 강성과 밀도의 균형이며, 장비 깊이는 측정이 아니라 가정 음속에 의한 계산이라는 점을 이해해야 거리 오차를 예측할 수 있다.",
  "kw": [
   "bulk modulus",
   "density",
   "stiffness",
   "1540",
   "d = ct/2",
   "13 μs",
   "range error",
   "온도"
  ]
 },
 "rel": [
  "wv-wave-speed-medium",
  "ea-pulse-echo-timing",
  "ea-artifacts"
 ],
 "runs": [
  "v = 1483 m/s  (표 17.1의 물 1480 m/s와 비슷)\nB x4 -> v x2,  rho x2 -> v x 0.707",
  "0 C: exact 331.0  linear 331.0 m/s\n 20 C: exact 342.9  linear 343.0 m/s\n 37 C: exact 352.7  linear 353.2 m/s",
  "fat     t =  69.0 us  shown = 5.31 cm\ntissue  t =  64.9 us  shown = 5.00 cm\nblood   t =  63.7 us  shown = 4.90 cm\nmuscle  t =  62.9 us  shown = 4.84 cm"
 ]
},
{
 "id": "wv-intensity-power",
 "s": "wv",
 "area": "파동·소리",
 "title": "소리의 세기·출력·진폭",
 "kw": [
  "intensity",
  "power",
  "amplitude",
  "inverse-square law",
  "beam area",
  "W/cm²",
  "spatial peak / spatial average",
  "temporal average / duty factor"
 ],
 "cues": [
  [
   "출력(power)과 세기(intensity)의 차이는 무엇이고, 같은 출력에서 세기를 바꾸는 요인은 무엇인가?",
   "출력은 단위 시간당 에너지(W)이고 세기는 그 출력이 퍼진 면적당 값(I = P/A, W/m² 또는 W/cm²)이다. 출력이 같아도 빔 면적이 작아지면(초점) 세기가 커진다."
  ],
  [
   "세기는 진폭과 어떤 관계이고, 그 이유는 무엇인가?",
   "세기는 진폭의 제곱에 비례한다(I ∝ A², 소리에서는 I = (Δp)²/(2ρv)). 진동 에너지가 변위·압력 진폭의 제곱에 비례하기 때문이며, 진폭 2배는 세기 4배다."
  ],
  [
   "역제곱 법칙 I = P/(4πr²)은 어떤 조건에서 성립하고, 초음파 빔에 그대로 쓰면 왜 틀리는가?",
   "모든 방향으로 고르게 퍼지는 점음원(point source)에서 흡수 없이 에너지가 보존될 때 성립한다. 초음파 빔은 한 방향으로 모여 진행하고 초점에서 좁아지며 조직 감쇠도 있어 단순 역제곱으로 예측할 수 없다."
  ],
  [
   "세기 문제를 보면 먼저 무엇을 판단해야 하는가?",
   "① 출력·면적이 주어졌는지(I = P/A) ② 진폭 변화 문제인지(제곱 비례) ③ 점음원 거리 문제인지(역제곱) ④ 펄스 문제라 시간 평균이 필요한지(duty factor)를 고른다. 그다음 단위(cm² ↔ m², mW ↔ W)를 맞춘다."
  ],
  [
   "1 W/cm²은 몇 W/m²인가? 단위 환산에서 흔히 틀리는 이유는?",
   "1 m² = 10⁴ cm²이므로 1 W/cm² = 10⁴ W/m²이다. 길이 환산 100을 면적에도 그대로 써서 100배로 착각하기 쉽다."
  ],
  [
   "펄스 초음파에서 시간 평균 세기(temporal average)가 펄스 평균 세기보다 훨씬 작은 이유는?",
   "송신이 켜져 있는 시간 비율(duty factor)이 매우 작아서 쉬는 시간까지 평균하면 값이 줄기 때문이다. I_TA = I_PA × duty factor이며, 영상 모드의 duty factor는 보통 1보다 훨씬 작다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **출력(power, P)**: 음원이 1초에 내보내는 에너지. 단위 W(와트). 초음파 장비에서는 mW 수준으로 말한다.\n- **세기(intensity, I)**: 출력이 통과하는 면적당 값. I = P/A, 단위 W/m²(SI) 또는 W/cm²·mW/cm²(의료 초음파 관행).\n- **진폭(amplitude)**: 압력·변위·밀도 변화의 최댓값. **I ∝ A²**.\n- 세 양의 관계: 진폭 → 에너지 → 출력 → 면적으로 나누면 세기.\n- 같은 출력이라도 **빔을 좁히면 세기가 커지고**, 퍼지면 작아진다.\n\n## 2. 원리: 무엇이 무엇을 결정하나\n| 바꾸는 것 | 출력 P | 세기 I | 비고 |\n|---|---|---|---|\n| 진폭 ×2 | ×4 | ×4 | 에너지가 진폭 제곱에 비례 |\n| 빔 면적 ×1/4 (지름 ×1/2) | 그대로 | ×4 | 초점(focusing) |\n| 점음원에서 거리 ×2 | 그대로 | ×1/4 | 역제곱 법칙 |\n| 송신 출력(output power) 노브 ↑ | ↑ | ↑ | 환자에게 가는 에너지 증가 |\n| 수신 이득(gain) 노브 ↑ | 그대로 | 그대로 | 받은 신호만 증폭(상세는 \"신호·증폭·이득(dB)과 동적 범위\") |\n\n### 진폭과 세기\n- 소리에서 OpenStax College Physics 2e 17.3: I = (Δp)²/(2ρv). Δp는 압력 진폭, ρv는 매질의 성질(음향 임피던스와 같은 꼴).\n- 같은 매질이면 I ∝ (Δp)². 진폭을 2배로 하면 세기는 4배, 진폭을 반으로 하면 1/4.\n- 왜 제곱인가: 용수철 에너지 ½kx²처럼 진동 에너지는 변위의 제곱에 비례한다. 단순조화운동과 같은 뿌리다.\n\n### 역제곱 법칙(inverse-square law)\n- 점음원이 모든 방향으로 고르게, 흡수 없이 퍼지면 반지름 r인 구 면적 4πr²을 통과하는 출력이 항상 P이므로 I = P/(4πr²).\n- 거리 2배 → 1/4, 3배 → 1/9. 출력 자체는 줄지 않고 **퍼질 뿐**이다.\n- 실제 매질에서는 흡수(감쇠)가 더해져 더 빨리 줄어든다(상세는 \"감쇠: 흡수·산란·반사\").\n\n~~~python\nimport math\nP_W = 0.40                      # 예시 점음원 출력\nfor r_m in (1.0, 2.0, 3.0):\n    I = P_W / (4 * math.pi * r_m**2)\n    print(f'r = {r_m:.0f} m  I = {I:.2e} W/m^2')\nI1 = P_W / (4 * math.pi * 1.0**2)\nI3 = P_W / (4 * math.pi * 3.0**2)\nassert math.isclose(I1 / I3, 9.0)          # 거리 3배 -> 1/9\nfor amp in (1, 2, 0.5):\n    print(f'amplitude x{amp} -> intensity x{amp**2}')\n~~~\n\n## 3. 초음파 빔의 세기: 공간·시간 평균 맛보기\n빔 단면에서 세기는 고르지 않고(중심이 강함), 펄스 송신이라 시간적으로도 켜졌다 꺼졌다 한다. 그래서 세기를 말할 때 **어디서(공간)**와 **언제(시간)**를 함께 밝힌다.\n\n| 기호 | 뜻 | 직관 |\n|---|---|---|\n| SP (spatial peak) | 빔 단면에서 가장 센 곳 | 빔 중심, 초점 |\n| SA (spatial average) | 빔 단면 전체 평균 | 출력/빔 면적 |\n| TP (temporal peak) | 펄스 중 가장 센 순간 | 최대 순간값 |\n| PA (pulse average) | 펄스가 켜진 동안의 평균 | 송신 중 평균 |\n| TA (temporal average) | 쉬는 시간까지 포함한 평균 | PA × duty factor |\n\n- **duty factor** = 펄스 지속시간(pulse duration) / 펄스 반복 주기(PRP). 송신이 \"켜진\" 시간 비율이다.\n- 크기 순서(같은 공간 기준): TP ≥ PA ≥ TA. SP ≥ SA.\n- 빔 균일도 비(beam uniformity ratio) = SP/SA ≥ 1.\n- SPTA(spatial peak, temporal average)는 열 효과와 연결해 자주 말하는 값이다. 구체적 규제 한계값은 이 사이트에서 다루지 않는다 — 장비 매뉴얼·기관 지침 확인(원리는 \"생물학적 효과와 ALARA\").\n\n~~~python\npulse_us, prp_us = 1.0, 500.0           # 예시 값\ndf = pulse_us / prp_us\nI_pa = 50.0                             # W/cm^2, 예시 펄스 평균 세기\nI_ta = I_pa * df\nprint(f'duty factor = {df}')\nprint(f'I_TA = {I_ta:.2f} W/cm^2 = {I_ta*1e3:.0f} mW/cm^2 = {I_ta*1e4:.0f} W/m^2')\nassert abs(I_ta - 0.1) < 1e-12 and I_ta <= I_pa\n~~~\n\n## 4. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: 출력(W)? 세기(W/m²·W/cm²)? 비율?\n② 유형 판단: I = P/A / 진폭 제곱 / 역제곱 / 시간 평균(duty factor)\n③ 단위: 1 W/cm² = 10⁴ W/m², 1 mW = 10⁻³ W, 지름 d → 면적 πd²/4\n④ 비율 문제는 숫자 없이 먼저: 진폭 ×k → ×k², 면적 ×k → ×1/k\n⑤ 검산: 평균 ≤ 피크, 거리가 늘면 세기 감소, 출력은 퍼져도 그대로\n~~~\n\n## 5. 흔한 오개념과 함정\n- **출력과 세기 혼동**: \"출력을 그대로 두었으니 초점에서도 세기 그대로\"는 틀렸다. 같은 출력이 좁은 면적에 모이면 세기가 커진다.\n- **진폭과 세기를 1:1로**: 진폭 2배 → 세기 2배가 아니라 4배.\n- **역제곱을 역비례로**: 거리 2배 → 1/2가 아니라 1/4. 또 빔에는 역제곱을 그대로 쓰지 않는다.\n- **면적 단위 환산**: 1 W/cm² = 100 W/m²라고 쓰는 실수. 길이 100배 → 면적 10⁴배.\n- **지름과 면적**: 빔 지름을 반으로 줄이면 면적은 1/4, 세기는 4배. 지름 비율을 그대로 쓰면 틀린다.\n- **gain과 출력 혼동**: 수신 gain을 올리면 화면은 밝아지지만 환자에게 가는 세기는 변하지 않는다. 출력(output power)을 올려야 세기가 커진다.\n\n## 6. 초음파로 가는 다리\n- 영상이 어두울 때 먼저 수신 gain을 조정하고 출력은 필요한 만큼만 — ALARA(As Low As Reasonably Achievable) 사고방식의 물리적 근거가 \"출력·세기는 환자에게, gain은 신호에만\"이다.\n- 초점 영역에서 세기가 가장 크다는 직관은 측 분해능·안전 둘 다와 연결된다(상세는 \"회절과 빔: 근거리장·원거리장\").\n- 데시벨로 세기 비를 말하는 법은 \"데시벨과 소리 수준\"에서.\n\n> 메타인지 포인트: 문제를 보자마자 \"이건 면적 문제인가, 진폭 문제인가, 거리 문제인가, 시간 평균 문제인가\"를 한 단어로 분류할 수 있는지 점검하세요. 분류를 못 하면 공식을 외워도 비율이 엉뚱하게 나옵니다.",
 "sum": "세기는 출력을 면적으로 나눈 값(I = P/A)으로, 같은 출력도 빔을 좁히면 세기가 커진다. 세기는 진폭의 제곱에 비례(I ∝ A², I = (Δp)²/(2ρv))하고, 점음원에서는 역제곱 법칙 I = P/(4πr²)로 줄어든다. 펄스 초음파는 공간(SP·SA)과 시간(TP·PA·TA) 기준을 밝혀야 하며 I_TA = I_PA × duty factor다.",
 "terms": [
  {
   "en": "intensity",
   "ko": "세기",
   "d": "면적당 출력. I = P/A. 단위 W/m², 의료 초음파는 W/cm²·mW/cm²"
  },
  {
   "en": "power",
   "ko": "출력, 일률",
   "d": "단위 시간당 에너지(W). 장비의 output power 조절이 이것"
  },
  {
   "en": "amplitude",
   "ko": "진폭",
   "d": "압력·변위 변화의 최댓값. 세기는 진폭 제곱에 비례"
  },
  {
   "en": "pressure amplitude (Δp)",
   "ko": "압력 진폭",
   "d": "소리의 압력이 평형값에서 벗어나는 최대 크기. I = (Δp)²/(2ρv)"
  },
  {
   "en": "inverse-square law",
   "ko": "역제곱 법칙",
   "d": "점음원에서 I ∝ 1/r². 빔에는 그대로 적용하지 않음"
  },
  {
   "en": "beam area",
   "ko": "빔 면적",
   "d": "빔 단면 넓이. 지름이 반이면 면적 1/4"
  },
  {
   "en": "spatial peak / spatial average (SP/SA)",
   "ko": "공간 최댓값 / 공간 평균",
   "d": "빔 단면에서 최대값과 평균값. SP/SA = beam uniformity ratio"
  },
  {
   "en": "temporal average (TA)",
   "ko": "시간 평균",
   "d": "쉬는 시간까지 포함한 평균 세기. TA = PA × duty factor"
  },
  {
   "en": "duty factor",
   "ko": "듀티 팩터",
   "d": "송신이 켜진 시간 비율 = pulse duration / PRP"
  },
  {
   "en": "SPTA",
   "ko": "공간 최대·시간 평균 세기",
   "d": "spatial peak, temporal average. 열 효과 논의에 자주 쓰임"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A transducer delivers 20 mW of acoustic power through a beam area of 0.50 cm². Calculate the intensity in mW/cm² and in W/m².",
   "steps": [
    "① I = P/A = 20 mW / 0.50 cm² = 40 mW/cm²",
    "② 40 mW/cm² = 0.040 W/cm²",
    "③ × 10⁴ cm²/m² → 4.0×10² W/m²"
   ],
   "ans": "40 mW/cm² = 4.0 × 10² W/m²",
   "py": "I_mWcm2 = 20 / 0.50\nI_Wm2 = I_mWcm2 * 1e-3 * 1e4\nassert abs(I_mWcm2 - 40) < 1e-9 and abs(I_Wm2 - 400) < 1e-9\nprint(I_mWcm2, 'mW/cm^2 =', I_Wm2, 'W/m^2')"
  },
  {
   "lvl": 2,
   "q": "Answer qualitatively, then check with ratios: (a) If the pressure amplitude of a sound wave is doubled, by what factor does the intensity change? (b) If you move three times farther from a small source radiating uniformly in all directions, by what factor does the intensity change?",
   "steps": [
    "① (a) I ∝ (Δp)² → 2² = 4",
    "② (b) I ∝ 1/r² → 1/3² = 1/9",
    "③ 판단: 출력은 그대로, 세기만 변함"
   ],
   "ans": "(a) ×4 (b) ×1/9",
   "py": "a = 2**2\nb = 1 / 3**2\nassert a == 4 and abs(b - 1/9) < 1e-12\nprint('(a) x', a, ' (b) x', round(b, 4))"
  },
  {
   "lvl": 2,
   "q": "A small speaker radiates 0.40 W of sound power uniformly in all directions. Neglecting absorption, determine the intensity 2.0 m from the speaker. Express your answer in W/m² to two significant figures.",
   "steps": [
    "① 구 면적 A = 4πr² = 4π(2.0)² = 50.3 m²",
    "② I = P/A = 0.40 / 50.3 = 7.96×10⁻³ W/m²",
    "③ 유효숫자 2개 → 8.0×10⁻³ W/m²"
   ],
   "ans": "8.0 × 10⁻³ W/m²",
   "py": "import math\nI = 0.40 / (4 * math.pi * 2.0**2)\nassert abs(I - 8.0e-3) < 0.05e-3\nprint(f'I = {I:.2e} W/m^2')"
  },
  {
   "lvl": 3,
   "q": "같은 출력 10 mW로 송신하면서 초점을 맞춰 빔 지름이 0.71 cm에서 0.36 cm로 줄었다(예시 값, 원형 단면 가정). 초점 전후의 공간 평균 세기(mW/cm²)를 구하고, 세기가 약 몇 배가 되었는지 판단하라.",
   "steps": [
    "① A = πd²/4 → A₁ = π(0.71)²/4 = 0.396 cm², A₂ = π(0.36)²/4 = 0.102 cm²",
    "② I₁ = 10/0.396 = 25 mW/cm²",
    "③ I₂ = 10/0.102 = 98 mW/cm²",
    "④ 비율 = (0.71/0.36)² ≈ 3.9 → 지름 약 1/2 → 세기 약 4배"
   ],
   "ans": "약 25 mW/cm² → 약 98 mW/cm² (약 3.9배)",
   "py": "import math\nA1 = math.pi * 0.71**2 / 4\nA2 = math.pi * 0.36**2 / 4\nI1, I2 = 10 / A1, 10 / A2\nassert round(I1) == 25 and round(I2) == 98\nassert abs(I2 / I1 - (0.71 / 0.36)**2) < 1e-9\nprint(f'I1 = {I1:.0f}, I2 = {I2:.0f} mW/cm^2, ratio = {I2/I1:.1f}')"
  },
  {
   "lvl": 3,
   "q": "A pulsed transducer has a pulse duration of 1.0 μs and a pulse repetition period of 0.50 ms. The pulse-average intensity at the focus is 50 W/cm² (example value). Determine the duty factor and the temporal-average intensity in mW/cm².",
   "steps": [
    "① 단위 맞춤: PRP = 0.50 ms = 500 μs",
    "② duty factor = 1.0/500 = 0.0020",
    "③ I_TA = I_PA × DF = 50 × 0.0020 = 0.10 W/cm²",
    "④ = 1.0×10² mW/cm², 검산: TA < PA ✓"
   ],
   "ans": "duty factor 0.0020, I_TA = 1.0 × 10² mW/cm²",
   "py": "df = 1.0 / (0.50 * 1000)\nI_ta_mW = 50 * df * 1000\nassert abs(df - 0.002) < 1e-12 and abs(I_ta_mW - 100) < 1e-9\nprint(f'DF = {df}, I_TA = {I_ta_mW:.0f} mW/cm^2')"
  }
 ],
 "traps": [
  {
   "wrong": "송신 출력을 바꾸지 않았으니 초점을 깊게 하든 좁게 하든 초점에서의 세기는 같다.",
   "why": "출력(W)과 세기(W/cm²)를 혼동했다. 세기는 출력을 면적으로 나눈 값이라 빔이 좁아지면 커진다.",
   "fix": "I = P/A. 같은 출력에서 빔 지름이 반이 되면 면적 1/4, 세기 4배."
  },
  {
   "wrong": "소리의 진폭을 2배로 키웠으니 세기도 2배가 된다.",
   "why": "세기는 진폭의 제곱에 비례한다(I = (Δp)²/(2ρv)). 선형으로 계산했다.",
   "fix": "진폭 ×2 → 세기 ×4, 진폭 ×1/2 → 세기 ×1/4.",
   "py": "for k in (2, 0.5):\n    print('amplitude x', k, '-> intensity x', k**2)\nassert 2**2 == 4"
  },
  {
   "wrong": "점음원에서 거리가 2배가 되면 세기는 1/2이 된다.",
   "why": "출력이 구 표면 4πr²에 퍼지므로 면적이 r²에 비례한다. 역비례가 아니라 역제곱이다.",
   "fix": "거리 ×2 → 세기 ×1/4. 단, 한 방향으로 모이는 초음파 빔에는 역제곱을 그대로 쓰지 않는다."
  },
  {
   "wrong": "0.3 W/cm²을 SI로 바꾸면 0.3 × 100 = 30 W/m²이다.",
   "why": "길이 환산(1 m = 100 cm)을 면적에 그대로 썼다. 1 m² = (100 cm)² = 10⁴ cm².",
   "fix": "0.3 W/cm² × 10⁴ cm²/m² = 3.0×10³ W/m²",
   "py": "I = 0.3 * 100**2\nassert abs(I - 3000) < 1e-9\nprint(I, 'W/m^2')"
  },
  {
   "wrong": "영상이 어두워서 수신 gain을 크게 올렸다. 그만큼 환자 조직에 전달되는 세기도 커졌다.",
   "why": "gain은 돌아온 신호를 장비 안에서 증폭할 뿐 송신 에너지와 무관하다.",
   "fix": "환자에게 가는 세기를 바꾸는 것은 송신 출력(output power)이다. gain을 먼저 쓰는 것이 ALARA에 맞는 순서다."
  }
 ],
 "essay": {
  "q": "출력, 세기, 진폭의 관계를 설명하고, 초음파 빔에서 초점과 펄스 송신이 세기 값(공간·시간 기준)에 어떤 영향을 주는지 서술하라.",
  "intro": "세기는 출력이 통과하는 면적당 값이며, 진동 에너지가 진폭 제곱에 비례하므로 세기도 진폭 제곱에 비례한다.",
  "body": [
   "I = P/A로, 출력이 같아도 면적이 작으면 세기가 크다. 소리에서는 I = (Δp)²/(2ρv)이므로 압력 진폭이 2배면 세기는 4배다.",
   "점음원에서는 출력이 4πr²에 퍼져 역제곱 법칙 I = P/(4πr²)을 따른다. 초음파 빔은 한 방향으로 모이고 감쇠가 있어 이를 그대로 적용하지 않는다.",
   "초점은 빔 면적을 줄여 공간 최댓값(SP)을 키운다. 빔 단면의 불균일성은 SP/SA(beam uniformity ratio)로 표현한다.",
   "펄스 송신은 켜진 시간 비율인 duty factor가 작아 시간 평균 세기가 펄스 평균보다 훨씬 작다(I_TA = I_PA × DF). 그래서 세기를 말할 때 SPTA처럼 공간·시간 기준을 함께 밝힌다.",
   "수신 gain은 세기를 바꾸지 않고 출력이 바꾼다는 구분이 ALARA 실천의 출발점이다."
  ],
  "concl": "결국 세기는 출력·면적·진폭·시간 비율의 함수이며, 무엇을 바꾸면 어느 세기가 변하는지 구분하는 것이 계산과 안전 판단의 핵심이다.",
  "kw": [
   "I = P/A",
   "amplitude",
   "inverse-square",
   "beam area",
   "duty factor",
   "SPTA",
   "gain",
   "output power"
  ]
 },
 "rel": [
  "wv-decibels",
  "wv-diffraction-beams",
  "ea-bioeffects-safety"
 ],
 "runs": [
  "r = 1 m  I = 3.18e-02 W/m^2\nr = 2 m  I = 7.96e-03 W/m^2\nr = 3 m  I = 3.54e-03 W/m^2\namplitude x1 -> intensity x1\namplitude x2 -> intensity x4\namplitude x0.5 -> intensity x0.25",
  "duty factor = 0.002\nI_TA = 0.10 W/cm^2 = 100 mW/cm^2 = 1000 W/m^2"
 ]
},
{
 "id": "wv-decibels",
 "s": "wv",
 "area": "파동·소리",
 "title": "데시벨과 소리 수준",
 "kw": [
  "decibel (dB)",
  "sound intensity level",
  "threshold of hearing I₀",
  "logarithmic scale",
  "3 dB rule",
  "20 log for amplitude",
  "negative dB",
  "attenuation in dB"
 ],
 "cues": [
  [
   "데시벨이 \"절대량\"이 아니라 \"비율\"의 단위라는 말은 무슨 뜻인가?",
   "dB는 두 세기의 비를 로그로 나타낸 값이다. 소리 수준 β = 10 log₁₀(I/I₀)는 기준 I₀ = 10⁻¹² W/m²에 대한 비이고, 초음파의 gain·감쇠 dB는 출력 대 입력의 비다. 그래서 기준을 모르면 dB 값만으로 세기를 알 수 없다."
  ],
  [
   "왜 소리의 크기를 로그 척도로 나타내는가?",
   "귀가 반응하는 세기 범위가 10⁻¹² W/m²에서 1 W/m² 이상까지 수십 자릿수에 걸치고, 귀의 감각이 대략 세기의 로그에 따라 반응하기 때문이다(OpenStax College Physics 2e 17.3). 곱셈 관계가 덧셈으로 바뀌어 다루기도 쉽다."
  ],
  [
   "세기 비와 진폭(압력·전압) 비를 dB로 바꿀 때 10 log와 20 log 중 무엇을 쓰는지 어떻게 판단하는가?",
   "세기·출력처럼 에너지 성격의 양이면 10 log, 진폭처럼 그 제곱근인 양이면 20 log를 쓴다. 세기가 진폭 제곱에 비례하므로 10 log(A²) = 20 log A가 되기 때문이다."
  ],
  [
   "80 dB 소음원 두 대를 함께 켜면 몇 dB인가? 이때 먼저 떠올려야 할 원리는?",
   "dB를 더하지 말고 세기를 더한 뒤 다시 dB로 바꾼다. 세기가 2배이므로 +3 dB, 약 83 dB가 된다."
  ],
  [
   "−3 dB, −10 dB, −20 dB는 각각 세기가 원래의 몇 배로 줄었다는 뜻인가?",
   "−3 dB는 약 1/2, −10 dB는 1/10, −20 dB는 1/100이다. 음수 dB는 \"세기가 음수\"가 아니라 \"기준보다 작다\"는 뜻이다."
  ],
  [
   "초음파에서 감쇠를 dB로 나타내면 어떤 점이 편리한가?",
   "여러 층·거리의 감쇠가 곱이 아니라 덧셈이 된다. 연부조직 감쇠를 대략 0.5 dB/cm/MHz로 보면 감쇠(dB) ≈ 0.5 × f(MHz) × 왕복 거리(cm)로 바로 계산되고, TGC가 깊이에 따라 보상할 양도 dB로 바로 읽힌다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 데시벨(decibel, dB)은 **두 세기의 비**를 로그로 나타낸 값이다. dB = 10 log₁₀(I₂/I₁).\n- 소리 세기 수준(sound intensity level): β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m²(1000 Hz 가청 문턱, OpenStax College Physics 2e 17.3).\n- 기억할 비율: **+3 dB ≈ ×2, +10 dB = ×10, +20 dB = ×100, −3 dB ≈ ×1/2**.\n- 진폭(압력·전압) 비는 **20 log₁₀**. 진폭 2배 = 세기 4배 = +6 dB.\n- 음수 dB = 기준보다 작다는 뜻. 감쇠·손실은 음수(또는 \"몇 dB 감쇠\")로 말한다.\n\n## 2. 원리: 로그가 하는 일\n- 곱셈 → 덧셈: 세기가 10배씩 커질 때마다 β는 10 dB씩 더해진다. 넓은 범위를 작은 숫자로 압축한다.\n- 귀는 대략 세기의 로그에 반응하므로 dB가 감각에 가깝다(같은 dB 차이 ≈ 비슷한 크기 차이로 느낌).\n- dB는 \"기준 대비\"이므로 **기준이 무엇인지**가 의미를 정한다: 소리 수준은 I₀ 기준, 장비 gain은 입력 대비 출력, 감쇠는 처음 세기 대비 나중 세기.\n\n### 교과서 소리 수준 (OpenStax College Physics 2e 표 17.2 중 일부)\n| β (dB) | I (W/m²) | 예 |\n|---|---|---|\n| 0 | 10⁻¹² | 1000 Hz 가청 문턱 |\n| 20 | 10⁻¹⁰ | 1 m 거리 속삭임 |\n| 60 | 10⁻⁶ | 보통 대화 |\n| 80 | 10⁻⁴ | 시끄러운 라디오, 강의실 강의 |\n| 100 | 10⁻² | 시끄러운 공장; 하루 8시간 노출 시 손상 |\n| 120 | 1 | 시끄러운 록 콘서트; 통증 문턱 |\n\n- 같은 절에서 OpenStax는 여러 정부·보건 기관이 보호구 없이 하루 8시간 노출을 85 dB 이하로 권고한다고 소개한다. 개인 청력 판단은 전문가·기관 지침을 따른다.\n\n### 비율 ↔ dB 대응\n| 세기 비 | dB | 진폭 비 | dB |\n|---|---|---|---|\n| 2 | +3.0 | 2 | +6.0 |\n| 10 | +10 | 10 | +20 |\n| 100 | +20 | 100 | +40 |\n| 1/2 | −3.0 | 1/2 | −6.0 |\n| 1/1000 | −30 | 1/10 | −20 |\n\n~~~python\nimport math\ndef db_I(ratio):            # 세기·출력 비\n    return 10 * math.log10(ratio)\ndef db_A(ratio):            # 진폭 비\n    return 20 * math.log10(ratio)\nfor r in (2, 10, 100, 0.5):\n    print(f'I x{r:<5} -> {db_I(r):+6.2f} dB   A x{r:<5} -> {db_A(r):+6.2f} dB')\nassert math.isclose(db_A(2), db_I(4))       # 진폭 2배 = 세기 4배\n~~~\n\n## 3. 소리 수준 계산과 \"더하기\"\n- β → I: I = I₀ × 10^(β/10).\n- 두 소리를 합칠 때(서로 상관없는 소음원): **세기를 더한 뒤** 다시 dB로. 같은 수준 둘 = +3 dB, 열 대 = +10 dB.\n- 큰 소리 + 훨씬 작은 소리(예: 80 dB + 60 dB): 세기 1% 추가 → 약 80.04 dB, 거의 변화 없음.\n\n~~~python\nimport math\nI0 = 1e-12\ndef level(I):\n    return 10 * math.log10(I / I0)\ndef intensity(beta):\n    return I0 * 10**(beta / 10)\ntwo = level(2 * intensity(80))\nmix = level(intensity(80) + intensity(60))\nprint(f'80 dB + 80 dB -> {two:.1f} dB')\nprint(f'80 dB + 60 dB -> {mix:.2f} dB')\nassert round(two, 1) == 83.0 and mix < 80.1\n~~~\n\n## 4. 초음파의 dB: gain, 감쇠\n- 연부조직 감쇠는 **대략** 0.5 dB/cm/MHz(근사, 조직마다 다름). 감쇠(dB) ≈ 0.5 × f(MHz) × 경로 길이(cm). 반사 영상은 **왕복 경로**를 쓴다.\n- 감쇠 dB를 세기 비로: 남은 비율 = 10^(−dB/10). 3 dB마다 반, 10 dB마다 1/10.\n- 장비 gain·TGC도 dB로 조절한다. \"깊이 4 cm에서 20 dB 손실\"이면 TGC가 그 깊이에 약 20 dB를 보상해야 화면 밝기가 고르다. 상세 계산은 \"감쇠: 흡수·산란·반사\", 장비 측면은 \"신호·증폭·이득(dB)과 동적 범위\".\n\n## 5. 문제 푸는 절차\n~~~text\n① 무엇의 비인가: 세기·출력(10 log) / 진폭·압력·전압(20 log)\n② 기준은: I₀ = 10⁻¹² W/m²? 처음 세기? 입력 신호?\n③ 합치기면: dB → 세기 → 더하기 → dB\n④ 암산 검산: 3 dB ≈ 2배, 10 dB = 10배, 감쇠면 음수\n⑤ 크기 검산: 일상 소리 0~120 dB, 세기 비 2배 차이가 +20 dB일 수 없음\n~~~\n\n### 계산기 없이 어림하는 법 (시험장 검산용)\n- 비율을 2와 10의 곱으로 쪼갠다: 400 = 2 × 2 × 10 × 10 → 3 + 3 + 10 + 10 = 26 dB(정확값 26.02).\n- 1/8 = (1/2)³ → −9 dB. 5 = 10/2 → 10 − 3 = 7 dB(OpenStax 표 17.3의 \"5배 = 7 dB\"와 일치).\n- 거꾸로 dB → 비율: 13 dB = 10 + 3 → 10 × 2 = 20배. 26 dB = 20 + 6 → 100 × 4 = 400배.\n- 어림값과 계산기 값이 크게 다르면 10 log/20 log, 왕복/편도, 부호 중 하나가 틀린 것이다.\n\n## 6. 흔한 오개념과 함정\n- **dB 직접 더하기**: 80 dB + 80 dB = 160 dB(고막 파열 수준!)가 아니라 83 dB.\n- **dB 비례 착각**: 20 dB는 10 dB의 \"2배 센 소리\"가 아니라 세기 10배.\n- **20 log와 10 log 혼동**: 압력 진폭 2배를 +3 dB로 계산하는 실수. 진폭이면 +6 dB.\n- **0 dB = 소리 없음**: 0 dB는 I = I₀, 즉 기준과 같다는 뜻. 음수 dB도 가능하다(기준보다 작은 세기, 감쇠).\n- **−3 dB를 \"3 W/m² 줄었다\"로 읽기**: dB 차이는 언제나 비율이다. −3 dB = 절반.\n- **편도·왕복 혼동**: 반사 영상의 감쇠는 왕복 거리로 계산한다. 편도만 쓰면 dB가 절반으로 나온다.\n\n## 7. 초음파로 가는 다리\n- SPI에서 dynamic range, gain, 감쇠 계수, 출력 표시가 모두 dB로 나온다. \"dB = 비\"라는 감각이 있으면 단위 없는 숫자에 겁먹지 않는다.\n- 대수 사이트에서 로그 계산을 연습했다면, 여기서는 \"왜 10 log인지(에너지)\"와 \"기준이 무엇인지\"에 집중한다.\n\n> 메타인지 포인트: dB 값을 보면 반사적으로 \"무엇 대비? 세기인가 진폭인가?\" 두 질문을 던지는지 점검하세요. 3·10 dB 규칙으로 계산기 없이 어림한 뒤 계산기 값과 비교하는 습관이 실수를 가장 많이 잡습니다.",
 "sum": "데시벨은 두 세기의 비를 로그로 나타낸 값으로, 소리 수준은 β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m²다. 세기 2배는 +3 dB, 10배는 +10 dB이고, 진폭 비는 20 log를 써서 진폭 2배가 +6 dB다. 소리를 합칠 때는 세기를 더해야 하며, 초음파의 gain·감쇠(대략 0.5 dB/cm/MHz)도 같은 비율 개념이다.",
 "terms": [
  {
   "en": "decibel (dB)",
   "ko": "데시벨",
   "d": "두 세기(출력)의 비를 10 log₁₀로 나타낸 값. 절대량이 아니라 비율"
  },
  {
   "en": "sound intensity level (β)",
   "ko": "소리 세기 수준",
   "d": "β = 10 log₁₀(I/I₀). 문제에서 \"sound level\"이라고도 씀"
  },
  {
   "en": "threshold of hearing (I₀)",
   "ko": "가청 문턱 세기",
   "d": "10⁻¹² W/m². 0 dB의 기준"
  },
  {
   "en": "threshold of pain",
   "ko": "통증 문턱",
   "d": "약 120 dB(1 W/m²) 수준(OpenStax 표 17.2)"
  },
  {
   "en": "logarithmic scale",
   "ko": "로그 척도",
   "d": "곱셈 관계를 덧셈으로 바꾸는 눈금. 넓은 범위를 압축"
  },
  {
   "en": "3 dB rule",
   "ko": "3 dB 규칙",
   "d": "+3 dB ≈ 세기 2배, −3 dB ≈ 절반"
  },
  {
   "en": "amplitude ratio (20 log)",
   "ko": "진폭 비",
   "d": "압력·전압 진폭 비의 dB = 20 log₁₀(A₂/A₁)"
  },
  {
   "en": "attenuation coefficient",
   "ko": "감쇠 계수",
   "d": "dB/cm 단위. 연부조직은 대략 0.5 dB/cm/MHz × f"
  },
  {
   "en": "gain",
   "ko": "이득",
   "d": "수신 신호 증폭 정도를 dB로 표시. 송신 세기와는 무관"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A sound has an intensity of 3.2 × 10⁻⁵ W/m². What is its sound intensity level in decibels? Round to three significant figures.",
   "steps": [
    "① β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m²",
    "② I/I₀ = 3.2×10⁻⁵ / 10⁻¹² = 3.2×10⁷",
    "③ log₁₀(3.2×10⁷) = 7.505 → β = 75.1 dB",
    "④ 검산: 10⁻⁵ W/m²는 70 dB, 조금 더 큼 ✓"
   ],
   "ans": "75.1 dB",
   "py": "import math\nbeta = 10 * math.log10(3.2e-5 / 1e-12)\nassert round(beta, 1) == 75.1\nprint(f'beta = {beta:.1f} dB')"
  },
  {
   "lvl": 2,
   "q": "Two identical machines each produce a sound level of 80 dB at a certain spot. What is the sound level when both run at the same time? (Assume the intensities add.) Round to three significant figures.",
   "steps": [
    "① 80 dB → I = 10⁻¹² × 10⁸ = 10⁻⁴ W/m²",
    "② 두 대: I = 2×10⁻⁴ W/m²",
    "③ β = 10 log₁₀(2×10⁸) = 83.0 dB",
    "④ 판단: 세기 2배 = +3 dB ✓ (160 dB 아님)"
   ],
   "ans": "83.0 dB",
   "py": "import math\nI = 2 * 1e-12 * 10**(80 / 10)\nbeta = 10 * math.log10(I / 1e-12)\nassert round(beta, 1) == 83.0\nprint(f'{beta:.1f} dB')"
  },
  {
   "lvl": 2,
   "q": "The sound level near a road increases by 20 dB. By what factor does the intensity increase? By what factor does the pressure amplitude increase?",
   "steps": [
    "① 세기 비 = 10^(20/10) = 100",
    "② 진폭 비 = 10^(20/20) = 10",
    "③ 검산: 진폭 10배 → 세기 10² = 100배 ✓"
   ],
   "ans": "세기 ×100, 압력 진폭 ×10",
   "py": "import math\nIr = 10**(20 / 10)\nAr = 10**(20 / 20)\nassert math.isclose(Ir, 100) and math.isclose(Ar, 10) and math.isclose(Ar**2, Ir)\nprint('intensity x', Ir, ' amplitude x', Ar)"
  },
  {
   "lvl": 2,
   "q": "The intensity of an ultrasound beam is reduced to one-half of its original value. What is the change in intensity level? Express your answer in dB to three significant figures.",
   "steps": [
    "① Δβ = 10 log₁₀(I₂/I₁) = 10 log₁₀(0.5)",
    "② log₁₀(0.5) = −0.301",
    "③ Δβ = −3.01 dB"
   ],
   "ans": "−3.01 dB",
   "py": "import math\nd = 10 * math.log10(0.5)\nassert round(d, 2) == -3.01\nprint(f'{d:.2f} dB')"
  },
  {
   "lvl": 3,
   "q": "5.0 MHz 변환자로 깊이 4.0 cm의 반사체를 영상화한다. 연부조직 감쇠를 대략 0.5 dB/cm/MHz로 근사할 때, 왕복 감쇠(dB)와 돌아온 세기가 처음 세기의 몇 %인지 구하라. 편도로만 계산했다면 어떤 값이 나오는지도 비교하라.",
   "steps": [
    "① 왕복 경로 = 2 × 4.0 = 8.0 cm",
    "② 감쇠 = 0.5 × 5.0 × 8.0 = 20 dB",
    "③ 남은 비율 = 10^(−20/10) = 0.010 → 1.0 %",
    "④ 편도 실수: 10 dB → 10 % (10배 과대평가)"
   ],
   "ans": "약 20 dB, 처음 세기의 약 1.0 % (편도로 계산하면 10 dB, 10 %로 잘못 나옴)",
   "py": "loss_db = 0.5 * 5.0 * (2 * 4.0)\nfrac = 10**(-loss_db / 10)\nwrong = 10**(-(0.5 * 5.0 * 4.0) / 10)\nassert abs(loss_db - 20) < 1e-9 and abs(frac - 0.01) < 1e-12 and abs(wrong - 0.1) < 1e-12\nprint(f'{loss_db:.0f} dB -> {frac*100:.1f} %  (one-way mistake {wrong*100:.0f} %)')"
  }
 ],
 "traps": [
  {
   "wrong": "80 dB짜리 기계 두 대가 동시에 돌면 80 + 80 = 160 dB이다.",
   "why": "dB는 로그 값이라 더하면 세기를 곱한 셈이 된다. 합쳐지는 것은 세기다.",
   "fix": "세기를 더한다: 2배 → +3 dB → 83 dB.",
   "py": "import math\nprint(round(10 * math.log10(2 * 10**8), 1), 'dB')\nassert round(10 * math.log10(2e8), 1) == 83.0"
  },
  {
   "wrong": "20 dB 소리는 10 dB 소리보다 2배 센 소리다.",
   "why": "dB 차이 10은 세기 10배다. dB 숫자를 선형 눈금처럼 읽었다.",
   "fix": "차이 10 dB → 세기 10배. 20 dB는 10 dB보다 세기 10배."
  },
  {
   "wrong": "압력 진폭이 2배가 되었으니 수준 변화는 10 log₁₀2 = +3 dB이다.",
   "why": "진폭에 세기용 10 log를 썼다. 세기는 진폭의 제곱이다.",
   "fix": "20 log₁₀2 = +6.0 dB (= 세기 4배의 10 log).",
   "py": "import math\nprint(round(20 * math.log10(2), 2))\nassert math.isclose(20 * math.log10(2), 10 * math.log10(4))"
  },
  {
   "wrong": "0 dB는 소리가 전혀 없다는 뜻이므로 −10 dB 같은 값은 존재할 수 없다.",
   "why": "0 dB는 기준 세기 I₀와 같다는 뜻이다. 기준보다 작으면 음수가 된다.",
   "fix": "−10 dB = 기준의 1/10. 초음파 감쇠·손실은 음수 dB로 자연스럽게 표현된다."
  }
 ],
 "essay": {
  "q": "데시벨이 비율의 로그라는 점을 바탕으로 소리 세기 수준의 정의, 3·10 dB 규칙, 10 log와 20 log의 구분을 설명하고 초음파의 감쇠·gain과 연결하라.",
  "intro": "데시벨은 두 세기의 비를 10 log₁₀로 표현하는 단위로, 넓은 범위를 덧셈으로 다룰 수 있게 해 준다.",
  "body": [
   "소리 수준은 β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m²이며, 귀가 세기의 로그에 가깝게 반응하고 범위가 수십 자릿수에 이르기 때문에 로그 척도를 쓴다.",
   "세기 2배는 +3 dB, 10배는 +10 dB, 절반은 −3 dB다. 두 소음원을 합칠 때는 세기를 더한 뒤 다시 dB로 바꾸므로 같은 수준 둘은 +3 dB다.",
   "세기가 진폭의 제곱에 비례하므로 진폭(압력·전압) 비는 20 log를 쓴다. 진폭 2배는 +6 dB다.",
   "초음파에서 감쇠는 대략 0.5 dB/cm/MHz로 근사하며 왕복 경로에 대해 더해 간다. 20 dB 감쇠는 세기 1 %가 남는다는 뜻이다. gain·TGC도 dB로 이 손실을 보상한다."
  ],
  "concl": "dB를 볼 때마다 \"무엇 대비 비율인가, 세기인가 진폭인가\"를 확인하면 소리 수준과 초음파 신호 계산을 같은 원리로 다룰 수 있다.",
  "kw": [
   "10 log",
   "I₀",
   "3 dB",
   "20 log",
   "ratio",
   "attenuation",
   "gain",
   "0.5 dB/cm/MHz"
  ]
 },
 "rel": [
  "wv-intensity-power",
  "wv-attenuation",
  "ea-signals-gain"
 ],
 "runs": [
  "I x2     ->  +3.01 dB   A x2     ->  +6.02 dB\nI x10    -> +10.00 dB   A x10    -> +20.00 dB\nI x100   -> +20.00 dB   A x100   -> +40.00 dB\nI x0.5   ->  -3.01 dB   A x0.5   ->  -6.02 dB",
  "80 dB + 80 dB -> 83.0 dB\n80 dB + 60 dB -> 80.04 dB"
 ]
}
);
