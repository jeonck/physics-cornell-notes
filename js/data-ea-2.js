/* 일반물리 코넬 노트 데이터 (ea2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ea-magnetism-induction",
 "s": "ea",
 "area": "전기·자기",
 "title": "자기와 전자기 유도",
 "kw": [
  "magnetic field",
  "tesla",
  "right-hand rule",
  "electromagnet",
  "Faraday's law",
  "Lenz's law",
  "magnetic flux",
  "transformer"
 ],
 "cues": [
  [
   "자기장(magnetic field)을 만드는 근본 원인은 무엇인가? 막대자석도 같은 원리로 설명되는가?",
   "자기장은 움직이는 전하, 즉 전류가 만든다. 막대자석의 자기장도 원자 속 전자의 운동과 스핀이 같은 방향으로 정렬되어 생긴 것이다. 그래서 N극과 S극은 분리할 수 없고, 자석을 잘라도 각 조각이 다시 N·S를 갖는다."
  ],
  [
   "패러데이 유도 법칙(Faraday's law)에서 유도 기전력을 결정하는 것은 자기장의 '크기'인가 '변화율'인가?",
   "변화율이다. 유도 기전력(emf)은 코일을 지나는 자기 선속(magnetic flux, Φ = BA cos θ)의 시간 변화율에 감은 수 N을 곱한 값이다(emf = −N ΔΦ/Δt). 아무리 센 자기장이라도 변하지 않으면 유도 기전력은 0이다."
  ],
  [
   "렌츠 법칙(Lenz's law)의 음(−) 부호는 무엇을 뜻하며, 어떤 보존 법칙과 연결되는가?",
   "유도 전류는 자신을 만든 선속 변화를 방해하는 방향으로 흐른다. 만약 변화를 돕는 방향이라면 스스로 커지는 전류가 공짜 에너지를 만들게 되므로, 렌츠 법칙은 에너지 보존의 결과다. 자석을 코일에 밀어 넣을 때 반발력이 느껴지는 이유다."
  ],
  [
   "변압기(transformer)가 DC에서는 동작하지 않는 이유는? 승압 변압기는 에너지를 늘리는가? (판단)",
   "변압기는 1차 코일 전류가 계속 변해야 철심 속 선속이 변하고 2차 코일에 기전력이 유도된다. DC는 일정해서 선속 변화가 없으므로 2차 전압이 0이다. 승압하면 전압은 커지지만 이상적인 경우에도 전력은 같아서(Vp·Ip = Vs·Is) 전류가 그만큼 작아진다. 에너지는 늘지 않는다."
  ],
  [
   "하전 입자가 자기장 안에서 힘을 받는 조건은? F = qvB sin θ가 0이 되는 경우를 모두 말하라. (판단)",
   "전하가 움직이고(v ≠ 0), 그 운동 방향이 자기장과 평행하지 않아야 힘을 받는다. q = 0, v = 0, 또는 θ = 0°·180°(자기장과 나란한 운동)이면 힘은 0이다. 힘은 속도에 항상 수직이라 속력은 바꾸지 못하고 방향만 바꾼다(일을 하지 않음)."
  ],
  [
   "MRI와 초음파 영상은 물리적으로 무엇이 다른가? 각각 대비(contrast)를 만드는 것은?",
   "MRI는 강한 정자기장과 라디오파(RF)로 수소 원자핵(양성자)의 신호를 얻어 영상화하고, 초음파는 압전 변환자가 만든 기계적 파동(소리)의 반사를 이용한다. MRI의 대비는 조직의 수소 환경 차이, 초음파의 대비는 음향 임피던스 차이에서 생긴다. 둘 다 X선 같은 전리 방사선을 쓰지 않는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 자기장(magnetic field) B, 단위 tesla(T). 1 G(gauss) = 10⁻⁴ T. 지구 자기장은 지표에서 약 5×10⁻⁵ T(0.5 G), 가장 강한 영구자석은 약 2 T 근처, 초전도 전자석은 10 T 이상(OpenStax College Physics 2e 22.4).\n- 자기장의 원천은 **움직이는 전하(전류)**. 자극(N, S)은 항상 쌍으로 존재.\n- 움직이는 전하가 받는 힘: F = qvB sin θ. 전류가 흐르는 도선이 받는 힘: F = ILB sin θ. 방향은 오른손 법칙(right-hand rule).\n- 전자기 유도(electromagnetic induction): 선속이 **변할 때** 기전력이 생긴다. 패러데이 법칙 emf = −N ΔΦ/Δt, Φ = BA cos θ.\n- 렌츠 법칙(Lenz's law): 유도 전류는 변화를 방해한다(에너지 보존).\n- 변압기(transformer): Vs/Vp = Ns/Np (이상적), 전력 보존 Vp·Ip = Vs·Is. AC에서만 동작.\n\n## 2. 원리 (모델과 직관)\n### 전기와 자기는 하나의 현상\n- 정지한 전하 → 전기장만. 움직이는 전하(전류) → 전기장 + 자기장.\n- 전류가 흐르는 직선 도선 주위에는 동심원 모양의 자기장이 생기고, 도선을 코일(솔레노이드, solenoid)로 감으면 내부에 거의 균일한 자기장이 생긴다. 철심을 넣으면 훨씬 세진다 → 전자석(electromagnet).\n- 반대로 **변하는** 자기장은 전기장을 만들어 도선에 전류를 흘린다 → 발전기(generator), 변압기, 유도 충전.\n\n### 무엇이 무엇을 결정하나\n| 결과 | 결정하는 것 | 결정하지 않는 것 |\n|---|---|---|\n| 자기력 F = qvB sin θ | 전하, 속력, B, 각도 | 정지 전하에는 0 |\n| 유도 기전력 | 감은 수 N, 선속 변화율 ΔΦ/Δt | B의 크기 자체 |\n| 선속 Φ | B, 코일 면적 A, 각도 θ | — |\n| 변압기 2차 전압 | 1차 전압 × 감은 수 비 | DC 입력이면 0 |\n| 발전기 출력 | 회전 속도, N, B, A | — |\n- 선속을 바꾸는 방법은 세 가지: B를 바꾸기(자석을 움직이기, 전류를 바꾸기), 면적 A를 바꾸기, 각도 θ를 바꾸기(회전 → 발전기). 어느 것이든 \"변화\"가 핵심이다.\n\n### 발전기와 송전\n- 발전기: 코일을 자기장 안에서 돌리면 θ가 계속 바뀌어 사인 모양 기전력(교류)이 나온다. 역학적 에너지 → 전기 에너지.\n- 송전은 높은 전압으로 한다. 같은 전력 P = IV를 보낼 때 V가 크면 I가 작아 도선의 I²R 손실이 크게 줄기 때문이다. 변압기가 전압을 쉽게 바꿀 수 있는 AC가 송전에 쓰이는 이유다(아래 계산).\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: 자기력(F)인가, 유도 기전력(emf)인가, 변압기 비인가\n② 자기력: F = qvB sin θ — 각도는 v와 B 사이. 방향은 오른손 법칙, 음전하는 반대\n③ 유도: Φ = BA cos θ 를 처음·나중 계산 → ΔΦ → emf = N ΔΦ/Δt (크기)\n④ 방향: 렌츠 — 늘어나는 선속은 반대로, 줄어드는 선속은 같은 방향으로 보충\n⑤ 변압기: Vs = Vp·Ns/Np, Is = Ip·Np/Ns (이상적), DC면 0\n⑥ 검산: 단위 T·m² = Wb, Wb/s = V / 변화 없으면 0\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\ne = 1.602e-19\n# 자기력: 양성자 2.0×10⁶ m/s, B = 1.5 T, 각도별\nimport math\nfor th in (90, 30, 0):\n    F = e * 2.0e6 * 1.5 * math.sin(math.radians(th))\n    print(f'theta = {th:>2} deg: F = {F:.2e} N')\nassert e * 2.0e6 * 1.5 * math.sin(0) == 0\n# 송전 손실: 100 kW를 저항 5.0 ohm 선로로 보냄 (가상의 값)\nP_W, R_line = 100e3, 5.0\nfor V in (10e3, 100e3):\n    I = P_W / V\n    print(f'V = {V/1e3:.0f} kV: I = {I:.1f} A, loss = {I**2 * R_line:.0f} W')\nassert (P_W / 10e3)**2 / (P_W / 100e3)**2 == 100   # 전압 10배 → 손실 1/100\n~~~\n\n~~~python\nimport math\n# 유도 기전력: 크기가 아니라 '변화율'\nN, A_m2 = 200, 0.010\ndef emf(B1, B2, dt):\n    return N * (B2 - B1) * A_m2 / dt\nprint('0 -> 0.50 T in 0.20 s :', emf(0, 0.50, 0.20), 'V')\nprint('0 -> 0.50 T in 0.10 s :', emf(0, 0.50, 0.10), 'V')\nprint('1.5 T held constant  :', emf(1.5, 1.5, 0.20), 'V')\nassert math.isclose(emf(0, 0.5, 0.2), 5.0)\nassert math.isclose(emf(0, 0.5, 0.1) / emf(0, 0.5, 0.2), 2)\n# MRI 자기장(대략 1~2 T 범위의 1.5 T 예)과 지구 자기장 비교\nprint(f'1.5 T / Earth field = {1.5 / 5e-5:.0e}')\n~~~\n\n## 5. 흔한 오개념과 함정\n- \"자기장이 세면 유도 전류도 크다\" → 변하지 않으면 0. MRI 안에 가만히 있는 도선에는 정자기장만으로는 유도가 없다.\n- \"승압 변압기는 전력을 키운다\" → 이상적이어도 전력 같음, 실제는 약간 손실. 전압이 올라가면 전류가 내려간다.\n- \"정지한 전하도 자석 근처에서 끌린다\" → 자기력은 움직이는 전하에만(F = qvB sin θ). 냉장고 자석이 플라스틱 막대를 당기지 않는 것과 같다.\n- \"N극만 따로 떼어낼 수 있다\" → 자극은 항상 쌍.\n- 각도 함정: F = qvB sin θ의 θ는 v와 B 사이, Φ = BA cos θ의 θ는 B와 코일 면의 **법선**(normal) 사이. 문제에서 \"plane of the loop makes 30° with the field\"라면 법선과의 각은 60°.\n- \"초음파 변환자는 전자석처럼 자기로 소리를 만든다\" → 진단용 변환자는 압전(piezoelectric) 효과로 전기장 ↔ 변형을 바꾼다.\n\n## 6. 초음파로 가는 다리 (MRI와 비교)\n| 항목 | 초음파 (sonography) | MRI |\n|---|---|---|\n| 쓰는 에너지 | 기계적 파동(소리), 대략 2–15 MHz | 정자기장 + 라디오파(RF) |\n| 신호 원천 | 경계의 반사(임피던스 차이) | 수소 원자핵(양성자)의 신호 |\n| 대비를 만드는 것 | 음향 임피던스·산란 | 조직의 수소 환경 차이 |\n| 전리 방사선 | 없음 | 없음 (OpenStax: X선의 위험이 없음) |\n| 변환 장치 | 압전 변환자 | 큰 자석, RF 코일 |\n| 대표 안전 주제 | 열·기계적 생물학적 효과(ALARA) | 강자성 물체 끌림, RF 가열 |\n- OpenStax College Physics for AP Courses 2e 22.11은 MRI 자기장을 \"typically between 1 and 2 T\"라고 쓴다. 지구 자기장의 수만 배.\n- MRI 구역의 금속 물체 반입 규칙, 초음파 장비를 MRI 근처로 옮기는 문제 등은 기관 지침을 따른다.\n- 유도 원리는 병원 장비 곳곳(변압기 전원, 무선 충전, 전자기 간섭(EMI))에 있다. 근처 장비의 전자기 간섭이 초음파 영상에 잡음 줄무늬로 보일 수 있다는 점은 \"신호·증폭·이득(dB)과 동적 범위\"의 잡음 개념과 이어진다.\n\n> 메타인지 포인트: \"유도 = 변화\"를 한 문장으로 말하고, 자석을 넣을 때·멈췄을 때·뺄 때 각각 기전력이 어떻게 되는지 즉답할 수 있는지 점검하라. 변압기 문제는 전압 비만 맞추고 전력 보존(전류 비)을 빠뜨리기 쉽다.",
 "sum": "자기장은 움직이는 전하(전류)가 만들고, 자기력 F = qvB sin θ는 움직이는 전하에만 작용한다. 패러데이 법칙(Faraday's law)에 따라 유도 기전력은 자기 선속의 변화율이 결정하며, 렌츠 법칙은 에너지 보존을 반영한다. 변압기는 AC에서만 동작하고 전력을 늘리지 않으며, 초음파는 압전 변환자의 기계적 파동을, MRI는 자기장과 라디오파를 쓴다.",
 "terms": [
  {
   "en": "magnetic field",
   "ko": "자기장",
   "d": "B, 단위 tesla(T). 1 G = 10⁻⁴ T"
  },
  {
   "en": "right-hand rule",
   "ko": "오른손 법칙",
   "d": "자기력·전류가 만드는 자기장의 방향을 정하는 규칙. 음전하는 반대"
  },
  {
   "en": "magnetic flux",
   "ko": "자기 선속",
   "d": "Φ = BA cos θ, 단위 weber(Wb) = T·m². θ는 면의 법선(normal)과 B 사이"
  },
  {
   "en": "Faraday's law of induction",
   "ko": "패러데이 유도 법칙",
   "d": "emf = −N ΔΦ/Δt. induced emf, induced current"
  },
  {
   "en": "Lenz's law",
   "ko": "렌츠 법칙",
   "d": "유도 전류는 선속 변화를 방해(oppose)하는 방향. 에너지 보존"
  },
  {
   "en": "electromagnet",
   "ko": "전자석",
   "d": "코일 + 철심에 전류를 흘려 만든 자석. 전류를 끄면 자기장도 사라짐"
  },
  {
   "en": "generator",
   "ko": "발전기",
   "d": "코일 회전 → 선속 변화 → 교류 기전력. 역학 → 전기 에너지"
  },
  {
   "en": "transformer",
   "ko": "변압기",
   "d": "Vs/Vp = Ns/Np. step-up(승압), step-down(강압). AC 전용"
  },
  {
   "en": "solenoid",
   "ko": "솔레노이드",
   "d": "촘촘히 감은 코일. 내부 자기장이 거의 균일"
  },
  {
   "en": "electromagnetic interference (EMI)",
   "ko": "전자기 간섭",
   "d": "다른 장비의 변하는 장이 신호선에 잡음을 유도하는 현상"
  },
  {
   "en": "MRI (magnetic resonance imaging)",
   "ko": "자기공명영상",
   "d": "정자기장 + RF로 양성자 신호를 영상화. 비전리"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A proton moves at 2.0×10⁶ m/s perpendicular to a uniform 1.5 T magnetic field. What is the magnitude of the magnetic force on it? Express your answer to two significant figures.",
   "steps": [
    "① F = qvB sin θ, θ = 90° → sin θ = 1",
    "② F = 1.602×10⁻¹⁹ × 2.0×10⁶ × 1.5",
    "③ = 4.8×10⁻¹³ N",
    "④ 힘은 속도에 수직 → 속력은 그대로, 원운동"
   ],
   "ans": "4.8×10⁻¹³ N",
   "py": "import math\nF = 1.602e-19 * 2.0e6 * 1.5 * math.sin(math.radians(90))\nassert abs(F - 4.8e-13) < 0.05e-13\nprint(f'F = {F:.2e} N')"
  },
  {
   "lvl": 2,
   "q": "A 200-turn coil has an area of 0.010 m² and its plane is perpendicular to a magnetic field. The field increases uniformly from 0 to 0.50 T in 0.20 s. What is the magnitude of the average induced emf?",
   "steps": [
    "① 면이 B에 수직 → 법선은 B와 나란 → cos 0° = 1",
    "② ΔΦ = ΔB·A = 0.50 × 0.010 = 5.0×10⁻³ Wb",
    "③ emf = N ΔΦ/Δt = 200 × 5.0×10⁻³ / 0.20",
    "④ = 5.0 V"
   ],
   "ans": "5.0 V",
   "py": "N, A, dB, dt = 200, 0.010, 0.50, 0.20\nemf = N * dB * A / dt\nassert abs(emf - 5.0) < 1e-12\nprint(f'emf = {emf:.1f} V')"
  },
  {
   "lvl": 2,
   "q": "An ideal transformer has 500 turns on its primary and 25 turns on its secondary. The primary is connected to 120 V AC. (a) What is the secondary voltage? (b) If the secondary delivers 2.0 A, what current flows in the primary?",
   "steps": [
    "① Vs = Vp × Ns/Np = 120 × 25/500 = 6.0 V (강압)",
    "② 이상적 → 전력 보존: Vp·Ip = Vs·Is",
    "③ Ip = Vs·Is/Vp = 6.0 × 2.0/120 = 0.10 A",
    "④ 검산: 전압 1/20 → 전류 20배 (2.0 A vs 0.10 A) ✓"
   ],
   "ans": "(a) 6.0 V (b) 0.10 A",
   "py": "Vp, Np, Ns, Is = 120, 500, 25, 2.0\nVs = Vp * Ns / Np\nIp = Vs * Is / Vp\nassert abs(Vs - 6.0) < 1e-12 and abs(Ip - 0.10) < 1e-12\nassert abs(Vp * Ip - Vs * Is) < 1e-12\nprint(Vs, 'V', Ip, 'A')"
  },
  {
   "lvl": 2,
   "q": "A bar magnet is pushed into a coil, producing an induced emf of 0.30 V. What emf results if (a) the magnet is pushed in twice as fast, (b) the magnet is held at rest inside the coil, (c) the coil has three times as many turns and the original speed is used?",
   "steps": [
    "① emf ∝ N × ΔΦ/Δt",
    "② 두 배 빠르게 → Δt 절반 → emf 2배 = 0.60 V",
    "③ 정지 → ΔΦ = 0 → emf = 0",
    "④ N 3배 → emf 3배 = 0.90 V"
   ],
   "ans": "(a) 0.60 V (b) 0 V (c) 0.90 V",
   "py": "base = 0.30\nfast = base * 2\nrest = base * 0\nturns3 = base * 3\nassert (round(fast, 2), rest, round(turns3, 2)) == (0.60, 0.0, 0.90)\nprint(fast, rest, turns3)"
  },
  {
   "lvl": 3,
   "q": "120 V 교류용 강압 변압기(감은 수 비 Np:Ns = 10:1)에 실수로 12 V DC 전지를 1차 코일에 연결했다. 2차 전압은 얼마인가? 그리고 1차 코일에 무슨 일이 생길 수 있는지 옴의 법칙으로 설명하라(1차 코일 저항 2.0 Ω, 예시 값).",
   "steps": [
    "① DC는 일정 → 정상 상태에서 선속 변화 ΔΦ/Δt = 0",
    "② 2차 유도 기전력 = 0 V (연결 순간의 짧은 과도 현상 제외)",
    "③ AC에서는 변하는 선속이 역기전력을 만들어 전류를 제한하지만, DC에서는 코일 저항만 남음",
    "④ I = V/R = 12/2.0 = 6.0 A → 코일 과열 위험(P = I²R = 72 W)"
   ],
   "ans": "2차 전압 0 V. 1차 코일에 6.0 A가 흘러 약 72 W 발열 → 과열 위험",
   "py": "N_s, dPhi_dt = 50, 0.0\nemf_s = N_s * dPhi_dt\nI = 12 / 2.0\nP = I**2 * 2.0\nassert emf_s == 0 and I == 6.0 and P == 72\nprint(emf_s, 'V,', I, 'A,', P, 'W')"
  }
 ],
 "traps": [
  {
   "wrong": "승압 변압기로 120 V를 1200 V로 올리면 같은 전류로 10배의 전력을 얻는다.",
   "why": "변압기는 에너지를 만들지 않는다. 이상적인 경우 Vp·Ip = Vs·Is라 전압이 10배면 전류는 1/10이다.",
   "fix": "전력은 같다(실제는 약간 손실). 2차 전류는 1차 전류의 1/10.",
   "py": "Vp, Ip, ratio = 120, 1.0, 10\nVs, Is = Vp * ratio, Ip / ratio\nprint(Vp * Ip, Vs * Is)\nassert abs(Vp * Ip - Vs * Is) < 1e-9"
  },
  {
   "wrong": "MRI처럼 아주 센 자기장 안에 코일을 가만히 두면 큰 유도 전류가 흐른다.",
   "why": "유도 기전력은 선속의 변화율이 결정한다. 정자기장 안에 정지한 코일의 선속은 변하지 않는다.",
   "fix": "유도 기전력 0. 코일을 움직이거나 돌리거나 장이 바뀔 때만 유도가 생긴다."
  },
  {
   "wrong": "자석의 N극 쪽 끝을 잘라 내면 N극만 있는 자석을 얻는다.",
   "why": "자기장은 전하의 운동에서 생기며 자극은 항상 쌍으로 나타난다. 자기 홀극(monopole)은 관측되지 않았다.",
   "fix": "잘린 각 조각이 다시 N극과 S극을 모두 갖는다."
  },
  {
   "wrong": "코일 면이 자기장과 30°를 이루므로 Φ = BA cos 30°.",
   "why": "Φ = BA cos θ의 θ는 면의 법선(normal)과 B 사이 각이다. 면과 B가 30°면 법선과 B는 60°.",
   "fix": "Φ = BA cos 60° = 0.5 BA (또는 BA sin 30°).",
   "py": "import math\nB, A = 1.0, 1.0\nwrong = B * A * math.cos(math.radians(30))\nright = B * A * math.cos(math.radians(60))\nprint(round(wrong, 3), round(right, 3))\nassert math.isclose(right, B * A * math.sin(math.radians(30)))"
  },
  {
   "wrong": "초음파 변환자는 스피커처럼 코일과 자석으로 진동을 만든다.",
   "why": "진단용 초음파 변환자는 압전 결정을 쓴다. 전압(전기장)을 걸면 결정이 변형되고, 메아리 압력이 오면 전압이 생긴다.",
   "fix": "원리는 압전(piezoelectric) 효과. 상세는 \"압전 효과와 변환자\"."
  }
 ],
 "essay": {
  "q": "전류가 자기장을 만들고 변하는 자기장이 전류를 유도하는 관계를 설명하고, 패러데이·렌츠 법칙이 에너지 보존과 어떻게 연결되는지 논하라. 변압기와 송전, 그리고 MRI와 초음파의 물리적 차이를 함께 서술하라.",
  "intro": "전기와 자기는 하나의 현상의 두 측면으로, 움직이는 전하는 자기장을 만들고 변하는 자기장은 전기장을 만들어 전류를 유도한다.",
  "body": [
   "전류가 흐르는 도선과 코일은 자기장을 만들며, 철심을 넣은 코일은 전자석이 된다. 자기장 안의 움직이는 전하는 F = qvB sin θ의 힘을 받지만 정지 전하나 장과 나란히 움직이는 전하는 힘을 받지 않는다.",
   "패러데이 법칙(Faraday's law)은 유도 기전력이 선속의 변화율에 비례함을 말하며, 렌츠 법칙(Lenz's law)은 유도 전류가 변화를 방해하는 방향임을 말한다. 방해하지 않는다면 에너지가 스스로 불어나므로 이는 에너지 보존의 결과다.",
   "변압기는 교류의 변하는 선속으로 2차 코일에 전압을 유도하며 감은 수 비로 전압을 바꾸지만 전력은 늘리지 않는다. 송전은 전압을 높여 전류를 줄이고 I²R 손실을 줄인다. DC에서는 선속 변화가 없어 변압기가 동작하지 않는다.",
   "MRI는 정자기장과 라디오파로 수소 원자핵의 신호를 얻고, 초음파는 압전 변환자로 만든 기계적 파동의 반사를 이용한다. 둘 다 비전리이지만 대비의 원천(수소 환경 대 음향 임피던스)과 안전 주제(강자성 물체 대 열·기계적 효과)가 다르다."
  ],
  "concl": "전자기 유도의 핵심은 \"변화\"이며, 이 한 원리가 발전기·변압기·병원 장비의 전원과 간섭까지 설명한다.",
  "kw": [
   "magnetic field",
   "Faraday",
   "Lenz",
   "flux",
   "transformer",
   "에너지 보존",
   "MRI",
   "piezoelectric"
  ]
 },
 "rel": [
  "ea-charge-field",
  "ea-ac-electrical-safety",
  "ea-piezo-transducer"
 ],
 "runs": [
  "theta = 90 deg: F = 4.81e-13 N\ntheta = 30 deg: F = 2.40e-13 N\ntheta =  0 deg: F = 0.00e+00 N\nV = 10 kV: I = 10.0 A, loss = 500 W\nV = 100 kV: I = 1.0 A, loss = 5 W",
  "0 -> 0.50 T in 0.20 s : 5.0 V\n0 -> 0.50 T in 0.10 s : 10.0 V\n1.5 T held constant  : 0.0 V\n1.5 T / Earth field = 3e+04"
 ]
},
{
 "id": "ea-ac-electrical-safety",
 "s": "ea",
 "area": "전기·자기",
 "title": "교류와 전기 안전",
 "kw": [
  "alternating current",
  "direct current",
  "rms",
  "peak voltage",
  "grounding",
  "leakage current",
  "GFCI",
  "microshock"
 ],
 "cues": [
  [
   "미국 가정용 전기가 \"120 V\"라고 할 때 그 120 V는 무엇을 뜻하며, 실제 최대 전압은?",
   "120 V는 실효값(rms, root mean square)이다. 정현파에서 V_rms = V₀/√2이므로 최댓값(peak)은 약 170 V이고, 전압은 +170 V와 −170 V 사이를 초당 60번 오간다(OpenStax College Physics 2e 20.5)."
  ],
  [
   "왜 교류에서 평균 전압(0) 대신 rms 값을 쓰는가? (원리)",
   "정현파 전압의 시간 평균은 0이지만 저항의 발열은 V²에 비례해 부호와 무관하게 쌓인다. rms 값은 같은 저항에서 같은 평균 전력을 내는 DC 값과 같도록 정의되어(P_ave = I_rms·V_rms), 전력·발열을 DC처럼 계산할 수 있게 해 준다."
  ],
  [
   "감전의 위험 정도를 직접 결정하는 것은 전압인가 전류인가? 무엇이 그 전류를 정하는가? (판단)",
   "인체 효과를 직접 결정하는 것은 몸을 지나는 전류의 크기, 경로(특히 심장을 지나는지), 지속 시간이다. 그 전류는 접촉 전압과 몸의 저항(피부가 마르거나 젖은 상태, 접촉 면적)으로 정해진다(I = V/R). 그래서 같은 전압도 젖은 피부에서 훨씬 위험하다."
  ],
  [
   "OpenStax 표 20.3의 감전 효과 값들은 어떤 조건에서의 값인가? 이 표를 그대로 적용하면 안 되는 경우는? (판단)",
   "60 Hz 전원, 몸통을 지나는 전형적인 사고 감전, 1초 지속, 평균 남성 기준 값이며 여성은 60–80% 수준이라고 적혀 있다. 피부 저항이 우회되는 경우(카테터 등으로 심장 가까이 전류가 직접 닿는 미세쇼크, microshock)에는 약 1/1000의 전류로도 비슷한 효과가 날 수 있어 표를 그대로 쓰면 안 된다."
  ],
  [
   "접지(grounding)는 어떤 원리로 사람을 보호하는가?",
   "기기 금속 외함을 접지선으로 땅(대지)에 연결해 두면, 내부 절연이 손상되어 외함에 전압이 닿을 때 전류가 저항이 매우 작은 접지선으로 흐른다. 그 큰 전류로 차단기·퓨즈가 끊기고, 외함을 만진 사람의 몸으로 흐르는 전류가 줄어든다. 3구 플러그의 둥근 핀이 접지 경로다."
  ],
  [
   "초음파 검사자가 일상적으로 점검해야 할 전기 안전 위험 요소와 그 물리적 이유는?",
   "전원 케이블의 피복 손상, 변환자 외피·렌즈의 균열, 커넥터 손상, 액체(젤·소독액) 유입이 대표적이다. 절연이 손상되면 정상적으로는 막혀 있던 전류 경로가 생겨 누설전류가 환자나 검사자에게 흐를 수 있고, 젖은 피부는 저항이 낮아 전류가 커진다. 구체 점검 절차와 기준은 장비 매뉴얼과 기관 지침을 따른다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 직류(DC, direct current): 한 방향, 일정. 전지. 교류(AC, alternating current): 방향과 크기가 주기적으로 바뀜. 콘센트.\n- 미국 가정: 120 V rms, 60 Hz. 최대 약 170 V(OpenStax College Physics 2e 20.5).\n- rms: V_rms = V₀/√2, I_rms = I₀/√2, 평균 전력 P_ave = I_rms·V_rms.\n- 전기 위험 두 종류(OpenStax 2e 20.6): 열 위험(thermal hazard, 과도한 전력으로 과열·화재), 감전 위험(shock hazard, 전류가 사람을 지남).\n- 인체 효과는 **전류**·경로·시간이 결정. 피부 저항이 그 전류를 크게 좌우.\n- 접지(grounding), 누전차단기(GFCI), 장비 점검이 방어선.\n\n## 2. 원리 (모델과 직관)\n### rms가 필요한 이유\n- 정현파 v(t) = V₀ sin(2πft)의 평균은 0이지만 발열 P = v²/R은 항상 양수. v²의 평균은 V₀²/2이므로, 같은 열을 내는 DC 전압은 √(V₀²/2) = V₀/√2. 이것이 rms(제곱 → 평균 → 제곱근).\n- 전압계·전기 제품 표기(120 V)는 rms. 절연 설계는 최댓값(약 170 V)을 견뎌야 한다.\n\n### 감전: 전류가 결정, 저항이 조절\n- OpenStax 2e 표 20.3 \"Effects of Electrical Shock as a Function of Current\" (조건: 60 Hz, 몸통 경로, 1초, 평균 남성 기준. 여성은 60–80%):\n\n| 전류 | 효과 (OpenStax 2e 표 20.3) |\n|---|---|\n| 1 mA | 감지 문턱(threshold of sensation) |\n| 5 mA | 무해한 최대 전류 |\n| 10–20 mA | 지속적 근육 수축 시작, 손을 뗄 수 없음(can't let go), 흉근 수축 시 호흡 정지 가능 |\n| 50 mA | 통증 시작 |\n| 100–300+ mA | 심실세동(ventricular fibrillation) 가능, 흔히 치명적 |\n| 300 mA | 화상 시작(전류 밀집 정도에 따라) |\n| 6 A | 지속적 심실 수축·호흡 마비(감전이 끝나면 멈춤), 제세동에 이용 |\n\n- 몸 저항(같은 출처의 예): 마른 피부 약 200 kΩ, 흠뻑 젖은 경우 10.0 kΩ. 120 V에서 I = V/R로 0.60 mA 대 12 mA — 감지 문턱 아래에서 \"손을 뗄 수 없는\" 범위로 넘어간다. (실제 몸 저항은 접촉 면적·경로에 따라 크게 달라지는 단순화 모델)\n- 몸은 흔히 쓰는 50·60 Hz 근처 주파수에 가장 민감하고, AC가 DC보다 위험하다(같은 출처).\n- 미세쇼크(microshock): 피부 저항이 우회되어(예: 심장 가까이 있는 카테터·전극) 전류가 심장에 직접 집중되면 표 값의 약 1/1000 전류로 비슷한 효과가 난다. 개심술 중 20 μA 정도의 전류로 심장을 멈추게 할 수 있다(OpenStax 2e 20.6). 반대로 피부를 통한 일반 감전은 macroshock이라 부른다.\n\n### 보호 장치는 무엇을 하나\n| 장치 | 감지하는 것 | 보호하는 것 |\n|---|---|---|\n| 퓨즈·차단기(breaker) | 과전류(설정값 초과) | 배선 과열·화재(열 위험) |\n| 접지선(ground wire, 3구 플러그) | — (낮은 저항 경로 제공) | 외함 누전 시 사람 대신 접지로 전류가 흐르고 차단기 동작 유도 |\n| 누전차단기 GFCI(ground fault circuit interrupter) | 활선(hot)과 중성선(neutral) 전류의 차이 | 사람 몸을 통한 소량의 누설 경로(감전) |\n| 이중 절연(double insulation) | — | 금속 외함 노출 자체를 막음 |\n- 차단기는 수 A 이상에서 동작하므로 **사람을 감전에서 지키는 장치가 아니다**. 사람에게 위험한 전류(수십 mA)는 차단기 동작 전류보다 훨씬 작다.\n- 누설전류(leakage current): 절연·정전용량 결합을 통해 정상 상태에서도 외함·접촉부로 새는 작은 전류. 허용 한계는 의료기기 규격과 기관 지침으로 정해지며, 정기 점검(전기 안전 검사)의 대상이다. 구체적인 값은 장비 매뉴얼·생의공학(biomedical engineering) 부서 지침을 확인한다.\n\n## 3. 문제 푸는 절차\n~~~text\n① rms인가 peak인가: 문제·표기 확인 (\"120 V outlet\" = rms)\n② 변환: V₀ = √2·V_rms,  I₀ = √2·I_rms,  P_ave = I_rms·V_rms = V_rms²/R\n③ 안전 판단: I = V/R_body (조건 명시: 마른/젖은 피부, 경로)\n④ 표와 비교할 때 표의 조건(60 Hz, 1 s, 몸통 경로)과 microshock 여부 확인\n⑤ 결론은 \"원리 + 지침 확인\"으로. 수치 한계를 지어내지 않기\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\n# rms 정의를 수치로 확인: 한 주기 동안 v² 평균의 제곱근\nV0, n = 170.0, 10000\nmean_v = sum(V0 * math.sin(2 * math.pi * k / n) for k in range(n)) / n\nv_rms = math.sqrt(sum((V0 * math.sin(2 * math.pi * k / n))**2 for k in range(n)) / n)\nprint(f'mean = {mean_v:.3f} V, rms = {v_rms:.1f} V, V0/sqrt2 = {V0/math.sqrt(2):.1f} V')\nassert abs(mean_v) < 1e-6 and math.isclose(v_rms, V0 / math.sqrt(2), rel_tol=1e-6)\nprint(f'120 V rms -> peak {120 * math.sqrt(2):.0f} V')\n~~~\n\n~~~python\nimport math\n# OpenStax 2e 20.6의 예시 몸 저항으로 120 V 접촉 전류 비교 (단순화 모델)\ntable = [(1, 'sensation'), (5, 'max harmless'), (10, \"can't let go\"), (50, 'pain'), (100, 'fibrillation possible')]\ndef effect(I_mA):\n    label = 'below sensation'\n    for th, name in table:\n        if I_mA >= th:\n            label = name\n    return label\nfor skin, R_ohm in (('dry', 200e3), ('wet', 10.0e3)):\n    I_mA = 120 / R_ohm * 1000\n    print(f'{skin}: I = {I_mA:.2f} mA -> {effect(I_mA)}')\nassert math.isclose(120 / 10.0e3 / (120 / 200e3), 20)\n~~~\n\n## 5. 흔한 오개념과 함정\n- \"120 V AC의 최대 전압은 120 V\" → 120 V는 rms, 최댓값은 약 170 V.\n- \"전압이 높을수록 무조건 위험하고, 낮으면 안전\" → 효과를 정하는 것은 전류(와 경로·시간). 저항이 낮으면(젖은 피부, 피부 우회) 낮은 전압도 위험할 수 있다.\n- \"차단기가 있으니 감전으로부터 안전\" → 차단기는 배선 과열 방지용. 사람에게 위험한 전류는 그보다 훨씬 작다.\n- \"접지선에는 평소에도 전류가 흐른다\" → 정상 상태에서는 거의 흐르지 않는다. 고장 시에 쓰이는 안전 경로다.\n- \"느끼지 못하는 작은 누설전류는 환자에게 무해\" → 피부 저항이 우회된 환자(microshock)에게는 표 값의 약 1/1000 수준도 위험할 수 있다(OpenStax).\n- \"3구 플러그의 접지 핀을 빼도 기기는 잘 동작하니 문제없다\" → 동작과 안전은 별개. 접지 경로가 사라진다.\n\n## 6. 초음파로 가는 다리\n- SPI 시험 도메인 \"Provide Clinical Safety & Quality Assurance\"(10%)에는 장비 안전·품질관리가 포함된다. 물리적 원리(누설전류, 접지, 절연)를 이해하면 점검 항목의 \"이유\"가 보인다.\n- 검사 전 눈으로 확인할 것: 전원 케이블·변환자 케이블의 피복 손상, 변환자 외피·렌즈의 균열, 커넥터 상태, 액체 유입 흔적. 손상이 보이면 사용을 멈추고 기관 절차에 따라 보고한다(절차·판정은 장비 매뉴얼·기관 지침).\n- 젤·액체가 많은 환경, 피부가 젖은 환자, 카테터·전극이 있는 환자에서 전기 안전의 중요성이 커지는 이유는 모두 \"저항 감소 → 같은 전압에서 전류 증가\"로 설명된다.\n\n> 메타인지 포인트: \"120 V가 위험한가?\"라는 질문에 \"전류·경로·시간이 결정하고, 저항(피부 상태·피부 우회 여부)이 그 전류를 정한다\"로 답할 수 있는지 점검하라. 수치를 말할 때는 출처의 조건(60 Hz, 1 s, 몸통 경로)을 함께 말하는 습관이 기술사 수준의 정확성이다.",
 "sum": "교류(AC)는 rms 값으로 표기하며(V_rms = V₀/√2), 미국 가정의 120 V rms는 최댓값이 약 170 V, 60 Hz다. 감전의 인체 효과는 전류·경로·시간이 결정하고 피부 저항이 그 전류를 좌우하며, 피부가 우회되는 미세쇼크(microshock)에서는 훨씬 작은 전류도 위험하다. 접지(grounding)·GFCI·장비 점검이 누설전류(leakage current) 위험을 막는다.",
 "terms": [
  {
   "en": "alternating current (AC)",
   "ko": "교류",
   "d": "방향·크기가 주기적으로 바뀜. 미국 60 Hz"
  },
  {
   "en": "direct current (DC)",
   "ko": "직류",
   "d": "한 방향 일정. 전지"
  },
  {
   "en": "rms (root mean square)",
   "ko": "실효값",
   "d": "V_rms = V₀/√2. \"120 V outlet\"은 rms 값"
  },
  {
   "en": "peak voltage",
   "ko": "최댓값(첨두 전압)",
   "d": "V₀ = √2·V_rms. 120 V rms → 약 170 V"
  },
  {
   "en": "grounding (earthing)",
   "ko": "접지",
   "d": "외함을 낮은 저항 경로로 대지에 연결. 3구 플러그의 ground pin"
  },
  {
   "en": "leakage current",
   "ko": "누설전류",
   "d": "절연·정전용량 결합을 통해 새는 작은 전류. 정기 전기 안전 검사 대상"
  },
  {
   "en": "GFCI (ground fault circuit interrupter)",
   "ko": "누전차단기",
   "d": "hot·neutral 전류 차이를 감지해 차단"
  },
  {
   "en": "macroshock / microshock",
   "ko": "거시쇼크 / 미세쇼크",
   "d": "피부를 통한 감전 / 피부를 우회해 심장에 직접 닿는 전류"
  },
  {
   "en": "ventricular fibrillation",
   "ko": "심실세동",
   "d": "심실이 불규칙하게 떨려 혈액을 내보내지 못하는 상태. 감전의 치명적 결과"
  },
  {
   "en": "thermal hazard / shock hazard",
   "ko": "열 위험 / 감전 위험",
   "d": "OpenStax의 전기 위험 분류. 과열·화재 대 사람을 지나는 전류"
  },
  {
   "en": "double insulation",
   "ko": "이중 절연",
   "d": "금속 부분이 사용자에게 노출되지 않도록 절연을 두 겹으로 한 설계"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A household outlet in the United States supplies 120 V rms at 60 Hz. What is the peak voltage? Round to three significant figures.",
   "steps": [
    "① V₀ = √2 × V_rms",
    "② = 1.414 × 120 = 169.7 V",
    "③ 유효숫자 3자리 → 170 V",
    "④ 전압은 +170 V ~ −170 V를 초당 60번 오간다"
   ],
   "ans": "약 170 V",
   "py": "import math\nV0 = math.sqrt(2) * 120\nassert round(V0, -1) == 170\nprint(f'V0 = {V0:.1f} V')"
  },
  {
   "lvl": 2,
   "q": "A 60.0 W incandescent bulb is connected to a 120 V rms outlet. Find (a) the rms current, (b) the peak current, and (c) the bulb resistance at operating temperature.",
   "steps": [
    "① P_ave = I_rms·V_rms → I_rms = 60.0/120 = 0.500 A",
    "② I₀ = √2 × 0.500 = 0.707 A",
    "③ R = V_rms/I_rms = 120/0.500 = 240 Ω",
    "④ 검산: V_rms²/R = 14400/240 = 60.0 W ✓"
   ],
   "ans": "(a) 0.500 A (b) 0.707 A (c) 240 Ω",
   "py": "import math\nIrms = 60.0 / 120\nI0 = math.sqrt(2) * Irms\nR = 120 / Irms\nassert Irms == 0.5 and round(I0, 3) == 0.707 and R == 240\nassert math.isclose(120**2 / R, 60.0)\nprint(Irms, round(I0, 3), R)"
  },
  {
   "lvl": 2,
   "q": "OpenStax College Physics 2e 20.6의 예시 몸 저항(마른 피부 약 200 kΩ, 흠뻑 젖은 경우 10.0 kΩ)을 쓰고, 120 V에 몸이 직접 닿는 단순화 모델을 가정하라. 각 경우의 전류를 mA로 구하고, 같은 책 표 20.3의 어느 효과 범위에 해당하는지 판단하라.",
   "steps": [
    "① I = V/R",
    "② 마른 피부: 120/200×10³ = 6.0×10⁻⁴ A = 0.60 mA → 감지 문턱(1 mA) 아래",
    "③ 젖은 피부: 120/10.0×10³ = 0.012 A = 12 mA → 10–20 mA 범위(손을 뗄 수 없음)",
    "④ 비율 20배: 저항이 1/20 → 전류 20배",
    "⑤ 한계: 실제 저항은 접촉 면적·경로에 따라 달라짐"
   ],
   "ans": "마른 피부 0.60 mA(감지 문턱 아래), 젖은 피부 12 mA(근육 수축·손을 뗄 수 없는 범위)",
   "py": "I_dry = 120 / 200e3 * 1000\nI_wet = 120 / 10.0e3 * 1000\nassert abs(I_dry - 0.60) < 1e-9 and I_dry < 1\nassert abs(I_wet - 12) < 1e-9 and 10 <= I_wet <= 20\nprint(f'dry {I_dry:.2f} mA, wet {I_wet:.1f} mA')"
  },
  {
   "lvl": 2,
   "q": "A person touches a live 120 V conductor. If their skin becomes wet and their body resistance drops to one-half of its dry value, by what factor does (a) the current through the body and (b) the power delivered to the body change?",
   "steps": [
    "① 전압 일정: I = V/R → R이 1/2이면 I는 2배",
    "② P = V²/R → R이 1/2이면 P도 2배",
    "③ (P = I²R로 확인: 4 × 1/2 = 2배)"
   ],
   "ans": "(a) 2배 (b) 2배",
   "py": "V, R = 120.0, 1000.0\nI1, I2 = V / R, V / (R / 2)\nP1, P2 = V**2 / R, V**2 / (R / 2)\nassert I2 / I1 == 2 and P2 / P1 == 2\nassert abs(I2**2 * (R / 2) - P2) < 1e-9\nprint(I2 / I1, P2 / P1)"
  },
  {
   "lvl": 3,
   "q": "OpenStax College Physics 2e states that when skin resistance is bypassed, currents about 1/1000 of those in Table 20.3 produce similar effects. Using the table value of 100 mA for possible ventricular fibrillation, estimate the corresponding microshock current in μA. Why is this relevant to patients with catheters or internal electrodes?",
   "steps": [
    "① 100 mA × 1/1000 = 0.100 mA",
    "② 0.100 mA = 100 μA",
    "③ 같은 출처: 개심술 중 20 μA로 심장을 멈출 수 있음 → 같은 크기 수준",
    "④ 카테터·전극이 심장 가까이 낮은 저항 경로를 만들면 감지조차 안 되는 누설전류도 위험"
   ],
   "ans": "약 100 μA (0.1 mA). 피부 저항이 우회되면 느끼지 못하는 누설전류도 심장에 위험할 수 있다",
   "py": "I_macro_mA = 100\nI_micro_uA = I_macro_mA / 1000 * 1000\nassert I_micro_uA == 100\nassert I_micro_uA / 1000 < 1   # below the 1 mA sensation threshold\nprint(I_micro_uA, 'uA')"
  }
 ],
 "traps": [
  {
   "wrong": "미국 콘센트는 120 V이므로 절연은 최대 120 V만 견디면 된다.",
   "why": "120 V는 rms 값이다. 정현파의 최댓값은 √2배인 약 170 V다.",
   "fix": "최댓값 V₀ = √2 × 120 ≈ 170 V를 기준으로 생각해야 한다.",
   "py": "import math\nprint(round(math.sqrt(2) * 120, 1))\nassert math.sqrt(2) * 120 > 169"
  },
  {
   "wrong": "12 V는 낮은 전압이라 어떤 상황에서도 인체에 위험하지 않다.",
   "why": "인체 효과는 전류·경로·시간이 결정한다. 피부 저항이 우회되면(microshock) 매우 작은 전압·전류로도 심장에 위험할 수 있다.",
   "fix": "전압만으로 안전을 판단하지 말고 저항(피부 상태, 접촉 경로)과 전류를 함께 본다."
  },
  {
   "wrong": "회로에 15 A 차단기가 있으니 사람이 감전되면 차단기가 끊어 보호해 준다.",
   "why": "차단기는 수 A 이상의 과전류로 배선 과열을 막는 장치다. 사람에게 위험한 전류는 수십 mA 수준으로 차단기 동작 전류보다 훨씬 작다.",
   "fix": "사람 보호는 접지·GFCI·이중 절연·장비 점검이 담당한다."
  },
  {
   "wrong": "누설전류는 너무 작아서 사람이 느끼지도 못하니 환자에게 영향이 없다.",
   "why": "OpenStax에 따르면 피부가 우회되면 표 값의 약 1/1000 전류로도 비슷한 효과가 난다. 감지 문턱(1 mA)보다 훨씬 작은 전류도 위험할 수 있다.",
   "fix": "누설전류는 정기 전기 안전 검사로 관리하며, 한계와 절차는 의료기기 규격·기관 지침을 따른다."
  },
  {
   "wrong": "변환자 외피에 작은 금이 갔지만 영상이 잘 나오니 그대로 써도 된다.",
   "why": "영상 품질과 전기 안전은 별개다. 외피 균열은 절연 손상이 되어 젤·소독액이 들어가거나 환자·검사자에게 전류 경로가 생길 수 있다.",
   "fix": "사용을 멈추고 기관 절차에 따라 보고·점검한다(판정은 장비 매뉴얼·기관 지침)."
  }
 ],
 "essay": {
  "q": "교류의 rms 개념과 그 필요성을 설명하고, 감전 위험을 결정하는 물리량을 OpenStax 표의 조건과 함께 논하라. 접지·누전차단기·장비 점검이 각각 어떤 원리로 위험을 줄이는지, 초음파 검사 환경과 연결해 서술하라.",
  "intro": "교류 전력은 평균이 0인 정현파이지만 발열은 부호와 무관하게 쌓이므로 rms 값으로 다루며, 전기 안전은 \"몸을 지나는 전류\"를 줄이는 원리로 정리된다.",
  "body": [
   "rms는 제곱-평균-제곱근으로, 같은 저항에서 같은 평균 전력을 내는 DC 값이다. 미국 가정의 120 V rms는 최댓값이 약 170 V이고 60 Hz로 바뀐다.",
   "인체 효과는 전류의 크기·경로·지속 시간이 결정하며, OpenStax 표 20.3은 60 Hz, 1초, 몸통 경로 조건에서 1 mA 감지, 10–20 mA 근육 수축, 100–300 mA 이상 심실세동 가능을 제시한다. 피부 저항이 마른 상태 약 200 kΩ에서 젖은 상태 10.0 kΩ으로 떨어지면 같은 전압에서 전류가 20배가 된다.",
   "피부가 우회되는 미세쇼크에서는 약 1/1000의 전류로도 비슷한 효과가 나므로, 카테터·전극이 있는 환자에게는 느끼지 못하는 누설전류도 위험하다.",
   "접지는 외함 누전 시 낮은 저항 경로로 전류를 돌려 차단기를 동작시키고, GFCI는 활선과 중성선 전류 차이를 감지해 사람을 통한 누설을 끊으며, 차단기 자체는 배선 과열을 막는다. 케이블·변환자 외피 점검은 절연 손상으로 생기는 전류 경로를 미리 찾는 일이다."
  ],
  "concl": "결국 전기 안전의 핵심은 전압이 아니라 전류와 그 경로를 통제하는 것이며, 구체적 한계와 절차는 장비 매뉴얼과 기관 지침으로 확인해야 한다.",
  "kw": [
   "rms",
   "170 V",
   "current",
   "microshock",
   "grounding",
   "GFCI",
   "leakage current",
   "ventricular fibrillation"
  ]
 },
 "rel": [
  "ea-circuits-power",
  "ea-current-ohm",
  "ea-bioeffects-safety"
 ],
 "runs": [
  "mean = 0.000 V, rms = 120.2 V, V0/sqrt2 = 120.2 V\n120 V rms -> peak 170 V",
  "dry: I = 0.60 mA -> below sensation\nwet: I = 12.00 mA -> can't let go"
 ]
},
{
 "id": "ea-signals-gain",
 "s": "ea",
 "area": "전기·자기",
 "title": "신호·증폭·이득(dB)과 동적 범위",
 "kw": [
  "gain",
  "decibel",
  "amplifier",
  "signal-to-noise ratio",
  "dynamic range",
  "compression",
  "analog-to-digital converter",
  "time gain compensation"
 ],
 "cues": [
  [
   "전압(진폭) 비율의 dB는 20 log₁₀, 전력(세기) 비율의 dB는 10 log₁₀인 이유는? (원리)",
   "전력은 전압(진폭)의 제곱에 비례한다(P ∝ V²). 전력비 10 log₁₀(P₂/P₁) = 10 log₁₀((V₂/V₁)²) = 20 log₁₀(V₂/V₁)이므로, 같은 신호 변화를 어느 쪽으로 계산해도 같은 dB가 나오도록 진폭에는 20을 쓴다."
  ],
  [
   "수신 이득(receiver gain)을 올리면 신호대잡음비(SNR)는 좋아지는가? (판단)",
   "좋아지지 않는다. 증폭기는 입력에 들어온 신호와 잡음을 똑같이 키우므로 영상은 밝아지지만 SNR은 그대로다(증폭기 자체가 잡음을 더하면 오히려 약간 나빠질 수 있다). SNR을 높이려면 원래 신호를 키우거나(송신 출력) 잡음을 줄이는(평균화 등) 방법이 필요하다."
  ],
  [
   "영상이 전체적으로 어두울 때 송신 출력(output power)과 수신 이득(gain) 중 무엇을 먼저 조정하는 것이 일반적으로 교육되는가? 그 이유는? (판단)",
   "수신 이득을 먼저 올리는 것이 ALARA 원칙에 맞는다고 일반적으로 교육된다. 이득은 이미 돌아온 신호를 전기적으로 키울 뿐 환자에게 들어가는 에너지를 늘리지 않지만, 출력을 올리면 환자 노출이 늘어난다. 실제 조작 기준은 장비 매뉴얼·기관 지침을 따른다."
  ],
  [
   "dB 이득을 여러 단 거치면 왜 \"더하기\"로 계산할 수 있는가?",
   "각 단의 비율은 곱해지는데, 로그는 곱을 합으로 바꾸기 때문이다(log(ab) = log a + log b). 20 dB(×10 진폭)와 26 dB(약 ×20) 두 단은 46 dB(약 ×200)이다. 감쇠도 같은 원리로 음수 dB를 더한다."
  ],
  [
   "동적 범위(dynamic range)란 무엇이며, 메아리 신호의 동적 범위를 화면에 그대로 보여 주지 못하는 이유는?",
   "동적 범위는 계(신호)가 다룰 수 있는 가장 큰 값과 가장 작은 값의 비를 dB로 나타낸 것이다. 강한 경계 반사와 약한 조직 산란 메아리는 진폭 차가 매우 커서, 화면·눈이 구별할 수 있는 밝기 단계보다 넓다. 그래서 압축(compression)으로 큰 범위를 작은 범위에 대응시켜 약한 신호와 강한 신호가 함께 보이게 한다."
  ],
  [
   "시간 이득 보상(TGC)은 어떤 물리 현상을 보정하며, 왜 \"시간\"인가?",
   "깊은 곳에서 돌아오는 메아리는 왕복 경로가 길어 감쇠(attenuation)가 더 크다. 깊이는 메아리가 돌아온 시간에 비례하므로(왕복 13 μs당 1 cm), 늦게 도착한 메아리일수록 이득을 더 주어 같은 반사체가 깊이와 무관하게 비슷한 밝기로 보이게 한다. 상세는 \"감쇠: 흡수·산란·반사\"."
  ]
 ],
 "notes": "## 1. 한눈에\n- 변환자는 메아리 압력을 작은 **전압 신호**로 바꾼다. 이 신호는 증폭(amplification) → 보상(TGC) → 압축(compression) → 디지털 변환 → 표시를 거친다.\n- 이득(gain): 출력/입력 비율. dB로는 진폭(전압) 20 log₁₀(V_out/V_in), 전력(세기) 10 log₁₀(P_out/P_in).\n- dB는 **비율**이다. 0 dB = 비율 1(변화 없음), +6 dB ≈ 진폭 2배, +20 dB = 진폭 10배, −3 dB ≈ 전력 절반.\n- 신호대잡음비(SNR, signal-to-noise ratio): 신호와 잡음의 비. 수신 이득으로는 개선되지 않는다.\n- 동적 범위(dynamic range): 최대/최소 비율(dB). 압축으로 표시 가능한 범위에 맞춘다.\n- 이 사이트는 dB 계산 기술보다 **물리적 의미**에 집중한다(로그 계산 연습은 대수 사이트에 있음).\n\n## 2. 원리 (모델과 직관)\n### 왜 dB인가\n- 메아리 진폭은 강한 경계 반사부터 약한 산란까지 여러 자릿수에 걸쳐 있다. 로그 눈금은 이 넓은 범위를 다루기 쉬운 숫자로 만들고, 여러 단의 곱을 더하기로 바꾼다.\n- 사람의 감각(소리 크기, 밝기)도 대략 로그에 가깝게 반응한다는 점이 dB가 널리 쓰이는 또 다른 이유다.\n\n### dB 감각 표\n| dB | 전력(세기) 비 | 진폭(전압) 비 |\n|---|---|---|\n| 0 | 1 | 1 |\n| +3 | 약 2 | 약 1.41 |\n| +6 | 약 4 | 약 2 |\n| +10 | 10 | 약 3.16 |\n| +20 | 100 | 10 |\n| +40 | 10,000 | 100 |\n| −30 | 0.001 | 약 0.0316 |\n- 같은 행의 두 비율은 같은 물리적 변화를 두 관점으로 본 것이다(전력 = 진폭²).\n\n### 무엇이 무엇을 결정하나\n| 조정·요소 | 바꾸는 것 | 바꾸지 않는 것 |\n|---|---|---|\n| 송신 출력(output power) | 들어가는 에너지, 메아리 신호 크기, SNR, 환자 노출 | — |\n| 수신 이득(receiver gain) | 신호와 잡음의 크기(영상 밝기) | SNR, 환자 노출 |\n| TGC | 깊이(시간)별 이득 | 얕은 곳의 이득(설정에 따라) |\n| 압축(compression) | 표시되는 동적 범위(대비) | 수신된 원래 신호의 크기 |\n| 평균화(frame averaging 등) | 무작위 잡음 감소 → SNR 개선 | 시간 해상도(느려짐) |\n- 무작위 잡음은 N번 평균하면 진폭 SNR이 약 √N배 좋아진다(신호는 그대로 더해지고 무작위 잡음은 √N으로만 자람). dB로는 10 log₁₀ N.\n\n### 아날로그 → 디지털 맛보기\n- 아날로그-디지털 변환기(ADC)는 전압을 N비트 정수로 바꾼다. 단계 수 2ᴺ, 이상적인 동적 범위는 약 20 log₁₀(2ᴺ) ≈ 6.02N dB. 비트가 하나 늘 때마다 약 6 dB.\n- 샘플링 속도가 신호 최고 주파수의 2배보다 낮으면 앨리어싱이 생긴다. 상세는 \"앨리어싱과 나이퀴스트 한계\".\n\n## 3. 문제 푸는 절차\n~~~text\n① 진폭(전압·압력)인가, 전력(세기)인가 → 20 log 또는 10 log\n② dB → 비율: 진폭 10^(dB/20), 전력 10^(dB/10)\n③ 여러 단: dB는 더하고 비율은 곱한다\n④ 판단 문제: 신호와 잡음이 각각 어떻게 변하나 → SNR 변화\n⑤ 검산: +6 dB ≈ 진폭 2배, +3 dB ≈ 전력 2배, 0 dB = 1\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\ndef db_amp(r):  return 20 * math.log10(r)\ndef db_pow(r):  return 10 * math.log10(r)\n# 같은 변화를 두 관점으로: 진폭 2배 = 전력 4배\nprint(f'amp x2: {db_amp(2):.2f} dB, power x4: {db_pow(4):.2f} dB')\nassert math.isclose(db_amp(2), db_pow(4))\n# 여러 단: dB 합 = 비율 곱\ng1, g2 = 20, 26\nratio = 10**(g1 / 20) * 10**(g2 / 20)\nprint(f'{g1} dB + {g2} dB = {g1 + g2} dB -> amplitude x{ratio:.0f}')\nassert math.isclose(db_amp(ratio), g1 + g2)\n# 수신 이득은 SNR을 바꾸지 않는다\nS, N, G = 1.0e-3, 1.0e-5, 100\nprint(f'SNR before {db_amp(S / N):.0f} dB, after gain {db_amp(G * S / (G * N)):.0f} dB')\nassert math.isclose(S / N, (G * S) / (G * N))\n~~~\n\n~~~python\nimport math\n# ADC 비트 수와 이상적 동적 범위\nfor bits in (8, 10, 12, 16):\n    print(f'{bits:>2} bits: {2**bits:>6} levels, ~{20 * math.log10(2**bits):.1f} dB')\n# 평균화: N회 평균 → 진폭 SNR √N배 = 10 log10 N dB\nfor N in (4, 16):\n    print(f'average {N}: SNR +{20 * math.log10(math.sqrt(N)):.1f} dB')\nassert math.isclose(20 * math.log10(math.sqrt(16)), 10 * math.log10(16))\n~~~\n\n## 5. 흔한 오개념과 함정\n- 전압·진폭 비율에 10 log를 쓰는 실수 → 진폭은 20 log. 문제의 양이 \"voltage, amplitude, pressure\"인지 \"power, intensity\"인지 먼저 본다.\n- \"이득을 올리면 잡음이 줄고 영상이 깨끗해진다\" → 신호와 잡음이 함께 커진다. SNR은 그대로.\n- \"0 dB = 신호 없음\" → 0 dB는 비율 1. 입력과 출력이 같다는 뜻.\n- \"20 dB + 20 dB = 400배\" → 진폭으로 10 × 10 = 100배(40 dB). dB 합은 비율의 곱이다.\n- \"영상이 어두우면 출력부터 올린다\" → 일반적으로 교육되는 순서는 수신 이득 먼저(ALARA). 출력은 환자 노출을 늘린다.\n- \"압축은 신호를 증폭한다\" → 압축은 큰 범위를 작은 범위에 대응시키는 것(대비 조정)이지 전체를 키우는 것이 아니다.\n\n## 6. 초음파로 가는 다리\n- SPI 도메인 \"Optimize Sonographic Images\"(26%)의 세부에 TGC, dynamic range, harmonic imaging 등이 있다. 각 조정이 \"신호·잡음·노출 중 무엇을 바꾸나\"를 표로 말할 수 있으면 조작 문제의 원리가 보인다.\n- TGC 크기 감각(예시): 연부조직 감쇠를 약 0.5 dB/cm/MHz로 근사하면(근사값), 5 MHz에서 깊이 6 cm 반사체는 왕복 12 cm라 약 30 dB 감쇠 → 진폭 약 1/31.6. TGC가 이만큼을 깊이(시간)에 따라 보상한다.\n- 전자기 간섭(EMI)으로 생긴 잡음 줄무늬는 이득을 올려도 함께 커진다. 잡음은 원천을 없애야 줄어든다(원인 점검은 기관 절차).\n\n> 메타인지 포인트: 각 조정 손잡이마다 \"신호를 바꾸나, 잡음을 바꾸나, 환자 노출을 바꾸나\"를 즉답할 수 있는지 점검하라. dB 문제는 계산보다 \"진폭인가 전력인가\"의 판단에서 먼저 틀린다.",
 "sum": "이득(gain)과 감쇠는 dB로 나타내며 진폭(전압)은 20 log₁₀, 전력(세기)은 10 log₁₀를 쓰고, 여러 단의 dB는 더한다. 수신 이득은 신호와 잡음을 함께 키워 SNR을 바꾸지 않고, 동적 범위(dynamic range)가 넓은 메아리는 압축(compression)으로 표시 범위에 맞추며, TGC는 깊이에 따른 감쇠를 시간별 이득으로 보상한다.",
 "terms": [
  {
   "en": "gain",
   "ko": "이득",
   "d": "출력/입력 비율. \"increase the overall gain\" = 전체 밝기 증가(수신 증폭)"
  },
  {
   "en": "decibel (dB)",
   "ko": "데시벨",
   "d": "비율의 로그 표현. 진폭 20 log₁₀, 전력 10 log₁₀"
  },
  {
   "en": "amplifier",
   "ko": "증폭기",
   "d": "신호를 키우는 회로. 입력 잡음도 함께 키움"
  },
  {
   "en": "signal-to-noise ratio (SNR)",
   "ko": "신호대잡음비",
   "d": "신호/잡음. 수신 이득으로는 개선 안 됨"
  },
  {
   "en": "dynamic range",
   "ko": "동적 범위",
   "d": "최대/최소 신호 비(dB). \"narrow dynamic range\" = 대비 높은 영상"
  },
  {
   "en": "compression",
   "ko": "압축",
   "d": "넓은 신호 범위를 표시 가능한 범위로 줄이는 처리"
  },
  {
   "en": "time gain compensation (TGC)",
   "ko": "시간 이득 보상",
   "d": "깊이(도착 시간)에 따라 이득을 달리해 감쇠 보상. depth gain compensation이라고도 함"
  },
  {
   "en": "output power",
   "ko": "송신 출력",
   "d": "변환자로 내보내는 에너지. 올리면 SNR 개선, 환자 노출 증가"
  },
  {
   "en": "analog-to-digital converter (ADC)",
   "ko": "아날로그-디지털 변환기",
   "d": "N비트 → 2ᴺ 단계, 이상적으로 약 6.02N dB"
  },
  {
   "en": "ALARA",
   "ko": "알라라 원칙",
   "d": "As Low As Reasonably Achievable. 진단에 필요한 최소 노출"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An amplifier receives a 2.0 mV input signal and produces a 0.40 V output. What is its voltage gain as a ratio and in decibels? Round the decibel value to the nearest whole number.",
   "steps": [
    "① 단위 맞추기: 0.40 V = 400 mV",
    "② 비율 = 400/2.0 = 200",
    "③ 진폭(전압) → 20 log₁₀(200) = 46.0 dB",
    "④ 검산: 20 dB(×10) + 20 dB(×10) + 6 dB(×2) = 46 dB ✓"
   ],
   "ans": "비율 200, 약 46 dB",
   "py": "import math\nratio = 0.40 / 2.0e-3\ndB = 20 * math.log10(ratio)\nassert math.isclose(ratio, 200) and round(dB) == 46\nprint(f'ratio = {ratio:.0f}, gain = {dB:.1f} dB')"
  },
  {
   "lvl": 2,
   "q": "Two amplifier stages with gains of 20 dB and 26 dB are connected in series. What is the overall gain in decibels, and approximately what is the overall voltage-amplitude ratio?",
   "steps": [
    "① 직렬 단: dB는 더한다 → 20 + 26 = 46 dB",
    "② 진폭 비 = 10^(46/20) = 199.5 ≈ 200",
    "③ 각 단 확인: 10^(20/20) = 10, 10^(26/20) ≈ 19.95 → 곱 ≈ 200"
   ],
   "ans": "46 dB, 진폭 약 200배",
   "py": "import math\ntotal_dB = 20 + 26\nratio = 10**(20 / 20) * 10**(26 / 20)\nassert total_dB == 46 and abs(ratio - 200) < 1\nassert math.isclose(20 * math.log10(ratio), total_dB)\nprint(total_dB, 'dB, x', round(ratio, 1))"
  },
  {
   "lvl": 2,
   "q": "A sonographer increases the receiver gain by 6 dB. Approximately what happens to (a) the echo signal amplitude, (b) the noise amplitude, and (c) the signal-to-noise ratio? Does the patient exposure change?",
   "steps": [
    "① +6 dB → 진폭 10^(6/20) ≈ 2.0배",
    "② 증폭기는 신호와 잡음을 똑같이 2배로",
    "③ SNR = 2S/2N = S/N → 변화 없음",
    "④ 수신 이득은 돌아온 신호의 전기적 증폭 → 환자 노출 변화 없음"
   ],
   "ans": "(a) 약 2배 (b) 약 2배 (c) 변화 없음. 환자 노출도 변화 없음",
   "py": "import math\ng = 10**(6 / 20)\nS, N = 1.0, 0.01\nassert abs(g - 2.0) < 0.01\nassert math.isclose((g * S) / (g * N), S / N)\nprint(f'amplitude x{g:.3f}, SNR unchanged')"
  },
  {
   "lvl": 2,
   "q": "메아리 신호(가상의 값) 중 가장 강한 것이 1.0 V, 가장 약한 것이 10 μV이다. ① 이 신호의 동적 범위를 dB로 구하라. ② 표시 장치가 40 dB 범위만 보여 줄 수 있다면(예시 값) 어떤 처리가 필요하며, 그 처리는 무엇을 바꾸는가?",
   "steps": [
    "① 비 = 1.0 / 10×10⁻⁶ = 1.0×10⁵",
    "② 진폭 → 20 log₁₀(10⁵) = 100 dB",
    "③ 100 dB > 40 dB → 압축(compression)으로 큰 범위를 작은 범위에 대응",
    "④ 압축은 신호 크기 자체가 아니라 밝기 대응(대비)을 바꾼다"
   ],
   "ans": "100 dB. 압축이 필요하며, 표시되는 밝기 대응(대비)을 바꾼다",
   "py": "import math\ndr = 20 * math.log10(1.0 / 10e-6)\nassert math.isclose(dr, 100)\nassert dr > 40\nprint(f'dynamic range = {dr:.0f} dB')"
  },
  {
   "lvl": 3,
   "q": "An ideal 12-bit analog-to-digital converter digitizes the echo signal. (a) How many discrete levels does it have? (b) What is its approximate ideal dynamic range in dB? (c) By how many dB would a 14-bit converter extend it? Round to three significant figures where needed.",
   "steps": [
    "① 단계 수 = 2¹² = 4096",
    "② 동적 범위 ≈ 20 log₁₀(4096) = 72.2 dB (≈ 6.02 × 12)",
    "③ 14비트: 비트 2개 추가 → 약 2 × 6.02 = 12.0 dB 증가",
    "④ 검산: 20 log₁₀(2) = 6.02 dB/bit ✓"
   ],
   "ans": "(a) 4096 단계 (b) 약 72.2 dB (c) 약 12.0 dB 증가",
   "py": "import math\nlevels = 2**12\ndr12 = 20 * math.log10(levels)\ndr14 = 20 * math.log10(2**14)\nassert levels == 4096 and round(dr12, 1) == 72.2\nassert round(dr14 - dr12, 1) == 12.0\nprint(levels, round(dr12, 1), round(dr14 - dr12, 1))"
  },
  {
   "lvl": 3,
   "q": "연부조직 감쇠를 0.5 dB/cm/MHz로 근사하고(근사값), 5.0 MHz 변환자로 깊이 6.0 cm의 반사체를 영상화한다. ① 왕복 감쇠는 몇 dB인가? ② 메아리 진폭과 세기는 각각 몇 분의 1로 줄어드는가? ③ 이 메아리는 송신 후 약 몇 μs에 돌아오며, TGC는 이 시각에 얼마의 이득을 주어야 보상하는가?",
   "steps": [
    "① 왕복 거리 = 2 × 6.0 = 12 cm",
    "② 감쇠 = 0.5 × 5.0 × 12 = 30 dB",
    "③ 진폭 비 = 10^(−30/20) ≈ 1/31.6, 세기 비 = 10^(−30/10) = 1/1000",
    "④ 도착 시간 = 6.0 cm × 13 μs/cm = 78 μs",
    "⑤ 이 시각 메아리에 약 +30 dB 이득을 주면 보상"
   ],
   "ans": "① 30 dB ② 진폭 약 1/31.6, 세기 1/1000 ③ 약 78 μs, 약 30 dB",
   "py": "import math\natt_dB = 0.5 * 5.0 * (2 * 6.0)\namp = 10**(-att_dB / 20)\ninten = 10**(-att_dB / 10)\nt_us = 6.0 * 13\nassert att_dB == 30 and abs(1 / amp - 31.6) < 0.1 and math.isclose(1 / inten, 1000)\nassert t_us == 78\nprint(att_dB, 'dB', round(1 / amp, 1), round(1 / inten), t_us, 'us')"
  }
 ],
 "traps": [
  {
   "wrong": "출력 전압이 입력의 10배이므로 이득은 10 log₁₀(10) = 10 dB다.",
   "why": "전압(진폭) 비율에는 20 log₁₀를 쓴다. 10 log₁₀은 전력(세기) 비율용이다.",
   "fix": "20 log₁₀(10) = 20 dB. (전력으로 보면 100배 → 10 log₁₀(100) = 20 dB로 같다)",
   "py": "import math\nprint(20 * math.log10(10), 10 * math.log10(100))\nassert math.isclose(20 * math.log10(10), 10 * math.log10(10**2))"
  },
  {
   "wrong": "영상에 잡음이 많아 수신 이득을 크게 올렸더니 SNR이 좋아질 것이다.",
   "why": "수신 증폭기는 신호와 잡음을 같은 비율로 키운다. 밝기만 바뀌고 SNR은 그대로다.",
   "fix": "SNR 개선은 신호를 키우거나(출력 — 노출 증가, ALARA 고려) 잡음을 줄이는(평균화, 잡음원 제거) 방법으로."
  },
  {
   "wrong": "20 dB 증폭기 두 개를 이으면 20 × 20 = 400 dB, 또는 진폭 400배다.",
   "why": "dB는 로그이므로 직렬 단의 dB는 더하고, 비율은 곱한다. 20 dB는 진폭 10배다.",
   "fix": "20 + 20 = 40 dB = 진폭 10 × 10 = 100배.",
   "py": "r = 10**(20 / 20) * 10**(20 / 20)\nprint(r)\nassert abs(r - 100) < 1e-9"
  },
  {
   "wrong": "영상이 전체적으로 어두우면 송신 출력부터 최대로 올리는 것이 표준 순서다.",
   "why": "출력을 올리면 환자에게 들어가는 에너지가 늘어난다. 수신 이득은 돌아온 신호만 전기적으로 키운다.",
   "fix": "일반적으로 교육되는 순서는 수신 이득 먼저(ALARA). 실제 조작 기준은 장비 매뉴얼·기관 지침을 따른다."
  },
  {
   "wrong": "이득을 0 dB로 설정하면 신호가 전혀 나오지 않는다.",
   "why": "0 dB는 비율 10⁰ = 1, 즉 입력과 출력이 같다는 뜻이다.",
   "fix": "0 dB = 변화 없음. 신호 없음은 비율 0이며 dB로는 −∞에 해당한다."
  }
 ],
 "essay": {
  "q": "초음파 수신 신호 경로에서 이득(dB), 신호대잡음비, 동적 범위·압축, TGC가 각각 무엇을 바꾸고 무엇을 바꾸지 않는지 설명하라. 영상이 어둡거나 잡음이 많을 때의 판단을 ALARA 원칙과 연결해 서술하라.",
  "intro": "변환자가 만든 메아리 전압은 진폭이 여러 자릿수에 걸쳐 있어 dB로 다루며, 수신 처리의 각 단계는 신호·잡음·표시 범위·환자 노출 중 서로 다른 것을 바꾼다.",
  "body": [
   "dB는 비율의 로그로, 진폭에는 20 log₁₀, 전력에는 10 log₁₀를 쓰며 둘은 P ∝ V² 관계로 같은 변화를 나타낸다. 여러 단의 이득은 dB를 더해 계산한다.",
   "수신 이득은 신호와 잡음을 똑같이 키우므로 밝기만 바꾸고 SNR과 환자 노출은 바꾸지 않는다. 송신 출력은 메아리 신호를 키워 SNR을 높이지만 환자 노출을 늘린다. 무작위 잡음은 평균화로 줄일 수 있다.",
   "메아리의 동적 범위는 표시 장치가 보여 줄 수 있는 범위보다 넓어서 압축으로 대응시키며, 이는 대비를 바꾸는 처리다. ADC의 비트 수는 디지털로 다룰 수 있는 동적 범위를 정한다(비트당 약 6 dB).",
   "TGC는 깊은 곳 메아리일수록 왕복 감쇠가 커지는 것을 도착 시간에 따라 이득을 달리해 보상한다. 예를 들어 0.5 dB/cm/MHz 근사에서 5 MHz, 깊이 6 cm는 약 30 dB 보상이 필요하다.",
   "영상이 어두우면 노출을 늘리지 않는 수신 이득을 먼저 조정하는 것이 ALARA에 맞는다고 일반적으로 교육되며, 잡음이 많으면 이득이 아니라 신호를 키우거나 잡음 원천을 줄이는 방법을 생각해야 한다."
  ],
  "concl": "각 조정이 신호·잡음·노출 중 무엇을 바꾸는지를 구분하는 것이 dB 계산보다 먼저이며, 구체적 조작은 장비 매뉴얼과 기관 지침을 따른다.",
  "kw": [
   "gain",
   "20 log",
   "SNR",
   "dynamic range",
   "compression",
   "TGC",
   "ALARA",
   "output power"
  ]
 },
 "rel": [
  "wv-decibels",
  "wv-attenuation",
  "ea-aliasing-nyquist"
 ],
 "runs": [
  "amp x2: 6.02 dB, power x4: 6.02 dB\n20 dB + 26 dB = 46 dB -> amplitude x200\nSNR before 40 dB, after gain 40 dB",
  "8 bits:    256 levels, ~48.2 dB\n10 bits:   1024 levels, ~60.2 dB\n12 bits:   4096 levels, ~72.2 dB\n16 bits:  65536 levels, ~96.3 dB\naverage 4: SNR +6.0 dB\naverage 16: SNR +12.0 dB"
 ]
}
);
