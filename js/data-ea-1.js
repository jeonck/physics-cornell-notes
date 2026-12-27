/* 일반물리 코넬 노트 데이터 (ea1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ea-charge-field",
 "s": "ea",
 "area": "전기·자기",
 "title": "전하·쿨롱 법칙·전기장",
 "kw": [
  "electric charge",
  "conservation of charge",
  "conductor",
  "insulator",
  "Coulomb's law",
  "inverse-square law",
  "electric field",
  "charging by induction"
 ],
 "cues": [
  [
   "풍선을 머리카락에 문지르면 대전된다. 이때 전하는 \"생기는\" 것인가? 무엇이 어디로 움직이는가?",
   "전하는 생성·소멸되지 않는다(전하 보존, conservation of charge). 문지르는 접촉으로 전자(electron)가 한 물체에서 다른 물체로 옮겨 갈 뿐이고, 전자를 얻은 쪽은 음(−), 잃은 쪽은 같은 양만큼 양(+)으로 대전된다. 양성자는 원자핵에 묶여 있어 일상적 대전에서 움직이지 않는다."
  ],
  [
   "쿨롱 힘이 거리의 제곱에 반비례하는(inverse-square) 이유를 모델로 설명하고, 거리가 2배가 되면 힘은 어떻게 되는가?",
   "점전하의 영향(전기력선)은 모든 방향으로 고르게 퍼지므로 반지름 r인 구면 넓이 4πr²에 나뉘어 퍼진다. 그래서 세기가 1/r²로 줄고, 거리가 2배면 힘은 1/4이 된다. 중력·소리 세기·빛 세기도 같은 기하학적 이유로 역제곱을 따른다."
  ],
  [
   "쿨롱 법칙 F = k|q₁q₂|/r²을 그대로 써도 되는 조건은 무엇인가? (판단)",
   "두 전하가 크기를 무시할 수 있는 점전하(point charge)이거나 전하가 구대칭으로 고르게 분포한 구(바깥에서 볼 때)여야 하고, 전하들이 정지해 있어야 한다(정전기). 여러 전하가 있으면 쌍마다 힘을 구해 벡터로 더한다(중첩, superposition). 넓은 판처럼 퍼진 전하는 균일장 E = V/d 같은 다른 모델을 쓴다."
  ],
  [
   "문제에서 \"힘(F)\"을 바로 구할지, \"전기장(E)\"부터 구할지 어떻게 고르는가? (판단)",
   "원천 전하가 공간에 만드는 상태를 묻거나, 그 자리에 어떤 전하를 놓아도 되는 일반 결과가 필요하면 E = F/q(단위 N/C = V/m)부터 구한다. 특정 두 전하 사이의 힘만 묻는다면 쿨롱 법칙으로 F를 바로 구한다. E는 시험 전하와 무관하고 원천 전하와 거리가 결정한다."
  ],
  [
   "정전기 평형(electrostatic equilibrium)에 있는 도체 내부의 전기장과 여분 전하 위치는?",
   "도체 내부 전기장은 0이고, 여분 전하는 모두 바깥 표면에 모인다. 내부에 장이 있으면 자유 전자가 움직여 장을 없앨 때까지 재배치되기 때문이다. 그래서 도체 껍질 안은 외부 정전기장으로부터 차폐된다(Faraday cage)."
  ],
  [
   "전하·전기장 개념이 초음파 변환자(transducer)와 어떻게 이어지는가?",
   "압전 결정(piezoelectric crystal)은 눌리면 결정 양면에 전하가 분리되어 전압이 생기고, 반대로 양면 전극에 전압(전기장)을 걸면 결정이 변형된다. 송신 때는 전기장 → 진동(소리), 수신 때는 메아리 압력 → 전하·전압으로 바뀐다. 상세는 \"압전 효과와 변환자\" 주제."
  ]
 ],
 "notes": "## 1. 한눈에\n- 전하(electric charge)에는 양(+)과 음(−) 두 종류가 있고, 같은 종류는 밀고(repel) 다른 종류는 당긴다(attract).\n- 전하는 **보존**된다(conservation of charge). 대전은 전자의 **이동**이지 생성이 아니다.\n- 기본 전하 e = 1.602×10⁻¹⁹ C. 전자는 −e, 양성자는 +e. 모든 전하는 e의 정수배(전하 양자화).\n- 쿨롱 법칙(Coulomb's law): F = k|q₁q₂|/r², k = 8.99×10⁹ N·m²/C². 역제곱(inverse-square).\n- 전기장(electric field): E = F/q, 점전하의 장 E = k|Q|/r². 방향은 양의 시험 전하가 받는 힘의 방향(+에서 나가고 −로 들어감).\n\n## 2. 원리 (모델과 직관)\n### 도체와 절연체\n- 도체(conductor, 금속·이온 용액·인체의 체액)는 전하가 자유롭게 움직인다. 절연체(insulator, 플라스틱·고무·유리·마른 공기)는 전하가 제자리에 묶인다.\n- 대전 방식 세 가지: 마찰(friction, 접촉 후 분리), 접촉/전도(conduction, 대전체를 닿게 해 전하를 나눔), 유도(induction, 닿지 않고 가까이 대서 도체 안 전하를 한쪽으로 몰고, 접지로 한쪽을 빼낸 뒤 접지를 끊음).\n- 유도 대전의 결과 부호는 가까이 댄 물체와 **반대**, 접촉 대전은 **같은** 부호. 이 차이가 시험 단골이다.\n- 대전체가 중성 물체를 끌어당기는 이유: 분극(polarization). 가까운 쪽에 반대 부호가 모이고, 역제곱 때문에 가까운 쪽 인력이 먼 쪽 척력보다 크다.\n\n### 쿨롱 법칙과 중력 비교\n| 항목 | 쿨롱 힘 (electric) | 만유인력 (gravity) |\n|---|---|---|\n| 식 | F = k q₁q₂/r² | F = G m₁m₂/r² |\n| 원천 | 전하 (+, −) | 질량 (+만) |\n| 방향 | 인력·척력 둘 다 | 인력만 |\n| 상수 | k = 8.99×10⁹ N·m²/C² | G = 6.674×10⁻¹¹ N·m²/kg² |\n| 차폐 | 가능(도체 껍질) | 불가 |\n| 거리 의존 | 1/r² | 1/r² |\n- 둘 다 역제곱인 이유는 같다: 영향이 구면 4πr²에 퍼진다.\n- 크기는 압도적으로 다르다. 수소 원자의 전자-양성자 사이 전기력은 중력보다 약 10³⁹배 크다(아래 계산). 일상에서 전기력이 잘 안 보이는 이유는 물질 대부분이 거의 정확히 **중성**이라 상쇄되기 때문.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 결정하지 않는 것 |\n|---|---|---|\n| 점전하의 E | 원천 전하 Q, 거리 r | 시험 전하 q |\n| 시험 전하가 받는 F | E와 q (F = qE) | 시험 전하의 질량 |\n| 시험 전하의 가속도 | F와 질량 (a = qE/m) | — |\n| 두 전하 사이 힘의 크기 | 두 전하의 곱, 거리 | 어느 쪽 전하가 큰지 (뉴턴 3법칙: 크기 같음) |\n- 균일한 장(uniform field): 넓은 평행판 사이 E = V/d (단위 V/m = N/C). 압전 원판 양면 전극이 대표적인 예.\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: 힘(F)인가, 장(E)인가, 그 결과(가속도, 전자 수)인가\n② 단위 정리: μC → ×10⁻⁶ C, nC → ×10⁻⁹ C, cm → m\n③ 크기 먼저: F = k|q₁q₂|/r²,  E = k|Q|/r²\n④ 방향은 따로: 같은 부호 척력, 다른 부호 인력 / E는 +에서 나감\n⑤ 전하가 여럿이면 벡터 합(중첩). 대칭이면 상쇄를 먼저 확인\n⑥ 검산: 거리 2배 → 1/4, 전하 2배 → 2배, 단위 N 또는 N/C\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nk, e = 8.99e9, 1.602e-19\nG, m_e, m_p = 6.674e-11, 9.109e-31, 1.673e-27\n\ndef coulomb(q1, q2, r_m):\n    return k * abs(q1 * q2) / r_m**2\n\n# 역제곱 확인: 거리 1, 2, 3배\nbase = coulomb(1e-6, 1e-6, 0.10)\nfor n in (1, 2, 3):\n    ratio = coulomb(1e-6, 1e-6, 0.10 * n) / base\n    print(f'r x{n}: F ratio = {ratio:.3f}')\n    assert math.isclose(ratio, 1 / n**2)\n\n# 수소 원자: 전기력 / 중력 (거리와 무관 - 둘 다 1/r²)\nratio_eg = (k * e * e) / (G * m_e * m_p)\nprint(f'F_electric / F_gravity = {ratio_eg:.2e}')\nassert 1e39 < ratio_eg < 1e40\n~~~\n\n~~~python\n# 두 양전하 사이에서 E = 0 이 되는 점 (가상의 값)\nk = 8.99e9\nq1, q2, d_m = 4.0e-6, 1.0e-6, 0.30\n# k q1/x² = k q2/(d - x)² → x = d·√q1 / (√q1 + √q2)\nx_m = d_m * q1**0.5 / (q1**0.5 + q2**0.5)\ne1 = k * q1 / x_m**2\ne2 = k * q2 / (d_m - x_m)**2\nprint(f'x = {x_m:.3f} m, E1 = {e1:.3e} N/C, E2 = {e2:.3e} N/C')\nassert abs(e1 - e2) / e1 < 1e-9\n~~~\n\n## 5. 흔한 오개념과 함정\n- \"문지르면 전하가 만들어진다\" → 이동일 뿐. 한쪽이 +Q면 다른 쪽이 정확히 −Q.\n- \"거리 2배면 힘 절반\" → 역제곱이라 1/4. 비례 추론은 지수까지 본다.\n- \"큰 전하가 작은 전하를 더 세게 민다\" → 뉴턴 3법칙(Newton's third law): 서로에게 주는 힘의 크기는 같다. 다른 것은 **가속도**(질량이 다르면).\n- \"전기장은 시험 전하를 놓아야 생긴다/ q가 크면 E도 크다\" → E는 원천 전하가 결정. q를 2배로 하면 F가 2배, E = F/q는 그대로.\n- 단위 함정: 20 cm를 20으로 대입하면 힘이 10⁴배 틀어진다(r² 때문). μC를 C로 안 바꾸면 10¹²배.\n- 부호 함정: 쿨롱 식의 크기 계산에는 절댓값을 쓰고, 인력/척력 방향은 부호로 따로 판단한다. 부호를 넣어 \"음의 힘\"이라고 답하면 WebAssign에서 크기(magnitude)를 묻는 칸에 틀린다.\n- 유도 대전 결과 부호를 접촉 대전과 같게 쓰는 실수.\n\n## 6. 초음파로 가는 다리\n- 압전 효과(piezoelectric effect): 결정이 눌리면 양면에 전하가 분리되어 전압이 생긴다(수신). 역압전(converse piezoelectric effect): 전극에 전압을 걸어 결정 안에 전기장을 만들면 결정이 두꺼워지거나 얇아진다(송신). 즉 변환자는 \"전기장 ↔ 기계적 변형\" 변환기다. 상세는 \"압전 효과와 변환자\".\n- 균일장 E = V/d 감각: 두께가 얇을수록 같은 전압에서 결정 내부 전기장이 커진다.\n- 정전기 방전(ESD)은 민감한 전자 부품에 손상을 줄 수 있어 장비 취급 지침에 접지·정전기 관련 항목이 있다(구체 절차는 장비 매뉴얼·기관 지침 확인).\n\n> 메타인지 포인트: 공식을 외웠다는 느낌보다 \"거리·전하를 바꾸면 F와 E가 각각 몇 배?\"를 바로 말할 수 있는지, 그리고 E는 시험 전하와 무관하다는 것을 이유와 함께 설명할 수 있는지로 점검하라. 숫자 문제는 단위(μC, cm) 정리에서 가장 많이 틀린다.",
 "sum": "전하는 보존되며 대전은 전자의 이동이다. 쿨롱 법칙(Coulomb's law) F = k|q₁q₂|/r²은 역제곱(inverse-square)이며, 전기장(electric field) E = F/q는 원천 전하와 거리가 결정하고 시험 전하와는 무관하다. 압전 변환자는 전기장과 기계적 변형을 서로 바꾸는 장치다.",
 "terms": [
  {
   "en": "electric charge",
   "ko": "전하",
   "d": "단위 coulomb(C). 기본 전하 e = 1.602×10⁻¹⁹ C. \"net charge\"는 알짜 전하"
  },
  {
   "en": "conservation of charge",
   "ko": "전하 보존",
   "d": "닫힌 계의 알짜 전하는 변하지 않는다. SLO의 보존 법칙(charge, energy, momentum) 중 하나"
  },
  {
   "en": "conductor / insulator",
   "ko": "도체 / 절연체",
   "d": "전하가 자유롭게 움직이는 물질 / 묶여 있는 물질"
  },
  {
   "en": "Coulomb's law",
   "ko": "쿨롱 법칙",
   "d": "F = k|q₁q₂|/r². \"the magnitude of the electrostatic force\"를 물으면 절댓값"
  },
  {
   "en": "inverse-square law",
   "ko": "역제곱 법칙",
   "d": "세기가 1/r²로 줄어드는 관계. 중력·빛·소리 세기에도 등장"
  },
  {
   "en": "electric field",
   "ko": "전기장",
   "d": "E = F/q, 단위 N/C = V/m. 방향은 양의 시험 전하(test charge)가 받는 힘 방향"
  },
  {
   "en": "field lines",
   "ko": "전기력선",
   "d": "+에서 나와 −로 들어가는 선. 촘촘할수록 장이 세다. 서로 교차하지 않음"
  },
  {
   "en": "charging by induction",
   "ko": "유도 대전",
   "d": "닿지 않고 가까이 대어 전하를 분리한 뒤 접지로 한쪽을 빼냄. 결과 부호는 대전체와 반대"
  },
  {
   "en": "polarization",
   "ko": "분극",
   "d": "중성 물체 안에서 전하가 한쪽으로 치우치는 것. 대전체가 중성 물체를 끌어당기는 이유"
  },
  {
   "en": "superposition",
   "ko": "중첩",
   "d": "여러 전하의 힘·장을 벡터로 더한다"
  },
  {
   "en": "piezoelectric (pee-AY-zo-)",
   "ko": "압전",
   "d": "압력 ↔ 전하 분리. 초음파 변환자의 원리"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Two point charges, +3.0 μC and −5.0 μC, are separated by 0.20 m. Determine the magnitude of the electrostatic force between them, and state whether it is attractive or repulsive. Use k = 8.99×10⁹ N·m²/C².",
   "steps": [
    "① 단위: 3.0 μC = 3.0×10⁻⁶ C, 5.0 μC = 5.0×10⁻⁶ C",
    "② F = k|q₁q₂|/r² = 8.99×10⁹ × (3.0×10⁻⁶)(5.0×10⁻⁶) / (0.20)²",
    "③ = 8.99×10⁹ × 1.5×10⁻¹¹ / 0.040 = 3.37 N",
    "④ 유효숫자 2자리 → 3.4 N, 부호가 반대이므로 인력",
    "⑤ 검산: 단위 N·m²/C² × C² / m² = N ✓"
   ],
   "ans": "3.4 N, 인력(attractive)",
   "py": "k = 8.99e9\nq1, q2, r = 3.0e-6, -5.0e-6, 0.20\nF = k * abs(q1 * q2) / r**2\nassert round(F, 1) == 3.4\nassert q1 * q2 < 0  # opposite signs -> attractive\nprint(f'F = {F:.2f} N (attractive)')"
  },
  {
   "lvl": 2,
   "q": "Two charged spheres exert a force F on each other. If the distance between them is tripled and the charge on one sphere is doubled, by what factor does the force change? Express your answer as a fraction and a decimal.",
   "steps": [
    "① F ∝ q₁q₂/r²",
    "② 전하 한쪽 2배 → ×2",
    "③ 거리 3배 → ×1/3² = ×1/9",
    "④ 합: 2/9 ≈ 0.22"
   ],
   "ans": "2/9 배 (약 0.22배)",
   "py": "from fractions import Fraction\nfactor = Fraction(2, 1) / Fraction(3, 1)**2\nassert factor == Fraction(2, 9)\nprint(factor, float(round(factor, 2)))"
  },
  {
   "lvl": 2,
   "q": "A point charge of +2.0 nC is fixed in place. (a) What is the magnitude of the electric field 0.50 m from the charge? (b) What force would an electron experience at that point? Give both answers to two significant figures.",
   "steps": [
    "① E = k|Q|/r² = 8.99×10⁹ × 2.0×10⁻⁹ / (0.50)²",
    "② = 17.98 / 0.25 = 71.9 N/C → 72 N/C, 방향은 전하에서 바깥쪽",
    "③ F = |q|E = 1.602×10⁻¹⁹ × 71.9 = 1.15×10⁻¹⁷ N",
    "④ 전자는 음전하라 힘은 장과 반대 방향(양전하 쪽으로 끌림)"
   ],
   "ans": "(a) 72 N/C (바깥 방향) (b) 1.2×10⁻¹⁷ N, 양전하 쪽으로",
   "py": "k, e = 8.99e9, 1.602e-19\nE = k * 2.0e-9 / 0.50**2\nF = e * E\nassert round(E) == 72\nassert abs(F - 1.2e-17) < 0.05e-17\nprint(f'E = {E:.1f} N/C, F = {F:.2e} N')"
  },
  {
   "lvl": 3,
   "q": "A +4.0 μC charge is at x = 0 and a +1.0 μC charge is at x = 0.30 m. At what position between them is the net electric field zero? Explain why such a point exists only between the charges.",
   "steps": [
    "① 두 양전하 사이에서는 두 장이 반대 방향 → 상쇄 가능",
    "② 조건: kq₁/x² = kq₂/(0.30 − x)²",
    "③ 제곱근: 2/x = 1/(0.30 − x)",
    "④ 2(0.30 − x) = x → x = 0.20 m",
    "⑤ 검산: 작은 전하에 더 가깝다 ✓ (큰 전하의 장을 거리로 보상)"
   ],
   "ans": "x = 0.20 m (작은 전하 쪽에 더 가까운 점)",
   "py": "k = 8.99e9\nx = 0.30 * 2 / 3\nE1 = k * 4.0e-6 / x**2\nE2 = k * 1.0e-6 / (0.30 - x)**2\nassert abs(x - 0.20) < 1e-12\nassert abs(E1 - E2) / E1 < 1e-9\nprint(f'x = {x:.2f} m, E1 = E2 = {E1:.3e} N/C')"
  },
  {
   "lvl": 3,
   "q": "가상의 압전 원판(두께 0.50 mm) 양면 전극에 100 V를 걸었다(예시 값). 원판 내부를 균일장으로 보고 ① 전기장의 크기, ② 그 안의 전자 1개가 받는 힘의 크기를 구하라. 두께가 절반이면 전기장은 몇 배가 되는가?",
   "steps": [
    "① 균일장 모델: E = V/d",
    "② E = 100 V / 0.50×10⁻³ m = 2.0×10⁵ V/m",
    "③ F = eE = 1.602×10⁻¹⁹ × 2.0×10⁵ = 3.2×10⁻¹⁴ N",
    "④ d가 절반 → E는 2배",
    "⑤ 단위 검산: V/m = N/C ✓"
   ],
   "ans": "E = 2.0×10⁵ V/m, F = 3.2×10⁻¹⁴ N, 두께 절반이면 E 2배",
   "py": "e = 1.602e-19\nV, d_m = 100.0, 0.50e-3\nE = V / d_m\nF = e * E\nassert E == 2.0e5\nassert abs(F - 3.2e-14) < 0.01e-14\nassert (V / (d_m / 2)) / E == 2\nprint(f'E = {E:.1e} V/m, F = {F:.2e} N')"
  }
 ],
 "traps": [
  {
   "wrong": "플라스틱 막대를 털옷에 문질렀더니 막대가 −2 nC가 되었다. 털옷은 전하가 생기지 않았으니 0이다.",
   "why": "대전은 전자의 이동이다. 막대가 전자를 얻었다면 털옷은 같은 수의 전자를 잃었다(전하 보존).",
   "fix": "털옷은 +2 nC. 계 전체의 알짜 전하는 0으로 그대로다."
  },
  {
   "wrong": "두 전하 사이 거리를 2배로 늘렸으니 힘은 절반이 된다.",
   "why": "쿨롱 힘은 거리의 제곱에 반비례한다(inverse-square). 1차 비례로 착각했다.",
   "fix": "F는 1/2² = 1/4배.",
   "py": "k = 8.99e9\nf1 = k * 1e-6 * 1e-6 / 0.1**2\nf2 = k * 1e-6 * 1e-6 / 0.2**2\nprint(f2 / f1)\nassert abs(f2 / f1 - 0.25) < 1e-12"
  },
  {
   "wrong": "+5 μC 전하가 +1 μC 전하를 미는 힘은, +1 μC가 +5 μC를 미는 힘보다 5배 크다.",
   "why": "뉴턴 3법칙(Newton's third law): 작용·반작용은 크기가 같고 방향이 반대다. 쿨롱 식도 q₁q₂ 곱이라 대칭이다.",
   "fix": "두 힘의 크기는 같다. 질량이 다르면 다른 것은 가속도뿐이다."
  },
  {
   "wrong": "어떤 점에 2q의 시험 전하를 놓으면 q를 놓을 때보다 그 점의 전기장이 2배가 된다.",
   "why": "E = F/q에서 q가 2배면 F도 2배라 E는 그대로다. 전기장은 원천 전하와 거리가 정한다.",
   "fix": "E는 변하지 않고, 시험 전하가 받는 힘 F = qE만 2배가 된다."
  },
  {
   "wrong": "q₁ = 2.0 μC, q₂ = 3.0 μC, r = 20 cm → F = 8.99×10⁹ × 2.0 × 3.0 / 20² = 1.3×10⁸ N",
   "why": "μC를 C로, cm를 m로 바꾸지 않았다. 전하에서 10⁻¹², 거리 제곱에서 10⁴ 차이가 난다.",
   "fix": "F = 8.99×10⁹ × (2.0×10⁻⁶)(3.0×10⁻⁶)/(0.20)² = 1.3 N",
   "py": "k = 8.99e9\nF = k * 2.0e-6 * 3.0e-6 / 0.20**2\nprint(round(F, 2), 'N')\nassert round(F, 1) == 1.3"
  }
 ],
 "essay": {
  "q": "전하 보존과 쿨롱 법칙을 설명하고, \"힘\" 대신 \"전기장\"이라는 모델을 쓰는 이유를 논하라. 이 개념이 초음파 변환자의 압전 원리와 어떻게 연결되는지 서술하라.",
  "intro": "전기 현상의 출발점은 두 종류의 전하와 그 보존이며, 전하 사이 상호작용은 쿨롱 법칙으로, 공간의 상태는 전기장으로 기술된다.",
  "body": [
   "전하는 생성되지 않고 이동만 하므로(conservation of charge) 마찰·접촉·유도 대전 모두 한쪽이 얻은 전하만큼 다른 쪽이 잃는다. 유도 대전은 분극을 이용해 닿지 않고도 반대 부호로 대전시킨다.",
   "쿨롱 법칙 F = k|q₁q₂|/r²은 영향이 구면에 퍼지는 기하학 때문에 역제곱이며, 중력보다 압도적으로 강하지만 물질이 거의 중성이라 상쇄된다. 힘은 뉴턴 3법칙에 따라 양쪽에 같은 크기로 작용한다.",
   "전기장 E = F/q는 원천 전하가 공간에 만드는 상태를 시험 전하와 분리해 표현한다. 한 번 E를 구하면 어떤 전하를 놓아도 F = qE로 바로 구할 수 있고, 여러 원천은 중첩으로 더한다. 도체 내부 E = 0, 평행판의 균일장 E = V/d 같은 모델도 장 개념에서 나온다.",
   "압전 결정은 기계적 압력이 가해지면 전하가 분리되어 전압이 생기고, 전극에 전압을 걸어 결정 안에 전기장을 만들면 변형된다. 변환자는 이 양방향 변환으로 송신과 수신을 모두 한다."
  ],
  "concl": "따라서 전하 보존·쿨롱 법칙·전기장은 정전기 현상을 설명할 뿐 아니라, 전기 신호와 초음파 진동을 잇는 압전 변환자를 이해하는 기초다.",
  "kw": [
   "conservation of charge",
   "Coulomb",
   "inverse-square",
   "electric field",
   "E = F/q",
   "induction",
   "piezoelectric",
   "중첩"
  ]
 },
 "rel": [
  "ea-current-ohm",
  "ea-piezo-transducer",
  "mc-newton-laws"
 ],
 "runs": [
  "r x1: F ratio = 1.000\nr x2: F ratio = 0.250\nr x3: F ratio = 0.111\nF_electric / F_gravity = 2.27e+39",
  "x = 0.200 m, E1 = 8.990e+05 N/C, E2 = 8.990e+05 N/C"
 ]
},
{
 "id": "ea-current-ohm",
 "s": "ea",
 "area": "전기·자기",
 "title": "전류·전압·저항과 옴의 법칙",
 "kw": [
  "electric current",
  "ampere",
  "potential difference",
  "voltage",
  "resistance",
  "resistivity",
  "Ohm's law",
  "conventional current"
 ],
 "cues": [
  [
   "전압(voltage)을 \"에너지\" 관점에서 정의하면? 1 V는 무엇을 뜻하는가?",
   "전압(전위차, potential difference)은 전하 1 C이 두 점 사이를 이동할 때 얻거나 잃는 에너지다. 1 V = 1 J/C. 전지는 전하 1 C마다 정해진 에너지를 주는 \"펌프\"이고, 전압은 한 점의 값이 아니라 두 점 사이의 차이다."
  ],
  [
   "도선의 저항(resistance)을 결정하는 것은 무엇이고, 전압·전류는 왜 저항을 결정하지 않는가?",
   "저항은 R = ρL/A로 물질의 저항률(resistivity) ρ, 길이 L, 단면적 A(그리고 온도)가 결정한다. 옴성(ohmic) 소자에서 V = IR은 R이 일정하다는 관찰이지, V를 올리면 R이 커진다는 뜻이 아니다. 전압을 2배로 하면 전류가 2배가 되고 R은 그대로다."
  ],
  [
   "옴의 법칙 V = IR을 \"법칙\"으로 믿고 써도 되는 조건은? (판단)",
   "I–V 그래프가 원점을 지나는 직선인 옴성(ohmic) 소자, 그리고 온도가 거의 일정할 때만 성립한다. 전구 필라멘트처럼 뜨거워지며 저항이 커지는 소자나 다이오드는 비옴성(non-ohmic)이며, 그때 V/I는 그 순간의 비율일 뿐 상수가 아니다."
  ],
  [
   "전류의 방향(conventional current)과 전자의 실제 이동 방향은 어떻게 다른가?",
   "관례 전류는 양전하가 움직이는 방향, 즉 높은 전위(+)에서 낮은 전위(−)로 정의한다. 금속 도선에서 실제로 움직이는 것은 전자이고 전자는 반대 방향(− 쪽에서 + 쪽으로) 흐른다. 회로 계산에서는 관례 전류로 통일하면 된다."
  ],
  [
   "스위치를 켜면 전구가 즉시 켜지는데, 전자의 표류 속도(drift velocity)는 매우 느리다. 어떻게 설명하는가? (판단)",
   "도선 안에는 처음부터 자유 전자가 가득 차 있고, 스위치를 켜면 전기장이 도선을 따라 거의 빛의 속도에 가깝게 퍼져 모든 전자가 동시에 밀리기 시작한다. 신호(장)의 전파 속도와 개별 전자의 표류 속도를 구분해야 한다. 물이 가득 찬 호스 끝에서 즉시 물이 나오는 것과 비슷하다."
  ],
  [
   "물 흐름 비유(water analogy)에서 전압·전류·저항은 무엇에 대응하며, 이 비유가 깨지는 곳은?",
   "전압은 수압 차(또는 높이 차), 전류는 초당 흐르는 물의 양, 저항은 좁은 관이다. 하지만 전류는 \"소모\"되지 않고 닫힌 회로에서만 흐르며, 도선이 끊어지면 물처럼 새지 않고 그냥 멈춘다. 또 전기 신호의 빠른 전파는 물 입자의 이동 속도와 직접 대응하지 않는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 전류(electric current) I = Δq/Δt. 단위 ampere(A) = C/s. 전하가 한 단면을 초당 얼마나 지나가나.\n- 전압(potential difference, voltage) ΔV = ΔPE/q. 단위 volt(V) = J/C. 전하 1 C당 에너지 차이.\n- 저항(resistance) R = V/I. 단위 ohm(Ω) = V/A. 물질·형태: R = ρL/A.\n- 옴의 법칙(Ohm's law): 옴성 소자에서 V = IR, R이 일정. I–V 그래프가 원점을 지나는 직선.\n- 관례 전류(conventional current)는 + → − 방향. 금속 속 전자는 반대로 움직인다.\n\n## 2. 원리 (모델과 직관)\n### 전지는 전하를 만들지 않는다, 에너지를 준다\n- 전지(battery)는 화학 에너지로 전하 1 C마다 일정한 에너지(예: 9 V 전지면 9 J)를 준다. 전하는 회로를 한 바퀴 돌며 저항에서 그 에너지를 열·빛으로 내놓고 다시 전지로 돌아온다.\n- 그래서 회로의 어느 단면을 보더라도 전류는 같다(직렬일 때). **전류는 소모되지 않는다. 소모(변환)되는 것은 에너지다.**\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 흔한 착각 |\n|---|---|---|\n| 전압 V | 전원(전지·콘센트)의 성질 | 저항이 전압을 만든다 |\n| 저항 R | 물질 ρ, 길이 L, 단면적 A, 온도 | V를 올리면 R도 커진다 |\n| 전류 I | V와 R의 결과 (I = V/R) | 전원이 정해진 전류를 내보낸다 |\n| 소비 전력 P | P = IV (상세는 직렬·병렬 회로와 전력) | 전류가 열로 바뀐다 |\n\n### 저항률과 형태\n- R = ρL/A. 길이가 길면 전자가 더 많은 \"장애물\"을 지나고(비례), 단면적이 넓으면 나란한 통로가 많아진다(반비례).\n- 저항률 예(OpenStax College Physics 2e 표 20.1, 20 °C): 구리(copper) 1.72×10⁻⁸ Ω·m, 알루미늄 2.65×10⁻⁸ Ω·m, 텅스텐 5.6×10⁻⁸ Ω·m, 니크롬 100×10⁻⁸ Ω·m, 유리 10⁹–10¹⁴ Ω·m. 도체와 절연체 사이는 20자릿수 이상 차이.\n- 도체의 저항률은 온도가 오르면 커진다(같은 출처). 전구 필라멘트가 비옴성으로 보이는 이유.\n- 지름(diameter)으로 주어지면 A = π(d/2)². 지름 2배 → 면적 4배 → 저항 1/4. 미국 문제에서는 지름이 mm로 자주 나온다.\n\n### 물 흐름 비유의 쓸모와 한계\n| 전기 | 물 비유 | 비유의 한계 |\n|---|---|---|\n| 전압 V | 수압 차·높이 차 | 전압은 한 점이 아닌 두 점 사이 값 |\n| 전류 I | 초당 흐르는 물의 부피 | 전류는 닫힌 고리에서만 흐름 |\n| 저항 R | 좁고 긴 관 | 끊긴 도선에서 전하가 \"새지\" 않음 |\n| 전지 | 펌프 | 펌프가 물을 만들지 않듯 전지도 전하를 만들지 않음 (이건 맞음) |\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: I, V, R, 전하량 q, 전자 수 n\n② 단위 정리: mA → ×10⁻³, kΩ → ×10³, min → ×60 s, mm 지름 → m 반지름\n③ 식 선택: q = It,  V = IR,  R = ρL/A,  n = q/e\n④ 옴의 법칙 조건 점검: 옴성 소자? 온도 일정?\n⑤ 검산: V = IR에 넣어 다시 맞나, 크기 감각(mA 대 A)\n~~~\n### 영어 문제 문장에서 단서 찾기\n| 영어 표현 | 뜻 | 쓰는 식 |\n|---|---|---|\n| \"How much charge passes a point...\" | 전하량 | q = It |\n| \"the potential difference across the resistor\" | 저항 양단 전압 | V = IR |\n| \"current through the wire\" | 도선을 지나는 전류 | I = V/R |\n| \"a wire of the same material but twice the diameter\" | 같은 ρ, 지름 2배 | R ∝ L/d² |\n| \"the I–V graph is a straight line through the origin\" | 옴성 | 기울기 = 1/R |\n| \"the slope of the V vs. I graph\" | V–I 축이면 기울기 = R | 축 방향 확인 |\n- 그래프 축 방향 함정: I(세로)–V(가로) 그래프의 기울기는 1/R, V(세로)–I(가로) 그래프의 기울기는 R. 실험 보고서에서 축 이름을 먼저 읽는다.\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nrho_cu = 1.72e-8           # Ω·m, OpenStax 2e Table 20.1\ndef wire_R(L_m, d_mm, rho=rho_cu):\n    A_m2 = math.pi * (d_mm * 1e-3 / 2)**2\n    return rho * L_m / A_m2\n\nR0 = wire_R(10, 1.0)\nprint(f'10 m copper, d = 1.0 mm: R = {R0:.3f} ohm')\nfor label, R in (('L x2', wire_R(20, 1.0)), ('d x2', wire_R(10, 2.0))):\n    print(f'{label}: R ratio = {R / R0:.3f}')\nassert math.isclose(wire_R(20, 1.0) / R0, 2)\nassert math.isclose(wire_R(10, 2.0) / R0, 0.25)\n~~~\n\n~~~python\n# 가상의 I-V 측정 데이터 → 기울기로 R 구하기 (실험 보고 연습)\nimport statistics\nV = [1.0, 2.0, 3.0, 4.0]                   # volts\nI_mA = [10.1, 19.8, 30.2, 40.0]            # milliamps\nfit = statistics.linear_regression(V, [i / 1000 for i in I_mA])\nR = 1 / fit.slope\nprint(f'slope = {fit.slope:.5f} A/V, R = {R:.1f} ohm, intercept = {fit.intercept*1000:.2f} mA')\nassert 95 < R < 105 and abs(fit.intercept) < 1e-3   # 원점 통과 → 옴성\n~~~\n\n## 5. 흔한 오개념과 함정\n- \"전구에서 전류가 소모되어 돌아오는 전류는 줄어든다\" → 전류는 보존(전하 보존). 줄어드는 것은 전하 1 C당 에너지, 즉 전위.\n- \"전압이 회로를 흐른다\" → 흐르는 것은 전하(전류). 전압은 두 점 사이 \"차이\"이고 전압계는 두 점에 **병렬**로 댄다. 전류계는 **직렬**.\n- \"V = IR이니 R은 V에 비례\" → 식의 대수적 형태와 인과를 혼동. 옴성 소자의 R은 물질·형태가 정한다.\n- \"전자는 빛의 속도로 달린다\" → 장의 전파가 빠르고 전자 표류는 느리다.\n- 지름과 반지름 혼동, mm² → m² 변환(×10⁻⁶) 누락이 가장 흔한 계산 실수.\n- \"높은 전압 = 반드시 위험\" → 위험을 직접 결정하는 것은 몸을 지나는 전류와 경로·시간이다. 다만 같은 몸 저항이면 전압이 높을수록 전류가 크다. 상세는 \"교류와 전기 안전\".\n\n## 6. 초음파로 가는 다리\n- 인체 조직·체액은 이온이 있어 전기가 통한다. 같은 사람도 마른 피부와 젖은 피부의 저항이 크게 다르다(OpenStax 2e 20.6의 예: 마른 피부 약 200 kΩ, 흠뻑 젖은 경우 10.0 kΩ). V = IR로 같은 전압에서 전류가 20배 차이. 젤·액체가 있는 검사 환경에서 전기 안전 감각이 중요한 이유.\n- 변환자 케이블·커넥터의 손상은 저항·절연 상태를 바꿔 신호 잡음이나 안전 문제를 만들 수 있다(점검 절차는 장비 매뉴얼·기관 지침 확인).\n\n> 메타인지 포인트: \"V = IR을 안다\"가 아니라 \"무엇이 원인이고 무엇이 결과인가(전원 → V, 물질·형태 → R, 그 결과 → I)\"를 말할 수 있는지 점검하라. 그래프 문제에서 직선이 원점을 지나지 않거나 휘면 옴성이 아니라는 판단까지 해야 한다.",
 "sum": "전류는 초당 흐르는 전하(I = q/t), 전압은 전하 1 C당 에너지 차이(1 V = 1 J/C), 저항은 물질과 형태가 결정한다(R = ρL/A). 옴의 법칙(Ohm's law) V = IR은 R이 일정한 옴성 소자에서만 성립하며, 회로에서 전류는 소모되지 않고 에너지만 변환된다.",
 "terms": [
  {
   "en": "electric current",
   "ko": "전류",
   "d": "I = Δq/Δt, 단위 ampere(A) = C/s"
  },
  {
   "en": "conventional current",
   "ko": "관례 전류",
   "d": "+에서 −로 흐른다고 정한 방향. 금속 속 전자 흐름(electron flow)과 반대"
  },
  {
   "en": "potential difference (voltage)",
   "ko": "전위차(전압)",
   "d": "1 V = 1 J/C. \"voltage across a resistor\"처럼 across를 씀"
  },
  {
   "en": "resistance",
   "ko": "저항",
   "d": "R = V/I, 단위 ohm(Ω). \"current through, voltage across\""
  },
  {
   "en": "resistivity",
   "ko": "저항률",
   "d": "ρ, 단위 Ω·m. 물질 고유. R = ρL/A"
  },
  {
   "en": "Ohm's law",
   "ko": "옴의 법칙",
   "d": "V = IR, R이 일정한 옴성(ohmic) 소자에서 성립"
  },
  {
   "en": "ohmic / non-ohmic",
   "ko": "옴성 / 비옴성",
   "d": "I–V 그래프가 원점 직선인지 여부. 전구 필라멘트·다이오드는 비옴성"
  },
  {
   "en": "drift velocity",
   "ko": "표류 속도",
   "d": "전자들의 평균 이동 속도. 매우 느림. 신호 전파 속도와 구분"
  },
  {
   "en": "ammeter / voltmeter",
   "ko": "전류계 / 전압계",
   "d": "전류계는 직렬(in series), 전압계는 병렬(in parallel)로 연결"
  },
  {
   "en": "cross-sectional area",
   "ko": "단면적",
   "d": "A = πr² = π(d/2)². 지름(diameter)과 반지름(radius) 구분"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A steady current of 2.5 A flows through a wire for 4.0 min. How much charge passes a point in the wire, and how many electrons is that? Express the charge with two significant figures.",
   "steps": [
    "① 단위: 4.0 min = 240 s",
    "② q = It = 2.5 A × 240 s = 600 C = 6.0×10² C",
    "③ n = q/e = 600 / 1.602×10⁻¹⁹ = 3.7×10²¹ 개",
    "④ 검산: C = A·s ✓"
   ],
   "ans": "6.0×10² C, 약 3.7×10²¹ 개의 전자",
   "py": "e = 1.602e-19\nq = 2.5 * 4.0 * 60\nn = q / e\nassert q == 600\nassert abs(n - 3.7e21) < 0.05e21\nprint(f'q = {q:.0f} C, n = {n:.2e}')"
  },
  {
   "lvl": 1,
   "q": "A 9.0 V battery is connected across a 450 Ω resistor. What is the current? Express your answer in milliamperes.",
   "steps": [
    "① I = V/R",
    "② = 9.0 / 450 = 0.020 A",
    "③ = 20 mA"
   ],
   "ans": "20 mA (0.020 A)",
   "py": "I = 9.0 / 450\nassert abs(I * 1000 - 20) < 1e-9\nprint(f'I = {I*1000:.0f} mA')"
  },
  {
   "lvl": 2,
   "q": "A copper wire is stretched uniformly so that its length doubles while its volume stays the same. By what factor does its resistance change? Explain using R = ρL/A.",
   "steps": [
    "① 부피 일정: V = LA → L이 2배면 A는 1/2",
    "② R = ρL/A ∝ L/A",
    "③ (2)/(1/2) = 4",
    "④ ρ는 물질 성질이라 변하지 않는다"
   ],
   "ans": "4배",
   "py": "L, A = 1.0, 1.0\nR1 = L / A\nL2 = 2 * L\nA2 = (L * A) / L2   # volume conserved\nR2 = L2 / A2\nassert R2 / R1 == 4\nprint('R ratio =', R2 / R1)"
  },
  {
   "lvl": 2,
   "q": "A 25 m copper extension-cord conductor has a diameter of 2.0 mm. Using ρ = 1.72×10⁻⁸ Ω·m (OpenStax Table 20.1), find its resistance and the voltage drop along it when it carries 15 A. Round to three and two significant figures, respectively.",
   "steps": [
    "① A = π(1.0×10⁻³ m)² = 3.14×10⁻⁶ m²",
    "② R = ρL/A = 1.72×10⁻⁸ × 25 / 3.14×10⁻⁶ = 0.137 Ω",
    "③ ΔV = IR = 15 × 0.137 = 2.05 V → 2.1 V",
    "④ 검산: 구리선 수십 m는 1 Ω보다 훨씬 작다 ✓"
   ],
   "ans": "R ≈ 0.137 Ω, 전압 강하 ≈ 2.1 V",
   "py": "import math\nrho = 1.72e-8\nA = math.pi * (1.0e-3)**2\nR = rho * 25 / A\ndV = 15 * R\nassert round(R, 3) == 0.137\nassert round(dV, 1) == 2.1\nprint(f'R = {R:.3f} ohm, dV = {dV:.2f} V')"
  },
  {
   "lvl": 3,
   "q": "실험(가상 데이터)에서 한 소자에 1.0, 2.0, 3.0, 4.0 V를 걸었더니 전류가 10.1, 19.8, 30.2, 40.0 mA였다. ① 최소제곱 직선의 기울기로 저항을 구하고 ② 이 소자가 옴성인지 판단하라. ③ 같은 측정을 전구로 했더니 V/I가 전압이 오를수록 커졌다면 무엇을 뜻하는가?",
   "steps": [
    "① I–V 직선 기울기 = 1/R",
    "② 기울기 ≈ 0.01001 A/V → R ≈ 99.9 Ω ≈ 1.00×10² Ω",
    "③ 절편 ≈ 0, 점들이 직선 위 → 옴성",
    "④ 전구: 필라멘트 온도가 올라 저항률 증가 → 비옴성"
   ],
   "ans": "R ≈ 1.00×10² Ω, 옴성. 전구는 온도 상승으로 R이 커지는 비옴성",
   "py": "import statistics\nV = [1.0, 2.0, 3.0, 4.0]\nI = [x / 1000 for x in (10.1, 19.8, 30.2, 40.0)]\nfit = statistics.linear_regression(V, I)\nR = 1 / fit.slope\nassert abs(R - 100) < 1\nassert abs(fit.intercept) < 1e-3\nprint(f'R = {R:.1f} ohm')"
  }
 ],
 "traps": [
  {
   "wrong": "전구 앞쪽 도선에는 0.5 A가 흐르고, 전구가 전류를 일부 써 버려서 뒤쪽 도선에는 0.3 A가 흐른다.",
   "why": "전하는 보존되므로 직렬 경로의 모든 단면에서 전류가 같다. 전구에서 바뀌는 것은 전하 1 C당 에너지(전위)다.",
   "fix": "앞뒤 모두 0.5 A. 전구 양단에서 전위가 떨어지고(전압 강하), 그 에너지가 빛·열로 바뀐다."
  },
  {
   "wrong": "저항에 걸리는 전압을 6 V에서 12 V로 올렸으니 저항도 2배가 된다(R = V/I).",
   "why": "옴성 저항에서 R은 물질·형태가 결정하는 상수다. 전압이 2배면 전류가 2배가 되어 비율은 그대로다.",
   "fix": "R은 그대로, I가 2배.",
   "py": "R = 300.0\nfor V in (6.0, 12.0):\n    I = V / R\n    print(V, 'V ->', I * 1000, 'mA, V/I =', V / I)\n    assert abs(V / I - R) < 1e-9"
  },
  {
   "wrong": "도선 지름을 2배로 하면 단면적이 2배라 저항은 1/2이 된다.",
   "why": "단면적은 지름의 제곱에 비례한다(A = π(d/2)²). 지름 2배면 면적은 4배.",
   "fix": "저항은 1/4배."
  },
  {
   "wrong": "스위치를 켜면 전자가 전지에서 출발해 빛의 속도로 전구까지 달려가므로 즉시 켜진다.",
   "why": "도선에는 이미 자유 전자가 가득 있다. 빠르게 퍼지는 것은 전기장(신호)이고, 개별 전자의 표류 속도는 매우 느리다.",
   "fix": "전기장이 거의 순간적으로 퍼져 모든 전자가 동시에 움직이기 시작하므로 즉시 켜진다."
  }
 ],
 "essay": {
  "q": "전류·전압·저항의 정의를 에너지와 전하 관점에서 설명하고, 옴의 법칙이 성립하는 조건과 한계를 논하라. 물 흐름 비유가 유용한 점과 오개념을 낳는 점을 함께 서술하라.",
  "intro": "전기 회로는 전하가 닫힌 경로를 돌며 전원에서 받은 에너지를 부하에서 내놓는 계로, 전류·전압·저항은 각각 흐름의 양, 단위 전하당 에너지 차이, 흐름을 방해하는 정도를 나타낸다.",
  "body": [
   "전류 I = Δq/Δt는 단면을 지나는 전하의 비율이며 전하 보존 때문에 직렬 경로 어디서나 같다. 전압은 1 C당 에너지 차이(1 V = 1 J/C)로 두 점 사이에서 정의된다.",
   "저항은 R = ρL/A로 물질의 저항률, 길이, 단면적, 온도가 결정한다. 옴성 소자에서는 R이 일정해 V = IR이 직선 I–V 관계로 나타나며, 전구 필라멘트처럼 온도가 변하는 소자는 비옴성이다.",
   "인과 관계는 전원이 전압을, 물질과 형태가 저항을 정하고, 그 결과로 전류가 정해지는 구조다. V = IR의 대수적 변형을 인과로 오해하면 \"전압을 올리면 저항이 커진다\" 같은 오류가 생긴다.",
   "물 흐름 비유는 전압을 수압 차, 전류를 유량, 저항을 좁은 관으로 보아 직관을 주지만, 전류가 소모된다거나 끊긴 도선에서 전하가 샌다는 오개념을 낳을 수 있고, 신호 전파 속도와 표류 속도의 차이도 설명하지 못한다."
  ],
  "concl": "따라서 옴의 법칙은 조건이 붙은 경험 법칙으로 이해하고, 비유는 직관용으로만 쓰되 전하 보존과 에너지 관점으로 검증해야 한다.",
  "kw": [
   "current",
   "voltage",
   "J/C",
   "resistance",
   "resistivity",
   "ohmic",
   "전하 보존",
   "water analogy"
  ]
 },
 "rel": [
  "ea-charge-field",
  "ea-circuits-power",
  "ea-ac-electrical-safety"
 ],
 "runs": [
  "10 m copper, d = 1.0 mm: R = 0.219 ohm\nL x2: R ratio = 2.000\nd x2: R ratio = 0.250",
  "slope = 0.01001 A/V, R = 99.9 ohm, intercept = 0.00 mA"
 ]
},
{
 "id": "ea-circuits-power",
 "s": "ea",
 "area": "전기·자기",
 "title": "직렬·병렬 회로와 전력",
 "kw": [
  "series circuit",
  "parallel circuit",
  "equivalent resistance",
  "voltage divider",
  "electric power",
  "kilowatt-hour",
  "circuit breaker",
  "Kirchhoff's rules"
 ],
 "cues": [
  [
   "직렬(series)과 병렬(parallel)에서 각각 \"모든 소자에 같은 것\"은 무엇이고, 그 이유는?",
   "직렬에서는 전류가 같다. 갈림길이 없어 전하가 한 경로만 지나기 때문이다(전하 보존). 병렬에서는 전압이 같다. 모든 가지의 양 끝이 같은 두 점(같은 전위)에 연결되어 있기 때문이다."
  ],
  [
   "병렬로 저항을 하나 더 연결하면 총저항과 전원에서 나오는 전류는 어떻게 되는가? 왜?",
   "총저항은 줄고 전원 전류는 늘어난다. 전하가 지나갈 통로가 하나 더 생긴 것과 같아서다(1/R_eq = Σ1/R). 병렬 등가저항은 항상 가장 작은 가지 저항보다 작다."
  ],
  [
   "전력 공식 P = IV, P = I²R, P = V²/R 중 어느 것을 먼저 고르는가? (판단)",
   "모두 같은 식이지만 \"고정된 양\"을 포함하는 형태를 고른다. 직렬처럼 전류가 같으면 P = I²R로 비교(R 큰 쪽이 전력 큼), 병렬·가정용 콘센트처럼 전압이 같으면 P = V²/R로 비교(R 작은 쪽이 전력 큼). 둘 다 알면 P = IV."
  ],
  [
   "가정 배선(household wiring)이 직렬이 아니라 병렬인 이유는? (판단)",
   "병렬이면 각 기기가 같은 전압(미국 120 V rms, OpenStax 2e 20.5)을 받고, 한 기기를 끄거나 고장 나도 다른 기기는 계속 동작한다. 대신 기기를 켤수록 총전류가 커지므로 차단기(circuit breaker)가 과전류를 끊어 배선 과열을 막는다."
  ],
  [
   "kW와 kWh는 무엇이 다르며, 전기 요금은 어느 것으로 매기는가?",
   "kW는 전력(일률, 초당 에너지)이고 kWh는 에너지(전력 × 시간)다. 1 kWh = 1000 W × 3600 s = 3.6×10⁶ J. 요금은 사용한 에너지 kWh에 단가를 곱해 매긴다."
  ],
  [
   "키르히호프 법칙(Kirchhoff's rules)은 어떤 보존 법칙을 회로에 쓴 것인가?",
   "접합점 법칙(junction rule: 들어오는 전류 합 = 나가는 전류 합)은 전하 보존, 고리 법칙(loop rule: 닫힌 고리를 한 바퀴 돌 때 전위 변화의 합 = 0)은 에너지 보존을 회로에 적용한 것이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 직렬(series): 한 경로. 전류 같음, 전압은 나뉨, R_eq = R₁ + R₂ + ⋯\n- 병렬(parallel): 여러 가지. 전압 같음, 전류는 나뉨, 1/R_eq = 1/R₁ + 1/R₂ + ⋯\n- 전력(electric power) P = IV = I²R = V²/R. 단위 watt(W) = J/s.\n- 에너지 E = Pt. 요금 단위 kWh = 3.6×10⁶ J.\n- 키르히호프(Kirchhoff): 접합점 법칙 = 전하 보존, 고리 법칙 = 에너지 보존.\n\n## 2. 원리 (모델과 직관)\n### 직렬과 병렬 비교\n| 항목 | 직렬 (series) | 병렬 (parallel) |\n|---|---|---|\n| 같은 양 | 전류 I | 전압 V |\n| 나뉘는 양 | 전압: V = V₁ + V₂ | 전류: I = I₁ + I₂ |\n| 등가저항 | 합: 가장 큰 R보다 큼 | 역수의 합: 가장 작은 R보다 작음 |\n| 소자 하나 끊기면 | 전체가 멈춤 | 나머지는 계속 동작 |\n| 전력이 큰 소자 | R이 큰 소자 (P = I²R) | R이 작은 소자 (P = V²/R) |\n| 대표 예 | 전압 분배기, 퓨즈·스위치 | 가정 배선, 멀티탭 |\n\n### 전압 분배와 전류 분배\n- 직렬 전압 분배(voltage divider): V₂ = V × R₂/(R₁ + R₂). 저항이 큰 쪽이 전압을 더 많이 가져간다.\n- 병렬 전류 분배: 저항이 작은 가지로 전류가 더 많이 간다. 두 가지면 I₁ = I × R₂/(R₁ + R₂).\n- **부하 효과(loading)**: 분배기 출력에 다른 소자를 병렬로 붙이면 아래쪽 등가저항이 줄어 출력 전압이 떨어진다. 측정 장비(전압계)가 큰 내부 저항을 갖는 이유도 같다.\n\n### 전력: 에너지가 어디로 가나\n- 전원이 내는 전력 = 모든 저항이 소비하는 전력의 합(에너지 보존). 아래 파이썬으로 확인.\n- 저항에서 전기 에너지는 열로 바뀐다(Joule heating). 히터·토스터는 이를 이용하고, 배선에서는 이것이 과열·화재 위험(OpenStax 2e 20.6의 thermal hazard)이 된다.\n- 미국 가정: 120 V rms, 60 Hz 교류(OpenStax 2e 20.5). 콘센트의 기기들은 병렬. 교류의 rms 의미는 \"교류와 전기 안전\" 주제.\n\n### 무엇이 무엇을 결정하나\n- 전원 전압과 회로 구조(직렬·병렬)와 각 R → 각 소자의 I와 V → 각 소자의 P.\n- 전구 밝기는 그 전구가 소비하는 **전력**이 결정한다(전류만도, 전압만도 아님).\n\n## 3. 문제 푸는 절차\n~~~text\n① 회로도 다시 그리기: 같은 두 점에 연결된 것끼리 = 병렬\n② 안쪽부터 묶기: 병렬 묶음 → 등가저항 → 직렬과 합치기\n③ 전체: I_total = V / R_eq\n④ 되풀기(풀어 헤치기): 직렬 부분은 같은 I로 V = IR, 병렬 부분은 같은 V로 I = V/R\n⑤ 전력: 같은 것이 무엇인지 보고 P 공식 선택\n⑥ 검산: 전압 합 = 전원 전압(고리), 전류 합(접합점), 전력 합 = 전원 전력\n~~~\n### 복합 회로 한 번 풀어 보기 (가상의 값)\n~~~text\n회로: 24 V 전원 — R₁ = 4.0 Ω (직렬) — [R₂ = 6.0 Ω ∥ R₃ = 12 Ω]\n① 병렬 묶음: R₂₃ = (6.0 × 12)/(6.0 + 12) = 4.0 Ω\n② 전체: R_eq = 4.0 + 4.0 = 8.0 Ω → I = 24/8.0 = 3.0 A\n③ 직렬 부분: V₁ = 3.0 × 4.0 = 12 V,  병렬 부분: V₂₃ = 3.0 × 4.0 = 12 V\n④ 가지 전류: I₂ = 12/6.0 = 2.0 A,  I₃ = 12/12 = 1.0 A  (합 3.0 A ✓)\n⑤ 전력: P₁ = 36 W, P₂ = 24 W, P₃ = 12 W → 합 72 W = 24 V × 3.0 A ✓\n~~~\n- 판단 포인트: 병렬 가지 하나(R₃)를 빼면 R_eq가 커져(4.0 + 6.0 = 10 Ω) 전체 전류가 2.4 A로 줄고, R₁의 전압이 9.6 V로 줄어 R₂의 전압은 오히려 14.4 V로 **커진다**. \"가지를 빼면 나머지 가지는 영향 없음\"은 전원에 직접 병렬일 때만 맞다.\n~~~python\ndef solve(V, R1, branches):\n    Rp = 1 / sum(1 / r for r in branches)\n    I = V / (R1 + Rp)\n    return I, I * R1, I * Rp          # 전체 전류, V1, 병렬부 전압\nI, V1, Vp = solve(24, 4.0, [6.0, 12.0])\nprint(f'with R3: I = {I:.1f} A, V1 = {V1:.1f} V, V_R2 = {Vp:.1f} V')\nI2, V1b, Vpb = solve(24, 4.0, [6.0])\nprint(f'R3 removed: I = {I2:.1f} A, V1 = {V1b:.1f} V, V_R2 = {Vpb:.1f} V')\nassert abs(I - 3.0) < 1e-9 and abs(Vp - 12) < 1e-9\nassert abs(I2 - 2.4) < 1e-9 and abs(Vpb - 14.4) < 1e-9\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nfrom fractions import Fraction as F\ndef series(*rs):   return sum(rs)\ndef parallel(*rs): return 1 / sum(1 / r for r in rs)\n\nV = F(12)\nR = [F(10), F(20), F(30)]\n# 직렬\nIs = V / series(*R)\nPs = [Is**2 * r for r in R]\nprint('series: I =', float(Is), 'A, P each =', [float(p) for p in Ps], 'W')\nassert sum(Ps) == V * Is                       # 에너지 보존\n# 병렬\nRp = parallel(*R)\nPp = [V**2 / r for r in R]\nprint('parallel: R_eq =', round(float(Rp), 3), 'ohm, I =', float(V / Rp), 'A')\nassert sum(Pp) == V * (V / Rp)\nassert Rp < min(R) and series(*R) > max(R)\n~~~\n\n~~~python\n# 가상의 사용 예: 1500 W 히터를 하루 3.0 h, 30일 (단가 0.12 USD/kWh는 예시)\nP_W, h_per_day, days, price = 1500, 3.0, 30, 0.12\nE_kWh = P_W / 1000 * h_per_day * days\nE_J = E_kWh * 3.6e6\nprint(f'E = {E_kWh:.0f} kWh = {E_J:.2e} J, cost = {E_kWh*price:.2f} USD')\nI_A = P_W / 120\nprint(f'current at 120 V: {I_A:.1f} A')\nassert E_kWh == 135 and abs(I_A - 12.5) < 1e-9\n~~~\n\n## 5. 흔한 오개념과 함정\n- \"직렬 회로에서 첫 전구가 전류를 써서 뒤 전구가 어둡다\" → 직렬 전류는 같다. 밝기 차이는 R 차이 때문.\n- \"저항을 병렬로 추가하면 총저항이 커진다\" → 통로가 늘어 작아진다.\n- \"R이 클수록 언제나 전력이 크다\" → 전류가 같을 때(직렬)만. 전압이 같으면(병렬·콘센트) R이 작은 쪽이 전력이 크다. 1500 W 히터의 저항(약 9.6 Ω)이 60 W 전구의 저항(240 Ω)보다 훨씬 작다.\n- 1/R_eq을 구한 뒤 역수를 취하지 않는 실수: 10 Ω과 10 Ω 병렬을 0.2 Ω이라고 답함(정답 5 Ω).\n- kW(전력)와 kWh(에너지)를 혼동. \"Express your answer in kWh\"는 시간까지 곱하라는 뜻.\n- 같은 전구 두 개: 직렬이면 각각 전압 절반 → 전력 1/4씩, 병렬이면 각각 원래 전력. 총전력은 병렬이 직렬의 4배.\n\n## 6. 초음파로 가는 다리\n- 초음파 장비도 병렬로 콘센트 전원을 받는다. 같은 회로에 전력이 큰 기기를 함께 꽂으면 총전류가 커져 차단기가 끊길 수 있다. 전원·멀티탭 사용 규칙은 기관 지침을 따른다.\n- 전압 분배·부하 효과 감각은 신호 경로(변환자 → 케이블 → 수신 회로)에서 신호가 어디서 얼마나 줄어드는지 생각하는 틀이 된다. 상세는 \"신호·증폭·이득(dB)과 동적 범위\".\n\n> 메타인지 포인트: 회로 문제를 보면 \"여기서 같은 것은 I인가 V인가?\"를 먼저 말할 수 있는지 점검하라. 이 한 문장이 등가저항, 분배, 전력 공식 선택을 모두 결정한다. 끝나면 전압·전류·전력 합으로 반드시 되검산한다.",
 "sum": "직렬에서는 전류가, 병렬에서는 전압이 모든 소자에 같고, 등가저항(equivalent resistance)은 직렬이면 합, 병렬이면 역수의 합으로 구한다. 전력(electric power) P = IV = I²R = V²/R은 고정된 양에 맞춰 형태를 고르며, 요금은 에너지 kWh로 매긴다. 키르히호프 법칙은 전하·에너지 보존을 회로에 적용한 것이다.",
 "terms": [
  {
   "en": "series circuit",
   "ko": "직렬 회로",
   "d": "한 경로. same current through each resistor"
  },
  {
   "en": "parallel circuit",
   "ko": "병렬 회로",
   "d": "여러 가지. same voltage across each branch"
  },
  {
   "en": "equivalent resistance",
   "ko": "등가저항",
   "d": "R_eq. 여러 저항을 하나로 바꾼 값"
  },
  {
   "en": "voltage divider",
   "ko": "전압 분배기",
   "d": "V_out = V × R₂/(R₁ + R₂). 부하를 달면 출력 전압 감소(loading)"
  },
  {
   "en": "electric power",
   "ko": "전력",
   "d": "P = IV, 단위 watt(W). \"power dissipated by the resistor\""
  },
  {
   "en": "kilowatt-hour (kWh)",
   "ko": "킬로와트시",
   "d": "에너지 단위. 1 kWh = 3.6×10⁶ J. 전기 요금 단위"
  },
  {
   "en": "Kirchhoff's junction rule",
   "ko": "키르히호프 접합점 법칙",
   "d": "들어온 전류 = 나간 전류 (전하 보존)"
  },
  {
   "en": "Kirchhoff's loop rule",
   "ko": "키르히호프 고리 법칙",
   "d": "닫힌 고리의 전위 변화 합 = 0 (에너지 보존)"
  },
  {
   "en": "circuit breaker / fuse",
   "ko": "차단기 / 퓨즈",
   "d": "과전류 시 회로를 끊어 배선 과열 방지. breaker trips = 차단기가 내려감"
  },
  {
   "en": "short circuit",
   "ko": "단락(쇼트)",
   "d": "저항이 거의 0인 경로가 생겨 전류가 매우 커지는 상태"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Resistors of 10 Ω, 20 Ω, and 30 Ω are connected in series to a 12 V battery. Find the current in the circuit and the voltage across the 20 Ω resistor.",
   "steps": [
    "① R_eq = 10 + 20 + 30 = 60 Ω",
    "② I = V/R_eq = 12/60 = 0.20 A",
    "③ V₂₀ = IR = 0.20 × 20 = 4.0 V",
    "④ 검산: 2.0 + 4.0 + 6.0 = 12 V ✓ (고리 법칙)"
   ],
   "ans": "I = 0.20 A, V₂₀ = 4.0 V",
   "py": "R = [10, 20, 30]\nI = 12 / sum(R)\nV = [I * r for r in R]\nassert abs(I - 0.20) < 1e-12 and abs(V[1] - 4.0) < 1e-12\nassert abs(sum(V) - 12) < 1e-12\nprint(f'I = {I:.2f} A, V20 = {V[1]:.1f} V')"
  },
  {
   "lvl": 2,
   "q": "The same three resistors (10 Ω, 20 Ω, 30 Ω) are now connected in parallel to the 12 V battery. Find the equivalent resistance and the total current. Round R_eq to three significant figures.",
   "steps": [
    "① 1/R_eq = 1/10 + 1/20 + 1/30 = 0.1833 Ω⁻¹",
    "② R_eq = 5.45 Ω (10 Ω보다 작다 ✓)",
    "③ 가지 전류: 1.2 A, 0.60 A, 0.40 A",
    "④ I_total = 12/5.45 = 2.2 A = 가지 합 ✓"
   ],
   "ans": "R_eq ≈ 5.45 Ω, I_total = 2.2 A",
   "py": "R = [10, 20, 30]\nReq = 1 / sum(1 / r for r in R)\nI_branch = [12 / r for r in R]\nassert round(Req, 2) == 5.45\nassert abs(12 / Req - sum(I_branch)) < 1e-12 and abs(sum(I_branch) - 2.2) < 1e-12\nprint(f'Req = {Req:.3f} ohm, I = {12/Req:.2f} A')"
  },
  {
   "lvl": 2,
   "q": "Two identical light bulbs are connected to the same ideal battery, first in series and then in parallel. Treating each bulb as a constant resistance, what is the ratio of the total power delivered in the parallel arrangement to that in the series arrangement? Which arrangement makes each bulb brighter?",
   "steps": [
    "① 직렬: R_eq = 2R → P_s = V²/(2R)",
    "② 병렬: R_eq = R/2 → P_p = V²/(R/2) = 2V²/R",
    "③ P_p/P_s = (2V²/R)/(V²/2R) = 4",
    "④ 전구 하나당: 직렬 V²/(4R), 병렬 V²/R → 병렬이 4배 밝다"
   ],
   "ans": "4배, 병렬이 더 밝다",
   "py": "V, R = 1.0, 1.0\nPs = V**2 / (2 * R)\nPp = V**2 / (R / 2)\nassert Pp / Ps == 4\neach_s, each_p = (V / 2)**2 / R, V**2 / R\nassert each_p / each_s == 4\nprint('ratio =', Pp / Ps)"
  },
  {
   "lvl": 2,
   "q": "A 1500 W space heater operates on a 120 V household outlet. Find (a) the current it draws, (b) its resistance, and (c) the energy it uses in 3.0 h, in kWh.",
   "steps": [
    "① I = P/V = 1500/120 = 12.5 A",
    "② R = V/I = 120/12.5 = 9.6 Ω (또는 V²/P)",
    "③ E = Pt = 1.5 kW × 3.0 h = 4.5 kWh",
    "④ 검산: P = I²R = 12.5² × 9.6 = 1500 W ✓"
   ],
   "ans": "(a) 12.5 A (b) 9.6 Ω (c) 4.5 kWh",
   "py": "P, V = 1500, 120\nI = P / V\nR = V / I\nE = P / 1000 * 3.0\nassert abs(I - 12.5) < 1e-12 and abs(R - 9.6) < 1e-12 and abs(E - 4.5) < 1e-12\nassert abs(I**2 * R - P) < 1e-9\nprint(I, 'A', R, 'ohm', E, 'kWh')"
  },
  {
   "lvl": 3,
   "q": "검사실(가상 상황)의 한 회로가 120 V, 15 A 차단기로 보호된다. 이 회로에 600 W 장비, 400 W 프린터, 1200 W 소형 히터(모두 예시 값)를 함께 켜면 차단기는 어떻게 되는가? 히터를 빼면?",
   "steps": [
    "① 병렬 → 각 기기 전류 I = P/V",
    "② 600/120 = 5.0 A, 400/120 = 3.3 A, 1200/120 = 10.0 A",
    "③ 합 = 2200/120 = 18.3 A > 15 A → 차단기가 내려감(trips)",
    "④ 히터 제외: 1000/120 = 8.3 A < 15 A → 정상",
    "⑤ 실제 전원 연결 규칙은 기관 지침을 따름"
   ],
   "ans": "합 18.3 A로 15 A 초과 → 차단. 히터 제외 시 8.3 A로 정상",
   "py": "V = 120\nloads = [600, 400, 1200]\nI_all = sum(loads) / V\nI_no_heater = sum(loads[:2]) / V\nassert round(I_all, 1) == 18.3 and I_all > 15\nassert round(I_no_heater, 1) == 8.3 and I_no_heater < 15\nprint(f'{I_all:.1f} A, {I_no_heater:.1f} A')"
  },
  {
   "lvl": 3,
   "q": "A voltage divider uses R₁ = 3.0 kΩ (top) and R₂ = 2.0 kΩ (bottom) across 5.0 V. (a) What is the unloaded output voltage across R₂? (b) A 2.0 kΩ load is then connected across R₂. What is the new output voltage? Round to two significant figures.",
   "steps": [
    "① 무부하: V_out = 5.0 × 2.0/(3.0 + 2.0) = 2.0 V",
    "② 부하 병렬: R₂ ∥ R_L = (2.0 × 2.0)/(2.0 + 2.0) = 1.0 kΩ",
    "③ V_out = 5.0 × 1.0/(3.0 + 1.0) = 1.25 V → 1.3 V",
    "④ 해석: 부하가 아래쪽 저항을 줄여 출력이 떨어짐(loading)"
   ],
   "ans": "(a) 2.0 V (b) 약 1.3 V (1.25 V)",
   "py": "V, R1, R2, RL = 5.0, 3.0, 2.0, 2.0\nv0 = V * R2 / (R1 + R2)\nR2L = R2 * RL / (R2 + RL)\nv1 = V * R2L / (R1 + R2L)\nassert abs(v0 - 2.0) < 1e-12 and abs(v1 - 1.25) < 1e-12\nprint(f'unloaded {v0:.2f} V, loaded {v1:.2f} V')"
  }
 ],
 "traps": [
  {
   "wrong": "세 전구가 직렬일 때 전원에 가장 가까운 전구가 전류를 먼저 받아 가장 밝다.",
   "why": "직렬에서는 모든 소자의 전류가 같다. 전하가 \"먼저\" 소모되는 것이 아니다.",
   "fix": "같은 전구라면 셋 다 같은 밝기. 밝기 차이가 있다면 저항 차이 때문(P = I²R)."
  },
  {
   "wrong": "10 Ω과 10 Ω을 병렬로 연결: 1/10 + 1/10 = 0.2, 따라서 R_eq = 0.2 Ω.",
   "why": "0.2는 1/R_eq(단위 Ω⁻¹)이다. 역수를 취하지 않았다.",
   "fix": "R_eq = 1/0.2 = 5 Ω. 같은 저항 n개 병렬은 R/n.",
   "py": "Req = 1 / (1 / 10 + 1 / 10)\nprint(Req)\nassert abs(Req - 5) < 1e-12"
  },
  {
   "wrong": "P = I²R이므로 저항이 큰 기기일수록 콘센트에서 더 많은 전력을 쓴다. 그래서 히터는 저항이 클 것이다.",
   "why": "콘센트 기기들은 병렬이라 전압이 고정된다. 전압이 같으면 P = V²/R로 저항이 작을수록 전력이 크다.",
   "fix": "1500 W 히터는 120 V에서 R = 9.6 Ω, 60 W 전구는 240 Ω. 전력이 큰 기기가 저항이 작다.",
   "py": "V = 120\nfor P in (60, 1500):\n    print(P, 'W ->', V**2 / P, 'ohm')\nassert V**2 / 1500 < V**2 / 60"
  },
  {
   "wrong": "전기 요금 고지서에 900 kWh라고 나왔으니 이번 달 평균 전력은 900 kW였다.",
   "why": "kWh는 에너지(전력 × 시간), kW는 전력이다. 단위를 혼동했다.",
   "fix": "30일 = 720 h이면 평균 전력 = 900 kWh / 720 h = 1.25 kW."
  }
 ],
 "essay": {
  "q": "직렬과 병렬 회로의 차이를 전하 보존과 에너지 보존(키르히호프 법칙)으로 설명하고, 전력 공식 선택과 가정 배선이 병렬인 이유, 차단기의 역할을 논하라.",
  "intro": "회로 해석의 핵심은 어느 양이 공통이고 어느 양이 나뉘는지를 파악하는 것이며, 이는 전하 보존과 에너지 보존에서 나온다.",
  "body": [
   "직렬에서는 갈림길이 없어 전하 보존에 따라 전류가 같고, 고리 법칙(에너지 보존)에 따라 전압이 저항에 비례해 나뉜다. 등가저항은 합이다.",
   "병렬에서는 모든 가지가 같은 두 점에 연결되어 전압이 같고, 접합점 법칙에 따라 전류가 나뉜다. 통로가 늘어나므로 등가저항은 가장 작은 가지보다 작다.",
   "전력 P = IV = I²R = V²/R 중에서 공통인 양을 포함한 형태를 고르면 비교가 쉽다. 직렬은 R이 큰 소자가, 병렬은 R이 작은 소자가 더 많은 전력을 쓴다. 전원이 낸 전력은 모든 소자의 전력 합과 같다.",
   "가정 배선은 병렬이라 모든 기기가 같은 전압을 받고 독립적으로 켜고 끌 수 있다. 그러나 기기를 켤수록 총전류가 커져 배선이 과열될 수 있으므로 차단기가 정격 이상의 전류를 끊는다."
  ],
  "concl": "결국 \"무엇이 같은가\"를 먼저 판단하면 등가저항, 분배, 전력, 안전 장치의 의미가 하나의 보존 법칙 틀로 정리된다.",
  "kw": [
   "series",
   "parallel",
   "equivalent resistance",
   "Kirchhoff",
   "P = IV",
   "V²/R",
   "circuit breaker",
   "kWh"
  ]
 },
 "rel": [
  "ea-current-ohm",
  "ea-ac-electrical-safety",
  "mc-energy-conservation-power"
 ],
 "runs": [
  "with R3: I = 3.0 A, V1 = 12.0 V, V_R2 = 12.0 V\nR3 removed: I = 2.4 A, V1 = 9.6 V, V_R2 = 14.4 V",
  "series: I = 0.2 A, P each = [0.4, 0.8, 1.2] W\nparallel: R_eq = 5.455 ohm, I = 2.2 A",
  "E = 135 kWh = 4.86e+08 J, cost = 16.20 USD\ncurrent at 120 V: 12.5 A"
 ]
}
);
