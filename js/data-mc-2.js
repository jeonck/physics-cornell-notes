/* 일반물리 코넬 노트 데이터 (mc2) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "mc-kinematics-1d",
 "s": "mc",
 "area": "측정·운동",
 "title": "1차원 운동: 변위·속도·가속도",
 "kw": [
  "displacement",
  "distance",
  "velocity",
  "speed",
  "acceleration",
  "kinematic equations",
  "sign convention",
  "instantaneous velocity"
 ],
 "cues": [
  [
   "거리(distance)와 변위(displacement), 속력(speed)과 속도(velocity)는 각각 무엇이 다르며, 언제 값이 달라지는가?",
   "거리와 속력은 크기만 있는 스칼라(scalar)이고, 변위와 속도는 방향이 있는 벡터(vector)다. 방향을 바꾸지 않고 한쪽으로만 가면 크기가 같지만, 되돌아오면 거리는 계속 늘고 변위는 줄어든다. 출발점으로 돌아오면 변위와 평균 속도는 0이지만 거리와 평균 속력은 0이 아니다."
  ],
  [
   "등가속도 운동 4식 중 어느 식을 쓸지 어떻게 고르는가?",
   "문제에서 주어진 세 양과 구할 양을 적고, 등장하지 않는(필요 없는) 변수를 찾는다. 시간이 없으면 v² = v₀² + 2aΔx, 나중 속도가 없으면 Δx = v₀t + ½at², 변위가 없으면 v = v₀ + at, 가속도가 없으면 Δx = ½(v₀ + v)t를 쓴다."
  ],
  [
   "등가속도 4식이 성립하는 조건은 무엇이고, 조건이 깨지면 어떻게 해야 하나?",
   "가속도가 일정할 때만 성립한다. 가속도가 구간마다 다르면 구간을 나눠 각 구간에 적용하고, 앞 구간의 나중 속도를 다음 구간의 처음 속도로 넘긴다. 가속도가 연속으로 변하면 v-t 그래프의 넓이(적분)나 수치 계산을 쓴다."
  ],
  [
   "가속도의 부호가 음수(negative acceleration)면 항상 속력이 줄어드는가? 무엇이 속력 증감을 결정하나?",
   "아니다. 속력 증감은 가속도와 속도의 방향이 같은지 반대인지가 결정한다. 같은 방향이면 속력이 늘고 반대면 줄어든다. 음의 방향으로 움직이며 음의 가속도를 받으면 속력은 늘어난다."
  ],
  [
   "평균 속도를 (v₀ + v)/2로 구해도 되는 조건은? 혈류처럼 속도가 복잡하게 변하면?",
   "가속도가 일정해서 v-t 그래프가 직선일 때만 (v₀ + v)/2가 평균 속도다. 일반적으로 평균 속도는 변위 ÷ 시간(= v-t 그래프 넓이 ÷ 시간)이다. 심장 주기 동안 혈류 속도는 비선형으로 변하므로 최고 속도(peak velocity)와 시간 평균 속도는 다른 값이다."
  ],
  [
   "\"A car traveling at 60 mph brakes to a stop\" 같은 문제에서 계산 전에 해야 할 일 세 가지는?",
   "① 양의 방향을 정한다(보통 처음 운동 방향을 +). ② 단위를 SI로 바꾼다(60 mph ≈ 26.8 m/s). ③ 문장 조건을 식으로 바꾼다: brakes to a stop → v = 0, 감속이므로 a는 음수."
  ]
 ],
 "notes": "## 1. 한눈에\n- 운동학(kinematics)은 \"왜\"가 아니라 \"어떻게\" 움직이는지를 기술한다. 원인(힘)은 뉴턴 법칙에서 다룬다.\n- 1차원에서는 방향을 **부호(+/−)** 로 표시한다. 먼저 +방향을 정하고 끝까지 지킨다.\n- 가속도 a = Δv/Δt는 \"속도가 1초에 얼마나 바뀌나\". 단위 m/s².\n- 등가속도(constant acceleration)일 때만 4개의 운동 방정식이 성립한다.\n\n## 2. 개념 구분\n| 양 | 종류 | 정의 | 예(30 m 동쪽 갔다가 50 m 서쪽, 40 s) |\n|---|---|---|---|\n| 거리(distance) | 스칼라 | 실제 이동한 경로 길이 | 80 m |\n| 변위(displacement) | 벡터 | 나중 위치 − 처음 위치 | 20 m 서쪽(−20 m) |\n| 평균 속력(average speed) | 스칼라 | 거리 ÷ 시간 | 2.0 m/s |\n| 평균 속도(average velocity) | 벡터 | 변위 ÷ 시간 | 0.50 m/s 서쪽 |\n| 순간 속도(instantaneous velocity) | 벡터 | 아주 짧은 시간의 변위 ÷ 시간 | 속도계(speedometer)는 그 크기 |\n| 가속도(acceleration) | 벡터 | Δv ÷ Δt | 속도 변화율 |\n\n## 3. 등가속도 운동 4식(kinematic equations)\n| 식 | 빠진 변수 | 언제 쓰나 |\n|---|---|---|\n| v = v₀ + at | Δx | 시간 후 속도 |\n| Δx = v₀t + ½at² | v | 시간 후 위치 |\n| v² = v₀² + 2aΔx | t | 시간이 주어지지 않을 때(제동 거리) |\n| Δx = ½(v₀ + v)t | a | 가속도 없이 처음·나중 속도와 시간 |\n\n- 근원은 하나다: 등가속도면 v-t 그래프가 직선이고, 변위 = 그 아래 넓이(사다리꼴)다. 나머지 식은 이 둘을 조합한 것이다.\n- 성립 조건: **a가 일정**. 구간마다 a가 다르면 구간을 나눈다.\n\n## 4. 부호 규약(sign convention)과 속력의 증감\n| 상황(+ = 오른쪽) | v 부호 | a 부호 | 속력 |\n|---|---|---|---|\n| 오른쪽으로 가며 빨라짐 | + | + | 증가 |\n| 오른쪽으로 가며 느려짐 | + | − | 감소 |\n| 왼쪽으로 가며 빨라짐 | − | − | 증가 |\n| 왼쪽으로 가며 느려짐 | − | + | 감소 |\n\n> 규칙: v와 a의 부호가 **같으면 속력 증가, 다르면 감소**. \"음의 가속도 = 감속\"은 틀린 일반화다. 영어 decelerate는 \"속력이 준다\"는 뜻이지 \"a가 음수\"라는 뜻이 아니다.\n\n### 무엇이 무엇을 결정하나\n- 위치 변화(변위) ← 속도가 시간에 따라 쌓인 것(v-t 넓이).\n- 속도 변화 ← 가속도가 시간에 따라 쌓인 것(a-t 넓이).\n- 가속도 ← 알짜힘과 질량(뉴턴의 운동 법칙과 자유물체도). 운동학은 가속도를 \"주어진 것\"으로 받는다.\n- 그래서 처음 속도 v₀와 처음 위치 x₀는 운동을 결정하는 **초기 조건(initial conditions)** 이다. 같은 가속도라도 v₀가 다르면 전혀 다른 운동이 된다.\n\n### 판단 연습: 어떤 식부터?\n| 주어진 것 | 구할 것 | 빠진 변수 | 고를 식 |\n|---|---|---|---|\n| v₀, a, Δx | v | t | v² = v₀² + 2aΔx |\n| v₀, v, t | Δx | a | Δx = ½(v₀ + v)t |\n| v₀, a, t | Δx | v | Δx = v₀t + ½at² |\n| v₀, v, a | t | Δx | v = v₀ + at |\n\n## 5. 문제 푸는 절차\n~~~text\n① 그림을 그리고 +방향을 정한다\n② 아는 양: v₀, v, a, Δx, t 중 셋 / 구할 양 하나 → 빠진 변수로 식 선택\n③ 단위를 SI로 (mph → m/s, km/h → m/s: ÷3.6)\n④ 기호로 정리한 뒤 숫자 대입\n⑤ 검산: 부호(방향)가 말이 되나? 크기가 그럴듯한가? 특수 경우(a = 0이면 Δx = vt)와 일치?\n~~~\n\n## 6. 파이썬으로 계산·검산\n~~~python\n# 등가속도 공식 vs 작은 시간 간격으로 직접 쌓기(오일러법)\nv0, a, T = 25.0, -5.0, 5.0          # 25 m/s에서 5.0 m/s^2로 감속, 5.0 s 후 정지\ndt, x, v, t = 1e-4, 0.0, v0, 0.0\nwhile t < T - 1e-12:\n    x += v * dt + 0.5 * a * dt * dt\n    v += a * dt\n    t += dt\nx_formula = v0 * T + 0.5 * a * T ** 2\nx_nov = (0 - v0 ** 2) / (2 * a)      # v^2 = v0^2 + 2a dx\nprint(f'step-by-step x = {x:.3f} m, formula = {x_formula:.3f} m, v^2 form = {x_nov:.3f} m')\nassert abs(x - 62.5) < 0.01 and x_formula == 62.5 == x_nov\nassert abs(v) < 1e-6\n~~~\n\n~~~python\n# 제동 거리 d = v0^2 / (2|a|): 속력 2배 -> 거리 4배 (같은 감속도 가정)\na = 5.0\nfor v_mph in (20, 40, 60):\n    v = v_mph * 0.44704\n    print(f'{v_mph} mph = {v:5.2f} m/s -> stop in {v * v / (2 * a):6.1f} m')\nd = lambda v: v * v / (2 * a)\nassert abs(d(40 * 0.44704) / d(20 * 0.44704) - 4) < 1e-9\n~~~\n\n## 7. 흔한 오개념과 함정\n- \"음의 가속도는 항상 느려지는 것\" → v와 a 부호 비교로 판단한다.\n- \"속도가 0이면 가속도도 0\" → 방향을 바꾸는 순간 v = 0이어도 a는 0이 아닐 수 있다(위로 던진 공의 최고점, 상세는 자유낙하와 포물체 운동).\n- 속도가 변하는데 Δx = vt를 씀 → 등속일 때만. 등가속도면 평균 속도 (v₀ + v)/2를 쓰거나 4식을 쓴다.\n- 평균 속도 = (v₀ + v)/2를 아무 운동에나 씀 → 등가속도 전용. 일반적으로는 변위 ÷ 시간.\n- 평균 속력 = 평균 속도의 크기라고 생각 → 되돌아오는 운동에서는 다르다(위 표: 2.0 vs 0.50 m/s).\n- km/h, mph, m/s를 섞어 대입 → 첫 단계에서 SI로.\n- 구간별 운동을 한 식으로 처리 → a가 바뀌는 지점에서 나눈다.\n\n## 8. 초음파로 가는 다리\n- 연부조직 속 음파는 거의 **등속**(a = 0)으로 이동한다고 모델링한다. 그래서 거리 = 속력 × 시간이 그대로 성립하고, 왕복이면 2로 나눈다. 상세는 펄스-에코 원리와 시간 계산.\n- 혈류 속도는 심장 주기 동안 계속 변한다. 도플러 장비가 보여 주는 최고 수축기 속도(peak systolic velocity)는 **순간 속도**, 시간 평균 속도(time-averaged velocity)는 **평균**이다. 등가속도 식을 그대로 쓸 수 없는 대표 사례다.\n- 혈류 속도는 보통 cm/s로 표시된다(1 m/s = 100 cm/s). 단위 환산을 먼저.\n\n> 메타인지 포인트: 문제를 읽자마자 공식부터 찾는다면 위험 신호다. \"+방향은? 가속도가 일정한가? 빠진 변수는?\" 세 질문에 먼저 답할 수 있는지 점검하고, 답을 낸 뒤에는 부호가 그림의 방향과 맞는지 확인하자.",
 "sum": "1차원 운동은 방향을 부호로 표시하며, 거리·속력은 스칼라, 변위·속도·가속도는 벡터다. 등가속도일 때만 4개의 운동 방정식이 성립하고, 문제에 없는 변수를 보고 식을 고른다. 속력의 증감은 가속도의 부호가 아니라 속도와 가속도의 방향이 같은지 다른지가 결정한다.",
 "terms": [
  {
   "en": "displacement",
   "ko": "변위",
   "d": "Δx = x_f − x_i. 방향 있는 벡터. \"net change in position\""
  },
  {
   "en": "distance traveled",
   "ko": "이동 거리",
   "d": "경로 전체 길이. 스칼라. 되돌아와도 줄지 않음"
  },
  {
   "en": "velocity",
   "ko": "속도",
   "d": "변위의 시간 변화율. 방향 포함. 1D에서는 부호로 방향 표시"
  },
  {
   "en": "speed",
   "ko": "속력",
   "d": "속도의 크기. 스칼라. speedometer가 보여 주는 값"
  },
  {
   "en": "acceleration",
   "ko": "가속도",
   "d": "Δv/Δt. 단위 m/s². 속도의 크기나 방향이 바뀌면 생김"
  },
  {
   "en": "decelerate",
   "ko": "감속하다",
   "d": "속력이 준다는 뜻. a가 v와 반대 방향. 반드시 a < 0은 아님"
  },
  {
   "en": "constant acceleration",
   "ko": "등가속도",
   "d": "운동 방정식 4개(kinematic equations)가 성립하는 조건"
  },
  {
   "en": "instantaneous velocity",
   "ko": "순간 속도",
   "d": "x-t 그래프 접선의 기울기. 도플러의 peak velocity가 이 개념"
  },
  {
   "en": "average velocity",
   "ko": "평균 속도",
   "d": "변위 ÷ 시간. 등가속도일 때만 (v₀ + v)/2와 같음"
  },
  {
   "en": "sign convention",
   "ko": "부호 규약",
   "d": "+방향을 먼저 정하고 모든 벡터에 일관되게 적용하는 약속"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A cart starts from rest and accelerates uniformly at 2.0 m/s² for 4.0 s. Determine (a) its final speed and (b) its displacement.",
   "steps": [
    "① v₀ = 0 (from rest), a = 2.0 m/s², t = 4.0 s",
    "② (a) v = v₀ + at = 0 + 2.0 × 4.0 = 8.0 m/s",
    "③ (b) Δx = v₀t + ½at² = ½ × 2.0 × 4.0² = 16 m",
    "④ 검산: 평균 속도 4.0 m/s × 4.0 s = 16 m ✓"
   ],
   "ans": "(a) 8.0 m/s (b) 16 m",
   "py": "v0, a, t = 0.0, 2.0, 4.0\nv = v0 + a * t\ndx = v0 * t + 0.5 * a * t ** 2\nprint(f'v = {v} m/s, dx = {dx} m')\nassert v == 8.0 and dx == 16.0\nassert dx == (v0 + v) / 2 * t"
  },
  {
   "lvl": 2,
   "q": "A car traveling at 25 m/s brakes with a constant deceleration of magnitude 5.0 m/s². How far does it travel before stopping, and how long does it take? Express the distance to three significant figures.",
   "steps": [
    "① +방향 = 운동 방향 → v₀ = +25 m/s, a = −5.0 m/s², v = 0",
    "② 시간이 없으므로 v² = v₀² + 2aΔx",
    "③ Δx = (0 − 625)/(2 × −5.0) = 62.5 m",
    "④ t = (v − v₀)/a = (0 − 25)/(−5.0) = 5.0 s",
    "⑤ 검산: 평균 속도 12.5 m/s × 5.0 s = 62.5 m ✓"
   ],
   "ans": "62.5 m, 5.0 s",
   "py": "v0, a = 25.0, -5.0\ndx = (0 - v0 ** 2) / (2 * a)\nt = (0 - v0) / a\nprint(f'dx = {dx:.1f} m, t = {t:.1f} s')\nassert dx == 62.5 and t == 5.0\nassert dx == (v0 + 0) / 2 * t"
  },
  {
   "lvl": 2,
   "q": "If the same car (same braking deceleration) were initially traveling twice as fast, what would happen to (a) the stopping distance and (b) the stopping time?",
   "steps": [
    "① Δx = v₀²/(2|a|) → Δx ∝ v₀²",
    "② (a) 2² = 4배",
    "③ t = v₀/|a| → t ∝ v₀",
    "④ (b) 2배",
    "⑤ 해석: 시간은 2배지만 평균 속도도 2배라 거리는 4배"
   ],
   "ans": "(a) 4배 (b) 2배",
   "py": "a = 5.0\nd = lambda v: v * v / (2 * a)\nt = lambda v: v / a\nprint(d(50) / d(25), t(50) / t(25))\nassert d(50) / d(25) == 4 and t(50) / t(25) == 2"
  },
  {
   "lvl": 1,
   "q": "한 사람이 복도에서 동쪽으로 30 m 걸은 뒤 서쪽으로 50 m 걸었다. 전체 40 s가 걸렸다. 동쪽을 +로 할 때 이동 거리, 변위, 평균 속력, 평균 속도를 구하라.",
   "steps": [
    "① 거리 = 30 + 50 = 80 m",
    "② 변위 = +30 − 50 = −20 m (서쪽 20 m)",
    "③ 평균 속력 = 80/40 = 2.0 m/s",
    "④ 평균 속도 = −20/40 = −0.50 m/s (서쪽 0.50 m/s)"
   ],
   "ans": "거리 80 m, 변위 −20 m(서쪽), 평균 속력 2.0 m/s, 평균 속도 −0.50 m/s(서쪽)",
   "py": "legs = [30, -50]\nt = 40\ndist = sum(abs(x) for x in legs)\ndisp = sum(legs)\nprint(dist, disp, dist / t, disp / t)\nassert dist == 80 and disp == -20\nassert dist / t == 2.0 and disp / t == -0.5"
  },
  {
   "lvl": 3,
   "q": "A car starts from rest, accelerates at 3.0 m/s² for 5.0 s, travels at constant speed for 10.0 s, then brakes uniformly to a stop in 4.0 s. Find (a) the total distance (three significant figures) and (b) the average speed for the whole trip.",
   "steps": [
    "① 1구간: v = 3.0 × 5.0 = 15 m/s, Δx₁ = ½ × 3.0 × 5.0² = 37.5 m",
    "② 2구간: Δx₂ = 15 × 10.0 = 150 m",
    "③ 3구간: Δx₃ = ½(15 + 0) × 4.0 = 30 m (a = −3.75 m/s²)",
    "④ 합 = 217.5 m → 218 m",
    "⑤ 평균 속력 = 217.5/19.0 = 11.4 m/s",
    "⑥ 검산: 최고 속력 15 m/s보다 작음 ✓"
   ],
   "ans": "(a) 218 m (b) 11.4 m/s",
   "py": "v1 = 3.0 * 5.0\nx1 = 0.5 * 3.0 * 5.0 ** 2\nx2 = v1 * 10.0\nx3 = 0.5 * (v1 + 0) * 4.0\ntotal = x1 + x2 + x3\navg = total / (5.0 + 10.0 + 4.0)\nprint(f'{x1} + {x2} + {x3} = {total} m, avg = {avg:.2f} m/s')\nassert total == 217.5 and round(avg, 1) == 11.4\nassert avg < v1"
  },
  {
   "lvl": 3,
   "q": "수축기 초기에 한 혈관 지점의 혈류 속도가 0.20 m/s에서 1.00 m/s로 0.10 s 동안 고르게 증가했다고 하자(가상의 수치, 등가속도 모델). 평균 가속도와 그 시간 동안 혈액 한 부분이 이동한 거리(cm)를 구하라.",
   "steps": [
    "① a = Δv/Δt = (1.00 − 0.20)/0.10 = 8.0 m/s²",
    "② 가속도 없이: Δx = ½(v₀ + v)t",
    "③ Δx = ½(0.20 + 1.00)(0.10) = 0.060 m",
    "④ = 6.0 cm",
    "⑤ 주의: 실제 혈류는 등가속도가 아니므로 이 값은 모델 추정"
   ],
   "ans": "a = 8.0 m/s², 약 6.0 cm",
   "py": "v0, v, t = 0.20, 1.00, 0.10\na = (v - v0) / t\ndx_cm = 0.5 * (v0 + v) * t * 100\nprint(f'a = {a:.1f} m/s^2, dx = {dx_cm:.1f} cm')\nassert round(a, 1) == 8.0 and round(dx_cm, 1) == 6.0\n# 다른 식으로 교차 확인\nassert abs((v0 * t + 0.5 * a * t * t) * 100 - dx_cm) < 1e-9"
  }
 ],
 "traps": [
  {
   "wrong": "가속도가 −3 m/s²이므로 물체는 느려지고 있다.",
   "why": "속력 증감은 a의 부호 하나로 정해지지 않는다. 속도도 음수(− 방향으로 운동)라면 v와 a가 같은 방향이라 속력이 늘어난다.",
   "fix": "v와 a의 부호를 비교: 같으면 빨라짐, 다르면 느려짐.",
   "py": "v, a, dt = -4.0, -3.0, 1.0\nv_new = v + a * dt\nprint(abs(v), '->', abs(v_new))\nassert abs(v_new) > abs(v)"
  },
  {
   "wrong": "공을 위로 던졌을 때 최고점에서 속도가 0이므로 가속도도 0이다.",
   "why": "가속도는 속도의 \"변화율\"이다. 최고점에서도 속도는 +에서 −로 계속 변하고 있으므로 가속도는 g(아래쪽)다.",
   "fix": "최고점: v = 0, a = −9.8 m/s² (위를 +로)."
  },
  {
   "wrong": "0에서 8.0 m/s로 4.0 s 동안 가속한 수레의 이동 거리 = v × t = 8.0 × 4.0 = 32 m.",
   "why": "Δx = vt는 등속일 때만 성립한다. 나중 속도를 내내 유지한 것처럼 계산했다.",
   "fix": "평균 속도 (0 + 8.0)/2 = 4.0 m/s → Δx = 16 m."
  },
  {
   "wrong": "60 mph로 달리다 5.0 m/s²로 감속: Δx = 60²/(2 × 5.0) = 360 m.",
   "why": "mph를 SI로 바꾸지 않고 m/s² 가속도와 섞었다.",
   "fix": "60 mph = 26.8 m/s → Δx = 26.8²/(2 × 5.0) ≈ 72 m.",
   "py": "v = 60 * 0.44704\ndx = v * v / (2 * 5.0)\nprint(round(v, 1), 'm/s ->', round(dx), 'm')\nassert round(dx) == 72"
  }
 ],
 "essay": {
  "q": "변위·속도·가속도의 관계와 등가속도 운동 방정식의 성립 조건을 설명하고, 부호 규약이 왜 필요한지와 혈류처럼 가속도가 일정하지 않은 운동을 다룰 때의 한계를 논하라.",
  "intro": "운동학은 물체의 위치가 시간에 따라 어떻게 변하는지를 변위·속도·가속도라는 벡터로 기술한다.",
  "body": [
   "정의: 변위는 위치 변화, 속도는 변위의 변화율, 가속도는 속도의 변화율이다. 거리·속력은 스칼라라 되돌아오는 운동에서 변위·속도와 값이 달라진다.",
   "등가속도 4식은 v-t 그래프가 직선이고 그 넓이가 변위라는 사실에서 나온다. 빠진 변수를 보고 식을 고르며, a가 일정할 때만 성립한다.",
   "부호 규약: 1차원에서 방향은 부호다. +방향을 먼저 정해야 v와 a의 부호 비교로 속력 증감을 판단할 수 있고, \"음의 가속도 = 감속\" 같은 오해를 피한다.",
   "한계: 혈류 속도는 심장 주기 동안 비선형으로 변하므로 등가속도 식은 짧은 구간의 근사일 뿐이다. 최고 속도(순간)와 시간 평균 속도(평균)를 구분해야 한다."
  ],
  "concl": "따라서 식을 고르기 전에 +방향과 가속도가 일정한지를 먼저 확인하는 것이 1차원 운동 풀이의 핵심 판단이다.",
  "kw": [
   "displacement",
   "velocity",
   "acceleration",
   "등가속도",
   "부호",
   "평균 속도",
   "순간 속도",
   "v-t"
  ]
 },
 "rel": [
  "mc-motion-graphs",
  "mc-free-fall-projectile",
  "mc-newton-laws"
 ],
 "runs": [
  "step-by-step x = 62.500 m, formula = 62.500 m, v^2 form = 62.500 m",
  "20 mph =  8.94 m/s -> stop in    8.0 m\n40 mph = 17.88 m/s -> stop in   32.0 m\n60 mph = 26.82 m/s -> stop in   71.9 m"
 ]
},
{
 "id": "mc-motion-graphs",
 "s": "mc",
 "area": "측정·운동",
 "title": "운동 그래프 읽기",
 "kw": [
  "position-time graph",
  "velocity-time graph",
  "acceleration-time graph",
  "slope",
  "area under the curve",
  "tangent line",
  "M-mode"
 ],
 "cues": [
  [
   "x-t, v-t, a-t 그래프에서 기울기와 넓이는 각각 무엇을 뜻하는가?",
   "x-t 그래프의 기울기는 속도다. v-t 그래프의 기울기는 가속도, 넓이는 변위다. a-t 그래프의 넓이는 속도 변화 Δv다(x-t 그래프의 넓이는 의미 있는 물리량이 아니다)."
  ],
  [
   "그래프를 보고 질문에 답할 때 가장 먼저 확인해야 할 것은 무엇이며, 왜 그런가?",
   "세로축이 무엇인지(위치·속도·가속도) 먼저 확인한다. 같은 모양의 직선이라도 x-t면 등속, v-t면 등가속도를 뜻하므로 축을 읽지 않으면 모양만 보고 정반대로 해석한다."
  ],
  [
   "두 물체의 그래프가 한 점에서 만날 때, x-t 그래프와 v-t 그래프에서 각각 무슨 뜻인가?",
   "x-t 그래프에서 만나면 그 순간 같은 위치에 있다(만남·추월). v-t 그래프에서 만나면 그 순간 속도가 같을 뿐 위치는 다를 수 있다."
  ],
  [
   "곡선인 x-t 그래프에서 순간 속도는 어떻게 구하며, 평균 속도와는 어떻게 다른가?",
   "그 시각에서 곡선에 접하는 접선(tangent line)의 기울기가 순간 속도다. 평균 속도는 두 점을 잇는 할선(secant)의 기울기다. 데이터라면 그 시각을 가운데 둔 두 점으로 중앙 차분해 근사한다."
  ],
  [
   "v-t 그래프가 시간축 아래로 내려가면 변위와 이동 거리 계산은 어떻게 달라지나?",
   "축 아래 넓이는 음의 변위로 계산한다. 변위는 위·아래 넓이를 부호대로 더하고, 이동 거리는 넓이의 크기를 모두 더한다. 축과 만나는 지점이 방향을 바꾸는 순간이다."
  ],
  [
   "스펙트럼 도플러 파형과 M-mode는 어떤 운동 그래프와 같은 구조인가?",
   "스펙트럼 도플러는 세로축이 속도(또는 도플러 편이), 가로축이 시간인 v-t 그래프 구조이고, 그 아래 넓이가 속도-시간 적분(VTI), 즉 이동 거리다. M-mode는 세로축이 깊이, 가로축이 시간인 위치-시간 그래프 구조다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 그래프는 운동을 \"한 장에 압축한 데이터\"다. 읽는 순서: ① 세로축이 무엇인가 ② 기울기는 무엇인가 ③ 넓이는 무엇인가 ④ 축과 만나는 점·꺾이는 점은 무엇인가.\n- 기울기(slope) = 세로축 변화 ÷ 가로축 변화. 넓이(area under the curve) = 세로축 × 가로축.\n- 초음파 화면의 스펙트럼 도플러는 v-t 그래프, M-mode는 깊이-시간 그래프다. 그래프 읽기가 그대로 영상 읽기로 이어진다.\n\n## 2. 세 그래프 읽기\n| 그래프 | 높이(값) | 기울기 | 넓이 |\n|---|---|---|---|\n| x-t (position–time) | 위치 | 속도 | 의미 없음 |\n| v-t (velocity–time) | 속도 | 가속도 | 변위 |\n| a-t (acceleration–time) | 가속도 | (jerk, 이 과목 밖) | 속도 변화 Δv |\n\n## 3. 운동별 모양\n| 운동 | x-t | v-t | a-t |\n|---|---|---|---|\n| 정지 | 수평선 | v = 0 위의 수평선 | 0 |\n| 등속(+방향) | 오른쪽 위로 기운 직선 | 0 위의 수평선 | 0 |\n| 등가속(+방향, 빨라짐) | 위로 휘는 곡선(포물선) | 오른쪽 위로 기운 직선 | 0 위의 수평선 |\n| 감속하다 멈춤(+방향) | 평평해지는 곡선 | 0을 향해 내려가는 직선 | 0 아래 수평선 |\n| 되돌아옴 | 꼭대기가 있는 곡선 | 시간축을 가로지르는 직선 | 일정(음수) |\n\n그래프 간 변환 규칙:\n- 아래 그래프(v-t)의 **높이** = 위 그래프(x-t)의 **기울기**.\n- 아래 그래프(v-t)의 **넓이** = 위 그래프(x-t)의 **높이 변화**.\n- v-t가 축을 가로지르는 시각 = x-t의 꼭대기(또는 바닥) = 방향 전환.\n\n### 판단 연습: 문장 → 그래프 모양\n- \"starts from rest and speeds up uniformly\" → v-t: 원점에서 시작하는 오른쪽 위 직선 / x-t: 위로 휘는 곡선.\n- \"moves at constant velocity, then stops suddenly\" → v-t: 수평선 후 0으로 떨어짐 / x-t: 기운 직선 후 수평선.\n- \"thrown upward, rises, and falls back\" (위 +) → v-t: +에서 시작해 −로 내려가는 하나의 직선(기울기 −g) / x-t: 꼭대기가 있는 뒤집힌 포물선 / a-t: −9.8 m/s² 수평선.\n- 곡선이 꺾이는 점(kink)이 있으면 그 순간 기울기가 갑자기 변한 것이다. x-t의 꺾임은 속도의 급변, v-t의 꺾임은 가속도의 급변을 뜻한다.\n\n## 4. 문제 푸는 절차\n~~~text\n① 축과 단위를 읽는다 (m? m/s? s? 눈금 하나의 값?)\n② 묻는 것이 기울기 문제인지 넓이 문제인지 판단\n③ 기울기: 직선 위 두 점 (멀리 떨어진 점) → rise/run / 곡선이면 접선\n④ 넓이: 직사각형·삼각형·사다리꼴로 쪼갠다, 축 아래는 음수\n⑤ 검산: 부호와 단위 (m/s ÷ s = m/s², m/s × s = m)\n~~~\n\n## 5. 파이썬으로 계산·검산\n~~~python\n# v-t 데이터 -> 사다리꼴 넓이로 변위, 중앙 차분으로 가속도 (예시: v가 +6에서 -6 m/s로 고르게 변함)\nts = [0, 1, 2, 3, 4, 5, 6]\nvs = [6, 4, 2, 0, -2, -4, -6]\ndisp = sum((vs[i] + vs[i + 1]) / 2 * (ts[i + 1] - ts[i]) for i in range(len(ts) - 1))\ndist = sum(abs(vs[i] + vs[i + 1]) / 2 * (ts[i + 1] - ts[i]) for i in range(len(ts) - 1))\nacc = [(vs[i + 1] - vs[i - 1]) / (ts[i + 1] - ts[i - 1]) for i in range(1, len(ts) - 1)]\nprint(f'displacement = {disp} m, distance = {dist} m, a = {set(acc)} m/s^2')\nassert disp == 0 and dist == 18 and set(acc) == {-2.0}\n~~~\n> 위 거리 계산은 구간 안에서 부호가 바뀌지 않도록 t = 3 s(v = 0)에 데이터 점이 있기 때문에 맞다. 부호가 구간 중간에 바뀌면 그 지점에서 구간을 나눠야 한다.\n\n~~~python\n# x-t 데이터(x = t^2, 예시)에서 평균 속도(할선)와 순간 속도(중앙 차분 = 접선 근사)\nts = [0, 1, 2, 3, 4]\nxs = [t * t for t in ts]\navg_1_3 = (xs[3] - xs[1]) / (3 - 1)\ninst = {ts[i]: (xs[i + 1] - xs[i - 1]) / 2 for i in range(1, 4)}\nprint('x:', xs, '| avg v(1->3) =', avg_1_3, 'm/s | inst v:', inst)\nassert avg_1_3 == 4.0 and inst[2] == 4.0\nassert inst[3] - inst[2] == 2.0          # a = 2.0 m/s^2\n~~~\n\n## 6. 흔한 오개념과 함정\n- **그래프를 경로 그림으로 읽음**: x-t 그래프가 위로 휘었다고 물체가 위로 올라간 것이 아니다. 1차원 직선 운동을 시간축으로 펼친 것이다.\n- **높이와 기울기 혼동**: x-t 그래프에서 더 높은 점이 더 빠른 것이 아니다. 더 가파른 점이 더 빠르다.\n- **v-t 교차점 = 만남**: v-t에서 만나는 것은 속도가 같다는 뜻뿐이다. 만남은 x-t 교차점이다.\n- **x-t의 음의 기울기 = 감속**: 음의 기울기는 −방향 운동이다. 감속 여부는 기울기의 크기가 줄어드는지로 본다.\n- **a-t 넓이 = 변위**: a-t 넓이는 Δv다. 변위를 얻으려면 v-t로 한 번 더 가야 한다.\n- **축 아래 넓이 무시**: 변위에서는 빼고, 거리에서는 더한다.\n- **눈금 하나의 값을 1로 가정**: 축 눈금이 2 s, 5 m/s 단위일 수 있다.\n\n## 7. 초음파로 가는 다리\n- **스펙트럼 도플러(spectral Doppler)**: 세로축 속도(또는 편이 진동수), 가로축 시간. 즉 v-t 그래프다. 기울기는 가속도(수축기에 속도가 얼마나 빨리 오르나), 파형 아래 넓이는 **속도-시간 적분(VTI, velocity time integral)** 으로 한 박동 동안 혈액이 이동한 거리(cm)다. 넓이 × 혈관 단면적 = 부피라는 연결은 연속 방정식으로 이어진다(상세는 유체 흐름: 연속 방정식과 베르누이).\n- **M-mode**: 세로축 깊이, 가로축 시간. 즉 위치-시간 그래프다. 움직이는 구조의 선 기울기가 그 구조가 변환자 쪽으로 다가오거나 멀어지는 속도다.\n- 기준선(baseline) 위·아래: 도플러에서 기준선 위는 보통 변환자를 향하는 흐름, 아래는 멀어지는 흐름으로 표시되며 장비 설정(invert)에 따라 바뀔 수 있다. 부호 규약과 같은 개념이다.\n\n> 메타인지 포인트: 그래프 문제를 틀렸다면 \"축을 읽었나?\"부터 되짚자. 모양이 익숙하면 축을 건너뛰는 경향이 있다. 새 그래프를 볼 때마다 높이·기울기·넓이가 각각 무슨 물리량인지 소리 내어 말할 수 있는지 점검하자.",
 "sum": "운동 그래프는 세로축을 먼저 읽고, x-t의 기울기는 속도, v-t의 기울기는 가속도이고 넓이는 변위, a-t의 넓이는 속도 변화임을 적용해 해석한다. 그래프를 경로 그림으로 읽거나 높이와 기울기를 혼동하는 것이 대표적 오독이며, 축 아래 넓이는 변위에서 음수로 계산한다. 스펙트럼 도플러는 v-t 그래프(넓이 = VTI), M-mode는 깊이-시간 그래프와 같은 구조다.",
 "terms": [
  {
   "en": "position-time graph",
   "ko": "위치-시간 그래프",
   "d": "x-t graph. 기울기 = 속도. 꼭대기 = 방향 전환"
  },
  {
   "en": "velocity-time graph",
   "ko": "속도-시간 그래프",
   "d": "v-t graph. 기울기 = 가속도, 넓이 = 변위"
  },
  {
   "en": "acceleration-time graph",
   "ko": "가속도-시간 그래프",
   "d": "a-t graph. 넓이 = 속도 변화 Δv"
  },
  {
   "en": "slope",
   "ko": "기울기",
   "d": "rise over run. 단위는 (세로축 단위)/(가로축 단위)"
  },
  {
   "en": "area under the curve",
   "ko": "그래프 아래 넓이",
   "d": "세로축 × 가로축. 시간축 아래는 음수로 계산"
  },
  {
   "en": "tangent line",
   "ko": "접선",
   "d": "한 점에서 곡선에 닿는 직선. 그 기울기가 순간 변화율"
  },
  {
   "en": "secant line",
   "ko": "할선",
   "d": "곡선 위 두 점을 잇는 직선. 기울기 = 평균 변화율"
  },
  {
   "en": "velocity time integral (VTI)",
   "ko": "속도-시간 적분",
   "d": "스펙트럼 도플러 파형 아래 넓이. 한 박동 동안 혈액 이동 거리(cm)"
  },
  {
   "en": "spectral Doppler waveform",
   "ko": "스펙트럼 도플러 파형",
   "d": "세로축 속도, 가로축 시간인 표시. 구조상 v-t 그래프"
  },
  {
   "en": "M-mode",
   "ko": "엠모드(움직임 모드)",
   "d": "motion mode. 세로축 깊이, 가로축 시간. 구조상 위치-시간 그래프"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "On a velocity–time graph, the velocity increases linearly from 0 to 12 m/s between t = 0 and t = 4.0 s. Determine (a) the acceleration and (b) the displacement during this interval.",
   "steps": [
    "① (a) 기울기 = Δv/Δt = 12/4.0 = 3.0 m/s²",
    "② (b) 넓이 = 삼각형 ½ × 4.0 × 12 = 24 m",
    "③ 검산: Δx = ½at² = ½ × 3.0 × 16 = 24 m ✓"
   ],
   "ans": "(a) 3.0 m/s² (b) 24 m",
   "py": "a = 12 / 4.0\narea = 0.5 * 4.0 * 12\nprint(a, area)\nassert a == 3.0 and area == 24.0 == 0.5 * a * 4.0 ** 2"
  },
  {
   "lvl": 1,
   "q": "A velocity–time graph shows a horizontal line at v = 5.0 m/s from t = 0 to t = 4.0 s. What is the acceleration, and what does the area under the line represent? Give its value.",
   "steps": [
    "① 수평선 → 기울기 0 → a = 0",
    "② 넓이 = 5.0 m/s × 4.0 s = 20 m",
    "③ 넓이는 변위 → +20 m"
   ],
   "ans": "a = 0, 변위 20 m",
   "py": "v, t = 5.0, 4.0\nprint('a =', 0.0, 'm/s^2, area =', v * t, 'm')\nassert v * t == 20.0"
  },
  {
   "lvl": 2,
   "q": "Position data for a cart (example values): t = 0, 1, 2, 3, 4 s; x = 0, 1.0, 4.0, 9.0, 16.0 m. (a) Find the average velocity from t = 1 s to t = 3 s. (b) Estimate the instantaneous velocity at t = 2 s and t = 3 s using central differences. (c) Estimate the acceleration.",
   "steps": [
    "① (a) (9.0 − 1.0)/(3 − 1) = 4.0 m/s",
    "② (b) t = 2: (9.0 − 1.0)/2 = 4.0 m/s",
    "③ t = 3: (16.0 − 4.0)/2 = 6.0 m/s",
    "④ (c) a ≈ (6.0 − 4.0)/1 = 2.0 m/s²",
    "⑤ 검산: x = t²이면 v = 2t, a = 2 ✓"
   ],
   "ans": "(a) 4.0 m/s (b) 4.0 m/s, 6.0 m/s (c) 2.0 m/s²",
   "py": "xs = {0: 0.0, 1: 1.0, 2: 4.0, 3: 9.0, 4: 16.0}\navg = (xs[3] - xs[1]) / 2\nv2 = (xs[3] - xs[1]) / 2\nv3 = (xs[4] - xs[2]) / 2\na = (v3 - v2) / 1\nprint(avg, v2, v3, a)\nassert (avg, v2, v3, a) == (4.0, 4.0, 6.0, 2.0)"
  },
  {
   "lvl": 2,
   "q": "v-t 그래프에서 속도가 +6.0 m/s(t = 0)에서 −6.0 m/s(t = 6.0 s)로 직선으로 변한다. 가속도, 방향을 바꾸는 시각, 0~6.0 s의 변위와 이동 거리를 구하라.",
   "steps": [
    "① a = (−6.0 − 6.0)/6.0 = −2.0 m/s²",
    "② v = 0인 시각: 6.0 − 2.0t = 0 → t = 3.0 s",
    "③ 0~3 s 넓이 = ½ × 3.0 × 6.0 = +9.0 m, 3~6 s 넓이 = −9.0 m",
    "④ 변위 = 0, 거리 = 18 m"
   ],
   "ans": "a = −2.0 m/s², t = 3.0 s에 방향 전환, 변위 0 m, 거리 18 m",
   "py": "v0, v1, T = 6.0, -6.0, 6.0\na = (v1 - v0) / T\nt_turn = -v0 / a\nup = 0.5 * t_turn * v0\ndown = 0.5 * (T - t_turn) * v1\nprint(a, t_turn, up + down, abs(up) + abs(down))\nassert a == -2.0 and t_turn == 3.0\nassert up + down == 0 and abs(up) + abs(down) == 18"
  },
  {
   "lvl": 3,
   "q": "An acceleration–time graph shows a = +2.0 m/s² from 0 to 3.0 s, a = 0 from 3.0 to 5.0 s, and a = −3.0 m/s² from 5.0 to 7.0 s. The object starts from rest. Find the velocity at t = 3.0, 5.0, and 7.0 s and the total displacement.",
   "steps": [
    "① a-t 넓이 = Δv: v(3) = 0 + 2.0 × 3.0 = 6.0 m/s",
    "② v(5) = 6.0 + 0 = 6.0 m/s",
    "③ v(7) = 6.0 − 3.0 × 2.0 = 0",
    "④ v-t 넓이: ½·3·6 = 9.0, 6·2 = 12, ½·2·6 = 6.0",
    "⑤ 변위 = 27 m"
   ],
   "ans": "v = 6.0, 6.0, 0 m/s, 변위 27 m",
   "py": "segs = [(2.0, 3.0), (0.0, 2.0), (-3.0, 2.0)]\nv, x, vs = 0.0, 0.0, []\nfor a, dt in segs:\n    x += v * dt + 0.5 * a * dt * dt\n    v += a * dt\n    vs.append(v)\nprint(vs, x)\nassert vs == [6.0, 6.0, 0.0] and x == 27.0"
  },
  {
   "lvl": 3,
   "q": "스펙트럼 도플러 파형을 단순화해, 한 박동의 수축기 동안 속도가 0에서 최고 1.0 m/s까지 올랐다가 다시 0으로 떨어지는 삼각형(지속 0.30 s)으로 보자(예시 값). (a) VTI(cm)는? (b) 혈관 단면적이 3.0 cm²라면(예시 값) 이 동안 지나간 혈액 부피(mL)는?",
   "steps": [
    "① VTI = v-t 넓이 = ½ × 0.30 s × 1.0 m/s = 0.15 m",
    "② = 15 cm",
    "③ 부피 = 단면적 × 이동 거리 = 3.0 cm² × 15 cm = 45 cm³",
    "④ 1 cm³ = 1 mL → 45 mL",
    "⑤ 검산: 단위 cm² × cm = cm³ ✓"
   ],
   "ans": "(a) 15 cm (b) 45 mL",
   "py": "vti_cm = 0.5 * 0.30 * 1.0 * 100\nvol_ml = 3.0 * vti_cm\nprint(f'VTI = {vti_cm:.1f} cm, volume = {vol_ml:.0f} mL')\nassert abs(vti_cm - 15.0) < 1e-9 and abs(vol_ml - 45.0) < 1e-9"
  }
 ],
 "traps": [
  {
   "wrong": "x-t 그래프가 위로 휘어 올라가므로 물체는 언덕을 올라가고 있다.",
   "why": "x-t 그래프는 경로 그림이 아니다. 세로축은 직선 위의 위치, 가로축은 시간이다. 위로 휘는 것은 기울기(속도)가 커진다는 뜻이다.",
   "fix": "+방향으로 점점 빨라지는(가속하는) 운동."
  },
  {
   "wrong": "v-t 그래프에서 두 수레의 선이 t = 4 s에 만나므로 두 수레는 그때 같은 곳에 있다.",
   "why": "v-t 교차점은 속도가 같다는 뜻이다. 위치는 각 그래프 아래 넓이(변위)가 같아야 같다.",
   "fix": "만남은 x-t 그래프의 교차점이나 넓이(변위) 비교로 판단한다.",
   "py": "# A: 등속 4 m/s, B: 정지에서 1 m/s^2 가속 -> t=4 s에 속도 같음\nxa = 4 * 4\nxb = 0.5 * 1 * 4 ** 2\nprint('same v at 4 s; positions', xa, xb)\nassert xa != xb"
  },
  {
   "wrong": "a-t 그래프 아래 넓이가 12이므로 물체는 12 m 이동했다.",
   "why": "a-t 넓이는 (m/s²)(s) = m/s, 즉 속도 변화다. 단위만 확인해도 잡힌다.",
   "fix": "Δv = 12 m/s. 변위를 구하려면 v-t 그래프를 만든 뒤 그 넓이를 구한다."
  },
  {
   "wrong": "x-t 그래프의 기울기가 음수이므로 물체는 감속하고 있다.",
   "why": "x-t 기울기의 부호는 운동 방향이다. 음수는 −방향 운동이고, 감속 여부는 기울기의 크기 변화로 본다.",
   "fix": "기울기 일정(음수)이면 −방향 등속 운동."
  },
  {
   "wrong": "v-t 그래프가 +6에서 −6 m/s로 변했을 때 이동 거리 = 넓이 합 = 0 m.",
   "why": "넓이를 부호대로 더한 것은 변위다. 이동 거리는 축 위·아래 넓이의 크기를 모두 더한다.",
   "fix": "변위 0 m, 거리 9 + 9 = 18 m."
  }
 ],
 "essay": {
  "q": "위치-시간, 속도-시간, 가속도-시간 그래프 사이의 관계(기울기와 넓이)를 설명하고, 이 관계가 스펙트럼 도플러 파형과 M-mode 영상을 해석하는 데 어떻게 쓰이는지 논하라.",
  "intro": "운동 그래프는 시간에 따른 운동을 한 장으로 압축한 것이며, 기울기와 넓이라는 두 연산으로 세 그래프가 서로 연결된다.",
  "body": [
   "관계: x-t의 기울기가 v, v-t의 기울기가 a다. 반대로 a-t의 넓이가 Δv, v-t의 넓이가 변위다. 아래 그래프의 높이 = 위 그래프의 기울기, 아래 그래프의 넓이 = 위 그래프의 높이 변화로 정리된다.",
   "읽기 절차: 세로축 확인 → 기울기 문제인지 넓이 문제인지 판단 → 직선은 두 점, 곡선은 접선 → 넓이는 도형으로 분해하고 축 아래는 음수.",
   "오독: 그래프를 경로 그림으로 읽기, 높이와 기울기 혼동, v-t 교차점을 만남으로 해석, a-t 넓이를 변위로 해석하는 것이 대표적이다.",
   "초음파 연결: 스펙트럼 도플러는 v-t 그래프 구조라 파형 아래 넓이가 VTI(한 박동 동안 혈액 이동 거리)이고, 단면적을 곱하면 부피가 된다. M-mode는 깊이-시간 그래프라 선의 기울기가 구조물이 변환자에 다가오거나 멀어지는 속도다."
  ],
  "concl": "따라서 그래프 해석 능력은 단순한 시험 기술이 아니라 초음파 화면의 축·기울기·넓이를 물리량으로 읽는 기본기다.",
  "kw": [
   "slope",
   "area",
   "x-t",
   "v-t",
   "변위",
   "VTI",
   "M-mode",
   "접선"
  ]
 },
 "rel": [
  "mc-kinematics-1d",
  "mc-fluid-flow-bernoulli",
  "wv-doppler-ultrasound"
 ],
 "runs": [
  "displacement = 0.0 m, distance = 18.0 m, a = {-2.0} m/s^2",
  "x: [0, 1, 4, 9, 16] | avg v(1->3) = 4.0 m/s | inst v: {1: 2.0, 2: 4.0, 3: 6.0}"
 ]
},
{
 "id": "mc-free-fall-projectile",
 "s": "mc",
 "area": "측정·운동",
 "title": "자유낙하와 포물체 운동",
 "kw": [
  "free fall",
  "acceleration due to gravity",
  "projectile motion",
  "vector components",
  "horizontal component",
  "vertical component",
  "range",
  "air resistance"
 ],
 "cues": [
  [
   "공기저항이 없을 때 무거운 공과 가벼운 공을 같은 높이에서 떨어뜨리면 어느 것이 먼저 떨어지는가? 그 이유는?",
   "동시에 떨어진다. 무거운 물체는 중력도 크지만 관성(질량)도 그만큼 커서 가속도 a = F/m = mg/m = g가 질량과 무관하기 때문이다. 공기 중에서 차이가 나는 것은 공기저항 때문이다."
  ],
  [
   "포물체 운동을 풀 때 가장 먼저 쓰는 핵심 원리는 무엇이고, 그 원리가 성립하는 조건은?",
   "수평 운동과 수직 운동이 서로 독립이라는 원리다. 공기저항을 무시하면 수평 방향에는 힘이 없어 등속(aₓ = 0), 수직 방향은 자유낙하(a = −g)다. 두 운동을 잇는 공통 변수는 시간 t뿐이다."
  ],
  [
   "위로 던진 공의 최고점에서 속도와 가속도는 각각 얼마인가?",
   "수직 속도는 0이지만 가속도는 여전히 g(9.8 m/s², 아래쪽)다. 비스듬히 던진 경우 최고점에서도 수평 속도 vₓ는 남아 있으므로 속력은 0이 아니다."
  ],
  [
   "벡터를 성분으로 나눌 때 언제 cos, 언제 sin을 쓰는가? 외우지 않고 판단하는 방법은?",
   "각도를 잰 기준축에 붙은(인접한) 성분이 cos θ, 마주 보는 성분이 sin θ다. 각도가 수평에서 재어졌으면 vₓ = v cos θ, vᵧ = v sin θ이지만 수직에서 재어졌으면 반대다. θ = 0°일 때 어느 성분이 전부가 되어야 하는지로 점검한다."
  ],
  [
   "평지에서 같은 속력으로 던질 때 사거리(range)가 최대인 각도와, 30°와 60°의 사거리를 비교하라. 이 결론의 조건은?",
   "R = v² sin 2θ / g이므로 45°에서 최대이고, 30°와 60°는 sin 60° = sin 120°라서 사거리가 같다(비행 시간과 최고 높이는 60°가 더 크다). 출발·도착 높이가 같고 공기저항이 없을 때만 성립한다."
  ],
  [
   "혈류 속도 벡터와 초음파 빔 사이 각도가 도플러 측정에 영향을 주는 이유를 벡터 성분으로 설명하라.",
   "도플러는 속도 벡터 중 빔 방향 성분 v cos θ만 감지한다. 각도가 커질수록 cos θ가 작아져 측정되는 편이가 줄고, 90°에서는 성분이 0이라 흐름이 있어도 편이가 거의 없다. 그래서 장비는 각도를 입력받아 v를 역산한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 자유낙하(free fall): 중력만 받는 운동. 공기저항 무시 시 모든 물체의 가속도는 g = 9.8 m/s²(아래쪽)로 같다.\n- 포물체(projectile): 수평·수직으로 나누면 **수평은 등속, 수직은 자유낙하**. 두 운동은 독립이고 시간 t만 공유한다.\n- 이 단원의 진짜 도구는 **벡터 분해(vector components)** 다. 초음파 도플러의 cos θ가 정확히 이 개념이다.\n- 실험 연결: PHYS 1410 실험 목록에 \"g 측정\"이 있다.\n\n## 2. 자유낙하\n- 위를 +로 잡으면 a = −g = −9.8 m/s². 등가속도 4식(1차원 운동: 변위·속도·가속도)을 그대로 쓴다.\n- 정지에서 떨어뜨리면(dropped): v = gt, 낙하 거리 d = ½gt², 낙하 시간 t = √(2h/g).\n- 대칭성: 위로 던진 공은 같은 높이로 돌아올 때 같은 속력이고, 올라가는 시간 = 내려오는 시간.\n- 왜 질량과 무관한가: 중력 mg가 질량에 비례하고, 가속도를 만드는 데 필요한 힘도 질량에 비례하므로 a = mg/m = g. 공기 중에서 깃털이 늦은 것은 공기저항(air resistance) 때문이다(종단 속도 terminal velocity: 공기저항이 중력과 같아져 더는 빨라지지 않는 속도).\n\n| 낙하 시간 | 속력 v = gt | 누적 낙하 거리 ½gt² |\n|---|---|---|\n| 1.0 s | 9.8 m/s | 4.9 m |\n| 2.0 s | 19.6 m/s | 19.6 m |\n| 3.0 s | 29.4 m/s | 44.1 m |\n\n> 속력은 시간에 비례(1:2:3), 거리는 시간의 제곱에 비례(1:4:9). 높이를 4배로 하면 낙하 시간은 2배다.\n\n## 3. 벡터 기초\n- 벡터(vector) = 크기 + 방향. 성분 분해: 수평축에서 잰 각 θ일 때 vₓ = v cos θ, vᵧ = v sin θ.\n- 합성: 크기 v = √(vₓ² + vᵧ²), 방향 θ = tan⁻¹(vᵧ/vₓ).\n- 점검법: θ = 0°이면 전부 수평(cos 0° = 1), θ = 90°이면 전부 수직(cos 90° = 0).\n\n| 각도 θ | cos θ | sin θ | 의미(기준축 성분 비율) |\n|---|---|---|---|\n| 0° | 1 | 0 | 전부 기준축 방향 |\n| 30° | 0.866 | 0.500 | 87 % |\n| 45° | 0.707 | 0.707 | 71 % |\n| 60° | 0.500 | 0.866 | 50 % |\n| 90° | 0 | 1 | 기준축 성분 없음 |\n\n## 4. 포물체 운동\n- 처음 속도 v₀, 수평과 각 θ: v₀ₓ = v₀ cos θ, v₀ᵧ = v₀ sin θ.\n- 수평: x = v₀ₓ t (aₓ = 0). 수직: y = v₀ᵧ t − ½gt², vᵧ = v₀ᵧ − gt.\n- 평지(같은 높이로 착지) 공식: 비행 시간 T = 2v₀ᵧ/g, 최고 높이 H = v₀ᵧ²/(2g), 사거리 R = v₀² sin 2θ / g.\n- 사거리는 45°에서 최대, θ와 90° − θ는 사거리가 같다(조건: 평지, 공기저항 없음).\n- 수평으로 던진 공과 그냥 떨어뜨린 공은 **동시에** 땅에 닿는다(수직 운동이 같으므로).\n\n~~~text\n① 그림 + 좌표: 위 +, 출발점 원점\n② 처음 속도를 성분으로: v₀ₓ = v₀ cos θ, v₀ᵧ = v₀ sin θ\n③ 수직 운동으로 시간 t 구하기 (자유낙하 식)\n④ 그 t를 수평 운동 x = v₀ₓ t에 넣기\n⑤ 검산: θ = 0이면 수평 투사, 45°에서 R 최대, g 단위 m/s²\n~~~\n\n## 5. 파이썬으로 계산·검산\n~~~python\n# 자유낙하: 작은 시간 간격으로 쌓은 값 vs 공식 t = sqrt(2h/g) (h = 20.0 m, 예시)\nimport math\ng, h, dt = 9.8, 20.0, 1e-5\ny, v, t = h, 0.0, 0.0\nwhile y > 0:\n    v -= g * dt\n    y += v * dt\n    t += dt\nt_formula = math.sqrt(2 * h / g)\nprint(f'simulated t = {t:.3f} s, formula = {t_formula:.3f} s, impact speed = {abs(v):.1f} m/s')\nassert abs(t - t_formula) < 1e-3 and abs(abs(v) - g * t_formula) < 0.01\n~~~\n\n~~~python\n# 평지 사거리 R = v0^2 sin(2θ)/g : 45°에서 최대, θ와 90-θ는 같음 (v0 = 20 m/s)\nimport math\ng, v0 = 9.8, 20.0\nR = {th: v0 ** 2 * math.sin(math.radians(2 * th)) / g for th in (15, 30, 45, 60, 75)}\nfor th, r in R.items():\n    print(f'{th:2d} deg -> R = {r:5.1f} m')\nassert max(R, key=R.get) == 45\nassert math.isclose(R[30], R[60]) and math.isclose(R[15], R[75])\n~~~\n\n### 공기저항이 있으면 무엇이 달라지나(정성)\n| 상황 | 공기저항 무시 | 공기저항 포함 |\n|---|---|---|\n| 깃털 vs 망치 | 동시에 착지 | 깃털이 늦음(무게 대비 저항이 큼) |\n| 낙하 속력 | 계속 증가(v = gt) | 종단 속도에 가까워짐 |\n| 포물체 궤적 | 대칭 포물선 | 내려오는 쪽이 더 가파르고 사거리 감소 |\n| 최대 사거리 각 | 45° | 대개 45°보다 작음 |\n\n### g 측정 실험의 오차 감각\n- g = 2h/t²에서 t가 제곱으로 들어가므로 시간 측정의 상대 오차가 g에서 2배로 커진다. 그래서 손으로 재는 스톱워치보다 포토게이트(photogate)·영상 분석이 유리하다.\n- 반응 시간은 시작·정지에서 같은 방향으로 치우치기 쉬워 계통 오차가 된다(측정·단위·유효숫자·차원 분석의 정확도 vs 정밀도).\n\n## 6. 흔한 오개념과 함정\n- **무거운 것이 빨리 떨어진다**: 공기저항이 없으면 같다. 갈릴레이·달 위의 망치와 깃털 시연.\n- **최고점에서 가속도 0**: 가속도는 g 그대로. 0인 것은 수직 속도뿐.\n- **포물체의 수평 속도가 점점 준다**: 공기저항을 무시하면 수평에는 힘이 없으므로 vₓ 일정.\n- **수평으로 쏜 총알이 떨어뜨린 총알보다 늦게 떨어진다**: 수직 운동이 같으므로 동시.\n- **sin·cos를 자리로 외움**: 각을 어느 축에서 쟀는지에 따라 바뀐다. θ = 0° 점검으로 확인.\n- **g의 부호 실수**: 위를 +로 했으면 a = −9.8 m/s². 아래를 +로 했으면 +9.8. 한 문제 안에서 섞지 않는다.\n- **사거리 공식을 높이가 다른 경우에 사용**: 절벽에서 던지면 R = v₀² sin 2θ / g는 성립하지 않는다. 성분별로 풀어야 한다.\n\n## 7. 초음파로 가는 다리\n- 도플러 방정식 Δf = 2f₀v cos θ / c의 **v cos θ가 바로 벡터 성분**이다. 빔이 측정하는 것은 속도 벡터의 빔 방향 성분뿐이다.\n- 각도 θ가 0°에 가까울수록 성분이 크고, 90°에서는 0이다. 각도 입력이 틀리면 장비가 v를 역산할 때 오차가 커지며, 특히 큰 각도에서 cos θ가 급하게 변해 오차가 커진다(상세는 초음파 도플러 방정식과 각도).\n- 벡터 분해는 굴절(스넬의 법칙)·빔 방향 이해에도 다시 쓰인다.\n\n> 메타인지 포인트: \"포물체는 어렵다\"는 느낌은 대개 두 운동을 한꺼번에 생각해서 생긴다. 수평 한 줄, 수직 한 줄로 나눠 쓰고 시간 t로만 잇는지 점검하자. 각도 문제에서는 θ = 0°·90° 극한을 넣어 sin·cos 선택이 맞는지 매번 확인하자.",
 "sum": "공기저항이 없으면 모든 물체는 질량과 무관하게 g = 9.8 m/s²로 낙하하며, 포물체 운동은 수평 등속과 수직 자유낙하로 나누어 시간 t로만 잇는다. 벡터는 각을 잰 기준축 쪽 성분이 cos θ, 반대쪽이 sin θ이고, 평지 사거리 R = v₀² sin 2θ / g는 45°에서 최대다. 초음파 도플러가 감지하는 것은 혈류 속도 벡터의 빔 방향 성분 v cos θ이므로 90°에서는 편이가 0이 된다.",
 "terms": [
  {
   "en": "free fall",
   "ko": "자유낙하",
   "d": "중력만 받는 운동. 위를 +로 하면 a = −9.8 m/s²"
  },
  {
   "en": "acceleration due to gravity (g)",
   "ko": "중력 가속도",
   "d": "지표 근처 9.8 m/s². 문제에 따라 9.80 또는 9.81 지정"
  },
  {
   "en": "projectile motion",
   "ko": "포물체 운동",
   "d": "던져진 뒤 중력만 받는 2차원 운동. 수평 등속 + 수직 자유낙하"
  },
  {
   "en": "vector component",
   "ko": "벡터 성분",
   "d": "벡터를 축 방향으로 나눈 값. vₓ = v cos θ, vᵧ = v sin θ (수평 기준)"
  },
  {
   "en": "resultant",
   "ko": "합벡터",
   "d": "성분을 합친 벡터. 크기 √(vₓ² + vᵧ²)"
  },
  {
   "en": "range",
   "ko": "사거리",
   "d": "같은 높이로 착지할 때 수평 이동 거리 R = v₀² sin 2θ / g"
  },
  {
   "en": "trajectory",
   "ko": "궤적",
   "d": "포물체가 그리는 경로. 공기저항이 없으면 포물선(parabola)"
  },
  {
   "en": "air resistance (drag)",
   "ko": "공기저항",
   "d": "운동을 방해하는 공기의 힘. \"neglect air resistance\"면 무시"
  },
  {
   "en": "terminal velocity",
   "ko": "종단 속도",
   "d": "공기저항이 중력과 같아져 더 빨라지지 않는 낙하 속도"
  },
  {
   "en": "insonation angle",
   "ko": "입사각(도플러 각도)",
   "d": "혈류 방향과 초음파 빔 사이 각 θ. 측정 성분 v cos θ를 결정"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A ball is dropped from rest from a height of 20.0 m. Neglect air resistance and use g = 9.80 m/s². Determine (a) the time to reach the ground and (b) its speed just before impact. Round to three significant figures.",
   "steps": [
    "① dropped → v₀ = 0, 낙하 거리 h = 20.0 m",
    "② (a) t = √(2h/g) = √(40.0/9.80) = 2.02 s",
    "③ (b) v = gt = 9.80 × 2.020 = 19.8 m/s",
    "④ 교차 확인: v = √(2gh) = √392 = 19.8 m/s ✓"
   ],
   "ans": "(a) 2.02 s (b) 19.8 m/s",
   "py": "import math\ng, h = 9.80, 20.0\nt = math.sqrt(2 * h / g)\nv = g * t\nprint(f't = {t:.3f} s, v = {v:.2f} m/s')\nassert round(t, 2) == 2.02 and round(v, 1) == 19.8\nassert math.isclose(v, math.sqrt(2 * g * h))"
  },
  {
   "lvl": 2,
   "q": "A ball rolls off a horizontal table 1.25 m high with a speed of 3.0 m/s. Neglect air resistance (g = 9.80 m/s²). How long is it in the air (three sig figs), and how far from the table edge does it land (two sig figs)?",
   "steps": [
    "① 수직: v₀ᵧ = 0, 낙하 1.25 m → t = √(2 × 1.25/9.80) = 0.505 s",
    "② 수평: aₓ = 0 → x = vₓ t = 3.0 × 0.505 = 1.52 m",
    "③ 유효숫자(3.0) → 1.5 m",
    "④ 검산: 떨어뜨린 공과 같은 시간에 착지 ✓"
   ],
   "ans": "0.505 s, 약 1.5 m",
   "py": "import math\nt = math.sqrt(2 * 1.25 / 9.80)\nx = 3.0 * t\nprint(f't = {t:.3f} s, x = {x:.2f} m')\nassert round(t, 3) == 0.505 and round(x, 1) == 1.5"
  },
  {
   "lvl": 2,
   "q": "A ball is launched from level ground at 20.0 m/s at 30.0° above the horizontal. Neglect air resistance (g = 9.80 m/s²). Find (a) the time of flight, (b) the maximum height, and (c) the range. Round to three significant figures.",
   "steps": [
    "① v₀ₓ = 20.0 cos 30° = 17.3 m/s, v₀ᵧ = 20.0 sin 30° = 10.0 m/s",
    "② (a) T = 2v₀ᵧ/g = 20.0/9.80 = 2.04 s",
    "③ (b) H = v₀ᵧ²/(2g) = 100/19.6 = 5.10 m",
    "④ (c) R = v₀ₓ T = 17.32 × 2.041 = 35.3 m",
    "⑤ 교차 확인: R = v₀² sin 60°/g = 35.3 m ✓"
   ],
   "ans": "(a) 2.04 s (b) 5.10 m (c) 35.3 m",
   "py": "import math\ng, v0, th = 9.80, 20.0, math.radians(30.0)\nvx, vy = v0 * math.cos(th), v0 * math.sin(th)\nT = 2 * vy / g\nH = vy ** 2 / (2 * g)\nR = vx * T\nprint(f'T = {T:.3f} s, H = {H:.3f} m, R = {R:.2f} m')\nassert round(T, 2) == 2.04 and round(H, 2) == 5.10 and round(R, 1) == 35.3\nassert math.isclose(R, v0 ** 2 * math.sin(2 * th) / g)"
  },
  {
   "lvl": 1,
   "q": "Neglecting air resistance, a 1.0 kg ball and a 5.0 kg ball are dropped together from the same height. (a) What is the ratio of their fall times? (b) If the drop height is made 4 times greater, by what factor does the fall time change?",
   "steps": [
    "① a = mg/m = g → 질량 무관",
    "② (a) 시간 비 = 1 : 1",
    "③ t = √(2h/g) → t ∝ √h",
    "④ (b) √4 = 2배"
   ],
   "ans": "(a) 1 : 1 (같음) (b) 2배",
   "py": "import math\ng, h = 9.8, 5.0\nt = lambda h: math.sqrt(2 * h / g)\nfor m in (1.0, 5.0):\n    a = m * g / m\n    assert a == g\nprint(t(4 * h) / t(h))\nassert math.isclose(t(4 * h) / t(h), 2.0)"
  },
  {
   "lvl": 3,
   "q": "Blood moves at 0.80 m/s along a vessel. The ultrasound beam makes a 60° angle with the flow direction, and the transmitted frequency is 5.0 MHz (c = 1540 m/s). (a) What velocity component lies along the beam? (b) What Doppler shift results (two significant figures)? (c) What would the shift be at 90°?",
   "steps": [
    "① (a) 빔 방향 성분 = v cos θ = 0.80 × cos 60° = 0.40 m/s",
    "② (b) Δf = 2f₀ v cos θ / c = 2 × 5.0×10⁶ × 0.40 / 1540",
    "③ = 2.6×10³ Hz = 2.6 kHz",
    "④ (c) cos 90° = 0 → Δf = 0",
    "⑤ 검산: 수 kHz는 가청 범위 → 도플러 소리를 들을 수 있음 ✓"
   ],
   "ans": "(a) 0.40 m/s (b) 약 2.6 kHz (c) 0 Hz",
   "py": "import math\nv, th, f0, c = 0.80, math.radians(60), 5.0e6, 1540\ncomp = v * math.cos(th)\ndf = 2 * f0 * comp / c\ndf90 = 2 * f0 * v * math.cos(math.radians(90)) / c\nprint(f'component = {comp:.2f} m/s, shift = {df:.0f} Hz, at 90 deg = {df90:.1e} Hz')\nassert math.isclose(comp, 0.40)\nassert round(df, -2) == 2600\nassert abs(df90) < 1e-6"
  },
  {
   "lvl": 3,
   "q": "In a g-measurement lab, a ball is dropped from rest through 1.50 m and the average fall time is 0.553 s (example data). Determine g from these data (three significant figures) and the percent error relative to 9.80 m/s².",
   "steps": [
    "① h = ½gt² → g = 2h/t²",
    "② g = 2 × 1.50 / 0.553² = 3.00/0.3058",
    "③ = 9.81 m/s²",
    "④ 오차 = (9.81 − 9.80)/9.80 × 100 = +0.10 %",
    "⑤ 판단: t가 제곱으로 들어가므로 시간 측정 1 % 오차 → g 약 2 % 오차"
   ],
   "ans": "g ≈ 9.81 m/s², 약 +0.1 %",
   "py": "h, t = 1.50, 0.553\ng = 2 * h / t ** 2\nerr = (g - 9.80) / 9.80 * 100\nprint(f'g = {g:.3f} m/s^2, error = {err:+.2f} %')\nassert round(g, 2) == 9.81 and round(err, 1) == 0.1\n# 시간 1% 오차의 영향\ng2 = 2 * h / (t * 1.01) ** 2\nassert abs((g - g2) / g * 100 - 2) < 0.1"
  }
 ],
 "traps": [
  {
   "wrong": "5 kg 공은 1 kg 공보다 중력이 5배 크므로 5배 빨리 떨어진다.",
   "why": "중력이 5배면 가속시켜야 할 질량(관성)도 5배다. a = F/m = g로 질량이 약분된다.",
   "fix": "공기저항이 없으면 같은 가속도, 같은 시간에 떨어진다."
  },
  {
   "wrong": "위로 던진 공은 최고점에서 잠깐 멈추므로 그 순간 가속도는 0이다.",
   "why": "가속도는 속도의 변화율이다. 최고점에서도 속도는 계속 아래쪽으로 변하고 있다.",
   "fix": "최고점에서 vᵧ = 0, a = g = 9.8 m/s² 아래쪽.",
   "py": "v0, g, dt = 10.0, 9.8, 0.01\nt_top = v0 / g\nv_before = v0 - g * (t_top - dt)\nv_after = v0 - g * (t_top + dt)\nprint(round(v_before, 3), round(v_after, 3), 'a =', round((v_after - v_before) / (2 * dt), 2))\nassert abs((v_after - v_before) / (2 * dt) + g) < 1e-9"
  },
  {
   "wrong": "수평으로 3.0 m/s로 굴러 나간 공은 수평 속도 때문에 그냥 떨어뜨린 공보다 늦게 착지한다.",
   "why": "수평 운동과 수직 운동은 독립이다. 두 공의 수직 운동(v₀ᵧ = 0, a = −g)이 같다.",
   "fix": "동시에 착지한다. 차이는 수평 위치뿐."
  },
  {
   "wrong": "각도 60°로 20 m/s 던짐: vₓ = 20 sin 60° = 17.3 m/s.",
   "why": "각을 수평에서 쟀으므로 수평 성분은 인접 변인 cos다. θ = 0°를 넣으면 sin은 0이 되어 모순.",
   "fix": "vₓ = 20 cos 60° = 10 m/s, vᵧ = 20 sin 60° = 17.3 m/s."
  },
  {
   "wrong": "도플러 각도가 90°에 가까울수록 빔이 혈관을 정면으로 가로지르므로 속도를 가장 잘 잰다.",
   "why": "도플러는 빔 방향 성분 v cos θ만 감지한다. 90°에서는 그 성분이 0이라 편이가 거의 없다.",
   "fix": "각도를 작게(흐름과 빔이 나란하게) 잡을수록 측정 성분이 크다. 실제 각도 기준은 기관 지침 확인."
  }
 ],
 "essay": {
  "q": "자유낙하에서 가속도가 질량과 무관한 이유와 포물체 운동에서 수평·수직 운동이 독립인 이유를 설명하고, 벡터 성분 분해가 초음파 도플러 측정에서 왜 결정적인지 논하라.",
  "intro": "중력장 속 운동은 \"가속도는 g로 일정\"과 \"직교하는 방향의 운동은 독립\"이라는 두 원리로 거의 모두 설명된다.",
  "body": [
   "질량 무관: 중력 mg와 관성 m이 함께 비례하므로 a = mg/m = g다. 공기 중 차이는 공기저항 때문이며, neglect air resistance 조건에서 모든 물체는 같은 시간에 떨어진다.",
   "독립성: 공기저항이 없으면 수평 방향에는 힘이 없어 등속이고 수직 방향은 a = −g다. 그래서 수평 투사된 공과 떨어뜨린 공은 동시에 착지하며, 풀이는 수직에서 시간을 구해 수평에 넣는 순서다.",
   "벡터 분해: 기준축에 인접한 성분이 v cos θ, 마주 보는 성분이 v sin θ다. 평지 사거리 R = v₀² sin 2θ / g는 45°에서 최대이고 θ와 90° − θ가 같다.",
   "도플러 연결: 장비는 혈류 속도 벡터의 빔 방향 성분 v cos θ만 감지한다(Δf = 2f₀v cos θ / c). 90°에서는 편이가 0이고 큰 각도에서는 cos θ가 급변해 각도 오차가 속도 오차로 크게 번진다."
  ],
  "concl": "결국 자유낙하·포물체 단원의 핵심은 공식이 아니라 운동을 성분으로 나눠 독립적으로 다루는 사고이며, 그것이 도플러 각도 판단의 기초가 된다.",
  "kw": [
   "g",
   "질량",
   "independent",
   "component",
   "cos θ",
   "range",
   "Doppler",
   "air resistance"
  ]
 },
 "rel": [
  "mc-kinematics-1d",
  "mc-newton-laws",
  "wv-doppler-ultrasound"
 ],
 "runs": [
  "simulated t = 2.020 s, formula = 2.020 s, impact speed = 19.8 m/s",
  "15 deg -> R =  20.4 m\n30 deg -> R =  35.3 m\n45 deg -> R =  40.8 m\n60 deg -> R =  35.3 m\n75 deg -> R =  20.4 m"
 ]
}
);
