/* 일반물리 코넬 노트 데이터 (ea5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ea-pulse-echo-timing",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "펄스-에코 원리와 시간 계산",
 "kw": [
  "pulse-echo principle",
  "range equation",
  "13 μs rule",
  "pulse repetition period",
  "pulse repetition frequency",
  "duty factor",
  "frame rate",
  "range ambiguity"
 ],
 "cues": [
  [
   "초음파 장비는 깊이를 어떻게 \"아는가\"? 실제로 측정하는 양과 가정하는 양을 구분하라.",
   "장비가 실제로 재는 것은 펄스를 보낸 뒤 에코가 돌아올 때까지의 왕복 시간(round-trip time) t뿐이다. 음속은 재지 않고 연부조직 평균 1540 m/s로 가정해 range equation d = c·t/2로 깊이를 계산한다. 그래서 실제 음속이 다르면 깊이가 틀리게 표시된다(speed error artifact)."
  ],
  [
   "13 μs 규칙(13 μs rule)은 어디서 나오는가? 숫자를 유도해 보라.",
   "깊이 1 cm의 반사체까지 왕복 경로는 2 cm = 20 mm이다. 1540 m/s = 1.54 mm/μs이므로 t = 20 mm ÷ 1.54 mm/μs ≈ 13 μs. 즉 왕복 13 μs마다 깊이 1 cm이며, 이 규칙은 1540 m/s 가정이 들어 있을 때만 성립한다."
  ],
  [
   "최대 PRF(pulse repetition frequency)를 결정하는 것은 무엇이고, 조작자는 그것을 어떻게 바꾸는가?",
   "한 펄스의 가장 깊은 에코가 돌아오기 전에 다음 펄스를 보내면 안 되므로, 최대 영상 깊이(imaging depth)가 최소 PRP를 정하고 PRF_max = c/(2·d_max)가 된다. 변환자 주파수와는 무관하다. 조작자는 깊이(depth) 설정을 바꿔 PRF를 간접적으로 바꾼다 — 깊이 2배면 PRF_max는 1/2."
  ],
  [
   "duty factor는 무엇이고, 영상용 펄스파와 연속파(CW)에서 각각 얼마쯤인가? 어디에 쓰이나?",
   "duty factor = PD/PRP, 즉 송신하는 시간의 비율이다. 영상용 펄스파는 대부분의 시간을 듣는 데 쓰므로 매우 작고(예시 계산에서 1% 미만), CW는 항상 송신하므로 1(100%)이다. 시간 평균 세기 = 펄스 평균 세기 × duty factor 관계로 노출량(생물학적 효과) 판단에 쓰인다."
  ],
  [
   "심장 영상에서 프레임률(frame rate)이 너무 낮다. 무엇을 먼저 조정하고, 주파수를 바꾸는 것은 왜 직접적 해결이 아닌가?",
   "프레임률 = PRF ÷ (주사선 수 × 초점 수)이므로 깊이를 줄이거나(PRF 증가), 섹터 폭·선 밀도를 줄이거나(주사선 감소), 초점 수(focal zones)를 줄인다. 변환자 주파수는 이 식에 들어 있지 않아 프레임률을 직접 결정하지 않는다."
  ],
  [
   "range ambiguity artifact는 어떤 조건에서 생기며, 반사체는 실제보다 얕게·깊게 중 어디에 표시되나?",
   "PRF가 너무 높아 PRP가 깊은 반사체의 왕복 시간보다 짧을 때 생긴다. 이전 펄스의 깊은 에코가 다음 펄스 뒤에 도착하면 장비는 그것을 새 펄스의 에코로 보고 시간을 짧게 재므로 실제보다 얕게 표시한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 초음파 장비는 거리를 직접 재지 않는다. **왕복 시간(round-trip time)**을 재고, 음속을 **1540 m/s로 가정**해 깊이로 바꾼다: **d = c·t/2** (range equation). 2로 나누는 이유는 소리가 갔다가 돌아오기 때문.\n- 연부조직(soft tissue) 기준으로 **왕복 13 μs마다 깊이 1 cm** (13 μs rule). 1540 m/s = 1.54 mm/μs.\n- 펄스 하나의 시간 = 송신 시간(pulse duration, PD) + 듣는 시간(listening time). 둘을 합친 것이 **PRP(pulse repetition period)**, 그 역수가 **PRF**.\n- 가장 깊은 에코를 다 듣기 전에 다음 펄스를 보내면 안 된다 → **최대 영상 깊이가 PRF의 상한을 결정**한다. PRF_max = c/(2·d_max) ≈ 77,000/d(cm) Hz.\n- **duty factor = PD/PRP**: 송신에 쓰는 시간의 비율. 영상용 펄스파는 매우 작고, 연속파(continuous wave, CW)는 1.\n- **프레임률(frame rate) = PRF ÷ (주사선 수 × 초점 수)** → 깊이·섹터 폭·초점 수가 시간 분해능(temporal resolution)을 결정.\n\n## 2. 원리 (모델과 직관)\n### 메아리 모델\n협곡에서 소리치고 메아리가 2초 뒤에 들리면, 소리는 2초 동안 벽까지 갔다가 돌아온 것이다. 음속이 343 m/s(공기, 20 °C)라면 벽까지의 거리는 343 × 2 / 2 = 343 m. 초음파 장비도 똑같이 한다. 다만 (1) 매질이 공기가 아니라 조직이고 (2) 실제 음속을 모르므로 1540 m/s로 **가정**하며 (3) 이 계산을 1초에 수천 번 반복한다.\n\n### 왜 듣는 시간이 대부분인가\n송신은 몇 사이클(예: 2~3 사이클)의 짧은 펄스다. 진단 초음파 주파수는 대략 2–15 MHz 수준이라 한 주기가 1 μs보다 짧고(2 MHz면 0.5 μs), 몇 사이클짜리 PD도 대략 1~2 μs 이하의 매우 짧은 시간이다. 반면 깊이 10 cm의 에코를 기다리려면 130 μs가 필요하다. 그래서 장비는 시간의 대부분을 \"듣는 사람(receiver)\"으로 보낸다. 이것이 duty factor가 작은 이유이고, 같은 변환자가 송신기이자 수신기 역할을 할 수 있는 이유다.\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 조작자가 바꾸나 |\n|---|---|---|\n| 펄스 지속시간 PD | 사이클 수 × 주기 (변환자·댐핑) | 거의 못 바꿈 |\n| PRP, PRF | 최대 영상 깊이 | 깊이(depth) 설정으로 간접 조절 |\n| duty factor | PD와 PRP | 깊이로 간접 조절 |\n| 표시 깊이 | 왕복 시간 + 1540 m/s 가정 | 아니오 (가정이 틀리면 오류) |\n| 프레임률 | PRF, 주사선 수, 초점 수 | 깊이·섹터 폭·선 밀도·초점 수 |\n\n### 깊이와 PRF·프레임률의 사슬\n깊이 ↑ → 왕복 시간 ↑ → PRP ↑ → PRF ↓ → (주사선 수 같으면) 프레임률 ↓ → 시간 분해능 나빠짐. 이 한 줄 사슬이 SPI(Sonography Principles and Instrumentation) 문항에서 반복해서 나온다. 반대로 깊이를 줄이면 모든 화살표가 뒤집힌다.\n\n| 깊이 설정 | 왕복 시간 | 최대 PRF | 주사선 128개, 초점 1개일 때 최대 프레임률 |\n|---|---|---|---|\n| 5 cm | 약 65 μs | 약 15,400 Hz | 약 120 Hz |\n| 10 cm | 약 130 μs | 약 7,700 Hz | 약 60 Hz |\n| 20 cm | 약 260 μs | 약 3,850 Hz | 약 30 Hz |\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: 깊이? 시간? PRF? 프레임률? duty factor?\n② 단위 통일: μs ↔ s (×10⁻⁶), cm ↔ m (×10⁻²), kHz ↔ Hz\n③ 식 선택:\n   깊이      d = c·t/2      (또는 d(cm) = t(μs)/13)\n   PRF 상한  PRF = c/(2·d_max)\n   듀티      DF = PD/PRP = PD × PRF\n   프레임률  FR = PRF/(주사선 수 × 초점 수),  시간 분해능 = 1/FR\n④ 검산: 왕복 2배를 넣었나? 13 μs 규칙으로 크기 비교, 깊이 2배 → PRF 1/2\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nc = 1540.0  # m/s, 장비 가정값\nfor d_cm in (1, 5, 10, 15, 20):\n    t_us = 2 * (d_cm / 100) / c * 1e6\n    prf_hz = 1 / (t_us * 1e-6)\n    print(f'{d_cm:>2} cm: 왕복 {t_us:6.1f} μs, 최대 PRF {prf_hz:7.0f} Hz')\nassert math.isclose(2 * 0.01 / c * 1e6, 12.99, rel_tol=1e-3)   # 13 μs 규칙\nassert math.isclose(c / (2 * 0.10), 7700, rel_tol=1e-9)        # 77,000/d(cm)\n~~~\n\n~~~python\nimport math\ndef frame_rate(depth_cm, lines, focal=1, c=1540.0):\n    prf = c / (2 * depth_cm / 100)\n    return prf / (lines * focal)\n\nfr_10 = frame_rate(10, 128)\nfr_20 = frame_rate(20, 128)\nfr_10_f2 = frame_rate(10, 128, focal=2)\nprint(f'10 cm: {fr_10:.1f} Hz, 20 cm: {fr_20:.1f} Hz, 10 cm + 초점 2개: {fr_10_f2:.1f} Hz')\nprint(f'시간 분해능 10 cm: {1000 / fr_10:.1f} ms')\nassert math.isclose(fr_10 / fr_20, 2)      # 깊이 2배 → 프레임률 1/2\nassert math.isclose(fr_10 / fr_10_f2, 2)   # 초점 2배 → 프레임률 1/2\n~~~\n\n## 5. 흔한 오개념과 함정\n- **왕복 2배 누락**: d = c·t로 계산하면 깊이가 정확히 2배로 나온다. \"에코\"라는 단어가 보이면 반드시 /2.\n- **μs와 ms 혼동**: 13 μs/cm를 13 ms/cm로 쓰면 PRF가 1000배 틀린다. 크기 감각: 연부조직 영상의 왕복 시간은 수십~수백 μs.\n- **\"주파수를 높이면 PRF가 오른다\"**: PRF는 변환자 주파수(MHz)가 아니라 깊이(얼마나 오래 들어야 하나)가 정한다. f(수 MHz)와 PRF(수 kHz)는 다른 양이다.\n- **duty factor 방향**: 깊이를 늘리면 PRP가 길어지므로 PD가 같을 때 duty factor는 **감소**한다.\n- **프레임률 식의 초점 수**: 초점(focal zone)을 2개 쓰면 주사선마다 펄스를 2번 보내야 하므로 프레임률이 절반이 된다. 공간 분해능 개선과 시간 분해능 손실의 맞교환(trade-off).\n- **range ambiguity**: PRF를 깊이에 비해 너무 높이면 깊은 에코가 다음 펄스 뒤에 도착해 얕게 표시된다. \"더 빠르게 쏘면 항상 좋다\"는 생각이 함정.\n\n## 6. 초음파로 가는 다리\n- 이 주제는 PHYS 1410의 v = d/t, c = fλ, 주기 T = 1/f가 초음파 장비의 핵심 계산으로 바뀌는 지점이다. 상세 파동 변수는 \"파동의 기본: 종파·횡파와 파동 변수\", 1540 m/s 가정의 근거는 \"매질별 음속과 1540 m/s 가정\".\n- SPI 도메인 중 Perform Ultrasound Examinations와 Optimize Sonographic Images 영역에서 깊이·PRF·프레임률 관계가 기본기로 쓰인다. 펄스 도플러에서는 같은 PRF가 Nyquist limit = PRF/2를 정한다 → \"앨리어싱과 나이퀴스트 한계\".\n- 깊이 오류(1540 가정 위반)는 \"영상 인공물의 물리\"에서 speed error artifact로 다시 만난다.\n\n> 메타인지 포인트: \"d = ct/2\"를 외웠다는 느낌은 쉽게 생기지만, 진짜 이해는 깊이 → PRP → PRF → 프레임률 사슬을 화살표 방향과 함께 말로 설명할 수 있는가로 점검한다. 숫자를 보면 13 μs 규칙으로 10초 안에 크기를 먼저 어림하고, 계산 결과가 그 어림과 2배·1000배 차이 나면 왕복 누락이나 단위 실수를 의심하라.",
 "sum": "초음파 장비는 왕복 시간만 재고 음속을 1540 m/s로 가정해 range equation d = c·t/2로 깊이를 계산하며, 연부조직에서 왕복 13 μs가 깊이 1 cm다. 최대 영상 깊이가 PRP의 하한과 PRF의 상한을 정하고, 프레임률 = PRF/(주사선 수 × 초점 수)이므로 깊이·섹터 폭·초점 수가 시간 분해능을 결정한다. duty factor = PD/PRP는 송신 시간 비율로 펄스파는 작고 CW는 1이다.",
 "terms": [
  {
   "en": "pulse-echo principle",
   "ko": "펄스-에코 원리",
   "d": "짧은 펄스를 보내고 에코의 도착 시간으로 반사체 위치를 정하는 원리. 모든 B-mode 영상의 기본"
  },
  {
   "en": "range equation",
   "ko": "거리 방정식",
   "d": "d = c·t/2. 왕복 시간 t와 가정 음속 c로 깊이 계산. SPI에서 \"range equation\" 그대로 출제"
  },
  {
   "en": "round-trip time",
   "ko": "왕복 시간",
   "d": "go-return time이라고도 함. 연부조직에서 13 μs per cm of depth"
  },
  {
   "en": "pulse duration (PD)",
   "ko": "펄스 지속시간",
   "d": "송신이 실제로 일어나는 시간 = 사이클 수 × 주기. 변환자가 정하며 조작자가 거의 못 바꿈"
  },
  {
   "en": "pulse repetition period (PRP)",
   "ko": "펄스 반복 주기",
   "d": "한 펄스 시작부터 다음 펄스 시작까지 시간 = PD + listening time. 깊이가 깊을수록 길어짐"
  },
  {
   "en": "pulse repetition frequency (PRF)",
   "ko": "펄스 반복 주파수",
   "d": "1초당 펄스 수 = 1/PRP. 단위 Hz(보통 kHz). 깊이와 반비례"
  },
  {
   "en": "listening time",
   "ko": "수신(듣기) 시간",
   "d": "PRP 중 송신하지 않고 에코를 기다리는 시간. PRP의 대부분"
  },
  {
   "en": "duty factor",
   "ko": "듀티 팩터(송신 시간 비율)",
   "d": "PD/PRP. 단위 없음(또는 %). CW는 1, 영상용 펄스파는 매우 작음"
  },
  {
   "en": "frame rate",
   "ko": "프레임률",
   "d": "초당 영상 수(Hz). PRF ÷ (lines per frame × focal zones)"
  },
  {
   "en": "temporal resolution",
   "ko": "시간 분해능",
   "d": "빠르게 움직이는 구조를 시간적으로 구분하는 능력 = 1/frame rate. 프레임률이 높을수록 좋음"
  },
  {
   "en": "range ambiguity artifact",
   "ko": "거리 모호성 인공물",
   "d": "PRF가 너무 높아 이전 펄스의 깊은 에코가 다음 펄스 뒤 도착 → 실제보다 얕게 표시"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An echo returns 65 μs after the pulse is transmitted. Assuming the soft-tissue propagation speed of 1540 m/s, how deep is the reflector? Express your answer in cm to two significant figures.",
   "steps": [
    "① 식: d = c·t/2",
    "② d = 1540 m/s × 65×10⁻⁶ s / 2 = 0.0501 m",
    "③ 0.0501 m = 5.0 cm",
    "④ 검산: 13 μs 규칙 → 65/13 = 5.0 cm ✓"
   ],
   "ans": "5.0 cm",
   "py": "c = 1540.0\nt_s = 65e-6\nd_cm = c * t_s / 2 * 100\nprint(f'd = {d_cm:.2f} cm')\nassert abs(d_cm - 5.0) < 0.05\nassert abs(65 / 13 - d_cm) < 0.05"
  },
  {
   "lvl": 2,
   "q": "A sonographer sets the maximum imaging depth to 12 cm. Determine the minimum pulse repetition period (in μs) and the maximum PRF (in kHz). Use c = 1540 m/s and round to two significant figures.",
   "steps": [
    "① 최소 PRP = 가장 깊은 에코의 왕복 시간",
    "② t = 2 × 0.12 m / 1540 m/s = 1.558×10⁻⁴ s = 156 μs",
    "③ PRF_max = 1/PRP = 1/(1.558×10⁻⁴ s) = 6,417 Hz",
    "④ 반올림: PRP ≈ 160 μs(2 s.f.), PRF ≈ 6.4 kHz",
    "⑤ 검산: 77,000/12 = 6,417 Hz ✓"
   ],
   "ans": "PRP ≈ 1.6×10² μs (약 156 μs), PRF ≈ 6.4 kHz",
   "py": "c = 1540.0\nd_m = 0.12\nprp_us = 2 * d_m / c * 1e6\nprf_khz = 1 / (prp_us * 1e-6) / 1000\nprint(f'PRP = {prp_us:.1f} us, PRF = {prf_khz:.2f} kHz')\nassert abs(prp_us - 155.8) < 0.1\nassert abs(round(prf_khz, 1) - 6.4) < 1e-9\nassert abs(77000 / 12 / 1000 - prf_khz) < 1e-6"
  },
  {
   "lvl": 2,
   "q": "If the imaging depth is changed from 8 cm to 16 cm with the same number of scan lines and focal zones, what happens to the maximum PRF and the maximum frame rate? Give each as a factor.",
   "steps": [
    "① PRF_max = c/(2d) → d에 반비례",
    "② d 2배 → PRF_max × 1/2",
    "③ 프레임률 = PRF/(lines × focal) → PRF에 비례",
    "④ 프레임률도 × 1/2, 시간 분해능(1/FR)은 2배로 나빠짐"
   ],
   "ans": "둘 다 절반(× 0.5)으로 감소; 시간 분해능 악화",
   "py": "c = 1540.0\ndef prf(d_cm):\n    return c / (2 * d_cm / 100)\ndef fr(d_cm, lines=128, focal=1):\n    return prf(d_cm) / (lines * focal)\nr_prf = prf(16) / prf(8)\nr_fr = fr(16) / fr(8)\nprint(f'PRF ratio = {r_prf}, frame-rate ratio = {r_fr}')\nassert abs(r_prf - 0.5) < 1e-12 and abs(r_fr - 0.5) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "펄스 지속시간이 0.80 μs이고 PRF가 5.0 kHz이다. duty factor를 구하라(소수와 %로, 유효숫자 2자리).",
   "steps": [
    "① PRP = 1/PRF = 1/(5.0×10³ Hz) = 2.0×10⁻⁴ s = 200 μs",
    "② DF = PD/PRP = 0.80 μs / 200 μs",
    "③ DF = 0.0040 = 0.40 %",
    "④ 검산: DF = PD × PRF = 0.80×10⁻⁶ × 5.0×10³ = 0.0040 ✓"
   ],
   "ans": "0.0040 (0.40 %)",
   "py": "pd_s = 0.80e-6\nprf_hz = 5.0e3\nprp_s = 1 / prf_hz\ndf = pd_s / prp_s\nprint(f'PRP = {prp_s*1e6:.0f} us, DF = {df:.4f} = {df*100:.2f} %')\nassert abs(df - 0.0040) < 1e-12\nassert abs(pd_s * prf_hz - df) < 1e-15"
  },
  {
   "lvl": 3,
   "q": "복부 영상에서 깊이 15 cm, 주사선(scan lines) 128개, 초점 2개를 쓴다. c = 1540 m/s일 때 가능한 최대 프레임률과 시간 분해능(ms)을 구하라. 같은 설정으로 심박 75회/분인 심장을 본다면 한 심장 주기에 몇 프레임이 잡히는가?",
   "steps": [
    "① PRF_max = 1540/(2 × 0.15) = 5,133 Hz",
    "② 한 프레임의 펄스 수 = 128 × 2 = 256",
    "③ FR = 5,133/256 = 20.1 Hz",
    "④ 시간 분해능 = 1/20.1 Hz = 0.050 s = 50 ms",
    "⑤ 심장 주기 = 60/75 = 0.80 s → 0.80 × 20.1 ≈ 16 프레임",
    "⑥ 해석: 판막처럼 빠른 구조엔 부족할 수 있음 → 깊이·섹터 폭·초점 수 줄이기"
   ],
   "ans": "약 20 Hz (20.1 frames/s), 시간 분해능 약 50 ms, 한 주기에 약 16 프레임",
   "py": "c = 1540.0\nprf = c / (2 * 0.15)\nfr = prf / (128 * 2)\ntr_ms = 1000 / fr\nframes = (60 / 75) * fr\nprint(f'PRF = {prf:.0f} Hz, FR = {fr:.1f} Hz, temporal = {tr_ms:.1f} ms, frames/cycle = {frames:.1f}')\nassert abs(fr - 20.05) < 0.01\nassert abs(tr_ms - 49.9) < 0.1\nassert round(frames) == 16"
  },
  {
   "lvl": 3,
   "q": "The PRF is set to 10 kHz while a strong reflector lies at a true depth of 10 cm (c = 1540 m/s). Explain why a range ambiguity artifact occurs and determine the depth at which the reflector is displayed. Round to two significant figures.",
   "steps": [
    "① PRP = 1/10 kHz = 100 μs → 들을 수 있는 최대 깊이 = 1540 × 100×10⁻⁶ / 2 = 7.7 cm < 10 cm",
    "② 10 cm 왕복 시간 = 2 × 0.10 / 1540 = 129.9 μs",
    "③ 다음 펄스(100 μs) 뒤 29.9 μs에 도착 → 장비는 새 펄스의 에코로 해석",
    "④ 표시 깊이 = 1540 × 29.9×10⁻⁶ / 2 = 0.0230 m = 2.3 cm",
    "⑤ 해결: PRF를 7.7 kHz 이하로(깊이 설정 늘리기)"
   ],
   "ans": "약 2.3 cm에 (실제보다 얕게) 표시됨",
   "py": "c = 1540.0\nprp_s = 1 / 10e3\nt_true = 2 * 0.10 / c\nd_max_cm = c * prp_s / 2 * 100\nt_seen = t_true - prp_s\nd_shown_cm = c * t_seen / 2 * 100\nprint(f'max unambiguous depth = {d_max_cm:.2f} cm, shown at {d_shown_cm:.2f} cm')\nassert d_max_cm < 10\nassert abs(round(d_shown_cm, 1) - 2.3) < 1e-9"
  }
 ],
 "traps": [
  {
   "wrong": "에코가 52 μs 뒤에 돌아왔으므로 d = c·t = 1540 m/s × 52×10⁻⁶ s = 8.0 cm.",
   "why": "에코 시간은 왕복 시간이다. 반사체까지는 그 절반의 시간만 걸렸으므로 2로 나누지 않으면 깊이가 정확히 2배가 된다.",
   "fix": "d = c·t/2 = 1540 × 52×10⁻⁶ / 2 = 0.040 m = 4.0 cm (13 μs 규칙: 52/13 = 4.0 cm)",
   "py": "c = 1540.0\nd_cm = c * 52e-6 / 2 * 100\nprint(f'{d_cm:.2f} cm')\nassert abs(d_cm - 4.0) < 0.01"
  },
  {
   "wrong": "깊이 1 cm당 왕복 13 ms이므로 깊이 10 cm면 PRP는 130 ms, PRF는 약 7.7 Hz다.",
   "why": "13 μs(마이크로초)를 13 ms(밀리초)로 바꿔 썼다. 1000배 차이 때문에 PRF가 kHz가 아니라 Hz 수준으로 나왔다. 초당 8회 펄스로는 영상을 만들 수 없다는 크기 감각으로 잡아낼 수 있다.",
   "fix": "PRP = 13 μs × 10 = 130 μs, PRF = 1/130 μs ≈ 7.7 kHz"
  },
  {
   "wrong": "고주파 변환자(10 MHz)로 바꾸면 펄스를 더 자주 보낼 수 있으니 PRF가 올라가고 프레임률도 올라간다.",
   "why": "변환자 주파수(MHz)는 한 펄스 안의 진동 빠르기이고, PRF(kHz)는 펄스를 얼마나 자주 보내느냐다. PRF 상한은 에코를 다 들어야 하는 시간, 즉 깊이가 정한다.",
   "fix": "PRF_max = c/(2·d_max). 프레임률을 높이려면 깊이·주사선 수·초점 수를 줄인다. (고주파는 감쇠가 커서 오히려 깊이를 줄이게 만드는 간접 효과만 있음)"
  },
  {
   "wrong": "깊이를 늘리면 기계가 더 오래 일하므로 duty factor가 커진다.",
   "why": "duty factor는 송신 시간(PD)의 비율이다. 깊이를 늘리면 늘어나는 것은 듣는 시간이고 PD는 그대로이므로 PRP만 길어진다.",
   "fix": "DF = PD/PRP → 깊이 ↑, PRP ↑, DF ↓",
   "py": "pd_us = 0.8\nfor d_cm in (5, 10, 20):\n    prp_us = 13 * d_cm\n    print(d_cm, 'cm ->', round(pd_us / prp_us * 100, 3), '%')\nassert pd_us / (13 * 20) < pd_us / (13 * 5)"
  }
 ],
 "essay": {
  "q": "펄스-에코 원리로 초음파 장비가 깊이를 결정하는 방법을 설명하고, 영상 깊이 설정이 PRF·duty factor·프레임률(시간 분해능)에 미치는 영향을 인과 사슬로 서술하라.",
  "intro": "초음파 장비는 거리를 직접 측정하지 않고, 펄스를 보낸 뒤 에코가 돌아오기까지의 왕복 시간을 재고 연부조직 평균 음속 1540 m/s를 가정해 깊이를 계산한다.",
  "body": [
   "range equation d = c·t/2에서 2로 나누는 것은 왕복 경로 때문이며, 1540 m/s 가정 아래 왕복 13 μs가 깊이 1 cm에 해당한다(13 μs rule).",
   "한 펄스의 가장 깊은 에코를 다 들은 뒤에 다음 펄스를 보내야 하므로 최대 영상 깊이가 최소 PRP와 최대 PRF = c/(2·d_max)를 결정한다. 이 조건을 어기면 range ambiguity artifact가 생겨 깊은 구조가 얕게 표시된다.",
   "PD는 변환자가 정하므로 깊이를 늘리면 PRP만 길어지고 duty factor = PD/PRP는 작아진다. 시간 평균 세기는 duty factor에 비례하므로 노출량 판단과도 연결된다.",
   "프레임률 = PRF/(주사선 수 × 초점 수)이므로 깊이 ↑ → PRF ↓ → 프레임률 ↓ → 시간 분해능 악화의 사슬이 생긴다. 조작자는 깊이를 필요한 만큼만 쓰고 섹터 폭·초점 수를 조절해 균형을 맞춘다."
  ],
  "concl": "결국 깊이 설정 하나가 측정 가능한 범위, 펄스 반복, 노출 비율, 시간 분해능을 함께 결정하므로, 검사 목적에 필요한 최소 깊이를 고르는 것이 영상 최적화의 출발점이다.",
  "kw": [
   "range equation",
   "13 μs",
   "1540",
   "PRF",
   "PRP",
   "duty factor",
   "frame rate",
   "range ambiguity"
  ]
 },
 "rel": [
  "ea-resolution",
  "wv-sound-speed-tissue",
  "ea-aliasing-nyquist"
 ],
 "runs": [
  "1 cm: 왕복   13.0 μs, 최대 PRF   77000 Hz\n 5 cm: 왕복   64.9 μs, 최대 PRF   15400 Hz\n10 cm: 왕복  129.9 μs, 최대 PRF    7700 Hz\n15 cm: 왕복  194.8 μs, 최대 PRF    5133 Hz\n20 cm: 왕복  259.7 μs, 최대 PRF    3850 Hz",
  "10 cm: 60.2 Hz, 20 cm: 30.1 Hz, 10 cm + 초점 2개: 30.1 Hz\n시간 분해능 10 cm: 16.6 ms"
 ]
},
{
 "id": "ea-resolution",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "분해능: 축·측·시간",
 "kw": [
  "axial resolution",
  "spatial pulse length",
  "lateral resolution",
  "beam width",
  "focus",
  "elevational resolution",
  "temporal resolution",
  "damping"
 ],
 "cues": [
  [
   "축 분해능(axial resolution)이 SPL/2인 이유를 시간 관점에서 유도하라.",
   "깊이 차이 Δd인 두 반사체의 에코는 왕복 때문에 2Δd/c의 시간 간격으로 돌아온다. 에코 하나의 길이는 PD = SPL/c이므로 두 에코가 겹치지 않으려면 2Δd/c > SPL/c, 즉 Δd > SPL/2이어야 한다. 그래서 구분 가능한 최소 거리가 SPL/2다."
  ],
  [
   "축 분해능을 결정하는 두 요인은 무엇이고, 각각을 바꾸는 방법은?",
   "SPL = 사이클 수 × 파장이므로 (1) 펄스의 사이클 수와 (2) 파장(= c/f, 즉 주파수)이 결정한다. 사이클 수는 변환자의 댐핑(backing material)으로 줄이고, 파장은 고주파 변환자로 줄인다. 조작자가 실제로 고를 수 있는 것은 주로 주파수(변환자 선택)다."
  ],
  [
   "측 분해능(lateral resolution)은 무엇이 결정하며, 깊이에 따라 왜 달라지나?",
   "측 분해능은 빔 폭(beam width)과 같다 — 빔보다 가까이 나란히 있는 두 구조는 한 점처럼 보인다. 빔 폭은 깊이에 따라 변하고 초점(focus)에서 가장 좁으므로 초점 깊이에서 가장 좋고, 초점에서 멀어질수록 나빠진다."
  ],
  [
   "축 분해능과 측 분해능 중 어느 쪽이 보통 더 좋은가? 축 분해능은 깊이에 따라 변하는가?",
   "보통 축 분해능이 더 좋다(값이 더 작다). 펄스 길이는 수 파장인 반면 빔 폭은 그보다 넓기 때문이다. 축 분해능은 펄스가 정하므로 깊이와 관계없이 일정하지만, 측 분해능은 빔 폭이 깊이에 따라 변하므로 깊이마다 다르다."
  ],
  [
   "공간 분해능을 높이려고 고주파와 초점 여러 개를 택했다. 무엇을 잃는가? (판단)",
   "고주파는 감쇠(attenuation)가 커서 투과 깊이(penetration)를 잃는다. 초점 수를 늘리면 주사선마다 펄스를 여러 번 보내야 해 프레임률이 떨어지고 시간 분해능(temporal resolution)을 잃는다. 분해능은 항상 맞교환(trade-off) 안에서 선택한다."
  ],
  [
   "SPI 문제에서 \"resolution improves\" 와 \"resolution value decreases\"가 같은 뜻인 이유는?",
   "분해능은 구분 가능한 최소 거리(mm)로 표현하므로 숫자가 작을수록 더 가까운 두 점을 구분한다. 그래서 0.3 mm가 0.6 mm보다 좋은 분해능이다. 시간 분해능도 ms로 쓰면 작을수록 좋다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **분해능(resolution)** = 가까이 있는 두 대상을 따로 보이게 하는 능력. 값은 **구분 가능한 최소 거리(또는 시간)**라서 **작을수록 좋다**.\n- **축 분해능(axial resolution)**: 빔 방향(깊이 방향)으로 앞뒤에 놓인 두 반사체 구분. **= SPL/2**. SPL(spatial pulse length) = 사이클 수 × 파장.\n- **측 분해능(lateral resolution)**: 빔에 수직으로 나란히 놓인 두 반사체 구분. **= 빔 폭(beam width)**. 초점(focus)에서 가장 좋다.\n- **고도(엘리베이션) 분해능(elevational resolution)**: 영상 단면의 두께 방향 = slice thickness. 다른 이름으로 slice thickness resolution.\n- **시간 분해능(temporal resolution)**: 움직임을 시간적으로 구분 = 1/프레임률. 상세 계산은 \"펄스-에코 원리와 시간 계산\".\n- 영어 별칭(SPI에 자주 나옴): axial = longitudinal = range = radial = depth; lateral = transverse = azimuthal = angular.\n\n## 2. 원리 (모델과 직관)\n### 축 분해능: \"펄스라는 붓의 굵기\"\n깊이 방향으로 아주 가까운 두 반사체가 있다. 펄스가 첫 번째 반사체에서 일부 반사되고, 나머지가 두 번째에서 반사된다. 두 번째 에코는 **왕복 추가 경로 2Δd** 만큼 늦게 돌아온다. 에코 자체도 길이(시간으로 PD)를 갖는 덩어리이므로, 지연 2Δd/c가 PD보다 짧으면 두 덩어리가 겹쳐 하나로 보인다.\n- 겹치지 않을 조건: 2Δd/c > PD = SPL/c → **Δd > SPL/2**\n- 그래서 펄스를 짧게(사이클 수 ↓, 파장 ↓) 만들수록 축 분해능 값이 작아진다(좋아진다).\n- 연부조직에서 λ(mm) = 1.54/f(MHz). 예: 5 MHz → 0.308 mm.\n\n### 측 분해능: \"빛줄기의 굵기\"\n빔이 옆으로 퍼져 있는 동안 그 폭 안에 있는 두 점은 같은 주사선 안에서 동시에 에코를 만든다 → 장비는 그 둘을 한 줄 위의 한 점으로 그린다. 두 점이 **빔 폭보다 멀리** 떨어져야 서로 다른 주사선에 걸린다. 빔 폭은 근거리장(near zone)에서 좁아지다가 초점에서 가장 좁고, 원거리장(far zone)에서 퍼진다 → 상세는 \"회절과 빔: 근거리장·원거리장\".\n\n### 무엇이 무엇을 결정하나\n| 분해능 | 같은 것 | 결정 요인 | 개선 방법 | 깊이에 따라 |\n|---|---|---|---|---|\n| 축(axial) | SPL/2 | 사이클 수, 파장(주파수) | 고주파, 댐핑(짧은 펄스) | 일정 |\n| 측(lateral) | 빔 폭 | 초점, 개구(aperture), 주파수, 깊이 | 초점을 관심 깊이에, 고주파 | 변함(초점에서 최고) |\n| 고도(elevational) | 단면 두께 | 변환자 고도 방향 초점 | 고도 초점(렌즈·배열) | 변함 |\n| 시간(temporal) | 1/프레임률 | PRF, 주사선 수, 초점 수 | 깊이·섹터 폭·초점 수 줄이기 | 깊이 ↑ → 나빠짐 |\n\n### 맞교환(trade-off) 지도\n| 선택 | 얻는 것 | 잃는 것 |\n|---|---|---|\n| 고주파 변환자 | 축·측 분해능 | 투과 깊이(감쇠 ↑) |\n| 초점 수 증가 | 여러 깊이에서 측 분해능 | 프레임률(시간 분해능) |\n| 주사선 밀도 증가 | 측 방향 영상 촘촘함 | 프레임률 |\n| 깊이 설정 증가 | 깊은 구조 관찰 | PRF·프레임률 |\n\n## 3. 문제 푸는 절차\n~~~text\n① 어느 방향 분해능인가: 빔 방향(축) / 옆(측) / 두께(고도) / 시간\n② 축: λ = c/f → SPL = n·λ → axial = SPL/2\n③ 측: 빔 폭이 주어지면 그것이 답. \"초점에서\" 인지 확인\n④ 판정: 두 반사체 간격 > 분해능 값 → 따로 보임\n⑤ 검산: 주파수 2배 → axial 값 1/2, 사이클 수 2배 → axial 값 2배\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nc = 1540.0  # m/s\ndef axial_mm(f_mhz, cycles):\n    lam_mm = c / (f_mhz * 1e6) * 1000\n    return cycles * lam_mm / 2\n\nfor f in (2.0, 3.5, 5.0, 7.5, 10.0):\n    print(f'{f:>4} MHz, 2 cycles: axial = {axial_mm(f, 2):.3f} mm')\nassert math.isclose(axial_mm(10, 2) / axial_mm(5, 2), 0.5)   # 주파수 2배 → 값 1/2\nassert math.isclose(axial_mm(5, 4) / axial_mm(5, 2), 2.0)    # 사이클 2배 → 값 2배\n~~~\n\n~~~python\n# 시간 관점 검산: 두 에코의 시간 간격과 펄스 지속시간 비교\nc = 1540.0\nf = 5e6; cycles = 3\npd_us = cycles / f * 1e6\nfor gap_mm in (0.30, 0.46, 0.60):\n    dt_us = 2 * gap_mm / 1000 / c * 1e6\n    print(f'{gap_mm} mm: 에코 간격 {dt_us:.3f} us vs PD {pd_us:.3f} us ->', 'resolved' if dt_us > pd_us else 'merged')\nassert 2 * 0.30e-3 / c < cycles / f < 2 * 0.60e-3 / c\n~~~\n\n## 5. 흔한 오개념과 함정\n- **숫자가 클수록 좋다?** 분해능 값은 최소 구분 거리다. 0.2 mm가 0.5 mm보다 좋다. \"improve\"는 값이 줄어든다는 뜻.\n- **축 분해능 = SPL**: /2를 잊는 실수. 왕복 때문에 펄스 길이의 절반 간격이면 이미 분리된다.\n- **축 분해능이 초점에서 가장 좋다**: 초점은 빔 폭(측 분해능)을 좁힐 뿐, 펄스 길이는 바꾸지 않는다. 축 분해능은 깊이와 무관.\n- **초점 많을수록 무조건 좋다**: 측 분해능은 좋아지지만 프레임률이 떨어져 움직이는 구조(심장 판막)가 흐려진다.\n- **고주파면 다 좋다**: 감쇠가 주파수에 비례해 커지므로(연부조직 약 0.5 dB/cm/MHz, 근사) 깊은 장기에서는 에코가 너무 약해진다. 상세는 \"감쇠: 흡수·산란·반사\".\n- **측 분해능과 고도 분해능 혼동**: 측은 영상 화면의 좌우, 고도는 화면에 보이지 않는 두께 방향. 얇은 낭종 안에 에코가 차 보이는 slice thickness artifact는 고도 방향 문제.\n\n## 6. 초음파로 가는 다리\n- PHYS 1410의 c = fλ가 그대로 축 분해능의 엔진이다: f ↑ → λ ↓ → SPL ↓ → 분해능 값 ↓.\n- 변환자 뒤의 backing(damping) material이 링잉(ringing)을 줄여 사이클 수를 줄이는 원리는 \"압전 효과와 변환자\"에서 다룬다.\n- SPI의 Optimize Sonographic Images 도메인(26%)에서 axial·lateral·elevational·temporal resolution이 함께 출제된다.\n\n> 메타인지 포인트: \"축은 SPL/2, 측은 빔 폭\"을 외웠는지보다, 왜 축 분해능이 깊이와 무관하고 측 분해능은 초점에서만 최고인지를 \"무엇이 무엇을 결정하나\" 표 없이 말할 수 있는지로 점검하라. 설명이 막히면 시간 관점 유도(2Δd/c > PD)를 종이에 다시 그려 보라.",
 "sum": "축 분해능은 빔 방향으로 두 반사체를 구분하는 최소 거리로 SPL/2와 같고, 사이클 수와 파장(주파수)이 결정하며 깊이와 무관하다. 측 분해능은 빔 폭과 같아 초점에서 가장 좋고 깊이에 따라 변하며, 시간 분해능은 1/프레임률이다. 분해능 값은 작을수록 좋고, 고주파·다중 초점은 각각 투과 깊이·프레임률을 대가로 치른다.",
 "terms": [
  {
   "en": "axial resolution",
   "ko": "축 분해능",
   "d": "빔 방향 두 반사체 구분 최소 거리 = SPL/2. 별칭 LARRD: longitudinal, axial, range, radial, depth"
  },
  {
   "en": "spatial pulse length (SPL)",
   "ko": "공간 펄스 길이",
   "d": "펄스가 공간에서 차지하는 길이 = 사이클 수 × λ. 짧을수록 축 분해능 좋음"
  },
  {
   "en": "lateral resolution",
   "ko": "측 분해능",
   "d": "빔에 수직(나란히)인 두 반사체 구분 = 빔 폭. 별칭 LATA: lateral, angular, transverse, azimuthal"
  },
  {
   "en": "beam width",
   "ko": "빔 폭",
   "d": "빔의 가로 너비. 초점에서 가장 좁음 → 측 분해능 최고"
  },
  {
   "en": "focal zone",
   "ko": "초점 영역",
   "d": "빔이 가장 좁아지는 깊이 구간. 여러 개 쓰면 측 분해능 ↑, 프레임률 ↓"
  },
  {
   "en": "elevational resolution",
   "ko": "고도(단면 두께) 분해능",
   "d": "slice thickness 방향 분해능. 화면에 안 보이는 두께 방향"
  },
  {
   "en": "temporal resolution",
   "ko": "시간 분해능",
   "d": "= 1/frame rate. 움직이는 구조를 시간적으로 구분"
  },
  {
   "en": "damping (backing material)",
   "ko": "댐핑(배면재)",
   "d": "변환자 뒤에서 진동을 빨리 멈춰 사이클 수를 줄임 → SPL ↓ → 축 분해능 ↑"
  },
  {
   "en": "penetration",
   "ko": "투과 깊이",
   "d": "영상화 가능한 깊이. 고주파일수록 감쇠가 커져 얕아짐 — 분해능과 맞교환"
  },
  {
   "en": "trade-off",
   "ko": "맞교환",
   "d": "SPI·강의에서 자주 쓰는 말. 하나를 얻으면 다른 하나를 잃는 관계"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 5.0 MHz transducer produces pulses containing 3 cycles in soft tissue (c = 1540 m/s). Calculate the axial resolution in mm. Round to two significant figures.",
   "steps": [
    "① λ = c/f = 1540/(5.0×10⁶) = 3.08×10⁻⁴ m = 0.308 mm",
    "② SPL = 3 × 0.308 mm = 0.924 mm",
    "③ axial = SPL/2 = 0.462 mm",
    "④ 반올림: 0.46 mm"
   ],
   "ans": "약 0.46 mm",
   "py": "c = 1540.0\nlam_mm = c / 5.0e6 * 1000\nspl_mm = 3 * lam_mm\naxial = spl_mm / 2\nprint(f'lambda = {lam_mm:.3f} mm, SPL = {spl_mm:.3f} mm, axial = {axial:.3f} mm')\nassert abs(round(axial, 2) - 0.46) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "What happens to the axial resolution value if the transducer frequency is doubled while the number of cycles per pulse stays the same? Does image detail improve or degrade?",
   "steps": [
    "① λ = c/f → f 2배면 λ 1/2",
    "② SPL = n·λ → 1/2",
    "③ axial = SPL/2 → 값 1/2",
    "④ 값이 작아짐 = 더 가까운 두 점 구분 = 개선 (대신 투과 깊이 감소)"
   ],
   "ans": "값이 절반(× 0.5)이 되어 축 분해능이 좋아짐",
   "py": "c = 1540.0\ndef axial(f, n):\n    return n * c / f / 2\nratio = axial(10e6, 2) / axial(5e6, 2)\nprint(f'ratio = {ratio}')\nassert abs(ratio - 0.5) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "두 반사체가 빔 방향으로 0.30 mm 떨어져 있다. 2사이클 펄스를 내는 3.5 MHz 변환자와 7.0 MHz 변환자 중 어느 것이 둘을 구분하는가? (c = 1540 m/s)",
   "steps": [
    "① 3.5 MHz: λ = 1540/3.5×10⁶ = 0.440 mm → axial = 2 × 0.440/2 = 0.44 mm",
    "② 0.30 mm < 0.44 mm → 구분 못 함(한 에코)",
    "③ 7.0 MHz: λ = 0.220 mm → axial = 0.22 mm",
    "④ 0.30 mm > 0.22 mm → 구분됨"
   ],
   "ans": "7.0 MHz만 구분(축 분해능 0.22 mm < 0.30 mm); 3.5 MHz는 0.44 mm라 구분 못 함",
   "py": "c = 1540.0\ngap = 0.30\ndef axial_mm(f_mhz, n=2):\n    return n * c / (f_mhz * 1e6) * 1000 / 2\na35, a70 = axial_mm(3.5), axial_mm(7.0)\nprint(f'3.5 MHz: {a35:.2f} mm, 7.0 MHz: {a70:.2f} mm')\nassert a35 > gap and a70 < gap"
  },
  {
   "lvl": 2,
   "q": "An echocardiogram runs at 25 frames per second. What is the temporal resolution in ms? For a heart rate of 75 beats per minute, how many frames are captured per cardiac cycle?",
   "steps": [
    "① temporal resolution = 1/FR = 1/25 s = 0.040 s = 40 ms",
    "② 심장 주기 = 60 s / 75 = 0.80 s",
    "③ 프레임 수 = 0.80 s × 25 frames/s = 20"
   ],
   "ans": "40 ms, 주기당 20 프레임",
   "py": "fr = 25\ntr_ms = 1000 / fr\ncycle_s = 60 / 75\nframes = cycle_s * fr\nprint(f'{tr_ms:.0f} ms, {frames:.0f} frames per cycle')\nassert abs(tr_ms - 40) < 1e-9 and abs(frames - 20) < 1e-9"
  },
  {
   "lvl": 3,
   "q": "5 MHz, 4사이클 펄스(예시)로 깊이 방향 0.50 mm 떨어진 두 경계를 본다. (a) 두 에코의 도착 시간 간격과 펄스 지속시간을 비교해 구분 여부를 판정하고 (b) SPL/2 공식으로도 같은 결론인지 확인하라. (c) 사이클 수를 2로 줄이면(댐핑 강화) 어떻게 되나?",
   "steps": [
    "① 에코 시간 간격 = 2 × 0.50×10⁻³ m / 1540 m/s = 0.649 μs",
    "② PD = 4 사이클 / 5×10⁶ Hz = 0.80 μs",
    "③ 0.649 μs < 0.80 μs → 에코 겹침 → 구분 못 함",
    "④ SPL/2 = 4 × 0.308 mm / 2 = 0.616 mm > 0.50 mm → 같은 결론",
    "⑤ 2사이클: PD = 0.40 μs < 0.649 μs, axial = 0.308 mm < 0.50 mm → 구분됨"
   ],
   "ans": "(a)(b) 4사이클: 구분 못 함(0.649 μs < 0.80 μs, 0.62 mm > 0.50 mm) (c) 2사이클: 구분됨(axial 약 0.31 mm)",
   "py": "c = 1540.0\nf = 5e6\ngap = 0.50e-3\ndt = 2 * gap / c\nfor n in (4, 2):\n    pd = n / f\n    axial = n * c / f / 2\n    ok_time = dt > pd\n    ok_len = gap > axial\n    print(f'{n} cycles: dt={dt*1e6:.3f} us, PD={pd*1e6:.2f} us, axial={axial*1e3:.3f} mm, resolved={ok_time}')\n    assert ok_time == ok_len\nassert dt < 4 / f and dt > 2 / f"
  }
 ],
 "traps": [
  {
   "wrong": "장비 A의 축 분해능은 0.6 mm, 장비 B는 0.3 mm이므로 A가 두 배 좋은 분해능을 가진다.",
   "why": "분해능 값은 구분 가능한 최소 거리다. 작은 값일수록 더 가까운 두 점을 구분한다.",
   "fix": "B(0.3 mm)가 A보다 두 배 좋다. \"resolution improves\" = 값이 작아짐"
  },
  {
   "wrong": "축 분해능 = SPL이므로 5 MHz, 2사이클이면 0.616 mm다.",
   "why": "에코가 왕복하므로 Δd 간격의 두 반사체는 2Δd만큼 경로 차이가 난다. 따라서 펄스 길이의 절반 간격이면 이미 분리된다.",
   "fix": "axial = SPL/2 = 0.616/2 = 0.308 mm",
   "py": "c = 1540.0\nspl_mm = 2 * c / 5e6 * 1000\nprint(round(spl_mm, 3), '->', round(spl_mm / 2, 3), 'mm')\nassert abs(spl_mm / 2 - 0.308) < 1e-3"
  },
  {
   "wrong": "초점을 4 cm에 두면 4 cm 깊이에서 축 분해능이 가장 좋아진다.",
   "why": "초점은 빔 폭을 좁혀 측 분해능을 좋게 한다. 축 분해능은 펄스 길이(SPL)가 정하므로 깊이·초점과 무관하게 일정하다.",
   "fix": "초점 깊이에서 가장 좋아지는 것은 측 분해능(lateral). 축 분해능은 주파수·사이클 수로만 바꾼다"
  },
  {
   "wrong": "측 분해능을 높이려고 초점을 4개로 늘렸으니 심장 판막 움직임도 더 선명하게 보일 것이다.",
   "why": "초점 수가 늘면 주사선마다 펄스를 여러 번 보내야 해 프레임률이 떨어진다. 빠르게 움직이는 구조는 시간 분해능이 나빠져 오히려 흐려질 수 있다.",
   "fix": "움직이는 구조에는 초점 수를 줄이고 섹터 폭·깊이를 줄여 프레임률을 지킨다 (프레임률은 초점 수에 반비례)"
  }
 ],
 "essay": {
  "q": "축 분해능과 측 분해능을 각각 결정하는 물리적 요인을 설명하고, 고주파 변환자와 다중 초점 사용이 공간·시간 분해능과 투과 깊이에 미치는 맞교환을 논하라.",
  "intro": "분해능은 가까운 두 대상을 따로 보이게 하는 능력으로, 구분 가능한 최소 거리(또는 시간)로 표현하므로 값이 작을수록 좋다.",
  "body": [
   "축 분해능은 빔 방향의 구분 능력으로 SPL/2와 같다. 두 반사체의 에코는 2Δd/c 간격으로 돌아오므로 이 간격이 펄스 지속시간보다 길어야 분리되고, 따라서 사이클 수와 파장(주파수)이 결정하며 깊이와 무관하다.",
   "측 분해능은 빔 폭과 같아 빔보다 가까이 나란히 있는 두 점은 한 점으로 그려진다. 빔 폭은 초점에서 가장 좁으므로 측 분해능은 초점 깊이에서 가장 좋고 깊이에 따라 변한다.",
   "고주파 변환자는 파장을 줄여 축·측 분해능을 개선하지만 감쇠가 주파수에 비례해 커지므로 투과 깊이를 잃는다.",
   "다중 초점은 여러 깊이에서 빔을 좁혀 측 분해능을 개선하지만 프레임률 = PRF/(주사선 수 × 초점 수)에 따라 프레임률을 낮춰 시간 분해능을 희생한다."
  ],
  "concl": "따라서 분해능 최적화는 검사 대상의 깊이와 움직임에 맞추어 주파수, 초점, 깊이 설정을 맞교환 속에서 선택하는 판단의 문제다.",
  "kw": [
   "axial",
   "SPL/2",
   "lateral",
   "beam width",
   "focus",
   "temporal",
   "frame rate",
   "penetration"
  ]
 },
 "rel": [
  "ea-pulse-echo-timing",
  "wv-diffraction-beams",
  "ea-piezo-transducer"
 ],
 "runs": [
  "2.0 MHz, 2 cycles: axial = 0.770 mm\n 3.5 MHz, 2 cycles: axial = 0.440 mm\n 5.0 MHz, 2 cycles: axial = 0.308 mm\n 7.5 MHz, 2 cycles: axial = 0.205 mm\n10.0 MHz, 2 cycles: axial = 0.154 mm",
  "0.3 mm: 에코 간격 0.390 us vs PD 0.600 us -> merged\n0.46 mm: 에코 간격 0.597 us vs PD 0.600 us -> merged\n0.6 mm: 에코 간격 0.779 us vs PD 0.600 us -> resolved"
 ]
},
{
 "id": "ea-artifacts",
 "s": "ea",
 "area": "초음파 물리 연결",
 "title": "영상 인공물의 물리",
 "kw": [
  "artifact",
  "reverberation",
  "mirror image",
  "acoustic shadowing",
  "acoustic enhancement",
  "refraction artifact",
  "propagation speed error",
  "comet tail"
 ],
 "cues": [
  [
   "영상 인공물(artifact)을 \"장비 고장\"이 아니라 \"가정 위반\"으로 보는 이유는? 장비의 대표 가정을 3개 이상 말하라.",
   "장비는 에코를 화면에 놓을 때 소리가 직진하고, 음속이 1540 m/s이며, 에코는 빔 축 위의 반사체에서 한 번 반사되어 돌아오고, 감쇠가 균일하다고 가정한다. 실제 조직이 이 가정을 어기면 장비는 정상 작동해도 잘못된 위치·밝기로 그린다. 그래서 인공물은 원인 가정을 짚으면 예측·식별할 수 있다."
  ],
  [
   "반향(reverberation) 인공물의 모양이 \"같은 간격의 평행선\"인 이유는?",
   "소리가 두 강한 평행 반사체 사이를 왕복할 때마다 같은 추가 경로(반사체 간격의 2배)가 더해져 같은 추가 시간이 걸린다. 장비는 시간을 깊이로 바꾸므로 실제 구조 뒤로 같은 간격의 복제 선들이 깊어질수록 약해지며 나타난다. 간격이 매우 좁으면 comet tail(ring-down) 모양이 된다."
  ],
  [
   "경면 반사 인공물(mirror image)에서 복제 상은 강한 반사체의 어느 쪽, 어느 거리에 나타나나?",
   "소리가 강한 경면 반사체(예: 횡격막)에서 꺾여 실제 구조를 다녀온 뒤 같은 길로 돌아오면 경로가 길어진다. 장비는 직진을 가정하므로 복제 상을 반사체보다 깊은 쪽, 반사체에서 실제 구조까지와 같은 거리에 그린다. 실제 구조는 얕은 쪽에 남는다."
  ],
  [
   "음향 그림자(acoustic shadowing)와 음향 증강(acoustic enhancement)은 무엇이 결정하며, 진단적으로 왜 유용한가?",
   "그림자는 강하게 감쇠·반사하는 구조(결석, 뼈) 뒤로 에코가 약해져 어둡게 보이는 것이고, 증강은 약하게 감쇠하는 구조(액체가 찬 낭종) 뒤에서 TGC가 평균 조직 감쇠를 가정해 과보상하므로 밝게 보이는 것이다. 둘 다 앞에 놓인 구조의 감쇠 성질을 알려 주므로 결석·낭종 감별 단서가 된다."
  ],
  [
   "실제 음속이 1540 m/s보다 느린 조직을 지나면 반사체는 더 깊게·얕게 중 어디에 표시되나? 판단 근거는?",
   "느린 조직에서는 같은 거리를 가는 데 시간이 더 걸린다. 장비는 1540 m/s로 시간 × 속도를 계산하므로 실제보다 깊게 표시한다. 표시 깊이/실제 깊이 = 1540/c_actual."
  ],
  [
   "굴절 인공물(refraction artifact)은 어떤 조건에서 생기고, 화면에서 어떤 오류로 보이나?",
   "빔이 음속이 다른 경계에 비스듬히(oblique incidence) 입사하면 Snell의 법칙에 따라 방향이 꺾인다. 장비는 직진을 가정하므로 꺾인 경로의 반사체를 원래 빔 축 위에 그려 옆으로 이동된 위치나 나란한 복제 상으로 표시한다. 수직 입사이거나 음속이 같으면 생기지 않는다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 인공물(artifact)은 화면의 에코가 실제 해부와 **위치·개수·밝기**가 다른 것이다. 대부분 장비가 **틀려서가 아니라 가정이 맞지 않아서** 생긴다.\n- 장비의 대표 가정 6개:\n  - ① 소리는 **직진**한다 (굴절 없음)\n  - ② 음속은 어디서나 **1540 m/s** (속도 오류 없음)\n  - ③ 에코는 **빔 축 위**의 반사체에서만 온다 (빔은 얇다)\n  - ④ 각 반사체는 **한 번만** 반사되어 곧장 돌아온다 (다중 반사 없음)\n  - ⑤ 감쇠는 **균일**하다 (TGC가 평균 조직을 보상)\n  - ⑥ 깊이는 **왕복 시간에 비례**한다 (d = c·t/2)\n- 어떤 가정을 어겼는지 짚으면 인공물의 **모양·위치를 예측**할 수 있다.\n\n## 2. 원리 (모델과 직관)\n### 가정 위반 → 인공물 지도\n| 인공물 | 어긴 가정 | 원인 구조 | 화면에서 | 핵심 물리 |\n|---|---|---|---|---|\n| 반향(reverberation) | ④ 한 번 반사 | 두 강한 평행 반사체 | 같은 간격의 평행선이 깊이 방향으로 반복, 점점 약해짐 | 왕복할 때마다 같은 추가 시간 |\n| comet tail / ring-down | ④ | 아주 가까운 강한 반사체(금속, 기체 방울) | 촘촘한 꼬리 모양 선 | 간격이 매우 좁은 반향·공진 |\n| 경면 반사(mirror image) | ①·④ | 강한 경면 반사체(예: 횡격막) | 반사체 너머(더 깊이) 같은 거리에 복제 상 | 꺾인 긴 경로 → 긴 시간 |\n| 음향 그림자(shadowing) | ⑤ 균일 감쇠 | 강한 감쇠·반사(결석, 뼈, 기체) | 뒤쪽이 어두운 띠 | 뒤로 가는 에너지가 적음 |\n| 음향 증강(enhancement) | ⑤ | 약한 감쇠(액체 낭종) | 뒤쪽이 밝은 띠 | TGC 과보상 |\n| 굴절(refraction) | ① 직진 | 음속이 다른 경계, 비스듬한 입사 | 옆으로 이동, 나란한 복제 | Snell의 법칙 |\n| 가장자리 그림자(edge shadow) | ① | 둥근 구조의 가장자리 | 가장자리 뒤 가는 어두운 선 | 굴절·발산으로 에너지 감소 |\n| 속도 오류(speed error) | ② 1540 | 음속이 다른 조직 | 깊이 오류, 경계가 끊겨(step-off) 보임 | 표시 깊이 = 1540·t/2 |\n| 측엽·격자엽(side/grating lobe), 단면 두께 | ③ 얇은 빔 | 주 빔 밖 에너지, 두꺼운 단면 | 엉뚱한 곳의 에코, 낭종 안 가짜 에코 | 빔이 실제로 넓고 두꺼움 |\n\n### 공통 사고법: \"장비는 시간을 깊이로, 방향은 빔 축으로\"\n장비는 에코 하나를 받으면 두 가지만 한다. **언제 왔나 → 깊이**, **어느 주사선에서 왔나 → 방향**. 그래서\n- 경로가 길어지면(반향·거울) → **더 깊이** 그린다.\n- 경로가 꺾이면(굴절·거울) → 꺾인 줄 모르고 **빔 축 위에** 그린다.\n- 음속이 느리면 → 시간이 길어져 **더 깊이** 그린다.\n- 감쇠가 평균과 다르면 → TGC가 잘못 보상해 **밝기**가 틀린다.\n\n### 진단에 쓰이는 인공물\n그림자와 증강은 \"잡음\"이 아니라 정보다. 그림자는 앞 구조가 강하게 감쇠·반사함(결석 등)을, 증강은 앞 구조가 소리를 잘 통과시킴(액체)을 알려 준다. 인공물을 없애야 할지, 해석에 쓸지는 판단의 문제다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 화면 증상 분류: 여분의 상(개수) / 위치 이동 / 밝기 이상\n② 어긴 가정 찾기: 다중 반사? 꺾임? 음속? 감쇠 차이? 빔 폭?\n③ 위치 계산:\n   반향: 실제 깊이 + k × (반사체 간격), k = 1, 2, 3 …\n   거울: 반사체 깊이 + (반사체 ~ 구조 거리)\n   속도: 표시 깊이 = 실제 깊이 × 1540/c_actual\n④ 대처: 각도·창(window) 바꾸기, 주파수·초점·TGC 조절, 인공물 자체를 진단 단서로\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\n# 속도 오류: 표시 깊이 = 1540·t/2, 실제 깊이 = c·t/2\ndef shown_depth(true_cm, c_actual):\n    t = 2 * (true_cm / 100) / c_actual\n    return 1540 * t / 2 * 100\n\nfor c_act in (1450, 1540, 1600):   # 예시 음속(가상의 값)\n    print(f'c = {c_act} m/s: 실제 5.0 cm -> 표시 {shown_depth(5.0, c_act):.2f} cm')\nassert shown_depth(5.0, 1450) > 5.0 > shown_depth(5.0, 1600)\nassert math.isclose(shown_depth(5.0, 1540), 5.0)\n~~~\n\n~~~python\n# 반향 위치와 거울상 위치\nfirst, second = 1.0, 1.5            # cm, 두 강한 평행 반사체 (예시)\ngap = second - first\nrev = [round(second + k * gap, 2) for k in (1, 2, 3)]\nprint('반향 복제 깊이(cm):', rev)\ndiaphragm, lesion = 8.0, 6.0        # cm (예시)\nmirror = diaphragm + (diaphragm - lesion)\nprint(f'거울상 깊이: {mirror} cm (반사체보다 깊음)')\nassert rev == [2.0, 2.5, 3.0] and mirror > diaphragm\n~~~\n\n## 5. 흔한 오개념과 함정\n- **그림자 = 뒤에 아무것도 없음**: 그림자는 돌아오는 소리가 없다는 뜻이지 구조가 없다는 뜻이 아니다. 창(acoustic window)을 바꾸면 뒤 구조가 보일 수 있다.\n- **거울상이 반사체 앞(얕은 쪽)에 생긴다**: 경로가 길어지므로 항상 반사체 너머, 더 깊은 쪽에 생긴다.\n- **느린 조직 → 얕게 표시**: 반대다. 느리면 시간이 더 걸려 더 깊게 표시된다. \"시간이 길다 = 깊다\"로 생각하라.\n- **증강 = 뒤 조직이 더 반사를 잘함**: 뒤 조직은 같고, 앞 구조의 감쇠가 작아 TGC가 과보상한 결과다.\n- **반향 간격이 불규칙하다**: 같은 두 반사체 사이 왕복이므로 간격이 같다. 불규칙하면 다른 원인을 의심하라.\n- **인공물은 항상 없애야 한다**: 그림자·증강·comet tail은 감별 단서로 쓰인다.\n\n## 6. 초음파로 가는 다리\n- 반사 세기의 근원(임피던스 차이)은 \"반사·투과와 음향 임피던스\", 꺾임은 \"굴절과 스넬의 법칙\", 그림자·증강의 감쇠 계산은 \"감쇠: 흡수·산란·반사\", 1540 가정은 \"매질별 음속과 1540 m/s 가정\"과 이어진다.\n- 펄스-에코 시간 계산(d = c·t/2)을 알면 거의 모든 위치 인공물을 계산으로 예측할 수 있다. 도플러 쪽 대표 인공물인 앨리어싱은 \"앨리어싱과 나이퀴스트 한계\"에서 다룬다.\n\n> 메타인지 포인트: 인공물 이름과 그림을 짝지어 외우는 것은 쉽지만 잊기도 쉽다. 각 인공물마다 \"어떤 가정을 어겼고, 그래서 장비는 시간을 어떻게 잘못 읽었나\"를 한 문장으로 말할 수 있는지 점검하라. 처음 보는 인공물 문제도 이 질문으로 위치(더 깊게/옆으로)와 밝기(밝게/어둡게)를 예측할 수 있으면 원리를 이해한 것이다.",
 "sum": "영상 인공물은 장비의 가정(직진, 1540 m/s, 빔 축 위 단일 반사, 균일 감쇠, 깊이 ∝ 시간, 얇은 빔)이 실제 조직에서 어긋날 때 생긴다. 다중 반사(reverberation)와 경면 반사(mirror image)는 긴 경로 때문에 더 깊은 복제 상을, 느린 음속은 더 깊은 표시를, 감쇠 차이는 그림자(shadowing)와 증강(enhancement)을 만든다. 어긴 가정을 짚으면 위치와 밝기를 예측할 수 있고 일부 인공물은 진단 단서가 된다.",
 "terms": [
  {
   "en": "artifact",
   "ko": "인공물",
   "d": "실제 해부와 다른 위치·개수·밝기로 나타난 에코. 대부분 장비 가정 위반이 원인"
  },
  {
   "en": "reverberation",
   "ko": "반향",
   "d": "두 강한 평행 반사체 사이 다중 반사 → 같은 간격의 평행선 반복"
  },
  {
   "en": "comet tail (ring-down)",
   "ko": "혜성 꼬리(링다운)",
   "d": "매우 가까운 강한 반사체에서 생기는 촘촘한 꼬리 모양 반향 계열 인공물"
  },
  {
   "en": "mirror image artifact",
   "ko": "경면(거울상) 인공물",
   "d": "강한 경면 반사체 너머 같은 거리에 생기는 복제 상"
  },
  {
   "en": "acoustic shadowing",
   "ko": "음향 그림자",
   "d": "강한 감쇠·반사 구조 뒤의 어두운 띠. shadow(SHA-doh)"
  },
  {
   "en": "acoustic enhancement",
   "ko": "음향 증강",
   "d": "약한 감쇠 구조(액체) 뒤의 밝은 띠. posterior enhancement라고도 함"
  },
  {
   "en": "refraction artifact",
   "ko": "굴절 인공물",
   "d": "비스듬한 입사로 빔이 꺾여 옆으로 이동·복제된 상"
  },
  {
   "en": "propagation speed error",
   "ko": "전파 속도 오류",
   "d": "실제 음속 ≠ 1540 m/s → 깊이 오류(느리면 깊게). range error라고도 함"
  },
  {
   "en": "side lobe / grating lobe",
   "ko": "측엽 / 격자엽",
   "d": "주 빔 밖으로 새는 에너지가 만든 엉뚱한 위치의 에코"
  },
  {
   "en": "slice thickness artifact",
   "ko": "단면 두께 인공물",
   "d": "빔의 두께(고도 방향) 때문에 낭종 안에 가짜 에코가 차 보임"
  },
  {
   "en": "time gain compensation (TGC)",
   "ko": "시간 이득 보상",
   "d": "깊이에 따라 평균 감쇠를 보상하는 수신 증폭. 증강의 원인과 관련"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Two strong parallel reflectors are located at depths of 1.0 cm and 1.5 cm. Assuming reverberation between them, at what depths will the first three reverberation artifacts appear?",
   "steps": [
    "① 두 반사체 간격 = 1.5 − 1.0 = 0.5 cm",
    "② 두 반사체 사이 왕복 한 번마다 깊이 0.5 cm 추가로 표시",
    "③ 복제 깊이 = 1.5 + 0.5k (k = 1, 2, 3)",
    "④ 2.0 cm, 2.5 cm, 3.0 cm (같은 간격, 점점 약해짐)"
   ],
   "ans": "2.0 cm, 2.5 cm, 3.0 cm",
   "py": "first, second = 1.0, 1.5\ngap = second - first\ndepths = [round(second + k * gap, 2) for k in (1, 2, 3)]\nprint(depths)\nassert depths == [2.0, 2.5, 3.0]"
  },
  {
   "lvl": 2,
   "q": "A reflector lies at a true depth of 6.0 cm, and the overlying tissue has a propagation speed of 1450 m/s (example value). The machine assumes 1540 m/s. At what depth is the reflector displayed? Is it too shallow or too deep? Round to two significant figures.",
   "steps": [
    "① 실제 왕복 시간 t = 2 × 0.060 m / 1450 m/s = 82.8 μs",
    "② 표시 깊이 = 1540 × 82.8×10⁻⁶ / 2 = 0.0637 m",
    "③ = 6.4 cm (실제보다 깊게)",
    "④ 검산: 6.0 × 1540/1450 = 6.37 ✓"
   ],
   "ans": "약 6.4 cm, 실제보다 깊게 표시",
   "py": "t = 2 * 0.060 / 1450\nshown_cm = 1540 * t / 2 * 100\nprint(f't = {t*1e6:.1f} us, shown = {shown_cm:.2f} cm')\nassert abs(round(shown_cm, 1) - 6.4) < 1e-9\nassert abs(shown_cm - 6.0 * 1540 / 1450) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "If the actual propagation speed in a tissue is higher than 1540 m/s, will reflectors beyond it be displayed too shallow or too deep? By what factor is the displayed depth multiplied?",
   "steps": [
    "① 빠른 매질 → 같은 거리를 더 짧은 시간에 왕복",
    "② 표시 깊이 = 1540 × t/2 = 실제 깊이 × (1540/c_actual)",
    "③ c_actual > 1540 → 계수 < 1 → 얕게 표시"
   ],
   "ans": "너무 얕게 표시; 표시 깊이 = 실제 깊이 × 1540/c_actual (< 1)",
   "py": "def factor(c_actual):\n    return 1540 / c_actual\nfor c in (1600, 1700):\n    print(c, round(factor(c), 3))\n    assert factor(c) < 1\nassert factor(1450) > 1"
  },
  {
   "lvl": 2,
   "q": "횡격막(강한 경면 반사체)이 빔 경로 위 8.0 cm 깊이에 있고, 간 병변이 그보다 2.0 cm 앞(6.0 cm)에 있다. 거울상 인공물은 어느 깊이에 표시되는가?",
   "steps": [
    "① 경로: 변환자 → 횡격막(8.0 cm) → 병변(되돌아 2.0 cm) → 횡격막 → 변환자",
    "② 총 편도 경로 = 8.0 + 2.0 = 10.0 cm 에 해당하는 시간",
    "③ 장비는 직진 가정 → 빔 축 위 10.0 cm에 표시",
    "④ 실제 병변(6.0 cm)과 횡격막 기준 대칭"
   ],
   "ans": "약 10.0 cm (횡격막 너머 2.0 cm)",
   "py": "diaphragm, lesion = 8.0, 6.0\none_way = diaphragm + (diaphragm - lesion)\nprint(f'mirror image at {one_way} cm')\nassert abs(one_way - 10.0) < 1e-9\nassert abs((one_way - diaphragm) - (diaphragm - lesion)) < 1e-9"
  },
  {
   "lvl": 3,
   "q": "5.0 MHz 빔이 두께 4.0 cm의 낭종(액체) 또는 같은 두께의 연부조직을 지난다. 연부조직 감쇠 0.5 dB/cm/MHz(근사), 낭종 액체 감쇠는 가상의 예시 값 0.01 dB/cm/MHz로 둔다. 같은 깊이의 뒤쪽 반사체 에코가 낭종 뒤에서 몇 dB 더 강하게 돌아오는가(왕복)? 이것이 화면에서 무엇으로 보이는지 설명하라.",
   "steps": [
    "① 왕복 경로 = 2 × 4.0 cm = 8.0 cm",
    "② 조직: 0.5 × 5.0 × 8.0 = 20 dB 감쇠",
    "③ 낭종(예시): 0.01 × 5.0 × 8.0 = 0.40 dB 감쇠",
    "④ 차이 = 20 − 0.40 = 19.6 dB ≈ 20 dB 더 강함",
    "⑤ TGC는 평균 조직 감쇠(20 dB)를 보상 → 낭종 뒤는 과보상 → 밝은 띠 = 음향 증강"
   ],
   "ans": "약 20 dB(19.6 dB) 더 강함 → 낭종 뒤 음향 증강(posterior enhancement)",
   "py": "f_mhz = 5.0\npath_cm = 2 * 4.0\nloss_tissue = 0.5 * f_mhz * path_cm\nloss_cyst = 0.01 * f_mhz * path_cm\ndiff = loss_tissue - loss_cyst\nprint(f'tissue {loss_tissue:.1f} dB, cyst {loss_cyst:.2f} dB, diff {diff:.1f} dB')\nassert abs(diff - 19.6) < 1e-9"
  }
 ],
 "traps": [
  {
   "wrong": "담낭 결석 뒤가 검게 보이므로 결석 뒤에는 조직이 없다.",
   "why": "음향 그림자는 결석이 소리를 강하게 반사·감쇠해 뒤로 갈 에너지가 거의 없어서 생긴다. 뒤 조직은 존재하지만 소리가 닿지 않아 에코가 없을 뿐이다.",
   "fix": "그림자 = \"돌아오는 신호 없음\". 다른 창(window)·각도로 보면 뒤 구조가 보일 수 있고, 그림자 자체는 결석의 단서"
  },
  {
   "wrong": "거울상 인공물은 횡격막보다 얕은 쪽, 실제 병변 바로 옆에 생긴다.",
   "why": "소리가 횡격막에서 꺾여 병변을 다녀오면 경로가 길어지고, 장비는 긴 시간을 더 깊은 위치로 읽는다.",
   "fix": "복제 상은 항상 강한 반사체 너머(더 깊이), 반사체~실제 구조와 같은 거리에 생긴다"
  },
  {
   "wrong": "지방층처럼 음속이 느린 조직을 지나면 소리가 늦게 오므로 장비가 반사체를 얕게 그린다.",
   "why": "늦게 온다는 것은 왕복 시간이 길다는 뜻이고, 장비는 1540 m/s × 긴 시간으로 계산하므로 더 깊게 그린다.",
   "fix": "느린 음속 → 더 깊게, 빠른 음속 → 더 얕게. 표시 깊이 = 실제 깊이 × 1540/c_actual",
   "py": "true_cm = 3.0\nfor c in (1450, 1600):   # 예시 음속\n    print(c, round(true_cm * 1540 / c, 3))\nassert true_cm * 1540 / 1450 > true_cm"
  },
  {
   "wrong": "낭종 뒤가 밝은 것은 낭종 뒤 조직이 더 강한 반사체이기 때문이다.",
   "why": "뒤 조직의 반사율은 주변과 같다. 낭종 액체가 소리를 덜 감쇠시켜 더 많은 에너지가 도달하고, TGC가 평균 감쇠만큼 계속 증폭해 과보상한 결과다.",
   "fix": "음향 증강은 \"앞 구조의 감쇠가 작다\"는 신호 → 액체로 찬 구조의 단서"
  }
 ],
 "essay": {
  "q": "초음파 장비의 영상 형성 가정을 제시하고, 반향·거울상·음향 그림자·음향 증강·속도 오류 인공물이 각각 어떤 가정 위반으로 생기는지 설명하라. 인공물이 진단에 도움이 되는 경우도 논하라.",
  "intro": "초음파 장비는 에코의 도착 시간을 깊이로, 수신한 주사선을 방향으로 바꾸어 영상을 그리며, 이 변환은 몇 가지 가정 위에 서 있다.",
  "body": [
   "장비는 소리가 직진하고, 음속이 1540 m/s이며, 에코가 빔 축 위 반사체에서 한 번만 반사되어 돌아오고, 감쇠가 균일하며, 깊이가 왕복 시간에 비례하고, 빔이 얇다고 가정한다.",
   "반향은 두 강한 평행 반사체 사이 다중 반사로 단일 반사 가정을 어겨 같은 간격의 평행선을 만들고, 거울상은 강한 경면 반사체에서 꺾인 긴 경로 때문에 반사체 너머 같은 거리에 복제 상을 만든다.",
   "속도 오류는 1540 m/s 가정 위반으로, 느린 조직을 지나면 왕복 시간이 길어져 더 깊게, 빠른 조직에서는 더 얕게 표시된다.",
   "음향 그림자와 증강은 균일 감쇠 가정 위반이다. 강하게 감쇠하는 결석·뼈 뒤는 어둡고, 약하게 감쇠하는 액체 뒤는 TGC 과보상으로 밝다.",
   "그림자는 결석의, 증강은 낭종의 단서가 되는 등 인공물은 앞 구조의 음향 성질을 알려 주는 정보로도 쓰인다."
  ],
  "concl": "인공물은 어떤 가정이 어긋났는지 짚으면 위치와 밝기를 예측할 수 있으므로, 없앨 대상인지 해석할 단서인지를 원리로 판단하는 것이 핵심이다.",
  "kw": [
   "assumption",
   "reverberation",
   "mirror",
   "shadowing",
   "enhancement",
   "1540",
   "TGC",
   "refraction"
  ]
 },
 "rel": [
  "wv-reflection-impedance",
  "wv-refraction-snell",
  "wv-attenuation"
 ],
 "runs": [
  "c = 1450 m/s: 실제 5.0 cm -> 표시 5.31 cm\nc = 1540 m/s: 실제 5.0 cm -> 표시 5.00 cm\nc = 1600 m/s: 실제 5.0 cm -> 표시 4.81 cm",
  "반향 복제 깊이(cm): [2.0, 2.5, 3.0]\n거울상 깊이: 10.0 cm (반사체보다 깊음)"
 ]
}
);
