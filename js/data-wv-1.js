/* 일반물리 코넬 노트 데이터 (wv1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "wv-shm",
 "s": "wv",
 "area": "진동",
 "title": "단순조화운동: 용수철 진동",
 "kw": [
  "simple harmonic motion",
  "restoring force",
  "Hooke's law",
  "spring constant",
  "amplitude",
  "period",
  "angular frequency",
  "phase"
 ],
 "cues": [
  [
   "복원력이 F = −kx 꼴이면 왜 운동이 사인(cosine) 모양이 되고, 주기가 진폭과 무관한가?",
   "가속도 a = −(k/m)x가 변위에 정비례하고 방향이 반대라서, 자기 이계도함수가 자기 자신의 음수배인 함수(사인·코사인)만 해가 된다. 진폭을 2배로 하면 이동 거리도 2배지만 복원력도 2배라 속력도 2배가 되어, 한 바퀴 시간은 그대로다. 그래서 주기는 m과 k만으로 정해진다."
  ],
  [
   "T = 2π√(m/k)에서 질량 m과 용수철 상수 k는 각각 무엇을 결정하는가?",
   "m은 관성(얼마나 가속되기 싫어하나), k는 복원의 세기(얼마나 세게 되돌리나)다. 무거우면 느리게(주기 증가), 단단하면 빠르게(주기 감소) 진동하며, 둘 다 제곱근으로 들어가므로 4배가 되어야 주기가 2배 바뀐다."
  ],
  [
   "단순조화운동(simple harmonic motion) 공식이 성립하는 조건은 무엇인가? 문제를 보고 무엇을 먼저 확인해야 하나?",
   "복원력이 평형점에서의 변위에 정비례(선형)해야 한다. 즉 용수철의 탄성 한계 안(Hooke's law 구간), 마찰·공기저항 무시, 용수철 질량 무시가 전제다. 이 조건이 깨지면(큰 변형, 감쇠) 주기·에너지 공식이 근사가 된다."
  ],
  [
   "문제에서 \"maximum speed\"를 묻는다. 운동학 공식과 에너지 중 무엇을 먼저 쓰는가?",
   "에너지 보존이나 v_max = Aω를 먼저 쓴다. 가속도가 일정하지 않으므로 등가속도 공식(v² = v₀² + 2aΔx)은 쓸 수 없다. 최대 속력은 평형점에서 나오고 ½kA² = ½mv_max²에서 v_max = A√(k/m) = Aω다."
  ],
  [
   "진동 한 주기에서 위치·속도·가속도의 위상 관계를 말하라.",
   "양 끝(turning point)에서 |x| 최대, v = 0, |a| 최대(변위와 반대 방향). 평형점에서 x = 0, |v| 최대, a = 0. 속도는 위치보다 1/4 주기(90°) 앞서고, 가속도는 위치와 정반대(180°) 위상이다."
  ],
  [
   "초음파 변환자의 압전 소자나 조직 입자의 움직임은 SHM 모델과 어떻게 연결되나?",
   "조직의 각 입자는 제자리에서 작은 진폭으로 앞뒤 진동하는 진동자로 볼 수 있고, 그 진동이 이웃에 전해지는 것이 파동이다. 입자의 진동 속도(Aω)와 파동이 퍼지는 속력(약 1540 m/s)은 전혀 다른 양이다. 압전 소자도 전압에 의해 두께 방향으로 진동하는 진동자다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **단순조화운동(simple harmonic motion, SHM)**: 복원력(restoring force)이 평형점으로부터의 변위에 비례하고 방향이 반대인 운동. F = −kx (Hooke's law).\n- 해: x(t) = A cos(ωt + φ). A는 진폭(amplitude), ω = √(k/m)는 각진동수(angular frequency, rad/s), φ는 처음 위상(phase).\n- 주기 T = 2π√(m/k), 진동수 f = 1/T = ω/(2π). **진폭과 무관**(isochronous).\n- 최대값: v_max = Aω, a_max = Aω². 에너지 E = ½kA² (진폭 제곱에 비례).\n- 진동은 이후 파동·소리·초음파의 \"부품\"이다. 파동은 진동자들이 줄지어 이웃을 밀어 주는 현상이다.\n\n## 2. 원리 (모델과 직관)\n### 왜 사인 모양인가\n뉴턴 제2법칙(Newton's second law)에 F = −kx를 넣으면 a = −(k/m)x = −ω²x. \"가속도가 변위의 음수배\"라는 조건을 만족하는 함수는 사인·코사인뿐이다. 원운동을 옆에서 보면(그림자) 정확히 이 운동이 된다는 것이 Physics Classroom·OpenStax에서 자주 쓰는 직관이다. 원 위의 점이 각속도 ω로 돌면 그림자의 주기가 2π/ω다.\n\n### 왜 주기가 진폭과 무관한가\n진폭을 2배로 늘리면 가야 할 거리도 2배지만, 매 위치에서 받는 복원력도 2배라 모든 속도·가속도가 2배가 된다. 거리와 속력이 같이 2배이므로 시간은 그대로다. 이것이 **선형 복원력**의 핵심 결과다. 복원력이 x에 비례하지 않으면(예: 큰 각의 진자) 주기가 진폭에 따라 조금씩 변한다 — 상세는 \"진자와 단순조화운동의 에너지\" 주제.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 메모 |\n|---|---|---|\n| 주기 T, 진동수 f | m, k (계의 성질) | 진폭·처음 위치와 무관 |\n| 진폭 A | 처음 조건(얼마나 당겼나, 얼마나 쳤나) | 에너지 E = ½kA² 결정 |\n| 위상 φ | 시계를 언제 켰나(t = 0 정의) | 물리 결과에 영향 없음 |\n| v_max | A와 ω | Aω |\n| a_max | A와 ω² | Aω² — 진동수에 제곱으로 민감 |\n\n### 위상 관계\n| 위치 | x | v | a | 에너지 |\n|---|---|---|---|---|\n| 오른쪽 끝 (x = +A) | +A | 0 | −Aω² (최대, 왼쪽) | 모두 탄성 위치에너지 |\n| 평형점 (x = 0) | 0 | ±Aω (최대) | 0 | 모두 운동에너지 |\n| 왼쪽 끝 (x = −A) | −A | 0 | +Aω² (최대, 오른쪽) | 모두 탄성 위치에너지 |\n\n### 수직 용수철\n매단 용수철에서는 중력이 평형점을 아래로 Δy = mg/k 만큼 옮길 뿐, 주기는 그대로 2π√(m/k)이다. 새 평형점을 기준으로 재면 순 복원력이 여전히 −ky 꼴이기 때문이다. 재미있는 결과: k = mg/Δy를 넣으면 T = 2π√(Δy/g). 늘어난 길이만 재도 주기를 예측할 수 있다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: T·f(계의 성질)? v·a(특정 위치)? 최대값?\n② 계의 성질 먼저: ω = √(k/m), T = 2π/ω\n③ 최대값: v_max = Aω, a_max = Aω²\n④ 특정 위치 x에서 속력: 에너지 ½kA² = ½kx² + ½mv² → v = ω√(A² − x²)\n⑤ 검산: 단위(√(kg/(N/m)) = s), 극한(k → ∞면 T → 0), 비례(m 4배 → T 2배)\n~~~\n단위 함정: k는 N/m, 진폭이 cm로 주어지면 m로 바꾼다. ω(rad/s)와 f(Hz)를 섞지 않는다: ω = 2πf.\n\n## 4. 파이썬으로 계산·검산\n작은 시간 간격으로 F = −kx를 직접 적분(오일러-크로머법)해 주기를 재고, 공식 2π√(m/k)와 비교한다. 진폭을 바꿔도 주기가 같은지 확인한다.\n~~~python\nimport math\n\ndef period_sim(m, k, A, dt=1e-5):\n    x, v, t = A, 0.0, 0.0\n    crossings = []\n    while len(crossings) < 3:\n        v += -(k / m) * x * dt   # 속도 먼저 갱신 (Euler-Cromer)\n        x_new = x + v * dt\n        if x > 0 >= x_new or x < 0 <= x_new:\n            crossings.append(t)\n        x, t = x_new, t + dt\n    return crossings[2] - crossings[0]   # 같은 방향 통과 두 번 = 한 주기\n\nm_kg, k_Nm = 0.50, 200.0\nT_formula = 2 * math.pi * math.sqrt(m_kg / k_Nm)\nfor A_m in (0.01, 0.05, 0.20):\n    T_sim = period_sim(m_kg, k_Nm, A_m)\n    print(f'A = {A_m:.2f} m -> T_sim = {T_sim:.4f} s')\n    assert math.isclose(T_sim, T_formula, rel_tol=1e-3)\nprint(f'공식 T = {T_formula:.4f} s (진폭과 무관)')\n~~~\n최대 속도·가속도가 진동수에 어떻게 민감한지 비교한다.\n~~~python\nimport math\nA_m = 0.040\nfor f_Hz in (2.0, 4.0):\n    w = 2 * math.pi * f_Hz\n    print(f'f = {f_Hz} Hz: v_max = {A_m*w:.3f} m/s, a_max = {A_m*w**2:.2f} m/s^2')\n# 진동수 2배 -> v_max 2배, a_max 4배\nr_v = (A_m * 2 * math.pi * 4.0) / (A_m * 2 * math.pi * 2.0)\nr_a = (A_m * (2 * math.pi * 4.0) ** 2) / (A_m * (2 * math.pi * 2.0) ** 2)\nassert math.isclose(r_v, 2.0) and math.isclose(r_a, 4.0)\nprint('f 2배 -> v_max', r_v, '배, a_max', r_a, '배')\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"진폭이 크면 멀리 가니까 주기가 길다\"** — 속력도 같은 비율로 커져 주기는 같다(선형 복원력일 때).\n- **\"평형점에서 가속도가 최대\"** — 속도가 최대인 곳은 힘이 0인 곳이다. 가속도는 양 끝에서 최대.\n- **\"끝점에서 멈췄으니 힘도 0\"** — 속도 0과 힘 0은 다르다. 끝점에서 힘(복원력)이 가장 크다.\n- **ω와 f 혼동** — T = 1/f이지 1/ω가 아니다. 2π 누락은 WebAssign 오답의 단골.\n- **등가속도 공식 사용** — SHM은 가속도가 계속 변한다. v² = v₀² + 2aΔx는 쓸 수 없다.\n- **수직 용수철에서 중력 때문에 주기가 변한다** — 평형점만 내려가고 주기는 같다.\n\n## 6. 초음파로 가는 다리\n- 조직 속 입자 하나하나는 제자리 진동자, 이것들이 이어져 종파(longitudinal wave)를 만든다. **입자 속도(particle velocity)**는 Aω로 작고, **파동 속력**은 매질이 정하는 약 1540 m/s다 — SPI 문제에서 둘을 섞지 말 것.\n- a_max = Aω²라서 MHz 진동에서는 아주 작은 진폭(나노미터 수준, 예시 값)이라도 가속도가 매우 크다. 진동수에 제곱으로 민감하다는 감각을 기억하자.\n- 압전 소자(piezoelectric element)는 고유진동수를 가진 진동자다. 울림을 얼마나 빨리 멈추게 하느냐가 펄스 길이와 분해능을 정한다 — 상세는 \"감쇠·강제 진동·공명\" 주제.\n\n> 메타인지 포인트: \"주기는 무엇에 의존하나?\"라고 스스로 물었을 때 진폭이 떠오르면 아직 모델이 아니라 경험으로 답하는 중이다. 비율 질문(m 4배, A 2배, f 2배)에 각 양이 몇 배가 되는지 표로 즉답할 수 있는지 점검하라.",
 "sum": "단순조화운동(SHM)은 복원력이 변위에 비례하고 반대 방향(F = −kx)인 진동으로, 해는 x = A cos(ωt + φ)이고 주기 T = 2π√(m/k)는 진폭과 무관하다. 평형점에서 속력 최대(Aω)·가속도 0, 끝점에서 속력 0·가속도 최대(Aω²)이며, 에너지는 ½kA²로 진폭 제곱에 비례한다.",
 "terms": [
  {
   "en": "simple harmonic motion (SHM)",
   "ko": "단순조화운동",
   "d": "복원력이 변위에 비례하는 진동. 사인·코사인 모양의 운동"
  },
  {
   "en": "restoring force",
   "ko": "복원력",
   "d": "평형점 쪽으로 되돌리는 힘. 용수철에서는 F = −kx"
  },
  {
   "en": "Hooke's law",
   "ko": "훅의 법칙",
   "d": "탄성 한계 안에서 변형이 힘에 비례. WebAssign에서 \"obeys Hooke's law\"는 선형이라는 뜻"
  },
  {
   "en": "spring constant (force constant)",
   "ko": "용수철 상수",
   "d": "k, 단위 N/m. 클수록 단단(stiff)"
  },
  {
   "en": "equilibrium position",
   "ko": "평형 위치",
   "d": "알짜힘이 0인 위치. 속력이 최대인 곳"
  },
  {
   "en": "amplitude",
   "ko": "진폭",
   "d": "평형점에서 최대 변위 A. 에너지를 결정(∝ A²)"
  },
  {
   "en": "period",
   "ko": "주기",
   "d": "T, 한 번 왕복하는 시간(s). T = 1/f"
  },
  {
   "en": "frequency",
   "ko": "진동수",
   "d": "f, 초당 진동 횟수, 단위 hertz(Hz) = 1/s"
  },
  {
   "en": "angular frequency",
   "ko": "각진동수",
   "d": "ω = 2πf = √(k/m), 단위 rad/s"
  },
  {
   "en": "phase",
   "ko": "위상",
   "d": "진동이 한 주기 중 어디쯤인지. 속도는 위치보다 90° 앞섬"
  },
  {
   "en": "turning point",
   "ko": "반환점",
   "d": "속도가 0이 되어 방향을 바꾸는 끝점. 가속도 최대"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 0.50 kg block attached to a horizontal spring with k = 200 N/m oscillates on a frictionless surface. Determine the period and the frequency of the motion. Round to three significant figures.",
   "steps": [
    "① T = 2π√(m/k)",
    "② m/k = 0.50/200 = 0.0025 s² → √ = 0.050 s",
    "③ T = 2π × 0.050 = 0.314 s",
    "④ f = 1/T = 3.18 Hz",
    "⑤ 검산: 단위 √(kg/(N/m)) = s ✓"
   ],
   "ans": "T = 0.314 s, f = 3.18 Hz",
   "py": "import math\nm, k = 0.50, 200.0\nT = 2 * math.pi * math.sqrt(m / k)\nf = 1 / T\nassert round(T, 3) == 0.314 and round(f, 2) == 3.18\nprint(f'T = {T:.3f} s, f = {f:.2f} Hz')"
  },
  {
   "lvl": 2,
   "q": "The same block (m = 0.50 kg, k = 200 N/m) is pulled 4.0 cm from equilibrium and released. Find the maximum speed and the maximum acceleration. Express your answers in SI units.",
   "steps": [
    "① ω = √(k/m) = √400 = 20 rad/s",
    "② A = 4.0 cm = 0.040 m",
    "③ v_max = Aω = 0.040 × 20 = 0.80 m/s",
    "④ a_max = Aω² = 0.040 × 400 = 16 m/s²",
    "⑤ 검산: 에너지 ½kA² = 0.16 J = ½mv² → v = 0.80 ✓"
   ],
   "ans": "v_max = 0.80 m/s, a_max = 16 m/s²",
   "py": "import math\nm, k, A = 0.50, 200.0, 0.040\nw = math.sqrt(k / m)\nv, a = A * w, A * w ** 2\nassert math.isclose(v, 0.80) and math.isclose(a, 16.0)\nassert math.isclose(0.5 * k * A**2, 0.5 * m * v**2)\nprint(f'v_max = {v:.2f} m/s, a_max = {a:.0f} m/s^2')"
  },
  {
   "lvl": 2,
   "q": "A mass-spring system oscillates with period T. (a) If the mass is quadrupled, what is the new period? (b) If instead the amplitude is doubled, what happens to the period, the maximum speed, and the total energy?",
   "steps": [
    "① (a) T ∝ √m → √4 = 2 → 2T",
    "② (b) 주기는 A와 무관 → T 그대로",
    "③ v_max = Aω → 2배",
    "④ E = ½kA² → 4배"
   ],
   "ans": "(a) 2T (b) 주기 같음, v_max 2배, 에너지 4배",
   "py": "import math\ndef T(m, k): return 2 * math.pi * math.sqrt(m / k)\nassert math.isclose(T(4.0, 10.0) / T(1.0, 10.0), 2.0)\nw = math.sqrt(10.0 / 1.0)\nassert math.isclose((2 * 0.1 * w) / (0.1 * w), 2.0)\nassert math.isclose((0.5 * 10 * 0.2**2) / (0.5 * 10 * 0.1**2), 4.0)\nprint('period x2 / same, vmax x2, energy x4')"
  },
  {
   "lvl": 3,
   "q": "When a 0.20 kg mass is hung from a vertical spring, the spring stretches 9.8 cm and the mass comes to rest. The mass is then pulled down slightly and released. Determine the period of oscillation (g = 9.8 m/s²).",
   "steps": [
    "① 평형: kΔy = mg → k = 0.20 × 9.8 / 0.098 = 20 N/m",
    "② T = 2π√(m/k) = 2π√(0.20/20) = 2π × 0.10",
    "③ T = 0.628 s ≈ 0.63 s",
    "④ 지름길: T = 2π√(Δy/g) = 2π√(0.098/9.8) → 같은 값 ✓",
    "⑤ 중력은 평형점만 옮김"
   ],
   "ans": "T ≈ 0.63 s (0.628 s)",
   "py": "import math\nm, dy, g = 0.20, 0.098, 9.8\nk = m * g / dy\nT1 = 2 * math.pi * math.sqrt(m / k)\nT2 = 2 * math.pi * math.sqrt(dy / g)\nassert math.isclose(k, 20.0) and math.isclose(T1, T2)\nassert round(T1, 2) == 0.63\nprint(f'k = {k:.1f} N/m, T = {T1:.3f} s')"
  },
  {
   "lvl": 3,
   "q": "(가상의 수치) 초음파 변환자 표면이 5.0 MHz로 진폭 1.0 nm의 단순조화운동을 한다고 하자. 표면의 최대 속도와 최대 가속도를 구하고, 최대 가속도가 g의 몇 배인지 두 자리 유효숫자로 답하라.",
   "steps": [
    "① ω = 2πf = 2π × 5.0×10⁶ = 3.14×10⁷ rad/s",
    "② v_max = Aω = 1.0×10⁻⁹ × 3.14×10⁷ = 0.031 m/s",
    "③ a_max = Aω² = 1.0×10⁻⁹ × (3.14×10⁷)² = 9.9×10⁵ m/s²",
    "④ a_max/g = 9.9×10⁵ / 9.8 ≈ 1.0×10⁵",
    "⑤ 해석: 진폭은 작아도 ω²에 비례하는 가속도는 거대"
   ],
   "ans": "v_max ≈ 0.031 m/s, a_max ≈ 9.9×10⁵ m/s² (약 1.0×10⁵ g)",
   "py": "import math\nf, A, g = 5.0e6, 1.0e-9, 9.8\nw = 2 * math.pi * f\nv, a = A * w, A * w**2\nassert math.isclose(v, 0.0314, rel_tol=0.01)\nassert math.isclose(a, 9.87e5, rel_tol=0.01)\nassert round(a / g, -4) == 1.0e5\nprint(f'v_max = {v:.3f} m/s, a_max = {a:.2e} m/s^2, {a/g:.1e} g')"
  }
 ],
 "traps": [
  {
   "wrong": "진폭을 2배로 하면 더 먼 거리를 왕복하니까 주기도 길어진다.",
   "why": "거리만 보고 속력이 같이 커지는 것을 놓쳤다. 복원력이 변위에 비례하므로 진폭이 2배면 모든 지점의 속도도 2배다.",
   "fix": "SHM의 주기는 m과 k만으로 정해진다: T = 2π√(m/k). 진폭 2배 → 주기 같음, v_max 2배, 에너지 4배.",
   "py": "import math\nm, k = 1.0, 25.0\nfor A in (0.1, 0.2):\n    print(A, 'm -> T =', round(2*math.pi*math.sqrt(m/k), 4), 's, vmax =', A*math.sqrt(k/m))\nassert True"
  },
  {
   "wrong": "평형점에서 속력이 최대이므로 가속도도 최대다.",
   "why": "가속도는 힘이 정하고, 힘은 F = −kx로 변위가 정한다. 평형점에서 x = 0이므로 힘과 가속도는 0이다. 속도가 크다고 가속도가 큰 것이 아니다.",
   "fix": "평형점: v 최대, a = 0. 끝점: v = 0, |a| 최대 = Aω²."
  },
  {
   "wrong": "f = 4.0 Hz이므로 ω = 4.0 rad/s, 따라서 v_max = Aω = 0.10 × 4.0 = 0.40 m/s.",
   "why": "진동수(Hz)와 각진동수(rad/s)를 혼동했다. 2π가 빠졌다.",
   "fix": "ω = 2πf = 25.1 rad/s → v_max = 0.10 × 25.1 = 2.5 m/s.",
   "py": "import math\nA, f = 0.10, 4.0\nw = 2 * math.pi * f\nprint(f'omega = {w:.1f} rad/s, v_max = {A*w:.2f} m/s')\nassert math.isclose(A * w, 2.51, rel_tol=0.01)"
  },
  {
   "wrong": "용수철이 수직으로 매달리면 중력이 추가로 당기므로 수평일 때보다 진동이 빨라진다(주기 감소).",
   "why": "일정한 힘(중력)은 평형점을 Δy = mg/k만큼 옮길 뿐 복원력의 기울기 k를 바꾸지 않는다.",
   "fix": "수직이든 수평이든 T = 2π√(m/k). 새 평형점을 기준으로 변위를 재면 된다."
  }
 ],
 "essay": {
  "q": "단순조화운동의 주기가 진폭과 무관한 이유를 복원력 모델로 설명하고, 질량·용수철 상수·진폭이 각각 주기·최대 속력·에너지에 미치는 영향을 정리하라. 초음파에서 입자 진동과 파동 속력을 구분해야 하는 이유도 덧붙여라.",
  "intro": "단순조화운동은 복원력이 변위에 정비례하고 반대 방향(F = −kx)인 진동이며, 이 선형성 때문에 주기가 계의 성질(m, k)만으로 정해진다.",
  "body": [
   "뉴턴 제2법칙으로 a = −(k/m)x = −ω²x를 얻고, 해는 x = A cos(ωt + φ), 주기 T = 2π√(m/k)이다.",
   "진폭을 키우면 이동 거리와 복원력이 같은 비율로 커져 속력도 비례해 커지므로 한 주기 시간은 변하지 않는다(isochronism).",
   "질량은 관성으로 주기를 늘리고(√m), k는 복원력으로 주기를 줄인다(1/√k). 진폭은 주기와 무관하지만 v_max = Aω, a_max = Aω², E = ½kA²를 결정한다.",
   "초음파에서 조직 입자는 제자리 진동자이고 그 진동 속도는 Aω로 작지만, 파동 속력(약 1540 m/s)은 매질이 정한다. 둘을 혼동하면 입자 이동과 에너지 전달을 착각하게 된다."
  ],
  "concl": "결국 SHM은 \"복원력이 변위에 비례한다\"는 한 가지 조건에서 주기의 진폭 무관성과 에너지의 진폭 제곱 의존성이 함께 나오는 모델이다.",
  "kw": [
   "restoring force",
   "F = −kx",
   "T = 2π√(m/k)",
   "amplitude",
   "angular frequency",
   "energy",
   "particle",
   "isochron"
  ]
 },
 "rel": [
  "wv-pendulum-shm-energy",
  "wv-damping-resonance",
  "mc-density-elasticity"
 ],
 "runs": [
  "A = 0.01 m -> T_sim = 0.3142 s\nA = 0.05 m -> T_sim = 0.3142 s\nA = 0.20 m -> T_sim = 0.3142 s\n공식 T = 0.3142 s (진폭과 무관)",
  "f = 2.0 Hz: v_max = 0.503 m/s, a_max = 6.32 m/s^2\nf = 4.0 Hz: v_max = 1.005 m/s, a_max = 25.27 m/s^2\nf 2배 -> v_max 2.0 배, a_max 4.0 배"
 ]
},
{
 "id": "wv-pendulum-shm-energy",
 "s": "wv",
 "area": "진동",
 "title": "진자와 단순조화운동의 에너지",
 "kw": [
  "simple pendulum",
  "small-angle approximation",
  "period",
  "mechanical energy",
  "kinetic energy",
  "potential energy",
  "turning point",
  "radian"
 ],
 "cues": [
  [
   "단진자의 주기가 추의 질량과 무관한 이유는 무엇인가?",
   "복원력은 mg sin θ로 질량에 비례하고, 그 힘에 저항하는 관성도 m이다. a = F/m에서 m이 약분되어 가속도가 g와 각도만으로 정해지므로 주기 T = 2π√(L/g)에 질량이 없다. 자유낙하에서 무거운 것이 빨리 떨어지지 않는 것과 같은 이유다."
  ],
  [
   "SHM의 총에너지가 진폭의 제곱에 비례하는 이유와, 그것이 파동·초음파에서 갖는 의미는?",
   "끝점에서 모든 에너지가 위치에너지 ½kA²이므로 E ∝ A²다. 진동수가 같으면 진폭 2배는 에너지 4배다. 파동의 세기(intensity)가 진폭 제곱에 비례하는 것도 같은 뿌리이고, 이것이 데시벨 계산에서 20 log(진폭비)와 10 log(세기비)가 갈리는 이유다."
  ],
  [
   "T = 2π√(L/g)가 성립하는 조건은 무엇이며, 각이 커지면 어떻게 되나?",
   "작은 각 근사(sin θ ≈ θ, θ는 radian)가 필요하다. 이 근사에서 복원력이 변위에 비례해 SHM이 된다. 각이 커지면 실제 주기가 조금씩 길어지며, 15°에서 약 0.4%, 30°에서 약 1.7% 길다(정확한 해와 비교한 계산값)."
  ],
  [
   "진자 최저점의 속력을 묻는 문제다. 주기 공식과 에너지 보존 중 무엇을 고르나?",
   "에너지 보존을 고른다. mgh = ½mv²에서 h = L(1 − cos θ₀)이므로 v = √(2gL(1 − cos θ₀)). 주기 공식은 \"얼마나 자주\"를 답할 뿐 \"얼마나 빠르게\"를 직접 주지 않는다."
  ],
  [
   "진자의 길이를 4배로 하면 주기는? g가 1/4인 곳에서는?",
   "T ∝ √L이므로 길이 4배 → 주기 2배. T ∝ 1/√g이므로 g가 1/4이면 주기도 2배. 질량은 어느 쪽에도 영향이 없다."
  ],
  [
   "PHYS 1410 실험에서 진자로 g를 측정할 때 어떤 그래프를 그리고 기울기를 어떻게 해석하나?",
   "T² (세로) 대 L (가로) 그래프를 그린다. T² = (4π²/g)L이므로 원점을 지나는 직선이 되고 기울기 = 4π²/g, 따라서 g = 4π²/기울기다. 여러 길이 데이터를 직선으로 맞추면 개별 측정의 우연 오차가 줄어든다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **단진자(simple pendulum)**: 질량 없는 줄 끝에 점질량. 복원력은 중력의 접선 성분 F = −mg sin θ.\n- **작은 각 근사(small-angle approximation)**: sin θ ≈ θ (radian). 그러면 F ≈ −(mg/L)s (s = Lθ는 호 길이) → SHM, 주기 T = 2π√(L/g).\n- 주기는 L과 g만으로 결정. **질량·진폭(작은 각 범위)과 무관**.\n- SHM 에너지: E = KE + PE = 일정. 용수철은 E = ½kA², 진자는 E = mgL(1 − cos θ₀).\n- 위치 x에서: KE = ½k(A² − x²), PE = ½kx². x = A/2에서 KE는 E의 **3/4**이다(절반이 아님).\n\n## 2. 원리 (모델과 직관)\n### 질량이 사라지는 이유\n복원력 mg sin θ도, 그것에 저항하는 관성 m도 질량에 비례한다. 둘의 비 = 가속도는 g sin θ로 질량이 없다. 이는 갈릴레이의 자유낙하 결론과 같은 구조다. 용수철과 대비하라: 용수철의 복원력 kx는 질량과 무관하므로 m이 약분되지 않고 T = 2π√(m/k)에 남는다.\n\n### 작은 각 근사의 대가\nsin θ < θ (θ > 0)이므로 실제 복원력은 선형 근사보다 약하다. 약한 복원력 → 느리게 돌아옴 → 주기가 길어진다. 정확한 주기를 산술-기하 평균(AGM)으로 계산한 비율:\n\n| 진폭 θ₀ | T/T₀ (정확 ÷ 근사) | 오차 |\n|---|---|---|\n| 5° | 1.0005 | 0.05 % |\n| 10° | 1.0019 | 0.19 % |\n| 15° | 1.0043 | 0.43 % |\n| 30° | 1.0174 | 1.7 % |\n| 45° | 1.0400 | 4.0 % |\n| 60° | 1.0732 | 7.3 % |\n\n실험에서 \"15° 이하로 놓으라\"는 지시는 오차를 0.5 % 아래로 두기 위해서다.\n\n### 에너지 교환\n| 위치 | 높이·변위 | KE | PE | 속력 |\n|---|---|---|---|---|\n| 끝점 (turning point) | 최대 | 0 | 최대 = E | 0 |\n| 중간 (x = A/2) | — | ¾E | ¼E | (√3/2)v_max |\n| 최저점·평형점 | 0 | 최대 = E | 0 | 최대 |\n\n진자의 높이: h = L(1 − cos θ). 최저점 속력 v = √(2gL(1 − cos θ₀)). 이 식은 작은 각 근사 없이 정확하다(에너지 보존만 사용).\n\n### 용수철과 진자 나란히 보기\n| 항목 | 용수철-질량 | 단진자 |\n|---|---|---|\n| 복원력 | −kx (질량과 무관) | −mg sin θ ≈ −(mg/L)s (질량에 비례) |\n| 주기 | 2π√(m/k) | 2π√(L/g) |\n| 질량 2배 | 주기 √2배 | 주기 불변 |\n| 근사 조건 | 탄성 한계 안 | 작은 각 (sin θ ≈ θ) |\n| 위치에너지 | ½kx² | mgL(1 − cos θ) |\n\n진자의 \"유효 용수철 상수\"는 k_eff = mg/L이다. 이것을 용수철 공식에 넣으면 2π√(m/(mg/L)) = 2π√(L/g)가 되어 질량이 정확히 약분된다. 공식 두 개를 따로 외우지 말고 \"복원력/변위 = k_eff\"라는 하나의 틀로 보면 새로운 진동계(예: 물에 뜬 막대의 상하 진동)를 만나도 같은 방식으로 주기를 추론할 수 있다.\n\n### 무엇이 무엇을 결정하나\n- 주기: 진자는 L, g / 용수철은 m, k.\n- 에너지(얼마나 세게 흔드나): 진폭. E ∝ A² (용수철), 작은 각에서 E ≈ ½mgLθ₀² (진자).\n- 최대 속력: 진폭과 ω 둘 다. v_max = Aω.\n\n## 3. 문제 푸는 절차\n~~~text\n① \"얼마나 자주(T, f)\"인가 \"얼마나 빠르게·높이(v, h)\"인가 구분\n② T, f → T = 2π√(L/g) (작은 각 확인), 용수철이면 2π√(m/k)\n③ v, h → 에너지 보존: mgh = ½mv², h = L(1 − cos θ)\n④ 계산기 모드 확인: cos 20°는 degree 모드, θ를 식에 넣을 땐 radian\n⑤ 검산: L 4배 → T 2배, 질량 바꿔도 T 불변, KE + PE = 일정\n~~~\n\n## 4. 파이썬으로 계산·검산\n작은 각 공식과 정확한 주기(AGM 공식 T = T₀ / AGM(1, cos(θ₀/2)))를 비교해 위 표를 재현한다.\n~~~python\nimport math\n\ndef agm(a, b):\n    for _ in range(40):\n        a, b = (a + b) / 2, math.sqrt(a * b)\n    return a\n\nL_m, g = 1.00, 9.80\nT0 = 2 * math.pi * math.sqrt(L_m / g)\nprint(f'small-angle T0 = {T0:.3f} s')\nfor deg in (5, 15, 30, 60):\n    T = T0 / agm(1.0, math.cos(math.radians(deg) / 2))\n    print(f'{deg:>2} deg: T = {T:.4f} s, +{(T/T0 - 1)*100:.2f} %')\nassert (T0 / agm(1.0, math.cos(math.radians(15) / 2))) / T0 < 1.005\n~~~\n용수철 SHM에서 위치별 에너지 분배를 표로 확인한다. x = A/2에서 KE가 3/4임을 검증.\n~~~python\nimport math\nk_Nm, A_m = 50.0, 0.10\nE = 0.5 * k_Nm * A_m**2\nfor frac in (1.0, 0.5, 0.0):\n    x = frac * A_m\n    PE = 0.5 * k_Nm * x**2\n    KE = E - PE\n    print(f'x = {x:.3f} m: PE = {PE:.4f} J, KE = {KE:.4f} J')\nassert math.isclose(E - 0.5 * k_Nm * (A_m / 2)**2, 0.75 * E)\nprint(f'E = {E:.3f} J; x = A/2 -> KE/E = 0.75')\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"무거운 추는 더 빨리 흔들린다\"** — 진자 주기에는 질량이 없다. (용수철에는 있다: 둘을 바꿔 기억하는 실수 주의.)\n- **\"진폭이 크면 주기가 확 길어진다\" / \"진폭과 정확히 무관하다\"** — 작은 각에서는 거의 무관, 큰 각에서는 조금씩 증가. 근사의 조건을 말할 수 있어야 한다.\n- **높이를 L로 잡음** — 올라간 높이는 h = L(1 − cos θ)이다. 30°에서도 L의 약 13 %에 불과하다.\n- **계산기 모드** — sin(20)을 radian 모드로 넣으면 0.913이 나온다(정답 0.342). 시험장에서는 공학용 계산기를 쓰므로 모드 표시를 습관적으로 확인.\n- **x = A/2에서 KE = ½E** — 에너지는 x²에 비례하므로 PE = ¼E, KE = ¾E.\n\n## 6. 초음파로 가는 다리\n- E ∝ A²는 **세기(intensity) ∝ 진폭²**으로 그대로 이어진다. 압력 진폭이 2배면 세기는 4배(+6 dB). 그래서 진폭(전압·압력) 비율은 20 log₁₀, 세기·출력 비율은 10 log₁₀를 쓴다 — 상세는 \"데시벨과 소리 수준\" 주제.\n- 실험 감각: T² 대 L 그래프의 기울기로 g를 얻는 방식은 \"데이터를 직선화해 기울기로 물리량을 읽는\" 연습이다. 초음파 QA(정도관리)에서 거리 측정 정확도를 점검할 때도 같은 사고가 쓰인다.\n\n> 메타인지 포인트: 진자 문제를 보면 \"이건 주기 문제인가 에너지 문제인가?\"를 먼저 말로 분류해 보라. 분류 없이 T = 2π√(L/g)부터 쓰는 습관이 있다면, 속력·높이 문제에서 막히는 원인이 바로 그것이다.",
 "sum": "단진자는 작은 각 근사(sin θ ≈ θ)에서 SHM이 되어 주기 T = 2π√(L/g)가 길이와 g만으로 정해지고 질량과 무관하다. SHM의 총에너지는 진폭 제곱에 비례하며(E = ½kA²), 운동에너지와 위치에너지가 서로 바뀌면서 합은 보존되고, 이 진폭²-에너지 관계가 파동 세기와 데시벨 계산으로 이어진다.",
 "terms": [
  {
   "en": "simple pendulum",
   "ko": "단진자",
   "d": "질량 없는 줄 + 점질량. 작은 각에서 SHM"
  },
  {
   "en": "small-angle approximation",
   "ko": "작은 각 근사",
   "d": "sin θ ≈ θ (radian). 대략 15° 이하에서 주기 오차 0.5 % 미만"
  },
  {
   "en": "radian",
   "ko": "라디안",
   "d": "호 길이/반지름. 근사식에 넣는 각도 단위. 계산기 mode 주의"
  },
  {
   "en": "mechanical energy",
   "ko": "역학적 에너지",
   "d": "KE + PE. 마찰 없으면 보존"
  },
  {
   "en": "kinetic energy",
   "ko": "운동에너지",
   "d": "½mv². 평형점(최저점)에서 최대"
  },
  {
   "en": "gravitational potential energy",
   "ko": "중력 위치에너지",
   "d": "mgh. 진자에서 h = L(1 − cos θ)"
  },
  {
   "en": "elastic potential energy",
   "ko": "탄성 위치에너지",
   "d": "½kx². 용수철 끝점에서 최대"
  },
  {
   "en": "turning point",
   "ko": "반환점",
   "d": "속도 0, 에너지가 모두 위치에너지인 곳"
  },
  {
   "en": "isochronism",
   "ko": "등시성",
   "d": "진폭과 무관하게 주기가 같은 성질. 작은 각 진자에서 근사적으로 성립"
  },
  {
   "en": "linearize (the data)",
   "ko": "데이터 직선화",
   "d": "T² vs L처럼 축을 바꿔 직선을 만들고 기울기로 물리량을 구함"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Determine the period of a simple pendulum of length 1.00 m on Earth (g = 9.80 m/s²). Round to three significant figures.",
   "steps": [
    "① T = 2π√(L/g)",
    "② L/g = 1.00/9.80 = 0.1020 s²",
    "③ √ = 0.3194 s → T = 2.007 s",
    "④ 유효숫자 3자리: 2.01 s"
   ],
   "ans": "T ≈ 2.01 s",
   "py": "import math\nT = 2 * math.pi * math.sqrt(1.00 / 9.80)\nassert round(T, 2) == 2.01\nprint(f'T = {T:.3f} s')"
  },
  {
   "lvl": 2,
   "q": "A clockmaker wants a pendulum with a period of exactly 2.00 s (g = 9.80 m/s²). What length is needed? Express your answer in meters to three significant figures.",
   "steps": [
    "① T = 2π√(L/g) → L = gT²/(4π²)",
    "② gT² = 9.80 × 4.00 = 39.2",
    "③ 4π² = 39.48",
    "④ L = 39.2/39.48 = 0.993 m",
    "⑤ 검산: 2.01 s 진자(1.00 m)보다 약간 짧아야 함 ✓"
   ],
   "ans": "L ≈ 0.993 m",
   "py": "import math\nL = 9.80 * 2.00**2 / (4 * math.pi**2)\nassert round(L, 3) == 0.993\nassert math.isclose(2 * math.pi * math.sqrt(L / 9.80), 2.00)\nprint(f'L = {L:.3f} m')"
  },
  {
   "lvl": 2,
   "q": "A pendulum of length 0.80 m is released from rest at 20° from the vertical. Find its speed at the lowest point (g = 9.8 m/s²). Ignore air resistance.",
   "steps": [
    "① 에너지 보존: mgh = ½mv² → v = √(2gh)",
    "② h = L(1 − cos 20°) = 0.80 × (1 − 0.9397) = 0.0482 m",
    "③ v = √(2 × 9.8 × 0.0482) = √0.945",
    "④ v = 0.97 m/s",
    "⑤ 검산: 질량 약분 ✓, h ≪ L ✓"
   ],
   "ans": "v ≈ 0.97 m/s",
   "py": "import math\nL, g = 0.80, 9.8\nh = L * (1 - math.cos(math.radians(20)))\nv = math.sqrt(2 * g * h)\nassert math.isclose(h, 0.0482, rel_tol=0.01) and round(v, 2) == 0.97\nprint(f'h = {h:.4f} m, v = {v:.2f} m/s')"
  },
  {
   "lvl": 2,
   "q": "A pendulum has period T. Its bob mass is doubled and its length is quadrupled. What is the new period? What would the answer be for a mass-spring system whose mass is doubled and spring constant is unchanged?",
   "steps": [
    "① 진자: T ∝ √L, 질량 무관 → √4 = 2 → 2T",
    "② 용수철: T ∝ √m → √2 → 1.41T",
    "③ 같은 \"질량 2배\"라도 모델에 따라 결과가 다름"
   ],
   "ans": "진자 2T, 용수철 √2 T ≈ 1.41T",
   "py": "import math\nTp = lambda L, g=9.8: 2 * math.pi * math.sqrt(L / g)\nTs = lambda m, k=10.0: 2 * math.pi * math.sqrt(m / k)\nassert math.isclose(Tp(4.0) / Tp(1.0), 2.0)\nassert math.isclose(Ts(2.0) / Ts(1.0), math.sqrt(2))\nprint('pendulum x', Tp(4.0)/Tp(1.0), ', spring x', round(Ts(2.0)/Ts(1.0), 3))"
  },
  {
   "lvl": 3,
   "q": "(가상의 실험 데이터) 진자 길이 L = 0.25, 0.50, 0.75, 1.00 m에서 주기 T = 1.00, 1.42, 1.74, 2.01 s를 얻었다. T² 대 L을 원점을 지나는 직선으로 맞춰 g를 구하라(세 자리 유효숫자).",
   "steps": [
    "① 모델: T² = (4π²/g)L → 기울기 s = 4π²/g",
    "② T² = 1.000, 2.016, 3.028, 4.040 s²",
    "③ 원점 통과 최소제곱 기울기 s = ΣLT²/ΣL² = 7.569/1.875 = 4.037 s²/m",
    "④ g = 4π²/s = 39.48/4.037 = 9.78 m/s²",
    "⑤ 검산: 9.80과 0.2 % 차이 → 합리적 ✓"
   ],
   "ans": "g ≈ 9.78 m/s²",
   "py": "import math\nL = [0.25, 0.50, 0.75, 1.00]\nT = [1.00, 1.42, 1.74, 2.01]\ns = sum(l * t * t for l, t in zip(L, T)) / sum(l * l for l in L)\ng = 4 * math.pi**2 / s\nassert round(g, 2) == 9.78\nprint(f'slope = {s:.3f} s^2/m, g = {g:.2f} m/s^2')"
  },
  {
   "lvl": 2,
   "q": "A spring with k = 50 N/m oscillates with amplitude 0.10 m. Find the total mechanical energy and the kinetic energy when the displacement is 0.050 m.",
   "steps": [
    "① E = ½kA² = ½ × 50 × 0.010 = 0.25 J",
    "② PE(x = 0.050) = ½ × 50 × 0.0025 = 0.0625 J",
    "③ KE = E − PE = 0.1875 J ≈ 0.19 J",
    "④ 검산: x = A/2 → KE = ¾E ✓"
   ],
   "ans": "E = 0.25 J, KE ≈ 0.19 J (0.1875 J)",
   "py": "import math\nk, A, x = 50.0, 0.10, 0.050\nE = 0.5 * k * A**2\nKE = E - 0.5 * k * x**2\nassert math.isclose(E, 0.25) and math.isclose(KE, 0.1875)\nprint(f'E = {E:.2f} J, KE = {KE:.4f} J')"
  }
 ],
 "traps": [
  {
   "wrong": "추를 더 무거운 것으로 바꾸면 중력이 더 세게 당기므로 진자가 더 빨리 흔들린다(주기 감소).",
   "why": "중력이 커진 만큼 관성(질량)도 커져 가속도는 같다. 용수철 공식 T = 2π√(m/k)를 진자에 잘못 옮긴 경우도 많다.",
   "fix": "진자 T = 2π√(L/g)는 질량과 무관하다. 질량이 들어가는 것은 복원력이 질량과 무관한 용수철 쪽이다."
  },
  {
   "wrong": "길이 0.80 m 진자를 20°에서 놓았으니 높이는 0.80 m, 따라서 v = √(2 × 9.8 × 0.80) = 4.0 m/s.",
   "why": "줄 길이 전체를 낙하 높이로 잡았다. 추는 호를 따라 내려오며 수직으로는 L(1 − cos θ)만 내려온다.",
   "fix": "h = 0.80(1 − cos 20°) = 0.048 m → v = 0.97 m/s.",
   "py": "import math\nh = 0.80 * (1 - math.cos(math.radians(20)))\nprint(f'h = {h:.3f} m, v = {math.sqrt(2*9.8*h):.2f} m/s')\nassert h < 0.1"
  },
  {
   "wrong": "계산기로 cos(20)을 눌렀더니 0.408이 나와서 h = 0.80 × (1 − 0.408) = 0.47 m.",
   "why": "계산기가 radian 모드였다. cos(20 rad) = 0.408이고 cos(20°) = 0.940이다.",
   "fix": "DEG 모드에서 cos 20° = 0.9397. 시험 전 모드 표시를 확인하고, 결과가 L에 비해 터무니없이 크지 않은지 검산.",
   "py": "import math\nprint('cos(20 rad) =', round(math.cos(20), 3), '/ cos(20 deg) =', round(math.cos(math.radians(20)), 4))\nassert math.isclose(math.cos(math.radians(20)), 0.9397, rel_tol=1e-3)"
  },
  {
   "wrong": "x = A/2 지점에서는 절반 왔으니 운동에너지와 위치에너지가 반반이다.",
   "why": "위치에너지는 x에 비례하지 않고 x²에 비례한다. (A/2)² = A²/4.",
   "fix": "PE = ¼E, KE = ¾E. 반반이 되는 곳은 x = A/√2 ≈ 0.71A."
  }
 ],
 "essay": {
  "q": "단진자의 주기 공식이 성립하는 조건과 질량에 무관한 이유를 설명하고, 진동 에너지가 진폭 제곱에 비례한다는 사실이 초음파의 세기·데시벨 계산과 어떻게 이어지는지 논하라.",
  "intro": "단진자는 작은 각 근사(sin θ ≈ θ)에서 복원력이 변위에 비례해 단순조화운동이 되며, 주기 T = 2π√(L/g)는 길이와 중력가속도만으로 정해진다.",
  "body": [
   "복원력 mg sin θ와 관성 m이 모두 질량에 비례해 가속도에서 m이 약분되므로 주기는 질량과 무관하다.",
   "각이 커지면 sin θ < θ라 복원력이 선형보다 약해져 주기가 길어지며, 15°에서 약 0.4 %, 30°에서 약 1.7 % 길다.",
   "마찰이 없으면 운동·위치에너지가 서로 바뀌며 합이 보존되고, 끝점의 에너지 ½kA²(또는 mgL(1 − cos θ₀))가 총에너지이므로 E ∝ A²이다.",
   "파동에서 세기는 진폭 제곱에 비례하므로 압력 진폭 2배는 세기 4배(+6 dB)이며, 진폭비에는 20 log₁₀, 세기비에는 10 log₁₀를 쓰는 근거가 된다."
  ],
  "concl": "진자 모델은 근사 조건을 명시하는 습관과 \"에너지는 진폭의 제곱\"이라는 감각을 함께 길러 주며, 이는 초음파 출력·세기 해석의 기초가 된다.",
  "kw": [
   "small-angle",
   "T = 2π√(L/g)",
   "mass",
   "energy",
   "amplitude",
   "intensity",
   "decibel",
   "conservation"
  ]
 },
 "rel": [
  "wv-shm",
  "mc-energy-conservation-power",
  "wv-intensity-power"
 ],
 "runs": [
  "small-angle T0 = 2.007 s\n 5 deg: T = 2.0080 s, +0.05 %\n15 deg: T = 2.0157 s, +0.43 %\n30 deg: T = 2.0420 s, +1.74 %\n60 deg: T = 2.1540 s, +7.32 %",
  "x = 0.100 m: PE = 0.2500 J, KE = 0.0000 J\nx = 0.050 m: PE = 0.0625 J, KE = 0.1875 J\nx = 0.000 m: PE = 0.0000 J, KE = 0.2500 J\nE = 0.250 J; x = A/2 -> KE/E = 0.75"
 ]
},
{
 "id": "wv-damping-resonance",
 "s": "wv",
 "area": "진동",
 "title": "감쇠·강제 진동·공명",
 "kw": [
  "damping",
  "driven oscillation",
  "natural frequency",
  "resonance",
  "quality factor",
  "bandwidth",
  "backing material",
  "ring-down"
 ],
 "cues": [
  [
   "감쇠(damping)는 진동의 무엇을 바꾸고 무엇을 거의 바꾸지 않는가?",
   "감쇠는 마찰·저항으로 역학적 에너지를 빼앗아 진폭을 시간에 따라(대개 지수적으로) 줄인다. 감쇠가 약하면 진동수는 고유진동수와 거의 같다. 즉 \"얼마나 오래 울리나\"를 바꾸고 \"몇 Hz로 울리나\"는 거의 그대로다."
  ],
  [
   "공명(resonance)은 왜 구동 진동수가 고유진동수와 같을 때 가장 크게 일어나는가?",
   "구동 진동수가 고유진동수와 같으면 외력이 매 순간 물체의 속도와 같은 방향(같은 위상)으로 밀어 한 주기 동안 해 주는 일이 최대가 된다. 공급된 에너지가 감쇠로 잃는 에너지와 같아지는 지점에서 진폭이 정해지므로, 감쇠가 작을수록 공명 봉우리가 높고 좁다."
  ],
  [
   "Q 인자(quality factor)가 높다는 것과 낮다는 것은 각각 무엇을 뜻하며, 어떤 trade-off가 있나?",
   "Q ≈ f₀/Δf. 높은 Q는 감쇠가 작아 오래 울리고, 공명 봉우리가 좁으며(대역폭 좁음) 한 진동수에 민감하다. 낮은 Q는 빨리 멈추고 대역폭이 넓다. \"오래·좁게\"와 \"짧게·넓게\"는 동시에 가질 수 없다."
  ],
  [
   "영상용 초음파 변환자에 backing(damping) material을 붙이는 이유는? 대가는 무엇인가?",
   "압전 소자의 울림(ring-down)을 빨리 멈춰 펄스를 짧게(사이클 수·SPL 감소) 만들려는 것이다. 짧은 펄스는 축 분해능을 높이고 대역폭을 넓히며 Q를 낮춘다. 대가는 에너지 일부를 흡수해 감도(효율)가 낮아지는 것이다."
  ],
  [
   "강제 진동이 정상 상태에 이르면 계는 어떤 진동수로 진동하는가? 판단 기준은?",
   "구동(외력) 진동수로 진동한다. 고유진동수는 \"얼마나 크게 반응하나\"(진폭)를 정할 뿐이다. 문제에서 진동수를 물으면 먼저 \"자유 진동인가 강제 진동인가\"를 판단한다."
  ],
  [
   "underdamped, critically damped, overdamped를 구분하고 일상 예를 들어라.",
   "underdamped(과소감쇠)는 진동하면서 진폭이 줄어든다(그네). critically damped(임계감쇠)는 진동 없이 가장 빨리 평형으로 돌아온다(자동차 쇼크업소버의 설계 목표). overdamped(과감쇠)는 진동 없이 천천히 돌아온다(꿀 속 용수철)."
  ]
 ],
 "notes": "## 1. 한눈에\n- **감쇠 진동(damped oscillation)**: 저항력(대개 속도에 비례, F = −bv)이 에너지를 빼앗아 진폭이 줄어든다. 약한 감쇠에서 진폭 포락선 ∝ e^(−bt/(2m)).\n- **고유진동수(natural frequency)** f₀: 계가 스스로 진동하려는 진동수. 용수철이면 f₀ = (1/2π)√(k/m).\n- **강제 진동(driven oscillation)**: 주기적인 외력이 계를 흔든다. 정상 상태 진동수 = **구동 진동수**.\n- **공명(resonance)**: 구동 진동수 ≈ 고유진동수일 때 진폭(에너지 흡수)이 최대.\n- **Q 인자(quality factor)**: Q ≈ f₀/Δf (Δf는 대역폭). 높은 Q = 오래 울림·좁은 대역폭. 낮은 Q = 빨리 멈춤·넓은 대역폭.\n\n## 2. 원리 (모델과 직관)\n### 감쇠의 세 가지 경우\n| 종류 | 운동 | 예 | 키워드 |\n|---|---|---|---|\n| underdamped (과소감쇠) | 진동하며 진폭이 지수적으로 감소 | 그네, 기타 줄 | 링잉(ringing) |\n| critically damped (임계감쇠) | 진동 없이 가장 빨리 평형 복귀 | 쇼크업소버 설계 목표 | 최단 정착 |\n| overdamped (과감쇠) | 진동 없이 느리게 복귀 | 꿀 속 용수철, 도어 클로저 | 느림 |\n\n약한 감쇠에서 진동수는 거의 f₀다. 감쇠가 바꾸는 것은 주로 **지속 시간**이다. 진폭이 \"반감기\"마다 절반이 된다고 보면 지수 감소를 직관적으로 다룰 수 있다.\n\n### 공명이 왜 생기나 — 에너지 관점\n외력이 해 주는 일률은 F·v다. 구동 진동수가 고유진동수와 같으면 외력이 속도와 같은 위상이라 매 순간 양(+)의 일을 한다. 진동수가 어긋나면 어떤 구간에서는 밀고 어떤 구간에서는 막아서 평균 일이 작다. 진폭은 \"들어오는 에너지 = 감쇠로 나가는 에너지\"에서 멈춘다. 그래서:\n- 감쇠가 작을수록(Q가 클수록) 공명 진폭이 크고 봉우리가 좁다.\n- 감쇠가 0인 이상화에서만 진폭이 무한대로 커진다. 실제로는 항상 유한하다.\n- 정상 상태에서 공명 진폭 ÷ 아주 느린 구동의 진폭(정적 변위) ≈ Q.\n\n### Q, 대역폭, 링다운 — 한 묶음\n| 성질 | 높은 Q (감쇠 작음) | 낮은 Q (감쇠 큼) |\n|---|---|---|\n| 자유 진동 지속 | 오래 울림 (긴 ring-down) | 빨리 멈춤 |\n| 공명 봉우리 | 높고 좁음 | 낮고 넓음 |\n| 대역폭 Δf | 좁음 (≈ f₀/Q) | 넓음 |\n| 한 진동수 선택성 | 높음 | 낮음 |\n| 초음파 예 | 연속파(CW) 쪽 설계 | 영상용 펄스 변환자 |\n\n짧게 끝나는 신호는 여러 진동수 성분을 품는다(시간이 짧을수록 주파수 폭이 넓다). 그래서 \"빨리 멈춤\"과 \"넓은 대역폭\"은 같은 사실의 두 얼굴이다 — 상세는 \"배음·음색·주파수 성분\" 주제.\n\n### 무엇이 무엇을 결정하나\n- 고유진동수 f₀: 계의 성질(m, k / 줄 길이·장력 / 압전 소자의 두께·재질).\n- 정상 상태 진동수: 구동 진동수.\n- 공명 봉우리의 높이·폭: 감쇠(Q).\n- 진폭 감소 속도: 감쇠 계수 b와 질량 m(e^(−bt/(2m))).\n\n## 3. 문제 푸는 절차\n~~~text\n① 자유 진동인가(놓고 관찰) 강제 진동인가(계속 흔듦)?\n② 자유 → 진동수 = 고유진동수, 감쇠는 진폭의 지수 감소(반감기 세기)\n③ 강제 → 진동수 = 구동 진동수, 진폭은 f_drive와 f₀의 가까움 + 감쇠가 결정\n④ Q 관련 → Q ≈ f₀/Δf, 비율 질문(대역폭 2배 → Q 절반)\n⑤ 초음파 펄스 → SPL = (사이클 수) × λ, 축 분해능 = SPL/2\n~~~\n\n## 4. 파이썬으로 계산·검산\n감쇠 진동을 직접 적분해, 진폭 포락선이 e^(−bt/(2m))을 따르고 진동수는 거의 f₀임을 확인한다.\n~~~python\nimport math\nm, k, b = 1.0, 100.0, 0.4          # 예시 값 (약한 감쇠)\nw0 = math.sqrt(k / m)\nx, v, t, dt = 1.0, 0.0, 0.0, 1e-4\npeaks, prev, rising = [], x, False\nwhile t < 3.0:\n    a = (-k * x - b * v) / m\n    v += a * dt\n    x += v * dt\n    t += dt\n    if x < prev and rising:\n        peaks.append((t, prev))\n    rising = x > prev\n    prev = x\nt1, x1 = peaks[1]\nprint(f'f0 = {w0/(2*math.pi):.3f} Hz, 관측 주기 = {peaks[2][0]-peaks[1][0]:.4f} s')\nprint(f't = {t1:.3f} s 봉우리 {x1:.4f}, 예측 {math.exp(-b*t1/(2*m)):.4f}')\nassert math.isclose(x1, math.exp(-b * t1 / (2 * m)), rel_tol=0.01)\n~~~\n강제 진동의 정상 상태 진폭 A(ω) = (F₀/m)/√((ω₀² − ω²)² + (bω/m)²)로 공명 곡선을 그리고, 공명 진폭 ÷ 정적 진폭이 Q = mω₀/b임을, 반치폭(세기 기준) 대역폭이 f₀/Q임을 확인한다.\n~~~python\nimport math\nm, k, b, F0 = 1.0, 100.0, 1.0, 1.0\nw0 = math.sqrt(k / m)\nQ = m * w0 / b\nA = lambda w: (F0 / m) / math.sqrt((w0**2 - w**2)**2 + (b * w / m)**2)\nratio = A(w0) / A(1e-6)\nws = [w0 * (0.5 + i * 1e-5) for i in range(100000)]\nhalf = [w for w in ws if A(w)**2 >= 0.5 * A(w0)**2]\nbw = (half[-1] - half[0]) / (2 * math.pi)\nprint(f'Q = {Q:.1f}, A(w0)/A(0) = {ratio:.2f}')\nprint(f'bandwidth = {bw:.3f} Hz, f0/Q = {w0/(2*math.pi)/Q:.3f} Hz')\nassert math.isclose(ratio, Q, rel_tol=0.01)\nassert math.isclose(bw, w0 / (2 * math.pi) / Q, rel_tol=0.02)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"공명이면 진폭이 무한대\"** — 감쇠가 있는 실제 계는 유한하다. 무한대는 감쇠 0 이상화의 결과일 뿐.\n- **\"강제 진동하는 계는 자기 고유진동수로 흔들린다\"** — 정상 상태에서는 구동 진동수로 흔들린다. 고유진동수는 반응의 크기를 정한다.\n- **\"Q가 높으면 대역폭도 넓다\"** — 반대. Q ≈ f₀/Δf.\n- **\"감쇠는 진동수를 크게 바꾼다\"** — 약한 감쇠에서는 진동수 변화가 매우 작다. 주로 지속 시간이 바뀐다.\n- **\"backing material은 많을수록 좋다\"** — 펄스는 짧아지지만 감도가 떨어진다. 설계는 trade-off다.\n\n## 6. 초음파로 가는 다리\n- 압전 소자는 두께가 정하는 **공명(고유)진동수**를 가진 진동자다(상세는 \"압전 효과와 변환자\" 주제). 전기 펄스로 한 번 \"치면\" 종처럼 울린다.\n- **backing (damping) material**: 울림을 빨리 멈춰 펄스를 몇 사이클로 짧게 한다 → SPL(공간 펄스 길이) 감소 → **축 분해능 = SPL/2** 향상. 같은 사실을 주파수로 보면 **대역폭 증가·Q 감소**다. 짧은 펄스는 넓은 대역폭을 갖기 때문이다.\n- 대가: 진동 에너지 일부를 흡수 → 감도(sensitivity) 감소.\n- 연속파(CW) 도플러처럼 펄스로 끊지 않는 용도는 짧은 펄스가 필요 없으므로 감쇠를 덜 쓰는 쪽(상대적으로 높은 Q)으로 설계된다는 것이 교과서적 설명이다. 구체적 제품 사양은 장비 매뉴얼을 확인.\n- 넓은 대역폭은 **harmonic imaging**처럼 기본 진동수와 배음을 함께 다루는 기법의 바탕이 된다(SPI 영상 최적화 도메인).\n\n> 메타인지 포인트: \"Q·대역폭·링다운·펄스 길이·축 분해능\"을 한 줄 인과 사슬로 말할 수 있는지 점검하라(감쇠↑ → 링다운↓ → 펄스↓ → 대역폭↑·Q↓ → 축 분해능↑, 감도↓). 한 고리라도 방향이 헷갈리면 그 고리만 다시 본다.",
 "sum": "감쇠는 진동 에너지를 빼앗아 진폭을 지수적으로 줄이지만 약한 감쇠에서 진동수는 거의 고유진동수 그대로이고, 강제 진동은 정상 상태에서 구동 진동수로 진동하며 구동 진동수가 고유진동수에 가까울 때 공명으로 진폭이 최대가 된다. Q ≈ f₀/Δf는 링다운 길이와 대역폭의 trade-off를 나타내며, 영상용 변환자는 backing material로 Q를 낮춰 짧은 펄스·넓은 대역폭·좋은 축 분해능을 얻고 감도를 일부 잃는다.",
 "terms": [
  {
   "en": "damping",
   "ko": "감쇠",
   "d": "저항·마찰로 진동 에너지가 줄어드는 것. 변환자에서는 울림을 멈추는 것"
  },
  {
   "en": "underdamped / critically damped / overdamped",
   "ko": "과소·임계·과감쇠",
   "d": "진동하며 감소 / 가장 빨리 복귀 / 느리게 복귀"
  },
  {
   "en": "natural (resonant) frequency",
   "ko": "고유(공명)진동수",
   "d": "계가 스스로 진동하는 진동수 f₀"
  },
  {
   "en": "driven (forced) oscillation",
   "ko": "강제 진동",
   "d": "주기적 외력에 의한 진동. 정상 상태는 구동 진동수"
  },
  {
   "en": "resonance",
   "ko": "공명",
   "d": "구동 진동수 ≈ 고유진동수에서 진폭·에너지 흡수 최대"
  },
  {
   "en": "quality factor (Q factor)",
   "ko": "Q 인자",
   "d": "Q ≈ f₀/bandwidth. SPI 문제에서 \"low-Q transducer\"는 넓은 대역폭·짧은 펄스"
  },
  {
   "en": "bandwidth",
   "ko": "대역폭",
   "d": "반응하는(또는 포함된) 진동수 범위 Δf"
  },
  {
   "en": "ring-down",
   "ko": "링다운",
   "d": "치고 난 뒤 진동이 잦아드는 것. 길수록 펄스가 김"
  },
  {
   "en": "backing (damping) material",
   "ko": "후면(감쇠)재",
   "d": "압전 소자 뒤에 붙여 링다운을 줄이는 재료"
  },
  {
   "en": "sensitivity",
   "ko": "감도",
   "d": "약한 에코를 검출하는 능력. 감쇠재가 많을수록 낮아짐"
  },
  {
   "en": "amplitude envelope",
   "ko": "진폭 포락선",
   "d": "감쇠 진동의 봉우리를 이은 곡선. e^(−bt/(2m))"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 0.25 kg mass on a spring with k = 100 N/m is lightly damped. What is its natural frequency in hertz? Round to three significant figures.",
   "steps": [
    "① ω₀ = √(k/m) = √(100/0.25) = √400 = 20 rad/s",
    "② f₀ = ω₀/(2π) = 20/6.283",
    "③ f₀ = 3.18 Hz",
    "④ 약한 감쇠 → 진동수는 거의 f₀"
   ],
   "ans": "f₀ ≈ 3.18 Hz",
   "py": "import math\nf0 = math.sqrt(100 / 0.25) / (2 * math.pi)\nassert round(f0, 2) == 3.18\nprint(f'f0 = {f0:.2f} Hz')"
  },
  {
   "lvl": 2,
   "q": "A transducer has a resonant (center) frequency of 5.0 MHz and a bandwidth of 2.5 MHz (example values). Determine its quality factor.",
   "steps": [
    "① Q ≈ f₀/Δf",
    "② Q = 5.0 MHz / 2.5 MHz",
    "③ Q = 2.0 (단위 없음)",
    "④ 해석: 낮은 Q → 넓은 대역폭 → 영상용 펄스에 적합"
   ],
   "ans": "Q ≈ 2.0",
   "py": "f0_MHz, bw_MHz = 5.0, 2.5\nQ = f0_MHz / bw_MHz\nassert Q == 2.0\nprint('Q =', Q)"
  },
  {
   "lvl": 2,
   "q": "If the backing material of a transducer is changed so that its bandwidth doubles while the center frequency stays the same, what happens to (a) the Q factor and (b) the ring-down time (pulse duration), approximately?",
   "steps": [
    "① Q ≈ f₀/Δf → Δf 2배 → Q는 1/2",
    "② 링다운 시간 ∝ Q/f₀ → f₀ 같으면 1/2",
    "③ 펄스가 짧아짐 → 축 분해능 향상, 감도는 낮아짐"
   ],
   "ans": "(a) Q 절반 (b) 링다운(펄스 길이) 약 절반",
   "py": "f0, bw = 5.0, 2.5\nQ1, Q2 = f0 / bw, f0 / (2 * bw)\nassert Q2 / Q1 == 0.5\n# ring-down time ~ Q/(pi f0)\nt1, t2 = Q1 / (3.14159 * f0), Q2 / (3.14159 * f0)\nassert abs(t2 / t1 - 0.5) < 1e-12\nprint('Q ratio', Q2 / Q1, ', ring-down ratio', t2 / t1)"
  },
  {
   "lvl": 2,
   "q": "The amplitude of a damped oscillator decreases from 10 cm to 5.0 cm in 4.0 s. Assuming exponential decay, what will the amplitude be 12 s after the start?",
   "steps": [
    "① 지수 감소: 같은 시간마다 같은 비율",
    "② 4.0 s마다 절반 → 12 s = 반감 3회",
    "③ 10 × (1/2)³ = 1.25 cm",
    "④ 유효숫자 2자리: 1.3 cm"
   ],
   "ans": "약 1.3 cm (1.25 cm)",
   "py": "import math\nA0, t_half = 10.0, 4.0\nA = A0 * 0.5 ** (12.0 / t_half)\ngamma = math.log(2) / t_half\nassert math.isclose(A, 1.25) and math.isclose(A0 * math.exp(-gamma * 12.0), 1.25)\nprint(f'A(12 s) = {A:.2f} cm')"
  },
  {
   "lvl": 3,
   "q": "A 5.0 MHz pulse travels in soft tissue (c = 1540 m/s). With light damping the pulse contains 3 cycles; with heavier backing it contains 2 cycles. Find the spatial pulse length and axial resolution in each case, in mm.",
   "steps": [
    "① λ = c/f = 1540/5.0×10⁶ = 0.308 mm",
    "② 3 사이클: SPL = 3 × 0.308 = 0.924 mm → 축 분해능 = SPL/2 = 0.462 mm",
    "③ 2 사이클: SPL = 0.616 mm → 축 분해능 = 0.308 mm",
    "④ 감쇠↑ → 사이클 수↓ → 축 분해능 값↓(더 좋음)"
   ],
   "ans": "3 cycles: SPL 0.924 mm, 축 분해능 0.462 mm / 2 cycles: SPL 0.616 mm, 축 분해능 0.308 mm",
   "py": "import math\nc, f = 1540.0, 5.0e6\nlam_mm = c / f * 1e3\nres = {}\nfor n in (3, 2):\n    spl = n * lam_mm\n    res[n] = (spl, spl / 2)\n    print(f'{n} cycles: SPL = {spl:.3f} mm, axial res = {spl/2:.3f} mm')\nassert math.isclose(res[3][1], 0.462) and math.isclose(res[2][1], 0.308)"
  }
 ],
 "traps": [
  {
   "wrong": "공명 진동수로 흔들면 진폭은 이론적으로 무한대가 되므로, 다리 위 행진처럼 어떤 계든 반드시 파괴된다.",
   "why": "무한대 진폭은 감쇠가 전혀 없는 이상화에서만 나온다. 실제 계는 감쇠로 잃는 에너지와 공급 에너지가 같아지는 곳에서 진폭이 정해진다.",
   "fix": "공명 진폭 ≈ Q × 정적 진폭(유한). 감쇠가 작을수록(Q가 클수록) 위험해진다."
  },
  {
   "wrong": "고유진동수가 3 Hz인 용수철을 5 Hz로 계속 흔들면, 정상 상태에서 3 Hz로 진동한다.",
   "why": "처음 과도 구간에는 고유 진동이 섞이지만 감쇠로 사라지고, 정상 상태는 외력의 진동수를 따른다.",
   "fix": "정상 상태 진동수 = 구동 진동수 5 Hz. 고유진동수와의 차이는 진폭을 작게 만들 뿐이다."
  },
  {
   "wrong": "Q가 높은 변환자는 품질(quality)이 좋으니 대역폭도 넓고 영상 분해능도 좋다.",
   "why": "\"quality\"라는 단어에 끌렸다. Q는 감쇠가 얼마나 작은지의 척도이며 Q ≈ f₀/Δf로 대역폭과 반비례한다.",
   "fix": "영상용 펄스 변환자는 낮은 Q(넓은 대역폭, 짧은 펄스)가 유리하다.",
   "py": "for bw in (1.0, 2.5, 5.0):\n    print(f'f0 = 5.0 MHz, bandwidth {bw} MHz -> Q = {5.0/bw:.1f}')\nassert 5.0 / 5.0 < 5.0 / 1.0"
  },
  {
   "wrong": "감쇠재를 최대로 두껍게 붙이면 펄스가 가장 짧아지므로 언제나 최선의 설계다.",
   "why": "감쇠재는 진동 에너지를 흡수하므로 송신 효율과 수신 감도가 떨어진다. 깊은 곳의 약한 에코가 안 보일 수 있다.",
   "fix": "축 분해능(짧은 펄스)과 감도는 trade-off. 용도에 맞게 균형을 잡는다."
  }
 ],
 "essay": {
  "q": "감쇠·강제 진동·공명의 원리를 에너지 관점에서 설명하고, Q 인자·대역폭·링다운의 관계를 이용해 영상용 초음파 변환자에 backing material을 쓰는 이유와 그 대가를 논하라.",
  "intro": "감쇠는 진동 에너지를 잃게 해 진폭을 줄이고, 강제 진동은 외력이 에너지를 공급하는 진동이며, 공명은 구동 진동수가 고유진동수와 맞아 에너지 공급이 최대가 되는 현상이다.",
  "body": [
   "약한 감쇠에서 진폭은 지수적으로 줄지만 진동수는 거의 고유진동수 그대로이며, 감쇠 정도에 따라 과소·임계·과감쇠로 나뉜다.",
   "강제 진동의 정상 상태 진동수는 구동 진동수이고, 구동 진동수가 고유진동수일 때 외력이 속도와 같은 위상이 되어 평균 일률이 최대가 되므로 진폭이 커진다. 진폭은 공급과 손실이 같아지는 곳에서 유한하게 정해진다.",
   "Q ≈ f₀/Δf는 감쇠의 작음을 나타내며, 높은 Q는 긴 링다운·좁은 대역폭, 낮은 Q는 짧은 링다운·넓은 대역폭을 뜻한다.",
   "영상용 변환자는 backing material로 링다운을 줄여 펄스를 짧게 하므로 SPL이 줄고 축 분해능(SPL/2)이 좋아지며 대역폭이 넓어진다. 대가로 에너지 흡수에 따른 감도 저하가 생긴다."
  ],
  "concl": "따라서 변환자 설계는 \"짧고 넓은 펄스(분해능)\"와 \"감도\" 사이의 trade-off를 감쇠로 조절하는 문제이며, 이는 감쇠·공명의 기본 원리에서 바로 나온다.",
  "kw": [
   "damping",
   "resonance",
   "natural frequency",
   "Q factor",
   "bandwidth",
   "ring-down",
   "backing material",
   "axial resolution",
   "sensitivity"
  ]
 },
 "rel": [
  "wv-shm",
  "ea-piezo-transducer",
  "ea-resolution"
 ],
 "runs": [
  "f0 = 1.592 Hz, 관측 주기 = 0.6285 s\nt = 1.257 s 봉우리 0.7777, 예측 0.7777",
  "Q = 10.0, A(w0)/A(0) = 10.00\nbandwidth = 0.160 Hz, f0/Q = 0.159 Hz"
 ]
}
);
