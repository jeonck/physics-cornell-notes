/* 일반물리 코넬 노트 데이터 (wv2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "wv-wave-basics",
 "s": "wv",
 "area": "파동·소리",
 "title": "파동의 기본: 종파·횡파와 파동 변수",
 "kw": [
  "mechanical wave",
  "medium",
  "transverse wave",
  "longitudinal wave",
  "wavelength",
  "period",
  "frequency",
  "amplitude"
 ],
 "cues": [
  [
   "역학적 파동(mechanical wave)이 한 곳에서 다른 곳으로 옮기는 것은 무엇이고, 옮기지 않는 것은 무엇인가?",
   "파동은 에너지(와 정보)를 전달한다. 매질의 입자는 자기 평형 위치 근처에서 진동할 뿐 파동과 함께 떠나가지 않는다. 경기장 파도타기에서 사람은 자리에 있고 \"모양\"만 돈다는 비유가 정확하다."
  ],
  [
   "횡파(transverse wave)와 종파(longitudinal wave)를 가르는 기준은 무엇이며, 연부조직 속 진단 초음파는 어느 쪽인가?",
   "기준은 입자 진동 방향과 파동 진행 방향의 관계다. 수직이면 횡파, 나란하면 종파다. 액체처럼 전단(옆으로 미는) 강성이 거의 없는 매질은 횡파를 잘 전달하지 못하므로, 연부조직 속 진단 초음파는 종파(압축·희박의 연속)로 다룬다."
  ],
  [
   "파동의 진동수·속력·파장 중 음원(source)이 정하는 것, 매질(medium)이 정하는 것, 둘이 함께 정하는 것은?",
   "진동수(와 주기)는 음원이 정한다. 속력은 매질의 성질(탄성·밀도)이 정한다. 파장은 λ = v/f로 둘이 함께 정한다. 진폭(세기)은 음원이 처음 정하고 매질을 지나며 감쇠로 줄어든다."
  ],
  [
   "파동 그래프를 보았을 때, 가로축이 위치(x)인지 시간(t)인지에 따라 읽어야 할 값이 어떻게 달라지나?",
   "가로축이 위치인 snapshot(사진) 그래프에서 봉우리 사이 간격은 파장 λ다. 가로축이 시간인 history(한 지점의 기록) 그래프에서 봉우리 간격은 주기 T다. 문제를 풀기 전 축 라벨부터 확인하는 것이 판단의 첫 단계다."
  ],
  [
   "5.0 MHz 초음파의 주기는 몇 μs인가? 계산 원리를 말하라.",
   "T = 1/f = 1/(5.0×10⁶ Hz) = 2.0×10⁻⁷ s = 0.20 μs. 진동수가 MHz면 주기는 μs 단위로 바로 읽힌다(1/MHz = μs)."
  ],
  [
   "전단파 탄성영상(shear wave elastography)은 왜 일반 B-mode 초음파와 다른 종류의 파동을 이용한다고 말하나?",
   "일반 영상은 종파(압축파) 펄스의 반사를 쓰지만, 탄성영상은 조직 안에 만든 전단파(횡파)가 퍼지는 속력을 잰다. 전단파 속력은 조직의 전단 강성에 따라 달라지므로, \"매질이 속력을 정한다\"는 원리를 거꾸로 이용해 강성을 추정하는 셈이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **파동(wave)**: 진동(disturbance)이 공간으로 퍼지며 **에너지를 전달**하는 현상. 역학적 파동(mechanical wave)은 매질(medium)이 필요하다(소리·줄의 파동·초음파). 전자기파(빛)는 매질 없이도 간다 — 상세는 \"전자기 스펙트럼과 전리·비전리\" 주제.\n- **횡파(transverse wave)**: 입자 진동 ⟂ 진행 방향(줄을 위아래로 흔들 때).\n- **종파(longitudinal wave)**: 입자 진동 ∥ 진행 방향(슬링키를 앞뒤로 밀 때, 소리).\n- 파동 변수: 파장(wavelength) λ, 주기(period) T, 진동수(frequency) f = 1/T, 진폭(amplitude) A, 속력 v = λ/T = fλ.\n- 핵심 구분: **f는 음원이, v는 매질이, λ는 둘이 함께** 정한다.\n\n## 2. 원리 (모델과 직관)\n### 에너지는 가고 입자는 남는다\n매질의 각 입자는 이웃에 연결된 진동자(용수철로 이어진 구슬 모델)다. 한 입자가 움직이면 연결을 통해 옆 입자를 밀거나 끌고, 그 입자가 또 다음을 민다. 그래서 \"움직임의 패턴\"과 에너지는 멀리 가지만 각 입자는 평형 위치 근처에서 단순조화운동을 할 뿐이다(상세는 \"단순조화운동: 용수철 진동\" 주제).\n\n### 횡파와 종파\n| 구분 | transverse wave (횡파) | longitudinal wave (종파) |\n|---|---|---|\n| 입자 진동 방향 | 진행 방향에 수직 | 진행 방향과 평행 |\n| 모양 이름 | crest(마루), trough(골) | compression(압축), rarefaction(희박) |\n| 필요한 매질 성질 | 전단 강성(옆으로 밀면 버팀) | 압축 강성(누르면 버팀) |\n| 대표 예 | 줄의 파동, 전단파 | 공기 중 소리, 연부조직 속 초음파 |\n| 유체 속 전파 | 거의 안 됨 | 잘 됨 |\n\n교과서 그림의 사인 곡선은 소리에서도 쓰지만, 그때 세로축은 \"입자의 옆 변위\"가 아니라 **압력(또는 밀도) 변화**다. 그림 모양만 보고 소리를 횡파로 착각하지 말 것.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정 요인 | 경계를 지나면 |\n|---|---|---|\n| 진동수 f, 주기 T | 음원(source) | 그대로 |\n| 속력 v | 매질(medium)의 탄성·밀도 | 매질 따라 변함 |\n| 파장 λ | λ = v/f (둘 다) | v에 비례해 변함 |\n| 진폭 A | 음원(처음), 이후 감쇠로 감소 | 반사·투과로 나뉨 |\n\n### 두 종류의 그래프\n- **snapshot graph** (y 대 x, 한 순간의 사진): 봉우리 간격 = λ.\n- **history graph** (y 대 t, 한 지점의 기록): 봉우리 간격 = T.\n- 같은 사인 모양이라 혼동이 잦다. 축 라벨이 m인지 s인지부터 본다.\n\n### 단위 감각 (미국 강의·WebAssign)\n- f는 hertz(Hz) = cycles per second. kHz = 10³, MHz = 10⁶.\n- 1/MHz = μs, 1/kHz = ms. \"period in microseconds\" 같은 지시에 주의.\n- 파장 λ의 단위는 길이. 초음파에서는 mm가 편하다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 그래프·문장에서 어떤 양이 주어졌나: λ(공간 간격)? T(시간 간격)? f(초당 횟수)?\n② 음원이 정한 것(f)과 매질이 정한 것(v)을 먼저 분리\n③ 관계식: f = 1/T, v = fλ = λ/T\n④ 단위: MHz ↔ μs, mm ↔ m 변환을 변수 이름에 표시\n⑤ 검산: f 2배면 같은 매질에서 λ 절반? v는 그대로?\n~~~\n\n## 4. 파이썬으로 계산·검산\n진동수별 주기·파장 표(연부조직 1540 m/s 가정)를 만든다.\n~~~python\nc_tissue = 1540.0   # m/s, 연부조직 평균(장비 가정값)\nrows = [(2.0e6, '2 MHz'), (5.0e6, '5 MHz'), (10.0e6, '10 MHz')]\nfor f_Hz, label in rows:\n    T_us = 1 / f_Hz * 1e6\n    lam_mm = c_tissue / f_Hz * 1e3\n    print(f'{label:>6}: T = {T_us:.3f} us, lambda = {lam_mm:.3f} mm')\nassert abs(1 / 5.0e6 * 1e6 - 0.2) < 1e-12\nassert abs((c_tissue / 10e6) / (c_tissue / 5e6) - 0.5) < 1e-12   # f 2배 -> lambda 절반\n~~~\ny(x, t) = A sin(2π(x/λ − t/T))에서 한 마루(crest)의 위치를 시간에 따라 추적해 속력이 λ/T임을 확인한다.\n~~~python\nimport math\nA, lam, T = 1.0, 0.30, 0.020          # m, m, s (예시 값)\ndef crest_x(t):\n    # sin = 1 이 되는 위치: x/lam - t/T = 1/4\n    return lam * (0.25 + t / T)\nxs = [crest_x(t) for t in (0.0, 0.005, 0.010)]\nv_track = (xs[2] - xs[0]) / 0.010\nprint('crest x(m):', [round(x, 4) for x in xs])\nprint(f'tracked v = {v_track:.1f} m/s, lambda/T = {lam/T:.1f} m/s')\nassert math.isclose(v_track, lam / T)\nassert math.isclose(A * math.sin(2 * math.pi * (xs[1] / lam - 0.005 / T)), A)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"소리가 날 때 공기 분자가 음원에서 귀까지 날아온다\"** — 분자는 제자리 진동. 에너지만 온다.\n- **\"진폭이 크면(세게 치면) 파동이 빨리 간다\"** — 속력은 매질이 정한다(보통의 선형 범위에서).\n- **\"진동수를 높이면 파동이 빨라진다\"** — 같은 매질에서 v는 그대로, λ가 줄어든다.\n- **snapshot과 history 혼동** — 위치축 간격을 주기로, 시간축 간격을 파장으로 읽는 실수.\n- **\"사인 곡선으로 그렸으니 소리도 횡파\"** — 소리 그래프의 세로축은 압력 변화다.\n- **\"한 파장 = 마루에서 골까지\"** — 마루에서 골까지는 λ/2, 마루에서 다음 마루까지가 λ.\n\n## 6. 초음파로 가는 다리\n- 진단 초음파는 연부조직 속 **종파 펄스**다. 변환자가 진동수 f를 정하고, 조직이 속력(평균 1540 m/s 가정)을 정하며, 둘이 파장을 정한다. 파장이 짧을수록(고주파) 세밀한 구조를 구분하기 쉬워지는 대신 감쇠가 커진다 — 상세는 \"감쇠: 흡수·산란·반사\"와 \"분해능: 축·측·시간\" 주제.\n- 펄스의 \"시간 길이\"(pulse duration = 사이클 수 × T)와 \"공간 길이\"(SPL = 사이클 수 × λ)는 각각 음원·매질 의존성이 다르다. 펄스 지속시간은 음원만으로, SPL은 매질까지 알아야 정해진다.\n- 전단파 탄성영상은 횡파(전단파)의 속력을 재서 조직의 단단함을 추정한다. 같은 조직이라도 종파와 횡파의 속력이 크게 다르다는 점이 원리의 핵심이다.\n\n> 메타인지 포인트: 파동 문제를 읽자마자 \"이 값은 음원 몫인가, 매질 몫인가?\"라는 꼬리표를 붙일 수 있는지 점검하라. 꼬리표 없이 v = fλ에 숫자를 넣고 있다면, 경계·주파수 변경 문제에서 같은 실수를 반복하게 된다.",
 "sum": "파동은 매질 입자가 제자리에서 진동하며 에너지를 전달하는 현상으로, 입자 진동이 진행 방향에 수직이면 횡파(transverse), 평행이면 종파(longitudinal)이고 연부조직 속 진단 초음파는 종파다. 진동수는 음원이, 속력은 매질이, 파장은 λ = v/f로 둘이 함께 정하며, 위치축 그래프의 간격은 파장, 시간축 그래프의 간격은 주기다.",
 "terms": [
  {
   "en": "mechanical wave",
   "ko": "역학적 파동",
   "d": "매질이 필요한 파동. 소리·초음파·줄의 파동"
  },
  {
   "en": "medium",
   "ko": "매질",
   "d": "파동이 지나가는 물질. 파동 속력을 결정"
  },
  {
   "en": "transverse wave",
   "ko": "횡파",
   "d": "입자 진동 ⟂ 진행 방향. crest와 trough"
  },
  {
   "en": "longitudinal wave",
   "ko": "종파",
   "d": "입자 진동 ∥ 진행 방향. compression과 rarefaction. 소리·초음파"
  },
  {
   "en": "wavelength",
   "ko": "파장",
   "d": "λ, 한 사이클의 공간 길이(같은 위상 사이 거리). 초음파에서는 mm 단위"
  },
  {
   "en": "period",
   "ko": "주기",
   "d": "T, 한 사이클의 시간. 1/MHz = μs"
  },
  {
   "en": "frequency",
   "ko": "진동수",
   "d": "f, 초당 사이클 수(Hz). 음원(source)이 결정"
  },
  {
   "en": "amplitude",
   "ko": "진폭",
   "d": "평형으로부터 최대 변화량. 에너지(세기)를 결정"
  },
  {
   "en": "crest / trough",
   "ko": "마루 / 골",
   "d": "횡파의 최고점·최저점. 마루-골 간격은 λ/2"
  },
  {
   "en": "snapshot graph / history graph",
   "ko": "순간 그래프 / 시간 기록 그래프",
   "d": "y 대 x면 간격이 λ, y 대 t면 간격이 T"
  },
  {
   "en": "shear wave",
   "ko": "전단파",
   "d": "횡파의 일종. 탄성영상에서 조직 강성 추정에 사용"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An ultrasound transducer operates at 5.0 MHz. What is the period of the wave? Express your answer in microseconds.",
   "steps": [
    "① T = 1/f",
    "② T = 1/(5.0×10⁶ Hz) = 2.0×10⁻⁷ s",
    "③ 2.0×10⁻⁷ s × 10⁶ μs/s = 0.20 μs",
    "④ 검산: 1/MHz = μs → 1/5 = 0.2 ✓"
   ],
   "ans": "T = 0.20 μs",
   "py": "import math\nT_us = 1 / 5.0e6 * 1e6\nassert math.isclose(T_us, 0.20)\nprint(f'T = {T_us:.2f} us')"
  },
  {
   "lvl": 1,
   "q": "Waves travel along a rope. Adjacent crests are 1.5 m apart, and 8 complete waves pass a given point in 4.0 s. Determine the frequency and the wave speed.",
   "steps": [
    "① f = 8 cycles / 4.0 s = 2.0 Hz",
    "② λ = 1.5 m (마루-마루)",
    "③ v = fλ = 2.0 × 1.5 = 3.0 m/s",
    "④ 검산: T = 0.50 s, λ/T = 3.0 ✓"
   ],
   "ans": "f = 2.0 Hz, v = 3.0 m/s",
   "py": "import math\nf = 8 / 4.0\nv = f * 1.5\nassert math.isclose(f, 2.0) and math.isclose(v, 3.0)\nassert math.isclose(1.5 / (1 / f), v)\nprint(f'f = {f} Hz, v = {v} m/s')"
  },
  {
   "lvl": 2,
   "q": "A sound source in air doubles its frequency while the air temperature stays the same. What happens to (a) the wave speed, (b) the wavelength, and (c) the period?",
   "steps": [
    "① 속력은 매질(공기, 온도)이 정함 → 그대로",
    "② λ = v/f → f 2배 → λ 1/2",
    "③ T = 1/f → 1/2",
    "④ 함정: v = fλ에서 f만 보고 v 2배라고 하면 틀림"
   ],
   "ans": "(a) 그대로 (b) 절반 (c) 절반",
   "py": "import math\nv = 343.0\nf1, f2 = 440.0, 880.0\nassert math.isclose((v / f2) / (v / f1), 0.5)\nassert math.isclose((1 / f2) / (1 / f1), 0.5)\nprint('v same, lambda x', (v/f2)/(v/f1), ', T x', (1/f2)/(1/f1))"
  },
  {
   "lvl": 2,
   "q": "A displacement-versus-position (snapshot) graph of a wave on a string shows exactly 3 complete cycles over 0.90 m. The source vibrates at 50 Hz. Find the wavelength and the wave speed.",
   "steps": [
    "① 가로축이 위치 → 간격은 파장",
    "② λ = 0.90 m / 3 = 0.30 m",
    "③ v = fλ = 50 × 0.30 = 15 m/s",
    "④ 검산: 축이 시간이었다면 0.30 s는 주기 → 의미가 다름"
   ],
   "ans": "λ = 0.30 m, v = 15 m/s",
   "py": "import math\nlam = 0.90 / 3\nv = 50 * lam\nassert math.isclose(lam, 0.30) and math.isclose(v, 15.0)\nprint(f'lambda = {lam:.2f} m, v = {v:.0f} m/s')"
  },
  {
   "lvl": 3,
   "q": "(초음파 맥락) 3.0 MHz 펄스가 연부조직(1540 m/s)을 지난다. 파장(mm)과 주기(μs)를 구하고, 펄스가 2 사이클이라면 펄스 지속시간(pulse duration, μs)과 공간 펄스 길이(SPL, mm)를 구하라. 세 자리 유효숫자.",
   "steps": [
    "① λ = c/f = 1540/3.0×10⁶ = 5.13×10⁻⁴ m = 0.513 mm",
    "② T = 1/f = 0.333 μs",
    "③ PD = 2 × T = 0.667 μs (음원만으로 결정)",
    "④ SPL = 2 × λ = 1.03 mm (매질까지 필요)",
    "⑤ 검산: SPL = c × PD = 1540 × 0.667×10⁻⁶ = 1.03 mm ✓"
   ],
   "ans": "λ = 0.513 mm, T = 0.333 μs, PD = 0.667 μs, SPL = 1.03 mm",
   "py": "import math\nc, f, n = 1540.0, 3.0e6, 2\nlam_mm = c / f * 1e3\nT_us = 1 / f * 1e6\nPD_us, SPL_mm = n * T_us, n * lam_mm\nassert round(lam_mm, 3) == 0.513 and round(T_us, 3) == 0.333\nassert round(PD_us, 3) == 0.667 and round(SPL_mm, 2) == 1.03\nassert math.isclose(SPL_mm, c * PD_us * 1e-6 * 1e3)\nprint(f'lambda = {lam_mm:.3f} mm, T = {T_us:.3f} us, PD = {PD_us:.3f} us, SPL = {SPL_mm:.2f} mm')"
  }
 ],
 "traps": [
  {
   "wrong": "스피커에서 나온 공기 분자가 소리와 함께 귀까지 이동해 고막을 때린다.",
   "why": "파동은 에너지와 운동 패턴을 전달할 뿐 매질을 운반하지 않는다. 분자는 평형 위치 근처에서 앞뒤로 진동한다.",
   "fix": "소리는 이웃 분자 사이의 밀고 당김이 전해지는 것. 고막 근처의 공기 분자가 고막을 진동시킨다."
  },
  {
   "wrong": "시간축 그래프(y 대 t)에서 봉우리 간격이 0.02이므로 파장은 0.02 m다.",
   "why": "history graph의 가로축은 시간이다. 봉우리 간격은 주기 T(s)이지 파장이 아니다.",
   "fix": "T = 0.02 s → f = 50 Hz. 파장은 속력을 알아야 λ = v/f로 구한다."
  },
  {
   "wrong": "진동수를 2배로 올리면 v = fλ이므로 파동 속력도 2배가 된다.",
   "why": "v = fλ는 세 양의 관계일 뿐 원인을 말하지 않는다. 같은 매질에서 속력은 고정이므로 λ가 반으로 줄어 균형을 맞춘다.",
   "fix": "매질이 같으면 v 일정, f 2배 → λ 1/2.",
   "py": "v = 1540.0\nfor f in (2.5e6, 5.0e6):\n    print(f/1e6, 'MHz -> lambda', round(v / f * 1e3, 3), 'mm, v =', v)\nassert v / 5.0e6 == 0.5 * (v / 2.5e6)"
  },
  {
   "wrong": "교과서에 소리를 사인 곡선으로 그렸으니, 소리에서 공기 입자는 위아래로 진동하는 횡파다.",
   "why": "소리 그래프의 세로축은 압력(또는 밀도) 변화이고, 입자는 진행 방향으로 앞뒤 진동한다. 그래프 모양과 진동 방향을 혼동했다.",
   "fix": "공기·연부조직 속 소리와 초음파는 종파(compression·rarefaction)."
  }
 ],
 "essay": {
  "q": "파동이 에너지를 전달하지만 매질은 전달하지 않는다는 원리를 설명하고, 횡파와 종파의 구분, 그리고 진동수·속력·파장을 각각 무엇이 결정하는지를 진단 초음파의 예와 함께 논하라.",
  "intro": "파동은 매질 입자들이 제자리에서 진동하며 이웃에 운동을 넘겨 에너지를 멀리 전달하는 현상이다.",
  "body": [
   "매질은 연결된 진동자들의 줄로 모델링할 수 있으며, 각 입자는 평형점 근처에서 진동할 뿐 파동과 함께 이동하지 않는다.",
   "입자 진동이 진행 방향에 수직이면 횡파, 평행이면 종파이며, 전단 강성이 거의 없는 연부조직에서 진단 초음파는 압축과 희박이 반복되는 종파로 전파된다.",
   "진동수는 음원(변환자)이, 속력은 매질의 탄성과 밀도가, 파장은 λ = v/f로 둘이 함께 정한다. 따라서 같은 조직에서 주파수를 올리면 파장이 짧아진다.",
   "펄스 지속시간은 음원만으로, 공간 펄스 길이는 매질까지 고려해야 정해지며, 이 구분이 분해능 개념으로 이어진다."
  ],
  "concl": "파동 문제의 첫 단계는 각 양이 음원 몫인지 매질 몫인지 구분하는 것이며, 이 구분이 이후 경계·도플러·분해능 이해의 토대가 된다.",
  "kw": [
   "energy",
   "medium",
   "transverse",
   "longitudinal",
   "frequency",
   "wavelength",
   "source",
   "compression"
  ]
 },
 "rel": [
  "wv-wave-speed-medium",
  "wv-sound-waves",
  "wv-shm"
 ],
 "runs": [
  "2 MHz: T = 0.500 us, lambda = 0.770 mm\n 5 MHz: T = 0.200 us, lambda = 0.308 mm\n10 MHz: T = 0.100 us, lambda = 0.154 mm",
  "crest x(m): [0.075, 0.15, 0.225]\ntracked v = 15.0 m/s, lambda/T = 15.0 m/s"
 ]
},
{
 "id": "wv-wave-speed-medium",
 "s": "wv",
 "area": "파동·소리",
 "title": "파동 속력: v=fλ와 매질의 성질",
 "kw": [
  "wave speed",
  "v = fλ",
  "tension",
  "linear mass density",
  "bulk modulus",
  "stiffness",
  "density",
  "compressibility"
 ],
 "cues": [
  [
   "매질의 어떤 성질이 파동 속력을 정하며, 공식들의 공통 구조는 무엇인가?",
   "되돌리려는 성질(탄성·강성·장력)과 따라가기 싫어하는 성질(관성·밀도)의 비가 속력을 정한다. 공통 구조는 v = √(강성/관성)이며, 줄은 v = √(F_T/μ), 유체는 v = √(B/ρ), 고체 막대는 v = √(Y/ρ)이다."
  ],
  [
   "\"밀도가 크면 음속이 빠르다\"는 말은 왜 틀린 일반화인가? 공기·물·강철 비교로 설명하라.",
   "밀도만 보면 속력은 오히려 느려져야 한다(분모). 물과 강철이 공기보다 빠른 이유는 강성(B, Y)이 밀도보다 훨씬 더 큰 비율로 커지기 때문이다. 같은 강성이라면 밀도가 큰 쪽이 느리다."
  ],
  [
   "파동이 한 매질에서 다른 매질로 넘어갈 때 무엇이 유지되고 무엇이 바뀌는가? 그 이유는?",
   "진동수는 유지된다. 경계의 입자는 양쪽과 붙어 같은 박자로 움직여야 하기 때문이다(진동수가 다르면 경계가 찢어지거나 쌓인다). 속력은 새 매질이 정하고, 파장이 λ = v/f로 속력에 비례해 바뀐다."
  ],
  [
   "v = fλ를 보고 \"진동수를 올리면 속력이 올라간다\"고 판단하면 안 되는 이유와, 이 식이 실제로 하는 일은?",
   "v = fλ는 정의에 가까운 관계식(한 주기에 한 파장 이동)이지 원인을 말하지 않는다. 비분산 매질에서 속력은 매질이 고정하므로 f를 바꾸면 λ가 반비례로 바뀐다. 식은 세 양 중 두 개를 알 때 나머지를 구하는 도구다."
  ],
  [
   "공기 중 음속을 온도로 구하는 식은? 20 °C에서 왜 343 m/s인가?",
   "v = (331 m/s)√(T/273 K) (T는 켈빈, OpenStax College Physics 2e 식 17.2). 20 °C = 293 K를 넣으면 약 343 m/s다. 온도가 오르면 분자 운동이 빨라져 음속이 커진다. °F로 주어지면 먼저 °C, 다시 K로 바꾼다."
  ],
  [
   "초음파 장비는 왜 연부조직 음속을 1540 m/s로 \"가정\"하며, 실제 매질 음속이 다르면 무엇이 틀어지는가?",
   "장비는 왕복 시간만 재고 거리 = c × t/2로 환산하므로 하나의 c 값이 필요하다. 실제 음속이 가정값과 다르면 에코의 깊이(거리)가 잘못 표시된다(속도 오차 인공물). 상세는 \"매질별 음속과 1540 m/s 가정\" 주제."
  ]
 ],
 "notes": "## 1. 한눈에\n- **v = fλ**: 한 주기 T 동안 파동은 한 파장 λ만큼 간다 → v = λ/T = fλ. 모든 주기적 파동에 성립하는 관계.\n- **속력은 매질이 정한다**: v = √(복원(강성) / 관성(밀도)).\n  - 줄: v = √(F_T/μ) (F_T 장력, μ 선밀도 kg/m)\n  - 유체(기체·액체): v = √(B/ρ) (B 체적탄성률 bulk modulus, ρ 밀도) — OpenStax University Physics Vol. 1 식 17.4\n  - 고체 막대: v = √(Y/ρ) (Y 영률) — 같은 책 식 17.5\n  - 이상기체: v = √(γRT/M), 공기 근사 v = (331 m/s)√(T/273 K)\n- **경계에서 진동수는 유지**, 속력과 파장이 바뀐다.\n\n## 2. 원리 (모델과 직관)\n### 강성 vs 관성\n구슬-용수철 사슬을 떠올리자. 용수철이 단단할수록(강성↑) 앞 구슬이 움직이자마자 다음 구슬이 세게 밀려 신호가 빨리 전해진다. 구슬이 무거울수록(관성↑) 밀려도 늦게 움직여 신호가 느려진다. 그래서 v ∝ √(강성/관성). 단순조화운동의 ω = √(k/m)와 같은 구조라는 점에 주목하라.\n\n### 측정값으로 보는 매질별 음속\nOpenStax College Physics 2e 표 17.1의 값(기체 0 °C, 액체 20 °C):\n\n| 매질 | 음속 (m/s) | 비고 |\n|---|---|---|\n| Air (0 °C) | 331 | 20 °C에서 약 343 |\n| Helium (0 °C) | 965 | 가벼운 기체 → 빠름 |\n| Water, fresh (20 °C) | 1480 | 공기의 약 4.5배 |\n| Sea water (20 °C) | 1540 | |\n| Human tissue (20 °C) | 1540 | 장비 가정값과 같은 값 |\n| Lead | 1960 | 무겁고 비교적 무름 |\n| Steel | 5960 | 매우 단단 |\n\n### \"밀도가 크면 빠르다\"의 함정\n밀도는 분모에 있다. 강철(밀도 7.8×10³ kg/m³, OpenStax 표 11.1)이 공기(1.29 kg/m³)보다 약 6,000배 무거운데도 음속이 18배 빠른 것은, 유효 강성 ρv²가 그보다 훨씬 더 크기 때문이다. 아래 파이썬으로 ρv²를 계산하면 강철은 공기의 약 2백만 배다. 반대로 납은 강철보다 무겁지만 상대적으로 물러서 더 느리다.\n\n### 무엇이 무엇을 결정하나\n| 상황 | 바뀌는 것 | 그대로인 것 |\n|---|---|---|\n| 같은 매질, 음원 진동수 변경 | λ (반비례) | v |\n| 줄 장력 4배 | v 2배, 같은 f면 λ 2배 | f |\n| 다른 매질로 진입 | v, λ (같은 비율) | f |\n| 공기 온도 상승 | v 증가, λ 증가 | f |\n| 진폭 증가(보통 범위) | 세기 | v, f, λ |\n\n### 왜 경계에서 f가 유지되나\n경계의 한 점은 양쪽 매질에 모두 속한다. 왼쪽에서 초당 5백만 번 밀어 주면 그 점도 초당 5백만 번 움직이고, 오른쪽에도 그 박자로 전한다. 진동수가 달라진다면 경계에서 사이클이 생기거나 사라져야 하는데 그런 일은 없다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 매질의 성질이 주어졌나? → 속력 공식(√(F_T/μ), √(B/ρ), 331√(T/273))\n② 속력과 음원 진동수 → λ = v/f\n③ 경계 문제 → f 고정, 새 v로 새 λ\n④ 비율 질문 → 제곱근 주의(장력 4배 → v 2배)\n⑤ 단위: μ는 kg/m(g/m면 ÷1000), 온도는 K, °F → °C → K\n⑥ 검산: 단위 √(N/(kg/m)) = m/s, 극한(장력 0 → 파동 안 감)\n~~~\n\n## 4. 파이썬으로 계산·검산\n세 가지 속력 공식을 같은 틀로 계산하고 표값과 비교한다(B는 OpenStax College Physics 2e 표 5.3의 물 2.2×10⁹ N/m², γ·M은 University Physics Vol. 1의 공기 값).\n~~~python\nimport math\nv_string = math.sqrt(80.0 / 0.0050)                 # F_T = 80 N, mu = 5.0 g/m (예시)\nv_water = math.sqrt(2.2e9 / 1000.0)                 # B/rho\nv_air_gas = math.sqrt(1.4 * 8.31 * 293.15 / 0.02897)  # gamma R T / M\nv_air_331 = 331 * math.sqrt(293.15 / 273)\nprint(f'string = {v_string:.1f} m/s')\nprint(f'water  = {v_water:.0f} m/s (표 1480)')\nprint(f'air 20C = {v_air_gas:.1f} / {v_air_331:.1f} m/s (표 343)')\nassert math.isclose(v_water, 1480, rel_tol=0.01)\nassert math.isclose(v_air_gas, 343, rel_tol=0.005)\n~~~\n\"유효 강성\" ρv²를 거꾸로 계산해, 밀도만으로는 음속을 설명할 수 없음을 확인한다(값은 OpenStax 표 11.1·17.1).\n~~~python\nmedia = {'air 0C': (1.29, 331), 'water': (1000.0, 1480), 'steel': (7.8e3, 5960)}\nfor name, (rho, v) in media.items():\n    print(f'{name:>6}: rho = {rho:.3g} kg/m3, rho*v^2 = {rho*v*v:.3g} Pa')\nr_rho = 7.8e3 / 1.29\nr_stiff = (7.8e3 * 5960**2) / (1.29 * 331**2)\nprint(f'steel/air: density x{r_rho:.0f}, stiffness x{r_stiff:.2e}')\nassert r_stiff > r_rho * 100\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"진동수를 올리면 빨라진다\"** — 같은 매질에서 v는 그대로, λ가 줄어든다.\n- **\"밀도가 큰 매질일수록 소리가 빠르다\"** — 강성이 같다면 반대다. 빠른 이유는 강성.\n- **\"경계를 지나면 진동수가 바뀐다\"** — 진동수는 음원이 정하고 유지된다. 바뀌는 것은 v와 λ.\n- **제곱근 누락** — 장력 2배는 속력 √2배(1.41배)지 2배가 아니다.\n- **선밀도 단위** — 5.0 g/m을 5.0 kg/m로 넣으면 속력이 √1000 ≈ 32배 틀린다.\n- **온도 단위** — 331√(T/273)에 °C나 °F를 넣는 실수. 95 °F = 35 °C = 308 K.\n\n## 6. 초음파로 가는 다리\n- 연부조직 평균 음속 **1540 m/s(= 1.54 mm/μs)** 는 장비의 가정값이다. 이 가정에서 \"왕복 13 μs당 깊이 1 cm\"가 나온다.\n- 조직마다 강성·밀도가 달라 음속이 다르다. 조직별 정확한 수치는 출처 확인이 필요하므로 여기서 외우지 말고 \"매질별 음속과 1540 m/s 가정\" 주제에서 다룬다.\n- 경계에서 f가 유지되고 λ가 바뀐다는 원리는 굴절(Snell's law)과 반사(음향 임피던스 Z = ρc)로 이어진다. Z도 밀도와 음속의 곱이라는 점에서 \"매질이 정한다\"의 연장선이다.\n- SPI에서 \"Which of the following determines the speed of sound? (a) frequency (b) medium …\" 유형은 이 주제의 판단 그대로다: 답은 매질(stiffness와 density).\n\n> 메타인지 포인트: v = fλ를 \"원인→결과\" 식으로 읽고 있지 않은지 점검하라. 스스로에게 \"여기서 독립적으로 정해지는 양은 무엇이고, 따라서 바뀌는 양은 무엇인가?\"를 묻고 답할 수 있으면 이 주제를 이해한 것이다.",
 "sum": "파동 속력은 매질의 강성(장력·체적탄성률·영률)과 관성(선밀도·밀도)의 비로 정해지며(v = √(F_T/μ), √(B/ρ)), v = fλ는 세 양을 잇는 관계식일 뿐 진동수를 바꾸면 속력이 아니라 파장이 바뀐다. 경계를 지나도 진동수는 유지되고 속력과 파장이 함께 바뀌며, 밀도가 큰 물·강철에서 음속이 빠른 것은 강성이 훨씬 더 크기 때문이다.",
 "terms": [
  {
   "en": "wave speed",
   "ko": "파동 속력",
   "d": "파동 패턴이 이동하는 속력. 매질이 결정(입자 속도와 다름)"
  },
  {
   "en": "v = fλ",
   "ko": "파동 기본 관계식",
   "d": "한 주기에 한 파장 이동. WebAssign의 \"wave equation\""
  },
  {
   "en": "tension",
   "ko": "장력",
   "d": "줄을 당기는 힘 F_T(N). 클수록 줄의 파동이 빠름"
  },
  {
   "en": "linear mass density",
   "ko": "선밀도",
   "d": "μ = 질량/길이(kg/m). 클수록 느림"
  },
  {
   "en": "bulk modulus",
   "ko": "체적탄성률",
   "d": "B, 부피 압축에 대한 저항(Pa). 유체의 음속 √(B/ρ)"
  },
  {
   "en": "Young's modulus",
   "ko": "영률",
   "d": "Y, 길이 방향 변형에 대한 저항. 고체 막대 음속 √(Y/ρ)"
  },
  {
   "en": "stiffness",
   "ko": "강성",
   "d": "변형에 버티는 정도. SPI에서 \"stiff → faster\""
  },
  {
   "en": "compressibility",
   "ko": "압축률",
   "d": "강성의 반대 개념. 잘 압축될수록 느림"
  },
  {
   "en": "density",
   "ko": "밀도",
   "d": "ρ(kg/m³). 강성이 같다면 클수록 느림"
  },
  {
   "en": "nondispersive medium",
   "ko": "비분산 매질",
   "d": "진동수와 상관없이 속력이 같은 매질. 초음파 기초 계산의 전제"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A tuning fork produces a 440 Hz tone in air at 20 °C, where the speed of sound is 343 m/s. What is the wavelength? Round to three significant figures.",
   "steps": [
    "① λ = v/f",
    "② λ = 343/440",
    "③ λ = 0.780 m",
    "④ 검산: 단위 (m/s)/(1/s) = m ✓"
   ],
   "ans": "λ ≈ 0.780 m",
   "py": "lam = 343 / 440\nassert round(lam, 3) == 0.780\nprint(f'lambda = {lam:.3f} m')"
  },
  {
   "lvl": 2,
   "q": "A string has a linear mass density of 5.0 g/m and is under a tension of 80 N. (a) Find the speed of transverse waves on the string. (b) If one end is driven at 200 Hz, what is the wavelength?",
   "steps": [
    "① μ = 5.0 g/m = 0.0050 kg/m (단위 변환)",
    "② v = √(F_T/μ) = √(80/0.0050) = √16000",
    "③ v = 126 m/s (1.26×10² m/s)",
    "④ λ = v/f = 126.5/200 = 0.632 m",
    "⑤ 검산: √(N/(kg/m)) = m/s ✓"
   ],
   "ans": "(a) v ≈ 126 m/s (b) λ ≈ 0.632 m",
   "py": "import math\nmu = 5.0e-3\nv = math.sqrt(80 / mu)\nlam = v / 200\nassert round(v) == 126 and round(lam, 3) == 0.632\nprint(f'v = {v:.1f} m/s, lambda = {lam:.3f} m')"
  },
  {
   "lvl": 2,
   "q": "The tension in a string is quadrupled while the driving frequency is kept the same. By what factor do the wave speed and the wavelength change?",
   "steps": [
    "① v ∝ √F_T → √4 = 2배",
    "② f는 음원이 고정",
    "③ λ = v/f → 2배",
    "④ 함정: 장력 4배 → 속력 4배라고 하면 제곱근 누락"
   ],
   "ans": "속력 2배, 파장 2배 (진동수 불변)",
   "py": "import math\nmu, f = 0.005, 200.0\nv1, v2 = math.sqrt(50 / mu), math.sqrt(200 / mu)\nassert math.isclose(v2 / v1, 2.0)\nassert math.isclose((v2 / f) / (v1 / f), 2.0)\nprint('v x', v2 / v1, ', lambda x', (v2 / f) / (v1 / f))"
  },
  {
   "lvl": 2,
   "q": "On a summer afternoon in Austin the air temperature is 95 °F. Using v = (331 m/s)√(T/273 K), estimate the speed of sound. Round to three significant figures.",
   "steps": [
    "① °F → °C: (95 − 32) × 5/9 = 35 °C",
    "② °C → K: 35 + 273 = 308 K",
    "③ v = 331 × √(308/273) = 331 × 1.062",
    "④ v ≈ 352 m/s",
    "⑤ 검산: 20 °C의 343보다 약간 큼 ✓"
   ],
   "ans": "v ≈ 352 m/s",
   "py": "import math\nT_C = (95 - 32) * 5 / 9\nT_K = T_C + 273\nv = 331 * math.sqrt(T_K / 273)\nassert math.isclose(T_C, 35.0) and round(v) == 352\nprint(f'T = {T_C:.0f} C = {T_K:.0f} K, v = {v:.0f} m/s')"
  },
  {
   "lvl": 3,
   "q": "(초음파 맥락) 물의 체적탄성률 B = 2.2×10⁹ Pa, 밀도 1000 kg/m³ (OpenStax 표값)로 물 속 음속을 계산하라. 그다음 5.0 MHz 초음파가 연부조직(1540 m/s)에서 물(1480 m/s, 표 17.1)로 들어갈 때 진동수와 파장(mm)은 각각 어떻게 되는가?",
   "steps": [
    "① v_water = √(B/ρ) = √(2.2×10⁹/1000) = 1483 m/s ≈ 1.48×10³ m/s (표값 1480과 일치)",
    "② 경계에서 f 유지 → 5.0 MHz",
    "③ 조직: λ = 1540/5.0×10⁶ = 0.308 mm",
    "④ 물: λ = 1480/5.0×10⁶ = 0.296 mm",
    "⑤ λ 비 = 속력 비 = 1480/1540 = 0.961"
   ],
   "ans": "물 음속 ≈ 1.48×10³ m/s; f = 5.0 MHz 유지; λ: 0.308 mm → 0.296 mm",
   "py": "import math\nv_w = math.sqrt(2.2e9 / 1000)\nf = 5.0e6\nlam_t, lam_w = 1540 / f * 1e3, 1480 / f * 1e3\nassert math.isclose(v_w, 1480, rel_tol=0.01)\nassert math.isclose(lam_t, 0.308) and math.isclose(lam_w, 0.296)\nassert math.isclose(lam_w / lam_t, 1480 / 1540)\nprint(f'v_water = {v_w:.0f} m/s, lambda {lam_t:.3f} -> {lam_w:.3f} mm')"
  }
 ],
 "traps": [
  {
   "wrong": "강철은 공기보다 훨씬 밀도가 크므로, 밀도가 클수록 음속이 빠르다는 법칙이 성립한다.",
   "why": "상관을 원인으로 착각했다. v = √(강성/밀도)에서 밀도는 분모다. 강철이 빠른 것은 강성이 밀도보다 훨씬 큰 비율로 크기 때문이다.",
   "fix": "강성이 같다면 밀도가 큰 쪽이 느리다. 납(1960 m/s)은 강철(5960 m/s)보다 무겁지만 느리다(OpenStax 표 17.1).",
   "py": "rho_air, v_air = 1.29, 331\nrho_st, v_st = 7.8e3, 5960\nprint('density ratio', round(rho_st / rho_air), ', stiffness ratio', f'{(rho_st*v_st**2)/(rho_air*v_air**2):.2e}')\nassert (rho_st * v_st**2) / (rho_air * v_air**2) > rho_st / rho_air"
  },
  {
   "wrong": "초음파가 근육에서 지방으로 들어가면 음속이 바뀌므로 진동수도 같은 비율로 바뀐다.",
   "why": "진동수는 음원(변환자)이 정하며 경계의 입자는 양쪽과 같은 박자로 움직인다.",
   "fix": "f는 유지되고 λ = v/f가 음속에 비례해 바뀐다."
  },
  {
   "wrong": "줄의 장력을 2배로 하면 v = √(F_T/μ)에서 속력이 2배가 된다.",
   "why": "제곱근을 빠뜨렸다.",
   "fix": "장력 2배 → 속력 √2 ≈ 1.41배. 속력 2배가 되려면 장력 4배.",
   "py": "import math\nprint('tension x2 -> v x', round(math.sqrt(2), 3), '; tension x4 -> v x', math.sqrt(4))\nassert math.isclose(math.sqrt(4), 2.0)"
  },
  {
   "wrong": "선밀도가 5.0 g/m이므로 v = √(80/5.0) = 4.0 m/s.",
   "why": "g/m을 kg/m로 바꾸지 않았다. SI에서 μ는 kg/m.",
   "fix": "μ = 0.0050 kg/m → v = √(80/0.0050) = 126 m/s. 결과가 √1000배 차이 난다."
  }
 ],
 "essay": {
  "q": "파동 속력을 결정하는 매질의 성질을 강성과 관성의 관점에서 설명하고, v = fλ의 올바른 해석과 경계에서 진동수가 유지되는 이유를 논하라. 초음파 장비의 1540 m/s 가정과의 연결도 포함하라.",
  "intro": "파동 속력은 음원이 아니라 매질이 정하며, 매질이 변형에서 되돌아오려는 강성과 움직임에 저항하는 관성의 비로 결정된다.",
  "body": [
   "줄은 v = √(F_T/μ), 유체는 v = √(B/ρ), 고체는 v = √(Y/ρ)로, 모두 √(강성/관성) 구조이며 단순조화운동의 ω = √(k/m)와 같은 꼴이다.",
   "밀도는 분모에 있으므로 밀도만 커지면 느려진다. 물과 강철이 공기보다 빠른 것은 강성이 밀도보다 훨씬 큰 비율로 커지기 때문이다.",
   "v = fλ는 한 주기에 한 파장 이동한다는 관계식이며, 같은 매질에서 진동수를 바꾸면 속력은 그대로이고 파장이 반비례로 바뀐다.",
   "경계의 입자는 양쪽 매질에 속해 같은 박자로 진동해야 하므로 진동수가 유지되고, 속력과 파장이 새 매질에 맞게 바뀐다.",
   "초음파 장비는 거리 = c·t/2 환산을 위해 연부조직 음속을 1540 m/s로 가정하며, 실제 음속이 다르면 깊이 표시 오차가 생긴다."
  ],
  "concl": "결국 \"속력은 매질, 진동수는 음원, 파장은 둘의 결과\"라는 인과 구조를 잡으면 경계·굴절·거리 계산 문제를 일관되게 풀 수 있다.",
  "kw": [
   "stiffness",
   "density",
   "bulk modulus",
   "tension",
   "v = fλ",
   "frequency",
   "boundary",
   "1540"
  ]
 },
 "rel": [
  "wv-wave-basics",
  "wv-sound-speed-tissue",
  "mc-density-elasticity"
 ],
 "runs": [
  "string = 126.5 m/s\nwater  = 1483 m/s (표 1480)\nair 20C = 343.1 / 343.0 m/s (표 343)",
  "air 0C: rho = 1.29 kg/m3, rho*v^2 = 1.41e+05 Pa\n water: rho = 1e+03 kg/m3, rho*v^2 = 2.19e+09 Pa\n steel: rho = 7.8e+03 kg/m3, rho*v^2 = 2.77e+11 Pa\nsteel/air: density x6047, stiffness x1.96e+06"
 ]
},
{
 "id": "wv-sound-waves",
 "s": "wv",
 "area": "파동·소리",
 "title": "소리: 압축·희박과 압력 진폭",
 "kw": [
  "compression",
  "rarefaction",
  "pressure amplitude",
  "displacement amplitude",
  "audible range",
  "infrasound",
  "ultrasound",
  "acoustic variables"
 ],
 "cues": [
  [
   "소리를 \"압력파(pressure wave)\"로 보는 이유는 무엇인가?",
   "종파에서 입자들이 앞뒤로 움직이면 어떤 곳은 몰리고(압축, compression) 어떤 곳은 벌어져(희박, rarefaction) 압력과 밀도가 주기적으로 오르내린다. 귀·마이크·초음파 변환자가 실제로 감지하는 것이 이 압력 변화이므로, 소리를 압력의 파동으로 기술하는 것이 측정과 직결된다."
  ],
  [
   "입자 변위가 최대인 곳과 압력 변화가 최대인 곳은 같은가? 왜 그런가?",
   "다르다. 압력 변화는 이웃 입자 간 변위의 차이(얼마나 몰렸나)에 비례하므로, 변위가 0이고 양옆 입자가 그쪽으로 몰려드는 지점에서 압력 변화가 최대다. 그래서 변위 파동과 압력 파동은 1/4 파장(90°) 어긋난다."
  ],
  [
   "가청음·초저주파·초음파를 나누는 기준은 무엇인가? 세기는 기준이 되는가?",
   "기준은 진동수뿐이다. 대략 20 Hz 미만은 초저주파(infrasound), 20 Hz–20 kHz는 가청음(audible), 20 kHz 초과는 초음파(ultrasound)다. 초음파는 \"너무 큰 소리\"가 아니라 사람 귀가 반응하지 않는 높은 진동수의 소리다."
  ],
  [
   "압력 진폭(pressure amplitude)이 2배가 되면 세기는 몇 배가 되는가? 어떤 식을 쓰나?",
   "I = Δp²/(2ρv) (OpenStax College Physics 2e 식 17.11)이므로 세기는 압력 진폭의 제곱에 비례해 4배가 된다. 데시벨로는 약 +6 dB다."
  ],
  [
   "SPI에서 말하는 acoustic variables는 무엇이며, 왜 \"변하는 양\"으로 정의하는가?",
   "음파가 지나갈 때 주기적으로 변하는 양으로 흔히 압력(pressure), 밀도(density), 입자 운동(particle motion, distance)을 든다. 이 양들이 진동해야 그것이 음파라는 판정 기준이 되며, 전자기파와 구분하는 근거이기도 하다."
  ],
  [
   "소리는 진공에서 전파되지 않지만 빛은 되는 이유는? 이 차이가 초음파 검사에서 갖는 의미는?",
   "소리는 매질 입자의 밀고 당김으로 전달되는 역학적 파동이라 매질이 없으면 전할 것이 없다. 빛은 전기장·자기장의 진동이라 매질이 필요 없다. 초음파 검사에서 변환자와 피부 사이 공기층을 젤로 없애는 것도 소리가 매질을 통해서만, 그것도 매질 성질에 따라 전달되기 때문이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 소리(sound)는 매질 속 **종파(longitudinal wave)**: 입자가 진행 방향으로 앞뒤 진동한다.\n- **압축(compression)**: 입자가 몰려 압력·밀도가 평균보다 높은 곳. **희박(rarefaction)**: 벌어져 압력·밀도가 낮은 곳. 압축에서 다음 압축까지가 λ, 압축에서 이웃 희박까지는 λ/2.\n- 소리는 **압력 변화의 파동**으로 기술한다: 압력 진폭(pressure amplitude) Δp는 대기압(또는 평균 압력)에서 벗어난 최대량.\n- 세기와 압력 진폭: I = Δp²/(2ρv) (OpenStax College Physics 2e 식 17.11). **세기 ∝ Δp²**.\n- 진동수 범위: 초저주파(infrasound) < 약 20 Hz < 가청(audible) < 약 20 kHz < 초음파(ultrasound). 진단 초음파는 대략 2–15 MHz 수준.\n\n## 2. 원리 (모델과 직관)\n### 변위가 압력을 만든다\n줄지어 선 공기 분자를 생각하자. 어떤 순간 왼쪽 분자는 오른쪽으로, 오른쪽 분자는 왼쪽으로 밀려 있으면 그 사이가 몰려 압축이 된다. 즉 **압력 변화는 변위 자체가 아니라 변위의 \"차이\"(기울기)** 에 비례한다. 그 결과:\n\n| 지점 | 입자 변위 | 압력·밀도 변화 |\n|---|---|---|\n| 압축 중심 | 0 (양옆이 몰려옴) | 최대(+) |\n| 희박 중심 | 0 (양옆이 멀어짐) | 최대(−) |\n| 압축과 희박 사이 | 최대(±) | 0 |\n\n변위 파동과 압력 파동은 1/4 파장 어긋나 있다. 마이크와 변환자는 압력에 반응하므로 \"어디가 최대냐\"를 물을 때 어느 양을 말하는지 확인해야 한다.\n\n### 얼마나 작은 변화인가\nOpenStax College Physics 2e 17.3에 따르면 들을 수 있는 가장 약한 소리에서 압력 변화는 10⁻⁹ atm보다 작고, 공기 분자의 진동 폭은 분자 하나의 지름보다 작다. 귀는 대기압 위에 얹힌 극히 작은 출렁임을 감지하는 셈이다. 소리는 \"바람\"이 아니다 — 순 흐름 없이 압력만 출렁인다.\n\n### 진동수로만 나눈다\n| 범위 | 진동수 | 공기 중 파장(343 m/s) | 예 |\n|---|---|---|---|\n| infrasound | 약 20 Hz 미만 | 17 m 초과 | 지진·코끼리 소리 |\n| audible | 약 20 Hz–20 kHz | 약 17 m – 1.7 cm | 말소리, 음악 |\n| ultrasound | 20 kHz 초과 | 1.7 cm 미만 | 박쥐, 진단 초음파 |\n| 진단 초음파 | 대략 2–15 MHz | (조직 1540 m/s에서 약 0.77–0.10 mm) | 영상 |\n\n세기(크기)는 분류 기준이 아니다. 아주 약한 초음파도 초음파이고, 아주 큰 100 Hz도 가청음이다.\n\n### 무엇이 무엇을 결정하나\n- 높낮이(pitch) ← 진동수(음원).\n- 크기(loudness) ← 압력 진폭(세기 ∝ Δp²), 데시벨로 표현 — 상세는 \"데시벨과 소리 수준\" 주제.\n- 같은 Δp라도 매질의 ρv(음향 임피던스)가 크면 세기가 작다: I = Δp²/(2ρv). 이 ρv가 곧 음향 임피던스 Z다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 분류 문제 → 진동수만 보고 20 Hz / 20 kHz 경계로 판정\n② 압력-세기 → I = Δp²/(2ρv), ρ와 v는 같은 매질·같은 온도 값\n③ 비율 → Δp k배 → I k²배 → +20 log₁₀ k dB\n④ 위치 문제 → 압축-압축 = λ, 압축-희박 = λ/2\n⑤ 검산: 단위 Pa²/((kg/m³)(m/s)) = W/m², 세기는 항상 양수\n~~~\n\n## 4. 파이썬으로 계산·검산\n압력 진폭에서 세기와 소리 수준을 구한다(0 °C 공기: ρ = 1.29 kg/m³, v = 331 m/s, OpenStax 표값). 압력 진폭 2배가 세기 4배(+6.02 dB)인지 확인.\n~~~python\nimport math\nrho, v, I0 = 1.29, 331.0, 1e-12\ndef intensity(dp_Pa):\n    return dp_Pa**2 / (2 * rho * v)\nfor dp in (0.020, 0.200, 0.400):\n    I = intensity(dp)\n    print(f'dp = {dp:.3f} Pa -> I = {I:.3e} W/m^2, {10*math.log10(I/I0):.1f} dB')\nassert math.isclose(intensity(0.4) / intensity(0.2), 4.0)\nassert math.isclose(10 * math.log10(4.0), 6.02, abs_tol=0.01)\n~~~\n변위 파동 s(x) = s_max sin(kx)에서 압력 변화 Δp ∝ −(ds/dx)를 수치 미분해, 변위가 0인 곳에서 압력 변화가 최대임을 확인한다.\n~~~python\nimport math\nlam = 1.0\nk = 2 * math.pi / lam\ns = lambda x: math.sin(k * x)\ndp = lambda x, h=1e-6: -(s(x + h) - s(x - h)) / (2 * h)   # 압력 변화 ∝ -ds/dx\nfor x in (0.0, 0.25, 0.5):\n    print(f'x = {x:.2f} lambda: displacement = {s(x):+.3f}, pressure ~ {dp(x)/k:+.3f}')\nassert abs(s(0.0)) < 1e-12 and math.isclose(abs(dp(0.0)) / k, 1.0, rel_tol=1e-6)\nassert math.isclose(s(0.25), 1.0) and abs(dp(0.25)) < 1e-6\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"초음파는 너무 커서 안 들린다\"** — 진동수가 높아서 귀가 반응하지 않는 것이다.\n- **\"압축 지점에서 입자 변위가 최대\"** — 압축 중심에서 변위는 0, 압력 변화가 최대다.\n- **\"압력 진폭 2배면 세기 2배\"** — 세기는 Δp²에 비례해 4배(+6 dB).\n- **\"소리는 공기의 흐름\"** — 순 흐름(바람) 없이 압력이 출렁일 뿐이다.\n- **\"압축-희박 거리 = 한 파장\"** — 반 파장이다.\n- **\"소리의 압력 = 대기압\"** — Δp는 평균 압력에서의 작은 편차다. 세기 계산에 대기압 101 kPa를 넣으면 터무니없는 값이 나온다.\n\n## 6. 초음파로 가는 다리\n- 초음파 변환자는 압력 변화를 만들고(송신) 되돌아온 압력 변화를 전압으로 바꾼다(수신, 압전 효과) — 상세는 \"압전 효과와 변환자\" 주제.\n- **음향 변수(acoustic variables)**: 압력, 밀도, 입자 운동. SPI에서 \"Which is NOT an acoustic variable?\" 유형으로 나온다.\n- I = Δp²/(2ρv)의 분모 ρv는 **음향 임피던스 Z = ρc**다. 경계에서 Z가 다르면 반사가 생긴다 — 상세는 \"반사·투과와 음향 임피던스\" 주제.\n- 펄스 안의 **최대 압축(peak compressional pressure)**과 **최대 희박(peak rarefactional pressure)**은 안전 지표와 연결된다. 희박 압력이 캐비테이션 관련 지표(MI)의 바탕이 되는데, 구체적 한계값은 장비 매뉴얼·기관 지침을 확인 — 상세는 \"생물학적 효과와 ALARA\" 주제.\n\n> 메타인지 포인트: \"압력\"과 \"변위\"를 섞어 말하고 있지 않은지 점검하라. 그림 하나를 보고 압축·희박 위치를 짚은 뒤 그 지점의 변위가 몇인지 즉답할 수 있다면 모델이 잡힌 것이고, 망설여진다면 변위의 \"차이\"가 압력을 만든다는 문장으로 돌아가라.",
 "sum": "소리는 매질 입자가 앞뒤로 진동하는 종파로, 입자가 몰린 압축(compression)과 벌어진 희박(rarefaction)이 반복되며 압력·밀도가 출렁이는 압력파로 기술한다. 압력 변화는 변위의 차이에 비례해 변위 파동과 1/4 파장 어긋나고, 세기는 I = Δp²/(2ρv)로 압력 진폭 제곱에 비례하며, 가청음·초저주파·초음파는 세기가 아니라 진동수(약 20 Hz, 20 kHz 경계)로만 나뉜다.",
 "terms": [
  {
   "en": "compression",
   "ko": "압축",
   "d": "입자가 몰려 압력·밀도가 높은 영역"
  },
  {
   "en": "rarefaction",
   "ko": "희박",
   "d": "입자가 벌어져 압력·밀도가 낮은 영역. 발음 rair-uh-FAK-shun"
  },
  {
   "en": "pressure amplitude",
   "ko": "압력 진폭",
   "d": "Δp, 평균 압력으로부터 최대 편차(Pa). 세기 ∝ Δp²"
  },
  {
   "en": "displacement amplitude",
   "ko": "변위 진폭",
   "d": "입자 위치의 최대 이동. 압력 파동과 90° 어긋남"
  },
  {
   "en": "acoustic variables",
   "ko": "음향 변수",
   "d": "pressure, density, particle motion. SPI 정의 문제 단골"
  },
  {
   "en": "audible range",
   "ko": "가청 범위",
   "d": "약 20 Hz–20 kHz"
  },
  {
   "en": "infrasound",
   "ko": "초저주파",
   "d": "약 20 Hz 미만"
  },
  {
   "en": "ultrasound",
   "ko": "초음파",
   "d": "20 kHz 초과. 진단 초음파는 대략 2–15 MHz 수준"
  },
  {
   "en": "pitch / loudness",
   "ko": "음높이 / 크기",
   "d": "각각 진동수와 세기(압력 진폭)에 대응"
  },
  {
   "en": "peak rarefactional pressure",
   "ko": "최대 희박 압력",
   "d": "펄스에서 가장 낮은 압력. 안전 지표(MI)와 연결"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Classify each frequency as infrasound, audible sound, or ultrasound: 15 Hz, 440 Hz, 25 kHz, 7.5 MHz.",
   "steps": [
    "① 경계: 약 20 Hz, 약 20 kHz",
    "② 15 Hz < 20 Hz → infrasound",
    "③ 440 Hz → audible",
    "④ 25 kHz > 20 kHz → ultrasound",
    "⑤ 7.5 MHz → ultrasound (진단 영역)"
   ],
   "ans": "15 Hz 초저주파, 440 Hz 가청음, 25 kHz 초음파, 7.5 MHz 초음파",
   "py": "def kind(f):\n    return 'infrasound' if f < 20 else ('audible' if f <= 20e3 else 'ultrasound')\nres = [kind(f) for f in (15, 440, 25e3, 7.5e6)]\nassert res == ['infrasound', 'audible', 'ultrasound', 'ultrasound']\nprint(res)"
  },
  {
   "lvl": 2,
   "q": "A sound wave in air at 0 °C (ρ = 1.29 kg/m³, v = 331 m/s) has a pressure amplitude of 0.200 Pa. Determine its intensity and its sound intensity level in decibels. Round the level to three significant figures.",
   "steps": [
    "① I = Δp²/(2ρv)",
    "② Δp² = 0.0400 Pa²; 2ρv = 2 × 1.29 × 331 = 854 kg/(m²·s)",
    "③ I = 0.0400/854 = 4.68×10⁻⁵ W/m²",
    "④ β = 10 log₁₀(I/10⁻¹²) = 10 log₁₀(4.68×10⁷)",
    "⑤ β = 76.7 dB"
   ],
   "ans": "I ≈ 4.68×10⁻⁵ W/m², β ≈ 76.7 dB",
   "py": "import math\nI = 0.200**2 / (2 * 1.29 * 331)\nbeta = 10 * math.log10(I / 1e-12)\nassert math.isclose(I, 4.68e-5, rel_tol=0.005) and round(beta, 1) == 76.7\nprint(f'I = {I:.3e} W/m^2, beta = {beta:.1f} dB')"
  },
  {
   "lvl": 2,
   "q": "If the pressure amplitude of a sound wave is tripled (same medium), by what factor does the intensity change, and how many decibels does the level increase?",
   "steps": [
    "① I ∝ Δp²",
    "② 3² = 9 → 세기 9배",
    "③ Δβ = 10 log₁₀ 9 = 20 log₁₀ 3",
    "④ Δβ ≈ 9.54 dB"
   ],
   "ans": "세기 9배, 약 +9.54 dB",
   "py": "import math\nratio = 3**2\ndB = 10 * math.log10(ratio)\nassert ratio == 9 and math.isclose(dB, 20 * math.log10(3))\nassert round(dB, 2) == 9.54\nprint(f'I x{ratio}, +{dB:.2f} dB')"
  },
  {
   "lvl": 2,
   "q": "Using v = 343 m/s (air at 20 °C), find the wavelengths at the lower (20 Hz) and upper (20 kHz) limits of human hearing.",
   "steps": [
    "① λ = v/f",
    "② 20 Hz: 343/20 = 17.2 m (≈ 17 m)",
    "③ 20 kHz: 343/20000 = 0.0172 m = 1.72 cm",
    "④ 진동수 1000배 → 파장 1/1000 ✓"
   ],
   "ans": "20 Hz: 약 17.2 m, 20 kHz: 약 1.72 cm",
   "py": "import math\nlo, hi = 343 / 20, 343 / 20e3\nassert math.isclose(lo, 17.15) and math.isclose(hi * 100, 1.715)\nassert math.isclose(lo / hi, 1000)\nprint(f'20 Hz -> {lo:.1f} m, 20 kHz -> {hi*100:.2f} cm')"
  },
  {
   "lvl": 3,
   "q": "(초음파 맥락) 7.5 MHz 초음파가 연부조직(1540 m/s)을 지난다. 한 압축 중심에서 다음 압축 중심까지의 거리와, 압축 중심에서 이웃 희박 중심까지의 거리를 mm로 구하라(세 자리 유효숫자). 또 압축 중심에서 입자 변위는 얼마인가?",
   "steps": [
    "① λ = c/f = 1540/7.5×10⁶ = 2.05×10⁻⁴ m",
    "② 압축-압축 = λ = 0.205 mm",
    "③ 압축-희박 = λ/2 = 0.103 mm",
    "④ 압축 중심: 변위 0, 압력 변화 최대(변위와 압력은 1/4 파장 어긋남)"
   ],
   "ans": "0.205 mm, 0.103 mm, 압축 중심의 변위 = 0",
   "py": "import math\nlam_mm = 1540 / 7.5e6 * 1e3\nhalf = lam_mm / 2\nassert round(lam_mm, 3) == 0.205 and round(half, 3) == 0.103\nk = 2 * math.pi / lam_mm\n# 압력 최대(-ds/dx 최대)인 x에서 변위 s = sin(kx) = 0\nx_comp = 0.0\nassert abs(math.sin(k * x_comp)) < 1e-12\nprint(f'lambda = {lam_mm:.3f} mm, half = {half:.3f} mm, displacement at compression = 0')"
  }
 ],
 "traps": [
  {
   "wrong": "개 호루라기 소리가 사람에게 안 들리는 것은 소리가 너무 커서 귀가 감당하지 못하기 때문이다.",
   "why": "들리는지 여부는 세기가 아니라 진동수로 정해진다. 20 kHz 위는 사람 귀의 반응 범위 밖이다.",
   "fix": "초음파 = 20 kHz 초과 진동수. 약해도 초음파, 커도 가청 범위 진동수면 가청음."
  },
  {
   "wrong": "압축 영역은 입자가 가장 많이 움직인 곳이므로 압축 중심에서 입자 변위가 최대다.",
   "why": "압력은 변위 자체가 아니라 이웃 입자 간 변위 차이(몰림)에 비례한다. 압축 중심에서는 양옆 입자가 그쪽으로 이동해 있을 뿐 중심 입자의 변위는 0이다.",
   "fix": "압축·희박 중심: 변위 0, 압력 변화 최대. 그 사이 지점: 변위 최대, 압력 변화 0."
  },
  {
   "wrong": "압력 진폭이 2배가 되었으니 세기도 2배, 즉 +3 dB이다.",
   "why": "세기는 압력 진폭의 제곱에 비례한다(I = Δp²/(2ρv)). 진폭비에는 20 log를 써야 한다.",
   "fix": "세기 4배 → +6.02 dB (= 20 log₁₀ 2).",
   "py": "import math\nprint('10log2 =', round(10*math.log10(2), 2), 'dB (wrong), 20log2 =', round(20*math.log10(2), 2), 'dB (right)')\nassert math.isclose(20 * math.log10(2), 10 * math.log10(4))"
  },
  {
   "wrong": "소리의 압력은 대기압이므로 I = (101,000 Pa)²/(2ρv)로 세기를 계산한다.",
   "why": "Δp는 평균(대기) 압력에서의 편차다. 대기압 자체는 소리가 없어도 존재한다.",
   "fix": "압력 진폭 Δp(보통 Pa 이하 수준)를 넣는다. 결과가 W/m² 수천만 단위라면 대기압을 넣었다는 신호."
  }
 ],
 "essay": {
  "q": "소리를 압축과 희박의 압력파로 설명하고, 입자 변위와 압력 변화의 위상 관계, 압력 진폭과 세기의 관계, 그리고 가청음·초음파의 구분 기준을 논하라. 초음파 변환자·음향 임피던스와의 연결을 포함하라.",
  "intro": "소리는 매질 입자가 진행 방향으로 앞뒤 진동하는 종파이며, 그 결과 압력과 밀도가 주기적으로 오르내리는 압력파로 기술된다.",
  "body": [
   "입자가 몰린 압축과 벌어진 희박이 번갈아 나타나며, 압축에서 다음 압축까지가 한 파장, 압축에서 희박까지가 반 파장이다.",
   "압력 변화는 이웃 입자 간 변위의 차이에 비례하므로 압축·희박 중심에서 변위는 0이고 압력 변화가 최대이며, 변위 파동과 압력 파동은 1/4 파장 어긋난다.",
   "세기는 I = Δp²/(2ρv)로 압력 진폭의 제곱에 비례하므로 압력 진폭 2배는 세기 4배(+6 dB)이고, 분모의 ρv는 음향 임피던스 Z다.",
   "가청음·초저주파·초음파는 세기가 아니라 진동수(약 20 Hz, 20 kHz 경계)로만 구분하며, 진단 초음파는 대략 2–15 MHz 수준이다.",
   "변환자는 압력 변화를 만들고 되돌아온 압력 변화를 전압으로 바꾸며, 압력·밀도·입자 운동은 SPI의 음향 변수다."
  ],
  "concl": "소리를 \"압력의 출렁임\"으로 이해하면 세기·데시벨·임피던스·변환자 원리가 하나의 그림으로 연결된다.",
  "kw": [
   "compression",
   "rarefaction",
   "pressure amplitude",
   "intensity",
   "frequency",
   "ultrasound",
   "acoustic impedance",
   "acoustic variables"
  ]
 },
 "rel": [
  "wv-wave-basics",
  "wv-intensity-power",
  "wv-decibels"
 ],
 "runs": [
  "dp = 0.020 Pa -> I = 4.684e-07 W/m^2, 56.7 dB\ndp = 0.200 Pa -> I = 4.684e-05 W/m^2, 76.7 dB\ndp = 0.400 Pa -> I = 1.874e-04 W/m^2, 82.7 dB",
  "x = 0.00 lambda: displacement = +0.000, pressure ~ -1.000\nx = 0.25 lambda: displacement = +1.000, pressure ~ -0.000\nx = 0.50 lambda: displacement = +0.000, pressure ~ +1.000"
 ]
}
);
