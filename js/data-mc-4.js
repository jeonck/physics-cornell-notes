/* 일반물리 코넬 노트 데이터 (mc4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "mc-work-energy",
 "s": "mc",
 "area": "힘·에너지·운동량",
 "title": "일과 운동에너지 정리",
 "kw": [
  "work",
  "joule",
  "kinetic energy",
  "work-energy theorem",
  "net work",
  "negative work",
  "scalar",
  "force-displacement graph"
 ],
 "cues": [
  [
   "물리에서 '일(work)'은 언제 0이 되나? 무거운 가방을 들고 수평으로 걸을 때 드는 힘은 일을 하나?",
   "W = Fd cos θ이므로 힘이 0이거나, 변위가 0이거나, 힘이 변위에 수직(θ = 90°)이면 일은 0이다. 가방을 받치는 힘은 위, 변위는 수평이라 그 힘이 가방에 하는 일은 0이다. 근육이 지치는 것은 생리적 에너지 소비이지 물리적 일과는 다르다."
  ],
  [
   "운동에너지 정리(work-energy theorem)는 무엇이 무엇을 결정한다고 말하나?",
   "알짜힘이 한 일(net work, 모든 힘이 한 일의 합)이 운동에너지의 변화를 결정한다: W_net = ΔKE = ½mv_f² − ½mv_i². 알짜일이 양이면 빨라지고, 음이면 느려지며, 0이면 속력이 그대로다."
  ],
  [
   "문제에 힘과 '거리'가 주어지고 '속력'을 묻는다. 뉴턴 법칙(가속도)과 일-에너지 중 무엇을 먼저 쓰는 것이 유리하며, 그 조건은?",
   "시간이 필요 없고 힘·거리·속력만 이어지면 일-에너지 정리가 빠르다(스칼라라 방향 성분을 줄일 수 있다). 시간이나 가속도 자체를 묻거나, 힘이 경로마다 복잡하게 방향을 바꾸며 성분 계산이 필요하면 뉴턴 법칙·운동학이 낫다."
  ],
  [
   "속력이 2배가 되면 운동에너지와 같은 제동력에서의 제동 거리는 각각 몇 배가 되나? 그 이유는?",
   "KE = ½mv²이므로 4배다. 제동력이 한 음의 일 −Fd가 KE를 0으로 만들어야 하므로 d = KE/F도 4배가 된다. 속력에 대해 제곱으로 커지는 것이 과속이 위험한 물리적 이유다."
  ],
  [
   "1 J은 SI 기본 단위로 무엇이고, 영양 표시의 Calorie(Cal)와는 어떻게 환산하나?",
   "1 J = 1 N·m = 1 kg·m²/s²이다. 1 cal = 4.184 J이고, 식품 라벨의 1 Calorie(대문자 C) = 1 kcal = 4,184 J이다."
  ],
  [
   "초음파가 조직에 '일을 한다'는 것은 어떤 뜻이며, 그 에너지는 결국 어디로 가나?",
   "음파는 매질 입자를 앞뒤로 밀고 당기며 압력으로 일을 해 에너지를 전달한다. 흡수된 에너지는 대부분 열(내부 에너지)이 되어 조직 온도를 올릴 수 있으며, 이것이 열적 생물학적 효과의 바탕이다(상세는 '생물학적 효과와 ALARA')."
  ]
 ],
 "notes": "## 1. 한눈에\n- **일(work)**: W = F·d·cos θ. θ는 힘과 변위 사이의 각. 단위 **J = N·m**. 일은 **스칼라**(방향 없음, 부호만 있음).\n- **운동에너지(kinetic energy)**: KE = ½mv². 항상 0 이상.\n- **일-운동에너지 정리(work-energy theorem)**: W_net = ΔKE. 알짜힘이 한 일 = 운동에너지 변화.\n- 음의 일(negative work): 힘이 운동을 거스를 때(θ > 90°). 마찰·제동은 대개 음의 일.\n- 변하는 힘의 일 = **F–x 그래프 아래 넓이**. 용수철은 W = ½kx².\n\n## 2. 원리 (모델과 직관)\n일은 \"힘이 물체를 **이동 방향으로** 얼마나 밀어 주었나\"의 누적이다. 이동 방향과 같은 쪽 성분(F cos θ)만 운동에너지를 바꾸고, 수직 성분은 방향만 바꾸거나 아무것도 하지 않는다. 그래서 원운동의 구심력, 수평 이동 중 수직항력은 일을 하지 않는다.\n\n### 각도에 따른 일\n| 각 θ | cos θ | 일의 부호 | 예 |\n|---|---|---|---|\n| 0° | 1 | 양(최대) | 수평으로 미는 힘, 낙하 중 중력 |\n| 30° | 0.866 | 양 | 비스듬히 끄는 여행가방 |\n| 90° | 0 | 0 | 수직항력(수평 이동), 원운동의 장력 |\n| 180° | −1 | 음 | 운동 마찰, 제동력 |\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 결정하지 않는 것 |\n|---|---|---|\n| 한 힘이 한 일 | 힘 크기, 변위, 둘 사이 각 | 걸린 시간 (그건 일률) |\n| 알짜일 W_net | 모든 힘의 일의 합 | 어느 한 힘만의 일 |\n| 속력 변화 | 알짜일과 질량 | 경로 모양(알짜일이 같다면) |\n| 제동 거리(같은 힘) | 처음 KE, 즉 v² | 제동 시간 |\n\n- **일과 에너지는 같은 단위(J)**를 쓰는 이유: 일은 에너지가 한 형태에서 다른 형태로, 또는 한 물체에서 다른 물체로 **옮겨진 양**이다.\n- **두 가지 길**: 같은 문제를 뉴턴 법칙(F → a → 운동학)으로 풀 수도, 일-에너지(F·d → ΔKE)로 풀 수도 있다. 운동학 식 v² = v₀² + 2ad에 m을 곱하고 ½을 붙이면 바로 일-에너지 정리가 된다: ½mv² − ½mv₀² = (ma)d = F_net·d. 두 방법의 답이 같은지 맞춰 보는 것이 최고의 검산이다.\n- **생리 vs 물리**: 벽을 30초 밀고 있으면 지치지만 벽에 한 일은 0이다. 근섬유가 수축·이완을 반복하며 화학 에너지를 열로 바꾸기 때문이다. 시험의 'work'는 언제나 물리적 정의다.\n- **실험실의 일-에너지 확인**: 수레를 일정한 힘으로 끌며 이동 거리와 나중 속력을 재고, F·d(가로)와 ½mv²(세로)를 그래프로 그리면 기울기 1인 직선이 기대된다. 기울기가 1보다 조금 작으면 마찰이 음의 일을 한 것이고, 그 차이로 마찰력의 크기를 거꾸로 추정할 수 있다. 측정값을 이론과 비교해 '빠진 힘'을 찾는 것이 데이터 해석 문항의 전형이다.\n- **단위 환산**: 1 cal = 4.184 J, 식품 1 Cal = 1 kcal = 4,184 J, 1 kWh = 3.6×10⁶ J. 1 ft·lb ≈ 1.356 J(미국식 일 단위가 나오면).\n\n## 3. 문제 푸는 절차\n~~~text\n① 처음 상태와 나중 상태를 정한다 (속력 v_i, v_f)\n② FBD로 모든 힘을 나열한다\n③ 힘마다 W = F·d·cos θ (θ = 힘과 변위 사이 각)\n④ W_net = 합 (부호 주의)\n⑤ W_net = ½m·v_f² − ½m·v_i² 를 미지수에 대해 푼다\n⑥ 검산: 단위 J, 음의 KE가 나오면 오류, 극한(마찰 0이면?)\n~~~\n\n## 4. 파이썬으로 계산·검산\n같은 25 N 힘으로 12 m 끌 때, 각도에 따라 일이 어떻게 변하는지(각도는 반드시 라디안으로 바꿔 cos에 넣는다).\n~~~python\nimport math\nF, d = 25.0, 12.0\nfor deg in (0, 30, 60, 90, 120, 180):\n    W = F * d * math.cos(math.radians(deg))\n    print(f'theta = {deg:3d} deg -> W = {W:7.1f} J')\nassert math.isclose(F * d * math.cos(math.radians(90)), 0.0, abs_tol=1e-9)\nassert F * d * math.cos(math.radians(120)) < 0\n~~~\n변하는 힘: 용수철 F = kx의 일을 F–x 그래프 넓이(사다리꼴 수치 적분)로 구해 ½kx²와 비교하고, 제동 거리가 v²에 비례하는지도 확인한다.\n~~~python\nimport math\nk, x_max, n = 200.0, 0.15, 1000\ndx = x_max / n\narea = sum(0.5 * (k * i * dx + k * (i + 1) * dx) * dx for i in range(n))\nprint(f'numeric area = {area:.4f} J, 1/2 k x^2 = {0.5*k*x_max**2:.4f} J')\nassert math.isclose(area, 0.5 * k * x_max**2, rel_tol=1e-9)\nm, F_brake = 1200.0, 6000.0\nfor v in (10.0, 20.0, 30.0):\n    print(f'v = {v:4.0f} m/s -> stopping distance {0.5*m*v*v/F_brake:5.1f} m')\nassert math.isclose((0.5*m*20**2/F_brake) / (0.5*m*10**2/F_brake), 4.0)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"힘을 주면 일을 한다\"**: 변위가 없거나 수직이면 0. 들고 서 있기·들고 수평 걷기는 물리적 일 0.\n- **\"속력 2배 → KE 2배\"**: 제곱이다. 4배.\n- **\"일은 벡터\"**: 일은 스칼라다. 음의 일은 '반대 방향의 일'이 아니라 '에너지를 빼앗는 일'.\n- **각도 기준 착오**: θ는 힘과 **변위** 사이의 각이다. 문제의 각이 수직선 기준이면 sin과 cos가 바뀐다.\n- **계산기·파이썬의 도(degree)와 라디안**: math.cos(30)은 30 라디안의 코사인(약 0.154)이다. 반드시 math.radians를 거친다. 공학용 계산기는 DEG 모드 확인.\n- **알짜일 대신 한 힘의 일만 쓰기**: 미는 힘의 일만 ΔKE에 넣으면 마찰을 빠뜨린다. W_net은 모든 힘의 합이다.\n\n## 6. 초음파로 가는 다리\n- 음파는 압축(compression)과 희박(rarefaction)을 반복하며 입자를 밀고 당긴다. 압력이 미세한 부피를 움직이며 하는 일이 파동이 나르는 에너지다.\n- 그 에너지가 조직에 흡수되면 결국 **열**이 된다. 같은 출력이라도 오래 한 곳에 머물면 누적 에너지(J = W × s)가 커진다는 것이 '검사 시간을 필요한 만큼만'(ALARA) 원칙의 물리적 바탕이다. 출력·세기는 '역학적 에너지 보존·일률·효율'에서 이어진다.\n\n> 메타인지 포인트: W = Fd를 cos θ 없이 쓰고 있다면 '방향'을 놓친 것이다. 각 힘에 대해 \"이 힘은 일을 양으로 하나, 음으로 하나, 0인가?\"를 먼저 말로 판정하고, 같은 문제를 뉴턴 법칙으로도 풀어 답이 맞는지 확인하는 습관이 이해의 증거다.",
 "sum": "일은 힘의 변위 방향 성분이 한 누적량 W = Fd cos θ(J, 스칼라)이며, 수직한 힘은 일을 하지 않고 반대 방향 힘은 음의 일을 한다. 일-운동에너지 정리(work-energy theorem)에 따라 알짜일이 운동에너지 KE = ½mv²의 변화를 결정하므로, 속력 2배는 KE와 제동 거리 4배를 뜻한다.",
 "terms": [
  {
   "en": "work",
   "ko": "일",
   "d": "W = Fd cos θ. 단위 J. 'work done by friction'은 대개 음수"
  },
  {
   "en": "joule (J)",
   "ko": "줄",
   "d": "1 J = 1 N·m = 1 kg·m²/s²"
  },
  {
   "en": "kinetic energy",
   "ko": "운동에너지",
   "d": "KE = ½mv². 'KE'로 표기"
  },
  {
   "en": "work-energy theorem",
   "ko": "일-운동에너지 정리",
   "d": "W_net = ΔKE. 'Use the work-energy theorem to find the final speed'"
  },
  {
   "en": "net work",
   "ko": "알짜일",
   "d": "모든 힘이 한 일의 합 = 알짜힘이 한 일"
  },
  {
   "en": "negative work",
   "ko": "음의 일",
   "d": "힘이 운동을 거스를 때(θ > 90°). 에너지를 빼앗음"
  },
  {
   "en": "displacement",
   "ko": "변위",
   "d": "출발점에서 도착점까지의 벡터. 경로 길이와 다를 수 있음"
  },
  {
   "en": "scalar",
   "ko": "스칼라",
   "d": "크기(와 부호)만 있는 양. 일·에너지는 스칼라"
  },
  {
   "en": "area under the curve",
   "ko": "그래프 아래 넓이",
   "d": "F–x 그래프 넓이 = 일. WebAssign 그래프 문제 단골"
  },
  {
   "en": "calorie / Calorie",
   "ko": "칼로리",
   "d": "1 cal = 4.184 J, 식품 1 Cal = 1 kcal"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A traveler pulls a suitcase 12 m along a level floor with a 25 N force directed 30° above the horizontal. How much work does this force do on the suitcase? Round to two significant figures.",
   "steps": [
    "① W = F·d·cos θ, θ = 30° (힘과 수평 변위 사이)",
    "② W = 25 × 12 × cos 30° = 300 × 0.866",
    "③ W = 259.8 J → 2.6×10² J",
    "④ 검산: θ = 0°였다면 300 J, 각이 있으니 더 작음 ✓"
   ],
   "ans": "약 2.6×10² J (260 J)",
   "py": "import math\nW = 25 * 12 * math.cos(math.radians(30))\nassert round(W, -1) == 260 and W < 300\nprint(f'W = {W:.1f} J')"
  },
  {
   "lvl": 2,
   "q": "A 1.20×10³ kg car traveling at 25.0 m/s brakes to a stop. (a) How much work is done on the car by the braking (friction) force? (b) If the braking force is a constant 6.00×10³ N, what is the stopping distance? Use the work-energy theorem.",
   "steps": [
    "① KE_i = ½ × 1200 × 25.0² = 3.75×10⁵ J, KE_f = 0",
    "② W_net = ΔKE = −3.75×10⁵ J (제동력의 일)",
    "③ −F·d = −3.75×10⁵ → d = 3.75×10⁵ / 6.00×10³",
    "④ d = 62.5 m",
    "⑤ 검산(운동학): a = 5.00 m/s², d = v²/(2a) = 625/10 = 62.5 m ✓"
   ],
   "ans": "(a) −3.75×10⁵ J (b) 62.5 m",
   "py": "m, v, F = 1.20e3, 25.0, 6.00e3\nW = 0 - 0.5 * m * v**2\nd = -W / F\na = F / m\nassert abs(W + 3.75e5) < 1e-6 and abs(d - 62.5) < 1e-9\nassert abs(v**2 / (2 * a) - d) < 1e-9\nprint(f'W = {W:.3e} J, d = {d:.1f} m')"
  },
  {
   "lvl": 1,
   "q": "If a car's speed is tripled and the same braking force is applied, by what factor does the stopping distance change? Explain using the work-energy theorem.",
   "steps": [
    "① F·d = ½mv² → d ∝ v²",
    "② (3v)² = 9v² → 9배"
   ],
   "ans": "9배",
   "py": "m, F, v = 1000.0, 5000.0, 10.0\nd1 = 0.5 * m * v**2 / F\nd3 = 0.5 * m * (3 * v)**2 / F\nassert abs(d3 / d1 - 9.0) < 1e-12\nprint('distance ratio =', d3 / d1)"
  },
  {
   "lvl": 2,
   "q": "정지해 있던 10.0 kg 상자를 수평 방향 50.0 N으로 5.00 m 밀었다. 운동 마찰 계수 μk = 0.30(예시 값)일 때 ① 미는 힘의 일 ② 마찰의 일 ③ 알짜일 ④ 나중 속력을 구하라. (g = 9.8 m/s², 유효숫자 2~3자리)",
   "steps": [
    "① W_push = 50.0 × 5.00 × cos 0° = 250 J",
    "② N = mg = 98.0 N → fk = 0.30 × 98.0 = 29.4 N → W_f = −29.4 × 5.00 = −147 J",
    "③ 중력·수직항력의 일 = 0 (변위에 수직) → W_net = 250 − 147 = 103 J",
    "④ ½ × 10.0 × v² = 103 → v = √20.6 = 4.5 m/s",
    "⑤ 검산(뉴턴): a = (50.0 − 29.4)/10.0 = 2.06 m/s², v² = 2 × 2.06 × 5.00 = 20.6 ✓"
   ],
   "ans": "① 250 J ② −147 J ③ 103 J ④ 약 4.5 m/s",
   "py": "import math\nm, F, d, muk, g = 10.0, 50.0, 5.00, 0.30, 9.8\nWp = F * d\nWf = -muk * m * g * d\nWn = Wp + Wf\nv = math.sqrt(2 * Wn / m)\nassert abs(Wf + 147.0) < 1e-9 and abs(Wn - 103.0) < 1e-9 and round(v, 1) == 4.5\nassert math.isclose(v**2, 2 * ((F - muk * m * g) / m) * d)\nprint(f'W_push = {Wp:.0f} J, W_f = {Wf:.0f} J, W_net = {Wn:.0f} J, v = {v:.2f} m/s')"
  },
  {
   "lvl": 2,
   "q": "An ultrasound transducer delivers an average acoustic power of 0.050 W (example value) for 10.0 minutes. (a) How much acoustic energy is delivered? (b) The same energy would lift a 1.0 kg object through what height? Round to two significant figures.",
   "steps": [
    "① 에너지 = 일률 × 시간: E = 0.050 W × 600 s = 30 J",
    "② mgh = 30 J → h = 30 / (1.0 × 9.8)",
    "③ h = 3.06 m → 3.1 m",
    "④ 감각: 작은 출력도 시간이 쌓이면 J 단위 에너지가 됨 → 흡수되면 열"
   ],
   "ans": "(a) 30 J (b) 약 3.1 m",
   "py": "P, t = 0.050, 10.0 * 60\nE = P * t\nh = E / (1.0 * 9.8)\nassert abs(E - 30.0) < 1e-9 and round(h, 1) == 3.1\nprint(f'E = {E:.0f} J, h = {h:.2f} m')"
  },
  {
   "lvl": 3,
   "q": "A spring with k = 200 N/m is compressed 0.15 m and then launches a 0.20 kg block along a frictionless surface. (a) Using the area under the F–x graph, find the work done by the spring. (b) Find the launch speed. (c) If the compression is doubled, by what factor does the launch speed change? Round to three significant figures.",
   "steps": [
    "① F = kx는 직선 → 넓이 = 삼각형 = ½ × 0.15 × (200 × 0.15) = ½ × 0.15 × 30",
    "② W = 2.25 J",
    "③ W = ½mv² → v = √(2 × 2.25 / 0.20) = √22.5 = 4.74 m/s",
    "④ x 2배 → W 4배 → v 2배 (v ∝ x)",
    "⑤ 검산: 단위 N/m × m² = J ✓"
   ],
   "ans": "(a) 2.25 J (b) 4.74 m/s (c) 2배",
   "py": "import math\nk, x, m = 200.0, 0.15, 0.20\nW = 0.5 * x * (k * x)\nv = math.sqrt(2 * W / m)\nv2 = math.sqrt(2 * (0.5 * k * (2 * x)**2) / m)\nassert math.isclose(W, 2.25) and round(v, 2) == 4.74 and math.isclose(v2 / v, 2.0)\nprint(f'W = {W:.2f} J, v = {v:.2f} m/s, ratio = {v2/v:.1f}')"
  }
 ],
 "traps": [
  {
   "wrong": "20 kg 상자를 들고 복도를 10 m 수평으로 걸었다. 상자를 받친 힘이 한 일 = mg × d = 196 × 10 = 1,960 J.",
   "why": "받치는 힘은 위쪽, 변위는 수평이라 θ = 90°, cos 90° = 0. 팔이 지치는 것은 근육의 생리적 에너지 소비이지 상자에 한 물리적 일이 아니다",
   "fix": "W = 196 × 10 × cos 90° = 0 J (등속 수평 이동이면 알짜일도 0, ΔKE = 0과 일치)"
  },
  {
   "wrong": "속력을 30 mph에서 60 mph로 두 배 올렸으니 같은 브레이크로 멈추는 거리도 두 배쯤 될 것이다.",
   "why": "제동 거리는 운동에너지 ½mv²에 비례하고, KE는 속력의 제곱에 비례한다",
   "fix": "거리 ∝ v² → 2² = 4배",
   "py": "r = (60 / 30) ** 2\nprint('stopping distance ratio =', r)\nassert r == 4"
  },
  {
   "wrong": "줄에 매단 공이 원운동할 때 장력은 공을 계속 당기므로 매 바퀴 일을 해 공의 에너지를 늘린다.",
   "why": "장력은 늘 중심 방향, 속도(변위)는 접선 방향이라 서로 수직이다. 수직한 힘은 일을 하지 않으므로 속력이 일정하다",
   "fix": "W_tension = 0 → ΔKE = 0 → 등속 원운동과 일치"
  },
  {
   "wrong": "파이썬으로 W = 25 * 12 * math.cos(30)을 계산하니 약 46 J가 나왔다. 이것이 30° 방향으로 끈 일이다.",
   "why": "math.cos은 라디안을 받는다. cos(30 rad) ≈ 0.154이다. 계산기의 RAD 모드에서도 같은 실수가 생긴다",
   "fix": "math.cos(math.radians(30)) = 0.866 → W = 259.8 J ≈ 2.6×10² J",
   "py": "import math\nwrong = 25 * 12 * math.cos(30)\nright = 25 * 12 * math.cos(math.radians(30))\nprint(f'wrong {wrong:.0f} J, right {right:.0f} J')\nassert round(right) == 260"
  }
 ],
 "essay": {
  "q": "일(work)의 정의에 cos θ가 들어가는 이유를 설명하고, 일-운동에너지 정리가 무엇을 결정하는지 제동 거리 예로 논하라. 물리적 일과 생리적 피로의 차이, 그리고 초음파 에너지가 조직에서 열로 바뀌는 과정까지 연결하라.",
  "intro": "일은 힘이 물체를 '이동 방향으로' 밀어 준 정도의 누적량이므로, 힘의 변위 방향 성분 F cos θ만 셈에 들어간다.",
  "body": [
   "W = Fd cos θ에서 θ = 0°면 최대 양의 일, 90°면 0, 180°면 음의 일이다. 수평 이동 중 수직항력이나 원운동의 장력은 변위에 수직이라 일을 하지 않는다.",
   "work-energy theorem W_net = ΔKE는 알짜일이 운동에너지 변화를 결정함을 말한다. 일은 스칼라라 방향 성분을 따지는 수고가 줄고, 시간이 필요 없는 문제에 특히 유리하다.",
   "같은 제동력에서 제동 거리는 d = ½mv²/F이므로 속력의 제곱에 비례한다. 속력 2배 → 4배 거리라는 결론이 kinetic energy의 v² 의존에서 바로 나온다.",
   "무거운 물체를 들고 서 있으면 지치지만 물리적 일은 0이다. 근육이 화학 에너지를 소모해 열로 바꾸는 생리 과정과 정의상의 work를 구분해야 한다.",
   "초음파는 매질을 밀고 당기며 일을 해 에너지를 나르고, 흡수된 에너지는 열이 된다. 누적 에너지는 출력 × 시간이므로 노출 시간이 열적 효과와 직결된다."
  ],
  "concl": "일과 에너지의 언어는 '힘이 어느 방향으로 얼마나 이동시키며 에너지를 옮겼는가'를 묻는 것이며, 이 관점이 역학과 초음파 안전을 같은 J 단위로 묶어 준다.",
  "kw": [
   "work",
   "cos θ",
   "work-energy theorem",
   "kinetic energy",
   "negative work",
   "v²",
   "stopping distance",
   "heat"
  ]
 },
 "rel": [
  "mc-energy-conservation-power",
  "mc-newton-laws",
  "mc-kinematics-1d"
 ],
 "runs": [
  "theta =   0 deg -> W =   300.0 J\ntheta =  30 deg -> W =   259.8 J\ntheta =  60 deg -> W =   150.0 J\ntheta =  90 deg -> W =     0.0 J\ntheta = 120 deg -> W =  -150.0 J\ntheta = 180 deg -> W =  -300.0 J",
  "numeric area = 2.2500 J, 1/2 k x^2 = 2.2500 J\nv =   10 m/s -> stopping distance  10.0 m\nv =   20 m/s -> stopping distance  40.0 m\nv =   30 m/s -> stopping distance  90.0 m"
 ]
},
{
 "id": "mc-energy-conservation-power",
 "s": "mc",
 "area": "힘·에너지·운동량",
 "title": "역학적 에너지 보존·일률·효율",
 "kw": [
  "gravitational potential energy",
  "mechanical energy",
  "conservation of energy",
  "conservative force",
  "nonconservative force",
  "power",
  "watt",
  "efficiency",
  "intensity"
 ],
 "cues": [
  [
   "역학적 에너지(KE + PE)가 보존되는 조건은 무엇이며, 그 조건이 깨질 때 '사라진' 에너지는 어디로 가나?",
   "보존력(중력, 이상적 용수철 힘)만 일을 할 때 역학적 에너지가 보존된다. 마찰·공기저항 같은 비보존력이 일을 하면 역학적 에너지가 줄지만, 그만큼이 열(내부 에너지)·소리 등으로 바뀌어 전체 에너지는 여전히 보존된다."
  ],
  [
   "중력 위치에너지 mgh의 기준점(h = 0)은 어떻게 정하며, 기준을 바꾸면 답이 달라지나?",
   "기준점은 편한 곳으로 자유롭게 정한다. 물리적으로 의미 있는 것은 위치에너지의 '변화' ΔPE = mgΔh뿐이라, 기준을 바꾸면 PE 값 자체는 달라져도 속력 같은 결과는 같다."
  ],
  [
   "미끄럼틀 문제에서 경로 모양과 마찰 유무에 따라 에너지 보존과 뉴턴 법칙 중 무엇을 먼저 쓸지 판단하라.",
   "마찰이 없으면 경로가 아무리 구불구불해도 처음과 끝 높이만으로 속력이 정해지므로 에너지 보존이 압도적으로 쉽다. 마찰이 있으면 KE_i + PE_i + W_nc = KE_f + PE_f로 비보존력의 일을 넣고, 경로를 따라 시간·가속도가 필요하면 뉴턴 법칙을 쓴다."
  ],
  [
   "일률(power)은 무엇을 측정하며, 같은 일을 하는 두 사람 중 누가 일률이 큰가?",
   "일률은 에너지가 전달되는 빠르기 P = W/t (단위 W = J/s)다. 같은 일을 더 짧은 시간에 한 쪽이 일률이 크다. 일정한 힘으로 움직이면 P = Fv로도 쓸 수 있다."
  ],
  [
   "효율(efficiency)이 100 %를 넘을 수 없는 이유와, 초음파 변환자의 효율이 낮을 때 생기는 일을 말하라.",
   "효율 = 유용한 출력 에너지(일률)/입력 에너지(일률)이고, 에너지 보존 때문에 출력은 입력을 넘을 수 없다. 변환자가 전기 에너지를 음향 에너지로 바꿀 때 나머지는 열이 되므로, 효율이 낮을수록 변환자 자체가 더 데워진다."
  ],
  [
   "초음파 '출력(power, W)'과 '세기(intensity, W/cm²)'는 어떻게 다르며, 빔을 집속하면 각각 어떻게 되나?",
   "출력은 빔 전체가 초당 나르는 에너지이고, 세기는 그 출력을 빔 단면적으로 나눈 값 I = P/A이다. 집속하면 출력은 그대로지만 면적이 줄어 초점에서 세기가 커진다. 생물학적 효과와 관련된 것은 대개 세기다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 중력 위치에너지 PE = mgh (h는 정한 기준점에서의 높이). 탄성 위치에너지 ½kx².\n- **역학적 에너지 E = KE + PE**. 보존력만 일하면 E_i = E_f.\n- 비보존력(마찰·항력)이 있으면: **KE_i + PE_i + W_nc = KE_f + PE_f** (W_nc는 대개 음수 → 열).\n- **전체 에너지는 언제나 보존**(conservation of energy). '역학적' 에너지만 줄 수 있다.\n- **일률(power)** P = W/t = F·v, 단위 W(= J/s). 1 hp ≈ 746 W. **효율** = 유용한 출력/입력 (< 100 %).\n- 초음파 연결: **출력(W)** vs **세기 I = P/A (W/cm²)**. 1 W/cm² = 10⁴ W/m².\n\n## 2. 원리 (모델과 직관)\n에너지는 형태를 바꾸며 옮겨 다니는 '양'이다. 높은 곳의 물체는 중력이 앞으로 할 수 있는 일을 PE로 저장하고, 떨어지며 그 PE가 KE로 바뀐다. 보존력은 \"한 바퀴 돌아오면 한 일이 0\"인 힘이라 위치에너지를 정의할 수 있다. 마찰은 경로가 길수록 더 많은 에너지를 열로 바꾸므로 위치에너지를 정의할 수 없다.\n\n### 보존력과 비보존력\n| 구분 | 예 | 한 일이 경로에 의존? | 에너지 장부 |\n|---|---|---|---|\n| 보존력(conservative) | 중력, 이상적 용수철 | 아니오 (처음·끝만) | PE로 기록 |\n| 비보존력(nonconservative) | 마찰, 공기저항, 근육의 힘 | 예 | W_nc로 따로 기록 → 열 등 |\n\n### 무엇이 무엇을 결정하나\n| 결과 | 결정하는 것 | 무관한 것 |\n|---|---|---|\n| 마찰 없는 바닥 속력 v = √(2gh) | 높이 차이 h | 질량, 경로 모양, 기준점 |\n| 마찰로 생긴 열 | 마찰력 × 미끄러진 경로 길이 | 높이 차이만으로는 정해지지 않음 |\n| 일률 P | 한 일과 걸린 시간 | 일의 총량만으로는 정해지지 않음 |\n| 세기 I | 출력과 빔 면적 | 출력만으로는 정해지지 않음 |\n\n- **높이 2배 → 속력 √2배**: v = √(2gh)라 높이의 제곱근에 비례한다.\n- **일률과 에너지 요금**: 전기 요금의 kWh는 일률이 아니라 **에너지** 단위다(1 kWh = 3.6×10⁶ J).\n- **효율과 열**: 입력 = 유용한 출력 + 손실(대부분 열). 효율 25 %인 장치에 2.0 W를 넣으면 0.50 W가 쓸모 있게 나가고 1.5 W는 열이 된다.\n\n### 초음파의 출력·세기 언어 (다리 수준)\n- **세기(intensity)** = 출력/면적. 같은 출력이라도 빔이 좁아지는 초점에서 세기가 커진다.\n- 펄스 초음파는 시간의 일부에만 소리를 낸다. **duty factor** = 펄스 지속시간/펄스 반복 주기. 시간 평균(temporal average) 세기 = 펄스 평균(pulse average) 세기 × duty factor.\n- 공간 최댓값(spatial peak)과 공간 평균(spatial average), 시간 최댓값·평균을 조합한 SPTA 같은 표현이 SPI 시험에 나온다. 원리는 모두 \"에너지 ÷ 면적 ÷ 시간을 어디서, 어느 구간에서 재나\"이다. 안전 한계값은 장비 매뉴얼·기관 지침을 확인한다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 처음·나중 상태를 정하고 기준점(h = 0)을 고른다\n② 비보존력이 일을 하나? (마찰·항력·사람이 미는 힘)\n③ 없으면: ½m·v_i² + m·g·h_i = ½m·v_f² + m·g·h_f\n④ 있으면: 위 식 왼쪽에 W_nc 추가 (마찰이면 음수)\n⑤ 일률을 물으면 P = W/t 또는 P = F·v, 효율은 출력/입력\n⑥ 검산: 질량이 약분되는가? 마찰 있는 답이 마찰 없는 답보다 작은가? 효율 ≤ 100 %?\n~~~\n\n## 4. 파이썬으로 계산·검산\n같은 높이 12.0 m에서 출발한 60.0 kg 썰매: 마찰 없는 경우와, 바닥 속력이 12.0 m/s로 측정된 경우의 열 손실을 비교한다.\n~~~python\nimport math\ng, m, h = 9.8, 60.0, 12.0\nv_ideal = math.sqrt(2 * g * h)\nv_meas = 12.0\nheat = m * g * h - 0.5 * m * v_meas**2\nprint(f'ideal speed {v_ideal:.1f} m/s, measured {v_meas:.1f} m/s')\nprint(f'mechanical energy lost to heat = {heat:.0f} J ({heat/(m*g*h)*100:.0f} %)')\nassert v_meas < v_ideal and heat > 0\nassert math.isclose(math.sqrt(2 * g * 2 * h) / v_ideal, math.sqrt(2))   # 높이 2배 -> sqrt2\n~~~\n초음파 출력에서 세기로: 출력은 같은데 면적이 달라지면 세기가 어떻게 바뀌는지, 단위 환산과 duty factor까지 확인한다(모든 값은 예시).\n~~~python\nimport math\nP_W = 0.020                         # 펄스 동안의 음향 출력 (예시)\nfor A_cm2 in (0.50, 0.10):\n    I = P_W / A_cm2                  # W/cm^2\n    print(f'A = {A_cm2:.2f} cm^2 -> I = {I*1e3:.0f} mW/cm^2 = {I*1e4:.0f} W/m^2')\nDF = 0.010                          # duty factor (예시)\nI_focus_PA = P_W / 0.10 * 1e3       # mW/cm^2, pulse average\nI_focus_TA = I_focus_PA * DF\nprint(f'temporal average at focus = {I_focus_TA:.1f} mW/cm^2')\nassert math.isclose(I_focus_PA / (P_W / 0.50 * 1e3), 5.0)\nassert math.isclose(I_focus_TA, 2.0)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"에너지 보존 = 역학적 에너지 보존\"**: 마찰이 있으면 역학적 에너지는 줄고, 줄어든 만큼 열이 된다.\n- **\"기준점을 바꾸면 속력이 달라진다\"**: 바뀌는 것은 PE 값뿐, ΔPE와 결과는 같다.\n- **\"무거운 물체가 바닥에서 더 빠르다\"**: 마찰이 없으면 v = √(2gh)로 질량과 무관하다.\n- **\"일률이 크면 일을 더 많이 한다\"**: 일률은 빠르기다. 작은 일률로도 오래 하면 더 많은 일을 한다.\n- **\"집속하면 출력이 커진다\"**: 출력(W)은 그대로, 세기(W/cm²)만 커진다.\n- **면적 단위 환산**: 1 cm² = 10⁻⁴ m². 0.040 W/cm²는 400 W/m²이지 4 W/m²가 아니다.\n\n## 6. 초음파로 가는 다리\n- 변환자는 전기 에너지 → 음향 에너지 변환기다. 효율이 100 %가 아니므로 나머지는 변환자를 데운다. 피부에 닿는 면의 온도도 안전 점검 항목인 이유다.\n- 조직에 흡수된 음향 에너지는 열이 된다. 노출 에너지 = 세기 × 면적 × 시간이라는 장부를 머릿속에 두면, 출력·세기·검사 시간 중 무엇을 줄일지 판단할 수 있다(상세는 '생물학적 효과와 ALARA').\n\n> 메타인지 포인트: \"에너지가 보존되니까\"라고 말하기 전에 비보존력이 일을 하는지 먼저 물었는가? 그리고 문제의 숫자가 J인지 W인지 W/cm²인지 — 에너지·일률·세기 중 무엇을 묻는지 — 단위만 보고 구분할 수 있다면 이 주제를 아는 것이다.",
 "sum": "보존력만 일할 때 역학적 에너지 KE + PE가 보존되고, 마찰 같은 비보존력의 일 W_nc는 역학적 에너지를 열로 바꿀 뿐 전체 에너지는 보존된다(conservation of energy). 일률(power)은 에너지 전달의 빠르기 P = W/t(W)이며, 효율은 유용한 출력/입력으로 100 %를 넘지 못한다. 초음파에서 세기(intensity) I = P/A는 같은 출력이라도 면적이 작을수록 커진다.",
 "terms": [
  {
   "en": "gravitational potential energy",
   "ko": "중력 위치에너지",
   "d": "PE = mgh. 'Choose the ground as the zero of PE'"
  },
  {
   "en": "mechanical energy",
   "ko": "역학적 에너지",
   "d": "KE + PE의 합"
  },
  {
   "en": "conservation of energy",
   "ko": "에너지 보존",
   "d": "고립계 전체 에너지는 일정. 형태만 바뀜"
  },
  {
   "en": "conservative force",
   "ko": "보존력",
   "d": "한 일이 경로와 무관한 힘(중력, 용수철)"
  },
  {
   "en": "nonconservative force",
   "ko": "비보존력",
   "d": "마찰·항력처럼 경로에 따라 일이 다른 힘. W_nc"
  },
  {
   "en": "thermal energy",
   "ko": "열에너지(내부 에너지)",
   "d": "마찰로 '잃은' 역학적 에너지가 가는 곳"
  },
  {
   "en": "power",
   "ko": "일률",
   "d": "P = W/t = Fv. 단위 watt(W). 1 hp ≈ 746 W"
  },
  {
   "en": "efficiency",
   "ko": "효율",
   "d": "유용한 출력/입력. 'Express as a percentage'"
  },
  {
   "en": "intensity",
   "ko": "세기",
   "d": "I = P/A. 초음파에서 W/cm² 또는 mW/cm²"
  },
  {
   "en": "duty factor",
   "ko": "듀티 팩터",
   "d": "펄스 지속시간/펄스 반복 주기. 소리를 내는 시간의 비율"
  },
  {
   "en": "SPTA intensity",
   "ko": "공간 최대·시간 평균 세기",
   "d": "spatial peak, temporal average. 열적 효과와 관련해 자주 언급"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 2.0 kg object is dropped from rest from a height of 5.0 m. Ignoring air resistance, find its speed just before it hits the ground. Round to two significant figures.",
   "steps": [
    "① 마찰 없음 → mgh = ½mv²",
    "② v = √(2gh) = √(2 × 9.8 × 5.0) = √98",
    "③ v = 9.9 m/s (질량 약분)"
   ],
   "ans": "약 9.9 m/s",
   "py": "import math\nv = math.sqrt(2 * 9.8 * 5.0)\nassert round(v, 1) == 9.9\nprint(f'v = {v:.2f} m/s')"
  },
  {
   "lvl": 2,
   "q": "A 60.0 kg sled starts from rest at the top of a 12.0 m high snowy hill and reaches the bottom with a speed of 12.0 m/s. How much mechanical energy was converted to thermal energy by friction? Round to three significant figures.",
   "steps": [
    "① 처음: PE = mgh = 60.0 × 9.8 × 12.0 = 7056 J, KE = 0",
    "② 나중: KE = ½ × 60.0 × 12.0² = 4320 J, PE = 0",
    "③ W_nc = E_f − E_i = 4320 − 7056 = −2736 J",
    "④ 열로 바뀐 에너지 = 2.74×10³ J",
    "⑤ 검산: 마찰 없었다면 v = √(2 × 9.8 × 12.0) = 15.3 m/s > 12.0 ✓"
   ],
   "ans": "약 2.74×10³ J",
   "py": "m, g, h, v = 60.0, 9.8, 12.0, 12.0\nloss = m * g * h - 0.5 * m * v**2\nassert round(loss, -1) == 2740\nassert (2 * g * h) ** 0.5 > v\nprint(f'thermal energy = {loss:.0f} J')"
  },
  {
   "lvl": 2,
   "q": "A 70.0 kg student runs up a flight of stairs with a vertical rise of 3.50 m in 4.20 s. (a) What average power does the student develop against gravity? (b) Express it in horsepower (1 hp = 745.7 W). Round to three significant figures.",
   "steps": [
    "① W = mgh = 70.0 × 9.8 × 3.50 = 2401 J",
    "② P = W/t = 2401/4.20 = 571.7 W → 572 W",
    "③ 572/745.7 = 0.767 hp",
    "④ 감각: 사람이 짧게 낼 수 있는 일률이 대략 수백 W 수준"
   ],
   "ans": "(a) 572 W (b) 0.767 hp",
   "py": "m, g, h, t = 70.0, 9.8, 3.50, 4.20\nP = m * g * h / t\nhp = P / 745.7\nassert round(P) == 572 and round(hp, 3) == 0.767\nprint(f'P = {P:.1f} W = {hp:.3f} hp')"
  },
  {
   "lvl": 1,
   "q": "A frictionless slide's height is doubled. By what factor does the speed at the bottom change? What if the rider's mass is doubled instead?",
   "steps": [
    "① v = √(2gh) → v ∝ √h",
    "② 높이 2배 → √2 ≈ 1.41배",
    "③ 질량은 mgh = ½mv²에서 약분 → 변화 없음(1배)"
   ],
   "ans": "높이 2배 → 약 1.41배, 질량 2배 → 그대로",
   "py": "import math\ng, h = 9.8, 3.0\nr_h = math.sqrt(2 * g * 2 * h) / math.sqrt(2 * g * h)\nassert math.isclose(r_h, math.sqrt(2))\nprint(f'height x2 -> speed x {r_h:.2f}; mass x2 -> speed x 1')"
  },
  {
   "lvl": 3,
   "q": "An ultrasound transducer emits an acoustic power of 20 mW during each pulse (example value) through a beam area of 0.50 cm² at the face. (a) Find the pulse-average intensity at the face in mW/cm² and W/m². (b) At the focus the beam area is 0.10 cm². Find the pulse-average intensity there. (c) If the duty factor is 0.010 (example), find the temporal-average intensity at the focus.",
   "steps": [
    "① I = P/A = 20 mW / 0.50 cm² = 40 mW/cm²",
    "② 40 mW/cm² = 0.040 W/cm² × 10⁴ cm²/m² = 400 W/m²",
    "③ 초점: 출력 그대로, 면적 1/5 → 20/0.10 = 200 mW/cm² (5배)",
    "④ 시간 평균 = 200 × 0.010 = 2.0 mW/cm²",
    "⑤ 검산: 집속은 세기만 바꾸고 출력은 그대로 ✓"
   ],
   "ans": "(a) 40 mW/cm² = 400 W/m² (b) 200 mW/cm² (c) 2.0 mW/cm²",
   "py": "import math\nP_mW = 20.0\nI_face = P_mW / 0.50\nI_face_Wm2 = I_face * 1e-3 * 1e4\nI_focus = P_mW / 0.10\nI_TA = I_focus * 0.010\nassert math.isclose(I_face, 40.0) and math.isclose(I_face_Wm2, 400.0)\nassert math.isclose(I_focus, 200.0) and math.isclose(I_TA, 2.0)\nprint(f'face {I_face:.0f} mW/cm^2 ({I_face_Wm2:.0f} W/m^2), focus {I_focus:.0f}, TA {I_TA:.1f} mW/cm^2')"
  },
  {
   "lvl": 2,
   "q": "변환자에 전기 일률 2.0 W가 들어가고 음향 출력이 0.50 W로 나온다(예시 값). ① 효율(%) ② 열로 바뀌는 일률 ③ 이 상태로 5.0분 동작할 때 생기는 열에너지는?",
   "steps": [
    "① 효율 = 0.50/2.0 = 0.25 → 25 %",
    "② 손실 = 2.0 − 0.50 = 1.5 W (에너지 보존)",
    "③ Q = 1.5 W × 300 s = 450 J",
    "④ 검산: 효율 < 100 %, 출력 + 손실 = 입력 ✓"
   ],
   "ans": "① 25 % ② 1.5 W ③ 450 J (4.5×10² J)",
   "py": "P_in, P_out, t = 2.0, 0.50, 5.0 * 60\neff = P_out / P_in\nloss = P_in - P_out\nQ = loss * t\nassert abs(eff - 0.25) < 1e-12 and abs(loss - 1.5) < 1e-12 and abs(Q - 450) < 1e-9\nprint(f'efficiency {eff*100:.0f} %, heat {loss:.1f} W, Q = {Q:.0f} J')"
  }
 ],
 "traps": [
  {
   "wrong": "마찰이 있는 비탈에서도 에너지 보존 법칙이 성립하므로 mgh = ½mv²로 바닥 속력을 구한다.",
   "why": "에너지 보존은 '전체' 에너지에 대한 것이다. 마찰은 역학적 에너지 일부를 열로 바꾸므로 역학적 에너지만의 식은 성립하지 않는다",
   "fix": "mgh + W_nc = ½mv² (W_nc < 0). 바닥 속력은 √(2gh)보다 작다"
  },
  {
   "wrong": "책상 위를 기준(h = 0)으로 잡을 때와 바닥을 기준으로 잡을 때 떨어지는 공의 착지 속력이 달라진다.",
   "why": "기준점에 따라 PE 값은 달라지지만 운동을 결정하는 것은 차이 ΔPE = mgΔh다. 처음과 끝 높이 차이는 기준과 무관",
   "fix": "어느 기준이든 ½mv² = mgΔh → 같은 속력",
   "py": "import math\ng, top, bottom = 9.8, 1.8, 0.0\nfor ref in (0.0, 0.8, 1.8):\n    v = math.sqrt(2 * g * ((top - ref) - (bottom - ref)))\n    print(f'ref {ref} m -> v = {v:.2f} m/s')\nassert math.isclose(math.sqrt(2 * g * top), 5.94, abs_tol=0.01)"
  },
  {
   "wrong": "초음파 빔을 집속하면 초점에 에너지가 더 많이 생기므로 변환자의 출력(W)이 커진다.",
   "why": "집속은 같은 출력을 더 좁은 면적으로 모을 뿐이다. 에너지가 새로 생기지 않는다(에너지 보존)",
   "fix": "출력 P 그대로, 세기 I = P/A만 면적에 반비례해 커진다"
  },
  {
   "wrong": "0.040 W/cm²를 SI로 바꾸면 1 cm = 0.01 m이므로 0.040 × 0.01 = 0.0004 W/m²이다.",
   "why": "면적 단위는 길이의 제곱으로 환산해야 하고, 방향도 거꾸로다. 1 m² = 10⁴ cm²이므로 W/cm² → W/m²는 10⁴을 곱한다",
   "fix": "0.040 W/cm² × 10⁴ cm²/m² = 400 W/m²",
   "py": "I_W_cm2 = 0.040\nI_W_m2 = I_W_cm2 * (100 ** 2)\nprint(f'{I_W_cm2} W/cm^2 = {I_W_m2:.0f} W/m^2')\nassert round(I_W_m2) == 400"
  },
  {
   "wrong": "A는 1,000 W 전동기, B는 500 W 전동기이므로 A가 언제나 더 많은 일을 한다.",
   "why": "일률은 일의 '빠르기'다. 한 일은 일률 × 시간이므로 B가 두 배 이상 오래 돌면 B가 더 많은 일을 한다",
   "fix": "W = P × t. 일률과 일(에너지)을 단위(W vs J)로 구분"
  }
 ],
 "essay": {
  "q": "역학적 에너지 보존이 성립하는 조건과 깨지는 경우를 설명하고, 일률·효율의 개념을 정리하라. 이를 바탕으로 초음파 변환자의 전기→음향 변환, 출력과 세기의 차이, 집속과 duty factor가 조직 노출에 미치는 의미를 논하라.",
  "intro": "에너지는 생기거나 사라지지 않고 형태만 바뀌지만, 그중 '역학적 에너지'는 보존력만 일할 때에만 일정하게 유지된다.",
  "body": [
   "중력·이상적 용수철 같은 conservative force는 위치에너지로 장부를 만들 수 있어 KE + PE가 보존된다. 그래서 마찰 없는 경로에서는 높이 차이만으로 속력 v = √(2gh)이 정해지고 질량·경로 모양과 무관하다.",
   "마찰·항력 같은 nonconservative force가 일을 하면 KE_i + PE_i + W_nc = KE_f + PE_f가 되고, 줄어든 역학적 에너지는 열이 된다. conservation of energy 자체는 여전히 성립한다.",
   "power는 에너지 전달의 빠르기 P = W/t이고, efficiency는 유용한 출력/입력으로 100 %를 넘을 수 없다. 변환자의 효율이 낮으면 나머지가 열이 되어 변환자를 데운다.",
   "intensity I = P/A는 같은 출력이 얼마나 좁은 면적에 모이는지를 나타내므로, 집속하면 출력은 그대로인데 초점의 세기가 커진다.",
   "펄스 초음파에서는 duty factor만큼만 소리를 내므로 시간 평균 세기 = 펄스 평균 세기 × duty factor다. 조직에 쌓이는 에너지는 세기 × 면적 × 시간이며 흡수되면 열이 된다."
  ],
  "concl": "결국 '에너지는 어디서 와서 어디로 가며, 얼마나 빨리, 얼마나 좁은 곳에 모이는가'라는 하나의 장부가 역학 문제와 초음파 안전 판단을 함께 설명한다.",
  "kw": [
   "conservative force",
   "mechanical energy",
   "W_nc",
   "thermal energy",
   "power",
   "efficiency",
   "intensity",
   "duty factor"
  ]
 },
 "rel": [
  "mc-work-energy",
  "wv-intensity-power",
  "ea-bioeffects-safety"
 ],
 "runs": [
  "ideal speed 15.3 m/s, measured 12.0 m/s\nmechanical energy lost to heat = 2736 J (39 %)",
  "A = 0.50 cm^2 -> I = 40 mW/cm^2 = 400 W/m^2\nA = 0.10 cm^2 -> I = 200 mW/cm^2 = 2000 W/m^2\ntemporal average at focus = 2.0 mW/cm^2"
 ]
},
{
 "id": "mc-momentum-collisions",
 "s": "mc",
 "area": "힘·에너지·운동량",
 "title": "운동량·충격량·충돌",
 "kw": [
  "momentum",
  "impulse",
  "impulse-momentum theorem",
  "conservation of momentum",
  "isolated system",
  "elastic collision",
  "inelastic collision",
  "perfectly inelastic"
 ],
 "cues": [
  [
   "충격량-운동량 정리(impulse-momentum theorem)는 무엇을 말하며, 에어백이 탑승자를 보호하는 원리를 이것으로 설명하라.",
   "알짜힘의 충격량 J = F_avg·Δt가 운동량 변화 Δp와 같다는 정리다. 탑승자를 멈추는 데 필요한 Δp는 정해져 있으므로, 에어백은 충격량을 줄이는 것이 아니라 멈추는 시간 Δt를 늘려 평균 힘을 줄인다."
  ],
  [
   "운동량 보존(conservation of momentum)이 성립하는 조건은 무엇이며, 충돌 문제에서 왜 외력(마찰·중력)을 무시해도 되나?",
   "계에 작용하는 외력의 합(정확히는 외력의 충격량)이 0이면 계의 총 운동량이 보존된다. 충돌은 매우 짧은 시간에 큰 내력이 작용하므로 그 순간 마찰 같은 외력의 충격량은 상대적으로 무시할 만하다."
  ],
  [
   "충돌을 탄성(elastic)·비탄성(inelastic)으로 나누는 기준은 무엇이며, 각각 무엇이 보존되나?",
   "운동에너지가 보존되는지가 기준이다. 외력이 없으면 모든 충돌에서 운동량은 보존되지만, 운동에너지는 탄성 충돌에서만 보존된다. 비탄성 충돌에서는 운동에너지 일부가 열·소리·변형으로 바뀌며, 두 물체가 붙어서 움직이는 완전 비탄성 충돌에서 손실이 최대다."
  ],
  [
   "충돌 문제를 만나면 에너지 보존과 운동량 보존 중 무엇을 먼저 쓰나? 판단 기준을 말하라.",
   "충돌 '순간'에는 운동량 보존을 먼저 쓴다. 운동량은 외력만 없으면 늘 보존되지만 운동에너지는 탄성 충돌이라고 주어졌을 때만 쓸 수 있다. 충돌 전후의 오르내림(예: 충돌 후 올라가는 진자)처럼 충돌이 아닌 구간에서는 에너지 보존을 쓴다."
  ],
  [
   "공이 벽에 붙어 버리는 경우와 같은 속력으로 튕겨 나오는 경우, 벽이 공에 준 충격량은 어떻게 다른가?",
   "붙으면 Δp = 0 − mv = −mv, 같은 속력으로 튕기면 Δp = −mv − mv = −2mv이다. 튕겨 나오는 경우 운동량 변화가 2배이므로 같은 접촉 시간이면 벽이 받는 평균 힘도 2배다."
  ],
  [
   "초음파 빔이 흡수될 때와 반사될 때 표적이 받는 음향 방사력은 어떻게 다르며, 그 이유는?",
   "빔은 출력 P에 비례하는 운동량을 초당 나르며(속력 c), 완전히 흡수되면 F = P/c, 완전히 반사되면 운동량이 뒤집혀 F = 2P/c가 된다. 벽에 붙는 공과 튕기는 공의 충격량 차이와 같은 원리다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **운동량(momentum)** p = m·v. **벡터**다(방향 = 속도 방향). 단위 kg·m/s.\n- **충격량(impulse)** J = F_avg·Δt = **F–t 그래프 넓이**. 단위 N·s (= kg·m/s).\n- **충격량-운동량 정리**: J = Δp. (제2법칙의 다른 모습: F = Δp/Δt)\n- **운동량 보존**: 외력의 합이 0인 계(isolated system)에서 총 운동량 일정 — **모든 충돌**에서 성립(충돌 순간).\n- **운동에너지**는 탄성 충돌에서만 보존. 완전 비탄성(붙음)에서 손실 최대.\n\n## 2. 원리 (모델과 직관)\n운동량은 \"멈추기 얼마나 어려운가\"의 양이다. 같은 속력이면 트럭이, 같은 질량이면 빠른 쪽이 멈추기 어렵다. 멈추려면 정해진 Δp를 없애야 하고, 그 Δp를 **얼마나 긴 시간에 나눠 주느냐**가 힘의 크기를 정한다.\n\n제3법칙 때문에 두 물체가 충돌하는 동안 서로 주고받는 힘은 매 순간 크기가 같고 방향이 반대이며 작용 시간도 같다. 그래서 두 물체가 받는 충격량은 크기가 같고 방향이 반대 → 한쪽이 얻은 운동량만큼 다른 쪽이 잃는다 → **총 운동량 보존**. 운동량 보존은 제3법칙의 결과다.\n\n### 충돌의 종류\n| 종류 | 운동량 | 운동에너지 | 예 |\n|---|---|---|---|\n| 탄성(elastic) | 보존 | 보존 | 당구공(근사), 기체 분자 충돌 |\n| 비탄성(inelastic) | 보존 | 일부 손실 | 대부분의 실제 충돌, 튀는 공 |\n| 완전 비탄성(perfectly inelastic) | 보존 | 최대 손실(함께 움직임) | 붙어 버리는 차, 진흙 덩어리 |\n\n### 무엇이 무엇을 결정하나\n| 결과 | 결정하는 것 | 결정하지 않는 것 |\n|---|---|---|\n| 충격량 J | 운동량 변화 Δp (처음·나중 속도) | 멈추는 데 걸린 시간 |\n| 평균 충격력 F_avg | Δp와 접촉 시간 Δt | — (Δt가 길수록 작아짐) |\n| 충돌 후 공통 속도(붙음) | 총 운동량과 총 질량 | 충돌의 세부 과정 |\n| 충돌로 잃는 KE | 충돌 종류(탄성도) | 운동량 보존 여부(늘 보존) |\n\n- **안전장치의 원리**: 에어백, 헬멧 완충재, 고관절 보호대, 착지할 때 무릎 굽히기 — 모두 Δp는 그대로 두고 **Δt를 늘려 F를 줄인다**.\n- **같은 질량 탄성 충돌**: 정지한 같은 질량 공을 정면으로 치면 속도를 '교환'한다(뉴턴의 요람).\n- **반동(recoil)**: 처음 총 운동량이 0이면(정지한 총과 총알) 발사 뒤에도 총합은 0이다. 총알이 앞으로 가면 총은 뒤로 가고, 질량이 큰 총의 속력은 작다: m_총·v_총 = −m_탄·v_탄. 로켓 추진도 같은 원리다.\n- **2차원 충돌**: 운동량이 벡터이므로 x, y 성분을 각각 보존한다. 비스듬히 부딪히는 문제는 축별로 식을 두 개 세운다.\n- **부호가 생명**: 1차원에서는 방향을 + / − 로. 튕겨 나오는 공의 Δp는 m(−v) − m(v) = −2mv.\n\n## 3. 문제 푸는 절차\n~~~text\n① 계를 정한다 (충돌하는 물체들 전부)\n② + 방향을 정하고 모든 속도에 부호를 붙인다\n③ 충돌 '직전'과 '직후'를 고른다\n④ Σ m·v (전) = Σ m·v (후)\n⑤ 탄성이라고 주어졌을 때만: Σ ½m·v² (전) = Σ ½m·v² (후) 추가\n⑥ 힘을 물으면: F_avg = Δp / Δt (한 물체만 보고)\n⑦ 검산: 붙은 뒤 속도는 두 처음 속도 사이? KE 후 ≤ KE 전?\n~~~\n\n## 4. 파이썬으로 계산·검산\n70.0 kg 탑승자가 15.0 m/s에서 멈출 때, 멈추는 시간에 따른 평균 힘. Δp는 같고 힘만 달라지는지 본다.\n~~~python\nimport math\nm, v = 70.0, 15.0\ndp = m * (0 - v)                       # kg m/s\nfor dt in (0.010, 0.100, 0.500):\n    F = dp / dt\n    print(f'dt = {dt:5.3f} s -> F_avg = {abs(F):8.0f} N ({abs(F)/(m*9.8):5.1f} x body weight)')\nassert math.isclose(dp / 0.100 / (dp / 0.500), 5.0)\n~~~\n1차원 충돌: 완전 비탄성과 탄성에서 운동량·운동에너지를 함께 장부에 적어 본다.\n~~~python\nimport math\ndef ke(m, v): return 0.5 * m * v * v\nm1, v1, m2, v2 = 1500.0, 20.0, 1000.0, 0.0\nvf = (m1 * v1 + m2 * v2) / (m1 + m2)                  # perfectly inelastic\nprint(f'stick: vf = {vf:.1f} m/s, KE lost = {(1 - ke(m1+m2, vf)/(ke(m1, v1)+ke(m2, v2)))*100:.0f} %')\na1 = (m1 - m2) / (m1 + m2) * v1                         # elastic, m2 at rest\na2 = 2 * m1 / (m1 + m2) * v1\nprint(f'elastic: v1 = {a1:.1f} m/s, v2 = {a2:.1f} m/s')\nassert math.isclose(m1 * v1, m1 * a1 + m2 * a2)\nassert math.isclose(ke(m1, v1), ke(m1, a1) + ke(m2, a2))\nassert math.isclose(vf, 12.0)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"충돌에서는 운동량과 운동에너지가 모두 보존\"**: 운동에너지는 탄성 충돌일 때만.\n- **\"에어백은 충격량을 줄인다\"**: 충격량(= Δp)은 같다. 시간이 늘어 **힘**이 준다.\n- **\"트럭과 승용차가 부딪히면 트럭이 받는 힘이 작다\"**: 힘의 크기는 같다(제3법칙). 질량이 작은 쪽의 가속도(속도 변화)가 클 뿐이다.\n- **부호 누락**: 반대 방향 운동량을 그냥 더하거나, 튕기는 경우 Δp를 0으로 계산.\n- **보존을 잘못된 구간에 적용**: 충돌 후 미끄러지며 마찰로 멈추는 구간에는 운동량 보존을 쓸 수 없다(외력 마찰이 오래 작용).\n\n## 6. 초음파로 가는 다리\n- 파동은 운동량도 나른다. 출력 P인 빔은 초당 P/c 만큼의 운동량을 나른다(c는 그 매질의 음속). 완전히 흡수되면 힘 **F = P/c**, 완전히 반사되면 **F = 2P/c** — 붙는 공과 튕기는 공의 충격량 차이와 똑같다.\n- 이 힘은 아주 작지만 측정 가능해서, 물속 표적에 걸리는 방사력을 재어 변환자의 음향 출력을 구하는 방법(radiation force balance)의 원리가 된다. 조직을 짧게 '밀어' 탄성을 보는 기법(ARFI 엘라스토그래피)도 같은 원리다. 세부 장비·규격은 다리 수준으로만.\n\n> 메타인지 포인트: 충돌 문제에서 운동에너지 식부터 세웠다면 판단이 뒤집힌 것이다. \"외력이 무시되는 순간인가? → 운동량\", \"탄성이라고 주어졌나? → 그때만 KE\"를 말로 먼저 결정했는지, 그리고 모든 속도에 부호를 붙였는지로 스스로 점검하라.",
 "sum": "운동량(momentum) p = mv는 벡터이고, 충격량 J = F_avg·Δt가 운동량 변화와 같다(impulse-momentum theorem) — 에어백은 Δp가 아니라 Δt를 늘려 힘을 줄인다. 외력이 무시되는 충돌 순간에는 언제나 운동량이 보존되지만, 운동에너지는 탄성 충돌에서만 보존되고 완전 비탄성 충돌에서 손실이 가장 크다.",
 "terms": [
  {
   "en": "momentum",
   "ko": "운동량",
   "d": "p = mv. 벡터, 단위 kg·m/s"
  },
  {
   "en": "impulse",
   "ko": "충격량",
   "d": "J = F_avg·Δt = Δp. 단위 N·s. 'area under the force–time graph'"
  },
  {
   "en": "impulse-momentum theorem",
   "ko": "충격량-운동량 정리",
   "d": "J = Δp. 안전장치 문제의 핵심"
  },
  {
   "en": "conservation of momentum",
   "ko": "운동량 보존",
   "d": "외력 합이 0이면 총 운동량 일정"
  },
  {
   "en": "isolated system",
   "ko": "고립계",
   "d": "외력의 합(충격량)이 0인 계"
  },
  {
   "en": "elastic collision",
   "ko": "탄성 충돌",
   "d": "운동량·운동에너지 모두 보존"
  },
  {
   "en": "inelastic collision",
   "ko": "비탄성 충돌",
   "d": "운동량 보존, 운동에너지 일부 손실"
  },
  {
   "en": "perfectly (completely) inelastic collision",
   "ko": "완전 비탄성 충돌",
   "d": "충돌 후 함께 움직임. 'the cars stick together'"
  },
  {
   "en": "recoil",
   "ko": "반동",
   "d": "총 운동량 0에서 출발해 서로 반대로 움직이는 현상(총 발사 등)"
  },
  {
   "en": "radiation force",
   "ko": "방사력",
   "d": "흡수 시 F = P/c, 반사 시 2P/c. 초음파 출력 측정 원리"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 0.145 kg baseball moves at 40.0 m/s toward home plate. What is the magnitude of its momentum? Include units.",
   "steps": [
    "① p = m·v",
    "② p = 0.145 × 40.0 = 5.80 kg·m/s"
   ],
   "ans": "5.80 kg·m/s",
   "py": "p = 0.145 * 40.0\nassert round(p, 2) == 5.80\nprint(f'p = {p:.2f} kg m/s')"
  },
  {
   "lvl": 2,
   "q": "A 70.0 kg occupant moving at 15.0 m/s is brought to rest in a crash. Find the average force on the occupant if the stop takes (a) 0.100 s against a rigid dashboard and (b) 0.500 s with an airbag. (c) Compare the impulses in the two cases.",
   "steps": [
    "① Δp = m(0 − v) = 70.0 × (−15.0) = −1050 kg·m/s (두 경우 같음)",
    "② (a) F = Δp/Δt = 1050/0.100 = 1.05×10⁴ N",
    "③ (b) F = 1050/0.500 = 2.10×10³ N",
    "④ (c) 충격량은 둘 다 1050 N·s로 같고, 시간이 5배 → 힘 1/5"
   ],
   "ans": "(a) 1.05×10⁴ N (b) 2.10×10³ N (c) 충격량은 같음(1.05×10³ N·s)",
   "py": "m, v = 70.0, 15.0\ndp = m * v\nFa, Fb = dp / 0.100, dp / 0.500\nassert round(Fa) == 10500 and round(Fb) == 2100 and abs(Fa / Fb - 5) < 1e-9\nprint(f'impulse {dp:.0f} N s, dash {Fa:.3e} N, airbag {Fb:.3e} N')"
  },
  {
   "lvl": 2,
   "q": "A 1500 kg car moving at 20.0 m/s rear-ends a stationary 1000 kg car, and the two lock bumpers and move together. (a) Find their common velocity just after the collision. (b) What fraction of the initial kinetic energy is lost?",
   "steps": [
    "① 운동량 보존: 1500 × 20.0 + 0 = 2500 × v_f",
    "② v_f = 30000/2500 = 12.0 m/s",
    "③ KE_i = ½ × 1500 × 20.0² = 3.00×10⁵ J",
    "④ KE_f = ½ × 2500 × 12.0² = 1.80×10⁵ J",
    "⑤ 손실 비율 = (3.00 − 1.80)/3.00 = 0.400 → 40 %"
   ],
   "ans": "(a) 12.0 m/s (원래 방향) (b) 40.0 % 손실",
   "py": "m1, v1, m2 = 1500.0, 20.0, 1000.0\nvf = m1 * v1 / (m1 + m2)\nki, kf = 0.5 * m1 * v1**2, 0.5 * (m1 + m2) * vf**2\nfrac = (ki - kf) / ki\nassert abs(vf - 12.0) < 1e-9 and abs(frac - 0.40) < 1e-12\nprint(f'vf = {vf:.1f} m/s, KE lost = {frac*100:.1f} %')"
  },
  {
   "lvl": 1,
   "q": "Two identical balls hit a wall with the same speed v. Ball A sticks to the wall; ball B bounces straight back with the same speed v. What is the ratio of the impulse on B to the impulse on A? If the contact times are equal, what is the ratio of average forces?",
   "steps": [
    "① A: Δp = 0 − mv = −mv",
    "② B: Δp = (−mv) − mv = −2mv",
    "③ 비율 = 2, 같은 Δt면 평균 힘도 2배"
   ],
   "ans": "충격량 2배, 평균 힘 2배",
   "py": "m, v = 0.5, 3.0\ndpA = 0 - m * v\ndpB = (-m * v) - m * v\nassert dpB / dpA == 2.0\nprint('impulse ratio B/A =', dpB / dpA)"
  },
  {
   "lvl": 3,
   "q": "A 0.30 kg cart moving at 2.0 m/s makes a head-on elastic collision with a 0.10 kg cart at rest on a level frictionless track. Find both final velocities and verify that momentum and kinetic energy are both conserved.",
   "steps": [
    "① 탄성·정지 표적 공식: v₁' = (m₁ − m₂)/(m₁ + m₂)·v₁ = (0.20/0.40) × 2.0 = 1.0 m/s",
    "② v₂' = 2m₁/(m₁ + m₂)·v₁ = (0.60/0.40) × 2.0 = 3.0 m/s",
    "③ 운동량: 0.30 × 2.0 = 0.60 → 0.30 × 1.0 + 0.10 × 3.0 = 0.60 ✓",
    "④ KE: ½ × 0.30 × 4.0 = 0.60 J → 0.15 + 0.45 = 0.60 J ✓",
    "⑤ 무거운 쪽이 가벼운 쪽을 치면 둘 다 앞으로, 가벼운 쪽이 더 빠름"
   ],
   "ans": "0.30 kg 수레 1.0 m/s, 0.10 kg 수레 3.0 m/s (둘 다 원래 방향)",
   "py": "import math\nm1, m2, v = 0.30, 0.10, 2.0\na1 = (m1 - m2) / (m1 + m2) * v\na2 = 2 * m1 / (m1 + m2) * v\nassert math.isclose(a1, 1.0) and math.isclose(a2, 3.0)\nassert math.isclose(m1 * v, m1 * a1 + m2 * a2)\nassert math.isclose(0.5 * m1 * v**2, 0.5 * m1 * a1**2 + 0.5 * m2 * a2**2)\nprint(f'v1 = {a1:.1f} m/s, v2 = {a2:.1f} m/s')"
  },
  {
   "lvl": 3,
   "q": "초음파 출력 측정 예시: 음향 출력 0.50 W(예시 값)인 빔이 물속 표적에 수직으로 들어간다. 물의 음속을 예시로 1,500 m/s로 둔다. ① 표적이 빔을 완전히 흡수할 때와 ② 완전히 반사할 때의 방사력을 구하고, ③ ①의 힘이 몇 mg짜리 물체의 무게와 같은지 구하라. (유효숫자 2자리)",
   "steps": [
    "① 빔이 초당 나르는 운동량 = P/c",
    "② 흡수: F = P/c = 0.50/1500 = 3.3×10⁻⁴ N",
    "③ 반사: 운동량이 뒤집힘 → F = 2P/c = 6.7×10⁻⁴ N",
    "④ m = F/g = 3.33×10⁻⁴/9.8 = 3.4×10⁻⁵ kg = 34 mg",
    "⑤ 감각: 0.5 W 빔의 힘은 수십 mg 무게 수준 — 작지만 정밀 저울로 잴 수 있음"
   ],
   "ans": "① 약 3.3×10⁻⁴ N ② 약 6.7×10⁻⁴ N ③ 약 34 mg의 무게",
   "py": "import math\nP, c, g = 0.50, 1500.0, 9.8\nF_abs = P / c\nF_ref = 2 * P / c\nm_mg = F_abs / g * 1e6\nassert math.isclose(F_abs, 3.33e-4, rel_tol=0.01) and math.isclose(F_ref / F_abs, 2.0)\nassert round(m_mg) == 34\nprint(f'absorb {F_abs:.2e} N, reflect {F_ref:.2e} N, equals weight of {m_mg:.0f} mg')"
  }
 ],
 "traps": [
  {
   "wrong": "두 물체가 충돌하면 운동량과 운동에너지가 모두 보존되므로, 붙어 버린 차 문제에서 ½m₁v₁² = ½(m₁ + m₂)v_f²로 v_f를 구한다.",
   "why": "완전 비탄성 충돌에서는 운동에너지가 보존되지 않는다(찌그러짐·열·소리). 이 식으로 구한 v_f는 운동량 보존과 모순된다",
   "fix": "m₁v₁ = (m₁ + m₂)v_f만 사용. 1500 kg·20.0 m/s + 정지 1000 kg → 12.0 m/s (KE 40 % 손실)",
   "py": "import math\nm1, v1, m2 = 1500.0, 20.0, 1000.0\nwrong = math.sqrt(m1 * v1**2 / (m1 + m2))\nright = m1 * v1 / (m1 + m2)\nprint(f'wrong {wrong:.1f} m/s, right {right:.1f} m/s')\nassert not math.isclose(wrong, right)"
  },
  {
   "wrong": "에어백은 충돌 때 탑승자가 받는 충격량을 줄여서 부상을 막는다.",
   "why": "탑승자가 15 m/s에서 0이 되어야 하는 한 Δp(= 충격량)는 에어백이 있든 없든 같다",
   "fix": "J = F·Δt = Δp 고정 → 에어백은 Δt를 늘려 평균 힘 F를 줄인다"
  },
  {
   "wrong": "대형 트럭과 소형차가 정면충돌하면 트럭은 소형차보다 훨씬 작은 힘을 받는다. 그래서 트럭이 덜 부서진다.",
   "why": "충돌 중 서로 주는 힘은 제3법칙에 따라 매 순간 크기가 같다. 차이는 질량이 작은 소형차의 가속도(속도 변화)가 크다는 것",
   "fix": "F 같음, a = F/m → 소형차 탑승자가 훨씬 큰 감속을 겪는다"
  },
  {
   "wrong": "오른쪽으로 3.0 m/s인 2.0 kg 공과 왼쪽으로 3.0 m/s인 2.0 kg 공의 총 운동량은 6 + 6 = 12 kg·m/s다.",
   "why": "운동량은 벡터다. 1차원에서는 방향을 부호로 나타내야 한다",
   "fix": "2.0 × (+3.0) + 2.0 × (−3.0) = 0 kg·m/s. 붙으면 함께 정지",
   "py": "p = 2.0 * 3.0 + 2.0 * (-3.0)\nprint('total p =', p)\nassert p == 0"
  },
  {
   "wrong": "공이 벽에서 같은 속력으로 튕겨 나오면 속력이 그대로이니 운동량 변화는 0이고 벽은 공에 충격량을 주지 않았다.",
   "why": "속력은 같아도 속도의 방향이 뒤집혔다. Δp = m(−v) − m(v) = −2mv",
   "fix": "충격량 크기 2mv — 붙는 경우(mv)의 2배. 초음파 반사체의 방사력이 흡수체의 2배인 것과 같은 이치"
  }
 ],
 "essay": {
  "q": "충격량-운동량 정리와 운동량 보존이 뉴턴의 제2·제3법칙에서 어떻게 나오는지 설명하고, 탄성·비탄성 충돌에서 무엇이 보존되는지 비교하라. 안전장치(에어백·헬멧)의 원리와 초음파의 음향 방사력(흡수 vs 반사)을 같은 틀로 논하라.",
  "intro": "운동량 p = mv는 '멈추기 어려운 정도'를 나타내는 벡터량이며, 그 변화와 보존은 뉴턴 법칙을 시간에 대해 누적한 다른 표현이다.",
  "body": [
   "제2법칙을 F = Δp/Δt로 쓰면 바로 impulse-momentum theorem J = F_avg·Δt = Δp가 된다. 운동량 변화가 정해져 있을 때 시간을 늘리면 평균 힘이 줄어든다.",
   "에어백·헬멧·고관절 보호대는 탑승자나 몸이 멈추는 데 필요한 Δp를 바꾸지 않고 Δt를 늘려 힘을 줄이는 장치다.",
   "제3법칙에 따라 충돌하는 두 물체는 같은 시간 동안 크기가 같고 방향이 반대인 힘을 주고받으므로, 받는 충격량이 서로 상쇄되어 isolated system의 총 운동량이 보존된다.",
   "운동량은 모든 충돌에서 보존되지만 운동에너지는 elastic collision에서만 보존된다. perfectly inelastic collision에서는 함께 움직이며 운동에너지 손실이 가장 크다.",
   "파동도 운동량을 나르므로 출력 P인 초음파 빔이 완전히 흡수되면 F = P/c, 완전히 반사되면 F = 2P/c의 radiation force가 생긴다. 벽에 붙는 공과 튕기는 공의 충격량이 mv와 2mv로 다른 것과 같은 원리다."
  ],
  "concl": "충돌과 충격의 문제는 '외력이 무시되는 순간인가(운동량 보존)', '운동에너지가 보존된다고 주어졌나', '힘을 줄이려면 Δt를 어떻게 늘리나'라는 세 판단으로 정리된다.",
  "kw": [
   "momentum",
   "impulse",
   "impulse-momentum theorem",
   "conservation of momentum",
   "elastic",
   "perfectly inelastic",
   "Δt",
   "radiation force"
  ]
 },
 "rel": [
  "mc-newton-laws",
  "mc-work-energy",
  "ea-bioeffects-safety"
 ],
 "runs": [
  "dt = 0.010 s -> F_avg =   105000 N (153.1 x body weight)\ndt = 0.100 s -> F_avg =    10500 N ( 15.3 x body weight)\ndt = 0.500 s -> F_avg =     2100 N (  3.1 x body weight)",
  "stick: vf = 12.0 m/s, KE lost = 40 %\nelastic: v1 = 4.0 m/s, v2 = 24.0 m/s"
 ]
}
);
