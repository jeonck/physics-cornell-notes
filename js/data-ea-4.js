/* 일반물리 코넬 노트 데이터 (ea4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ea-diffraction-interference-light",
 "s": "ea",
 "area": "빛·전자기파",
 "title": "빛의 회절·간섭·얇은 막",
 "kw": [
  "diffraction",
  "interference",
  "Young's double slit",
  "diffraction grating",
  "thin-film interference",
  "phase shift",
  "path difference",
  "anti-reflection coating"
 ],
 "cues": [
  [
   "영의 이중 슬릿 실험(Young's double-slit experiment)이 빛의 파동성을 보여 주는 증거인 이유는?",
   "두 슬릿을 지난 빛이 스크린에서 밝고 어두운 줄무늬를 번갈아 만든다. 어두운 곳은 두 빛이 만나 상쇄된 곳인데, 입자가 더해져서는 0이 될 수 없으므로 마루와 골이 만나 상쇄되는 파동의 간섭(interference)으로만 설명된다."
  ],
  [
   "보강·상쇄 간섭을 결정하는 것은 무엇인가? 경로차 조건을 말하라.",
   "두 파동이 만나는 점에서의 위상차이며, 같은 파원에서 나온 경우 경로차(path difference)가 이를 정한다. 경로차가 파장의 정수배(mλ)이면 보강, 반정수배((m + ½)λ)이면 상쇄다. 이중 슬릿에서는 경로차가 d sin θ이므로 밝은 무늬 조건이 d sin θ = mλ이다."
  ],
  [
   "회절(diffraction)이 눈에 띄게 일어나는 조건은 무엇이며, 소리는 문 뒤로 잘 들리는데 빛은 그림자가 선명한 이유는?",
   "틈이나 장애물의 크기가 파장과 비슷하거나 작을수록 회절이 크다. 소리는 파장이 수 cm–수 m라 문 폭과 비슷해 크게 휘어 돌아가고, 가시광은 파장이 수백 nm로 문보다 훨씬 작아 회절이 거의 보이지 않는다."
  ],
  [
   "얇은 막 간섭(thin-film interference) 문제에서 반드시 따져야 할 두 가지는 무엇인가?",
   "① 각 경계에서 반사할 때 위상이 반 파장 뒤집히는지: 굴절률이 큰 매질에 부딪혀 반사하면 반 파장(π) 위상 변화가 있다. ② 막 안의 왕복 경로 2t를 막 속 파장 λ/n으로 재야 한다. 두 효과를 합쳐 보강·상쇄 조건을 세운다."
  ],
  [
   "회절격자(diffraction grating)가 이중 슬릿보다 분광에 유리한 이유는?",
   "같은 식 d sin θ = mλ를 따르지만 슬릿이 수천 개라 경로 조건을 정확히 만족하는 방향에서만 강하게 보강되고 그 밖에서는 거의 상쇄된다. 그래서 밝은 선이 매우 좁고 밝아 파장별 위치를 정밀하게 구분할 수 있다."
  ],
  [
   "카메라 렌즈의 반사 방지 코팅(λ/4 두께)과 초음파 변환자의 정합층(matching layer)은 어떤 공통 원리를 쓰는가?",
   "둘 다 두 매질 사이에 중간 성질의 얇은 층을 두고 두께를 층 속 파장의 1/4로 만든다. 층의 앞면과 뒷면에서 반사된 파동이 왕복 반 파장 차이로 상쇄되어 반사가 줄고 투과가 늘어난다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **간섭(interference)**: 두 파동이 겹쳐 진폭이 더해짐(중첩 superposition). 경로차 mλ → 보강(constructive), (m + ½)λ → 상쇄(destructive).\n- **회절(diffraction)**: 파동이 틈·모서리를 지나며 그림자 영역으로 퍼지는 현상. 틈 크기가 파장에 가까울수록 크다.\n- **이중 슬릿(double slit)·회절격자(grating)** 밝은 무늬: d sin θ = mλ. 작은 각이면 무늬 간격 Δy ≈ λL/d.\n- **단일 슬릿(single slit)** **어두운** 무늬: D sin θ = mλ (m = 1, 2, …). 같은 모양의 식이지만 뜻이 반대다.\n- **얇은 막(thin film)**: 반사 시 위상 반전 + 막 속 왕복 2t를 λ/n으로 셈. 비눗방울·기름막 무지개색, 반사 방지 코팅.\n- 이 주제는 PHYS 1410의 정성 목표(EM spectrum, lenses, diffraction, thin-film interference) 중 하나다. 파동 일반의 중첩은 중첩과 간섭·맥놀이 주제 참고.\n\n## 2. 원리 (모델과 직관)\n### 2-1. 경로차가 전부다\n같은 파원에서 갈라진 두 파동은 출발할 때 같은 위상이다. 만나는 점까지 거리가 다르면 한쪽이 그만큼 더 진동한 상태로 도착한다. 경로차를 파장 단위로 재서 정수면 마루-마루, 반정수면 마루-골이 만난다. 이중 슬릿에서 슬릿 간격 d, 스크린 방향 θ이면 경로차 = d sin θ.\n\n### 2-2. 무엇이 무엇을 결정하나\n| 바꾸는 것 | 무늬 간격 Δy ≈ λL/d | 직관 |\n|---|---|---|\n| 파장 λ ↑ (빨강) | 넓어짐 | 긴 파장은 더 크게 꺾임 |\n| 스크린 거리 L ↑ | 넓어짐 | 같은 각이 더 멀리 펼쳐짐 |\n| 슬릿 간격 d ↑ | 좁아짐 | 경로차가 빨리 커짐 |\n| 슬릿 수 ↑ (격자) | 위치 같음, 선이 더 좁고 밝음 | 많은 파동이 엄격히 맞을 때만 보강 |\n| 매질에 담금(물) | λ → λ/n 이라 좁아짐 | 매질 속 파장이 짧음 |\n\n### 2-3. 회절: 틈이 작을수록 더 퍼진다\n호이겐스의 원리(Huygens's principle): 파면의 모든 점이 새 파원이 된다. 넓은 틈에서는 수많은 작은 파원이 서로 맞물려 앞으로 곧게 가는 빔을 만들지만, 틈이 파장 수준으로 좁으면 파원이 몇 개 없어 사방으로 퍼진다. 원형 구멍의 퍼짐 각은 θ ≈ 1.22 λ/D(레일리 기준 Rayleigh criterion)이며, 이것이 렌즈·눈·현미경의 분해능 한계를 정한다.\n\n### 2-4. 얇은 막: 위상 반전 규칙\n| 반사 경계 | 위상 변화 |\n|---|---|\n| 작은 n → 큰 n 에서 반사 | 반 파장(π) 반전 |\n| 큰 n → 작은 n 에서 반사 | 반전 없음 |\n| 막 속 왕복 | 2t를 λ/n 으로 잰 만큼 추가 |\n- 공기 속 비누막(n ≈ 1.33): 윗면만 반전 → 반사 보강 조건 2nt = (m + ½)λ, 상쇄 조건 2nt = mλ. 막이 극히 얇아지면(t → 0) 모든 색이 상쇄되어 검게 보인다.\n- 유리(1.52) 위 MgF₂ 코팅(1.38; 굴절률은 OpenStax College Physics 2e 표 25.1): 두 면 모두 반전 → 반전 효과 상쇄, 반사 **상쇄** 조건 2nt = (m + ½)λ, 최소 두께 t = λ/(4n).\n- 무지개색이 보이는 이유: 두께가 곳곳마다 달라 지점마다 보강되는 파장이 다르다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 어떤 상황: 이중 슬릿/격자(밝은 무늬) · 단일 슬릿(어두운 무늬) · 얇은 막\n② 슬릿: d sin θ = mλ, 작은 각이면 y_m ≈ mλL/d (θ가 10° 이하 정도일 때)\n③ 격자: d = 1/(lines per length) 로 단위 맞춤, 최대 차수 m ≤ d/λ\n④ 얇은 막: 반전 개수 세기(0 또는 2 → 같음, 1 → 다름) → 조건 선택, 막 속 파장 λ/n\n⑤ 검산: λ ↑ → 무늬 넓어짐, sin θ ≤ 1, 두께가 nm 수십~수백인가\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nlam = 633e-9   # 헬륨-네온 레이저 파장(예시)\nL = 2.00\nfor d_mm in (0.0500, 0.100, 0.200):\n    dy_cm = lam * L / (d_mm * 1e-3) * 100\n    print(f'd = {d_mm:.3f} mm -> fringe spacing = {dy_cm:.2f} cm')\ndy1 = lam * L / 0.05e-3\ndy2 = lam * L / 0.10e-3\nassert math.isclose(dy1 / dy2, 2.0)   # d 2배 -> 간격 1/2\n# 격자 600 lines/mm 에서 550 nm 의 차수별 각도\nd = 1e-3 / 600\norders = [m for m in range(10) if m * 550e-9 / d <= 1]\nprint('allowed orders:', orders, ' m=1 angle =', round(math.degrees(math.asin(550e-9 / d)), 1), 'deg')\nassert orders[-1] == 3\n~~~\n\n~~~python\n# 얇은 막: 위상 반전 개수에 따라 조건이 바뀐다\ndef min_thickness_nm(lam_nm, n_film, n_front, n_back, want):\n    flips = (n_film > n_front) + (n_back > n_film)\n    # flips가 1이면 반사 보강이 2nt=(m+1/2)λ, 0 또는 2이면 반사 상쇄가 2nt=(m+1/2)λ\n    quarter = (want == 'bright') == (flips == 1)\n    return lam_nm / (4 * n_film) if quarter else lam_nm / (2 * n_film)\nsoap = min_thickness_nm(550, 1.33, 1.00, 1.00, 'bright')\ncoat = min_thickness_nm(550, 1.38, 1.00, 1.52, 'dark')\nprint(f'soap film bright 550 nm: {soap:.0f} nm, MgF2 anti-reflection: {coat:.1f} nm')\nassert round(soap) == 103 and abs(coat - 99.6) < 0.1\n~~~\n\n## 5. 흔한 오개념과 함정\n- **단일 슬릿 식을 밝은 무늬로 사용** — D sin θ = mλ는 단일 슬릿의 **어두운** 무늬다. 이중 슬릿·격자의 같은 꼴 식은 밝은 무늬다.\n- **얇은 막에서 위상 반전 무시** — 반전 개수를 세지 않으면 보강과 상쇄가 뒤바뀐다.\n- **막 속 파장 대신 진공 파장 사용** — 막 안에서는 λ/n. 두께가 n배 틀린다.\n- **\"회절은 좁은 틈에서만 일어난다\"** — 모든 파동은 항상 회절한다. 틈이 파장보다 훨씬 크면 눈에 띄지 않을 뿐.\n- **작은 각 근사 남용** — y ≈ mλL/d는 θ가 작을 때만. 격자처럼 각이 20°를 넘으면 sin θ와 tan θ를 그대로 쓴다.\n- **간섭으로 에너지가 사라진다** — 어두운 곳의 에너지는 밝은 곳으로 재분배된다. 총에너지는 보존된다(보존 법칙과 연결).\n\n## 6. 초음파로 가는 다리\n- 초음파 빔의 퍼짐도 회절이다. 변환자 지름(aperture)이 클수록, 진동수가 높을수록(λ가 짧을수록) 원거리장에서 덜 퍼진다. θ ∝ λ/D라는 감각이 그대로 쓰인다(상세는 회절과 빔: 근거리장·원거리장).\n- 배열 변환자의 빔은 여러 소자에서 나온 파동의 **간섭**으로 만들어진다. 소자 간격이 파장에 비해 크면 격자처럼 엉뚱한 방향에 보강 빔(grating lobe)이 생길 수 있다.\n- 변환자 앞의 **정합층(matching layer)** 두께 λ/4는 반사 방지 코팅과 같은 원리로 반사를 줄인다(상세는 압전 효과와 변환자).\n- 스펙클(speckle): 작은 산란체들에서 온 반향이 간섭해 생기는 알갱이 무늬다. 조직 구조 그 자체가 아니라 간섭 무늬라는 점을 말로 설명할 수 있어야 한다.\n\n> 메타인지 포인트: 간섭 문제를 보면 공식을 고르기 전에 \"두 파동의 경로차는 무엇이고, 반사에서 반전이 몇 번 있었나\"를 먼저 적어 보라. 이 두 가지를 말할 수 없으면 식을 외운 것이지 원리를 이해한 것이 아니다.",
 "sum": "간섭은 같은 파원에서 온 파동의 경로차가 mλ면 보강, (m + ½)λ면 상쇄되는 현상이며, 이중 슬릿·회절격자의 밝은 무늬는 d sin θ = mλ를 따른다. 회절은 틈이 파장에 가까울수록 크고 θ ∝ λ/D로 빔 퍼짐과 분해능 한계를 정한다. 얇은 막에서는 반사 시 위상 반전과 막 속 파장 λ/n을 함께 고려하며, λ/4 반사 방지 코팅은 초음파 정합층과 같은 원리다.",
 "terms": [
  {
   "en": "interference (constructive / destructive)",
   "ko": "간섭 (보강 / 상쇄)",
   "d": "파동의 중첩. 경로차 mλ 보강, (m + ½)λ 상쇄"
  },
  {
   "en": "diffraction",
   "ko": "회절",
   "d": "틈·모서리를 지나 파동이 퍼지는 현상. 틈이 λ에 가까울수록 큼"
  },
  {
   "en": "Young's double-slit experiment",
   "ko": "영의 이중 슬릿 실험",
   "d": "빛의 파동성 증거. 밝은 무늬 d sin θ = mλ"
  },
  {
   "en": "path difference",
   "ko": "경로차",
   "d": "두 파동이 이동한 거리의 차. 간섭 결과를 결정"
  },
  {
   "en": "diffraction grating",
   "ko": "회절격자",
   "d": "많은 평행 슬릿. lines/mm로 표기, 날카로운 스펙트럼 선"
  },
  {
   "en": "order (m)",
   "ko": "차수",
   "d": "밝은 무늬 번호. 시험 문장 \"Find the angle of the second-order maximum\""
  },
  {
   "en": "thin-film interference",
   "ko": "얇은 막 간섭",
   "d": "막의 앞뒤 면 반사의 간섭. 비눗방울 색"
  },
  {
   "en": "phase shift on reflection",
   "ko": "반사 시 위상 변화",
   "d": "큰 n 매질에서 반사하면 반 파장(π) 반전"
  },
  {
   "en": "anti-reflection coating",
   "ko": "반사 방지 코팅",
   "d": "두께 λ/(4n)의 막으로 반사 상쇄"
  },
  {
   "en": "Huygens's principle",
   "ko": "호이겐스의 원리",
   "d": "파면의 각 점이 새 파원. 회절의 설명 모델"
  },
  {
   "en": "Rayleigh criterion",
   "ko": "레일리 기준",
   "d": "원형 구멍의 분해 한계 θ ≈ 1.22 λ/D"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Light of wavelength 633 nm passes through two slits separated by 0.0500 mm. The screen is 2.00 m away. Determine the spacing between adjacent bright fringes. Express your answer in cm to three significant figures.",
   "steps": [
    "① 작은 각 근사: Δy = λL/d",
    "② Δy = (633×10⁻⁹ m)(2.00 m)/(0.0500×10⁻³ m)",
    "③ Δy = 0.02532 m = 2.53 cm",
    "④ 검산: θ ≈ Δy/L = 0.0127 rad로 작음 → 근사 타당 ✓"
   ],
   "ans": "2.53 cm",
   "py": "dy_m = 633e-9 * 2.00 / 0.0500e-3\nprint(f'dy = {dy_m*100:.2f} cm')\nassert abs(dy_m * 100 - 2.53) < 0.005\nassert dy_m / 2.00 < 0.05  # small angle"
  },
  {
   "lvl": 2,
   "q": "A diffraction grating has 600 lines per millimeter. Light of wavelength 550 nm strikes it at normal incidence. (a) Find the angle of the first-order maximum. (b) What is the highest order that can be observed?",
   "steps": [
    "① d = 1/600 mm = 1.667×10⁻⁶ m",
    "② sin θ₁ = λ/d = 550×10⁻⁹/1.667×10⁻⁶ = 0.330",
    "③ θ₁ = sin⁻¹(0.330) = 19.3°",
    "④ m_max ≤ d/λ = 3.03 → m = 3",
    "⑤ 검산: m = 4 이면 sin θ = 1.32 > 1 불가 ✓"
   ],
   "ans": "(a) 19.3° (b) 3차",
   "py": "import math\nd = 1e-3 / 600\nth1 = math.degrees(math.asin(550e-9 / d))\nm_max = int(d / 550e-9)\nprint(f'theta1 = {th1:.1f} deg, max order = {m_max}')\nassert math.isclose(th1, 19.3, abs_tol=0.05) and m_max == 3\nassert 4 * 550e-9 / d > 1"
  },
  {
   "lvl": 1,
   "q": "In a double-slit experiment, the slit separation is doubled while everything else stays the same. What happens to the fringe spacing on the screen?",
   "steps": [
    "① Δy = λL/d",
    "② d → 2d 이면 Δy → Δy/2",
    "③ 무늬가 촘촘해짐(간격 절반)",
    "④ 비율 검산: Δy(2d)/Δy(d) = 0.5 ✓"
   ],
   "ans": "간격이 절반으로 줄어든다",
   "py": "lam, L, d = 633e-9, 2.00, 0.05e-3\nratio = (lam * L / (2 * d)) / (lam * L / d)\nprint('ratio =', ratio)\nassert abs(ratio - 0.5) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "공기 중의 비누막(n = 1.33)이 550 nm 빛을 반사에서 가장 강하게 보이게 하는 최소 두께를 nm 단위로 세 자리 유효숫자로 구하라.",
   "steps": [
    "① 반전: 윗면(공기→막, 작은 n→큰 n) 반전, 아랫면(막→공기) 반전 없음 → 1번",
    "② 반전 1번이면 반사 보강: 2nt = (m + ½)λ",
    "③ 최소 m = 0: t = λ/(4n)",
    "④ t = 550/(4 × 1.33) = 103.4 nm",
    "⑤ 답: 103 nm (막 속 파장의 1/4) ✓"
   ],
   "ans": "103 nm",
   "py": "t_nm = 550 / (4 * 1.33)\nprint(f't = {t_nm:.1f} nm')\nassert round(t_nm) == 103\n# 조건 검산: 2nt = 0.5 λ\nassert abs(2 * 1.33 * t_nm - 0.5 * 550) < 1e-9"
  },
  {
   "lvl": 3,
   "q": "유리(n = 1.52) 렌즈에 MgF₂(n = 1.38) 반사 방지 코팅을 해 550 nm 반사를 최소화하려 한다. 최소 두께를 구하고, 같은 아이디어가 초음파 변환자의 정합층과 어떻게 대응하는지 한 문장으로 설명하라.",
   "steps": [
    "① 반전: 공기→MgF₂(1.00→1.38) 반전, MgF₂→유리(1.38→1.52) 반전 → 2번(효과 상쇄)",
    "② 반사 상쇄 조건: 2nt = (m + ½)λ",
    "③ 최소: t = λ/(4n) = 550/(4 × 1.38)",
    "④ t = 99.6 nm",
    "⑤ 대응: 정합층도 중간 성질의 층을 층 속 파장의 1/4 두께로 둬 앞뒤 반사를 상쇄, 투과를 늘림"
   ],
   "ans": "99.6 nm, 정합층도 λ/4 두께 중간층으로 반사를 줄이는 같은 원리",
   "py": "t_nm = 550 / (4 * 1.38)\nprint(f't = {t_nm:.1f} nm')\nassert abs(t_nm - 99.6) < 0.05\nassert 1.00 < 1.38 < 1.52  # 중간 굴절률 -> 반전 2번"
  }
 ],
 "traps": [
  {
   "wrong": "단일 슬릿(폭 D)에서 첫 번째 밝은 무늬는 D sin θ = λ 인 방향이다.",
   "why": "단일 슬릿에서 D sin θ = mλ는 어두운 무늬(극소) 조건이다. 슬릿을 반으로 나눈 위·아래 쌍이 반 파장씩 어긋나 모두 상쇄되기 때문.",
   "fix": "단일 슬릿: D sin θ = mλ (m = 1, 2, …) 어두운 무늬, 중앙 밝은 무늬는 그 사이 폭 전체. 이중 슬릿·격자: d sin θ = mλ 밝은 무늬."
  },
  {
   "wrong": "비누막의 반사 보강 조건은 2t = mλ 이므로 550 nm 빛의 최소 두께는 275 nm이다.",
   "why": "두 가지를 놓쳤다. ① 윗면 반사의 반 파장 반전(1번) ② 막 속 파장 λ/n.",
   "fix": "반전 1번 → 2nt = (m + ½)λ, 최소 t = λ/(4n) = 103 nm.",
   "py": "wrong = 550 / 2\nright = 550 / (4 * 1.33)\nprint(wrong, round(right, 1))\nassert round(right) == 103"
  },
  {
   "wrong": "이중 슬릿의 어두운 무늬 자리에서는 빛 에너지가 소멸해 사라진다.",
   "why": "간섭은 에너지를 재분배할 뿐이다. 어두운 곳에서 줄어든 만큼 밝은 곳이 더 밝다.",
   "fix": "총에너지는 보존. 밝은 무늬의 세기는 한 슬릿 세기의 4배까지 커진다(진폭 2배 → 세기 4배)."
  },
  {
   "wrong": "격자 문제에서 600 lines/mm 를 d = 600 mm 로 두고 sin θ 를 계산했다.",
   "why": "lines/mm는 1 mm 안의 선 개수이므로 간격은 그 역수다.",
   "fix": "d = 1/600 mm = 1.667×10⁻⁶ m. 결과 sin θ가 10⁻⁶처럼 터무니없이 작으면 단위를 의심."
  }
 ],
 "essay": {
  "q": "빛의 회절과 간섭을 경로차 개념으로 설명하고, 이중 슬릿·얇은 막 간섭의 조건을 정리한 뒤, 이것이 초음파 빔 형성과 정합층에 어떻게 연결되는지 서술하라.",
  "intro": "회절과 간섭은 파동만이 보이는 현상으로, 영의 이중 슬릿 실험의 밝고 어두운 무늬는 빛이 파동이라는 결정적 증거다.",
  "body": [
   "같은 파원에서 나온 두 파동이 만날 때 경로차가 mλ면 보강, (m + ½)λ면 상쇄된다. 이중 슬릿에서 경로차는 d sin θ이므로 밝은 무늬 조건은 d sin θ = mλ이고 무늬 간격은 λL/d다.",
   "회절은 틈이 파장에 가까울수록 커지며, 원형 구멍의 퍼짐 각은 약 1.22λ/D로 분해능의 한계를 정한다. 회절격자는 많은 슬릿으로 밝은 선을 날카롭게 만들어 분광에 쓰인다.",
   "얇은 막 간섭에서는 큰 n 매질에서 반사할 때의 반 파장 반전 개수와 막 속 파장 λ/n을 함께 따진다. 반사 방지 코팅은 두께 λ/(4n)로 앞뒤 반사를 상쇄한다.",
   "초음파 빔의 퍼짐도 회절이며 변환자 지름이 크고 진동수가 높을수록 덜 퍼진다. 배열 빔은 소자들의 간섭으로 형성되고, 정합층은 λ/4 두께로 반사를 줄이는 같은 원리를 쓴다."
  ],
  "concl": "따라서 \"경로차와 위상\"이라는 하나의 틀로 빛의 무늬, 코팅, 그리고 초음파의 빔 형성과 정합층을 함께 이해할 수 있다.",
  "kw": [
   "interference",
   "diffraction",
   "path difference",
   "d sin θ = mλ",
   "phase",
   "λ/4",
   "matching layer",
   "grating"
  ]
 },
 "rel": [
  "wv-superposition-interference",
  "wv-diffraction-beams",
  "ea-piezo-transducer"
 ],
 "runs": [
  "d = 0.050 mm -> fringe spacing = 2.53 cm\nd = 0.100 mm -> fringe spacing = 1.27 cm\nd = 0.200 mm -> fringe spacing = 0.63 cm\nallowed orders: [0, 1, 2, 3]  m=1 angle = 19.3 deg",
  "soap film bright 550 nm: 103 nm, MgF2 anti-reflection: 99.6 nm"
 ]
},
{
 "id": "ea-light-color",
 "s": "ea",
 "area": "빛·전자기파",
 "title": "빛과 색",
 "kw": [
  "additive color mixing",
  "subtractive color mixing",
  "primary colors",
  "absorption",
  "polarization",
  "Malus's law",
  "Rayleigh scattering",
  "color Doppler map"
 ],
 "cues": [
  [
   "물체의 색은 무엇이 결정하는가? 같은 물체가 조명에 따라 색이 달라 보이는 이유는?",
   "물체는 들어온 빛 중 일부 파장을 흡수하고 나머지를 반사(또는 투과)하며, 우리는 반사된 빛을 본다. 따라서 색은 물체의 흡수 성질과 비추는 빛의 스펙트럼이 함께 정한다. 노란 물체에 파란빛만 비추면 반사할 빛이 없어 검게 보인다."
  ],
  [
   "가산 혼합(additive mixing)과 감산 혼합(subtractive mixing)은 각각 어떤 상황에 쓰이며 원색은 무엇인가?",
   "가산 혼합은 빛을 더하는 경우(모니터, 조명)로 원색은 빨강·초록·파랑(RGB)이고 셋을 합치면 흰색이다. 감산 혼합은 물감·잉크·필터처럼 빛을 빼는 경우로 원색은 청록·자홍·노랑(CMY)이고 셋을 겹치면 검정에 가까워진다."
  ],
  [
   "하늘이 파랗게 보이는 이유를 산란의 파장 의존성으로 설명하라.",
   "공기 분자처럼 파장보다 훨씬 작은 입자에 의한 레일리 산란(Rayleigh scattering)은 세기가 1/λ⁴에 비례한다. 파란빛이 빨간빛보다 몇 배 더 많이 산란되어 하늘 전체에서 우리 눈으로 들어오므로 파랗게 보인다."
  ],
  [
   "편광(polarization)은 어떤 파동에서만 가능하며, 편광판 두 개 사이의 세기는 어떤 식을 따르는가?",
   "진동 방향이 진행 방향에 수직인 횡파에서만 가능하므로 빛(EM파)은 편광되지만 종파인 소리는 편광되지 않는다. 비편광 빛은 첫 편광판에서 세기가 절반이 되고, 이후 편광판과의 각이 θ이면 I = I₀ cos² θ (Malus의 법칙)을 따른다."
  ],
  [
   "컬러 도플러 영상의 빨강·파랑은 무엇을 뜻하며, 왜 \"관례\"라고 하는가?",
   "빛의 색과는 무관하게, 장비가 탐촉자 쪽으로 오는 흐름과 멀어지는 흐름의 평균 속도 방향과 크기를 색 지도(color map)로 칠한 것이다. 어느 방향을 빨강으로 할지는 색 막대(color bar) 설정에 따라 뒤집을 수 있으므로, 빨강이 동맥이라는 뜻이 아니며 항상 색 막대를 확인해야 한다."
  ],
  [
   "혈액의 적혈구에서 오는 초음파 산란이 진동수에 강하게 의존한다는 것을 하늘의 색과 연결해 설명하라. 진동수를 2배로 하면?",
   "적혈구는 초음파 파장보다 훨씬 작아 레일리 산란체처럼 행동하므로 산란 세기가 f⁴(= 1/λ⁴)에 비례한다. 진동수를 2배로 하면 산란 세기는 2⁴ = 16배가 된다. 다만 높은 진동수는 감쇠도 커져 깊이 들어가기 어렵다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 가시광은 대략 380–760 nm (광자 에너지 1.63–3.26 eV, OpenStax College Physics 2e 29.3). 파장이 길면 빨강, 짧으면 보라.\n- **흰빛**은 여러 파장이 섞인 빛. 프리즘은 파장마다 굴절률이 조금씩 달라(분산 dispersion) 흰빛을 나눈다.\n- **물체의 색 = 비추는 빛 − 흡수된 빛** (반사·투과된 나머지).\n- **가산 혼합(additive)**: R + G + B = 흰색. R + G = 노랑, G + B = 청록(cyan), R + B = 자홍(magenta).\n- **감산 혼합(subtractive)**: 청록은 빨강을, 자홍은 초록을, 노랑은 파랑을 흡수. 셋을 겹치면 검정.\n- **편광(polarization)**: 횡파만 가능. 비편광 → 편광판 → I₀/2, 이후 I = I₀ cos² θ (Malus's law).\n- **레일리 산란(Rayleigh scattering)**: 작은 입자 산란 세기 ∝ 1/λ⁴ → 파란 하늘, 붉은 노을.\n- 컬러 도플러의 빨강·파랑은 **방향을 표시하는 약속**이지 빛의 색이 아니다.\n\n## 2. 원리 (모델과 직관)\n### 2-1. 눈과 RGB\n사람 눈의 원뿔세포(cone)는 대략 빨강·초록·파랑 영역에 각각 민감한 세 종류다. 그래서 세 색의 빛 세기만 조절해도 거의 모든 색 감각을 만들 수 있다. 모니터의 픽셀이 RGB로 이루어진 이유다. 노란 단색광(약 580 nm)과 빨강+초록 혼합광은 물리적으로 다른 스펙트럼이지만 눈에는 같은 노랑으로 보인다. 즉 **색은 물리량(파장)과 지각(perception)이 만나는 지점**이다.\n\n### 2-2. 가산 대 감산 비교\n| 구분 | 가산 혼합(빛) | 감산 혼합(물감·필터) |\n|---|---|---|\n| 하는 일 | 빛을 더함 | 빛을 흡수해 뺌 |\n| 원색 | 빨강, 초록, 파랑 | 청록, 자홍, 노랑 |\n| 셋 모두 | 흰색 | 검정(에 가까움) |\n| 노랑 + 파랑 | 흰색(빛) | 초록 계열(물감) |\n| 예 | 모니터, 무대 조명 | 인쇄, 그림, 사진 필터 |\n\n### 2-3. 무엇이 무엇을 결정하나\n| 결과 | 결정하는 것 |\n|---|---|\n| 빛의 색(물리) | 파장(진동수) 분포 |\n| 물체의 겉보기 색 | 조명 스펙트럼 × 물체의 반사율 |\n| 필터를 지난 색 | 필터가 통과시키는 파장 |\n| 하늘 색 | 산란 ∝ 1/λ⁴ |\n| 편광판 통과 세기 | 편광 방향과 투과축 사이 각 θ |\n\n### 2-4. 편광\n빛은 전기장이 진행 방향에 수직으로 진동하는 횡파다. 보통 빛(햇빛, 전구)은 진동 방향이 마구 섞여 있다(비편광 unpolarized). 편광판(polarizer)은 한 방향 성분만 통과시켜 세기를 절반으로 만든다. 두 번째 편광판(검광판 analyzer)과의 각이 θ면 전기장 성분은 cos θ배, 세기는 cos² θ배. 90°로 교차하면 0이지만, 그 사이에 45° 편광판을 하나 더 끼우면 오히려 빛이 통과한다(I₀/8). 편광 선글라스는 수면·도로에서 반사되어 수평으로 편광된 눈부심을 걸러 낸다. **소리는 종파라 편광이 없다** — 횡파와 종파를 구분하는 좋은 판단 문항.\n\n## 3. 문제 푸는 절차\n~~~text\n① 색 혼합: 빛(가산)인가 물감·필터(감산)인가 먼저 판정\n② 물체 색: 조명에 들어 있는 색 ∩ 물체가 반사하는 색 → 남는 것이 보이는 색 (없으면 검정)\n③ 편광: 비편광 → ×1/2, 이후 각 편광판마다 × cos²(앞 편광판과의 각)\n④ 산란 비교: 세기비 = (λ_긴/λ_짧)⁴ = (f_높은/f_낮은)⁴\n⑤ 검산: 세기는 증가할 수 없음(편광판), cos² 90° = 0, 비율이 1보다 큰지 작은지\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\n# 가산 혼합과 '조명 x 반사' 모델을 집합으로\nADD = {frozenset('R'): 'red', frozenset('G'): 'green', frozenset('B'): 'blue',\n       frozenset('RG'): 'yellow', frozenset('GB'): 'cyan', frozenset('RB'): 'magenta',\n       frozenset('RGB'): 'white', frozenset(): 'black'}\ndef seen(light, reflects):\n    return ADD[frozenset(light) & frozenset(reflects)]\nprint('white light on yellow object :', seen('RGB', 'RG'))\nprint('blue light on yellow object  :', seen('B', 'RG'))\nprint('red light on magenta object  :', seen('R', 'RB'))\nassert seen('B', 'RG') == 'black' and seen('R', 'RB') == 'red'\n~~~\n\n~~~python\nimport math\nI0 = 800.0  # W/m², 비편광 (예시 값)\nI1 = I0 / 2\nfor th in (0, 30, 45, 60, 90):\n    print(f'analyzer {th:2d} deg -> {I1 * math.cos(math.radians(th))**2:6.1f} W/m²')\nthree = I1 * math.cos(math.radians(45))**2 * math.cos(math.radians(45))**2\nprint(f'0-45-90 stack -> {three:.1f} W/m² (= I0/8)')\nprint(f'Rayleigh blue(450 nm)/red(700 nm) = {(700/450)**4:.2f}')\nassert math.isclose(three, I0 / 8) and math.isclose((700/450)**4, 5.855, rel_tol=1e-3)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"노랑 + 파랑 = 초록\"을 빛에도 적용** — 물감(감산)에서의 경험이다. 노란빛과 파란빛을 더하면(가산) 흰색에 가깝다.\n- **\"물체의 색은 물체만의 고유 성질\"** — 조명이 바뀌면 보이는 색이 바뀐다. 빨간 조명 아래 초록 잎은 검게 보인다.\n- **편광판 두 장이면 항상 절반의 절반** — 두 번째부터는 cos² θ로 각도에 따라 0~100 %다.\n- **\"소리도 편광된다\"** — 종파는 진동 방향이 진행 방향과 같아 편광 개념이 없다.\n- **\"컬러 도플러에서 빨강 = 동맥, 파랑 = 정맥\"** — 색은 탐촉자 기준 흐름 방향(그리고 설정한 색 지도)만 말한다. 같은 동맥도 각도에 따라 파랑으로 보일 수 있다.\n- **산란 비율을 1/λ²로 계산** — 레일리 산란은 4제곱. 450 nm 대 700 nm는 약 5.9배.\n\n## 6. 초음파로 가는 다리\n- **컬러 도플러 색 지도(color map)**: 흔한 관례는 탐촉자 쪽으로 오는 흐름을 빨강, 멀어지는 흐름을 파랑으로 칠하는 것(BART: Blue Away, Red Toward)이지만, 사용자가 지도를 뒤집을 수 있으므로 **화면의 색 막대(color bar)가 기준**이다. 색의 밝기는 보통 평균 속도의 크기를 나타내며, 이 값은 도플러 각도의 영향을 받는다(상세는 초음파 도플러 방정식과 각도).\n- **레일리 산란의 다리**: 하늘이 파란 이유(∝ 1/λ⁴)와 같은 물리로, 파장보다 훨씬 작은 적혈구의 초음파 산란은 ∝ f⁴이다. 진동수를 높이면 혈류 신호는 강해지지만 감쇠도 커지는 trade-off가 생긴다(상세는 감쇠: 흡수·산란·반사).\n- 회색조(gray scale) B-mode의 밝기도 \"색\"이 아니라 반향 세기를 밝기로 대응시킨 표시 약속이다.\n\n> 메타인지 포인트: 색에 관한 질문을 받으면 \"이건 물리(파장·스펙트럼)의 문제인가, 지각(눈)의 문제인가, 표시 관례(장비 색 지도)의 문제인가\"를 먼저 분류해 보라. 세 층을 섞어 말하고 있다면 아직 개념이 정리되지 않은 것이다.",
 "sum": "물체의 색은 비추는 빛의 스펙트럼 중 흡수되지 않고 반사된 빛이 정하며, 빛은 RGB 가산 혼합, 물감·필터는 CMY 감산 혼합을 따른다. 횡파인 빛은 편광되어 Malus의 법칙 I = I₀ cos² θ를 따르고, 작은 입자에 의한 레일리 산란은 1/λ⁴에 비례해 하늘을 파랗게 만든다. 컬러 도플러의 빨강·파랑은 흐름 방향을 나타내는 장비의 표시 관례이며, 적혈구의 초음파 산란도 f⁴에 비례하는 레일리 산란이다.",
 "terms": [
  {
   "en": "visible spectrum",
   "ko": "가시광 스펙트럼",
   "d": "약 380–760 nm. 빨강(긴 λ)부터 보라(짧은 λ)"
  },
  {
   "en": "additive color mixing",
   "ko": "가산 혼합",
   "d": "빛을 더함. RGB, 셋 합치면 흰색"
  },
  {
   "en": "subtractive color mixing",
   "ko": "감산 혼합",
   "d": "흡수로 빛을 뺌. CMY 물감·잉크·필터"
  },
  {
   "en": "primary colors",
   "ko": "원색",
   "d": "빛: red, green, blue / 물감: cyan, magenta, yellow"
  },
  {
   "en": "dispersion",
   "ko": "분산",
   "d": "파장마다 굴절률이 달라 흰빛이 색으로 나뉨(프리즘, 무지개)"
  },
  {
   "en": "polarization",
   "ko": "편광",
   "d": "횡파의 진동 방향이 한쪽으로 정렬됨. 종파(소리)에는 없음"
  },
  {
   "en": "Malus's law",
   "ko": "말뤼스의 법칙",
   "d": "I = I₀ cos² θ. 시험 문장 \"polarizer and analyzer at 60.0°\""
  },
  {
   "en": "Rayleigh scattering",
   "ko": "레일리 산란",
   "d": "파장보다 훨씬 작은 입자에 의한 산란, 세기 ∝ 1/λ⁴ (초음파에서는 ∝ f⁴)"
  },
  {
   "en": "color map / color bar",
   "ko": "색 지도 / 색 막대",
   "d": "컬러 도플러에서 속도 방향·크기를 색으로 대응시킨 표. 방향 판독의 기준"
  },
  {
   "en": "BART (Blue Away, Red Toward)",
   "ko": "파랑 멀어짐·빨강 다가옴",
   "d": "흔한 컬러 도플러 관례를 외우는 말. 설정으로 뒤집을 수 있음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Unpolarized light with an intensity of 800 W/m² (example value) passes through a single ideal polarizer. What is the transmitted intensity?",
   "steps": [
    "① 비편광 → 이상적 편광판: I = I₀/2",
    "② I = 800/2 = 400 W/m²",
    "③ 검산: 편광판은 세기를 늘릴 수 없음, 400 < 800 ✓"
   ],
   "ans": "400 W/m²",
   "py": "I0 = 800.0\nI1 = I0 / 2\nprint(f'I1 = {I1:.0f} W/m²')\nassert I1 == 400.0"
  },
  {
   "lvl": 2,
   "q": "The polarized light from the previous problem (400 W/m²) then passes through a second polarizer whose transmission axis is at 60.0° to the first. Use Malus's law to find the final intensity.",
   "steps": [
    "① I₂ = I₁ cos² θ",
    "② cos 60.0° = 0.500 → cos² = 0.250",
    "③ I₂ = 400 × 0.250 = 100 W/m²",
    "④ 검산: 0° → 400, 90° → 0 사이 ✓"
   ],
   "ans": "100 W/m²",
   "py": "import math\nI2 = 400.0 * math.cos(math.radians(60.0))**2\nprint(f'I2 = {I2:.0f} W/m²')\nassert math.isclose(I2, 100.0)"
  },
  {
   "lvl": 3,
   "q": "Two polarizers are crossed at 90°, so no light gets through. A third polarizer is inserted between them at 45°. If the unpolarized incident intensity is I₀, what fraction of I₀ now emerges? Explain why adding a filter can increase the transmitted light.",
   "steps": [
    "① 첫 편광판: I₀/2",
    "② 45° 편광판: × cos² 45° = × 0.5 → I₀/4",
    "③ 마지막(앞 편광판과 45°): × 0.5 → I₀/8",
    "④ 0.125 I₀ (넣기 전 0)",
    "⑤ 이유: 중간 편광판이 편광 방향을 45° 돌려 놓아 마지막 편광판과 직교하지 않게 됨"
   ],
   "ans": "I₀/8 (12.5 %)",
   "py": "import math\nc2 = math.cos(math.radians(45))**2\nfrac = 0.5 * c2 * c2\nbefore = 0.5 * math.cos(math.radians(90))**2\nprint(f'with middle: {frac:.3f} I0, without: {before:.1e} I0')\nassert math.isclose(frac, 1/8) and before < 1e-30"
  },
  {
   "lvl": 2,
   "q": "레일리 산란 세기가 1/λ⁴에 비례할 때, 파란빛(450 nm)은 빨간빛(700 nm)보다 몇 배 더 산란되는가? 세 자리 유효숫자로 답하라.",
   "steps": [
    "① 비 = (λ_red/λ_blue)⁴",
    "② 700/450 = 1.556",
    "③ 1.556⁴ = 5.86",
    "④ 해석: 파란빛이 약 5.86배 많이 산란 → 파란 하늘 ✓"
   ],
   "ans": "약 5.86배",
   "py": "ratio = (700 / 450) ** 4\nprint(f'ratio = {ratio:.3f}')\nassert abs(ratio - 5.86) < 0.005"
  },
  {
   "lvl": 3,
   "q": "혈액의 적혈구는 초음파 파장보다 훨씬 작아 레일리 산란체로 본다. 진동수를 2.5 MHz에서 5.0 MHz로 바꾸면 적혈구 산란 세기는 몇 배가 되는가? 이것만으로 높은 진동수가 항상 유리하다고 할 수 없는 이유를 한 가지 들어라.",
   "steps": [
    "① 레일리 산란: I ∝ f⁴ (= 1/λ⁴)",
    "② 비 = (5.0/2.5)⁴ = 2⁴",
    "③ = 16배",
    "④ 단, 감쇠도 진동수에 비례해 커짐(근사 0.5 dB/cm/MHz) → 깊은 혈관에서는 신호가 줄어듦"
   ],
   "ans": "16배, 감쇠 증가로 깊은 곳 신호가 약해짐",
   "py": "ratio = (5.0 / 2.5) ** 4\nprint('scatter ratio =', ratio)\nassert ratio == 16.0\n# 감쇠(근사): 왕복 10 cm 경로에서 dB 비교\natt_25 = 0.5 * 2.5 * 10\natt_50 = 0.5 * 5.0 * 10\nprint(att_25, 'dB vs', att_50, 'dB')\nassert att_50 == 2 * att_25"
  },
  {
   "lvl": 1,
   "q": "A yellow banana (reflects red and green, absorbs blue) is lit only by pure blue light. What color does it appear?",
   "steps": [
    "① 보이는 색 = 조명 ∩ 반사하는 색",
    "② 조명 {B} ∩ 반사 {R, G} = 공집합",
    "③ 반사되는 빛 없음 → 검정"
   ],
   "ans": "검정(black)",
   "py": "light, reflects = {'B'}, {'R', 'G'}\nseen = light & reflects\nprint('seen:', seen or 'nothing -> black')\nassert seen == set()"
  }
 ],
 "traps": [
  {
   "wrong": "노란 조명과 파란 조명을 무대에서 겹치면 물감처럼 초록색이 된다.",
   "why": "빛을 겹치는 것은 가산 혼합이다. 노랑(R + G)과 파랑(B)을 더하면 R + G + B가 되어 흰색에 가깝다.",
   "fix": "빛 = 가산(RGB), 물감·필터 = 감산(CMY). 먼저 무엇을 섞는지 판정."
  },
  {
   "wrong": "편광판 두 장을 통과하면 세기는 항상 I₀ × 1/2 × 1/2 = I₀/4 이다.",
   "why": "첫 장만 비편광을 절반으로 만든다. 두 번째부터는 두 투과축 사이 각에 따라 cos² θ배다.",
   "fix": "I = (I₀/2) cos² θ. θ = 45°일 때만 I₀/4이고, 0°면 I₀/2, 90°면 0.",
   "py": "import math\nfor th in (0, 45, 90):\n    print(th, round(0.5 * math.cos(math.radians(th))**2, 3))\nassert math.isclose(0.5 * math.cos(math.radians(45))**2, 0.25)"
  },
  {
   "wrong": "컬러 도플러에서 빨갛게 보이는 혈관은 동맥이고 파랗게 보이는 혈관은 정맥이다.",
   "why": "색은 탐촉자를 기준으로 한 흐름 방향(설정된 색 지도 기준)만 나타낸다. 혈관 종류와는 관계없고, 탐촉자 각도나 색 지도 반전으로 같은 혈관의 색이 바뀐다.",
   "fix": "항상 색 막대를 확인하고, 동맥·정맥 구분은 스펙트럼 도플러 파형 등 다른 근거로 판단한다."
  },
  {
   "wrong": "초음파도 파동이므로 편광 필터를 이용해 반사 잡음을 줄일 수 있다.",
   "why": "편광은 진동 방향이 진행 방향에 수직인 횡파에서만 정의된다. 조직 속 초음파는 종파라 편광이 없다.",
   "fix": "편광은 빛(EM파) 전용 개념. 횡파·종파 구분 문항에서 \"편광 가능 여부\"가 판별 기준이 된다."
  }
 ],
 "essay": {
  "q": "빛의 색이 결정되는 원리를 흡수·반사, 가산·감산 혼합, 산란의 관점에서 설명하고, 편광이 빛에만 있는 이유와 컬러 도플러 색 표시가 관례인 이유를 서술하라.",
  "intro": "색은 빛의 파장 분포라는 물리량이 눈의 세 가지 원뿔세포에 의해 지각된 결과이며, 물체는 빛을 흡수하고 나머지를 반사해 색을 띤다.",
  "body": [
   "물체의 겉보기 색은 조명에 들어 있는 파장 중 물체가 흡수하지 않고 반사한 부분이 정한다. 그래서 같은 물체도 조명이 바뀌면 다른 색, 반사할 빛이 없으면 검정으로 보인다.",
   "빛을 더하는 가산 혼합은 RGB가 원색이고 모두 합치면 흰색이며, 물감·필터처럼 빛을 빼는 감산 혼합은 CMY가 원색이고 모두 겹치면 검정에 가깝다.",
   "파장보다 작은 입자의 레일리 산란은 1/λ⁴에 비례해 파란빛을 더 많이 산란하므로 하늘이 파랗다. 같은 물리로 적혈구의 초음파 산란은 f⁴에 비례한다.",
   "편광은 진동 방향이 진행 방향에 수직인 횡파에서만 가능하므로 빛은 편광되어 Malus의 법칙 I = I₀ cos² θ를 따르지만, 종파인 초음파는 편광되지 않는다.",
   "컬러 도플러의 빨강·파랑은 탐촉자 기준 흐름 방향과 평균 속도를 색 지도로 표시한 약속이며 설정에 따라 뒤집히므로 색 막대를 기준으로 읽어야 한다."
  ],
  "concl": "색을 다룰 때는 물리(파장), 지각(눈), 표시 관례(장비)를 구분해야 빛의 색과 초음파 영상의 색 모두를 정확히 해석할 수 있다.",
  "kw": [
   "absorption",
   "additive",
   "subtractive",
   "Rayleigh",
   "polarization",
   "Malus",
   "color bar",
   "transverse"
  ]
 },
 "rel": [
  "ea-em-spectrum-radiation",
  "wv-doppler-ultrasound",
  "wv-attenuation"
 ],
 "runs": [
  "white light on yellow object : yellow\nblue light on yellow object  : black\nred light on magenta object  : red",
  "analyzer  0 deg ->  400.0 W/m²\nanalyzer 30 deg ->  300.0 W/m²\nanalyzer 45 deg ->  200.0 W/m²\nanalyzer 60 deg ->  100.0 W/m²\nanalyzer 90 deg ->    0.0 W/m²\n0-45-90 stack -> 100.0 W/m² (= I0/8)\nRayleigh blue(450 nm)/red(700 nm) = 5.86"
 ]
},
{
 "id": "ea-piezo-transducer",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "압전 효과와 변환자",
 "kw": [
  "piezoelectric effect",
  "transducer",
  "PZT",
  "resonant frequency",
  "matching layer",
  "backing layer",
  "bandwidth",
  "Curie temperature"
 ],
 "cues": [
  [
   "압전 효과(piezoelectric effect)의 정효과와 역효과는 각각 무엇이며, 초음파 장비에서 언제 쓰이는가?",
   "정효과(direct effect)는 결정에 압력(변형)을 가하면 전압이 생기는 것으로, 돌아온 반향을 전기 신호로 바꾸는 수신에 쓰인다. 역효과(converse 또는 reverse effect)는 전압을 걸면 결정이 변형되는 것으로, 전기 펄스를 음파로 바꾸는 송신에 쓰인다. 한 변환자(transducer)가 둘 다 한다."
  ],
  [
   "펄스파(pulsed wave) 변환자의 주파수는 무엇이 결정하는가? 두께가 얇아지면?",
   "압전 소자의 두께와 소자 안의 음속이 결정한다. 소자 두께가 소자 속 파장의 절반일 때 공진하므로 f₀ = c_소자/(2 × 두께)이다. 두께가 얇을수록 주파수가 높아진다. 반면 연속파(CW)는 구동하는 전기 신호의 주파수와 같다."
  ],
  [
   "정합층(matching layer)이 필요한 이유와 두께·임피던스 조건은?",
   "압전 세라믹의 음향 임피던스는 피부·조직보다 훨씬 커서 경계에서 대부분 반사된다. 그 사이에 중간 임피던스의 층을 두고 두께를 층 속 파장의 1/4로 만들면 앞뒤 반사가 상쇄되어 투과가 늘어난다. 이상적인 단일층 임피던스는 두 임피던스의 기하평균 √(Z₁Z₂)이다."
  ],
  [
   "후면층(backing layer, damping)을 두면 무엇이 좋아지고 무엇을 잃는가?",
   "소자의 울림(ringing)을 빨리 멈춰 펄스를 짧게 만들므로 공간 펄스 길이(SPL)가 줄어 축 분해능(axial resolution)이 좋아지고 대역폭(bandwidth)이 넓어진다(Q 감소). 대신 진동 에너지를 흡수하므로 감도(sensitivity)가 떨어진다."
  ],
  [
   "대역폭과 Q 인자(quality factor)는 어떤 관계이며, 영상용 변환자는 왜 낮은 Q를 쓰는가?",
   "Q = f₀/대역폭이다. 짧은 펄스는 많은 주파수 성분을 포함해 대역폭이 넓고 Q가 낮다. 영상은 짧은 펄스로 축 분해능을 얻어야 하므로 낮은 Q·넓은 대역폭 변환자를 쓰고, 연속파 도플러나 치료용은 높은 Q를 쓴다."
  ],
  [
   "큐리 온도(Curie temperature)가 변환자 관리와 어떻게 연결되는가?",
   "PZT 같은 압전 세라믹은 제조 시 강한 전기장으로 분극(polarization)시켜 압전성을 얻는데, 큐리 온도 이상으로 가열되면 이 분극이 풀려 압전성을 잃는다. 그래서 변환자를 고온으로 소독하지 않는다고 설명하며, 실제 세척·소독 방법은 제조사 매뉴얼과 기관 지침을 따른다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **압전 효과(piezoelectric effect, pee-AY-zo)**: 압력 ↔ 전압의 상호 변환. 정효과(direct) = 압력 → 전압(수신), 역효과(converse/reverse) = 전압 → 변형(송신).\n- **변환자(transducer)**: 한 형태의 에너지를 다른 형태로 바꾸는 장치. 초음파 탐촉자는 전기 ↔ 음향.\n- 대표 재료 **PZT(lead zirconate titanate, 지르콘산 티탄산 납)** 세라믹. 분극(poling)으로 압전성을 얻고, **큐리 온도(Curie temperature)** 이상에서 잃는다.\n- **공진 주파수(resonant frequency)**: 두께 = λ_소자/2 → f₀ = c_소자/(2t). 얇을수록 높은 주파수.\n- **정합층(matching layer)**: 두께 λ/4, 이상적 임피던스 √(Z_소자 × Z_조직). 젤은 공기층 제거.\n- **후면층(backing layer)**: 울림 감쇠 → 짧은 펄스, 넓은 대역폭, 낮은 Q, 좋은 축 분해능, 낮은 감도.\n- 변환자 관리는 SPI 시험 도메인 \"Manage Ultrasound Transducers\"(7 %)에 해당한다(Inteleos SPI Content Outline v24.1).\n\n## 2. 원리 (모델과 직관)\n### 2-1. 왜 압력이 전압이 되나\n압전 결정 안에는 양전하 중심과 음전하 중심이 살짝 어긋난 작은 쌍극자(dipole)들이 한 방향으로 정렬되어 있다(분극). 결정을 누르면 이 어긋남이 변해 표면에 전하가 나타나고(전압), 반대로 전압을 걸면 쌍극자가 전기력에 끌려 결정이 늘어나거나 줄어든다. 에너지 보존 관점에서 보면 같은 결합(전기-기계 결합)을 양방향으로 쓰는 것이다. 가열해 큐리 온도를 넘기면 열운동이 정렬을 흩뜨려 효과가 사라진다.\n\n### 2-2. 두께 공진: 결정 안의 정상파\n전기 펄스로 한 번 \"쳐진\" 소자는 앞뒤 면 사이를 오가는 음파의 정상파(standing wave)로 진동한다. 두 면이 모두 자유롭게 움직이는 조건에서 가장 낮은 공진은 두께가 반 파장일 때다(줄의 기본 진동과 같은 구조, 상세는 정상파: 줄과 관). 그래서 펄스파 변환자의 중심 주파수는 **두께와 소자 속 음속**이 정한다. 장비의 PRF나 출력 조절은 이 주파수를 바꾸지 않는다.\n\n### 2-3. 무엇이 무엇을 결정하나\n| 결과 | 결정하는 것 | 메모 |\n|---|---|---|\n| 펄스파 중심 주파수 f₀ | 소자 두께, 소자 음속 | f₀ = c/(2t) |\n| 연속파(CW) 주파수 | 구동 전기 신호 | 소자 공진에 맞춤 |\n| 펄스 길이·대역폭 | 후면층 감쇠 정도 | 감쇠 ↑ → 펄스 짧음, 대역폭 넓음 |\n| Q 인자 | f₀/대역폭 | 영상용은 낮음 |\n| 투과 효율 | 정합층, 젤 | Z 차이 완화 |\n| 감도 | 후면층(↓), 정합층(↑) | 감쇠는 감도와 trade-off |\n| 빔 모양·초점 | 소자 지름, 렌즈, 배열 지연 | 상세는 회절과 빔 |\n\n### 2-4. 정합층: 임피던스 계단\n압전 세라믹과 조직의 임피던스 차이가 크면 수직 입사 세기 반사율 R = ((Z₂ − Z₁)/(Z₂ + Z₁))²가 커서 대부분 반사된다(상세는 반사·투과와 음향 임피던스). 중간 값의 층을 넣어 계단을 나누고, 두께를 λ/4로 만들면 층 뒷면 반사파가 왕복 λ/2만큼 늦어 앞면 반사파와 상쇄된다. 카메라 렌즈의 반사 방지 코팅과 같은 원리다(상세는 빛의 회절·간섭·얇은 막). 여러 층을 쓰면 넓은 대역에서 정합이 좋아진다. 마지막 공기층은 젤이 없애야 한다 — 공기의 임피던스는 조직보다 훨씬 작아 거의 전부 반사되기 때문.\n\n### 2-5. 후면층: 종 대신 박수\n감쇠 없는 소자는 종처럼 오래 울려 펄스가 길다. 후면 재료가 진동을 흡수하면 박수처럼 짧게 끝난다. 짧은 펄스는 시간 영역에서 짧은 대신 주파수 영역에서 넓다(시간-주파수 trade-off). Lee & Roh(2017, Biomed Eng Lett, PMC6208471)는 후면 블록이 뒤로 가는 파를 흡수하도록 높은 감쇠를 가져야 하며 흔히 3–5 MRayl의 임피던스를 갖는다고 정리한다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 묻는 것: f₀, 두께, 정합층 두께, 정합층 Z, Q, 반사율\n② 소자 공진: t = λ_소자/2 = c_소자/(2 f₀)\n③ 정합층 두께: t_ml = λ_층/4 = c_층/(4 f₀)  (층 속 음속 사용!)\n④ 이상적 단일 정합층: Z_ml = √(Z_소자 × Z_조직)\n⑤ Q = f₀ / 대역폭\n⑥ 검산: 두께는 mm 이하인가, 얇을수록 고주파인가, 감쇠 ↑ → Q ↓ 인가\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nc_pzt = 4000.0   # m/s, 소자 음속 (예시 값)\nfor f_MHz in (2.5, 5.0, 7.5, 10.0):\n    t_mm = c_pzt / (2 * f_MHz * 1e6) * 1e3\n    print(f'{f_MHz:4.1f} MHz -> element thickness {t_mm:.3f} mm')\nt5 = c_pzt / (2 * 5e6)\nt10 = c_pzt / (2 * 10e6)\nassert abs(t10 / t5 - 0.5) < 1e-12   # 주파수 2배 -> 두께 절반\n~~~\n\n~~~python\nimport math\ndef refl(z1, z2):\n    return ((z2 - z1) / (z2 + z1)) ** 2\nZ_el, Z_tis = 30.0, 1.5   # MRayl (예시 값)\nZ_ml = math.sqrt(Z_el * Z_tis)\nprint(f'direct element->tissue reflection : {refl(Z_el, Z_tis)*100:.1f} %')\nprint(f'ideal matching layer Z            : {Z_ml:.2f} MRayl')\nprint(f'each step with layer              : {refl(Z_el, Z_ml)*100:.1f} % and {refl(Z_ml, Z_tis)*100:.1f} %')\n# 두 경계의 반사율이 같아지고, λ/4 두께면 두 반사파가 서로 상쇄되어 중심 주파수에서 이론상 반사가 거의 0\nassert refl(Z_el, Z_ml) < refl(Z_el, Z_tis) and math.isclose(refl(Z_el, Z_ml), refl(Z_ml, Z_tis))\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"두꺼운 소자 = 높은 주파수\"** — 반대다. f₀ = c/(2t), 두께에 반비례.\n- **\"PRF를 올리면 변환자 주파수도 올라간다\"** — PRF는 초당 펄스 수로 장비(영상 깊이)가 정하고, 펄스 안의 진동 주파수는 소자가 정한다.\n- **정합층을 λ/2로** — λ/2면 왕복 위상차가 한 파장이 되어 반사가 상쇄되지 않는다. λ/4이고, 파장은 **층 속** 음속으로 계산.\n- **\"후면층은 감도를 높인다\"** — 감쇠재는 에너지를 흡수하므로 감도는 떨어진다. 얻는 것은 짧은 펄스와 축 분해능.\n- **\"압전 소자는 소리를 전기로만 바꾼다\"** — 송신(역효과)과 수신(정효과)을 같은 소자가 번갈아 한다.\n- **고온 소독** — 큐리 온도 원리상 변환자는 열에 약하다. 소독 방법은 제조사 매뉴얼·기관 지침 확인.\n\n## 6. 초음파로 가는 다리\n- 이 주제 자체가 다리다. 펄스-에코 시간 계산(펄스-에코 원리와 시간 계산), 축 분해능 = SPL/2(분해능: 축·측·시간)이 모두 \"소자가 얼마나 짧고 어떤 주파수의 펄스를 만드나\"에서 출발한다.\n- 진동수 선택의 trade-off: 높은 주파수(얇은 소자)는 파장이 짧아 축 분해능이 좋지만 감쇠(근사 0.5 dB/cm/MHz)가 커서 깊이 들어가지 못한다.\n- 배열(array) 탐촉자는 작은 소자 여러 개를 시간 지연으로 구동해 빔을 조향·초점화한다. 소자 하나가 손상되면 해당 위치에 세로 줄 모양의 신호 누락이 생길 수 있다는 점도 원리로 설명 가능하다.\n\n> 메타인지 포인트: 변환자의 각 층(소자, 정합층, 후면층, 렌즈)마다 \"무엇을 결정하고 무엇과 trade-off인가\"를 한 줄씩 말해 보라. 특히 주파수를 정하는 것(두께)과 반복률을 정하는 것(장비, 깊이)을 섞지 않는지 점검하라.",
 "sum": "압전 효과는 압력과 전압을 서로 바꾸는 현상으로, 변환자는 역효과로 송신하고 정효과로 수신한다. 펄스파 중심 주파수는 소자 두께가 반 파장일 때의 공진으로 f₀ = c_소자/(2t)이며, λ/4 두께의 정합층(이상적 Z = √(Z₁Z₂))이 투과를 높이고 후면층이 울림을 줄여 짧은 펄스·넓은 대역폭(낮은 Q)과 좋은 축 분해능을 주는 대신 감도를 낮춘다. PZT는 큐리 온도 이상에서 분극을 잃으므로 열에 약하다.",
 "terms": [
  {
   "en": "piezoelectric effect (pee-AY-zo)",
   "ko": "압전 효과",
   "d": "압력 → 전압(direct, 수신), 전압 → 변형(converse/reverse, 송신)"
  },
  {
   "en": "transducer",
   "ko": "변환자",
   "d": "에너지 형태를 바꾸는 장치. 초음파 탐촉자(probe)는 전기 ↔ 음향"
  },
  {
   "en": "PZT (lead zirconate titanate)",
   "ko": "지르콘산 티탄산 납",
   "d": "대표적 압전 세라믹. 분극 처리로 압전성 획득"
  },
  {
   "en": "Curie temperature (Curie point)",
   "ko": "큐리 온도",
   "d": "이 온도 이상으로 가열하면 분극이 풀려 압전성 상실"
  },
  {
   "en": "resonant (operating) frequency",
   "ko": "공진(동작) 주파수",
   "d": "펄스파: f₀ = c_소자/(2 × thickness)"
  },
  {
   "en": "matching layer",
   "ko": "정합층",
   "d": "소자와 피부 사이 λ/4 두께 중간 임피던스층. 투과 증가"
  },
  {
   "en": "backing (damping) layer",
   "ko": "후면(감쇠)층",
   "d": "울림을 줄여 펄스를 짧게. 축 분해능 ↑, 감도 ↓"
  },
  {
   "en": "ringing",
   "ko": "울림",
   "d": "감쇠 없이 소자가 계속 진동하는 현상. 긴 펄스의 원인"
  },
  {
   "en": "bandwidth",
   "ko": "대역폭",
   "d": "펄스에 포함된 주파수 범위. 짧은 펄스일수록 넓음"
  },
  {
   "en": "quality factor (Q)",
   "ko": "Q 인자",
   "d": "Q = f₀/bandwidth. 영상용은 low-Q"
  },
  {
   "en": "sensitivity",
   "ko": "감도",
   "d": "약한 반향을 검출하는 능력. 후면 감쇠가 크면 감소"
  },
  {
   "en": "coupling gel",
   "ko": "결합 젤",
   "d": "탐촉자와 피부 사이 공기를 없애 반사를 줄임"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A PZT element (speed of sound in the element 4,000 m/s, example value) is 0.40 mm thick. Determine its resonant frequency for pulsed operation. Express your answer in MHz.",
   "steps": [
    "① 공진: t = λ/2 → f₀ = c/(2t)",
    "② t = 0.40 mm = 4.0×10⁻⁴ m",
    "③ f₀ = 4,000/(2 × 4.0×10⁻⁴) = 5.0×10⁶ Hz",
    "④ 답: 5.0 MHz (진단 범위 대략 2–15 MHz 안 ✓)"
   ],
   "ans": "5.0 MHz",
   "py": "c, t_m = 4000.0, 0.40e-3\nf0_MHz = c / (2 * t_m) / 1e6\nprint(f'f0 = {f0_MHz:.1f} MHz')\nassert abs(f0_MHz - 5.0) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "Using the same element material (4,000 m/s, example value), what thickness is needed for a 7.5 MHz transducer? Round to three significant figures and express in mm.",
   "steps": [
    "① t = c/(2f₀)",
    "② t = 4,000/(2 × 7.5×10⁶) = 2.667×10⁻⁴ m",
    "③ t = 0.267 mm",
    "④ 검산: 5.0 MHz의 0.40 mm보다 얇음 → 고주파일수록 얇다 ✓"
   ],
   "ans": "0.267 mm",
   "py": "t_mm = 4000.0 / (2 * 7.5e6) * 1e3\nprint(f't = {t_mm:.3f} mm')\nassert abs(t_mm - 0.267) < 0.0005 and t_mm < 0.40"
  },
  {
   "lvl": 3,
   "q": "If the element is made half as thick (same material), what happens to (a) the resonant frequency, (b) the wavelength in soft tissue, and (c) the axial resolution, assuming the same number of cycles per pulse?",
   "steps": [
    "① f₀ = c/(2t) → t/2 이면 f₀ × 2",
    "② 조직 속 λ = 1540/f → λ/2",
    "③ SPL = 주기 수 × λ → SPL/2",
    "④ 축 분해능 = SPL/2 → 값이 절반 (더 좋아짐)",
    "⑤ 단, 감쇠는 주파수에 비례해 커져 투과 깊이 감소"
   ],
   "ans": "(a) 2배 (b) 절반 (c) 분해능 값이 절반으로 줄어 더 좋아짐",
   "py": "c_el, t, cycles = 4000.0, 0.40e-3, 3\ndef axial_mm(thick):\n    f = c_el / (2 * thick)\n    lam = 1540 / f\n    return cycles * lam / 2 * 1e3, f\na1, f1 = axial_mm(t)\na2, f2 = axial_mm(t / 2)\nprint(f'f: {f1/1e6:.1f} -> {f2/1e6:.1f} MHz, axial: {a1:.3f} -> {a2:.3f} mm')\nassert abs(f2 / f1 - 2) < 1e-12 and abs(a2 / a1 - 0.5) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "정합층 재료의 음속이 2,500 m/s(예시 값)이고 변환자 중심 주파수가 5.0 MHz일 때, 정합층 두께를 mm 단위로 구하라.",
   "steps": [
    "① 정합층 두께 = 층 속 파장의 1/4",
    "② λ_층 = 2,500/(5.0×10⁶) = 5.0×10⁻⁴ m = 0.50 mm",
    "③ t = 0.50/4 = 0.125 mm",
    "④ 검산: 조직 음속(1540)을 쓰면 틀림 — 층 속 음속 사용 ✓"
   ],
   "ans": "0.125 mm",
   "py": "lam_mm = 2500.0 / 5.0e6 * 1e3\nt_mm = lam_mm / 4\nprint(f'lambda_layer = {lam_mm:.2f} mm, t = {t_mm:.3f} mm')\nassert abs(t_mm - 0.125) < 1e-12"
  },
  {
   "lvl": 3,
   "q": "압전 소자 Z = 30 MRayl, 조직 Z = 1.5 MRayl(둘 다 예시 값)이다. (a) 정합층 없이 수직 입사 세기 반사율을 % 두 자리 유효숫자로 구하라. (b) 이상적 단일 정합층의 임피던스를 구하라.",
   "steps": [
    "① R = ((Z₂ − Z₁)/(Z₂ + Z₁))²",
    "② (1.5 − 30)/(1.5 + 30) = −28.5/31.5 = −0.905",
    "③ R = 0.819 → 약 82 %",
    "④ Z_ml = √(30 × 1.5) = √45 = 6.7 MRayl",
    "⑤ 해석: 대부분 반사 → 정합층 없으면 송수신 효율 매우 낮음"
   ],
   "ans": "(a) 약 82 % (b) 약 6.7 MRayl",
   "py": "import math\nR = ((1.5 - 30) / (1.5 + 30)) ** 2\nZml = math.sqrt(30 * 1.5)\nprint(f'R = {R*100:.1f} %, Z_ml = {Zml:.2f} MRayl')\nassert round(R * 100) == 82 and abs(Zml - 6.7) < 0.05"
  },
  {
   "lvl": 1,
   "q": "A transducer has a center frequency of 5.0 MHz and a bandwidth of 2.5 MHz. Find its quality factor Q. Is this a low-Q or high-Q transducer, and is it better suited for imaging or continuous-wave Doppler?",
   "steps": [
    "① Q = f₀/bandwidth",
    "② Q = 5.0/2.5 = 2.0",
    "③ 작은 Q → 넓은 대역폭, 짧은 펄스",
    "④ 영상(imaging)에 적합"
   ],
   "ans": "Q = 2.0, low-Q, 영상용에 적합",
   "py": "Q = 5.0 / 2.5\nprint('Q =', Q)\nassert Q == 2.0"
  }
 ],
 "traps": [
  {
   "wrong": "더 높은 주파수의 탐촉자를 만들려면 압전 소자를 더 두껍게 해야 한다.",
   "why": "두께 공진은 두께가 반 파장일 때다. 두께가 클수록 파장이 길어져 주파수는 낮아진다.",
   "fix": "f₀ = c/(2t). 고주파 = 얇은 소자. 5 MHz에서 0.40 mm라면(예시 음속 4,000 m/s) 10 MHz는 0.20 mm.",
   "py": "for t_mm in (0.40, 0.20):\n    print(t_mm, 'mm ->', 4000 / (2 * t_mm * 1e-3) / 1e6, 'MHz')\nassert 4000 / (2 * 0.20e-3) == 2 * 4000 / (2 * 0.40e-3)"
  },
  {
   "wrong": "정합층 두께 = 조직 속 파장(1540 m/s 기준)의 1/4 이다.",
   "why": "상쇄 조건은 층 안에서 왕복하는 경로로 정해지므로 층 재료 속의 파장을 써야 한다.",
   "fix": "t = c_층/(4 f₀). 예: 2,500 m/s, 5.0 MHz → 0.125 mm (조직 음속을 쓰면 0.077 mm로 틀림).",
   "py": "right = 2500 / 5e6 / 4 * 1e3\nwrong = 1540 / 5e6 / 4 * 1e3\nprint(round(right, 3), round(wrong, 3))\nassert abs(right - 0.125) < 1e-12"
  },
  {
   "wrong": "후면층의 감쇠를 키우면 펄스가 짧아질 뿐 아니라 감도도 함께 좋아진다.",
   "why": "감쇠재는 진동 에너지를 흡수하므로 같은 전기 입력에서 송수신 신호가 약해진다.",
   "fix": "감쇠 ↑ → 펄스 짧음, 대역폭 넓음, Q 낮음, 축 분해능 좋음, **감도 낮음**. trade-off로 기억."
  },
  {
   "wrong": "PRF를 4 kHz에서 8 kHz로 올리면 송신 펄스의 주파수도 2배가 된다.",
   "why": "PRF는 1초에 펄스를 몇 번 보내는지(장비·영상 깊이가 결정), 송신 주파수는 펄스 안의 진동수(소자 두께가 결정)다.",
   "fix": "두 양은 독립. PRF는 kHz 단위, 송신 주파수는 MHz 단위라는 크기 차이로도 구분."
  }
 ],
 "essay": {
  "q": "압전 효과의 원리와 초음파 변환자의 구조(압전 소자, 정합층, 후면층)를 설명하고, 각 구성 요소가 주파수·투과 효율·축 분해능·감도에 미치는 영향을 trade-off 중심으로 서술하라.",
  "intro": "초음파 변환자는 압전 효과를 이용해 전기 에너지와 음향 에너지를 서로 바꾸는 장치로, 같은 소자가 송신과 수신을 번갈아 수행한다.",
  "body": [
   "압전 결정은 정렬된 전기 쌍극자를 가져, 압력을 받으면 전압을 만들고(정효과, 수신) 전압을 받으면 변형된다(역효과, 송신). PZT 세라믹은 분극으로 이 성질을 얻으며 큐리 온도 이상에서 잃는다.",
   "펄스파 변환자의 중심 주파수는 소자 두께가 반 파장인 공진 조건 f₀ = c_소자/(2t)로 정해지므로 얇을수록 높은 주파수가 된다. PRF는 이와 무관하게 장비가 정한다.",
   "압전 세라믹과 조직의 임피던스 차이가 커서 대부분 반사되므로, 층 속 파장의 1/4 두께와 중간 임피던스(이상적으로 √(Z₁Z₂))를 갖는 정합층과 결합 젤로 투과를 높인다.",
   "후면층은 울림을 감쇠시켜 펄스를 짧게 하고 대역폭을 넓혀(낮은 Q) 축 분해능을 높이지만, 에너지를 흡수해 감도를 낮춘다.",
   "높은 주파수는 짧은 파장으로 분해능이 좋지만 감쇠가 커서 투과 깊이가 줄어든다는 trade-off도 함께 고려해야 한다."
  ],
  "concl": "결국 변환자 설계는 두께로 주파수를, 정합층으로 효율을, 후면층으로 펄스 길이를 정하며, 분해능·감도·깊이 사이의 균형을 맞추는 일이다.",
  "kw": [
   "piezoelectric",
   "converse",
   "thickness",
   "matching layer",
   "λ/4",
   "backing",
   "bandwidth",
   "sensitivity"
  ]
 },
 "rel": [
  "wv-reflection-impedance",
  "ea-pulse-echo-timing",
  "ea-resolution"
 ],
 "runs": [
  "2.5 MHz -> element thickness 0.800 mm\n 5.0 MHz -> element thickness 0.400 mm\n 7.5 MHz -> element thickness 0.267 mm\n10.0 MHz -> element thickness 0.200 mm",
  "direct element->tissue reflection : 81.9 %\nideal matching layer Z            : 6.71 MRayl\neach step with layer              : 40.3 % and 40.3 %"
 ]
}
);
