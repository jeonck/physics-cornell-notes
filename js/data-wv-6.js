/* 일반물리 코넬 노트 데이터 (wv6) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "wv-doppler-effect",
 "s": "wv",
 "area": "경계·도플러·빔",
 "title": "도플러 효과: 움직이는 음원과 관찰자",
 "kw": [
  "Doppler effect",
  "Doppler shift",
  "moving source",
  "moving observer",
  "pitch",
  "shock wave",
  "Mach number",
  "sonic boom"
 ],
 "cues": [
  [
   "움직이는 음원(moving source) 앞에서 높은 소리가 들리는 이유를 파면 그림으로 설명하라. 무엇이 바뀌고 무엇이 그대로인가?",
   "음원이 한 파면을 낸 뒤 다음 파면을 내기 전에 앞으로 이동하므로, 진행 방향 앞쪽의 파면 간격(파장)이 압축된다. 매질 속 음속은 매질이 정하므로 그대로이고, 짧아진 파장 때문에 관찰자에게 도착하는 진동수 f = v/λ가 커진다. 음원 자체의 진동수는 변하지 않는다."
  ],
  [
   "관찰자가 움직일 때의 도플러 효과는 음원이 움직일 때와 원리가 어떻게 다른가?",
   "관찰자 이동은 공간의 파장을 바꾸지 않는다. 대신 관찰자가 파면을 향해 달려가 단위 시간에 더 많은 파면을 만나므로 들리는 진동수가 커진다. 그래서 식의 모양이 다르고, 같은 속력이어도 음원 이동과 관찰자 이동의 결과가 조금 다르다."
  ],
  [
   "도플러 공식 f_o = f_s (v ± v_o)/(v ∓ v_s)의 부호를 실수 없이 고르는 판단 규칙은?",
   "\"서로 가까워지는 운동은 f_o를 크게 만든다\"만 기억한다. 관찰자가 다가가면 분자에 +, 음원이 다가오면 분모에 −를 골라 둘 다 f_o를 키우는 쪽으로 정한다. 멀어지면 반대. 계산 후 다가오면 f_o > f_s인지 검산한다."
  ],
  [
   "사이렌이 다가오다 지나갈 때 실제로 들리는 음높이(pitch) 변화는? 흔한 오해는 무엇인가?",
   "다가오는 동안은 일정하게 높은 음, 지나가는 순간 뚝 떨어져 멀어지는 동안 일정하게 낮은 음이 들린다(직선 경로에서 지나칠 때 각도가 바뀌며 빠르게 전환). \"다가올수록 점점 높아진다\"는 오해이며, 커지는 것은 거리가 줄어서 생기는 음량(세기)이다."
  ],
  [
   "어떤 상황에서 도플러 공식 대신 충격파(shock wave)를 생각해야 하나? 마하수 1.5일 때 원뿔 반각은?",
   "음원 속력이 음속 이상(v_s ≥ v)이면 파면이 앞질러 나가지 못하고 겹쳐 충격파 원뿔이 생긴다. 공식의 분모가 0 이하가 되는 것이 그 신호다. 반각은 sin θ = v/v_s = 1/M이므로 마하 1.5에서 약 41.8°다."
  ],
  [
   "음원과 관찰자가 서로 수직 방향으로 움직이면 도플러 편이는? 이것이 초음파와 어떻게 이어지나?",
   "도플러 편이는 둘을 잇는 선 방향의 속도 성분만으로 생긴다. 시선 방향에 수직인 순간에는 그 성분이 0이라 편이가 없다. 초음파 도플러에서 cos θ가 들어가고 90°에서 편이가 0이 되는 것이 같은 원리다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **도플러 효과(Doppler effect)**: 음원이나 관찰자가 매질에 대해 움직일 때, 관찰자가 듣는 진동수가 음원의 진동수와 달라지는 현상.\n- **가까워지면 높게, 멀어지면 낮게.** 바뀌는 것은 진동수(음높이, pitch)이지 세기(음량)가 아니다.\n- 일반식(정지한 매질, 직선 위 운동): f_o = f_s × (v ± v_o) / (v ∓ v_s). v는 매질 속 음속(공기 20 °C 약 343 m/s).\n- 위쪽 부호 = 서로 다가가는 운동. 음원 속력이 음속 이상이면 **충격파(shock wave)**.\n\n## 2. 원리 (모델과 직관)\n### 음원이 움직일 때: 파장이 바뀐다\n물 위에서 일정한 박자로 손가락을 두드리며 앞으로 걸어간다고 하자. 앞쪽 물결은 촘촘해지고 뒤쪽 물결은 성기게 된다. 소리도 같다. 음원이 주기 T마다 파면을 내는데, 그 사이 v_s T만큼 앞으로 가므로 앞쪽 파장은 λ' = (v − v_s)T로 줄어든다. 음속은 매질이 정하므로 그대로 v, 그래서 f_o = v/λ' = f_s × v/(v − v_s).\n\n### 관찰자가 움직일 때: 만나는 빈도가 바뀐다\n파장은 그대로 λ = v/f_s. 관찰자가 v_o로 다가가면 파면과의 상대 속력이 v + v_o가 되어 f_o = (v + v_o)/λ = f_s × (v + v_o)/v.\n\n### 무엇이 무엇을 결정하나\n| 양 | 정하는 것 | 도플러에서 |\n|---|---|---|\n| 음원 진동수 f_s | 음원 | 변하지 않음 |\n| 음속 v | 매질(온도 등) | 변하지 않음 (바람 없는 경우) |\n| 앞쪽 파장 | 음원의 이동 | 음원이 움직일 때만 바뀜 |\n| 들리는 진동수 f_o | 상대 운동(시선 방향 성분) | 다가오면 ↑, 멀어지면 ↓ |\n| 음량 | 거리·출력 | 도플러와 무관(거리 효과) |\n\n### 사이렌 예시 (가상의 수치)\n| 상황 (f_s = 700 Hz, v = 343 m/s) | 식 | f_o |\n|---|---|---|\n| 구급차가 25 m/s(약 56 mph)로 다가옴 | 700 × 343/318 | 약 755 Hz |\n| 같은 속력으로 멀어짐 | 700 × 343/368 | 약 652 Hz |\n| 관찰자가 25 m/s로 정지한 사이렌에 다가감 | 700 × 368/343 | 약 751 Hz |\n\n마지막 두 줄 비교: 같은 25 m/s인데 음원 이동(755 Hz)과 관찰자 이동(751 Hz)의 결과가 다르다. 매질(공기)이 기준틀을 정하기 때문이다. 속력이 음속보다 훨씬 작으면 둘 다 Δf/f ≈ v/c로 거의 같아진다.\n- 단위: 미국 문제에 mph가 나오면 1 mph = 0.44704 m/s로 바꾼다.\n\n### 충격파 맛보기\n음원이 음속에 가까워지면 앞쪽 파면이 거의 한 점에 쌓인다(분모 v − v_s → 0). 음속을 넘으면 파면들이 원뿔 모양으로 겹쳐 **충격파**가 되고, 원뿔 반각은 sin θ = v/v_s = 1/M(마하수 M = v_s/v). 이 원뿔이 지나갈 때 듣는 것이 **소닉 붐(sonic boom)**이며, 음속을 \"넘는 순간\"에만 나는 소리가 아니라 비행 내내 원뿔을 끌고 다닌다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 누가 움직이나: 음원(분모), 관찰자(분자), 둘 다\n② 다가가나 멀어지나 → \"다가가면 f_o가 커지도록\" 부호 선택\n③ f_o = f_s (v ± v_o)/(v ∓ v_s), v는 매질 음속 (공기 343 m/s)\n④ 검산: 다가가면 f_o > f_s, v_o = v_s = 0이면 f_o = f_s\n⑤ v_s ≥ v 이면 공식 대신 충격파(sin θ = 1/M)\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nv = 343.0\ndef f_obs(fs, vo=0.0, vs=0.0):\n    # vo>0: 관찰자가 다가감, vs>0: 음원이 다가옴\n    return fs * (v + vo) / (v - vs)\nfs = 700\nprint(f'source approaching : {f_obs(fs, vs=25):.0f} Hz')\nprint(f'source receding    : {f_obs(fs, vs=-25):.0f} Hz')\nprint(f'observer approaching: {f_obs(fs, vo=25):.0f} Hz')\nassert f_obs(fs, vs=25) > f_obs(fs, vo=25) > fs > f_obs(fs, vs=-25)\nprint(f'25 m/s = {25/0.44704:.1f} mph')\n~~~\n\n~~~python\n# 작은 시뮬레이션: 움직이는 음원이 낸 파면이 정지한 관찰자에게 도착하는 시각\nv, fs, vs = 343.0, 700.0, 25.0\nT = 1 / fs\nx_obs = 1000.0                       # 관찰자 위치 (m), 음원은 x=0에서 출발해 다가옴\narrive = [n * T + (x_obs - vs * n * T) / v for n in range(5)]\nperiod = arrive[1] - arrive[0]\nprint(f'measured f = {1/period:.1f} Hz, formula = {fs*v/(v-vs):.1f} Hz')\nassert abs(1 / period - fs * v / (v - vs)) < 1e-6\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"도플러 = 소리가 커지는 것\"**: 다가오면 커지는 것은 거리 효과다. 도플러는 진동수(음높이)의 변화다.\n- **\"다가오는 동안 점점 높아진다\"**: 일정 속도로 곧장 다가오면 음높이는 일정하게 높다. 지나치는 순간 떨어진다.\n- **부호 혼동**: 관찰자 식의 분자와 음원 식의 분모에서 부호가 반대 방향으로 작동한다. \"다가가면 커지게\"로 고르고 결과로 검산.\n- **\"음원 이동과 관찰자 이동은 같은 속력이면 결과가 같다\"**: 매질이 있는 음파에서는 다르다(공기 기준). 작은 속력에서만 근사적으로 같다.\n- **\"음원의 진동수가 바뀐다\"**: 사이렌 자체는 그대로 700 Hz다. 바뀌는 것은 관찰자에게 도착하는 진동수.\n- **음속 대입 실수**: 공기 343 m/s 대신 조직의 1540 m/s를 넣거나, 그 반대. 매질부터 확인.\n\n## 6. 초음파로 가는 다리\n- 초음파 도플러에서 움직이는 적혈구는 처음에는 \"움직이는 관찰자\"로 음파를 받고, 다시 \"움직이는 음원\"으로 산란시킨다. 두 번 편이가 생겨 Δf ≈ 2 f₀ v/c가 된다. 각도까지 포함한 식은 \"초음파 도플러 방정식과 각도\"에서.\n- 시선 방향 성분만 편이를 만든다는 사실이 cos θ 항의 뿌리다.\n- 송신 진동수와 수신 진동수의 차이는 맥놀이(beat)처럼 들을 수 있는 소리로 바뀐다(상세는 \"중첩과 간섭·맥놀이\").\n\n## 7. 영어 문제 문장 읽기\n- \"approaches\", \"moves toward\" → 다가옴(f_o ↑), \"recedes\", \"moves away from\", \"after it passes\" → 멀어짐(f_o ↓).\n- \"stationary listener/observer\", \"at rest\" → v_o = 0. \"the speed of sound is 343 m/s\" → v.\n- \"What frequency does the listener hear?\" = f_o. \"By how much does the frequency change?\" = Δf = f_o − f_s.\n- \"Express your answer in Hz to three significant figures\" → 425 Hz처럼 반올림, 중간 계산은 반올림하지 않기.\n\n> 메타인지 포인트: 도플러 문제를 풀기 전에 ① 누가 매질에 대해 움직이나 ② 결과가 f_s보다 커야 하나 작아야 하나를 먼저 적어라. 계산 결과가 이 예측과 다르면 부호를 뒤집은 것이다. \"음량 변화\"라는 말이 나오면 도플러가 아닌 거리 효과인지 의심하라.",
 "sum": "도플러 효과(Doppler effect)는 음원이나 관찰자가 매질에 대해 움직일 때 들리는 진동수가 바뀌는 현상으로, f_o = f_s (v ± v_o)/(v ∓ v_s)에서 서로 다가가면 높아지고 멀어지면 낮아진다. 음원 이동은 파장을 압축하고 관찰자 이동은 파면을 만나는 빈도를 바꾸며, 세기(음량)가 아니라 진동수의 변화다. 음원이 음속 이상이면 sin θ = 1/M의 충격파 원뿔이 생긴다.",
 "terms": [
  {
   "en": "Doppler effect",
   "ko": "도플러 효과",
   "d": "상대 운동으로 관찰 진동수가 바뀜. (DOP-ler)"
  },
  {
   "en": "Doppler shift",
   "ko": "도플러 편이",
   "d": "Δf = f_o − f_s. 초음파에서는 수신 − 송신 진동수"
  },
  {
   "en": "moving source",
   "ko": "움직이는 음원",
   "d": "앞쪽 파장이 압축됨. 공식의 분모(v ∓ v_s)"
  },
  {
   "en": "moving observer",
   "ko": "움직이는 관찰자",
   "d": "파장은 그대로, 만나는 빈도가 바뀜. 분자(v ± v_o)"
  },
  {
   "en": "pitch",
   "ko": "음높이",
   "d": "진동수에 대응하는 지각. 도플러가 바꾸는 것"
  },
  {
   "en": "loudness",
   "ko": "음량",
   "d": "세기에 대응하는 지각. 거리로 바뀌며 도플러와 별개"
  },
  {
   "en": "shock wave",
   "ko": "충격파",
   "d": "음원 속력 ≥ 음속일 때 파면이 겹쳐 생긴 원뿔"
  },
  {
   "en": "Mach number",
   "ko": "마하수",
   "d": "M = v_s/v. 충격파 원뿔 반각 sin θ = 1/M"
  },
  {
   "en": "sonic boom",
   "ko": "소닉 붐",
   "d": "충격파 원뿔이 관찰자를 지날 때 들리는 폭음"
  },
  {
   "en": "line of sight",
   "ko": "시선 방향",
   "d": "음원과 관찰자를 잇는 선. 이 방향 속도 성분만 편이를 만듦"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A car horn emits 400 Hz. The car approaches a stationary listener at 20.0 m/s. Taking the speed of sound as 343 m/s, what frequency does the listener hear? Round to three significant figures.",
   "steps": [
    "① 음원이 다가옴 → f_o = f_s × v/(v − v_s)",
    "② f_o = 400 × 343/(343 − 20.0) = 400 × 343/323",
    "③ f_o = 424.8 Hz → 425 Hz",
    "④ 검산: 다가옴 → f_s보다 큼 ✓"
   ],
   "ans": "약 425 Hz",
   "py": "fo = 400 * 343 / (343 - 20.0)\nassert round(fo) == 425\nprint(f'f_o = {fo:.1f} Hz')"
  },
  {
   "lvl": 1,
   "q": "A cyclist rides at 15.0 m/s toward a stationary 500 Hz alarm. Using v = 343 m/s, determine the frequency the cyclist hears to three significant figures.",
   "steps": [
    "① 관찰자가 다가감 → f_o = f_s (v + v_o)/v",
    "② f_o = 500 × (343 + 15.0)/343 = 500 × 358/343",
    "③ f_o = 521.9 Hz → 522 Hz",
    "④ 검산: 다가감 → 커짐 ✓"
   ],
   "ans": "약 522 Hz",
   "py": "fo = 500 * (343 + 15.0) / 343\nassert round(fo) == 522\nprint(f'f_o = {fo:.1f} Hz')"
  },
  {
   "lvl": 2,
   "q": "Qualitative: A 1000 Hz source approaches a stationary listener. If the source speed doubles from 10 m/s to 20 m/s (v = 343 m/s), what happens to the Doppler shift Δf? Explain using the small-speed approximation.",
   "steps": [
    "① Δf = f_s v/(v − v_s) − f_s",
    "② 10 m/s: Δf = 30.0 Hz",
    "③ 20 m/s: Δf = 61.9 Hz",
    "④ 비 = 2.06 ≈ 2",
    "⑤ v_s ≪ v이면 Δf ≈ f_s v_s/v → 속력에 비례"
   ],
   "ans": "거의 2배가 된다(30.0 Hz → 61.9 Hz; 작은 속력에서 Δf ∝ v_s)",
   "py": "def df(vs, fs=1000, v=343):\n    return fs * v / (v - vs) - fs\nr = df(20) / df(10)\nassert 2.0 < r < 2.1\nprint(f'{df(10):.1f} Hz -> {df(20):.1f} Hz, ratio {r:.2f}')"
  },
  {
   "lvl": 3,
   "q": "An ambulance siren sounds 755 Hz as it approaches you and 652 Hz after it passes (you are at rest, v = 343 m/s). Find the ambulance speed (in m/s and mph) and the siren frequency. Round to two/three significant figures.",
   "steps": [
    "① f_a/f_r = (v + v_s)/(v − v_s)",
    "② v_s = v (f_a − f_r)/(f_a + f_r) = 343 × 103/1407",
    "③ v_s = 25.1 m/s",
    "④ mph: 25.1/0.44704 = 56 mph",
    "⑤ f_s = f_a (v − v_s)/v = 755 × 317.9/343 = 700 Hz",
    "⑥ 검산: f_r < f_s < f_a ✓"
   ],
   "ans": "약 25 m/s(약 56 mph), 사이렌 약 700 Hz",
   "py": "v, fa, fr = 343, 755, 652\nvs = v * (fa - fr) / (fa + fr)\nfs = fa * (v - vs) / v\nassert round(vs) == 25 and round(fs) == 700\nassert fr < fs < fa\nprint(f'v_s = {vs:.1f} m/s = {vs/0.44704:.0f} mph, f_s = {fs:.0f} Hz')"
  },
  {
   "lvl": 3,
   "q": "초음파로 가는 다리: 2.00 MHz 음파가 0.500 m/s로 탐촉자 쪽으로 다가오는 반사체에 맞고 돌아온다(c = 1540 m/s, 정면 운동). 반사체는 \"움직이는 관찰자\"로 받고 \"움직이는 음원\"으로 되돌려 보낸다. 정확한 식과 근사식 Δf ≈ 2f₀v/c로 각각 편이를 구하라.",
   "steps": [
    "① 반사체가 받는 진동수: f₁ = f₀ (c + v)/c",
    "② 되돌아온 진동수: f₂ = f₁ × c/(c − v) = f₀ (c + v)/(c − v)",
    "③ 정확: Δf = f₂ − f₀ = 1299.1 Hz",
    "④ 근사: 2 × 2.00×10⁶ × 0.500/1540 = 1298.7 Hz",
    "⑤ v ≪ c → 두 값 차이 0.03 % 수준"
   ],
   "ans": "정확 약 1299 Hz, 근사 약 1299 Hz(1.30 kHz)",
   "py": "f0, c, v = 2.00e6, 1540.0, 0.500\nexact = f0 * (c + v) / (c - v) - f0\napprox = 2 * f0 * v / c\nassert round(exact) == 1299 and round(approx) == 1299\nassert abs(exact - approx) / exact < 1e-3\nprint(f'exact {exact:.1f} Hz, approx {approx:.1f} Hz')"
  }
 ],
 "traps": [
  {
   "wrong": "구급차가 다가올 때 소리가 점점 커지는 것이 도플러 효과다.",
   "why": "음량이 커지는 것은 거리가 줄어 세기가 커지는 효과다. 도플러 효과는 진동수(음높이)의 변화다.",
   "fix": "도플러: 다가오면 음높이가 일정하게 높고, 지나가면 낮아짐. 음량 변화는 거리(역제곱) 효과."
  },
  {
   "wrong": "관찰자가 15 m/s로 500 Hz 음원에 다가감: f_o = 500 × 343/(343 − 15) = 523 Hz.",
   "why": "음원 이동 식을 관찰자 이동에 썼다. 관찰자가 움직이면 파장은 그대로이고 분자가 (v + v_o)가 된다.",
   "fix": "f_o = 500 × (343 + 15)/343 = 522 Hz. 작은 속력에서는 숫자가 비슷해 실수를 놓치기 쉽다.",
   "py": "wrong = 500 * 343 / (343 - 15)\nright = 500 * (343 + 15) / 343\nprint(f'wrong {wrong:.1f} Hz, right {right:.1f} Hz')\nassert round(right) == 522 and round(wrong) == 523"
  },
  {
   "wrong": "음원이 멀어지고 있으니 f_o = f_s × v/(v − v_s)로 계산해 f_o가 f_s보다 커졌다.",
   "why": "멀어지면 분모가 커져야(v + v_s) 진동수가 낮아진다. 부호를 외운 대로 넣고 결과를 검산하지 않았다.",
   "fix": "멀어짐: f_o = f_s × v/(v + v_s) < f_s. 규칙: 다가가면 커지게, 멀어지면 작아지게 부호를 고른다."
  },
  {
   "wrong": "초음속 제트기는 음속을 돌파하는 순간에만 소닉 붐을 한 번 만든다.",
   "why": "음속 이상으로 나는 동안 계속 충격파 원뿔을 끌고 다닌다. 지상의 관찰자는 원뿔이 자기 위치를 지날 때 붐을 듣는다.",
   "fix": "충격파는 v_s ≥ v인 동안 지속. 원뿔 반각 sin θ = 1/M (M = 1.5 → 약 41.8°).",
   "py": "import math\ntheta = math.degrees(math.asin(1 / 1.5))\nprint(f'Mach 1.5 cone half-angle = {theta:.1f} deg')\nassert round(theta, 1) == 41.8"
  }
 ],
 "essay": {
  "q": "움직이는 음원과 움직이는 관찰자의 도플러 효과를 파면 모델로 각각 설명하고, 부호 선택 규칙, 흔한 오해(음량·음높이 변화), 충격파의 조건을 정리하라.",
  "intro": "도플러 효과는 음원이나 관찰자가 매질에 대해 움직일 때 관찰자에게 도착하는 진동수가 음원의 진동수와 달라지는 현상이다.",
  "body": [
   "음원이 움직이면 파면을 낸 뒤 다음 파면 전에 앞으로 이동하므로 앞쪽 파장이 압축되고, 음속은 매질이 정하므로 f_o = f_s × v/(v − v_s)로 높아진다.",
   "관찰자가 움직이면 공간의 파장은 그대로이고 파면을 만나는 빈도가 바뀌어 f_o = f_s (v + v_o)/v가 된다. 그래서 같은 속력이어도 두 경우의 결과가 다르며, 작은 속력에서만 Δf/f ≈ v/c로 같아진다.",
   "부호는 \"다가가면 f_o가 커지게\"로 고르고 결과로 검산한다. 직선으로 지나가는 사이렌은 다가올 때 일정하게 높고 지나간 뒤 일정하게 낮으며, 커지는 음량은 거리 효과다.",
   "음원 속력이 음속 이상이면 공식의 분모가 0 이하가 되어 의미를 잃고, 파면이 겹친 충격파 원뿔(sin θ = 1/M)이 생겨 소닉 붐으로 들린다.",
   "초음파 도플러에서는 반사체가 관찰자와 음원 역할을 모두 해 편이가 약 2f₀v/c가 되며, 시선 방향 성분만 기여한다."
  ],
  "concl": "도플러 효과는 매질 기준의 상대 운동이 진동수를 바꾸는 현상이며, 이 틀이 초음파 혈류 측정의 출발점이다.",
  "kw": [
   "Doppler",
   "moving source",
   "moving observer",
   "파장",
   "pitch",
   "shock wave",
   "Mach",
   "부호"
  ]
 },
 "rel": [
  "wv-doppler-ultrasound",
  "wv-sound-waves",
  "wv-superposition-interference"
 ],
 "runs": [
  "source approaching : 755 Hz\nsource receding    : 652 Hz\nobserver approaching: 751 Hz\n25 m/s = 55.9 mph",
  "measured f = 755.0 Hz, formula = 755.0 Hz"
 ]
},
{
 "id": "wv-doppler-ultrasound",
 "s": "wv",
 "area": "경계·도플러·빔",
 "title": "초음파 도플러 방정식과 각도",
 "kw": [
  "Doppler equation",
  "Doppler shift",
  "insonation angle",
  "cos θ",
  "angle correction",
  "spectral Doppler",
  "Nyquist limit"
 ],
 "cues": [
  [
   "초음파 도플러 방정식 Δf = 2f₀v cos θ / c에서 2는 어디서 오나?",
   "적혈구가 송신파를 \"움직이는 관찰자\"로 한 번 받고, 다시 \"움직이는 음원\"으로 산란시켜 보내므로 편이가 두 번 일어난다. 속력이 음속보다 훨씬 작으면 두 편이가 거의 같아 합이 2f₀v/c가 된다."
  ],
  [
   "식에서 무엇이 무엇을 결정하나? 장비가 측정하는 것과 계산해 내는 것을 구분하라.",
   "장비는 송신 진동수 f₀와 수신 진동수의 차이 Δf를 측정한다. c(1540 m/s 가정)와 각도 θ(사용자가 각도 보정 커서로 입력)를 넣어 v = Δf c/(2f₀ cos θ)로 속도를 \"계산\"한다. 그래서 각도 입력이 틀리면 속도가 틀린다."
  ],
  [
   "빔과 혈류가 90°일 때 도플러 신호가 거의 없는 이유는? 이때 혈류가 없다고 판단하면 안 되는 이유는?",
   "cos 90° = 0이라 빔 방향 속도 성분이 0이고 편이가 생기지 않는다. 혈류가 있어도 각도 때문에 안 보이는 것이므로, 탐촉자 기울기나 빔 조향으로 각도를 바꿔 다시 확인해야 한다."
  ],
  [
   "도플러 각도를 흔히 60° 이하로 맞추라고 배우는 이유를 오차 민감도로 설명하라.",
   "같은 각도 오차라도 큰 각에서 cos θ가 급하게 변해 속도 오차가 커진다. 실제 65°를 60°로 입력하면 약 15 % 오차, 실제 35°를 30°로 입력하면 약 5 %, 85°를 80°로 하면 약 50 %다. 큰 각에서는 작은 실수가 큰 속도 오류가 된다(구체 기준은 기관 프로토콜 확인)."
  ],
  [
   "4.0 MHz, 혈류 0.30 m/s, θ = 0°, c = 1540 m/s일 때 도플러 편이는? 이 값이 왜 \"들을 수 있는\" 소리인가?",
   "Δf = 2 × 4.0×10⁶ × 0.30 / 1540 ≈ 1.6 kHz다. 송신은 MHz지만 편이는 kHz 범위로 가청 범위(약 20 Hz–20 kHz)에 들어오므로 장비가 스피커로 들려줄 수 있다."
  ],
  [
   "도플러 속도 측정 문제에서 Nyquist limit을 함께 떠올려야 하는 상황은?",
   "펄스 도플러는 PRF로 표본을 얻으므로 측정 가능한 최대 편이가 PRF/2다. 계산한 Δf가 PRF/2를 넘으면 앨리어싱(aliasing)으로 방향이 뒤집혀 보인다. 빠른 혈류·깊은 혈관·높은 f₀는 이 한계에 먼저 걸린다(상세는 \"앨리어싱과 나이퀴스트 한계\")."
  ]
 ],
 "notes": "## 1. 한눈에\n- **도플러 방정식(Doppler equation)**: Δf = 2 f₀ v cos θ / c. 속도로 풀면 v = Δf c / (2 f₀ cos θ).\n- f₀: 송신 진동수, v: 반사체(적혈구) 속력, θ: **빔과 혈류 방향 사이 각(insonation angle)**, c: 1540 m/s(장비 가정).\n- **2**는 왕복(받고 다시 보내는 두 번의 편이), **cos θ**는 빔 방향 속도 성분.\n- θ = 0°에서 최대, **90°에서 0**. 다가오면 Δf > 0(양의 편이), 멀어지면 음의 편이.\n- 편이는 MHz가 아니라 **kHz**, 대체로 가청 범위.\n\n## 2. 원리 (모델과 직관)\n### 2가 생기는 과정\n\"도플러 효과: 움직이는 음원과 관찰자\"에서 본 것처럼, 적혈구는 ① 탐촉자가 보낸 파를 움직이는 관찰자로 받고 ② 그 파를 움직이는 음원으로 되돌린다. 정확한 식은 f₂ = f₀ (c + v)/(c − v)이고, v ≪ c이면 f₂ − f₀ ≈ 2 f₀ v / c. 혈류 속력(m/s 이하)은 1540 m/s보다 천 배 이상 작아 근사 오차는 무시할 만하다.\n\n### cos θ가 생기는 과정\n편이를 만드는 것은 탐촉자 쪽으로 다가오거나 멀어지는 성분, 즉 v cos θ뿐이다. 혈관을 가로지르는 성분(v sin θ)은 거리를 바꾸지 않으므로 편이가 없다.\n\n### 무엇이 무엇을 결정하나\n| 양 | 누가 정하나 | Δf에 대한 영향 |\n|---|---|---|\n| f₀ | 변환자·설정 | 비례 (2배 → 2배) |\n| v | 환자의 혈류 | 비례 |\n| θ | 탐촉자 위치·빔 조향 | cos θ에 비례 (0° 최대, 90° 0) |\n| c | 매질 (장비는 1540 가정) | 반비례 |\n| 계산된 속도 | 장비 = 측정 Δf + 입력 θ | 입력 θ가 틀리면 속도가 틀림 |\n\n### 각도 오차의 민감도\nv_계산/v_실제 = cos θ_실제 / cos θ_입력. 미분하면 상대 오차 ≈ tan θ × Δθ(라디안)이라 **각이 클수록 tan θ가 커져 오차가 증폭**된다.\n| 입력 각 | 실제 각 | 속도 오차 |\n|---|---|---|\n| 30° | 35° | 약 −5.4 % |\n| 60° | 65° | 약 −15.5 % |\n| 80° | 85° | 약 −49.8 % |\n\n그래서 각도를 작게(흔히 60° 이하로) 유지하라고 가르친다. 다만 실제 기준과 측정 절차는 기관·장비 매뉴얼을 따른다.\n\n### 숫자 감각\n- 5.0 MHz, 0.50 m/s, 60°: Δf = 2 × 5.0×10⁶ × 0.50 × 0.5 / 1540 ≈ 1.6 kHz.\n- 같은 혈류를 10 MHz로 보면 3.2 kHz. 편이가 커져 감도는 좋지만 Nyquist limit(PRF/2)에 먼저 걸리고 감쇠도 크다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 단위 통일: f₀ (Hz), Δf (Hz), c = 1540 m/s, v (m/s; cm/s면 ÷100)\n② θ는 \"빔과 흐름 방향\" 사이 각인지 확인 (혈관 벽과의 각, 피부와의 각 X)\n③ Δf = 2 f₀ v cos θ / c  또는  v = Δf c / (2 f₀ cos θ)\n④ 검산: Δf는 수백 Hz~수 kHz, θ = 90° → 0, 2 빠뜨리면 속도 2배\n⑤ 펄스 도플러면 Δf ≤ PRF/2 인지 확인 (앨리어싱)\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nc = 1540.0\ndef shift(f0, v, theta_deg):\n    return 2 * f0 * v * math.cos(math.radians(theta_deg)) / c\nf0, v = 5.0e6, 0.50\nfor th in (0, 30, 60, 80, 90):\n    print(f'theta {th:>2} deg: shift = {shift(f0, v, th):7.1f} Hz')\nassert abs(shift(f0, v, 90)) < 1e-9\nassert math.isclose(shift(f0, v, 60), shift(f0, v, 0) / 2)\n~~~\n\n~~~python\nimport math\n# 각도 입력 오차 5도가 속도에 주는 영향\nfor set_deg, true_deg in ((30, 35), (60, 65), (80, 85)):\n    err = math.cos(math.radians(true_deg)) / math.cos(math.radians(set_deg)) - 1\n    print(f'set {set_deg} deg, true {true_deg} deg: velocity error {err*100:6.1f} %')\ne30 = math.cos(math.radians(35)) / math.cos(math.radians(30)) - 1\ne80 = math.cos(math.radians(85)) / math.cos(math.radians(80)) - 1\nassert abs(e80) > 5 * abs(e30)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **2 누락**: v = Δf c/(f₀ cos θ)로 쓰면 속도가 2배로 나온다.\n- **\"90°에서 편이가 최대\"**: cos 90° = 0, 편이는 0이다. 최대는 0°(빔과 흐름이 나란할 때).\n- **sin을 씀 / 각 기준 실수**: θ는 빔과 흐름 방향 사이 각. 혈관 벽이나 피부와의 각을 넣으면 안 된다.\n- **단위**: f₀ = 5 MHz를 5로 넣거나, 결과 m/s를 cm/s로 착각. 숫자 크기로 검산(혈류는 대개 cm/s~m/s 범위, 편이는 kHz).\n- **\"편이도 MHz 단위\"**: 편이는 송신 진동수의 약 10⁻³ 정도인 kHz다.\n- **\"속도는 장비가 직접 잰다\"**: 장비가 재는 것은 Δf이고, 속도는 입력 각도와 1540 m/s 가정으로 계산한 값이다.\n\n## 6. 초음파로 가는 다리\n- Inteleos SPI Content Outline v24.1에서 Apply Doppler Concepts 도메인이 34 %로 가장 크다. 이 식 하나가 그 도메인의 뼈대다.\n- 스펙트럼(펄스) 도플러는 한 지점의 속도 분포를, 컬러 도플러는 영역의 평균 편이를 색으로 보여 준다. 컬러에서 빔과 수직인 혈관 구간이 비어 보이는 것도 cos 90° = 0 때문이다.\n- 최대 측정 속도는 v_max = (PRF/2) c / (2 f₀ cos θ). PRF를 올리거나 f₀를 낮추거나 각을 키우면(대신 오차 증가) 한계가 올라간다. 상세는 \"앨리어싱과 나이퀴스트 한계\".\n- 혈류 속도와 압력의 관계(좁아진 곳에서 빨라짐)는 \"유체 흐름: 연속 방정식과 베르누이\"로 이어진다.\n\n## 7. 영어 문제 문장 읽기\n- \"insonation angle\", \"Doppler angle\", \"angle between the beam and the direction of flow\" → 모두 θ.\n- \"flow toward the transducer\" → 양의 편이, \"away from the transducer\" → 음의 편이.\n- \"the shift is heard as an audible tone\" → 편이가 kHz 범위라는 힌트.\n- \"Which change doubles the Doppler shift?\" → f₀ 2배, v 2배, 또는 cos θ 2배(예: 60° → 0°).\n\n> 메타인지 포인트: 도플러 계산을 하면 ① 2를 넣었나 ② 각이 빔-흐름 사이인가 ③ Δf가 kHz 크기인가 ④ 90°면 0이 나오는가를 체크리스트로 확인하라. \"각도를 왜 작게 하나\"를 cos θ 기울기(tan θ)로 설명할 수 있으면 공식 암기를 넘어선 것이다.",
 "sum": "초음파 도플러 방정식 Δf = 2f₀v cos θ / c에서 2는 적혈구가 받고 되돌리는 두 번의 편이, cos θ는 빔 방향 속도 성분에서 온다. 장비는 Δf를 측정하고 입력 각도와 1540 m/s로 속도를 계산하므로, 90°에서는 신호가 없고 큰 각에서는 작은 각도 오차가 큰 속도 오류가 되어 각을 작게(흔히 60° 이하) 유지한다. 펄스 도플러에서는 Δf가 Nyquist limit(PRF/2)을 넘지 않아야 한다.",
 "terms": [
  {
   "en": "Doppler equation",
   "ko": "도플러 방정식",
   "d": "Δf = 2f₀v cos θ / c. SPI Doppler 도메인(34 %)의 중심"
  },
  {
   "en": "Doppler shift (frequency shift)",
   "ko": "도플러 편이",
   "d": "수신 − 송신 진동수. 초음파에서 kHz 범위"
  },
  {
   "en": "insonation angle (Doppler angle)",
   "ko": "입사각(도플러 각)",
   "d": "빔과 혈류 방향 사이 각 θ"
  },
  {
   "en": "angle correction",
   "ko": "각도 보정",
   "d": "사용자가 커서로 혈류 방향을 맞춰 θ를 입력하는 것"
  },
  {
   "en": "operating frequency (transmitted frequency)",
   "ko": "송신 진동수",
   "d": "f₀. 편이는 f₀에 비례"
  },
  {
   "en": "spectral Doppler (pulsed wave)",
   "ko": "스펙트럼(펄스) 도플러",
   "d": "한 표본 부피(sample volume)의 속도 분포를 시간에 따라 표시"
  },
  {
   "en": "continuous wave (CW) Doppler",
   "ko": "연속파 도플러",
   "d": "송수신을 따로 계속해 앨리어싱이 없지만 깊이 구분이 없음"
  },
  {
   "en": "color Doppler",
   "ko": "컬러 도플러",
   "d": "영역 내 평균 편이를 색으로 표시. 방향은 색으로 구분"
  },
  {
   "en": "Nyquist limit",
   "ko": "나이퀴스트 한계",
   "d": "PRF/2. 이를 넘는 편이는 앨리어싱"
  },
  {
   "en": "aliasing",
   "ko": "앨리어싱",
   "d": "표본화가 너무 느려 빠른 흐름이 반대 방향으로 보이는 현상"
  },
  {
   "en": "pulse repetition frequency (PRF)",
   "ko": "펄스 반복 주파수",
   "d": "초당 펄스 수. 깊이가 깊을수록 낮아짐"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A 4.0 MHz Doppler beam is aligned with blood moving at 0.30 m/s toward the transducer (θ = 0°). Using c = 1540 m/s, find the Doppler shift. Express your answer in kHz to two significant figures.",
   "steps": [
    "① Δf = 2 f₀ v cos θ / c",
    "② = 2 × 4.0×10⁶ × 0.30 × 1 / 1540",
    "③ = 1558 Hz → 1.6 kHz",
    "④ 검산: kHz 범위, 다가옴 → 양수 ✓"
   ],
   "ans": "약 1.6 kHz (양의 편이)",
   "py": "df = 2 * 4.0e6 * 0.30 * 1 / 1540\nassert round(df / 1000, 1) == 1.6\nprint(f'shift = {df:.0f} Hz = {df/1000:.1f} kHz')"
  },
  {
   "lvl": 2,
   "q": "A 3.0 MHz pulsed Doppler measures a shift of 1.30 kHz with an insonation angle of 60°. Determine the blood velocity (c = 1540 m/s). Express your answer in cm/s to three significant figures.",
   "steps": [
    "① v = Δf c / (2 f₀ cos θ)",
    "② = 1300 × 1540 / (2 × 3.0×10⁶ × 0.500)",
    "③ = 2.002×10⁶ / 3.0×10⁶ = 0.667 m/s",
    "④ = 66.7 cm/s",
    "⑤ 검산: 혈류 크기(수십 cm/s) ✓"
   ],
   "ans": "약 66.7 cm/s (0.667 m/s)",
   "py": "import math\nv = 1300 * 1540 / (2 * 3.0e6 * math.cos(math.radians(60)))\nassert round(v * 100, 1) == 66.7\nprint(f'v = {v*100:.1f} cm/s')"
  },
  {
   "lvl": 2,
   "q": "Qualitative: For the same blood flow, (a) what happens to the Doppler shift if the transducer frequency doubles? (b) What happens if the angle changes from 0° to 60°? (c) From 60° to 90°?",
   "steps": [
    "① Δf ∝ f₀ → (a) 2배",
    "② Δf ∝ cos θ → cos 60°/cos 0° = 0.5 → (b) 절반",
    "③ cos 90° = 0 → (c) 0 (신호 없음)"
   ],
   "ans": "(a) 2배 (b) 절반 (c) 0",
   "py": "import math\ndef df(f0, th):\n    return 2 * f0 * 0.5 * math.cos(math.radians(th)) / 1540\nassert math.isclose(df(10e6, 0), 2 * df(5e6, 0))\nassert math.isclose(df(5e6, 60), 0.5 * df(5e6, 0))\nassert abs(df(5e6, 90)) < 1e-9\nprint('2x, 0.5x, 0 confirmed')"
  },
  {
   "lvl": 3,
   "q": "소노그래퍼가 각도 보정 커서를 60°로 맞췄지만 실제 빔-혈류 각은 65°였다. 장비가 표시하는 속도는 실제보다 몇 % 다른가? 같은 5° 실수가 30°/35°에서는 몇 %인가? 이 결과로 각도를 작게 유지하는 이유를 설명하라.",
   "steps": [
    "① 측정 Δf ∝ cos θ_실제, 계산은 cos θ_입력으로 나눔",
    "② v_표시/v_실제 = cos 65°/cos 60° = 0.4226/0.5 = 0.845",
    "③ 약 −15.5 % (과소평가)",
    "④ 30°/35°: cos 35°/cos 30° = 0.946 → 약 −5.4 %",
    "⑤ 큰 각에서 cos θ 기울기(tan θ)가 커서 오차 증폭"
   ],
   "ans": "60°/65°: 약 −15.5 %(15 % 과소), 30°/35°: 약 −5.4 %; 큰 각일수록 같은 각도 실수의 영향이 커진다",
   "py": "import math\ndef err(set_d, true_d):\n    return math.cos(math.radians(true_d)) / math.cos(math.radians(set_d)) - 1\ne60, e30 = err(60, 65), err(30, 35)\nassert round(e60 * 100, 1) == -15.5 and round(e30 * 100, 1) == -5.4\nprint(f'60->65: {e60*100:.1f} %, 30->35: {e30*100:.1f} %')"
  },
  {
   "lvl": 3,
   "q": "A pulsed Doppler system uses f₀ = 5.0 MHz and a PRF of 5.0 kHz (example values) with an insonation angle of 60°. What is the maximum blood velocity that can be measured without aliasing? Use c = 1540 m/s and give two significant figures.",
   "steps": [
    "① Nyquist limit: Δf_max = PRF/2 = 2500 Hz",
    "② v_max = Δf_max c / (2 f₀ cos θ)",
    "③ = 2500 × 1540 / (2 × 5.0×10⁶ × 0.500)",
    "④ = 0.77 m/s",
    "⑤ 이보다 빠르면 앨리어싱 → PRF ↑ 또는 f₀ ↓"
   ],
   "ans": "약 0.77 m/s (77 cm/s)",
   "py": "import math\ndfmax = 5.0e3 / 2\nvmax = dfmax * 1540 / (2 * 5.0e6 * math.cos(math.radians(60)))\nassert round(vmax, 2) == 0.77\nprint(f'v_max = {vmax:.2f} m/s')"
  }
 ],
 "traps": [
  {
   "wrong": "v = Δf c/(f₀ cos θ) = 1300 × 1540/(3.0×10⁶ × 0.5) = 1.33 m/s.",
   "why": "왕복 때문에 생기는 2를 빠뜨렸다. 편이는 반사체가 받을 때와 되돌릴 때 두 번 생긴다.",
   "fix": "v = Δf c/(2 f₀ cos θ) = 0.667 m/s",
   "py": "wrong = 1300 * 1540 / (3.0e6 * 0.5)\nright = 1300 * 1540 / (2 * 3.0e6 * 0.5)\nprint(f'wrong {wrong:.3f} m/s, right {right:.3f} m/s')\nassert abs(wrong - 2 * right) < 1e-12"
  },
  {
   "wrong": "빔이 혈관에 수직(90°)으로 들어가야 가장 정확하고 큰 도플러 신호를 얻는다.",
   "why": "영상(B-mode)에서는 수직 입사가 정반사 에코에 유리하지만, 도플러 편이는 cos θ에 비례하므로 90°에서 0이다.",
   "fix": "도플러는 빔과 흐름이 나란할수록(θ 작을수록) 편이가 크다. 영상과 도플러의 \"좋은 각도\"는 다르다."
  },
  {
   "wrong": "컬러 도플러에서 혈관 한 구간에 색이 없으니 그 부분은 막혀 혈류가 없다.",
   "why": "그 구간이 빔과 거의 수직이면 cos θ ≈ 0이라 혈류가 있어도 편이가 거의 없다. 각도 인공물일 수 있다.",
   "fix": "탐촉자 기울기·빔 조향으로 각을 바꿔 다시 확인. 결론은 프로토콜에 따른 추가 평가로."
  },
  {
   "wrong": "5 MHz, 0.5 m/s, 0°의 편이: 2 × 5 × 0.5/1540 = 0.0032 Hz라서 측정이 불가능하다.",
   "why": "f₀를 MHz 숫자 그대로 넣었다. 단위를 Hz로 맞추지 않으면 10⁶배 작은 답이 나온다.",
   "fix": "f₀ = 5.0×10⁶ Hz → Δf = 3247 Hz ≈ 3.2 kHz",
   "py": "df = 2 * 5.0e6 * 0.5 / 1540\nprint(f'shift = {df:.0f} Hz')\nassert 3200 < df < 3300"
  }
 ],
 "essay": {
  "q": "초음파 도플러 방정식의 각 항(2, f₀, v, cos θ, c)이 생기는 물리적 이유를 설명하고, 도플러 각도를 작게 유지해야 하는 이유와 Nyquist limit의 의미를 연결하라.",
  "intro": "초음파 도플러는 움직이는 적혈구에서 되돌아온 음파의 진동수 편이 Δf를 측정해 Δf = 2f₀v cos θ / c로 혈류 속도를 계산한다.",
  "body": [
   "적혈구는 송신파를 움직이는 관찰자로 받고 움직이는 음원으로 되돌리므로 편이가 두 번 생겨 2가 붙고, v ≪ c라서 정확한 식 f₀(c + v)/(c − v)와 근사식의 차이는 무시할 만하다.",
   "편이를 만드는 것은 빔 방향 속도 성분뿐이라 cos θ가 들어가며, 90°에서는 혈류가 있어도 편이가 0이다. 편이는 f₀와 v에 비례하고 kHz 범위라 들을 수 있다.",
   "장비는 Δf만 측정하고 사용자가 입력한 θ와 1540 m/s 가정으로 속도를 계산한다. 상대 오차가 약 tan θ × Δθ라서 60°에서 5° 실수는 약 15 %, 30°에서는 약 5 % 오차가 되므로 각을 작게(흔히 60° 이하) 유지한다.",
   "펄스 도플러는 PRF로 표본화하므로 측정 가능한 최대 편이가 PRF/2(Nyquist limit)이고, 넘으면 앨리어싱이 생긴다. 높은 f₀와 작은 각은 편이를 키워 이 한계에 먼저 닿는다."
  ],
  "concl": "도플러 방정식은 측정량 Δf와 사용자의 각도 입력을 이어 주는 식이므로, 각 항의 의미와 한계를 알아야 표시된 속도를 믿을 수 있는지 판단할 수 있다.",
  "kw": [
   "Doppler equation",
   "2",
   "cos θ",
   "insonation angle",
   "60°",
   "angle correction",
   "Nyquist",
   "PRF"
  ]
 },
 "rel": [
  "wv-doppler-effect",
  "ea-aliasing-nyquist",
  "mc-fluid-flow-bernoulli"
 ],
 "runs": [
  "theta  0 deg: shift =  3246.8 Hz\ntheta 30 deg: shift =  2811.8 Hz\ntheta 60 deg: shift =  1623.4 Hz\ntheta 80 deg: shift =   563.8 Hz\ntheta 90 deg: shift =     0.0 Hz",
  "set 30 deg, true 35 deg: velocity error   -5.4 %\nset 60 deg, true 65 deg: velocity error  -15.5 %\nset 80 deg, true 85 deg: velocity error  -49.8 %"
 ]
},
{
 "id": "wv-diffraction-beams",
 "s": "wv",
 "area": "경계·도플러·빔",
 "title": "회절과 빔: 근거리장·원거리장",
 "kw": [
  "Huygens' principle",
  "diffraction",
  "aperture",
  "near zone (Fresnel zone)",
  "far zone (Fraunhofer zone)",
  "beam divergence",
  "focusing",
  "lateral resolution"
 ],
 "cues": [
  [
   "호이겐스 원리(Huygens' principle)로 회절을 설명하라. 회절의 정도는 무엇이 결정하나?",
   "파면 위 모든 점이 새로운 작은 구면파의 원천이 되고, 그 겹침이 다음 파면을 만든다. 구멍이나 장애물 가장자리에서는 이 작은 파들이 그늘 쪽으로도 퍼져 파동이 휘어 들어간다. 정도는 파장과 구멍(장애물) 크기의 비 λ/a가 결정하며, 비가 클수록 많이 퍼진다."
  ],
  [
   "문 밖에서 말소리는 들리는데 사람은 보이지 않는 이유를 λ/a로 설명하라.",
   "말소리의 파장은 수십 cm~1 m 수준이라 문 폭과 비슷해 크게 회절한다. 빛의 파장은 수백 nm라 문 폭보다 훨씬 작아 거의 직진하므로 그늘로 휘어 들어가지 않는다."
  ],
  [
   "비집속 원형 변환자 빔의 근거리장(near zone) 길이 식과, 주파수·구경을 바꿀 때의 변화를 말하라.",
   "N = D²/(4λ) = D² f/(4c)다. 주파수가 2배면 λ가 절반이라 N이 2배, 구경 D가 2배면 N이 4배가 된다. 근거리장 끝에서 빔이 가장 좁고(대략 D/2), 그 뒤 원거리장에서 퍼진다."
  ],
  [
   "원거리장에서 빔이 퍼지는 각을 줄이려면 무엇을 바꾸나? 그 대가는?",
   "퍼짐 반각은 sin θ ≈ 1.22 λ/D라서 주파수를 높이거나(λ 감소) 구경을 키우면 덜 퍼진다. 대가로 고주파는 감쇠가 커 투과 깊이가 줄고, 큰 구경은 얕은 곳 빔이 넓고 탐촉자가 커진다."
  ],
  [
   "측 분해능(lateral resolution)이 빔 폭으로 정해지는 이유와, 이를 개선하는 판단은?",
   "같은 깊이에서 빔 폭보다 가까이 나란히 있는 두 반사체는 한 빔 안에 함께 들어가 하나로 보인다. 그래서 빔이 좁은 곳(초점·근거리장 끝)에서 측 분해능이 좋다. 관심 구조 깊이에 초점(focus)을 두거나 주파수를 높이는 것이 기본 판단이다."
  ],
  [
   "집속(focusing)은 빔을 어떻게 바꾸며, 어떤 대가가 있나?",
   "렌즈나 곡면, 전자 지연으로 파면을 오목하게 만들어 초점 부근 빔 폭을 줄인다. 초점 부근은 좁아지지만 초점을 지난 뒤에는 더 빨리 퍼지고, 초점 영역의 깊이 범위가 제한된다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **회절(diffraction)**: 파동이 구멍·가장자리를 지나며 그늘 쪽으로 휘어 퍼지는 현상. 정도는 **λ/a(파장/구경)**가 정한다.\n- **호이겐스 원리(Huygens' principle)**: 파면의 각 점이 작은 구면파(wavelet)의 원천이고, 그 겹침이 다음 파면.\n- 변환자 빔은 회절과 간섭의 결과로 **근거리장(near zone, Fresnel zone)**과 **원거리장(far zone, Fraunhofer zone)**으로 나뉜다.\n- 비집속 원형 변환자: 근거리장 길이 **N = D²/(4λ)**, 원거리장 퍼짐 반각 **sin θ ≈ 1.22 λ/D**.\n- **고주파·큰 구경 → 근거리장 길고, 덜 퍼짐.** 빔 폭이 측 분해능을 정한다.\n\n## 2. 원리 (모델과 직관)\n### 작은 파들의 합창\n넓은 판(변환자 면)이 한꺼번에 진동하면 면 위 수많은 점에서 작은 파가 나온다. 가까운 곳에서는 점마다 거리가 크게 달라 작은 파들이 보강·상쇄를 복잡하게 반복한다(근거리장의 세기 요동). 멀리 가면 거리 차이가 작아져 작은 파들이 매끈한 하나의 퍼지는 파로 합쳐진다(원거리장). 근거리장 끝은 대략 \"면 가장자리와 중심에서 오는 파의 경로차가 반 파장쯤 되는 거리\"라서 D²/λ에 비례한다.\n\n### 왜 λ/a인가\n구멍 폭 a에서 가장자리 두 점의 작은 파가 서로 상쇄되는 방향은 a sin θ ≈ λ 근처다. 그래서 퍼짐 각은 sin θ ~ λ/a. 파장이 구멍보다 아주 작으면 θ가 작아 거의 직진, 파장이 구멍과 비슷하면 크게 퍼진다. 원형 구경에서는 계수 1.22가 붙는다.\n\n### 무엇이 무엇을 결정하나\n| 바꾸는 것 | 근거리장 길이 N = D²/(4λ) | 원거리장 퍼짐 sin θ ≈ 1.22λ/D | 대가 |\n|---|---|---|---|\n| 주파수 2배 (λ 절반) | 2배 | 약 절반 | 감쇠 증가, 투과 깊이 감소 |\n| 구경 D 2배 | 4배 | 약 절반 | 얕은 곳 빔이 넓음, 탐촉자 큼 |\n| 매질 음속 ↑ (λ ↑) | 감소 | 증가 | 매질이 정함 |\n| 집속 | 초점 부근 좁아짐 | 초점 뒤 더 빨리 퍼짐 | 초점 깊이 범위 제한 |\n\n### 소리와 빛의 차이 (λ/a 감각)\n| 파동 | 파장(예) | 문 폭 0.9 m에 대한 λ/a | 결과 |\n|---|---|---|---|\n| 500 Hz 말소리(공기) | 343/500 ≈ 0.69 m | 약 0.76 | 크게 회절, 문 옆에서도 들림 |\n| 40 kHz 초음파(공기) | 약 8.6 mm | 약 0.01 | 거의 직진 |\n| 가시광 | 수백 nm | 약 10⁻⁶ | 직진, 그늘 생김 |\n빛의 회절·간섭은 \"빛의 회절·간섭·얇은 막\"에서 이어진다.\n\n### 빔 모양 정리 (비집속 원형 변환자, 표준 교재식 근사)\n- 근거리장: 빔 폭이 면 지름 D에서 점점 좁아져 끝(N)에서 대략 D/2. 세기 요동이 크다.\n- 원거리장: 빔이 sin θ ≈ 1.22λ/D로 퍼지며 2N 부근에서 다시 대략 D 정도가 된다.\n- 실제 탐촉자는 렌즈·배열 지연으로 집속하므로 이 모델은 \"원리용 기준선\"이다.\n\n## 3. 문제 푸는 절차\n~~~text\n① λ = c/f (연부조직 c = 1540 m/s, mm로 바꾸면 편함)\n② 근거리장 N = D²/(4λ) — D와 λ 단위를 mm로 통일\n③ 원거리장 퍼짐 반각 θ = arcsin(1.22 λ/D)\n④ 비교 문제는 비율로: f 2배 → N 2배, D 2배 → N 4배\n⑤ 검산: λ ≪ D면 θ 작음, N은 수 cm 수준(진단 주파수, 수 mm~cm 구경)\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\nc = 1540.0\ndef beam(f_hz, D_mm):\n    lam_mm = c / f_hz * 1e3\n    N_mm = D_mm ** 2 / (4 * lam_mm)\n    theta = math.degrees(math.asin(1.22 * lam_mm / D_mm))\n    return lam_mm, N_mm, theta\nfor f, D in ((2.5e6, 10), (5e6, 10), (5e6, 20), (10e6, 5)):\n    lam, N, th = beam(f, D)\n    print(f'{f/1e6:>4} MHz, D={D:>2} mm: lambda={lam:.3f} mm, N={N/10:5.1f} cm, half-angle={th:.2f} deg')\nassert math.isclose(beam(10e6, 10)[1], 2 * beam(5e6, 10)[1])\nassert math.isclose(beam(5e6, 20)[1], 4 * beam(5e6, 10)[1])\n~~~\n\n~~~python\n# lambda/a 로 회절 정도 비교 (공기 343 m/s, 문 폭 0.90 m)\nv, a = 343.0, 0.90\nfor name, f in (('voice 500 Hz', 500), ('ultrasound 40 kHz', 40000)):\n    lam = v / f\n    print(f'{name:>18}: lambda = {lam*1000:7.1f} mm, lambda/a = {lam/a:.3f}')\nassert v / 500 / a > 50 * (v / 40000 / a)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"고주파일수록 더 많이 회절해 퍼진다\"**: 반대다. λ가 짧을수록 λ/D가 작아 덜 퍼진다.\n- **\"빔은 탐촉자 면에서 가장 좁다\"**: 비집속 빔은 근거리장 끝(대략 D/2)에서 가장 좁다. 집속하면 초점 부근이 가장 좁다.\n- **구경과 근거리장의 비례 착각**: N ∝ D²이다. 구경 2배면 근거리장 4배.\n- **\"깊을수록 측 분해능이 좋다\"**: 원거리장에서는 빔이 퍼져 깊을수록 측 분해능이 나빠진다(초점 뒤도 마찬가지).\n- **회절과 굴절 혼동**: 굴절은 속력이 다른 매질 경계에서 꺾임, 회절은 같은 매질에서 가장자리·구멍 때문에 퍼짐.\n\n## 6. 초음파로 가는 다리\n- 측 분해능은 빔 폭과 같다고 보고 배운다. 관심 깊이에 초점을 두면 그 깊이의 측 분해능이 좋아진다. 축 분해능(SPL/2)과의 비교는 \"분해능: 축·측·시간\"에서.\n- 배열 탐촉자는 각 소자의 발사 시각을 조금씩 다르게 해 파면을 오목하게(전자 집속) 또는 기울게(빔 조향) 만든다. 이것이 호이겐스 원리의 직접 응용이다.\n- 영어 문장 감각: \"Which change increases the near-zone length?\" → 주파수 ↑ 또는 구경 ↑. \"Where is the beam narrowest?\" → 근거리장 끝(초점). \"The beam diverges in the far field\" → 원거리장에서 퍼짐.\n- 빔 주변의 약한 곁가지 에너지(side lobes, grating lobes)는 원래 빔 밖의 구조를 빔 안에 있는 것처럼 그리는 인공물을 만든다. 상세는 \"영상 인공물의 물리\".\n\n> 메타인지 포인트: 빔 문제를 보면 \"λ가 줄면? D가 커지면?\"을 표의 두 열(N과 θ)로 동시에 예측해 보라. 회절을 \"가장자리 효과로 퍼짐\", 굴절을 \"경계에서 꺾임\"으로 한 문장씩 구분해 말할 수 있으면 개념이 섞이지 않은 것이다.",
 "sum": "회절(diffraction)은 Huygens' principle에 따라 파면 각 점의 작은 파가 겹치며 구멍·가장자리 뒤로 퍼지는 현상으로, 정도는 λ/a가 정한다. 비집속 원형 변환자의 빔은 near zone 길이 N = D²/(4λ)까지 좁아진 뒤 far zone에서 sin θ ≈ 1.22λ/D로 퍼지므로, 고주파·큰 구경일수록 근거리장이 길고 덜 퍼진다. 빔 폭이 측 분해능을 정하며 집속으로 초점 부근을 좁힌다.",
 "terms": [
  {
   "en": "Huygens' principle",
   "ko": "호이겐스 원리",
   "d": "파면 각 점이 작은 파(wavelet)의 원천. (HOY-genz)"
  },
  {
   "en": "diffraction",
   "ko": "회절",
   "d": "구멍·가장자리에서 파동이 그늘 쪽으로 퍼지는 현상. λ/a가 클수록 큼"
  },
  {
   "en": "aperture",
   "ko": "구경",
   "d": "변환자(또는 활성 소자 묶음)의 폭·지름 D"
  },
  {
   "en": "near zone (Fresnel zone)",
   "ko": "근거리장",
   "d": "N = D²/(4λ)까지. 빔이 좁아지고 세기 요동이 큼 (fre-NEL)"
  },
  {
   "en": "far zone (Fraunhofer zone)",
   "ko": "원거리장",
   "d": "근거리장 이후 빔이 퍼지는 영역 (FROWN-hof-er)"
  },
  {
   "en": "beam divergence",
   "ko": "빔 퍼짐",
   "d": "원거리장에서 퍼지는 각. sin θ ≈ 1.22λ/D"
  },
  {
   "en": "focus / focal zone",
   "ko": "초점 / 초점 영역",
   "d": "빔이 가장 좁은 곳과 그 주변 깊이 범위"
  },
  {
   "en": "focusing",
   "ko": "집속",
   "d": "렌즈·곡면·전자 지연으로 빔을 좁힘"
  },
  {
   "en": "lateral resolution",
   "ko": "측 분해능",
   "d": "빔과 수직 방향으로 나란한 두 구조를 구분하는 능력 ≈ 빔 폭"
  },
  {
   "en": "beam steering",
   "ko": "빔 조향",
   "d": "배열 소자 발사 시각을 기울여 빔 방향을 바꿈"
  },
  {
   "en": "side lobe",
   "ko": "곁엽",
   "d": "주 빔 밖의 약한 에너지 다발. 인공물 원인"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An unfocused circular transducer has a diameter of 6.0 mm and operates at 3.5 MHz in soft tissue (c = 1540 m/s). Determine the near-zone length. Express your answer in cm to two significant figures.",
   "steps": [
    "① λ = c/f = 1540/3.5×10⁶ = 0.44 mm",
    "② N = D²/(4λ) = (6.0 mm)²/(4 × 0.44 mm)",
    "③ N = 36/1.76 = 20.5 mm",
    "④ ≈ 2.0 cm"
   ],
   "ans": "약 2.0 cm",
   "py": "lam_mm = 1540 / 3.5e6 * 1e3\nN_cm = 6.0 ** 2 / (4 * lam_mm) / 10\nassert round(N_cm, 1) == 2.0\nprint(f'lambda = {lam_mm:.2f} mm, N = {N_cm:.2f} cm')"
  },
  {
   "lvl": 2,
   "q": "Qualitative: For an unfocused transducer, how does the near-zone length change if (a) the frequency doubles, (b) the diameter doubles, (c) both double?",
   "steps": [
    "① N = D²/(4λ) = D² f/(4c)",
    "② (a) f 2배 → N 2배",
    "③ (b) D 2배 → N 4배",
    "④ (c) 둘 다 → 2 × 4 = 8배"
   ],
   "ans": "(a) 2배 (b) 4배 (c) 8배",
   "py": "def N(f, D, c=1540):\n    return D ** 2 * f / (4 * c)\nbase = N(5e6, 0.01)\nr = [N(10e6, 0.01) / base, N(5e6, 0.02) / base, N(10e6, 0.02) / base]\nassert [round(x, 6) for x in r] == [2, 4, 8]\nprint('ratios:', [round(x) for x in r])"
  },
  {
   "lvl": 2,
   "q": "A 2.0 MHz unfocused circular transducer of diameter 13 mm is used in soft tissue (c = 1540 m/s). Estimate the far-field divergence half-angle using sin θ = 1.22λ/D. Round to two significant figures.",
   "steps": [
    "① λ = 1540/2.0×10⁶ = 0.77 mm",
    "② sin θ = 1.22 × 0.77/13 = 0.0723",
    "③ θ = 4.1°",
    "④ 검산: λ ≪ D → 작은 각 ✓"
   ],
   "ans": "약 4.1°",
   "py": "import math\nlam = 1540 / 2.0e6 * 1e3\nth = math.degrees(math.asin(1.22 * lam / 13))\nassert round(th, 1) == 4.1\nprint(f'half-angle = {th:.2f} deg')"
  },
  {
   "lvl": 3,
   "q": "두 탐촉자를 비교하라(연부조직, 비집속 원형, 예시 값). A: 5.0 MHz, D = 10 mm. B: 10 MHz, D = 5.0 mm. 각각의 근거리장 길이와 원거리장 퍼짐 반각을 구하고, 깊은 구조와 얕은 구조에 각각 어느 쪽이 유리한지 판단하라.",
   "steps": [
    "① A: λ = 0.308 mm, N = 100/(4 × 0.308) = 81 mm ≈ 8.1 cm",
    "② A: sin θ = 1.22 × 0.308/10 → θ ≈ 2.2°",
    "③ B: λ = 0.154 mm, N = 25/(4 × 0.154) = 41 mm ≈ 4.1 cm",
    "④ B: sin θ = 1.22 × 0.154/5.0 → θ ≈ 2.2° (λ/D가 같음)",
    "⑤ 판단: 퍼짐은 같고 A는 근거리장이 길고 감쇠가 작아 깊은 곳, B는 고주파라 얕은 곳 축 분해능에 유리"
   ],
   "ans": "A: N ≈ 8.1 cm, θ ≈ 2.2°; B: N ≈ 4.1 cm, θ ≈ 2.2°; 깊은 구조는 A, 얕은 구조는 B가 유리",
   "py": "import math\ndef beam(f, D_mm, c=1540):\n    lam = c / f * 1e3\n    return D_mm ** 2 / (4 * lam) / 10, math.degrees(math.asin(1.22 * lam / D_mm))\nNA, tA = beam(5.0e6, 10)\nNB, tB = beam(10e6, 5.0)\nassert round(NA, 1) == 8.1 and round(NB, 1) == 4.1\nassert math.isclose(tA, tB) and round(tA, 1) == 2.2\nprint(f'A: N={NA:.1f} cm, {tA:.2f} deg; B: N={NB:.1f} cm, {tB:.2f} deg')"
  },
  {
   "lvl": 3,
   "q": "Explain using λ/a why you can hear a 500 Hz voice through a 0.90 m wide doorway from around the corner, while a 40 kHz ultrasonic beam in air passes through nearly straight (v = 343 m/s). Compute λ/a for each to two significant figures.",
   "steps": [
    "① 500 Hz: λ = 343/500 = 0.686 m",
    "② λ/a = 0.686/0.90 = 0.76 → 크게 회절",
    "③ 40 kHz: λ = 343/40000 = 8.6 mm",
    "④ λ/a = 0.0086/0.90 = 0.0095 → 거의 직진",
    "⑤ 결론: λ가 구경과 비슷할수록 그늘로 휘어 들어감"
   ],
   "ans": "말소리 λ/a ≈ 0.76(크게 회절), 초음파 λ/a ≈ 0.0095(거의 직진)",
   "py": "v, a = 343, 0.90\nr1, r2 = v / 500 / a, v / 40000 / a\nassert round(r1, 2) == 0.76 and round(r2, 4) == 0.0095\nprint(f'voice {r1:.2f}, ultrasound {r2:.4f}')"
  }
 ],
 "traps": [
  {
   "wrong": "고주파는 파장이 짧아 더 잘 회절하므로 빔이 더 빨리 퍼진다.",
   "why": "회절 퍼짐은 λ/D에 비례한다. 파장이 짧을수록 덜 퍼진다.",
   "fix": "고주파 → λ 감소 → 근거리장 길어지고 원거리장 퍼짐 작아짐(대가: 감쇠 증가).",
   "py": "import math\nfor f in (2.5e6, 10e6):\n    lam = 1540 / f * 1e3\n    print(f/1e6, 'MHz ->', round(math.degrees(math.asin(1.22 * lam / 10)), 2), 'deg')\nassert 1.22 * 1540 / 10e6 < 1.22 * 1540 / 2.5e6"
  },
  {
   "wrong": "구경을 2배로 키웠으니 근거리장도 2배 길어진다.",
   "why": "N = D²/(4λ)에서 D가 제곱으로 들어간다.",
   "fix": "D 2배 → N 4배."
  },
  {
   "wrong": "비집속 빔은 탐촉자 면에서 가장 좁고 멀어질수록 계속 넓어진다.",
   "why": "근거리장에서는 빔이 점점 좁아져 근거리장 끝(대략 D/2)에서 가장 좁고, 그 뒤 원거리장에서 퍼진다.",
   "fix": "가장 좁은 곳 = 근거리장 끝(비집속) 또는 초점(집속). 측 분해능도 그곳에서 가장 좋다."
  },
  {
   "wrong": "빔이 지방-근육 경계에서 휘어 퍼지는 것이 회절이다.",
   "why": "속력이 다른 매질 경계에서 방향이 꺾이는 것은 굴절이다. 회절은 같은 매질에서 구경·가장자리 때문에 퍼지는 현상이다.",
   "fix": "굴절: 경계 + 속력 차이 + 비스듬한 입사. 회절: λ/a에 따른 퍼짐."
  }
 ],
 "essay": {
  "q": "호이겐스 원리로 회절을 설명하고, 이것이 초음파 빔의 근거리장·원거리장 구조와 측 분해능을 어떻게 결정하는지, 주파수·구경·집속의 효과와 대가를 포함해 서술하라.",
  "intro": "회절은 파면의 각 점에서 나온 작은 파들이 겹치며 구멍이나 가장자리 뒤로 퍼지는 현상이며, 퍼지는 정도는 파장과 구경의 비 λ/a가 정한다.",
  "body": [
   "호이겐스 원리에 따르면 변환자 면의 각 점이 작은 파의 원천이고, 가까운 곳에서는 경로차가 커 보강·상쇄가 복잡한 근거리장(Fresnel), 먼 곳에서는 매끈하게 퍼지는 원거리장(Fraunhofer)이 된다.",
   "비집속 원형 변환자의 근거리장 길이는 N = D²/(4λ)로 주파수에 비례하고 구경의 제곱에 비례하며, 원거리장 퍼짐 반각은 sin θ ≈ 1.22λ/D다.",
   "측 분해능은 빔 폭으로 정해지므로 빔이 가장 좁은 근거리장 끝이나 초점에서 가장 좋고, 원거리장에서 깊어질수록 나빠진다.",
   "주파수를 높이면 빔이 덜 퍼지고 근거리장이 길어지지만 감쇠가 커지고, 구경을 키우면 근거리장이 크게 늘지만 얕은 곳 빔이 넓다. 집속은 초점 부근을 좁히는 대신 초점 뒤에서 빨리 퍼진다.",
   "배열 탐촉자의 전자 집속과 빔 조향은 소자 발사 시각을 조절해 호이겐스 작은 파의 합을 원하는 파면으로 만드는 직접 응용이다."
  ],
  "concl": "따라서 빔의 모양과 측 분해능은 λ/D라는 하나의 비로 요약되며, 주파수·구경·초점 선택은 이 비와 감쇠 사이의 절충이다.",
  "kw": [
   "Huygens",
   "diffraction",
   "near zone",
   "far zone",
   "D²/(4λ)",
   "divergence",
   "lateral resolution",
   "focusing"
  ]
 },
 "rel": [
  "ea-resolution",
  "ea-diffraction-interference-light",
  "wv-refraction-snell"
 ],
 "runs": [
  "2.5 MHz, D=10 mm: lambda=0.616 mm, N=  4.1 cm, half-angle=4.31 deg\n 5.0 MHz, D=10 mm: lambda=0.308 mm, N=  8.1 cm, half-angle=2.15 deg\n 5.0 MHz, D=20 mm: lambda=0.308 mm, N= 32.5 cm, half-angle=1.08 deg\n10.0 MHz, D= 5 mm: lambda=0.154 mm, N=  4.1 cm, half-angle=2.15 deg",
  "voice 500 Hz: lambda =   686.0 mm, lambda/a = 0.762\n ultrasound 40 kHz: lambda =     8.6 mm, lambda/a = 0.010"
 ]
}
);
