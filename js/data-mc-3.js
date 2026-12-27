/* 일반물리 코넬 노트 데이터 (mc3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "mc-newton-laws",
 "s": "mc",
 "area": "힘·에너지·운동량",
 "title": "뉴턴의 운동 법칙과 자유물체도",
 "kw": [
  "inertia",
  "net force",
  "Newton's second law",
  "Newton's third law",
  "free-body diagram",
  "equilibrium",
  "action-reaction pair",
  "newton (N)"
 ],
 "cues": [
  [
   "물체가 일정한 속도로 직선 운동하고 있다. 이 물체에 작용하는 힘에 대해 무엇을 말할 수 있고, 어떤 법칙을 먼저 꺼내야 하나?",
   "Newton's first law(관성의 법칙)와 평형(equilibrium) 조건을 먼저 쓴다. 등속 직선 운동이면 가속도가 0이므로 알짜힘(net force) ΣF = 0이다. 힘이 '없다'는 뜻이 아니라 여러 힘의 벡터 합이 0이라는 뜻이다."
  ],
  [
   "질량이 '관성의 척도'라는 말은 무슨 뜻이며, 가속도를 결정하는 것은 무엇인가?",
   "같은 알짜힘을 받아도 질량이 클수록 속도가 덜 바뀐다는 뜻이다. Newton's second law a = ΣF/m에 따라 가속도는 알짜힘(원인)과 질량(저항)이 함께 결정하며, 속도 자체는 가속도를 결정하지 않는다."
  ],
  [
   "작용·반작용(action-reaction pair)은 크기가 같고 방향이 반대인데 왜 서로 상쇄되지 않는가?",
   "두 힘은 서로 다른 물체에 작용하기 때문이다. 상쇄(합산)는 한 물체에 작용하는 힘끼리만 한다. 말이 수레를 끄는 힘과 수레가 말을 끄는 힘은 각각 다른 물체의 자유물체도에 들어간다."
  ],
  [
   "자유물체도(free-body diagram)를 그릴 때 넣어야 할 힘과 넣으면 안 되는 것은 무엇인가?",
   "대상 물체 하나를 고르고, 그 물체에 '작용하는' 힘만 그린다: 중력(weight), 접촉면의 수직항력·마찰, 줄의 장력, 밀거나 당기는 힘. 'ma', '운동의 힘', 대상이 다른 물체에 가하는 힘은 그리지 않는다. 힘마다 '누가 누구에게'를 말할 수 있어야 한다."
  ],
  [
   "1 N은 SI 기본 단위로 무엇이고, 미국 교재의 pound(lb) 힘과는 어떻게 환산하나?",
   "1 N = 1 kg·m/s²로, 1 kg을 1 m/s²로 가속하는 알짜힘이다. 1 lb(힘) ≈ 4.448 N이다. 지구 표면에서 질량 1 kg의 무게는 약 9.8 N이다."
  ],
  [
   "초음파 빔이 조직을 '민다'(acoustic radiation force)는 말은 뉴턴 법칙과 어떻게 이어지나?",
   "파동은 운동량을 나르고, 조직이 그 파동을 흡수하거나 반사하면 운동량이 바뀐다. 운동량의 시간 변화율이 힘(second law의 일반형 F = Δp/Δt)이므로 조직은 빔 방향으로 아주 작은 힘을 받는다. 이 원리가 엘라스토그래피(ARFI) 같은 기법의 바탕이며, 세부는 운동량 주제에서 다룬다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **First law (inertia)**: 알짜힘이 0이면 속도(크기와 방향)가 변하지 않는다. 정지도 '속도 0인 등속'이다.\n- **Second law**: ΣF = m·a. 힘은 '속도'가 아니라 '속도의 변화율'을 만든다.\n- **Third law**: A가 B에 힘을 주면 B도 A에 크기가 같고 방향이 반대인 힘을 준다. 두 힘은 **다른 물체**에 작용한다.\n- 문제 풀이의 출발점은 공식이 아니라 **자유물체도(free-body diagram, FBD)**다.\n\n## 2. 원리 (모델과 직관)\n아리스토텔레스식 직관은 \"움직이려면 계속 밀어야 한다\"이다. 일상에서는 마찰·공기저항이 늘 있으니 그렇게 보일 뿐이다. 뉴턴의 모델은 \"힘은 운동을 유지하는 것이 아니라 **운동을 바꾸는 것**\"이다. 얼음 위 퍽이 오래 미끄러지는 것을 떠올리면 된다.\n\n| 법칙 | 영어 표현 | 핵심 질문 | 자주 쓰는 상황 |\n|---|---|---|---|\n| 제1법칙 | law of inertia | 알짜힘이 0인가? | 정지·등속, 평형(장력·수직항력 구하기) |\n| 제2법칙 | F_net = ma | 알짜힘이 얼마이고 가속도는? | 엘리베이터, 연결된 물체, 실험 수레 |\n| 제3법칙 | action-reaction | 상대 물체는 무엇을 받나? | 충돌, 걷기, 로켓, 두 물체 접촉 |\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 결정하지 않는 것 |\n|---|---|---|\n| 가속도 a | 알짜힘 ΣF와 질량 m | 현재 속도의 크기·방향 |\n| 속도 변화 Δv | 가속도와 작용 시간 | 물체가 '얼마나 빨리 가고 있었는지' |\n| 수직항력 N | 접촉면 방향의 다른 힘과 가속도 | 무게 하나만 (항상 mg가 아님) |\n| 작용·반작용 크기 | 상호작용 그 자체 (항상 같음) | 두 물체의 질량 차이 |\n\n- 제2법칙은 **벡터식**이다. 실제로는 축마다 따로 쓴다: ΣFx = m·ax, ΣFy = m·ay.\n- 가속도 방향 = 알짜힘 방향. 속도 방향과는 다를 수 있다(던진 공이 올라가는 동안 속도는 위, 가속도는 아래).\n- **실험실에서 제2법칙 확인하기**: 같은 수레에 걸어 주는 힘을 바꿔 가며 가속도를 재고 F(세로)–a(가로) 그래프를 그리면 직선이 원점을 지나고 **기울기 = 질량**이 된다. 원점을 지나지 않는 절편이 생기면 마찰 같은 빠뜨린 힘이 있다는 신호다. 반대로 힘을 고정하고 질량을 바꾸면 a는 1/m에 비례하므로 a–(1/m) 그래프가 직선이 된다. \"어떤 그래프를 그려야 직선이 되나?\"를 고르는 것이 데이터 분석 문항의 핵심 판단이다.\n- **겉보기 무게(apparent weight)**: 저울은 '중력'이 아니라 저울이 사람을 떠받치는 수직항력 N을 읽는다. 위로 가속하면 N = m(g + a), 아래로 가속하면 N = m(g − a), 자유낙하면 N = 0.\n\n## 3. 문제 푸는 절차\n~~~text\n① 대상 물체를 하나 고른다 (계 전체를 하나로 볼지도 결정)\n② FBD: 대상에 작용하는 힘만, 각 힘에 '누가 → 누구에게' 꼬리표\n③ 좌표축: 가속도 방향을 + 로 잡으면 부호 실수가 준다\n④ 축별로 ΣF = m·a (평형이면 a = 0)\n⑤ 미지수 수 = 식 수 확인 → 풀기\n⑥ 검산: 단위(N = kg·m/s²), 극한(a → 0이면 평형식, 질량 → 0이면?), 크기 감각\n~~~\n\n## 4. 파이썬으로 계산·검산\n엘리베이터 속 70.0 kg 환자의 저울 눈금을 가속도별로 본다. 위쪽을 + 로 잡는다.\n~~~python\nimport math\ng = 9.8          # m/s^2\nm_kg = 70.0\nprint('a(m/s^2)  scale N (N)  ratio N/mg')\nfor a in (2.0, 0.0, -2.0, -9.8):\n    N = m_kg * (g + a)            # sum F = N - mg = m a\n    print(f'{a:6.1f}   {N:9.1f}   {N/(m_kg*g):6.2f}')\nassert math.isclose(m_kg * (g + 0.0), m_kg * g)      # 등속이면 N = mg\nassert math.isclose(m_kg * (g - 9.8), 0.0, abs_tol=1e-9)  # 자유낙하면 0\n~~~\n연결된 두 물체(실험실 수레 + 매단 추). 마찰 없는 수평 트랙 위 수레 m1, 도르래 너머 매단 추 m2. 계 전체로 보면 a = m2·g/(m1 + m2), 수레만 보면 T = m1·a.\n~~~python\nimport math\ng = 9.8\nm1, m2 = 2.0, 0.50     # kg (예시 값)\na = m2 * g / (m1 + m2)\nT = m1 * a\nprint(f'a = {a:.2f} m/s^2, T = {T:.2f} N, 추의 무게 = {m2*g:.2f} N')\n# 추만 보면: m2 g - T = m2 a  -> 같은 답이어야 함\nassert math.isclose(m2 * g - T, m2 * a)\nassert T < m2 * g      # 추가 가속하는 한 장력은 추 무게보다 작다\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"움직이면 그 방향으로 힘이 있다\"**(impetus 오개념): 위로 던진 공이 올라가는 동안 받는 힘은 중력(아래)뿐이다(공기저항 무시).\n- **작용·반작용 상쇄**: 같은 크기·반대 방향이라 \"합이 0\"이라고 하면 틀린다. 서로 다른 물체에 작용한다.\n- **수직항력 = 무게의 반작용**: 무게(지구 → 사람)의 반작용은 사람 → 지구의 중력이다. 수직항력은 바닥 → 사람이고, 그 반작용은 사람 → 바닥이다. 정지해 있을 때 N과 mg의 크기가 같은 것은 **제1법칙(평형)** 때문이지 제3법칙 때문이 아니다.\n- **FBD에 ma를 힘처럼 그리기**: ma는 알짜힘의 '결과'다. 힘 목록에 넣으면 이중으로 센다.\n- **질량을 무게 자리에 넣기**: \"70 kg인 사람에게 70 N\"처럼 g를 빠뜨리는 실수. 식에 넣기 전 단위를 붙여 확인한다.\n- **계를 잘못 고르기**: 연결된 물체 전체를 한 계로 보면 줄의 장력·접촉력 같은 **내력(internal force)**은 쌍으로 상쇄되어 식에서 빠진다. 장력이 궁금하면 반드시 물체 하나만 떼어 FBD를 다시 그려야 한다.\n- **lb와 kg 혼동**: 미국 문제에서 \"weighs 150 lb\"는 힘이다. 질량이 필요하면 환산한다(상세는 '질량·무게·수직항력·마찰·공기저항').\n\n## 6. 초음파로 가는 다리\n- 파동은 에너지뿐 아니라 **운동량**도 나른다. 조직이 빔을 흡수하면 빔 방향으로 힘을 받는다(acoustic radiation force). 힘은 매우 작지만, 짧고 강한 '밀기' 펄스로 조직을 조금 밀고 그 반응(전단파)을 보는 기법이 있다. 크기 계산은 '운동량·충격량·충돌' 주제.\n- 검사 중 변환자(transducer)를 피부에 누르고 정지해 있을 때 손의 힘, 조직의 반발력, 마찰이 평형을 이룬다 — 제1법칙의 일상판이다.\n\n> 메타인지 포인트: \"알짜힘이 0이면 정지\"라고 말했다면 아직 모르는 것이다. '정지 또는 등속'이라고 말할 수 있는지, 그리고 아무 FBD의 힘마다 \"누가 누구에게\"와 그 힘의 반작용이 어느 물체에 있는지를 말할 수 있는지로 점검하라.",
 "sum": "힘은 운동을 유지하는 것이 아니라 바꾸는 것이다: 알짜힘(net force)이 0이면 정지 또는 등속(first law), 0이 아니면 a = ΣF/m(second law). 작용·반작용(third law)은 서로 다른 물체에 작용하므로 상쇄되지 않으며, 모든 풀이는 대상 하나를 고른 free-body diagram에서 출발한다.",
 "terms": [
  {
   "en": "inertia",
   "ko": "관성",
   "d": "운동 상태를 유지하려는 성질. 질량이 그 척도"
  },
  {
   "en": "net force",
   "ko": "알짜힘",
   "d": "한 물체에 작용하는 모든 힘의 벡터 합 ΣF. WebAssign에서 'resultant force'로도 나옴"
  },
  {
   "en": "Newton's second law",
   "ko": "뉴턴 제2법칙",
   "d": "F_net = ma. 'Apply Newton's second law along the x-axis'처럼 축별로 씀"
  },
  {
   "en": "Newton's third law",
   "ko": "뉴턴 제3법칙",
   "d": "작용·반작용. 'equal and opposite' 힘이 서로 다른 물체에 작용"
  },
  {
   "en": "free-body diagram (FBD)",
   "ko": "자유물체도",
   "d": "대상 하나에 작용하는 힘만 화살표로 그린 그림. 시험에서 'Draw a FBD'로 자주 요구"
  },
  {
   "en": "equilibrium",
   "ko": "평형",
   "d": "가속도 0인 상태(정지 또는 등속). ΣF = 0"
  },
  {
   "en": "apparent weight",
   "ko": "겉보기 무게",
   "d": "저울이 읽는 수직항력. 엘리베이터 문제의 핵심"
  },
  {
   "en": "tension",
   "ko": "장력",
   "d": "줄이 당기는 힘. 이상적 줄에서는 어디서나 같음"
  },
  {
   "en": "newton (N)",
   "ko": "뉴턴(힘의 단위)",
   "d": "1 N = 1 kg·m/s². 1 lb ≈ 4.448 N"
  },
  {
   "en": "acoustic radiation force",
   "ko": "음향 방사력",
   "d": "흡수·반사되는 초음파가 매질에 주는 작은 힘. 파동의 운동량 변화에서 나옴"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A net force of 24 N acts on a 6.0 kg cart on a level, frictionless track. Determine the magnitude of the cart's acceleration. Express your answer in m/s² with two significant figures.",
   "steps": [
    "① 식: a = F_net / m",
    "② a = 24 N / 6.0 kg = 4.0 m/s²",
    "③ 단위: N/kg = (kg·m/s²)/kg = m/s² ✓"
   ],
   "ans": "4.0 m/s²",
   "py": "F, m = 24.0, 6.0\na = F / m\nassert abs(a - 4.0) < 1e-9\nprint(f'a = {a:.1f} m/s^2')"
  },
  {
   "lvl": 2,
   "q": "A 70.0 kg patient stands on a scale in a hospital elevator that is accelerating upward at 1.50 m/s². What does the scale read in newtons? Use g = 9.80 m/s² and round to three significant figures.",
   "steps": [
    "① FBD: 수직항력 N(위), 무게 mg(아래). 위를 + 로",
    "② ΣF = N − mg = ma",
    "③ N = m(g + a) = 70.0 × (9.80 + 1.50)",
    "④ N = 70.0 × 11.30 = 791 N",
    "⑤ 검산: 위로 가속 → mg = 686 N보다 커야 함 ✓"
   ],
   "ans": "791 N (정지 시 686 N보다 큼)",
   "py": "m, g, a = 70.0, 9.80, 1.50\nN = m * (g + a)\nassert round(N) == 791\nassert N > m * g\nprint(f'scale reads {N:.0f} N (weight {m*g:.0f} N)')"
  },
  {
   "lvl": 2,
   "q": "마찰 없는 수평면에서 4.0 kg 블록 A가 2.0 kg 블록 B와 맞닿아 있다. A의 왼쪽에서 30 N으로 수평으로 밀 때, ① 가속도와 ② A가 B를 미는 접촉력은? (유효숫자 2자리)",
   "steps": [
    "① 계 전체: a = F/(mA + mB) = 30/6.0 = 5.0 m/s²",
    "② B만 FBD: 수평 힘은 A가 미는 접촉력 P 하나",
    "③ P = mB·a = 2.0 × 5.0 = 10 N",
    "④ 검산(A만): 30 − P = mA·a → 30 − 10 = 4.0 × 5.0 = 20 ✓",
    "⑤ 제3법칙: B도 A를 10 N으로 반대 방향으로 민다"
   ],
   "ans": "a = 5.0 m/s², 접촉력 10 N",
   "py": "F, mA, mB = 30.0, 4.0, 2.0\na = F / (mA + mB)\nP = mB * a\nassert abs(a - 5.0) < 1e-9 and abs(P - 10.0) < 1e-9\nassert abs((F - P) - mA * a) < 1e-9\nprint(f'a = {a:.1f} m/s^2, contact force = {P:.0f} N')"
  },
  {
   "lvl": 1,
   "q": "The net force on an object is doubled while its mass is cut in half. By what factor does its acceleration change?",
   "steps": [
    "① a = F/m",
    "② a' = (2F)/(m/2) = 4·(F/m)",
    "③ 비율 a'/a = 4"
   ],
   "ans": "4배",
   "py": "F, m = 3.0, 5.0\nratio = ((2 * F) / (m / 2)) / (F / m)\nassert abs(ratio - 4.0) < 1e-12\nprint('a_new / a_old =', ratio)"
  },
  {
   "lvl": 3,
   "q": "In a Newton's second law lab, a 2.0 kg cart on a level frictionless track is connected by a light string over a frictionless pulley to a 0.50 kg hanging mass. Find (a) the acceleration and (b) the string tension. Then explain why the tension is NOT equal to the hanging weight. Use g = 9.8 m/s².",
   "steps": [
    "① 계 전체를 한 줄로 펴면 끄는 힘은 m2·g = 4.9 N, 가속되는 질량 m1 + m2 = 2.5 kg",
    "② a = 4.9/2.5 = 1.96 ≈ 2.0 m/s²",
    "③ 수레 FBD: T = m1·a = 2.0 × 1.96 = 3.92 ≈ 3.9 N",
    "④ 추 FBD로 검산: m2·g − T = m2·a → 4.9 − 3.92 = 0.98 = 0.50 × 1.96 ✓",
    "⑤ 추가 아래로 가속하므로 위쪽 장력 < 무게(평형이 아님)"
   ],
   "ans": "(a) 2.0 m/s² (b) 3.9 N — 추가 가속하므로 장력은 무게 4.9 N보다 작다",
   "py": "g, m1, m2 = 9.8, 2.0, 0.50\na = m2 * g / (m1 + m2)\nT = m1 * a\nassert abs(a - 1.96) < 1e-9 and abs(T - 3.92) < 1e-9\nassert abs((m2 * g - T) - m2 * a) < 1e-9 and T < m2 * g\nprint(f'a = {a:.2f} m/s^2, T = {T:.2f} N')"
  }
 ],
 "traps": [
  {
   "wrong": "위로 던진 공이 올라가는 동안 '던진 힘'이 위로 계속 작용하고, 꼭대기에서 그 힘이 다 떨어지면 내려온다.",
   "why": "손을 떠난 뒤 공에 접촉한 것이 없으므로 '던진 힘'은 존재하지 않는다. 속도는 위지만 알짜힘은 중력(아래)뿐이다. 힘과 속도를 같은 방향으로 보는 impetus 오개념",
   "fix": "FBD에는 mg(아래) 하나만. 가속도는 내내 9.8 m/s² 아래 방향, 꼭대기에서도 a = g (v만 0)",
   "py": "# 꼭대기 근처에서도 가속도는 -g: 속도가 부호를 바꾸는지 확인\ng, v, dt = 9.8, 4.9, 0.1\nvs = []\nfor _ in range(11):\n    vs.append(round(v, 2)); v -= g * dt\nprint(vs)\nassert vs[0] > 0 and vs[-1] < 0"
  },
  {
   "wrong": "말이 수레를 끄는 힘과 수레가 말을 끄는 힘은 크기가 같고 방향이 반대이므로 합이 0이다. 그래서 말과 수레는 출발할 수 없다.",
   "why": "두 힘은 서로 다른 물체(수레, 말)에 작용하므로 더하지 않는다. 말이 출발하는 것은 땅이 말의 발굽을 앞으로 미는 마찰력이 수레가 뒤로 끄는 힘보다 크기 때문",
   "fix": "말만, 수레만 각각 FBD를 그린다. 계(말+수레)의 가속도는 땅이 주는 외력(마찰) − 수레 바퀴 저항으로 결정"
  },
  {
   "wrong": "책상 위 책에서 수직항력은 무게의 반작용이므로 언제나 무게와 같다.",
   "why": "무게(지구 → 책)의 반작용은 책 → 지구의 인력이다. 수직항력(책상 → 책)의 반작용은 책 → 책상의 누르는 힘. 정지 시 N = mg인 것은 평형(제1법칙) 때문이고, 엘리베이터·경사면·위에서 누를 때는 N ≠ mg",
   "fix": "제3법칙 쌍은 '같은 종류의 힘, 두 물체를 서로 바꾼 것'. N은 ΣFy = m·ay에서 구한다",
   "py": "m, g = 1.0, 9.8\nfor a in (0.0, 2.0, -2.0):\n    print(f'a = {a:+.1f} -> N = {m*(g+a):.1f} N')\nassert m * (g + 2.0) != m * g"
  },
  {
   "wrong": "70 kg 환자가 탄 엘리베이터가 등속으로 올라간다. 위로 움직이니 저울은 70 × (9.8 + 무엇인가) N으로 더 크게 읽힌다.",
   "why": "저울 눈금을 바꾸는 것은 속도가 아니라 가속도다. 등속이면 a = 0이라 N = mg",
   "fix": "N = m(g + a), a = 0 → N = 70 × 9.8 = 686 N. 가속하는 출발·정지 순간에만 눈금이 바뀐다"
  }
 ],
 "essay": {
  "q": "뉴턴의 세 법칙이 각각 무엇을 정의하거나 예측하는지 설명하고, 자유물체도를 이용해 '엘리베이터 속 환자의 저울 눈금'이 가속도에 따라 어떻게 달라지는지 분석하라. 마지막으로 초음파의 음향 방사력과 연결하라.",
  "intro": "뉴턴의 운동 법칙은 힘을 '운동을 유지하는 원인'이 아니라 '운동 상태(속도)를 바꾸는 원인'으로 정의하는 모델이다.",
  "body": [
   "제1법칙(inertia)은 알짜힘이 0이면 정지 또는 등속이 유지된다는 기준틀을 주며, 평형 문제에서 ΣF = 0이라는 식을 만든다.",
   "제2법칙 ΣF = ma는 알짜힘과 질량이 가속도를 결정함을 정량화한다. 축별로 쓰며, 가속도 방향은 알짜힘 방향이다.",
   "제3법칙은 상호작용이 항상 쌍으로 나타나며 서로 다른 물체에 작용하므로 상쇄되지 않음을 말한다.",
   "엘리베이터 속 환자의 free-body diagram에는 수직항력 N(위)과 무게 mg(아래)만 있다. N − mg = ma에서 N = m(g + a)이므로 위로 가속하면 눈금이 커지고, 아래로 가속하면 작아지며, 등속이면 mg와 같다.",
   "초음파 빔이 흡수·반사되면 파동의 운동량이 바뀌고, 제2법칙의 일반형 F = Δp/Δt에 따라 조직은 빔 방향의 작은 힘(acoustic radiation force)을 받는다."
  ],
  "concl": "결국 모든 역학 문제는 대상 하나를 고르고 그 물체에 작용하는 힘만 그린 자유물체도에서 ΣF = ma를 축별로 세우는 판단으로 귀결된다.",
  "kw": [
   "inertia",
   "net force",
   "ΣF = ma",
   "free-body diagram",
   "third law",
   "수직항력",
   "apparent weight",
   "radiation force"
  ]
 },
 "rel": [
  "mc-forces-friction-drag",
  "mc-circular-motion-gravity",
  "mc-momentum-collisions"
 ],
 "runs": [
  "a(m/s^2)  scale N (N)  ratio N/mg\n   2.0       826.0     1.20\n   0.0       686.0     1.00\n  -2.0       546.0     0.80\n  -9.8         0.0     0.00",
  "a = 1.96 m/s^2, T = 3.92 N, 추의 무게 = 4.90 N"
 ]
},
{
 "id": "mc-forces-friction-drag",
 "s": "mc",
 "area": "힘·에너지·운동량",
 "title": "질량·무게·수직항력·마찰·공기저항",
 "kw": [
  "mass",
  "weight",
  "normal force",
  "static friction",
  "kinetic friction",
  "coefficient of friction",
  "air resistance (drag)",
  "terminal velocity",
  "tension"
 ],
 "cues": [
  [
   "질량(mass)과 무게(weight)는 어떻게 다르며, 달에 가면 각각 어떻게 되나?",
   "질량은 관성의 양(kg)으로 장소와 무관하고, 무게는 그 물체에 작용하는 중력 W = mg(N)로 g에 따라 달라진다. 달에서는 질량은 그대로, 무게는 g가 작아진 만큼 줄어든다."
  ],
  [
   "정지 마찰력(static friction)을 μsN으로 바로 계산하면 안 되는 경우는 언제인가?",
   "μsN은 정지 마찰력의 '최댓값'이다. 물체가 아직 미끄러지지 않으면 정지 마찰력은 미는 힘과 같은 크기로 스스로 맞춰지므로(fs ≤ μsN), 평형식 ΣF = 0에서 구해야 한다. 미끄러지기 직전일 때만 fs = μsN이다."
  ],
  [
   "수직항력(normal force)의 크기를 결정하는 것은 무엇이며, 왜 항상 mg가 아닌가?",
   "수직항력은 물체가 면을 뚫고 들어가지 않도록 면이 내는 반응력이라, 면에 수직한 방향의 다른 힘과 가속도로 정해진다. 경사면에서는 mg cos θ, 위에서 누르면 mg보다 크고, 비스듬히 위로 당기면 mg보다 작다."
  ],
  [
   "공기저항이 있을 때 낙하하는 물체가 종단 속도(terminal velocity)에 이르는 이유와, 무엇이 그 값을 결정하는지 설명하라.",
   "속력이 커질수록 항력(drag)이 커져서(빠른 물체는 대략 v²에 비례) 결국 항력 = 무게가 되면 알짜힘이 0이 되어 더는 가속하지 않는다. 종단 속도는 v_t = √(2mg/(ρC_dA))로 무게가 클수록, 단면적·항력계수·공기 밀도가 작을수록 크다."
  ],
  [
   "WebAssign 문제에 'A patient weighs 165 lb'라고 나왔다. 질량이 필요한 식에 그대로 넣으면 왜 틀리며, 어떻게 바꾸나?",
   "lb는 일상적으로 무게(힘)를 나타내므로 질량 자리에 넣으면 차원이 틀린다. 질량은 1 lb ↔ 0.4536 kg 관계로 환산(165 lb → 약 74.8 kg)하고, 힘(N)이 필요하면 W = mg 또는 1 lb ≈ 4.448 N으로 바꾼다."
  ],
  [
   "초음파 검사에서 젤(gel)을 바르는 이유를 마찰 관점과 음향 관점으로 나누어 말하라.",
   "마찰 관점에서 젤은 윤활제로서 변환자가 피부 위를 부드럽게 미끄러지게(운동 마찰 감소) 한다. 음향 관점에서 더 중요한 이유는 피부와 변환자 사이의 공기를 없애는 것인데, 공기층은 경계에서 초음파 대부분을 반사시키기 때문이다(상세는 '반사·투과와 음향 임피던스')."
  ]
 ],
 "notes": "## 1. 한눈에\n- **질량 m (kg)**: 관성의 양. 어디서나 같다. **무게 W = mg (N)**: 중력. 장소에 따라 다르다.\n- **수직항력 N**: 접촉면이 수직 방향으로 미는 반응력. 크기는 **식으로 구하는 미지수**이지 정해진 값이 아니다.\n- **마찰**: 정지 마찰 fs ≤ μs·N(스스로 맞춰짐), 운동 마찰 fk = μk·N(대략 일정). 보통 μk < μs.\n- **공기저항(drag)**: 속력에 따라 커지는 힘. 빠른 물체는 대략 F_D = ½ρC_dAv². 항력 = 무게가 되면 **종단 속도**.\n- **장력 T**: 줄이 당기는 힘. 가볍고 늘어나지 않는 줄과 마찰 없는 도르래에서는 어디서나 같다.\n\n## 2. 원리 (모델과 직관)\n마찰과 수직항력은 원자 수준의 전기력이 거시적으로 드러난 **접촉력(contact force)**이다. 우리는 이것을 몇 개의 단순 모델로 근사한다. 예를 들어 \"마찰은 접촉 면적과 무관하다\"는 교재 모델(근사)이고, 실제 표면에서는 벗어날 수 있다.\n\n### 무엇이 무엇을 결정하나\n| 힘 | 크기를 결정하는 것 | 방향 | 흔한 착각 |\n|---|---|---|---|\n| 무게 W | 질량과 그 장소의 g | 항상 아래(지구 중심) | 질량과 같은 것 |\n| 수직항력 N | 면에 수직인 다른 힘 + 가속도 | 면에 수직, 면에서 밖으로 | 항상 mg |\n| 정지 마찰 fs | 미끄러지려는 경향(다른 힘들) | 미끄러지려는 방향의 반대 | 항상 μsN |\n| 운동 마찰 fk | μk와 N | 상대 미끄럼의 반대 | 속력에 비례 |\n| 항력 F_D | 속력, 단면적, 모양(C_d), 유체 밀도 | 상대 속도의 반대 | 무게와 무관하게 일정 |\n| 장력 T | 줄에 연결된 물체들의 운동 | 줄을 따라 물체에서 멀어지는 쪽 | 매단 추의 무게와 항상 같음 |\n\n- **정지 마찰의 '자동 조절'**: 40 kg 상자를 μs = 0.50인 바닥에서 밀 때, 최대 정지 마찰은 0.50 × 392 N = 196 N이다. 150 N으로 밀면 마찰은 196 N이 아니라 **150 N**이고 상자는 움직이지 않는다.\n- **마찰이 운동을 '돕는' 경우**: 걸을 때 발은 뒤로 땅을 밀고, 땅의 정지 마찰은 사람을 **앞으로** 민다. 마찰은 '운동'의 반대가 아니라 '접촉면의 상대 미끄럼(또는 그 경향)'의 반대다.\n- **경사면**: 축을 경사면 방향으로 잡으면 무게가 mg sin θ(경사 아래로)와 mg cos θ(면에 수직)로 나뉘고 N = mg cos θ(다른 수직 힘이 없을 때).\n- **미국 단위**: 1 lb(질량) = 0.45359237 kg(정의값), 1 lb(힘) ≈ 4.448 N. 체중 165 lb → 74.8 kg. \"weighs\"가 보이면 힘인지 질량 환산인지 먼저 판단한다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 물체가 움직이나? 움직이지 않나? (정지 마찰인지 운동 마찰인지 결정)\n② FBD: W, N, f, T, 미는 힘, 항력\n③ 축: 경사면이면 면 방향/수직 방향\n④ 수직 방향 식으로 N부터 구한다 (N ≠ mg일 수 있음)\n⑤ 마찰: 운동 중 → fk = μk·N / 정지 → 필요한 fs를 구하고 fs ≤ μs·N 확인\n⑥ 운동 방향 식 ΣF = m·a\n⑦ 검산: μ → 0이면 마찰 없는 결과, θ → 0이면 수평면 결과로 가는가?\n~~~\n\n## 4. 파이썬으로 계산·검산\n경사면 위 5.0 kg 블록(μk = 0.20, 예시 값)이 미끄러져 내려갈 때 각도별 가속도. 각도가 작으면 미끄러지지 않을 수 있으니 μs(0.35, 예시 값)로 먼저 판정한다.\n~~~python\nimport math\ng, mus, muk = 9.8, 0.35, 0.20\nprint('theta  tan(theta)  slides?  a(m/s^2)')\nfor deg in (10, 20, 30, 45):\n    th = math.radians(deg)\n    slides = math.tan(th) > mus          # mg sin > mus mg cos\n    a = g * (math.sin(th) - muk * math.cos(th)) if slides else 0.0\n    print(f'{deg:4d}   {math.tan(th):8.3f}   {str(slides):6}  {a:6.2f}')\nth = math.radians(30)\nassert math.isclose(g * (math.sin(th) - muk * math.cos(th)), 3.20, abs_tol=0.01)\n~~~\n공기저항이 있는 낙하를 오일러법(Euler's method)으로 흉내 낸다. 80 kg, C_dA = 0.70 m², 공기 밀도 1.2 kg/m³(모두 예시 값). 속도가 종단 속도로 수렴하는지 본다.\n~~~python\nimport math\ng, m, rho, CdA = 9.8, 80.0, 1.2, 0.70\nvt = math.sqrt(2 * m * g / (rho * CdA))\nv, dt = 0.0, 0.01\nfor step in range(1, 3001):\n    drag = 0.5 * rho * CdA * v * v\n    v += (g - drag / m) * dt\n    if step % 500 == 0:\n        print(f't = {step*dt:4.1f} s  v = {v:5.1f} m/s')\nprint(f'terminal speed formula: {vt:.1f} m/s')\nassert abs(v - vt) < 0.5          # 30 s 뒤 거의 종단 속도\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"달에서는 질량이 준다\"**: 질량은 그대로, 무게만 준다. 저울(용수철)은 무게를, 윗접시 천칭은 질량을 비교한다.\n- **\"N = mg는 공식\"**: 경사면(mg cos θ), 위에서 누르기(mg + F sin θ), 비스듬히 끌기(mg − F sin θ), 엘리베이터(m(g + a))에서 모두 다르다.\n- **\"정지 마찰력 = μsN\"**: 최댓값일 뿐이다. 미는 힘이 작으면 정지 마찰도 작다.\n- **\"무거운 것이 먼저 떨어진다\"**: 진공에서는 질량과 무관하게 같이 떨어진다. 공기 중에서는 **모양·크기가 같을 때** 무거운 쪽이 종단 속도가 커서 먼저 닿을 수 있다 — 원인은 질량이 아니라 '무게 대비 항력'의 비율이다.\n- **단위 함정**: μ는 단위가 없다. lb를 kg 자리에 넣거나, kg을 N 자리에 넣는 실수가 가장 흔하다.\n\n## 6. 초음파로 가는 다리\n- 변환자를 누르는 힘이 커지면 수직항력도 커지고 운동 마찰도 커진다. 젤은 마찰을 줄이는 윤활 역할도 하지만, 본래 목적은 **공기층을 없애 음향 결합(acoustic coupling)**을 만드는 것이다.\n- 아주 작은 입자가 액체 속을 천천히 움직일 때 항력은 v²이 아니라 v에 비례하는 점성 항력 모델이 맞다. 혈액의 점성과 흐름 저항은 '점성·저항·층류와 난류(혈류역학 기초)'에서 다룬다.\n\n> 메타인지 포인트: 마찰 문제를 보자마자 μN을 곱하고 있다면 멈춰라. \"지금 미끄러지는가?\"와 \"N을 식으로 구했는가?\" 두 질문에 먼저 답했는지가 이 주제를 아는지 모르는지를 가른다.",
 "sum": "질량(kg)은 관성의 양이고 무게(N)는 W = mg인 중력이다. 수직항력·정지 마찰·장력은 고정된 공식값이 아니라 다른 힘과 가속도로부터 ΣF = ma로 구하는 미지수이며, 정지 마찰은 μsN 이하에서 스스로 맞춰진다. 공기저항(drag)은 속력과 함께 커져 무게와 같아지면 종단 속도(terminal velocity)가 된다.",
 "terms": [
  {
   "en": "mass",
   "ko": "질량",
   "d": "관성의 양. 단위 kg. 장소와 무관"
  },
  {
   "en": "weight",
   "ko": "무게",
   "d": "W = mg. 단위 N. 미국 일상에서는 lb로 표기"
  },
  {
   "en": "normal force",
   "ko": "수직항력",
   "d": "접촉면이 면에 수직으로 미는 힘. 기호 N 또는 F_N"
  },
  {
   "en": "static friction",
   "ko": "정지 마찰",
   "d": "fs ≤ μs·N. 'just begins to slide'면 등호"
  },
  {
   "en": "kinetic friction",
   "ko": "운동 마찰",
   "d": "fk = μk·N. 'slides at constant speed' 문제에 자주 나옴"
  },
  {
   "en": "coefficient of friction",
   "ko": "마찰 계수",
   "d": "μ. 두 면의 성질로 정해지는 무차원 수"
  },
  {
   "en": "drag (air resistance)",
   "ko": "항력(공기저항)",
   "d": "속력에 따라 커지는 유체 저항. 빠르면 ½ρC_dAv²"
  },
  {
   "en": "terminal velocity",
   "ko": "종단 속도",
   "d": "항력 = 무게가 되어 더 가속하지 않는 속력"
  },
  {
   "en": "tension",
   "ko": "장력",
   "d": "줄이 당기는 힘. 'massless string, frictionless pulley'면 양쪽이 같음"
  },
  {
   "en": "incline",
   "ko": "경사면",
   "d": "'on a 30° incline' → 축을 면 방향으로 잡는다"
  },
  {
   "en": "coupling gel",
   "ko": "결합 젤",
   "d": "변환자와 피부 사이 공기층을 없애는 매질. 윤활 효과도 있음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A patient's chart lists a weight of 165 lb. (a) Find the patient's mass in kilograms. (b) Find the gravitational force on the patient in newtons. Use 1 lb = 0.4536 kg (mass equivalent) and g = 9.80 m/s². Round to three significant figures.",
   "steps": [
    "① m = 165 × 0.4536 kg = 74.84 kg → 74.8 kg",
    "② W = mg = 74.84 × 9.80 = 733.4 N → 733 N",
    "③ 검산: 1 lb(힘) ≈ 4.448 N → 165 × 4.448 = 733.9 N ✓"
   ],
   "ans": "(a) 74.8 kg (b) 733 N",
   "py": "lb = 165\nm = lb * 0.4536\nW = m * 9.80\nassert round(m, 1) == 74.8 and round(W) == 733\nassert abs(W - lb * 4.448) < 1.0\nprint(f'm = {m:.1f} kg, W = {W:.0f} N')"
  },
  {
   "lvl": 2,
   "q": "A 40.0 kg crate rests on a level floor. The coefficients of friction are μs = 0.50 and μk = 0.30 (example values). (a) What minimum horizontal force starts the crate moving? (b) If you push horizontally with 150 N, what is the friction force on the crate? (c) Once moving, what push keeps it at constant velocity? Use g = 9.8 m/s².",
   "steps": [
    "① N = mg = 40.0 × 9.8 = 392 N (수평면, 다른 수직 힘 없음)",
    "② 최대 정지 마찰 = μs·N = 0.50 × 392 = 196 N → 시작에 약 2.0×10² N 필요",
    "③ 150 N < 196 N → 움직이지 않음 → fs = 150 N (평형)",
    "④ 등속: F = fk = μk·N = 0.30 × 392 = 118 N ≈ 1.2×10² N"
   ],
   "ans": "(a) 약 2.0×10² N (196 N) (b) 150 N (μsN이 아님) (c) 약 1.2×10² N (118 N)",
   "py": "m, g, mus, muk = 40.0, 9.8, 0.50, 0.30\nN = m * g\nfs_max = mus * N\npush = 150.0\nfs = push if push <= fs_max else None\nfk = muk * N\nassert abs(fs_max - 196.0) < 1e-9 and fs == 150.0 and abs(fk - 117.6) < 1e-9\nprint(f'start: {fs_max:.0f} N, friction at 150 N push: {fs:.0f} N, keep moving: {fk:.0f} N')"
  },
  {
   "lvl": 2,
   "q": "경사각 30.0°인 경사면에서 5.0 kg 블록이 미끄러져 내려간다. 운동 마찰 계수 μk = 0.20(예시 값)일 때 가속도는? (g = 9.8 m/s², 유효숫자 2자리)",
   "steps": [
    "① 경사 방향 축: 아래로 mg sin θ, 위로 fk",
    "② N = mg cos θ = 5.0 × 9.8 × 0.866 = 42.4 N",
    "③ fk = 0.20 × 42.4 = 8.49 N",
    "④ a = (mg sin θ − fk)/m = g(sin θ − μk cos θ) = 9.8 × (0.500 − 0.173) = 3.2 m/s²",
    "⑤ 검산: 질량이 약분됨, μk = 0이면 g sin θ = 4.9 m/s²로 커짐 ✓"
   ],
   "ans": "약 3.2 m/s² (경사 아래 방향)",
   "py": "import math\ng, m, muk = 9.8, 5.0, 0.20\nth = math.radians(30.0)\nN = m * g * math.cos(th)\na = (m * g * math.sin(th) - muk * N) / m\nassert round(a, 1) == 3.2\nassert a < g * math.sin(th)\nprint(f'N = {N:.1f} N, a = {a:.2f} m/s^2')"
  },
  {
   "lvl": 1,
   "q": "For a fast-moving object, air drag is roughly proportional to v². (a) If the speed doubles, by what factor does the drag force change? (b) If a skydiver's mass were four times larger with the same shape and area, by what factor would the terminal speed change?",
   "steps": [
    "① F_D ∝ v² → (2v)² = 4v² → 4배",
    "② 종단: ½ρC_dA·v_t² = mg → v_t ∝ √m",
    "③ √4 = 2 → 2배"
   ],
   "ans": "(a) 4배 (b) 2배",
   "py": "import math\nr_drag = 2 ** 2\nr_vt = math.sqrt(4)\nassert r_drag == 4 and math.isclose(r_vt, 2.0)\nprint('drag x', r_drag, ', terminal speed x', r_vt)"
  },
  {
   "lvl": 2,
   "q": "Estimate the terminal speed of an 80.0 kg skydiver with drag area C_dA = 0.70 m² falling through air of density 1.2 kg/m³ (example values). Express the result in m/s and in mph (1 mph = 0.44704 m/s). Round to two significant figures.",
   "steps": [
    "① 종단: mg = ½ρC_dA·v_t²",
    "② v_t = √(2mg/(ρC_dA)) = √(2 × 80.0 × 9.8 / (1.2 × 0.70))",
    "③ = √(1568/0.84) = √1867 = 43.2 m/s → 43 m/s",
    "④ 43.2/0.44704 = 96.6 mph → 97 mph"
   ],
   "ans": "약 43 m/s (약 97 mph)",
   "py": "import math\nm, g, rho, CdA = 80.0, 9.8, 1.2, 0.70\nvt = math.sqrt(2 * m * g / (rho * CdA))\nmph = vt / 0.44704\nassert round(vt) == 43 and round(mph) == 97\nprint(f'vt = {vt:.1f} m/s = {mph:.0f} mph')"
  },
  {
   "lvl": 3,
   "q": "정형외과 견인(traction) 장치 예시: 3.0 kg 추를 매단 한 줄이 도르래들을 지나, 환자 다리에 연결된 도르래를 위아래로 각각 25°씩 기울어진 두 줄로 당긴다(두 줄은 다리 축에 대해 대칭). 줄·도르래는 이상적이라 할 때 다리에 걸리는 알짜 견인력(다리 축 방향)은? (g = 9.8 m/s², 유효숫자 2자리)",
   "steps": [
    "① 이상적 줄 → 어디서나 장력 T = mg = 3.0 × 9.8 = 29.4 N",
    "② 두 줄의 다리 축 성분: 각각 T cos 25°",
    "③ 수직 성분은 대칭이라 상쇄",
    "④ F = 2T cos 25° = 2 × 29.4 × 0.906 = 53.3 N → 53 N",
    "⑤ 검산: 각도 0°면 2T = 58.8 N, 각도가 커질수록 줄어듦 ✓"
   ],
   "ans": "약 53 N (추 무게 29 N의 약 1.8배)",
   "py": "import math\nm, g, deg = 3.0, 9.8, 25.0\nT = m * g\nF = 2 * T * math.cos(math.radians(deg))\nvert = T * math.sin(math.radians(deg)) - T * math.sin(math.radians(deg))\nassert round(F) == 53 and abs(vert) < 1e-12 and F < 2 * T\nprint(f'T = {T:.1f} N, traction = {F:.1f} N')"
  }
 ],
 "traps": [
  {
   "wrong": "40 kg 상자(μs = 0.50)를 100 N으로 밀었는데 움직이지 않았다. 이때 마찰력은 μs·N = 0.50 × 392 = 196 N이다.",
   "why": "μs·N은 정지 마찰의 최댓값이다. 196 N이 뒤로 작용하면 알짜힘이 96 N 뒤쪽이 되어 상자가 뒤로 가속해야 하는 모순이 생긴다",
   "fix": "정지 상태 → ΣF = 0 → fs = 100 N. fs ≤ μsN(196 N)이므로 정지가 유지된다는 것까지 확인",
   "py": "push, fs_max = 100.0, 0.50 * 40.0 * 9.8\nfs = min(push, fs_max)\nprint('friction =', fs, 'N (max', fs_max, 'N)')\nassert fs == 100.0"
  },
  {
   "wrong": "20 kg 상자를 바닥과 30° 위 방향으로 100 N으로 끌 때 N = mg = 196 N이므로 fk = μk × 196 N이다.",
   "why": "당기는 힘의 수직 성분 F sin 30° = 50 N이 상자를 들어 올리는 쪽으로 작용해 바닥이 덜 받쳐도 된다",
   "fix": "N = mg − F sin θ = 196 − 50 = 146 N. 마찰은 μk × 146 N",
   "py": "import math\nm, g, F = 20.0, 9.8, 100.0\nN = m * g - F * math.sin(math.radians(30))\nprint(f'N = {N:.0f} N')\nassert round(N) == 146"
  },
  {
   "wrong": "마찰력은 언제나 물체의 운동 방향과 반대이므로 사람이 걸을 때도 마찰은 뒤쪽을 향한다.",
   "why": "마찰은 '접촉면의 상대 미끄럼(경향)'의 반대다. 발은 땅을 뒤로 밀려 하므로 땅의 정지 마찰은 사람을 앞으로 민다. 이것이 걷기·자동차 가속의 외력",
   "fix": "먼저 '접촉면이 서로 어느 쪽으로 미끄러지려 하나?'를 묻고 그 반대로 마찰을 그린다"
  },
  {
   "wrong": "같은 크기의 공이라도 무거운 공이 더 빨리 떨어지는 이유는 무거우면 중력 가속도가 크기 때문이다.",
   "why": "중력 가속도 g는 질량과 무관하다. 공기 중 차이는 항력 때문이다: 같은 모양·크기면 항력은 같고, 무거운 공은 무게 대비 항력 비율이 작아 가속도가 덜 줄고 종단 속도가 크다",
   "fix": "진공: 같이 떨어진다. 공기 중: a = g − F_D/m, v_t ∝ √m (같은 모양·크기일 때)"
  },
  {
   "wrong": "체중 150 lb인 사람의 무게는 W = mg = 150 × 9.8 = 1,470 N이다.",
   "why": "150 lb는 이미 무게(힘)이거나, 질량으로 쓰려면 kg으로 바꿔야 한다. lb 숫자를 kg 자리에 넣었다",
   "fix": "m = 150 × 0.4536 = 68.0 kg, W = 68.0 × 9.8 = 667 N (≈ 150 × 4.448 N)",
   "py": "m = 150 * 0.4536\nW = m * 9.8\nprint(f'm = {m:.1f} kg, W = {W:.0f} N')\nassert abs(W - 150 * 4.448) < 1.0"
  }
 ],
 "essay": {
  "q": "수직항력과 정지 마찰력이 '공식으로 정해진 값'이 아니라 '조건에 따라 정해지는 반응력'인 이유를 설명하고, 공기저항과 종단 속도를 같은 관점에서 분석하라. 초음파 검사에서 젤의 역할과도 연결하라.",
  "intro": "수직항력과 정지 마찰은 접촉면이 '필요한 만큼' 내는 반응력이므로, 값을 외우는 대신 자유물체도와 ΣF = ma에서 미지수로 구해야 한다.",
  "body": [
   "수직항력 N은 물체가 면을 뚫지 않도록 면에 수직한 방향의 알짜힘을 맞추는 힘이다. 그래서 경사면에서는 mg cos θ, 비스듬히 끌면 mg − F sin θ, 엘리베이터에서는 m(g + a)가 된다.",
   "정지 마찰은 fs ≤ μsN의 범위 안에서 미끄러지려는 경향을 정확히 상쇄하도록 스스로 맞춰진다. μsN은 미끄러지기 직전의 최댓값이고, 일단 미끄러지면 운동 마찰 fk = μkN으로 바뀐다.",
   "공기저항(drag)도 속력에 따라 변하는 힘이다. 속력이 커질수록 항력이 커져 결국 무게와 같아지면 알짜힘이 0이 되고, 그때의 속력이 terminal velocity v_t = √(2mg/(ρC_dA))이다.",
   "따라서 '무거운 것이 빨리 떨어진다'는 관찰은 g의 차이가 아니라 무게 대비 항력 비율의 차이로 설명된다.",
   "초음파 검사에서 젤은 변환자의 미끄럼을 돕는 윤활제이기도 하지만, 핵심 역할은 공기층을 없애 음파가 조직으로 들어가게 하는 acoustic coupling이다."
  ],
  "concl": "결국 이 주제의 판단 기준은 '힘을 외우지 말고, 물체가 어떤 상태인지(정지·미끄럼·종단)를 먼저 정한 뒤 그 상태가 요구하는 힘을 구한다'는 것이다.",
  "kw": [
   "normal force",
   "static friction",
   "μsN",
   "kinetic friction",
   "drag",
   "terminal velocity",
   "free-body diagram",
   "coupling"
  ]
 },
 "rel": [
  "mc-newton-laws",
  "mc-free-fall-projectile",
  "mc-viscosity-hemodynamics"
 ],
 "runs": [
  "theta  tan(theta)  slides?  a(m/s^2)\n  10      0.176   False     0.00\n  20      0.364   True      1.51\n  30      0.577   True      3.20\n  45      1.000   True      5.54",
  "t =  5.0 s  v =  35.1 m/s\nt = 10.0 s  v =  42.3 m/s\nt = 15.0 s  v =  43.1 m/s\nt = 20.0 s  v =  43.2 m/s\nt = 25.0 s  v =  43.2 m/s\nt = 30.0 s  v =  43.2 m/s\nterminal speed formula: 43.2 m/s"
 ]
},
{
 "id": "mc-circular-motion-gravity",
 "s": "mc",
 "area": "힘·에너지·운동량",
 "title": "등속 원운동과 만유인력",
 "kw": [
  "uniform circular motion",
  "centripetal acceleration",
  "centripetal force",
  "period",
  "angular velocity",
  "universal gravitation",
  "inverse-square law",
  "apparent weightlessness"
 ],
 "cues": [
  [
   "속력이 일정한 원운동에서도 가속도가 있는 이유는 무엇이며, 그 방향과 크기는?",
   "가속도는 속도 벡터의 변화율이고, 원운동에서는 속도의 '방향'이 계속 바뀌기 때문이다. 이 구심가속도(centripetal acceleration)는 항상 원의 중심을 향하고 크기는 a = v²/r = ω²r이다."
  ],
  [
   "'구심력(centripetal force)'을 자유물체도에 따로 그리면 왜 틀리나?",
   "구심력은 새로운 종류의 힘이 아니라 '중심 방향 알짜힘'이라는 역할의 이름이다. 실제로는 장력, 마찰, 중력, 수직항력 같은 기존 힘(또는 그 성분)의 합이 그 역할을 하며, 따로 그리면 이중으로 세게 된다."
  ],
  [
   "원운동 문제를 만나면 어떤 순서로 판단하나? 특히 'v가 일정할 때'와 'ω가 일정할 때' r을 키우면 결과가 어떻게 다른가?",
   "먼저 무엇이 중심 방향 힘을 제공하는지 정하고 ΣF(중심 방향) = mv²/r을 세운다. 같은 v에서 r을 키우면 필요한 힘은 1/r로 줄지만, 같은 ω(같은 rpm, 원심분리기)에서 r을 키우면 ω²r로 늘어난다. 무엇이 고정되었는지가 판단의 핵심이다."
  ],
  [
   "만유인력이 역제곱 법칙(inverse-square law)이라는 것은 무슨 뜻이며, 거리를 3배로 하면 힘은?",
   "F = Gm₁m₂/r²로 힘이 중심 간 거리의 제곱에 반비례한다는 뜻이다. 거리 3배 → 힘 1/9. 점 음원에서 세기가 거리 제곱에 반비례하는 것도 같은 기하(구 표면적 4πr²에 퍼짐)에서 나온다."
  ],
  [
   "국제우주정거장의 우주인이 '무중력'처럼 떠 있는 진짜 이유는?",
   "그 고도에서도 중력은 지표의 약 90 % 수준으로 작용한다(예: 400 km에서 약 8.7 m/s²). 우주인과 정거장이 함께 자유낙하(궤도 운동)하고 있어 서로 밀어 줄 수직항력이 0이 되므로 겉보기 무게가 0인 것이다(apparent weightlessness)."
  ],
  [
   "임상검사실 원심분리기(centrifuge)의 'RCF ×g'는 무엇을 뜻하고, 무엇이 그 값을 결정하나?",
   "RCF(relative centrifugal force)는 회전 반경에서의 구심가속도 ω²r을 g의 배수로 나타낸 값이다. 회전 속도(rpm)의 제곱과 반경에 비례하므로 rpm을 2배로 하면 RCF는 4배가 되고, 같은 rpm이라도 반경이 큰 로터에서 RCF가 크다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **등속 원운동(uniform circular motion)**: 속력 일정, 속도 방향은 계속 변함 → **가속도가 있다**.\n- 구심가속도 a_c = v²/r = ω²r, 방향은 항상 **중심**. v = 2πr/T, ω = 2π/T (rad/s), 1 rpm = 2π/60 rad/s.\n- **구심력은 새 힘이 아니다**: ΣF(중심 방향) = m·v²/r. 장력·마찰·중력·수직항력이 그 역할을 맡는다.\n- **만유인력**: F = G·m₁m₂/r², G = 6.674×10⁻¹¹ N·m²/kg². 거리의 제곱에 반비례(inverse-square).\n- 우주정거장의 '무중력'은 중력이 없어서가 아니라 **함께 자유낙하** 중이라 겉보기 무게가 0인 것이다.\n\n## 2. 원리 (모델과 직관)\n줄에 매단 공을 돌리다 줄을 놓으면 공은 **접선 방향으로 직진**한다(제1법칙). 바깥으로 '튕겨 나가지' 않는다. 즉 원운동을 유지하려면 누군가 계속 중심 쪽으로 당겨 속도의 방향을 꺾어야 한다. 차가 커브를 돌 때 승객이 바깥으로 쏠리는 느낌은 '원심력'이라는 실제 힘 때문이 아니라, 승객 몸이 직진하려 하고 차가 안쪽으로 꺾이기 때문이다(회전 좌표계에서만 쓰는 가상의 힘).\n\n### 누가 구심력 역할을 하나\n| 상황 | 중심 방향 힘을 제공하는 것 | 식 |\n|---|---|---|\n| 줄에 매단 공(수평 원) | 장력 T | T = mv²/r |\n| 평평한 커브 도는 차 | 타이어의 정지 마찰 | fs = mv²/r ≤ μs·mg |\n| 위성·달 | 중력 | GMm/r² = mv²/r |\n| 롤러코스터 루프 꼭대기 | 중력 + 레일 수직항력 | mg + N = mv²/r |\n| 원심분리기 시험관 내용물 | 관 바닥의 수직항력 | N = mω²r |\n\n### 무엇이 무엇을 결정하나\n| 바꾸는 것 | 고정된 것 | 필요한 구심력 |\n|---|---|---|\n| 속력 v를 2배 | r | 4배 (v²) |\n| 반경 r을 2배 | v | 1/2배 |\n| 반경 r을 2배 | ω (rpm) | 2배 (ω²r) |\n| 회전수 rpm을 2배 | r | 4배 |\n| 질량 m을 2배 | v, r | 2배 (가속도는 그대로) |\n\n- **역제곱의 기하**: 중력(그리고 점 음원의 세기)은 중심에서 구 표면 4πr²에 고르게 퍼지는 '선속'의 모델로 이해할 수 있다. 반지름이 2배면 표면적은 4배, 그래서 세기는 1/4.\n- **고도에 따른 g**: g(h) = g₀·(R/(R + h))². 지구 평균 반지름 R = 6,371 km(NASA Earth Fact Sheet). 400 km(예시 고도)에서도 g는 지표의 약 89 %다.\n- **경사진 커브(banked curve)**: 도로를 기울이면 수직항력의 수평 성분이 구심력 일부를 맡아 마찰이 덜 필요하다. 어떤 힘의 '성분'이 중심을 향하는지 찾는 것이 원운동 FBD의 핵심 기술이다.\n- **원운동과 진동의 연결**: 등속 원운동을 옆에서 보면 그림자는 단순조화운동을 한다(상세는 '단순조화운동: 용수철 진동').\n\n## 3. 문제 푸는 절차\n~~~text\n① 원의 중심과 반경 r을 찾는다 (경사진 커브·원뿔진자는 수평 원의 중심)\n② FBD: 실제 힘만. '구심력' 화살표는 그리지 않는다\n③ 중심 방향을 + 로: ΣF_중심 = m·v²/r  (또는 m·ω²r)\n④ 필요하면 수직 방향 ΣF = 0 (높이 변화 없음)\n⑤ 단위 변환: rpm → rad/s (× 2π/60), km/h·mph → m/s\n⑥ 검산: v → 0이면 힘 → 0? r → ∞이면 직선 운동?\n~~~\n\n## 4. 파이썬으로 계산·검산\n고도별 중력 가속도와 궤도 속력·주기. GM은 g₀R²로 근사한다(g₀ = 9.8 m/s², R = 6.371×10⁶ m).\n~~~python\nimport math\ng0, R = 9.8, 6.371e6\nGM = g0 * R**2                        # NASA 값 3.986e14와 비교\nprint(f'GM approx = {GM:.3e} m^3/s^2')\nfor h_km in (0, 400, 2000, 35786):\n    r = R + h_km * 1e3\n    g = GM / r**2\n    v = math.sqrt(GM / r)\n    T_min = 2 * math.pi * r / v / 60\n    print(f'h = {h_km:6d} km  g = {g:5.2f} m/s^2  v = {v/1e3:5.2f} km/s  T = {T_min:7.1f} min')\nassert abs(GM - 3.986e14) / 3.986e14 < 0.01\nassert 0.88 < (GM / (R + 4e5)**2) / g0 < 0.90\n~~~\n원심분리기: 같은 rpm에서 반경, 같은 반경에서 rpm을 바꿀 때 RCF가 어떻게 변하는지 비례를 확인한다(로터 값은 예시).\n~~~python\nimport math\ng = 9.8\ndef rcf(rpm, r_m):\n    w = rpm * 2 * math.pi / 60\n    return w * w * r_m / g\nbase = rcf(3000, 0.10)\nprint(f'3000 rpm, 10 cm: {base:.0f} x g')\nprint(f'6000 rpm, 10 cm: {rcf(6000, 0.10):.0f} x g')\nprint(f'3000 rpm, 15 cm: {rcf(3000, 0.15):.0f} x g')\nassert math.isclose(rcf(6000, 0.10) / base, 4.0)\nassert math.isclose(rcf(3000, 0.15) / base, 1.5)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"속력이 일정하니 가속도는 0\"**: 속도는 벡터다. 방향이 바뀌면 가속도가 있다.\n- **\"원심력이 바깥으로 작용해 구심력과 균형\"**: 균형이면 알짜힘이 0이 되어 직선 운동을 해야 한다. 원운동 = 알짜힘이 중심을 향함.\n- **\"FBD에 구심력 화살표 추가\"**: 이미 그린 장력·마찰·중력의 합이 구심력이다.\n- **\"우주에는 중력이 없다\"**: 400 km 고도의 g는 약 8.7 m/s². 무게를 못 느끼는 것은 자유낙하 때문이다.\n- **rpm 변환 누락**: 3000 rpm을 ω = 3000으로 넣으면 수천 배 틀린다. × 2π/60 → 314 rad/s.\n- **\"r이 커지면 구심력은 항상 줄어든다\"**: v가 고정일 때만. 회전판·원심분리기처럼 ω가 고정이면 늘어난다.\n\n## 6. 초음파로 가는 다리\n- **역제곱의 기하**는 소리에도 그대로 쓰인다: 점 음원에서 퍼지는 음파의 세기는 1/r²로 준다(상세는 '소리의 세기·출력·진폭'). 집속(focusing)은 이 퍼짐을 거슬러 에너지를 좁은 영역에 모으는 것이다.\n- 혈액 검체를 원심분리해 혈구와 혈장을 나누는 것은 큰 구심가속도(수백~수천 g) 속에서 밀도 차이가 침강 속도 차이로 커지는 현상이다 — 임상 실습실에서 마주칠 수 있는 원운동의 응용이다.\n\n> 메타인지 포인트: 원운동 문제에서 \"바깥으로 미는 힘\"이라는 말이 머릿속에 떠오르면 관성 기준틀을 놓친 것이다. 자유물체도에 '구심력'이라는 이름의 화살표가 있는지, 그리고 r을 바꿀 때 v와 ω 중 무엇이 고정인지 말할 수 있는지로 스스로 점검하라.",
 "sum": "등속 원운동은 속도 방향이 계속 바뀌므로 중심을 향한 구심가속도 a = v²/r = ω²r이 있고, 이를 만드는 중심 방향 알짜힘이 구심력(centripetal force)이다 — 새로운 힘이 아니라 장력·마찰·중력 등이 맡는 역할이다. 만유인력은 F = Gm₁m₂/r²의 역제곱 법칙(inverse-square law)이며, 궤도의 '무중력'은 중력 부재가 아니라 자유낙하에 의한 겉보기 무게 0이다.",
 "terms": [
  {
   "en": "uniform circular motion",
   "ko": "등속 원운동",
   "d": "속력 일정, 방향만 변하는 원운동"
  },
  {
   "en": "centripetal acceleration",
   "ko": "구심가속도",
   "d": "a_c = v²/r, 중심 방향. 'center-seeking'"
  },
  {
   "en": "centripetal force",
   "ko": "구심력",
   "d": "중심 방향 알짜힘의 이름. 'What provides the centripetal force?'가 단골 질문"
  },
  {
   "en": "centrifugal force",
   "ko": "원심력",
   "d": "회전 좌표계의 가상의 힘. 관성 기준틀 FBD에는 넣지 않음"
  },
  {
   "en": "period / frequency",
   "ko": "주기 / 진동수",
   "d": "T(s) 한 바퀴 시간, f = 1/T(Hz 또는 rev/s)"
  },
  {
   "en": "angular velocity",
   "ko": "각속도",
   "d": "ω = 2π/T (rad/s). rpm × 2π/60"
  },
  {
   "en": "Newton's law of universal gravitation",
   "ko": "만유인력 법칙",
   "d": "F = Gm₁m₂/r², G = 6.674×10⁻¹¹ N·m²/kg²"
  },
  {
   "en": "inverse-square law",
   "ko": "역제곱 법칙",
   "d": "거리 2배 → 1/4. 중력, 점 음원 세기, 빛의 조도에 공통"
  },
  {
   "en": "apparent weightlessness",
   "ko": "겉보기 무중력",
   "d": "자유낙하 중이라 수직항력이 0. 중력은 있음"
  },
  {
   "en": "relative centrifugal force (RCF)",
   "ko": "상대 원심력",
   "d": "원심분리기의 ω²r/g. 'x g'로 표기"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 0.50 kg ball on a string moves in a horizontal circle of radius 0.80 m at a constant speed of 4.0 m/s. Ignoring gravity's effect on the string, find (a) the centripetal acceleration and (b) the tension in the string.",
   "steps": [
    "① a = v²/r = 4.0²/0.80 = 16/0.80 = 20 m/s²",
    "② 중심 방향 힘 = 장력 → T = m·a = 0.50 × 20 = 10 N",
    "③ 단위: (m/s)²/m = m/s² ✓"
   ],
   "ans": "(a) 20 m/s² (중심 방향) (b) 10 N",
   "py": "m, r, v = 0.50, 0.80, 4.0\na = v**2 / r\nT = m * a\nassert abs(a - 20.0) < 1e-9 and abs(T - 10.0) < 1e-9\nprint(f'a = {a:.0f} m/s^2, T = {T:.0f} N')"
  },
  {
   "lvl": 2,
   "q": "A car rounds a flat (unbanked) curve of radius 50.0 m. The coefficient of static friction between tires and road is 0.80 (example value). What is the maximum speed without skidding? Give the answer in m/s and mph (1 mph = 0.44704 m/s), to three significant figures.",
   "steps": [
    "① 구심력 역할 = 정지 마찰: m·v²/r ≤ μs·m·g",
    "② v_max = √(μs·g·r) = √(0.80 × 9.8 × 50.0) = √392",
    "③ v_max = 19.8 m/s",
    "④ 19.8/0.44704 = 44.3 mph",
    "⑤ 질량이 약분 → 차 무게와 무관 ✓"
   ],
   "ans": "약 19.8 m/s (약 44.3 mph)",
   "py": "import math\nmu, g, r = 0.80, 9.8, 50.0\nv = math.sqrt(mu * g * r)\nmph = v / 0.44704\nassert round(v, 1) == 19.8 and round(mph, 1) == 44.3\nprint(f'v_max = {v:.1f} m/s = {mph:.1f} mph')"
  },
  {
   "lvl": 1,
   "q": "(a) If the distance between the centers of two masses is tripled, by what factor does the gravitational force change? (b) For a car on the same curve, if its speed doubles, by what factor does the required centripetal force change?",
   "steps": [
    "① F ∝ 1/r² → 1/3² = 1/9",
    "② F ∝ v² (r 고정) → 2² = 4"
   ],
   "ans": "(a) 1/9배 (b) 4배",
   "py": "from fractions import Fraction\ngrav = Fraction(1, 3**2)\ncent = 2**2\nassert grav == Fraction(1, 9) and cent == 4\nprint('gravity x', grav, ', centripetal x', cent)"
  },
  {
   "lvl": 2,
   "q": "지구 평균 반지름 R = 6.371×10⁶ m, 지표 g₀ = 9.8 m/s²로 두고, 고도 400 km(예시)에서의 중력 가속도와 그것이 지표값의 몇 %인지 구하라. 그 고도의 우주인이 떠 있는 이유를 한 문장으로 쓰라.",
   "steps": [
    "① g(h) = g₀·(R/(R + h))²",
    "② R + h = 6.371×10⁶ + 0.400×10⁶ = 6.771×10⁶ m",
    "③ (6.371/6.771)² = 0.8853",
    "④ g = 9.8 × 0.8853 = 8.68 m/s² ≈ 8.7 m/s² (약 89 %)",
    "⑤ 이유: 우주인과 정거장이 함께 자유낙하(궤도 운동) → 수직항력 0 → 겉보기 무게 0"
   ],
   "ans": "약 8.7 m/s² (지표의 약 89 %) — 중력은 있으나 함께 자유낙하하므로 겉보기 무게가 0",
   "py": "g0, R, h = 9.8, 6.371e6, 4.00e5\nratio = (R / (R + h))**2\ng = g0 * ratio\nassert round(g, 1) == 8.7 and round(ratio * 100) == 89\nprint(f'g = {g:.2f} m/s^2 ({ratio*100:.0f} % of surface)')"
  },
  {
   "lvl": 3,
   "q": "A clinical lab centrifuge spins blood tubes at 3000 rpm. The bottom of each tube is 0.10 m from the axis (example values). (a) Find the angular velocity in rad/s. (b) Find the centripetal acceleration at the tube bottom and express it as a multiple of g (RCF). (c) If a technician keeps 3000 rpm but uses a rotor with radius 0.15 m, what is the new RCF? Round to two significant figures.",
   "steps": [
    "① ω = 3000 × 2π/60 = 314.2 rad/s",
    "② a = ω²r = 314.2² × 0.10 = 9.87×10³ m/s²",
    "③ RCF = a/g = 9870/9.8 = 1007 ≈ 1.0×10³ ×g",
    "④ ω 고정 → a ∝ r → 0.15/0.10 = 1.5배 → 1.5×10³ ×g",
    "⑤ 검산: rpm 변환 빠뜨리면 ω = 3000 → 9×10⁵ m/s² 대의 터무니없는 값"
   ],
   "ans": "(a) 약 314 rad/s (b) 약 9.9×10³ m/s², 약 1.0×10³ ×g (c) 약 1.5×10³ ×g",
   "py": "import math\ng = 9.8\nw = 3000 * 2 * math.pi / 60\na = w**2 * 0.10\nrcf1 = a / g\nrcf2 = w**2 * 0.15 / g\nassert round(w) == 314 and abs(rcf1 - 1007) < 1 and math.isclose(rcf2 / rcf1, 1.5)\nprint(f'w = {w:.1f} rad/s, a = {a:.0f} m/s^2, RCF = {rcf1:.0f} g -> {rcf2:.0f} g')"
  },
  {
   "lvl": 3,
   "q": "Using GM ≈ g₀R² with g₀ = 9.8 m/s² and R = 6.371×10⁶ m, estimate the orbital speed and period of a satellite in a circular orbit 400 km above Earth's surface. Express the period in minutes to three significant figures.",
   "steps": [
    "① 중력이 구심력: GMm/r² = mv²/r → v = √(GM/r)",
    "② GM = 9.8 × (6.371×10⁶)² = 3.978×10¹⁴ m³/s²",
    "③ r = 6.771×10⁶ m → v = √(3.978×10¹⁴/6.771×10⁶) = 7.66×10³ m/s",
    "④ T = 2πr/v = 2π × 6.771×10⁶ / 7665 = 5.55×10³ s",
    "⑤ T = 5550/60 = 92.5 min"
   ],
   "ans": "v ≈ 7.66 km/s, T ≈ 92.5 min",
   "py": "import math\ng0, R = 9.8, 6.371e6\nGM = g0 * R**2\nr = R + 4.0e5\nv = math.sqrt(GM / r)\nT_min = 2 * math.pi * r / v / 60\nassert round(v / 1e3, 2) == 7.66 and round(T_min, 1) == 92.5\nprint(f'v = {v/1e3:.2f} km/s, T = {T_min:.1f} min')"
  }
 ],
 "traps": [
  {
   "wrong": "줄에 매단 공이 등속 원운동을 하므로 속도가 변하지 않고, 따라서 알짜힘은 0이다.",
   "why": "속력은 일정하지만 속도의 방향이 바뀐다. 가속도 v²/r이 중심을 향하므로 알짜힘도 중심을 향하며 0이 아니다",
   "fix": "ΣF_중심 = mv²/r. 알짜힘이 0이면 줄을 놓았을 때처럼 접선 방향 직선 운동이 된다"
  },
  {
   "wrong": "커브를 도는 차의 FBD: 무게, 수직항력, 마찰, 그리고 중심을 향한 구심력 mv²/r.",
   "why": "구심력은 별도의 힘이 아니라 이미 그린 마찰(평평한 커브)이 맡는 역할이다. 추가하면 같은 힘을 두 번 센다",
   "fix": "FBD에는 W, N, fs만. 식: fs = mv²/r, N = mg"
  },
  {
   "wrong": "국제우주정거장은 지구 중력이 미치지 않는 곳이라 우주인이 떠 있다.",
   "why": "그 고도의 중력 가속도는 지표의 약 89 %다. 중력이 없으면 정거장은 궤도를 돌지 못하고 직진해 날아가 버린다",
   "fix": "중력이 구심력 역할을 하며 우주인과 정거장이 함께 자유낙하 중 → 수직항력 0 → 겉보기 무게 0",
   "py": "R, h = 6.371e6, 4.0e5\nprint(f'g at 400 km / g at surface = {(R/(R+h))**2:.2f}')\nassert (R / (R + h))**2 > 0.85"
  },
  {
   "wrong": "원심분리기 반경을 0.10 m에서 0.20 m로 늘리면 a = v²/r이므로 가속도는 절반이 된다.",
   "why": "원심분리기는 rpm(ω)을 정하는 장치다. ω가 고정이면 반경이 커질 때 속력 v = ωr도 커진다. a = v²/r는 v가 고정일 때만 1/r",
   "fix": "a = ω²r → 반경 2배면 가속도 2배",
   "py": "import math\nw = 3000 * 2 * math.pi / 60\na1, a2 = w**2 * 0.10, w**2 * 0.20\nprint(f'ratio = {a2/a1:.1f}')\nassert math.isclose(a2 / a1, 2.0)"
  },
  {
   "wrong": "1200 rpm인 회전판 가장자리(r = 0.15 m)의 가속도: a = ω²r = 1200² × 0.15 = 216,000 m/s².",
   "why": "rpm을 rad/s로 바꾸지 않았다. 1 rpm = 2π/60 rad/s",
   "fix": "ω = 1200 × 2π/60 = 125.7 rad/s → a = 125.7² × 0.15 = 2.37×10³ m/s²",
   "py": "import math\nw = 1200 * 2 * math.pi / 60\na = w**2 * 0.15\nprint(f'w = {w:.1f} rad/s, a = {a:.0f} m/s^2')\nassert round(a, -1) == 2370"
  }
 ],
 "essay": {
  "q": "등속 원운동에서 '속력은 일정한데 가속도가 있다'는 말을 설명하고, 구심력이 새로운 힘이 아니라 역할의 이름인 이유를 예와 함께 논하라. 만유인력의 역제곱 법칙과 우주정거장의 겉보기 무중력, 그리고 원심분리기의 RCF까지 하나의 틀로 정리하라.",
  "intro": "원운동의 핵심은 속도가 벡터라는 사실이다. 방향이 바뀌는 것도 속도의 변화이므로 등속 원운동에는 중심을 향한 가속도 v²/r이 있다.",
  "body": [
   "Newton's second law에 따라 이 구심가속도를 만들려면 중심 방향 알짜힘 mv²/r이 필요하다. 이것이 centripetal force이며, 줄의 장력, 커브의 정지 마찰, 위성의 중력처럼 기존의 힘이 그 역할을 맡는다.",
   "따라서 자유물체도에는 실제 힘만 그리고, 그 중심 방향 성분의 합을 mv²/r과 같게 놓는다. '원심력'은 회전 좌표계의 가상의 힘이므로 관성 기준틀 풀이에는 넣지 않는다.",
   "만유인력 F = Gm₁m₂/r²는 inverse-square law이며, 고도 400 km에서도 g는 지표의 약 89 %다. 우주인이 떠 있는 것은 중력이 구심력 역할을 하며 정거장과 함께 자유낙하하기 때문이다(apparent weightlessness).",
   "원심분리기는 ω를 고정하는 장치라 구심가속도 ω²r이 반경과 rpm의 제곱에 비례한다. RCF는 이를 g의 배수로 나타낸 값이다."
  ],
  "concl": "원운동 문제의 판단 기준은 '누가 중심 방향 힘을 제공하는가'와 'v와 ω 중 무엇이 고정인가' 두 가지다.",
  "kw": [
   "centripetal acceleration",
   "v²/r",
   "centripetal force",
   "inverse-square",
   "free fall",
   "apparent weightlessness",
   "ω²r",
   "RCF"
  ]
 },
 "rel": [
  "mc-newton-laws",
  "mc-forces-friction-drag",
  "wv-shm"
 ],
 "runs": [
  "GM approx = 3.978e+14 m^3/s^2\nh =      0 km  g =  9.80 m/s^2  v =  7.90 km/s  T =    84.4 min\nh =    400 km  g =  8.68 m/s^2  v =  7.66 km/s  T =    92.5 min\nh =   2000 km  g =  5.68 m/s^2  v =  6.89 km/s  T =   127.2 min\nh =  35786 km  g =  0.22 m/s^2  v =  3.07 km/s  T =  1437.2 min",
  "3000 rpm, 10 cm: 1007 x g\n6000 rpm, 10 cm: 4028 x g\n3000 rpm, 15 cm: 1511 x g"
 ]
}
);
