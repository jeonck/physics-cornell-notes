/* 일반물리 코넬 노트 데이터 (ea6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ea-aliasing-nyquist",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "앨리어싱과 나이퀴스트 한계",
 "kw": [
  "aliasing",
  "Nyquist limit",
  "sampling",
  "pulsed-wave Doppler",
  "scale (PRF)",
  "baseline shift",
  "continuous-wave Doppler",
  "wagon-wheel effect"
 ],
 "cues": [
  [
   "펄스 도플러(PW Doppler)에서 \"표본화(sampling)\"는 무엇이 하며, 표본화율은 얼마인가?",
   "PW 도플러는 표본 부피(sample volume) 깊이에서 펄스 하나당 한 번씩 신호를 표본화한다. 그래서 표본화율이 곧 PRF다. 연속 신호를 띄엄띄엄 보는 것이므로 너무 빠르게 변하는 신호는 제대로 읽지 못한다."
  ],
  [
   "Nyquist limit가 PRF/2인 이유를 직관적으로 설명하라.",
   "한 주기의 진동을 올바르게 식별하려면 한 주기에 최소 두 번(마루와 골) 넘게 표본을 찍어야 한다. 표본화율이 PRF이면 식별 가능한 최대 주파수는 PRF/2이고, 이를 넘는 도플러 편이는 낮은 주파수나 반대 방향으로 잘못 읽힌다(aliasing)."
  ],
  [
   "앨리어싱이 보이면 어떤 순서로 해결을 시도하는가? 각 방법이 무엇을 바꾸는지와 함께 판단하라.",
   "먼저 scale(PRF)을 높여 Nyquist limit를 올리고, 표시 범위만 문제면 baseline shift로 한쪽 범위를 넓힌다. PRF가 깊이 때문에 막히면 더 얕은 창이나 표본 부피를 택하거나 낮은 주파수 변환자로 도플러 편이 자체를 줄인다. 그래도 안 되면 표본화를 하지 않는 CW 도플러로 바꾼다(대신 깊이 정보를 잃음)."
  ],
  [
   "baseline shift는 Nyquist limit를 실제로 올리는가?",
   "아니다. 전체 표시 폭(−PRF/2 ~ +PRF/2, 즉 PRF)은 그대로이고 기준선 위치만 옮겨 한 방향 범위를 넓히고 반대 방향을 줄인다. 한 방향 흐름이 한쪽 끝을 넘을 때는 해결이 되지만, 표시 폭 PRF 자체를 넘는 편이는 해결하지 못한다."
  ],
  [
   "변환자 주파수를 낮추면 앨리어싱이 줄어드는 이유를 도플러 방정식으로 설명하라.",
   "Δf = 2f₀v cosθ/c이므로 같은 혈류 속도에서 도플러 편이는 송신 주파수 f₀에 비례한다. f₀를 절반으로 낮추면 Δf도 절반이 되어 같은 Nyquist limit 아래에 들어오기 쉽다. 측정 가능한 최대 속도 v_max = c·PRF/(4f₀cosθ)도 2배가 된다."
  ],
  [
   "CW 도플러가 앨리어싱을 일으키지 않는 이유와, 그 대가는 무엇인가?",
   "CW 도플러는 송신·수신 소자가 따로 연속으로 작동해 신호를 펄스로 표본화하지 않으므로 Nyquist limit가 없다. 대신 빔이 지나는 모든 깊이의 신호가 섞여 어느 깊이에서 온 흐름인지 알 수 없다(range ambiguity)."
  ]
 ],
 "notes": "## 1. 한눈에\n- **앨리어싱(aliasing)**: 신호를 너무 드물게 표본화해서 높은 주파수가 **낮은 주파수나 반대 방향**으로 잘못 보이는 현상.\n- **표본화 정리(sampling theorem)**: 주파수 f인 신호를 올바르게 식별하려면 표본화율이 **2f보다 커야** 한다.\n- PW 도플러는 펄스마다 한 번 표본화 → 표본화율 = **PRF** → **Nyquist limit = PRF/2**.\n- 도플러 편이 Δf = 2f₀v cosθ/c 가 PRF/2를 넘으면 스펙트럼 꼭대기가 잘려 반대쪽(기준선 아래)에서 나타난다(wrap-around). 컬러 도플러에서는 빨강↔파랑이 중간 색을 거치지 않고 바뀌어 보인다.\n- 앨리어싱 없이 잴 수 있는 최대 속도: **v_max = c·PRF/(4f₀ cosθ)**.\n- 일상 예: 영화 속 바퀴가 거꾸로 도는 **마차 바퀴 효과(wagon-wheel effect)** — 카메라 프레임률이 표본화율.\n\n## 2. 원리 (모델과 직관)\n### 왜 두 번인가\n시계 초침을 1분에 한 번만 사진 찍으면 초침은 늘 같은 자리에 있어 멈춘 것처럼 보인다. 1분에 0.9바퀴 도는 바퀴를 1분마다 찍으면 매번 0.1바퀴 뒤로 간 것처럼 보인다. 한 주기 안에서 최소 두 번(마루·골)은 넘게 찍어야 \"앞으로 얼마나 돌았나\"를 모호함 없이 정할 수 있다. 그래서 표본화율 f_s로 식별할 수 있는 범위는 −f_s/2 ~ +f_s/2이고, 밖의 주파수는 f_s의 정수배만큼 접혀(fold) 이 범위 안으로 들어온다.\n\n### 왜 PW 도플러에서 PRF가 표본화율인가\nPW 도플러는 원하는 깊이(표본 부피)의 신호만 고르기 위해 펄스를 보내고 정해진 시간에만 듣는다(range gating). 펄스 하나당 표본 하나이므로 표본화율 = PRF. 그런데 PRF 상한은 깊이가 정한다(PRF_max = c/(2d)). 그래서 **깊은 곳의 빠른 흐름**이 앨리어싱의 전형적인 조건이다.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 앨리어싱에 미치는 영향 |\n|---|---|---|\n| 도플러 편이 Δf | f₀, 혈류 속도 v, 각도 θ | 클수록 앨리어싱 쉬움 |\n| Nyquist limit | PRF (scale) | 클수록 앨리어싱 어려움 |\n| PRF 상한 | 표본 부피 깊이 | 깊을수록 PRF 낮아짐 |\n| 표시 위치 | baseline 위치 | 실제 한계는 그대로, 한 방향 범위만 이동 |\n\n### 해결책 지도\n| 방법 | 바꾸는 것 | 효과 | 대가·한계 |\n|---|---|---|---|\n| scale(PRF) 올리기 | Nyquist limit ↑ | 가장 직접적 | 깊이가 PRF 상한을 정함 |\n| baseline shift | 표시 범위 이동 | 한 방향 범위 최대 PRF까지 | 반대 방향 범위 감소 |\n| 낮은 f₀ 변환자 | Δf ↓ | v_max ↑ | 분해능·감도 변화 |\n| 얕은 창(window)·표본 부피 | PRF 상한 ↑ | Nyquist ↑ | 해부학적으로 가능해야 |\n| 각도 θ 키우기 | cosθ ↓ → Δf ↓ | 편이 감소 | 각도 보정 오차에 민감해짐 |\n| CW 도플러 | 표본화 없음 | 앨리어싱 없음 | 깊이 정보 없음(range ambiguity) |\n\n## 3. 문제 푸는 절차\n~~~text\n① Nyquist limit = PRF/2 계산 (kHz ↔ Hz 통일)\n② Δf = 2f₀v cosθ/c 계산 (cos는 도(degree) 모드!)\n③ |Δf| > PRF/2 → 앨리어싱 발생\n④ 해결: v_max = c·PRF/(4f₀cosθ) 로 어떤 변수를 얼마나 바꿔야 하는지 역산\n⑤ 검산: f₀ 1/2 → v_max 2배, PRF 2배 → v_max 2배\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\n# 접힘(folding): 표본화율 fs로 본 겉보기 주파수\ndef apparent(f, fs, low=None):\n    if low is None:\n        low = -fs / 2          # 기준선 가운데\n    return (f - low) % fs + low\n\nprf = 5000.0\nfor f in (1000, 2400, 3000, 4500):\n    print(f'true {f:5.0f} Hz -> shown {apparent(f, prf):7.1f} Hz')\nassert apparent(3000, prf) == -2000          # 위로 넘치면 아래로 접힘\nassert apparent(3000, prf, low=-1000) == 3000  # baseline shift로 해결\nassert apparent(23, 24) == -1                  # 마차 바퀴: 23 rev/s를 24 fps로\n~~~\n\n~~~python\nimport math\ndef v_max(prf, f0, theta_deg, c=1540.0):\n    return c * prf / (4 * f0 * math.cos(math.radians(theta_deg)))\n\nbase = v_max(6000, 5e6, 60)\nprint(f'PRF 6 kHz, 5 MHz, 60 deg: v_max = {base:.3f} m/s')\nprint(f'2.5 MHz로 낮추면: {v_max(6000, 2.5e6, 60):.3f} m/s')\nassert math.isclose(v_max(6000, 2.5e6, 60) / base, 2)\nassert math.isclose(v_max(12000, 5e6, 60) / base, 2)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **Nyquist limit = PRF**: 2로 나누는 것을 잊는 실수. 한 주기에 두 표본이 필요하기 때문에 PRF/2.\n- **baseline shift가 PRF를 올린다**: 표시 위치만 바꾼다. 전체 폭 PRF를 넘는 편이는 그대로 앨리어싱.\n- **고주파 변환자로 바꾸면 해결**: 반대다. f₀ ↑ → Δf ↑ → 앨리어싱 악화.\n- **컬러가 빨강에서 파랑으로 바뀌면 무조건 역류**: 진짜 역류는 경계에 검은(0 속도) 띠가 끼는 경우가 많고, 앨리어싱은 밝은 빨강·노랑에서 밝은 파랑·청록으로 바로 넘어간다. scale을 올려 사라지면 앨리어싱 쪽.\n- **CW도 빠르면 앨리어싱**: CW는 표본화하지 않아 Nyquist limit가 없다. 대신 깊이를 모른다.\n- **각도를 90°로 하면 앨리어싱이 사라지니 좋다**: cos 90° = 0이라 편이 자체가 0 → 흐름을 측정할 수 없다. 상세는 \"초음파 도플러 방정식과 각도\".\n\n## 6. 초음파로 가는 다리\n- 이 주제는 PHYS 1410의 파동·도플러(SLO ⑧)와 \"펄스-에코 원리와 시간 계산\"의 PRF가 만나는 곳이다. SPI에서 Apply Doppler Concepts는 34%로 가장 큰 도메인이며, PRF·aliasing·Doppler angle이 세부 항목에 들어 있다.\n- 디지털 신호처리(오디오 샘플링, 모니터링 시스템의 scrape 간격)에서도 같은 원리가 쓰인다. 엔지니어라면 \"표본화 간격보다 빠른 변화는 보이지 않거나 왜곡된다\"는 감각이 이미 있을 것이다.\n\n> 메타인지 포인트: \"앨리어싱 해결책 5가지\"를 외운 목록으로 갖고 있으면 시험에서 어떤 것이 왜 통하는지 헷갈린다. 각 해결책이 Δf(분자)를 줄이는지, Nyquist limit(분모 쪽)를 올리는지, 표시만 바꾸는지로 분류할 수 있는지 점검하라. 분류가 바로 되면 처음 보는 선택지도 판단할 수 있다.",
 "sum": "PW 도플러는 펄스마다 한 번 표본화하므로 표본화율이 PRF이고, 식별 가능한 최대 도플러 편이는 Nyquist limit = PRF/2다. 편이가 이를 넘으면 반대 방향으로 접혀 보이는 앨리어싱이 생기며, scale(PRF) 증가, baseline shift(표시만 이동), 낮은 송신 주파수, 얕은 표본 부피, CW 도플러(대신 깊이 정보 상실)로 대처한다. 최대 측정 속도는 v_max = c·PRF/(4f₀cosθ)다.",
 "terms": [
  {
   "en": "aliasing",
   "ko": "앨리어싱",
   "d": "표본화가 너무 드물어 높은 주파수가 낮은 주파수·반대 방향으로 보임. AY-lee-uh-sing"
  },
  {
   "en": "Nyquist limit",
   "ko": "나이퀴스트 한계",
   "d": "= PRF/2. PW 도플러에서 앨리어싱 없이 표시 가능한 최대 도플러 편이. NY-kwist"
  },
  {
   "en": "sampling rate",
   "ko": "표본화율",
   "d": "초당 표본 수. PW 도플러에서는 PRF와 같음"
  },
  {
   "en": "pulsed-wave (PW) Doppler",
   "ko": "펄스파 도플러",
   "d": "한 소자가 송수신, range gating으로 특정 깊이 측정. 앨리어싱 가능"
  },
  {
   "en": "continuous-wave (CW) Doppler",
   "ko": "연속파 도플러",
   "d": "송신·수신 소자 분리, 연속 작동. 앨리어싱 없음, 깊이 정보 없음"
  },
  {
   "en": "sample volume (range gate)",
   "ko": "표본 부피(거리 게이트)",
   "d": "도플러 신호를 얻는 깊이 위치. 깊을수록 PRF 상한 낮아짐"
  },
  {
   "en": "scale",
   "ko": "스케일(속도 범위)",
   "d": "장비에서 PRF를 바꾸는 조절. scale ↑ = PRF ↑ = Nyquist ↑"
  },
  {
   "en": "baseline shift",
   "ko": "기준선 이동",
   "d": "0 속도선 위치 이동. 한 방향 표시 범위만 넓힘"
  },
  {
   "en": "wrap-around",
   "ko": "접힘(감김)",
   "d": "스펙트럼 꼭대기가 잘려 기준선 반대쪽에 나타나는 모양"
  },
  {
   "en": "wagon-wheel effect",
   "ko": "마차 바퀴 효과",
   "d": "영상 프레임률이 회전보다 느려 바퀴가 느리게·거꾸로 도는 듯 보이는 앨리어싱"
  },
  {
   "en": "high PRF Doppler",
   "ko": "고PRF 도플러",
   "d": "여러 표본 부피를 동시에 두어 PRF를 높이는 방식. 깊이 모호성 대가"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A pulsed-wave Doppler system operates at a PRF of 4.0 kHz. What is the Nyquist limit? Will a Doppler shift of 2.6 kHz alias?",
   "steps": [
    "① Nyquist limit = PRF/2 = 4.0 kHz/2 = 2.0 kHz",
    "② 2.6 kHz > 2.0 kHz",
    "③ → 앨리어싱 발생"
   ],
   "ans": "Nyquist limit 2.0 kHz; 2.6 kHz는 앨리어싱 발생",
   "py": "prf_khz = 4.0\nnyq = prf_khz / 2\nshift = 2.6\nprint(f'Nyquist = {nyq} kHz, aliasing = {shift > nyq}')\nassert nyq == 2.0 and shift > nyq"
  },
  {
   "lvl": 2,
   "q": "A 5.0 MHz pulsed Doppler beam insonates blood flow at a Doppler angle of 60° with a PRF of 6.0 kHz. Assuming c = 1540 m/s, determine the maximum flow velocity that can be measured without aliasing. Round to two significant figures.",
   "steps": [
    "① Nyquist: Δf_max = PRF/2 = 3,000 Hz",
    "② Δf = 2f₀v cosθ/c → v = c·Δf/(2f₀ cosθ)",
    "③ v_max = 1540 × 3,000 / (2 × 5.0×10⁶ × 0.500)",
    "④ = 4.62×10⁶ / 5.0×10⁶ = 0.924 m/s",
    "⑤ 반올림: 0.92 m/s"
   ],
   "ans": "약 0.92 m/s",
   "py": "import math\nc, prf, f0, th = 1540.0, 6000.0, 5.0e6, 60\nv = c * (prf / 2) / (2 * f0 * math.cos(math.radians(th)))\nprint(f'v_max = {v:.3f} m/s')\nassert abs(round(v, 2) - 0.92) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "If the transmitted frequency is reduced from 5.0 MHz to 2.5 MHz while PRF and Doppler angle stay the same, what happens to (a) the Doppler shift for a given velocity and (b) the maximum velocity measurable without aliasing?",
   "steps": [
    "① Δf = 2f₀v cosθ/c ∝ f₀ → f₀ 1/2이면 Δf 1/2",
    "② Nyquist limit(PRF/2)는 그대로",
    "③ v_max = c·PRF/(4f₀cosθ) ∝ 1/f₀ → 2배"
   ],
   "ans": "(a) 도플러 편이 절반 (b) 최대 측정 속도 2배",
   "py": "import math\ndef shift(f0, v=1.0, th=60, c=1540.0):\n    return 2 * f0 * v * math.cos(math.radians(th)) / c\ndef vmax(f0, prf=6000.0, th=60, c=1540.0):\n    return c * prf / (4 * f0 * math.cos(math.radians(th)))\nr1 = shift(2.5e6) / shift(5e6)\nr2 = vmax(2.5e6) / vmax(5e6)\nprint(round(r1, 6), round(r2, 6))\nassert math.isclose(r1, 0.5) and math.isclose(r2, 2.0)"
  },
  {
   "lvl": 2,
   "q": "PRF가 5.0 kHz이고 기준선이 가운데 있을 때, 실제 도플러 편이 +3.0 kHz는 스펙트럼에서 몇 kHz로 보이는가? 기준선을 내려 표시 범위를 −1.0 ~ +4.0 kHz로 바꾸면 어떻게 되는가?",
   "steps": [
    "① 표시 범위: −2.5 ~ +2.5 kHz (폭 = PRF = 5.0 kHz)",
    "② +3.0은 +2.5를 0.5 넘음 → 폭 5.0만큼 접혀 3.0 − 5.0 = −2.0 kHz로 표시",
    "③ baseline shift 후 범위 −1.0 ~ +4.0 → +3.0이 범위 안 → 올바르게 +3.0 kHz",
    "④ 폭(PRF)은 여전히 5.0 kHz — 표시 위치만 이동"
   ],
   "ans": "처음에는 −2.0 kHz(반대 방향)로 보임; 기준선 이동 후 +3.0 kHz로 정상 표시",
   "py": "def shown(f, fs, low):\n    return (f - low) % fs + low\na = shown(3.0, 5.0, -2.5)\nb = shown(3.0, 5.0, -1.0)\nprint(f'center baseline: {a:+.1f} kHz, shifted: {b:+.1f} kHz')\nassert abs(a + 2.0) < 1e-9 and abs(b - 3.0) < 1e-9"
  },
  {
   "lvl": 3,
   "q": "깊이 8.0 cm의 협착 제트(예시 속도 2.5 m/s)를 4.0 MHz PW 도플러, 각도 60°로 측정하려 한다(c = 1540 m/s). (a) 이 깊이에서 가능한 최대 PRF와 Nyquist limit (b) 예상 도플러 편이와 앨리어싱 여부 (c) 2.0 MHz로 바꾸면 해결되는가?",
   "steps": [
    "① PRF_max = c/(2d) = 1540/(2 × 0.080) = 9,625 Hz → Nyquist = 4,813 Hz",
    "② Δf = 2 × 4.0×10⁶ × 2.5 × 0.500 / 1540 = 6,494 Hz",
    "③ 6,494 > 4,813 → 앨리어싱",
    "④ 4 MHz의 v_max = 1540 × 9,625/(4 × 4.0×10⁶ × 0.5) = 1.85 m/s < 2.5 m/s",
    "⑤ 2.0 MHz: Δf = 3,247 Hz < 4,813 Hz → 해결",
    "⑥ 대안: CW 도플러(깊이 정보 포기)"
   ],
   "ans": "(a) 약 9.6 kHz, Nyquist 약 4.8 kHz (b) 약 6.5 kHz → 앨리어싱 (c) 2.0 MHz면 약 3.2 kHz로 해결",
   "py": "import math\nc, d, v, th = 1540.0, 0.080, 2.5, 60\nprf = c / (2 * d)\nnyq = prf / 2\ndef df(f0):\n    return 2 * f0 * v * math.cos(math.radians(th)) / c\nprint(f'PRF {prf:.0f} Hz, Nyquist {nyq:.0f} Hz, 4 MHz {df(4e6):.0f} Hz, 2 MHz {df(2e6):.0f} Hz')\nassert df(4e6) > nyq and df(2e6) < nyq\nassert abs(c * prf / (4 * 4e6 * 0.5) - 1.85) < 0.01"
  },
  {
   "lvl": 1,
   "q": "A movie camera records at 24 frames per second. A single-spoke wheel spins at 23 revolutions per second. How does the wheel appear to rotate in the movie?",
   "steps": [
    "① 표본화율 24 fps → 식별 범위 −12 ~ +12 rev/s",
    "② 23 rev/s는 범위 밖 → 24만큼 접힘: 23 − 24 = −1 rev/s",
    "③ 초당 1바퀴 거꾸로 천천히 도는 것처럼 보임"
   ],
   "ans": "초당 약 1바퀴로 거꾸로(반대 방향) 도는 것처럼 보임",
   "py": "fs = 24\nf = 23\nshown = (f + fs / 2) % fs - fs / 2\nprint(f'apparent = {shown} rev/s')\nassert shown == -1"
  }
 ],
 "traps": [
  {
   "wrong": "PRF가 8 kHz이므로 8 kHz 미만의 도플러 편이는 모두 앨리어싱 없이 표시된다.",
   "why": "한 주기에 두 번 넘게 표본을 찍어야 하므로 표본화율의 절반까지만 식별된다.",
   "fix": "Nyquist limit = PRF/2 = 4 kHz. 4 kHz를 넘는 편이는 앨리어싱"
  },
  {
   "wrong": "앨리어싱이 생겨서 baseline을 끝까지 내렸다. 이제 Nyquist limit가 PRF로 올라갔으니 어떤 속도도 잴 수 있다.",
   "why": "baseline shift는 표시 범위의 위치만 옮긴다. 한 방향 범위는 최대 PRF까지 넓어지지만, 전체 폭은 PRF로 그대로이고 그 이상의 편이는 여전히 접힌다.",
   "fix": "baseline shift는 한 방향 흐름에 대한 표시 보정. 근본적으로는 PRF ↑, f₀ ↓, 얕은 창, CW 도플러",
   "py": "def shown(f, fs, low):\n    return (f - low) % fs + low\nprint(shown(4.5, 5.0, 0.0), shown(5.5, 5.0, 0.0))\nassert shown(4.5, 5.0, 0.0) == 4.5\nassert abs(shown(5.5, 5.0, 0.0) - 0.5) < 1e-9"
  },
  {
   "wrong": "앨리어싱이 생기니 고주파 변환자(7.5 MHz)로 바꿔 해상도를 높이면 해결된다.",
   "why": "도플러 편이는 송신 주파수에 비례한다. 주파수를 높이면 같은 속도에서 편이가 커져 Nyquist limit를 더 쉽게 넘는다.",
   "fix": "낮은 주파수 변환자로 바꿔야 Δf가 작아진다(f₀ 1/2 → v_max 2배)"
  },
  {
   "wrong": "CW 도플러도 결국 표본을 찍으므로 빠른 대동맥 협착 제트에서는 앨리어싱이 생긴다.",
   "why": "CW는 송신과 수신을 서로 다른 소자로 동시에 계속하므로 펄스 표본화가 없고 Nyquist limit가 존재하지 않는다.",
   "fix": "CW: 앨리어싱 없음, 대신 빔 경로 전체의 신호가 섞여 깊이를 특정할 수 없음(range ambiguity)"
  }
 ],
 "essay": {
  "q": "펄스 도플러에서 앨리어싱이 생기는 원리를 표본화 정리와 Nyquist limit로 설명하고, 해결 방법들을 \"도플러 편이를 줄이는 방법 / 한계를 올리는 방법 / 표시만 바꾸는 방법 / 표본화를 없애는 방법\"으로 분류해 논하라.",
  "intro": "PW 도플러는 표본 부피의 신호를 펄스마다 한 번씩 표본화하므로 표본화율이 PRF이고, 식별 가능한 최대 도플러 편이는 Nyquist limit = PRF/2다.",
  "body": [
   "표본화 정리에 따르면 한 주기에 두 번 넘게 표본을 찍어야 주파수를 모호함 없이 정할 수 있으므로, Δf = 2f₀v cosθ/c가 PRF/2를 넘으면 반대 방향의 낮은 주파수로 접혀 보인다.",
   "도플러 편이를 줄이는 방법은 낮은 송신 주파수 사용과 각도 조절이다. 단, 각도를 키우면 각도 보정 오차에 민감해지고 90°에서는 편이가 0이 된다.",
   "한계를 올리는 방법은 scale(PRF)을 높이는 것이며, PRF 상한은 깊이가 정하므로 얕은 창이나 표본 부피를 선택하는 것도 같은 범주다.",
   "baseline shift는 표시 범위만 옮겨 한 방향 범위를 넓히는 것이고, CW 도플러는 표본화를 하지 않아 앨리어싱이 없지만 깊이 정보를 잃는다."
  ],
  "concl": "앨리어싱 대처는 각 방법이 도플러 방정식과 Nyquist 조건의 어느 항을 바꾸는지로 판단해야 하며, 깊이와 속도에 맞는 조합을 고르는 것이 핵심이다.",
  "kw": [
   "Nyquist",
   "PRF/2",
   "sampling",
   "scale",
   "baseline",
   "CW",
   "frequency",
   "depth"
  ]
 },
 "rel": [
  "wv-doppler-ultrasound",
  "ea-pulse-echo-timing",
  "wv-doppler-effect"
 ],
 "runs": [
  "true  1000 Hz -> shown  1000.0 Hz\ntrue  2400 Hz -> shown  2400.0 Hz\ntrue  3000 Hz -> shown -2000.0 Hz\ntrue  4500 Hz -> shown  -500.0 Hz",
  "PRF 6 kHz, 5 MHz, 60 deg: v_max = 0.924 m/s\n2.5 MHz로 낮추면: 1.848 m/s"
 ]
},
{
 "id": "ea-bioeffects-safety",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "생물학적 효과와 ALARA",
 "kw": [
  "bioeffects",
  "thermal index",
  "mechanical index",
  "cavitation",
  "ALARA",
  "dwell time",
  "acoustic output",
  "derating"
 ],
 "cues": [
  [
   "초음파의 생물학적 효과(bioeffects) 두 가지 메커니즘은 무엇이며 각각 어떤 물리량과 가장 관련 있는가?",
   "열적 효과(thermal)는 흡수된 음향 에너지가 열로 바뀌는 것으로 시간 평균 세기·출력, 노출 시간, 흡수(주파수·뼈)와 관련된다. 기계적 효과(mechanical)는 압력 변화가 조직·기체 방울에 직접 힘을 주는 것으로 최대 희박 압력(peak rarefactional pressure)과 낮은 주파수, 기체의 존재와 관련된다."
  ],
  [
   "Mechanical Index(MI)의 정의를 말하고, 같은 압력에서 주파수를 낮추면 MI가 왜 커지는가?",
   "MI는 감쇠 보정(derated)된 최대 희박 압력(MPa)을 중심 주파수(MHz)의 제곱근으로 나눈 값이다(FDA 가이던스 정의). 낮은 주파수에서는 희박 반주기가 길어 기체 방울이 더 크게 부풀 시간이 있어 공동현상이 쉬워지므로, 식에서 √f가 분모에 있다."
  ],
  [
   "Thermal Index(TI)는 무엇의 비율이며, TI 값이 \"실제 온도 상승\"과 같지 않은 이유는?",
   "TI는 전체 음향 출력을 정해진 가정에서 조직 온도를 1 °C 올리는 데 필요한 출력으로 나눈 비율이다(FDA 가이던스 정의). 조직 종류, 관류(blood perfusion), 뼈 위치 같은 실제 조건이 가정과 다르므로 TI는 상대적인 위험 지표이지 정확한 온도계가 아니다."
  ],
  [
   "공동현상(cavitation)의 두 종류를 구분하고, 어떤 조직·상황에서 더 신경 써야 하나?",
   "안정 공동현상(stable cavitation)은 기체 방울이 터지지 않고 진동하는 것이고, 관성(일시) 공동현상(inertial/transient cavitation)은 방울이 급격히 붕괴하며 국소적으로 강한 압력·온도를 만드는 것이다. 기체가 있는 폐·장(bowel)이나 조영제(contrast agent) 미세기포가 있을 때 더 관련이 크다."
  ],
  [
   "ALARA를 실천할 때 영상이 어두우면 출력(output)과 수신 이득(receiver gain) 중 무엇을 먼저 올리는가? 근거는?",
   "수신 이득을 먼저 올린다. 이득은 돌아온 신호를 장비 안에서 증폭하는 것이라 환자 노출을 바꾸지 않지만, 출력은 송신 세기 자체를 올려 노출을 늘린다. 진단에 필요한 영상을 얻는 가장 낮은 출력이 ALARA의 뜻이다."
  ],
  [
   "FDA 가이던스의 음향 출력 상한(예: 일반 용도 ISPTA.3 720 mW/cm²)은 \"이 값 아래면 안전한 용량\"이라는 뜻인가? (판단)",
   "아니다. 이는 FDA가 진단 초음파 장비 시판 허가 심사에 쓰는 장비 출력 상한이며, 임상 노출 판단은 TI·MI 표시와 ALARA로 한다. 안구용은 더 낮은 상한이 따로 있다. 실제 운용은 장비 매뉴얼과 기관 지침을 따른다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 진단 초음파는 **비전리(non-ionizing)** 에너지다. X선처럼 원자를 이온화하지 않지만, 에너지를 전달하므로 **열적(thermal)·기계적(mechanical) 생물학적 효과(bioeffects)**의 가능성이 있다.\n- **열적 효과**: 흡수 → 열. 출력·시간 평균 세기, 노출 시간(dwell time), 주파수(흡수 ↑), 뼈(흡수 큼)가 키운다. 표시 지표 **TI(Thermal Index)**.\n- **기계적 효과**: 압력 진동이 기체 방울·조직에 직접 작용, 대표가 **공동현상(cavitation)**. 최대 희박 압력이 크고 주파수가 낮을수록 커진다. 표시 지표 **MI(Mechanical Index)**.\n- **ALARA(As Low As Reasonably Achievable)**: 진단에 필요한 정보를 얻는 범위에서 노출을 가능한 한 낮게. AIUM 공식 성명은 출력 조절, 한 곳에 머무는 시간(dwell time), 전체 검사 시간, TI·MI 감시를 강조한다.\n- AIUM 성명(Prudent Clinical Use and Safety of Diagnostic Ultrasound, 2024 개정)은 조영제를 쓰지 않을 때 현재 진단 장비로 인한 독립적으로 확인된 인체 부작용 보고는 없다고 하면서도, 동물 연구에서 생물학적 효과(예: 신생 동물 폐의 국소 모세혈관 출혈)가 관찰되었으므로 신중한 사용을 권한다.\n\n## 2. 원리 (모델과 직관)\n### 열적 효과: \"에너지 수지\"\n흡수된 음향 출력은 열이 되고, 혈류(관류)와 전도가 열을 가져간다. 온도는 \"들어오는 열 − 빠져나가는 열\"이 정한다. 그래서\n- 출력 ↑, 시간 평균 세기 ↑ → 들어오는 열 ↑\n- 한 곳에 오래(dwell time ↑) → 누적\n- 주파수 ↑ → 흡수 ↑ (단, 깊은 곳까지는 덜 도달)\n- 뼈 → 흡수가 커서 뼈 근처가 잘 데워짐 → 그래서 TI는 조직 모델별로 나뉜다: TIS(soft tissue), TIB(bone), TIC(cranial bone)\n- 관류가 적은 조직 → 열이 덜 빠져나감\n\n### 기계적 효과: \"당기는 반주기\"\n음파의 희박(rarefaction) 반주기 동안 압력이 낮아져 기체 방울이 부푼다. 낮은 주파수는 희박 반주기가 길어 방울이 더 크게 자랄 시간이 있다. 그래서 MI = p_r.3/√f_c 에서 주파수가 분모에 있다.\n- 안정 공동현상(stable): 방울이 진동만 함, 주변 액체에 미세 흐름(microstreaming)\n- 관성/일시 공동현상(inertial/transient): 방울이 급격히 붕괴, 국소적으로 매우 큰 압력·온도\n- 기체가 있는 곳(폐, 장, 조영제 미세기포)에서 더 중요\n\n### 무엇이 무엇을 결정하나\n| 효과 | 지표 | 키우는 요인 | 줄이는 조작 |\n|---|---|---|---|\n| 열적 | TI (TIS·TIB·TIC) | 출력, 시간 평균 세기, dwell time, 뼈, 낮은 관류 | 출력 ↓, 시간 ↓, 탐촉자 이동 |\n| 기계적 | MI | 최대 희박 압력, 낮은 주파수, 기체·조영제 | 출력 ↓(압력 ↓), 기체 부위 주의 |\n| 둘 다 아님 | 수신 이득(gain) | 노출과 무관 | 영상 밝기는 gain으로 먼저 |\n\n### 세기의 종류와 duty factor\n- 시간 평균(temporal average) 세기 = 펄스 평균(pulse average) 세기 × duty factor. 펄스파는 duty factor가 작아 시간 평균이 훨씬 작다.\n- 공간 최대(SP)와 공간 평균(SA): 빔 중심이 가장 강하다. 열적 효과에는 **ISPTA**(spatial peak, temporal average)가 가장 많이 쓰인다.\n- **\".3\" = derated**: 물속 측정값을 조직 감쇠 0.3 dB/cm-MHz로 깎아 조직 내 값으로 추정한 것(FDA 가이던스). 세기는 10log, 압력은 20log 규칙으로 깎는다.\n\n### 공식 출처의 출력 상한 (장비 허가 기준)\n| 구분 (FDA 가이던스, 2023, 5.2.8) | 상한 |\n|---|---|\n| 일반 용도 derated ISPTA | ≤ 720 mW/cm² |\n| 일반 용도 MI 또는 derated ISPPA | MI ≤ 1.9 또는 ISPPA.3 ≤ 190 W/cm² |\n| 안구(ophthalmic) 용도 | TI ≤ 1, ISPTA.3 ≤ 50 mW/cm², MI ≤ 0.23 |\n\n이 값들은 장비 시판 허가(marketing clearance) 심사 기준이다. 검사별 권장 TI·시간 한계 같은 임상 운용은 장비 매뉴얼·기관 지침·AIUM 성명을 확인한다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 열적인가 기계적인가: 시간·흡수·뼈 → 열 / 압력·저주파·기체 → 기계\n② MI = p_r.3(MPa)/√f_c(MHz),  TI = W/W_1°C (가정된 조건)\n③ 세기 변환: I_TA = I_PA × DF,  derating: I_조직 = I_물 × 10^(−0.3·f·z/10)\n④ ALARA 판단: 노출을 바꾸는 조작(출력, 시간, 모드) vs 안 바꾸는 조작(gain, TGC)\n⑤ 검산: f 4배 → MI 1/2, DF 1/10 → I_TA 1/10\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\ndef mi(p_mpa, f_mhz):\n    return p_mpa / math.sqrt(f_mhz)\n\nfor f in (1.0, 2.0, 4.0, 8.0):\n    print(f'p_r.3 = 2.0 MPa, {f} MHz -> MI = {mi(2.0, f):.2f}')\nassert math.isclose(mi(2.0, 1.0) / mi(2.0, 4.0), 2)   # 주파수 1/4 → MI 2배\n~~~\n\n~~~python\n# derating: 0.3 dB/cm-MHz (세기는 10log, 압력은 20log)\nf_mhz, z_cm = 5.0, 4.0\ndb = 0.3 * f_mhz * z_cm\ni_factor = 10 ** (-db / 10)\np_factor = 10 ** (-db / 20)\nprint(f'{db:.1f} dB -> intensity x{i_factor:.3f}, pressure x{p_factor:.3f}')\nassert abs(i_factor - p_factor ** 2) < 1e-12\nassert abs(db - 6.0) < 1e-12\n~~~\n\n## 5. 흔한 오개념과 함정\n- **gain을 올리면 환자 노출도 오른다**: gain은 수신 증폭이다. 노출을 바꾸는 것은 송신 출력·시간·모드.\n- **주파수가 높을수록 MI가 크다**: 반대. 같은 압력이면 저주파의 MI가 더 크다. 다만 열적 흡수는 고주파에서 크다 — 두 효과의 주파수 의존이 반대라는 점이 함정.\n- **TI = 1이면 정확히 1 °C 오른다**: TI는 가정된 조건의 추정 비율이다. 실제 온도는 조직·관류·뼈 위치에 따라 다르다.\n- **비전리이므로 위험이 0이다**: 이온화는 없지만 열적·기계적 효과가 있다. AIUM은 동물 연구에서 관찰된 효과를 근거로 신중한 사용(ALARA)을 권한다.\n- **FDA 상한 아래면 오래 봐도 된다**: 장비 허가 상한은 노출 시간을 다루지 않는다. 노출 시간과 dwell time 관리가 ALARA의 핵심.\n- **도플러는 B-mode와 노출이 같다**: 펄스 도플러는 같은 위치에 반복 송신하고 duty factor가 큰 경향이 있어 국소 노출이 커질 수 있다. 수치는 장비 표시값으로 확인한다.\n\n## 6. 초음파로 가는 다리\n- 세기·출력의 정의는 \"소리의 세기·출력·진폭\", 감쇠와 흡수는 \"감쇠: 흡수·산란·반사\", 전리·비전리 구분은 \"전자기 스펙트럼과 전리·비전리\"에서 이어진다.\n- SPI의 Provide Clinical Safety & Quality Assurance 도메인(10%)이 이 주제와 직접 연결된다.\n\n> 메타인지 포인트: \"TI는 열, MI는 기계\"를 아는 것과, 주파수를 바꿨을 때 두 지표가 서로 반대 방향으로 움직이는 이유를 설명하는 것은 다른 수준이다. 각 조작(출력, gain, 주파수, 시간, 모드)이 노출을 바꾸는지 안 바꾸는지 표 없이 분류할 수 있는지 점검하라. 안전 수치는 외운 숫자보다 출처(FDA 가이던스, AIUM 성명)와 그 숫자의 용도를 함께 기억해야 틀리지 않는다.",
 "sum": "진단 초음파는 비전리지만 흡수에 의한 열적 효과(TI로 표시)와 압력에 의한 기계적 효과·공동현상(MI = 감쇠 보정 최대 희박 압력/√중심 주파수)의 가능성이 있다. 열적 효과는 출력·시간 평균 세기·노출 시간·뼈가, 기계적 효과는 높은 희박 압력·낮은 주파수·기체가 키운다. ALARA는 수신 이득을 먼저 쓰고 출력·dwell time·검사 시간을 필요한 만큼만 쓰며 TI·MI를 감시하는 것이고, FDA 출력 상한(ISPTA.3 720 mW/cm² 등)은 장비 허가 기준이다.",
 "terms": [
  {
   "en": "bioeffects",
   "ko": "생물학적 효과",
   "d": "초음파 노출이 조직에 일으키는 변화. thermal과 mechanical(non-thermal)로 분류"
  },
  {
   "en": "thermal index (TI)",
   "ko": "열 지수",
   "d": "전체 음향 출력 ÷ 정해진 가정에서 조직 온도 1 °C 상승에 필요한 출력. TIS·TIB·TIC"
  },
  {
   "en": "mechanical index (MI)",
   "ko": "기계 지수",
   "d": "감쇠 보정 최대 희박 압력(MPa) ÷ √중심 주파수(MHz). 공동현상 가능성 지표"
  },
  {
   "en": "cavitation",
   "ko": "공동현상",
   "d": "음파로 기체 방울이 진동(stable)하거나 붕괴(inertial/transient)하는 현상. kav-ih-TAY-shun"
  },
  {
   "en": "peak rarefactional pressure",
   "ko": "최대 희박 압력",
   "d": "희박 반주기의 가장 낮은 압력(음압의 크기). MI의 분자"
  },
  {
   "en": "ALARA",
   "ko": "합리적으로 가능한 한 낮게",
   "d": "As Low As Reasonably Achievable. AH-lar-uh. 진단 목적 범위에서 최소 노출"
  },
  {
   "en": "dwell time",
   "ko": "체류 시간",
   "d": "탐촉자가 한 부위에 머무는 시간. 줄일수록 국소 노출 감소"
  },
  {
   "en": "receiver gain",
   "ko": "수신 이득",
   "d": "돌아온 신호의 증폭. 환자 노출과 무관 → 영상이 어두우면 먼저 조절"
  },
  {
   "en": "SPTA intensity",
   "ko": "공간 최대·시간 평균 세기",
   "d": "I_SPTA. 열적 효과와 가장 관련된 세기. FDA 상한 ISPTA.3"
  },
  {
   "en": "derating",
   "ko": "감쇠 보정",
   "d": "물속 측정값을 조직 감쇠 0.3 dB/cm-MHz로 깎은 추정값. 기호 \".3\""
  },
  {
   "en": "non-ionizing radiation",
   "ko": "비전리 방사",
   "d": "원자를 이온화하지 않는 에너지. 초음파·MRI·가시광선 등"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "The derated peak rarefactional pressure is 2.0 MPa and the center frequency is 4.0 MHz. Calculate the mechanical index (MI). Round to two significant figures.",
   "steps": [
    "① MI = p_r.3(MPa)/√f_c(MHz)",
    "② √4.0 = 2.0",
    "③ MI = 2.0/2.0 = 1.0"
   ],
   "ans": "MI = 1.0",
   "py": "import math\nmi = 2.0 / math.sqrt(4.0)\nprint(f'MI = {mi:.2f}')\nassert math.isclose(mi, 1.0)"
  },
  {
   "lvl": 2,
   "q": "If the derated peak rarefactional pressure stays the same but the center frequency is lowered from 4.0 MHz to 1.0 MHz, by what factor does the MI change? Does the likelihood of cavitation increase or decrease?",
   "steps": [
    "① MI ∝ 1/√f",
    "② √(4.0/1.0) = 2",
    "③ MI × 2 → 공동현상 가능성 증가"
   ],
   "ans": "MI 2배로 증가 → 공동현상 가능성 증가",
   "py": "import math\nratio = (1 / math.sqrt(1.0)) / (1 / math.sqrt(4.0))\nprint(f'MI ratio = {ratio}')\nassert math.isclose(ratio, 2.0)"
  },
  {
   "lvl": 2,
   "q": "A pulsed beam has a pulse-average intensity of 20 W/cm² (example value) and a duty factor of 0.10 %. Determine the temporal-average intensity in mW/cm².",
   "steps": [
    "① I_TA = I_PA × DF",
    "② DF = 0.10 % = 0.0010",
    "③ I_TA = 20 W/cm² × 0.0010 = 0.020 W/cm²",
    "④ = 20 mW/cm²"
   ],
   "ans": "20 mW/cm²",
   "py": "i_pa = 20.0\ndf = 0.10 / 100\ni_ta_mw = i_pa * df * 1000\nprint(f'I_TA = {i_ta_mw:.1f} mW/cm2')\nassert abs(i_ta_mw - 20.0) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "물속에서 측정한 세기가 1.0 W/cm²(예시)이고 깊이 4.0 cm, 주파수 5.0 MHz이다. 0.3 dB/cm-MHz derating을 적용한 세기(W/cm²)와, 같은 조건에서 압력이 몇 배로 줄어드는지 구하라(유효숫자 2자리).",
   "steps": [
    "① 감쇠 dB = 0.3 × 5.0 × 4.0 = 6.0 dB",
    "② 세기 계수 = 10^(−6.0/10) = 0.251",
    "③ I_derated = 1.0 × 0.251 = 0.25 W/cm²",
    "④ 압력 계수 = 10^(−6.0/20) = 0.50 (세기 ∝ 압력²)"
   ],
   "ans": "약 0.25 W/cm², 압력은 약 0.50배",
   "py": "db = 0.3 * 5.0 * 4.0\ni_fac = 10 ** (-db / 10)\np_fac = 10 ** (-db / 20)\nprint(f'{db} dB, I x{i_fac:.3f}, p x{p_fac:.3f}')\nassert abs(round(1.0 * i_fac, 2) - 0.25) < 1e-9\nassert abs(round(p_fac, 2) - 0.50) < 1e-9"
  },
  {
   "lvl": 3,
   "q": "산과 검사 중 화면이 어둡다. 현재 TI 0.60(예시), 출력을 30 % 올리면 TI가 출력에 비례한다고 가정할 때 얼마가 되는가? 같은 밝기를 수신 이득으로 얻는 경우와 비교해 ALARA 관점에서 어느 쪽을 택하고, 무엇을 추가로 관리해야 하는지 설명하라.",
   "steps": [
    "① TI ∝ 출력(가정) → 0.60 × 1.30 = 0.78",
    "② 수신 이득 증가: 송신 출력 그대로 → TI 0.60 유지",
    "③ ALARA: 진단 영상이 나오면 gain을 먼저 택함",
    "④ 추가 관리: dwell time·총 검사 시간 최소화, 표시 TI·MI 감시, 장비 매뉴얼·기관 지침 확인"
   ],
   "ans": "출력 30 % 증가 시 TI 약 0.78; gain을 먼저 올리면 0.60 유지 → gain 우선 + 시간 관리",
   "py": "ti0 = 0.60\nti_output = ti0 * 1.30\nti_gain = ti0\nprint(f'output +30%: TI = {ti_output:.2f}, gain: TI = {ti_gain:.2f}')\nassert abs(ti_output - 0.78) < 1e-9 and ti_gain < ti_output"
  }
 ],
 "traps": [
  {
   "wrong": "영상이 어두워서 출력을 올렸다. 어차피 gain도 결국 같은 에너지를 늘리는 것이니 어느 쪽이든 노출은 같다.",
   "why": "gain은 이미 돌아온 신호를 장비 안에서 증폭할 뿐 송신 에너지를 바꾸지 않는다. 출력은 환자에게 들어가는 에너지 자체를 늘린다.",
   "fix": "ALARA: 수신 이득(gain)·TGC를 먼저 조절하고, 그래도 진단 정보가 부족할 때 출력을 필요한 만큼만 올린다"
  },
  {
   "wrong": "고주파 변환자는 에너지가 크므로 MI도 더 크다.",
   "why": "MI = p_r.3/√f_c 로 같은 압력이면 주파수가 높을수록 MI는 작다. 고주파에서 커지는 것은 흡수, 즉 열적 효과 쪽이다.",
   "fix": "주파수 ↑: MI ↓(기계적), 흡수 ↑(열적). 두 효과의 주파수 의존은 반대",
   "py": "import math\nfor f in (2.0, 8.0):\n    print(f, 'MHz MI =', round(1.6 / math.sqrt(f), 3))\nassert 1.6 / math.sqrt(8.0) < 1.6 / math.sqrt(2.0)"
  },
  {
   "wrong": "화면의 TI가 1.0이므로 태아 조직의 온도가 정확히 1 °C 올라갔다.",
   "why": "TI는 정해진 가정(조직 모델·관류 등)에서 1 °C 상승에 필요한 출력에 대한 비율이다. 실제 온도는 조직·뼈 위치·관류·시간에 따라 달라진다.",
   "fix": "TI는 상대적 위험 지표. 값이 클수록 주의, 노출 시간을 함께 고려하고 기관 지침을 확인"
  },
  {
   "wrong": "초음파는 비전리 방사라 생물학적 효과가 원리적으로 불가능하므로 ALARA는 형식적인 규칙이다.",
   "why": "이온화는 없지만 에너지 흡수(열)와 압력 효과(공동현상)는 물리적으로 가능하다. AIUM은 동물 연구에서 관찰된 효과를 근거로 신중한 사용을 권한다.",
   "fix": "비전리 = 이온화 없음, 위험 0이 아님. 필요한 정보를 얻는 최소 노출(ALARA)"
  },
  {
   "wrong": "FDA 상한 720 mW/cm² 아래이므로 어떤 검사든 시간 제한 없이 안전하다.",
   "why": "이 값은 장비 시판 허가 심사의 출력 상한이며, 안구용은 50 mW/cm²로 더 낮다. 노출 시간이나 개별 검사의 위험 판단을 대신하지 않는다.",
   "fix": "장비 상한(허가 기준)과 임상 운용(ALARA, TI·MI 감시, 시간 관리, 기관 지침)을 구분"
  }
 ],
 "essay": {
  "q": "진단 초음파의 열적·기계적 생물학적 효과의 메커니즘을 설명하고, TI와 MI가 각각 무엇을 나타내는지, 주파수가 두 지표에 반대로 작용하는 이유를 논한 뒤 ALARA를 실천하는 구체적 방법을 제시하라.",
  "intro": "진단 초음파는 비전리 에너지이지만 조직에 에너지를 전달하므로 흡수에 의한 열적 효과와 압력 변화에 의한 기계적 효과의 가능성이 있다.",
  "body": [
   "열적 효과는 흡수된 음향 에너지가 열로 바뀌고 관류·전도가 열을 가져가는 수지로 결정되며, 출력, 시간 평균 세기, 노출 시간, 뼈와 같은 높은 흡수가 키운다. TI는 전체 출력을 정해진 가정에서 1 °C 상승에 필요한 출력으로 나눈 비율이다.",
   "기계적 효과의 대표는 공동현상으로, 희박 반주기 동안 기체 방울이 진동하거나 붕괴한다. MI는 감쇠 보정 최대 희박 압력을 중심 주파수의 제곱근으로 나눈 값으로 기체가 있는 폐·장, 조영제에서 더 중요하다.",
   "주파수를 높이면 흡수가 커져 열적 효과는 커질 수 있지만, 희박 반주기가 짧아져 MI는 작아진다. 따라서 주파수 선택은 두 효과를 함께 고려해야 한다.",
   "ALARA는 수신 이득·TGC를 먼저 조절하고 출력은 진단에 필요한 최소로, dwell time과 총 검사 시간을 줄이며, TI·MI 표시를 감시하는 것이다. FDA 출력 상한은 장비 허가 기준이므로 임상 운용은 장비 매뉴얼과 기관 지침을 따른다."
  ],
  "concl": "결국 안전은 고정된 숫자 하나가 아니라 효과의 메커니즘을 이해하고 노출을 바꾸는 조작과 바꾸지 않는 조작을 구분하는 판단에서 나온다.",
  "kw": [
   "thermal",
   "mechanical",
   "TI",
   "MI",
   "cavitation",
   "ALARA",
   "gain",
   "dwell time"
  ]
 },
 "rel": [
  "wv-intensity-power",
  "wv-attenuation",
  "ea-em-spectrum-radiation"
 ],
 "runs": [
  "p_r.3 = 2.0 MPa, 1.0 MHz -> MI = 2.00\np_r.3 = 2.0 MPa, 2.0 MHz -> MI = 1.41\np_r.3 = 2.0 MPa, 4.0 MHz -> MI = 1.00\np_r.3 = 2.0 MPa, 8.0 MHz -> MI = 0.71",
  "6.0 dB -> intensity x0.251, pressure x0.501"
 ]
},
{
 "id": "ea-exam-strategy",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "시험 전략·실험 보고·실수 총정리",
 "kw": [
  "scientific calculator",
  "significant figures",
  "percent error",
  "dimensional analysis",
  "degree mode",
  "lab report",
  "conceptual question",
  "confidence calibration"
 ],
 "cues": [
  [
   "ACC PHYS 1410 시험에서 계산기 관련해 무엇을 미리 준비해야 하며, 삼각함수 계산 전에 반드시 확인할 것은?",
   "강의계획서는 공학용(과학) 계산기를 필수로 하고 휴대폰 계산기는 허용하지 않는다. 도플러 각도·벡터 성분처럼 각도가 도(°)로 주어지면 계산기가 degree 모드인지 먼저 확인한다. radian 모드에서 cos 60을 누르면 0.5가 아니라 −0.952가 나온다."
  ],
  [
   "개념형(conceptual) 문항을 만났을 때 어떤 순서로 접근하는가? (판단)",
   "먼저 어떤 원리(뉴턴 법칙, 보존 법칙, 파동 관계 등)가 적용되는지 고르고, 무엇이 무엇을 결정하는지(독립 변수와 종속 변수)를 정한다. 그다음 비례 관계로 \"2배가 되면?\"을 계산하고, 극한(0, 90°, 무한대)으로 답이 말이 되는지 검산한다."
  ],
  [
   "percent error와 percent difference는 무엇이 다르고, 각각 언제 쓰나?",
   "percent error는 실험값과 기준(accepted)값의 차이를 기준값으로 나눈 것으로 g = 9.8 m/s²처럼 알려진 값이 있을 때 쓴다. percent difference는 두 실험값의 차이를 평균으로 나눈 것으로 기준값 없이 두 방법의 측정을 비교할 때 쓴다."
  ],
  [
   "곱셈·나눗셈과 덧셈·뺄셈에서 유효숫자 규칙은 어떻게 다르며, 중간 계산에서 언제 반올림하나?",
   "곱셈·나눗셈은 결과의 유효숫자 개수를 가장 적은 유효숫자 개수에 맞추고, 덧셈·뺄셈은 소수 자릿수를 가장 적은 소수 자릿수에 맞춘다. 중간 계산은 반올림하지 않고 계산기에 그대로 두었다가 최종 답에서 한 번만 반올림한다."
  ],
  [
   "실험 데이터에서 그래프 기울기(slope)를 쓰는 이유는? 예: 거리-시간, 힘-가속도 그래프.",
   "여러 측정점을 직선에 맞추면 한 점의 오차가 평균되어 더 신뢰할 수 있는 값이 나온다. 직선 모델 y = mx + b에서 기울기가 물리량(속력, 질량 등)이고 절편은 체계적 오차의 단서가 된다. 곡선 관계는 변수를 바꿔(예: T² 대 L) 직선으로 만든다."
  ],
  [
   "확신도 보정(confidence calibration)이란 무엇이고, 이 사이트의 자기 채점 기록으로 어떻게 점검하나?",
   "내가 \"확실하다\"고 표시한 문항의 실제 정답률이 높고, \"모르겠다\"고 표시한 문항의 정답률이 낮을수록 보정이 잘된 것이다. 확신 높음인데 틀린 문항이 가장 위험한 오개념이므로 그런 문항을 오답 노트 맨 위에 두고 원리부터 다시 설명해 본다."
  ]
 ],
 "notes": "## 1. 한눈에\n- ACC PHYS 1410(초음파 과정 필수 선수과목)은 강의계획서가 밝히듯 **개념 이해(conceptual understanding)**를 강조한다. 공식만 외우면 개념형 문항과 실험 해석에서 막힌다.\n- 공식 사실(ACC 강의계획서·초음파 지원 안내, 2026-12-27 확인):\n  - 공학용(과학) 계산기 필수, **휴대폰 계산기 불가**\n  - 한 분반의 성적 비중: 실험 25 %, 시험 2회 각 15 %, 종합 기말 30 %, 숙제(WebAssign) 10 %, 출석 5 %. 강의와 실험 각각 70 % 이상이어야 C\n  - 초음파 지원에는 선수과목 C 이상, 선수과목 GPA 2.7 이상, 마감 기준 5년 이내, 재수강 1회(높은 성적 반영)\n  - 실험: 측정과 비율, 1D 운동, g 측정, 뉴턴 2법칙, 일-에너지, 밀도, 이상기체, SHM, 파동 기초, 음속, 정상파, 도플러\n- 과정 중 응시하는 ARDMS SPI는 약 110문항·2시간 객관식이며 도플러(34 %)와 영상 최적화(26 %) 비중이 크다. PHYS 1410의 파동·도플러 기초가 그 바탕이다.\n\n## 2. 원리 (모델과 직관)\n### 시험 답안의 4단계 점검\n- ① **원리 선택**: 힘이 주어졌나(뉴턴 법칙), 처음·끝 상태만 있나(에너지·운동량 보존), 파동인가(v = fλ), 회로인가(옴의 법칙)\n- ② **단위 통일**: SI로(cm → m, μs → s, mph → m/s: 1 mph ≈ 0.447 m/s, °F → °C: (°F − 32) × 5/9)\n- ③ **유효숫자**: 최종 답에서 한 번 반올림\n- ④ **검산**: 단위가 맞나(차원 분석), 크기가 말이 되나, 극한(θ = 0°, 90°)에서 상식과 맞나\n\n### 실험 보고에서 점수가 갈리는 곳\n| 항목 | 흔한 실수 | 바른 습관 |\n|---|---|---|\n| 데이터 표 | 단위 없는 열, 자릿수 들쭉날쭉 | 열 머리에 단위, 측정 도구 정밀도에 맞는 자릿수 |\n| 그래프 | 점을 선으로 연결 | 최적 직선(best-fit line), 축 제목·단위, 기울기에 단위 |\n| 오차 | \"사람 실수(human error)\"라고만 씀 | 구체적 원인과 방향(값을 크게/작게 만드는가) |\n| 결론 | 결과 숫자만 반복 | 기준값과 percent error, 모델이 맞았는지 판단 |\n\n### 과목 전체 함정 지도\n| 영역 | 대표 함정 | 점검 질문 |\n|---|---|---|\n| 운동학 | 속도와 가속도 혼동, 최고점에서 a = 0이라 생각 | 최고점에서 a는? (g, 아래) |\n| 뉴턴 법칙 | 운동에는 힘이 필요, 구심력을 별도 힘으로 그림 | 등속이면 알짜힘은? (0) |\n| 에너지·운동량 | 비탄성 충돌에서 운동에너지 보존 | 무엇이 보존되나? (운동량) |\n| 유체 | 좁은 곳에서 압력도 크다 | 속력 ↑ 이면 압력은? (↓, Bernoulli) |\n| 파동 | 경계에서 진동수 변함 | 진동수는 누가 정하나? (음원) |\n| 데시벨 | dB를 더하면 세기가 더해짐, 10log/20log 혼동 | 3 dB = 세기 몇 배? (약 2배) |\n| 도플러 | cos 90° 무시, 왕복 2배 누락 | 90°에서 편이는? (0) |\n| 전기 | 전류가 소모된다 | 직렬 회로 각 점의 전류는? (같다) |\n| 초음파 연결 | 깊이 계산에서 /2 누락, Nyquist = PRF | 에코 = 왕복? Nyquist = ? (PRF/2) |\n\n### 메타인지 복습 계획 (제안)\n- 매 단원: 단서 질문을 가린 채 답을 말로 설명 → 자기 채점 + 확신도 기록\n- 간격 복습: 1일 → 3일 → 7일 → 14일 → 30일 간격으로 다시 회상 (틀리면 간격을 처음으로)\n- 오답 노트는 원인을 4종으로 분류: **개념**(원리 오해), **절차**(공식 선택), **단위·자릿수**, **읽기**(영어 문제 문장 오해)\n- 시험 1주 전: 확신 높음 + 오답 문항만 모아 다시 풀기, 영어 문제 문장 빠르게 읽기 연습\n\n## 3. 문제 푸는 절차\n~~~text\n① 문장에서 주어진 값·구하는 값·단위를 표로 뽑기 (영어 키워드: \"from rest\" → v₀ = 0)\n② 원리 고르기 → 식 하나 쓰기\n③ 기호로 먼저 풀고 마지막에 숫자 대입\n④ 계산기: degree 모드, 과학적 표기(EE 또는 ×10^), 괄호\n⑤ 답: 단위 + 유효숫자. 검산: 차원·크기·극한\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\ndef sig(x, n):\n    if x == 0:\n        return 0.0\n    return round(x, n - 1 - int(math.floor(math.log10(abs(x)))))\n\ndef pct_error(exp, acc):\n    return abs(exp - acc) / abs(acc) * 100\n\nprint('2.50/0.0310 =', sig(2.50 / 0.0310, 3), 'm/s')\nprint(f'g 실험 9.62 vs 9.80: {pct_error(9.62, 9.80):.1f} %')\nprint('radian 모드 cos(60) =', round(math.cos(60), 3), '/ degree:', round(math.cos(math.radians(60)), 3))\nassert sig(2.50 / 0.0310, 3) == 80.6\nassert math.isclose(math.cos(math.radians(60)), 0.5)\n~~~\n\n~~~python\nimport statistics\n# 1D 운동 실험(예시 데이터): 시간(s)과 위치(m) → 기울기 = 속력\nt_s = [0.0, 1.0, 2.0, 3.0, 4.0]\nx_m = [0.0, 2.1, 3.9, 6.1, 8.0]\nfit = statistics.linear_regression(t_s, x_m)\nprint(f'slope = {fit.slope:.2f} m/s, intercept = {fit.intercept:.2f} m')\nassert abs(fit.slope - 2.0) < 1e-9 and abs(fit.intercept) < 0.05\n~~~\n\n## 5. 흔한 오개념과 함정\n- **계산기 radian 모드**: 각도 문제의 가장 흔한 계산 실수. 시험 시작 전에 cos 60 = 0.5인지 확인하는 습관.\n- **중간 반올림**: 단계마다 반올림하면 오차가 누적된다. 최종 답에서 한 번만.\n- **계산기 숫자 그대로 쓰기**: 80.64516129 m/s는 측정 정밀도를 속이는 답이다.\n- **percent error 분모**: 실험값이 아니라 기준값으로 나눈다.\n- **cm·m 혼용**: 밀도(g/cm³ ↔ kg/m³, 1 g/cm³ = 1000 kg/m³), 압력, 에너지 계산에서 단위를 섞으면 1000배·100배 오류.\n- **\"human error\"로 오차 설명**: 구체적이지 않다. 어떤 원인이 값을 어느 쪽으로 바꾸는지 써야 한다.\n\n## 6. 초음파로 가는 다리\n- 이 과목의 성적은 초음파 지원 GPA에 들어간다. 개념 이해는 SPI 준비로 그대로 이어진다. 과목 지도는 \"과목 지도: PHYS 1410과 초음파 과정의 물리\", 단위·유효숫자 상세는 \"측정·단위·유효숫자·차원 분석\".\n\n> 메타인지 포인트: 시험 직전 \"다 아는 것 같다\"는 느낌은 다시 읽기에서 오는 익숙함일 수 있다. 답을 가린 회상, 확신도와 실제 정답률 비교, 오답 원인 분류 세 가지로 그 느낌을 데이터로 바꾸어 점검하라. 확신 높음인데 틀린 문항이 남아 있다면 아직 준비가 끝난 것이 아니다.",
 "sum": "ACC PHYS 1410은 개념 이해를 강조하고 공학용 계산기를 요구하며(휴대폰 불가), 시험 답안은 원리 선택 → 단위 통일 → 유효숫자 → 차원·크기·극한 검산의 순서로 점검한다. 실험 보고는 단위 있는 표, 최적 직선 기울기, 기준값 대비 percent error, 구체적 오차 원인이 핵심이다. 확신도 보정과 간격 복습, 오답 원인 분류로 \"안다는 느낌\"을 데이터로 점검한다.",
 "terms": [
  {
   "en": "scientific calculator",
   "ko": "공학용(과학) 계산기",
   "d": "PHYS 1410 필수. 휴대폰 계산기는 시험에서 불가"
  },
  {
   "en": "degree mode / radian mode",
   "ko": "도 모드 / 라디안 모드",
   "d": "각도 단위 설정. 도로 주어진 각은 degree(DEG) 모드"
  },
  {
   "en": "significant figures",
   "ko": "유효숫자",
   "d": "sig figs. 측정 정밀도를 나타내는 의미 있는 자릿수. WebAssign의 \"Round to three significant figures\""
  },
  {
   "en": "percent error",
   "ko": "백분율 오차",
   "d": "|experimental − accepted| / accepted × 100 %"
  },
  {
   "en": "percent difference",
   "ko": "백분율 차이",
   "d": "두 측정값 차이 ÷ 평균 × 100 %. 기준값이 없을 때"
  },
  {
   "en": "accepted value",
   "ko": "기준값(참값)",
   "d": "교과서·표준값. 예: g = 9.8 m/s²"
  },
  {
   "en": "best-fit line",
   "ko": "최적 직선",
   "d": "데이터에 가장 잘 맞는 직선. 기울기(slope)가 물리량"
  },
  {
   "en": "dimensional analysis",
   "ko": "차원 분석",
   "d": "식 양변의 단위가 같은지 확인하는 검산"
  },
  {
   "en": "systematic error / random error",
   "ko": "계통 오차 / 우연 오차",
   "d": "한 방향으로 치우친 오차 / 무작위로 흩어지는 오차"
  },
  {
   "en": "confidence calibration",
   "ko": "확신도 보정",
   "d": "내가 느끼는 확신과 실제 정답률이 일치하는 정도"
  },
  {
   "en": "spaced repetition",
   "ko": "간격 반복",
   "d": "점점 긴 간격으로 다시 회상해 장기 기억을 만드는 복습법"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "In a lab, a student measures the free-fall acceleration as 9.62 m/s². The accepted value is 9.80 m/s². Calculate the percent error to two significant figures.",
   "steps": [
    "① % error = |exp − acc|/acc × 100",
    "② |9.62 − 9.80| = 0.18 m/s²",
    "③ 0.18/9.80 × 100 = 1.84 %",
    "④ 반올림: 1.8 %"
   ],
   "ans": "약 1.8 %",
   "py": "exp, acc = 9.62, 9.80\npe = abs(exp - acc) / acc * 100\nprint(f'percent error = {pe:.2f} %')\nassert abs(round(pe, 1) - 1.8) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "A cart moves along a track, and position-time data are recorded: (0.0 s, 0.0 m), (1.0 s, 2.1 m), (2.0 s, 3.9 m), (3.0 s, 6.1 m), (4.0 s, 8.0 m). Using a best-fit line, determine the cart’s speed. Express your answer to two significant figures.",
   "steps": [
    "① 모델: x = vt + b → 기울기 = 속력",
    "② 최소제곱 기울기 = 2.0 m/s, 절편 ≈ 0.02 m",
    "③ 절편 ≈ 0 → 시작 위치 측정에 큰 계통 오차 없음",
    "④ 답: 2.0 m/s"
   ],
   "ans": "약 2.0 m/s",
   "py": "import statistics\nt = [0.0, 1.0, 2.0, 3.0, 4.0]\nx = [0.0, 2.1, 3.9, 6.1, 8.0]\nfit = statistics.linear_regression(t, x)\nprint(f'v = {fit.slope:.2f} m/s, b = {fit.intercept:.3f} m')\nassert abs(round(fit.slope, 1) - 2.0) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "A student's calculator gives cos(60) = −0.952 while computing a Doppler shift for f₀ = 5.0 MHz, v = 0.50 m/s, θ = 60°, c = 1540 m/s. What went wrong, and what is the correct Doppler shift? Round to two significant figures.",
   "steps": [
    "① −0.952는 60 라디안의 코사인 → 계산기가 radian 모드",
    "② degree 모드: cos 60° = 0.500",
    "③ Δf = 2f₀v cosθ/c = 2 × 5.0×10⁶ × 0.50 × 0.500 / 1540",
    "④ = 1,623 Hz ≈ 1.6 kHz",
    "⑤ 검산: 편이가 음수로 나왔다면 모드 오류 의심"
   ],
   "ans": "radian 모드 오류; 올바른 편이 약 1.6 kHz (1,623 Hz)",
   "py": "import math\nwrong = math.cos(60)\nright = math.cos(math.radians(60))\ndf = 2 * 5.0e6 * 0.50 * right / 1540\nprint(f'radian cos(60) = {wrong:.3f}, degree = {right:.3f}, df = {df:.0f} Hz')\nassert abs(round(wrong, 3) + 0.952) < 1e-9\nassert abs(round(df, -2) - 1600) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "Perform the calculations and report each result with correct significant figures: (a) 2.50 m ÷ 0.0310 s (b) 12.1 cm + 0.035 cm.",
   "steps": [
    "① (a) 곱셈·나눗셈: 2.50(3개), 0.0310(3개) → 3개",
    "② 2.50/0.0310 = 80.645… → 80.6 m/s",
    "③ (b) 덧셈: 소수 자릿수 최소 = 12.1의 첫째 자리",
    "④ 12.135 → 12.1 cm"
   ],
   "ans": "(a) 80.6 m/s (b) 12.1 cm",
   "py": "import math\ndef sig(x, n):\n    return round(x, n - 1 - int(math.floor(math.log10(abs(x)))))\na = sig(2.50 / 0.0310, 3)\nb = round(12.1 + 0.035, 1)\nprint(a, 'm/s', b, 'cm')\nassert a == 80.6 and b == 12.1"
  },
  {
   "lvl": 3,
   "q": "진자 주기에 대해 두 학생이 T = 2π√(L/g)와 T = 2π√(g/L)을 주장한다. 차원 분석으로 어느 식이 가능한지 판정하고, L이 4배가 되면 T가 몇 배가 되는지 맞는 식으로 구하라.",
   "steps": [
    "① [L] = m, [g] = m/s²",
    "② L/g → m ÷ (m/s²) = s² → √ = s ✓ (주기 단위)",
    "③ g/L → 1/s² → √ = 1/s ✗ (진동수 차원)",
    "④ T ∝ √L → L 4배 → T 2배",
    "⑤ 차원 분석은 2π 같은 무차원 계수는 확인 못 함"
   ],
   "ans": "T = 2π√(L/g)만 가능; L 4배 → T 2배",
   "py": "import math\ndef dims(a, b, power):\n    return {k: (a.get(k, 0) - b.get(k, 0)) * power for k in set(a) | set(b)}\nL = {'m': 1}\ng = {'m': 1, 's': -2}\nd1 = dims(L, g, 0.5)\nd2 = dims(g, L, 0.5)\nprint(d1, d2)\nassert d1.get('m') == 0 and d1.get('s') == 1\nassert d2.get('s') == -1\nassert math.isclose(math.sqrt(4 * 1.0 / 9.8) / math.sqrt(1.0 / 9.8), 2)"
  },
  {
   "lvl": 3,
   "q": "한 분반의 성적 비중(실험 25 %, 시험 2회 각 15 %, 기말 30 %, 숙제 10 %, 출석 5 %)으로 예시 점수 실험 82, 시험1 68, 시험2 74, 기말 71, 숙제 95, 출석 100의 가중 평균을 구하라. 기말이 50점이면 몇 점이 되는가? (강의·실험 각 70 % 조건의 계산 방식은 분반 강의계획서에서 확인)",
   "steps": [
    "① 0.25×82 + 0.15×68 + 0.15×74 + 0.30×71 + 0.10×95 + 0.05×100",
    "② = 20.5 + 10.2 + 11.1 + 21.3 + 9.5 + 5.0 = 77.6",
    "③ 기말 50: 77.6 − 0.30 × (71 − 50) = 77.6 − 6.3 = 71.3",
    "④ 해석: 기말 비중 30 %가 가장 커서 21점 차이가 6.3점으로 반영"
   ],
   "ans": "가중 평균 77.6 %, 기말 50점이면 71.3 %",
   "py": "w = {'lab': 0.25, 'e1': 0.15, 'e2': 0.15, 'final': 0.30, 'hw': 0.10, 'att': 0.05}\ns = {'lab': 82, 'e1': 68, 'e2': 74, 'final': 71, 'hw': 95, 'att': 100}\nassert abs(sum(w.values()) - 1.0) < 1e-12\ntotal = sum(w[k] * s[k] for k in w)\ns['final'] = 50\ntotal2 = sum(w[k] * s[k] for k in w)\nprint(f'{total:.1f} %, final 50 -> {total2:.1f} %')\nassert abs(total - 77.6) < 1e-9 and abs(total2 - 71.3) < 1e-9"
  }
 ],
 "traps": [
  {
   "wrong": "도플러 각도 60°에서 계산기가 cos 60 = −0.952를 줬으므로 혈류가 반대 방향이다.",
   "why": "계산기가 radian 모드라 60 라디안의 코사인을 계산했다. 방향은 각도 정의와 편이의 부호로 판단하지, 모드 오류로 생긴 음수로 판단하지 않는다.",
   "fix": "degree 모드로 cos 60° = 0.500. 시험 시작 전에 모드 확인",
   "py": "import math\nprint(round(math.cos(60), 3), round(math.cos(math.radians(60)), 3))\nassert math.isclose(math.cos(math.radians(60)), 0.5)"
  },
  {
   "wrong": "percent error = |9.62 − 9.80| / 9.62 × 100 = 1.87 %",
   "why": "percent error의 분모는 실험값이 아니라 기준값(accepted value)이다. 기준값에 비해 얼마나 벗어났는가를 묻기 때문이다.",
   "fix": "|9.62 − 9.80| / 9.80 × 100 = 1.8 %",
   "py": "print(round(0.18 / 9.62 * 100, 2), round(0.18 / 9.80 * 100, 2))\nassert round(abs(9.62 - 9.80) / 9.80 * 100, 1) == 1.8"
  },
  {
   "wrong": "각 단계 결과를 두 자리로 반올림해 다음 단계에 썼다: 1/3 → 0.33, 0.33 × 3 = 0.99. 최종 답 0.99.",
   "why": "중간 반올림이 오차를 누적시켰다. 정확한 값은 1이며, 반올림은 측정 정밀도를 반영하는 최종 표기 단계에서만 한다.",
   "fix": "중간값은 계산기에 그대로 두고 최종 답에서 한 번만 반올림 → 1.0"
  },
  {
   "wrong": "실험값이 기준값보다 5 % 작게 나온 이유: human error.",
   "why": "원인이 구체적이지 않고 값이 왜 \"작게\" 나왔는지 설명하지 못한다. 채점자는 원인과 방향의 연결을 본다.",
   "fix": "예: \"공기 저항이 낙하를 늦춰 측정한 g가 작게 나왔다\" 처럼 구체적 원인 + 값이 바뀌는 방향을 쓴다"
  }
 ],
 "essay": {
  "q": "PHYS 1410 시험과 실험 보고에서 점수를 지키는 점검 절차를 제시하고, 확신도 보정과 간격 복습을 이용한 메타인지 복습 계획을 서술하라. 이것이 SPI 준비로 어떻게 이어지는지도 논하라.",
  "intro": "PHYS 1410은 개념 이해를 강조하는 과목이므로, 공식 암기보다 원리를 고르고 결과를 검산하는 절차와 자신의 이해를 측정하는 습관이 점수를 결정한다.",
  "body": [
   "시험 답안은 원리 선택, SI 단위 통일, 기호로 먼저 풀기, 최종 단계 한 번의 유효숫자 반올림, 차원·크기·극한 검산의 순서로 점검하며, 공학용 계산기의 degree 모드를 시험 전에 확인한다.",
   "실험 보고는 단위가 있는 데이터 표, 최적 직선의 기울기로 물리량 구하기, 기준값 대비 percent error, 값의 방향과 연결된 구체적 오차 원인으로 구성한다.",
   "메타인지 복습은 답을 가린 회상과 확신도 기록으로 시작해, 확신 높음인데 틀린 문항을 우선 다시 설명하고, 1·3·7·14·30일 간격으로 회상하며, 오답 원인을 개념·절차·단위·읽기로 분류한다.",
   "이 과목의 파동·도플러·단위 감각은 SPI의 도플러와 영상 최적화 도메인의 바탕이 되므로, 같은 점검 습관이 자격시험 준비로 그대로 이어진다."
  ],
  "concl": "결국 \"안다는 느낌\"을 회상·확신도·오답 분류라는 데이터로 바꾸어 점검하는 습관이 과목 성적과 이후 초음파 물리 학습을 함께 지탱한다.",
  "kw": [
   "significant figures",
   "degree",
   "percent error",
   "slope",
   "dimensional analysis",
   "confidence",
   "spaced repetition",
   "SPI"
  ]
 },
 "rel": [
  "mc-units-measurement",
  "mc-course-map",
  "mc-proportional-reasoning"
 ],
 "runs": [
  "2.50/0.0310 = 80.6 m/s\ng 실험 9.62 vs 9.80: 1.8 %\nradian 모드 cos(60) = -0.952 / degree: 0.5",
  "slope = 2.00 m/s, intercept = 0.02 m"
 ]
}
);
