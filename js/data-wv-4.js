/* 일반물리 코넬 노트 데이터 (wv4) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "wv-superposition-interference",
 "s": "wv",
 "area": "파동·소리",
 "title": "중첩과 간섭·맥놀이",
 "kw": [
  "superposition principle",
  "constructive interference",
  "destructive interference",
  "path difference",
  "phase difference",
  "beats",
  "noise cancellation",
  "speckle"
 ],
 "cues": [
  [
   "중첩 원리(superposition principle)는 무엇이고, 어떤 조건에서 성립하는가?",
   "두 파동이 같은 곳에 오면 그 점의 변위(압력 변화)는 각 파동 변위의 대수적 합이다. 매질이 선형(linear)으로 반응하는 보통 세기에서 성립하며, 겹친 뒤 각 파동은 서로 영향을 받지 않고 원래대로 지나간다."
  ],
  [
   "두 음원에서 온 소리가 보강될지 상쇄될지는 무엇이 결정하는가?",
   "도착 시점의 위상차(phase difference)가 결정하고, 같은 위상으로 출발한 경우 위상차는 경로차(path difference)를 파장으로 나눈 값으로 정해진다. 경로차가 nλ면 보강(constructive), (n + ½)λ면 상쇄(destructive)다."
  ],
  [
   "상쇄 간섭이 일어난 곳에서 사라진 에너지는 어디로 가는가?",
   "사라지지 않고 보강 간섭이 일어나는 다른 곳으로 재분배된다. 공간 전체로 평균하면 간섭 무늬의 세기 합은 두 파동 세기의 합과 같아 에너지가 보존된다."
  ],
  [
   "맥놀이(beats)는 왜 생기며, 맥놀이 진동수는 어떻게 구하는가?",
   "진동수가 조금 다른 두 소리는 위상차가 시간에 따라 천천히 변해 보강과 상쇄가 번갈아 일어나므로 소리가 커졌다 작아진다. 맥놀이 진동수는 f_beat = |f₁ − f₂|이다."
  ],
  [
   "간섭 문제에서 \"경로차 계산\"을 할지 \"진동수 차이\"를 볼지 어떻게 판단하는가?",
   "같은 진동수의 두 파가 서로 다른 거리를 지나 한 점에 오는 상황(두 스피커, 두 반사체)이면 경로차로 공간적 간섭을 본다. 진동수가 조금 다른 두 소리가 한 점에서 겹치는 상황(조율, 두 악기)이면 시간적 간섭인 맥놀이로 본다."
  ],
  [
   "초음파 영상의 스펙클(speckle)은 간섭과 어떤 관계인가?",
   "분해능보다 작은 산란체(scatterer)들에서 온 에코가 서로 다른 위상으로 겹쳐 보강·상쇄 간섭을 일으켜 생기는 알갱이 무늬다. 그래서 점 하나하나가 실제 구조 하나에 대응하지 않으며, 펄스-에코에서는 왕복 경로차가 위상을 정하므로 파장보다 훨씬 작은 위치 차이에도 무늬가 바뀐다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **중첩 원리(superposition principle)**: 같은 지점에 온 파동들의 변위·압력 변화는 **더해진다**. 지나간 뒤에는 각 파동이 원래 모양 그대로 진행한다.\n- **간섭(interference)**: 중첩의 결과로 진폭이 커지거나(보강, constructive) 작아지는(상쇄, destructive) 현상.\n- 결과를 결정하는 것은 **위상차(phase difference)**. 같은 위상으로 출발했다면 위상차 = 2π × (경로차/λ).\n- **맥놀이(beats)**: 진동수가 조금 다른 두 소리 → 크기가 주기적으로 변함. f_beat = |f₁ − f₂|.\n- 간섭은 에너지를 **없애지 않고 재분배**한다.\n\n## 2. 원리: 무엇이 무엇을 결정하나\n| 조건 | 경로차 Δ | 위상차 φ | 결과(같은 진폭 A 두 개) |\n|---|---|---|---|\n| 완전 보강 | 0, λ, 2λ … (nλ) | 0, 2π … | 진폭 2A, 세기 4배 |\n| 완전 상쇄 | λ/2, 3λ/2 … ((n + ½)λ) | π, 3π … | 진폭 0 |\n| 중간 | 그 사이 | 0 < φ < π | 진폭 2A·cos(φ/2) |\n\n- 진폭 공식: y₁ = A sin(ωt), y₂ = A sin(ωt + φ)를 더하면 진폭이 2A·cos(φ/2)인 같은 진동수의 사인파가 된다(φ의 절댓값 기준).\n- 같은 위상으로 겹친 두 파의 세기는 단순 합(2배)이 아니라 **4배**다. 진폭이 더해진 뒤 제곱되기 때문이다. 반대로 상쇄되는 곳은 0이다. 공간 평균은 2배가 되어 에너지가 맞는다.\n- 간섭 무늬가 고정되려면 두 파의 진동수가 같고 위상 관계가 일정해야 한다(coherent). 진동수가 조금 다르면 무늬가 시간에 따라 움직인다 → 맥놀이.\n\n~~~python\nimport math\nA = 1.0\nfor deg in (0, 60, 90, 120, 180):\n    amp = 2 * A * abs(math.cos(math.radians(deg) / 2))\n    print(f'phase {deg:>3} deg: amplitude {amp:.3f} A, intensity x{amp**2:.2f} (vs one wave)')\n# 위상 전체에 대해 평균하면 세기는 한 파동의 2배 -> 에너지 보존\navg = sum((2 * math.cos(math.radians(d) / 2))**2 for d in range(360)) / 360\nassert math.isclose(avg, 2.0, rel_tol=1e-9)\nprint('average over phase:', round(avg, 3))\n~~~\n\n## 3. 맥놀이(beats)\n- f₁, f₂가 가까우면 들리는 음 높이는 대략 평균 (f₁ + f₂)/2이고, 크기가 |f₁ − f₂|번/초로 커졌다 작아진다.\n- 이유: 두 파의 위상차가 1초에 |f₁ − f₂|바퀴 돌아간다. 위상이 맞는 순간은 크고, 반대인 순간은 작다.\n- 활용: 기준 음과 맥놀이가 사라질 때까지 줄을 조여 조율(tuning). 맥놀이가 빨라지면 반대 방향으로 가고 있다는 신호다.\n\n~~~python\nimport math\nf1, f2 = 440.0, 444.0\nfb = abs(f1 - f2)\nprint(f'beat frequency = {fb:.0f} Hz, beats in 3.0 s = {fb*3.0:.0f}')\n# 포락선 확인: |2cos(pi*(f2-f1)*t)| 가 1/fb 주기로 반복\nenv = lambda t: abs(2 * math.cos(math.pi * (f2 - f1) * t))\nassert math.isclose(env(0), 2) and abs(env(1 / (2 * fb))) < 1e-9 and math.isclose(env(1 / fb), 2)\n~~~\n\n## 4. 소음 제거(active noise cancellation)\n- 마이크로 들어오는 소음을 측정해 **반대 위상(anti-phase)**의 소리를 스피커로 내면 귀 근처에서 상쇄 간섭이 일어난다.\n- 파장이 긴 저주파일수록 작은 위치·시간 오차가 위상차를 덜 만들어 상쇄가 잘 된다. 고주파는 파장이 짧아 조금만 어긋나도 보강으로 바뀔 수 있다.\n- 에너지는 사라지지 않는다: 이어폰 안 좁은 영역에서 상쇄시키는 것이다.\n\n## 5. 초음파 스펙클(speckle) 직관\n- 연부조직에는 파장보다 작은 산란체가 무수히 많다. 한 분해능 셀(resolution cell) 안 산란체들의 에코가 **서로 다른 위상**으로 겹친다.\n- 펄스-에코에서 깊이 차이 Δd는 **왕복 경로차 2Δd**를 만든다. 2Δd = λ/2, 즉 Δd = λ/4만 달라도 보강이 상쇄로 바뀐다(5 MHz 연부조직에서 λ ≈ 0.31 mm → Δd ≈ 0.08 mm).\n- 그 결과 균일한 조직도 밝고 어두운 알갱이 무늬로 보인다. 무늬는 조직의 \"질감\" 정보를 담지만 점 하나가 구조물 하나는 아니다.\n\n~~~python\nimport math, cmath\nseed = 12345\ndef rnd():                      # 간단한 선형합동 난수(재현 가능)\n    global seed\n    seed = (1103515245 * seed + 12345) % 2**31\n    return seed / 2**31\namps = []\nfor cell in range(6):           # 셀마다 같은 세기 산란체 10개, 위상만 무작위\n    s = sum(cmath.exp(1j * 2 * math.pi * rnd()) for _ in range(10))\n    amps.append(abs(s))\nprint('echo amplitude per cell:', [round(a, 1) for a in amps])\nprint('max/min =', round(max(amps) / min(amps), 1), '(all in phase would give 10)')\nassert max(amps) <= 10 and max(amps) / min(amps) > 2\n~~~\n\n## 6. 문제 푸는 절차\n~~~text\n① 상황 분류: 같은 f, 다른 경로 → 경로차 간섭 / 다른 f, 같은 점 → 맥놀이\n② 파장 구하기: λ = v/f (공기 343 m/s, 조직 1540 m/s)\n③ 경로차 Δ 계산: 펄스-에코면 왕복이므로 2 × 깊이 차\n④ Δ/λ가 정수 → 보강, 반정수 → 상쇄, 그 외 → 2A·cos(φ/2)\n⑤ 검산: 결과 진폭 0 ~ 2A 범위, 맥놀이는 차이(합이 아님)\n~~~\n\n## 7. 흔한 오개념과 함정\n- **\"상쇄되면 에너지가 사라진다\"**: 다른 곳에서 보강되어 평균은 보존된다.\n- **맥놀이 = 합 또는 평균**: 맥놀이 진동수는 |f₁ − f₂|. 평균은 들리는 음 높이이고, 합은 아무 의미가 없다.\n- **경로차 λ/2를 보강으로**: 반 파장 어긋나면 마루와 골이 만나 상쇄다.\n- **세기를 그대로 더하기**: 같은 위상의 두 파는 세기 4배(진폭 2배). \"2배\"는 위상이 무작위일 때의 평균이다.\n- **펄스-에코에서 편도 경로차**: 깊이 차 Δd는 경로차 2Δd. 이를 빼먹으면 상쇄 조건이 두 배 크게 나온다.\n- **스펙클 점 = 실제 점 구조물**: 간섭 무늬이지 해부학적 구조의 1:1 지도가 아니다.\n\n## 8. 초음파로 가는 다리\n- 배열 변환자(array transducer)의 빔 집속·조향은 각 소자 신호의 위상(시간 지연)을 맞춰 원하는 지점에서 보강 간섭을 만드는 원리다(상세는 \"회절과 빔: 근거리장·원거리장\").\n- 스펙클을 줄이는 영상 처리(여러 각도 영상 평균 등)는 서로 다른 간섭 무늬를 평균해 알갱이를 부드럽게 하는 아이디어다.\n- 정상파는 반대 방향 두 파의 간섭이 만든 특수한 경우다(상세는 \"정상파: 줄과 관\").\n\n> 메타인지 포인트: \"경로차 → 위상차 → 진폭\"의 세 단계를 말로 설명할 수 있는지, 그리고 펄스-에코에서 왜 2를 곱하는지를 그림 없이 설명할 수 있는지 점검하세요. 상쇄 간섭에서 에너지가 어디로 가는지 답하지 못하면 중첩을 공식으로만 외운 것입니다.",
 "sum": "중첩 원리에 따라 겹친 파동의 변위는 더해지며, 위상차가 0(경로차 nλ)이면 보강 간섭, π(경로차 (n + ½)λ)면 상쇄 간섭이 일어나고 결과 진폭은 2A·cos(φ/2)다. 진동수가 조금 다른 두 소리는 f_beat = |f₁ − f₂|의 맥놀이를 만든다. 간섭은 에너지를 재분배할 뿐이며, 초음파 스펙클은 분해능 셀 안 산란체 에코들의 간섭 무늬다.",
 "terms": [
  {
   "en": "superposition principle",
   "ko": "중첩 원리",
   "d": "겹친 파동의 변위는 대수적 합. 선형 매질에서 성립"
  },
  {
   "en": "constructive interference",
   "ko": "보강 간섭",
   "d": "위상이 같아 진폭이 커짐. 경로차 nλ"
  },
  {
   "en": "destructive interference",
   "ko": "상쇄 간섭",
   "d": "위상이 반대라 진폭이 작아짐. 경로차 (n + ½)λ"
  },
  {
   "en": "path difference",
   "ko": "경로차",
   "d": "두 파가 지나온 거리 차이. 펄스-에코에서는 왕복이라 2Δd"
  },
  {
   "en": "phase difference",
   "ko": "위상차",
   "d": "φ = 2π × (경로차/λ). 간섭 결과를 결정"
  },
  {
   "en": "in phase / out of phase",
   "ko": "같은 위상 / 반대 위상",
   "d": "문제 문장에서 \"the speakers are driven in phase\"처럼 나옴"
  },
  {
   "en": "beats / beat frequency",
   "ko": "맥놀이 / 맥놀이 진동수",
   "d": "f_beat = |f₁ − f₂|. 조율에 사용"
  },
  {
   "en": "coherent",
   "ko": "결맞음",
   "d": "진동수가 같고 위상 관계가 일정한 상태. 안정된 간섭 무늬 조건"
  },
  {
   "en": "active noise cancellation",
   "ko": "능동 소음 제거",
   "d": "반대 위상의 소리를 내 상쇄 간섭을 만드는 기술"
  },
  {
   "en": "speckle",
   "ko": "스펙클",
   "d": "작은 산란체 에코의 간섭으로 생기는 초음파 영상의 알갱이 무늬"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Two speakers driven in phase emit a 343 Hz tone. The speed of sound is 343 m/s. A listener is 4.00 m from one speaker and 5.50 m from the other. Is the interference at the listener constructive or destructive?",
   "steps": [
    "① λ = v/f = 343/343 = 1.00 m",
    "② 경로차 Δ = 5.50 − 4.00 = 1.50 m",
    "③ Δ/λ = 1.50 = 1 + ½ → 반정수",
    "④ 결론: 상쇄 간섭(destructive)"
   ],
   "ans": "상쇄 간섭 (경로차 1.50λ)",
   "py": "lam = 343 / 343\nratio = (5.50 - 4.00) / lam\nfrac = ratio % 1\nassert abs(frac - 0.5) < 1e-9\nprint(f'path difference = {ratio:.2f} wavelengths -> destructive')"
  },
  {
   "lvl": 2,
   "q": "A tuning fork of 440 Hz and another of 444 Hz are struck together. What beat frequency is heard, and how many beats occur in 3.0 s?",
   "steps": [
    "① f_beat = |444 − 440| = 4 Hz",
    "② 3.0 s 동안: 4 × 3.0 = 12 beats",
    "③ 들리는 음 높이 ≈ 평균 442 Hz (맥놀이와 구분)"
   ],
   "ans": "4.0 Hz, 12 beats",
   "py": "fb = abs(444 - 440)\nn = fb * 3.0\nassert fb == 4 and n == 12\nprint(fb, 'Hz,', int(n), 'beats')"
  },
  {
   "lvl": 2,
   "q": "Two waves with equal amplitude A and the same frequency overlap with a phase difference of 90°. What is the amplitude of the resultant wave, and by what factor is its intensity larger than that of one wave alone?",
   "steps": [
    "① 결과 진폭 = 2A·cos(φ/2) = 2A·cos 45°",
    "② = 2A × 0.707 = 1.41A",
    "③ 세기 ∝ 진폭² → (1.41)² = 2.0배"
   ],
   "ans": "약 1.41A, 세기 2.0배",
   "py": "import math\namp = 2 * math.cos(math.radians(90) / 2)\nassert math.isclose(amp, math.sqrt(2)) and math.isclose(amp**2, 2.0)\nprint(f'amplitude = {amp:.2f} A, intensity x{amp**2:.1f}')"
  },
  {
   "lvl": 3,
   "q": "A guitarist compares a string with a 220 Hz reference and hears 3 beats per second. After slightly tightening the string (which raises its frequency), she hears 5 beats per second. What was the string's original frequency?",
   "steps": [
    "① 처음 후보: 220 ± 3 → 217 Hz 또는 223 Hz",
    "② 조이면 f가 올라감",
    "③ 217 Hz였다면 220에 가까워져 맥놀이가 줄어야 함 ✗",
    "④ 223 Hz였다면 멀어져 맥놀이가 늘어남(예: 225 Hz → 5 Hz) ✓"
   ],
   "ans": "223 Hz",
   "py": "ref = 220\nfor f0 in (217, 223):\n    f_new = f0 + 2                       # 조임 -> 진동수 증가(예시 +2 Hz)\n    if abs(f_new - ref) > abs(f0 - ref):\n        answer = f0\nassert answer == 223 and abs(answer + 2 - ref) == 5\nprint('original frequency =', answer, 'Hz')"
  },
  {
   "lvl": 3,
   "q": "5.0 MHz 펄스가 연부조직(1540 m/s)에서 깊이가 조금 다른 두 산란체에 반사된다. 두 에코가 완전 상쇄되는 최소 깊이 차 Δd(mm)를 구하라. 편도 경로차로 잘못 계산하면 얼마가 나오는가?",
   "steps": [
    "① λ = 1540 / 5.0×10⁶ = 3.08×10⁻⁴ m = 0.308 mm",
    "② 왕복 경로차 = 2Δd, 상쇄 조건 2Δd = λ/2",
    "③ Δd = λ/4 = 0.077 mm",
    "④ 편도 실수: Δd = λ/2 = 0.15 mm (2배 과대)"
   ],
   "ans": "약 0.077 mm (편도로 잘못 계산하면 0.15 mm)",
   "py": "lam_mm = 1540 / 5.0e6 * 1e3\ndd = lam_mm / 4\nwrong = lam_mm / 2\nassert round(dd, 3) == 0.077 and round(wrong, 2) == 0.15\nprint(f'lambda = {lam_mm:.3f} mm, delta d = {dd:.3f} mm (one-way mistake {wrong:.2f} mm)')"
  }
 ],
 "traps": [
  {
   "wrong": "두 스피커의 소리가 상쇄된 지점에서 소리 에너지가 소멸했으므로 간섭은 에너지 보존의 예외다.",
   "why": "상쇄된 곳의 에너지는 보강된 곳으로 재분배된다. 무늬 전체 평균 세기는 두 세기의 합과 같다.",
   "fix": "간섭은 에너지 분포를 바꿀 뿐 총량은 보존된다(위상 평균 세기 = 한 파의 2배)."
  },
  {
   "wrong": "440 Hz와 444 Hz를 함께 울리면 맥놀이 진동수는 평균인 442 Hz이다.",
   "why": "442 Hz는 들리는 음 높이에 가깝고, 크기가 커졌다 작아지는 빈도는 두 진동수의 차이다.",
   "fix": "f_beat = |444 − 440| = 4 Hz",
   "py": "print(abs(444 - 440), 'Hz')\nassert abs(444 - 440) == 4"
  },
  {
   "wrong": "같은 위상의 두 소리가 정확히 겹치면 세기는 두 세기를 더한 2배가 된다.",
   "why": "진폭이 먼저 더해지고(2A) 세기는 진폭의 제곱이라 4배가 된다. 2배는 위상이 무작위일 때의 평균이다.",
   "fix": "완전 보강: 진폭 2A, 세기 4배. 완전 상쇄: 0. 평균: 2배."
  },
  {
   "wrong": "초음파 영상의 밝은 스펙클 점 하나하나는 조직 속 작은 반사체 하나의 위치를 정확히 보여 준다.",
   "why": "스펙클은 분해능 셀 안 여러 산란체 에코의 간섭 무늬다. 위상 조합에 따라 밝고 어두운 점이 생긴다.",
   "fix": "스펙클은 조직 질감을 반영하지만 1:1 구조 지도가 아니다. 위치가 λ/4만 달라도 무늬가 바뀐다."
  }
 ],
 "essay": {
  "q": "중첩 원리와 간섭 조건(경로차·위상차)을 설명하고, 맥놀이와 초음파 스펙클이 각각 어떤 간섭 현상인지 비교하라.",
  "intro": "중첩 원리에 따르면 한 지점에 겹친 파동의 변위는 더해지며, 그 합의 크기는 위상차가 결정한다.",
  "body": [
   "같은 위상으로 출발한 두 파의 위상차는 2π × (경로차/λ)다. 경로차 nλ면 보강, (n + ½)λ면 상쇄이며 일반적으로 결과 진폭은 2A·cos(φ/2)다.",
   "간섭은 에너지를 재분배할 뿐이다. 보강 지점의 세기는 4배, 상쇄 지점은 0이고 공간 평균은 2배로 에너지가 보존된다.",
   "맥놀이는 진동수가 조금 다른 두 파가 한 점에서 겹쳐 위상차가 시간에 따라 변하는 시간적 간섭으로, f_beat = |f₁ − f₂|다.",
   "스펙클은 같은 진동수의 에코들이 산란체 위치 차이로 다른 위상을 가지는 공간적 간섭이다. 펄스-에코에서 경로차는 왕복이라 2Δd이므로 λ/4의 깊이 차로도 보강이 상쇄로 바뀐다."
  ],
  "concl": "따라서 간섭 문제는 \"무엇이 위상차를 만드는가(경로인가, 진동수 차인가)\"를 먼저 판단하면 소리·초음파 현상을 같은 원리로 설명할 수 있다.",
  "kw": [
   "superposition",
   "path difference",
   "phase",
   "constructive",
   "destructive",
   "beats",
   "speckle",
   "2Δd"
  ]
 },
 "rel": [
  "wv-standing-waves",
  "wv-wave-basics",
  "wv-diffraction-beams"
 ],
 "runs": [
  "phase   0 deg: amplitude 2.000 A, intensity x4.00 (vs one wave)\nphase  60 deg: amplitude 1.732 A, intensity x3.00 (vs one wave)\nphase  90 deg: amplitude 1.414 A, intensity x2.00 (vs one wave)\nphase 120 deg: amplitude 1.000 A, intensity x1.00 (vs one wave)\nphase 180 deg: amplitude 0.000 A, intensity x0.00 (vs one wave)\naverage over phase: 2.0",
  "beat frequency = 4 Hz, beats in 3.0 s = 12",
  "echo amplitude per cell: [5.1, 2.8, 0.9, 2.9, 2.2, 1.0]\nmax/min = 5.9 (all in phase would give 10)"
 ]
},
{
 "id": "wv-standing-waves",
 "s": "wv",
 "area": "파동·소리",
 "title": "정상파: 줄과 관",
 "kw": [
  "standing wave",
  "node",
  "antinode",
  "fundamental frequency",
  "open-open tube",
  "closed-end tube",
  "resonance tube",
  "string tension"
 ],
 "cues": [
  [
   "정상파(standing wave)는 어떻게 만들어지며, 이웃한 마디 사이 거리는 얼마인가?",
   "같은 진동수·진폭의 두 파동이 반대 방향으로 진행하며 간섭할 때(보통 입사파와 반사파) 생긴다. 항상 움직이지 않는 마디(node)와 크게 진동하는 배(antinode)가 고정되며, 이웃한 마디 사이 거리는 λ/2다."
  ],
  [
   "양 끝이 고정된 줄의 공명 진동수를 결정하는 요인은 무엇인가?",
   "줄 길이 L과 줄 위 파동 속력 v = √(T/μ)이다(T는 장력, μ는 단위 길이당 질량). f_n = n·v/(2L)이므로 장력이 크고 줄이 가볍고 짧을수록 높아진다."
  ],
  [
   "한쪽이 닫힌 관에는 왜 홀수 배음만 생기는가?",
   "닫힌 끝은 공기가 움직일 수 없어 변위 마디, 열린 끝은 변위 배가 되어야 한다. 마디에서 배까지는 λ/4의 홀수 배만 가능하므로 L = nλ/4 (n = 1, 3, 5 …), f_n = n·v/(4L)로 홀수 배음만 남는다."
  ],
  [
   "관 문제를 받으면 어떤 순서로 판단해야 하는가?",
   "① 양쪽 열림인지 한쪽 닫힘인지 ② 끝의 경계 조건(열린 끝 = 변위 배, 닫힌 끝 = 변위 마디) ③ 공기 음속(온도) ④ 몇 번째 배음(harmonic)인지 또는 몇 번째 공명(overtone)인지를 확인하고 식을 고른다. 열린-열린은 모든 n, 닫힌 관은 홀수 n이다."
  ],
  [
   "공명관 실험에서 첫 공명 길이 대신 연속한 두 공명 길이의 차를 쓰는 이유는?",
   "열린 끝의 실제 변위 배는 관 입구보다 조금 밖에 있어(끝 보정, end correction) 첫 공명 길이는 λ/4보다 약간 짧게 측정된다. 연속한 공명 길이의 차는 항상 λ/2이므로 끝 보정이 상쇄되어 파장과 음속을 더 정확히 얻는다."
  ],
  [
   "압전 소자의 두께와 공진 주파수는 정상파 관점에서 어떻게 연결되는가?",
   "소자 두께 방향으로 반 파장 정상파가 서는 조건(두께 = λ/2)에서 가장 잘 공진하므로 f₀ = c_소자/(2 × 두께)다. 소자가 얇을수록 공진 주파수가 높아진다(상세는 압전 효과와 변환자 주제)."
  ]
 ],
 "notes": "## 1. 한눈에\n- **정상파(standing wave)**: 반대 방향으로 가는 같은 파동 둘의 간섭 결과. 진행하지 않고 제자리에서 진동하는 모양.\n- **마디(node)**: 늘 정지. **배(antinode)**: 최대 진동. 이웃 마디 간격 = λ/2, 마디와 배 간격 = λ/4.\n- 정상파는 경계 조건이 맞는 **특정 진동수(공명 진동수)**에서만 생긴다 → 악기의 음 높이, 공명관, 변환자 공진.\n- 핵심 세 식: 줄·열린관 f_n = n·v/(2L) (n = 1, 2, 3 …), 닫힌관 f_n = n·v/(4L) (n = 1, 3, 5 …).\n\n## 2. 원리: 경계 조건이 파장을 고른다\n파동이 끝에서 반사되어 되돌아오면 입사파와 반사파가 겹친다. 끝의 조건(고정이면 움직일 수 없음, 열려 있으면 자유롭게 움직임)을 만족하는 파장만 살아남는다. 즉 **길이 L이 허용되는 λ를 정하고, 매질의 v가 그 λ를 진동수로 바꾼다**.\n\n| 계 | 끝 조건 | 허용 파장 | 공명 진동수 | 배음 |\n|---|---|---|---|---|\n| 줄 (양 끝 고정) | 양 끝 마디 | λ_n = 2L/n | f_n = n·v/(2L) | 모두 (1, 2, 3 …) |\n| 열린-열린 관 | 양 끝 변위 배 | λ_n = 2L/n | f_n = n·v/(2L) | 모두 (1, 2, 3 …) |\n| 닫힌 관 (한쪽 닫힘) | 닫힌 끝 마디, 열린 끝 배 | λ_n = 4L/n | f_n = n·v/(4L) | 홀수만 (1, 3, 5 …) |\n\n### 무엇이 무엇을 결정하나\n| 양 | 결정 요인 |\n|---|---|\n| 줄 위 파동 속력 v | 장력 T와 선밀도 μ: v = √(T/μ) |\n| 관 속 음속 v | 공기 온도(20 °C 343 m/s) |\n| 허용 파장 | 길이 L과 끝 조건 |\n| 공명 진동수 | v와 허용 파장: f = v/λ |\n| 공기로 나오는 소리의 진동수 | 줄의 진동수 그대로(공기 중 파장은 343/f로 다름) |\n\n- 압력으로 보면 반대: 열린 끝은 대기와 이어져 **압력 마디**, 닫힌 끝은 **압력 배**. 문제에서 \"displacement node\"인지 \"pressure node\"인지 꼭 확인.\n\n~~~python\nv_air = 343.0\nL = 0.50\nprint('n   open-open tube   closed pipe   (L = 0.50 m, v = 343 m/s)')\nfor n in range(1, 6):\n    f_open = n * v_air / (2 * L)\n    f_closed = n * v_air / (4 * L) if n % 2 == 1 else None\n    print(n, f'{f_open:8.1f} Hz', '' if f_closed is None else f'{f_closed:8.1f} Hz')\n# 같은 길이면 닫힌 관 기본음 = 열린 관 기본음의 절반\nassert abs(v_air / (4 * L) - 0.5 * v_air / (2 * L)) < 1e-9\n~~~\n\n## 3. 줄: 장력·질량·길이\n- v = √(T/μ): 장력 4배 → v 2배 → f 2배. 장력 2배는 √2 ≈ 1.41배.\n- 굵고 무거운 줄(μ 큼)은 낮은 음, 손가락으로 누르면 L이 짧아져 높은 음.\n- 줄이 내는 소리의 **진동수**는 공기로 그대로 전달되지만 공기 속 **파장**은 v_공기/f로 다시 정해진다(줄 위 파장과 다름).\n\n### 그림 읽기 (WebAssign·실험 사진 유형)\n- 줄 위 \"고리(loop)\" 하나 = 반 파장. 고리 n개 → L = n·λ/2, 그 모드가 제n배음.\n- 예: 1.20 m 줄에 고리 4개 → λ = 2 × 1.20/4 = 0.60 m. 진동수가 고정이면 고리 수를 늘리려면 v를 줄여야 하므로 장력을 낮춘다.\n- 관 그림에서는 열린 끝에 배, 닫힌 끝에 마디가 그려졌는지 먼저 보고, 마디-배 구간(λ/4)이 몇 개인지 센다. 닫힌 관은 그 수가 항상 홀수다.\n\n## 4. 공명관 실험(resonance tube lab)\n- 소리굽쇠를 관 입구에 대고 물높이(또는 피스톤)로 공기 기둥 길이를 바꾸면 L ≈ λ/4, 3λ/4, 5λ/4 …에서 소리가 크게 울린다(닫힌 관).\n- 연속 공명 길이의 차 = λ/2 → λ와 v = fλ를 구한다.\n- **끝 보정(end correction)**: 열린 끝의 실제 변위 배가 입구보다 약간 바깥이라 첫 공명 길이가 λ/4보다 조금 짧게 측정된다. 길이의 **차**를 쓰면 이 보정이 지워진다.\n\n~~~python\nf = 512.0                 # 소리굽쇠 (Hz)\nL1, L2 = 0.160, 0.495     # 측정한 연속 공명 길이 (m), 예시 데이터\nlam = 2 * (L2 - L1)\nv = f * lam\nend_corr_cm = (lam / 4 - L1) * 100\nprint(f'lambda = {lam:.3f} m, v = {v:.0f} m/s, end correction = {end_corr_cm:.2f} cm')\nassert round(v) == 343 and end_corr_cm > 0\n~~~\n\n## 5. 문제 푸는 절차\n~~~text\n① 계 분류: 줄 / 열린-열린 관 / 닫힌 관\n② 끝 조건 → 허용 파장: 2L/n 또는 4L/n(홀수 n)\n③ 속력: 줄 v = √(T/μ), 관 v = 343 m/s(20 °C) 또는 온도식\n④ f_n = v/λ_n, \"몇 번째 harmonic\"인지 \"몇 번째 overtone\"인지 확인\n⑤ 검산: 닫힌 관에 짝수 배음이 나오면 오류, f는 L에 반비례\n~~~\n\n## 6. 흔한 오개념과 함정\n- **줄 기본음 λ = L**: 양 끝 마디 사이에 배 하나 → 반 파장이 L. λ₁ = 2L.\n- **닫힌 관에 2f₁**: 닫힌 관은 홀수 배음만. 기본음 다음 공명은 3f₁.\n- **열린 끝 = 마디**: 열린 끝은 공기가 가장 자유롭게 움직이는 **변위 배**(압력 마디)다.\n- **장력 2배 → 진동수 2배**: v = √(T/μ)이므로 √2배.\n- **첫 공명 길이로 바로 v 계산**: 끝 보정 때문에 약간 작은 v가 나온다. 연속 공명 길이 차를 쓴다.\n- **\"정상파는 에너지를 운반한다\"**: 반대 방향 두 파의 에너지 흐름이 상쇄되어 정상파 자체는 한쪽으로 에너지를 운반하지 않는다. 마디에서도 매질은 압력(또는 장력) 변화를 겪는다.\n\n## 7. 초음파로 가는 다리\n- 압전 소자(piezoelectric element)는 두께 방향으로 반 파장 정상파가 서는 진동수에서 강하게 공진한다: f₀ = c_소자/(2 × 두께). 얇을수록 고주파 변환자(상세는 \"압전 효과와 변환자\").\n- 정상파·공명 개념은 \"왜 특정 주파수가 잘 나오는가\"를 설명하는 공통 언어다. 실제 변환자는 짧은 펄스를 위해 공진을 일부러 빨리 가라앉힌다(감쇠재, backing material — 상세는 \"배음·음색·주파수 성분\"의 대역폭 부분).\n\n> 메타인지 포인트: 식을 쓰기 전에 끝에 마디가 오는지 배가 오는지 그림을 먼저 그리고, 거기서 λ = 2L 또는 4L을 스스로 유도할 수 있는지 확인하세요. 유도할 수 있으면 닫힌 관의 홀수 배음은 외울 필요가 없습니다.",
 "sum": "정상파는 반대 방향으로 진행하는 두 파의 간섭으로 생기며, 마디 간격은 λ/2이고 경계 조건이 허용 파장을 정한다. 양 끝 고정 줄과 열린-열린 관은 f_n = n·v/(2L)로 모든 배음이, 닫힌 관은 f_n = n·v/(4L)로 홀수 배음만 생긴다. 줄의 속력은 v = √(T/μ)이고, 공명관 실험은 연속 공명 길이 차(λ/2)로 끝 보정 없이 음속을 구한다.",
 "terms": [
  {
   "en": "standing wave",
   "ko": "정상파",
   "d": "반대 방향 두 파의 간섭으로 제자리에서 진동하는 파동 모양"
  },
  {
   "en": "node",
   "ko": "마디",
   "d": "진폭 0인 점. 이웃 마디 간격 λ/2"
  },
  {
   "en": "antinode",
   "ko": "배",
   "d": "진폭 최대인 점. 마디와 λ/4 떨어짐"
  },
  {
   "en": "fundamental frequency (first harmonic)",
   "ko": "기본 진동수(제1배음)",
   "d": "가장 낮은 공명 진동수 f₁"
  },
  {
   "en": "harmonic number n",
   "ko": "배음 번호",
   "d": "f_n = n·f₁. 닫힌 관은 홀수 n만"
  },
  {
   "en": "linear mass density (μ)",
   "ko": "선밀도",
   "d": "줄 단위 길이당 질량(kg/m). v = √(T/μ)"
  },
  {
   "en": "tension",
   "ko": "장력",
   "d": "줄을 당기는 힘(N). 클수록 파동 속력·음 높이 상승"
  },
  {
   "en": "open-open tube / closed-end tube",
   "ko": "열린 관 / 닫힌 관",
   "d": "양쪽 열림 vs 한쪽 닫힘. \"open at both ends\", \"closed at one end\""
  },
  {
   "en": "end correction",
   "ko": "끝 보정",
   "d": "열린 끝의 실제 변위 배가 입구보다 약간 바깥에 있는 효과"
  },
  {
   "en": "resonance",
   "ko": "공명",
   "d": "외부 진동수가 계의 고유 진동수와 맞아 진폭이 커지는 현상"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A guitar string is 0.65 m long between its fixed ends, and waves travel on it at 286 m/s. Find the fundamental frequency and the frequency of the third harmonic.",
   "steps": [
    "① 양 끝 고정: λ₁ = 2L = 1.30 m",
    "② f₁ = v/λ₁ = 286/1.30 = 220 Hz",
    "③ f₃ = 3f₁ = 660 Hz"
   ],
   "ans": "f₁ = 220 Hz, f₃ = 660 Hz",
   "py": "f1 = 286 / (2 * 0.65)\nf3 = 3 * f1\nassert round(f1) == 220 and round(f3) == 660\nprint(f'f1 = {f1:.0f} Hz, f3 = {f3:.0f} Hz')"
  },
  {
   "lvl": 2,
   "q": "A string under tension 80 N has a linear mass density of 5.0 × 10⁻⁴ kg/m and a length of 0.80 m between fixed ends. Determine the wave speed and the fundamental frequency.",
   "steps": [
    "① v = √(T/μ) = √(80 / 5.0×10⁻⁴) = √(1.6×10⁵) = 4.0×10² m/s",
    "② f₁ = v/(2L) = 400/1.60 = 250 Hz",
    "③ 검산: 단위 √(N/(kg/m)) = m/s ✓"
   ],
   "ans": "v = 4.0 × 10² m/s, f₁ = 2.5 × 10² Hz",
   "py": "import math\nv = math.sqrt(80 / 5.0e-4)\nf1 = v / (2 * 0.80)\nassert math.isclose(v, 400) and math.isclose(f1, 250)\nprint(f'v = {v:.0f} m/s, f1 = {f1:.0f} Hz')"
  },
  {
   "lvl": 2,
   "q": "What happens to the fundamental frequency of a string if (a) the tension is quadrupled, (b) the tension is doubled, (c) the length is halved with the same tension?",
   "steps": [
    "① f ∝ v/L, v ∝ √T",
    "② (a) √4 = 2 → ×2",
    "③ (b) √2 → ×1.41",
    "④ (c) L ×½ → f ×2"
   ],
   "ans": "(a) ×2 (b) ×1.41 (c) ×2",
   "py": "import math\na, b, c = math.sqrt(4), math.sqrt(2), 1 / 0.5\nassert a == 2 and abs(b - 1.41) < 0.005 and c == 2\nprint(a, round(b, 2), c)"
  },
  {
   "lvl": 2,
   "q": "A pipe 0.25 m long is closed at one end. The speed of sound is 343 m/s. Find the fundamental frequency and the next resonant frequency. Round to three significant figures.",
   "steps": [
    "① 닫힌 관: λ₁ = 4L = 1.00 m",
    "② f₁ = 343/1.00 = 343 Hz",
    "③ 다음 공명은 홀수 배음 n = 3: f₃ = 3 × 343 = 1029 Hz ≈ 1.03×10³ Hz",
    "④ 함정: 2f₁ = 686 Hz는 닫힌 관에 없음"
   ],
   "ans": "343 Hz, 1.03 × 10³ Hz",
   "py": "f1 = 343 / (4 * 0.25)\nf3 = 3 * f1\nassert round(f1) == 343 and round(f3, -1) == 1030\nprint(f'f1 = {f1:.0f} Hz, next = {f3:.0f} Hz')"
  },
  {
   "lvl": 3,
   "q": "In a resonance-tube lab, a 512 Hz tuning fork produces resonance at air-column lengths of 16.0 cm and 49.5 cm (successive resonances, example data). Determine the wavelength and the speed of sound. Why is it better to use the difference of the two lengths than the first length alone?",
   "steps": [
    "① 연속 공명 길이 차 = λ/2 = 49.5 − 16.0 = 33.5 cm",
    "② λ = 67.0 cm = 0.670 m",
    "③ v = fλ = 512 × 0.670 = 343 m/s",
    "④ 첫 길이만 쓰면 λ = 4 × 0.160 = 0.640 m → v = 328 m/s(끝 보정 때문에 작게 나옴)"
   ],
   "ans": "λ = 0.670 m, v = 343 m/s (차를 쓰면 끝 보정이 상쇄됨)",
   "py": "lam = 2 * (0.495 - 0.160)\nv = 512 * lam\nv_bad = 512 * 4 * 0.160\nassert abs(lam - 0.670) < 1e-9 and round(v) == 343 and round(v_bad) == 328\nprint(f'lambda = {lam:.3f} m, v = {v:.0f} m/s (first length only: {v_bad:.0f} m/s)')"
  },
  {
   "lvl": 3,
   "q": "두께 0.40 mm인 압전 소자 안에서 음속이 4000 m/s(예시 값)이다. 두께 방향 반 파장 공진 조건으로 공진 주파수를 구하고, 두께를 0.20 mm로 줄이면 어떻게 되는지 판단하라.",
   "steps": [
    "① 공진 조건: 두께 = λ/2 → λ = 0.80 mm",
    "② f₀ = c/λ = 4000 / 0.80×10⁻³ = 5.0×10⁶ Hz = 5.0 MHz",
    "③ 두께 ½ → λ ½ → f₀ ×2 = 10 MHz",
    "④ 판단: 얇은 소자 = 고주파 변환자"
   ],
   "ans": "5.0 MHz (0.20 mm면 10 MHz)",
   "py": "f0 = 4000 / (2 * 0.40e-3)\nf_thin = 4000 / (2 * 0.20e-3)\nassert abs(f0 - 5.0e6) < 1 and abs(f_thin - 10e6) < 1\nprint(f'{f0/1e6:.1f} MHz -> {f_thin/1e6:.1f} MHz')"
  }
 ],
 "traps": [
  {
   "wrong": "양 끝이 고정된 길이 L인 줄의 기본 진동에서 파장은 L이다.",
   "why": "기본 진동은 양 끝 마디 사이에 배가 하나뿐이라 줄 길이가 반 파장이다.",
   "fix": "λ₁ = 2L, f₁ = v/(2L)."
  },
  {
   "wrong": "한쪽이 닫힌 관의 기본음이 200 Hz라면 다음 공명 진동수는 400 Hz이다.",
   "why": "닫힌 관은 닫힌 끝 마디·열린 끝 배 조건 때문에 L = nλ/4에서 n이 홀수만 허용된다.",
   "fix": "다음 공명은 3f₁ = 600 Hz, 그다음 5f₁ = 1000 Hz.",
   "py": "print([n * 200 for n in (1, 3, 5)])\nassert 400 not in [n * 200 for n in (1, 3, 5)]"
  },
  {
   "wrong": "관의 열린 끝에서는 공기가 바깥 공기에 막혀 움직이지 못하므로 변위 마디가 된다.",
   "why": "열린 끝은 대기압에 묶여 압력이 거의 변하지 않을 뿐 공기는 가장 자유롭게 움직인다.",
   "fix": "열린 끝 = 변위 배(압력 마디), 닫힌 끝 = 변위 마디(압력 배)."
  },
  {
   "wrong": "기타 줄의 장력을 2배로 높였으니 음 높이(진동수)도 2배가 된다.",
   "why": "진동수는 파동 속력에 비례하고 속력은 장력의 제곱근 v = √(T/μ)에 비례한다.",
   "fix": "장력 ×2 → 진동수 ×√2 ≈ 1.41. 진동수 2배(한 옥타브)에는 장력 4배가 필요.",
   "py": "import math\nprint(round(math.sqrt(2), 2))\nassert math.isclose(math.sqrt(4), 2)"
  }
 ],
 "essay": {
  "q": "정상파가 생기는 원리를 경계 조건으로 설명하고, 줄·열린 관·닫힌 관의 공명 진동수를 비교한 뒤 초음파 변환자의 공진과 연결하라.",
  "intro": "정상파는 반대 방향으로 진행하는 같은 파동 둘이 간섭해 마디와 배가 고정된 진동 모양으로, 경계 조건을 만족하는 파장에서만 생긴다.",
  "body": [
   "고정된 끝은 마디, 열린 관의 끝은 변위 배가 되어야 하므로 길이 L이 허용 파장을 정한다. 이웃 마디 간격은 λ/2, 마디와 배 간격은 λ/4다.",
   "양 끝 고정 줄과 열린-열린 관은 λ_n = 2L/n, f_n = n·v/(2L)로 모든 배음이 생기고, 닫힌 관은 λ_n = 4L/n, f_n = n·v/(4L)로 홀수 배음만 생긴다.",
   "줄에서는 v = √(T/μ)이므로 장력 4배에 진동수 2배이고, 관에서는 공기 음속(온도)이 v를 정한다. 공명관 실험은 연속 공명 길이 차 λ/2를 이용해 끝 보정 없이 음속을 구한다.",
   "압전 소자는 두께 방향 반 파장 공진 조건에서 f₀ = c/(2 × 두께)로 공진하므로 얇은 소자가 고주파 변환자가 된다."
  ],
  "concl": "결국 정상파는 \"길이와 경계가 파장을, 매질이 속력을 정하고, 둘이 진동수를 정한다\"는 인과로 요약되며 이것이 악기와 변환자 공진을 함께 설명한다.",
  "kw": [
   "node",
   "antinode",
   "boundary",
   "2L",
   "4L",
   "odd harmonics",
   "√(T/μ)",
   "resonance"
  ]
 },
 "rel": [
  "wv-superposition-interference",
  "wv-harmonics-timbre",
  "ea-piezo-transducer"
 ],
 "runs": [
  "n   open-open tube   closed pipe   (L = 0.50 m, v = 343 m/s)\n1    343.0 Hz    171.5 Hz\n2    686.0 Hz \n3   1029.0 Hz    514.5 Hz\n4   1372.0 Hz \n5   1715.0 Hz    857.5 Hz",
  "lambda = 0.670 m, v = 343 m/s, end correction = 0.75 cm"
 ]
},
{
 "id": "wv-harmonics-timbre",
 "s": "wv",
 "area": "파동·소리",
 "title": "배음·음색·주파수 성분",
 "kw": [
  "harmonics",
  "overtone",
  "timbre",
  "Fourier analysis",
  "frequency spectrum",
  "bandwidth",
  "quality factor (Q)",
  "harmonic imaging"
 ],
 "cues": [
  [
   "같은 음 높이(pitch)의 피아노와 바이올린 소리가 다르게 들리는 이유는 무엇인가?",
   "기본 진동수는 같지만 함께 섞인 배음(harmonics)들의 상대적 세기(스펙트럼)와 소리의 시작·감쇠 모양(envelope)이 다르기 때문이다. 이 차이를 음색(timbre, TAM-ber)이라 한다."
  ],
  [
   "배음(harmonic)과 상음(overtone)의 번호는 어떻게 다르며, 닫힌 관에서는 어떻게 되는가?",
   "제n배음은 f_n = n·f₁이고 기본음이 제1배음이다. 상음은 기본음 위의 공명을 순서대로 센 것이라, 모든 배음이 있는 줄에서는 제1상음 = 제2배음, 홀수 배음만 있는 닫힌 관에서는 제1상음 = 제3배음이다."
  ],
  [
   "푸리에 분석(Fourier analysis)의 핵심 아이디어는 무엇인가?",
   "주기적인 복합파는 기본 진동수와 그 정수배 진동수의 사인파들을 알맞은 진폭·위상으로 더한 것으로 나타낼 수 있다. 각 성분의 진폭을 진동수별로 그린 것이 주파수 스펙트럼이다."
  ],
  [
   "펄스 길이와 대역폭(bandwidth)은 어떤 관계이고, 초음파에서 왜 짧은 펄스를 원하는가?",
   "펄스가 짧을수록 그 펄스를 만드는 데 필요한 주파수 범위가 넓어진다(대역폭은 펄스 지속시간에 대략 반비례). 짧은 펄스는 축 분해능을 좋게 하므로 영상용 변환자는 광대역(broadband)·낮은 Q를 지향한다."
  ],
  [
   "주파수 성분 문제에서 \"배음 계산\"과 \"대역폭 판단\" 중 무엇을 쓸지 어떻게 고르는가?",
   "주기적으로 계속되는 소리(악기, 연속파)라 성분이 정수배로 띄엄띄엄 있으면 배음 f_n = n·f₁으로 계산한다. 몇 주기만 지속되는 펄스라 성분이 넓게 퍼져 있으면 펄스 지속시간으로 대역폭·Q를 판단한다."
  ],
  [
   "조직 고조파 영상(tissue harmonic imaging)에서 2f₀ 성분은 어디서 생기는가?",
   "변환자는 기본 주파수 f₀로 송신하고, 높은 압력에서 조직이 비선형으로 반응해 압축부가 희박부보다 조금 빨리 진행하면서 파형이 일그러져 2f₀ 같은 고조파 에너지가 생긴다. 장비는 이 고조파 성분을 골라 수신해 영상을 만든다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **배음(harmonics)**: 기본 진동수 f₁의 정수배 f_n = n·f₁. 기본음 = 제1배음.\n- **상음(overtone)**: 기본음 위로 실제 존재하는 공명을 순서대로 센 이름. 줄: 제1상음 = 제2배음. 닫힌 관: 제1상음 = 제3배음.\n- **음색(timbre)**: 음 높이(기본 진동수)와 크기가 같아도 배음 구성(스펙트럼)과 시작·감쇠 모양이 달라 생기는 소리의 개성.\n- **푸리에 직관**: 복잡한 주기파 = 사인파들의 합. 반대로 어떤 파형이든 \"어떤 진동수가 얼마나 들어 있나\"(스펙트럼)로 볼 수 있다.\n- **대역폭(bandwidth)**: 펄스가 포함한 주파수 범위. 짧은 펄스 ↔ 넓은 대역폭.\n\n## 2. 원리: 왜 배음이 생기나\n현이나 관은 경계 조건을 만족하는 여러 정상파 모드를 가진다(상세는 \"정상파: 줄과 관\"). 실제로 뜯거나 불면 여러 모드가 **동시에** 들뜨고, 각 모드는 자기 진동수로 진동한다. 귀는 가장 낮은 공통 주기(기본 진동수)를 음 높이로, 나머지 배음의 비율을 음색으로 듣는다.\n\n| 계 | 존재하는 배음 | 제1상음 | 제2상음 |\n|---|---|---|---|\n| 줄 (양 끝 고정) | 1, 2, 3, 4 … | 2f₁ | 3f₁ |\n| 열린-열린 관 | 1, 2, 3, 4 … | 2f₁ | 3f₁ |\n| 닫힌 관 | 1, 3, 5 … | 3f₁ | 5f₁ |\n\n### 무엇이 무엇을 결정하나\n| 듣는 성질 | 물리량 |\n|---|---|\n| 음 높이(pitch) | 주로 기본 진동수 f₁ |\n| 크기(loudness) | 세기(진폭²), dB |\n| 음색(timbre) | 배음들의 상대 진폭(스펙트럼) + 시간 포락선(attack, decay) |\n| 파형 모양 | 성분들의 진폭과 위상의 조합 |\n\n## 3. 푸리에 직관: 사각파 만들기\n- 사각파(square wave)는 **홀수 배음만**, 진폭이 1/n씩 줄어드는 사인파의 합이다: (4/π)[sin ωt + (1/3)sin 3ωt + (1/5)sin 5ωt + …].\n- 성분을 더할수록 모서리가 날카로워진다 → **급격한 변화(모서리, 짧은 펄스)일수록 높은 주파수 성분이 필요**하다. 이것이 대역폭 개념의 씨앗이다.\n\n~~~python\nimport math\ndef square_partial(t_frac, n_max):          # t_frac: 주기에 대한 시간 비율\n    s = 0.0\n    for n in range(1, n_max + 1, 2):\n        s += math.sin(2 * math.pi * n * t_frac) / n\n    return 4 / math.pi * s\nfor n_max in (1, 3, 9, 99):\n    print(f'harmonics up to {n_max:>2}: value at T/4 = {square_partial(0.25, n_max):.3f}')\n# 성분이 많아질수록 이상적인 값 1에 가까워짐, 5배음 진폭은 기본음의 1/5\nassert abs(square_partial(0.25, 999) - 1) < 0.002\nprint('5th harmonic / fundamental =', 1 / 5, '->', round(20 * math.log10(1 / 5), 1), 'dB')\n~~~\n\n## 4. 펄스와 대역폭, Q\n- 몇 주기만 지속되는 펄스는 하나의 진동수로 설명되지 않는다. 중심 주파수 f₀ 주변으로 **퍼진 스펙트럼**을 가진다.\n- 대역폭은 펄스 지속시간에 **대략 반비례**한다(대역폭을 재는 기준에 따라 계수가 달라 \"대략 1/τ 수준\"으로 기억).\n- **Q factor** = f₀ / 대역폭. 펄스 주기 수가 적을수록 Q가 낮다(광대역, broadband).\n- 영상용 변환자는 짧은 펄스(좋은 축 분해능)를 위해 감쇠재(backing material)로 진동을 빨리 멈춰 **낮은 Q·넓은 대역폭**을 만든다. 연속파(CW) 도플러는 반대로 좁은 대역폭이 유리하다.\n\n~~~python\nimport math, cmath\ndef bw_6db(cycles, fs=40):                 # 주파수 단위: f0 = 1\n    n = int(cycles * fs)\n    x = [math.sin(2 * math.pi * k / fs) for k in range(n)]\n    fr = [i * 0.005 for i in range(1, 400)]\n    m = [abs(sum(x[k] * cmath.exp(-2j * math.pi * f * k / fs) for k in range(n))) for f in fr]\n    band = [f for f, v in zip(fr, m) if v >= max(m) / 2]\n    return max(band) - min(band)\nw = {N: bw_6db(N) for N in (2, 4, 8)}\nfor N, b in w.items():\n    print(f'{N} cycles: -6 dB bandwidth = {b:.2f} f0, Q = {1/b:.1f}')\nassert w[2] > w[4] > w[8] and abs(w[2] / w[8] - 4) < 0.3   # 펄스 4배 길이 -> 대역폭 약 1/4\n~~~\n\n## 5. 초음파로 가는 다리: 고조파 영상(harmonic imaging)\n- 소리가 약할 때 매질은 선형으로 반응해 파형이 유지된다. 압력이 크면 압축부가 희박부보다 조금 빨리 진행해(비선형 전파, nonlinear propagation) 사인파가 점점 일그러지고 **2f₀, 3f₀ … 성분이 생긴다**.\n- 조직 고조파 영상: f₀로 **송신**하고 조직 안에서 생긴 **2f₀를 수신**한다. 변환자가 2f₀를 직접 보내는 것이 아니다.\n- 고조파는 빔 중심(압력이 큰 곳)에서 주로 생겨, 일반적으로 빔이 좁아지고 얕은 곳의 잡음(clutter)이 줄어 영상이 깨끗해지는 쪽으로 설명된다. 기본 성분과 고조파 성분이 겹치지 않도록 대역폭 관리가 필요하다는 것이 대가다.\n- 초음파 조영제 미세기포(microbubble)도 비선형으로 진동해 고조파를 내므로 같은 원리로 분리해 볼 수 있다(장비 세부는 SPI 과정에서).\n\n## 6. 문제 푸는 절차\n~~~text\n① 주기파인가 펄스인가: 주기파 → 배음 f_n = n·f₁ / 펄스 → 대역폭·Q\n② 계의 종류: 줄·열린관(모든 n) / 닫힌관(홀수 n)\n③ 용어 번역: \"first overtone\" → 줄 2f₁, 닫힌관 3f₁\n④ 초음파: 송신 f₀, 고조파 수신 2f₀, λ = 1540/f\n⑤ 검산: 배음은 정수배, 펄스가 짧아지면 대역폭 증가·Q 감소\n~~~\n\n## 7. 흔한 오개념과 함정\n- **overtone = harmonic 번호**: 제1상음은 제1배음(기본음)이 아니다. 줄에서는 제2배음, 닫힌 관에서는 제3배음.\n- **같은 음 높이 = 같은 파형**: 기본 진동수만 같을 뿐 배음 비율이 달라 파형과 음색이 다르다.\n- **짧은 펄스 = 좁은 대역폭**: 반대다. 짧을수록 넓다.\n- **\"고조파 영상은 2f₀로 송신한다\"**: f₀로 보내고 조직이 만든 2f₀를 받는다.\n- **스펙트럼의 성분은 수학적 허구**: 각 성분은 필터로 실제로 분리·측정할 수 있는 물리적 실체다(이퀄라이저, 장비의 대역 필터).\n\n> 메타인지 포인트: 한 소리를 \"음 높이·크기·음색\"으로 나누고 각각을 f₁·세기·스펙트럼이라는 물리량에 바로 대응시킬 수 있는지 점검하세요. 그리고 \"펄스를 짧게 하면?\"이라는 질문에 축 분해능↑, 대역폭↑, Q↓를 한 번에 말할 수 있으면 이 주제를 연결해서 이해한 것입니다.",
 "sum": "배음은 기본 진동수의 정수배(f_n = n·f₁)이며 줄·열린 관은 모든 배음, 닫힌 관은 홀수 배음만 가진다. 음색은 배음들의 상대 진폭과 시간 포락선이 정하고, 푸리에 분석은 복합파를 사인파 성분의 합(스펙트럼)으로 본다. 짧은 펄스일수록 대역폭이 넓고 Q가 낮으며, 조직 고조파 영상은 f₀로 송신하고 비선형 전파로 생긴 2f₀를 수신한다.",
 "terms": [
  {
   "en": "harmonic",
   "ko": "배음(조화음)",
   "d": "f_n = n·f₁. 기본음이 제1배음"
  },
  {
   "en": "overtone",
   "ko": "상음",
   "d": "기본음 위의 공명 순번. \"first overtone\"이 줄에서는 2f₁, 닫힌 관에서는 3f₁"
  },
  {
   "en": "fundamental",
   "ko": "기본음",
   "d": "가장 낮은 진동수 성분 f₁. 음 높이를 주로 결정"
  },
  {
   "en": "timbre (TAM-ber)",
   "ko": "음색",
   "d": "배음 구성과 포락선이 만드는 소리의 개성"
  },
  {
   "en": "Fourier analysis",
   "ko": "푸리에 분석",
   "d": "복합파를 사인파 성분으로 분해하는 방법"
  },
  {
   "en": "frequency spectrum",
   "ko": "주파수 스펙트럼",
   "d": "진동수별 성분 크기를 나타낸 그림"
  },
  {
   "en": "bandwidth",
   "ko": "대역폭",
   "d": "펄스가 포함한 주파수 범위. 짧은 펄스일수록 넓음"
  },
  {
   "en": "quality factor (Q)",
   "ko": "품질 계수",
   "d": "Q = f₀/bandwidth. 영상용 변환자는 낮은 Q"
  },
  {
   "en": "nonlinear propagation",
   "ko": "비선형 전파",
   "d": "높은 압력에서 파형이 일그러져 고조파가 생기는 현상"
  },
  {
   "en": "tissue harmonic imaging (THI)",
   "ko": "조직 고조파 영상",
   "d": "f₀ 송신, 조직에서 생긴 2f₀ 수신"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A string vibrates with a fundamental frequency of 196 Hz. What are the frequencies of its second and third harmonics?",
   "steps": [
    "① f_n = n·f₁",
    "② f₂ = 2 × 196 = 392 Hz",
    "③ f₃ = 3 × 196 = 588 Hz"
   ],
   "ans": "392 Hz, 588 Hz",
   "py": "f1 = 196\nassert (2 * f1, 3 * f1) == (392, 588)\nprint(2 * f1, 'Hz,', 3 * f1, 'Hz')"
  },
  {
   "lvl": 2,
   "q": "A pipe closed at one end has a fundamental frequency of 110 Hz. What are the frequencies of its first and second overtones?",
   "steps": [
    "① 닫힌 관: 홀수 배음만 (1, 3, 5 …)",
    "② 제1상음 = 제3배음 = 3 × 110 = 330 Hz",
    "③ 제2상음 = 제5배음 = 5 × 110 = 550 Hz",
    "④ 함정: 220 Hz는 존재하지 않음"
   ],
   "ans": "330 Hz, 550 Hz",
   "py": "f1 = 110\novertones = [n * f1 for n in (3, 5)]\nassert overtones == [330, 550] and 220 not in [n * f1 for n in (1, 3, 5, 7)]\nprint(overtones)"
  },
  {
   "lvl": 2,
   "q": "In tissue harmonic imaging, a transducer transmits at 3.0 MHz and the system receives the second harmonic. What frequency is received, and what are the wavelengths in soft tissue (1540 m/s) at the transmit and receive frequencies? Give wavelengths in mm to three significant figures.",
   "steps": [
    "① 수신 = 2f₀ = 6.0 MHz",
    "② λ(3.0 MHz) = 1540 / 3.0×10⁶ = 5.13×10⁻⁴ m = 0.513 mm",
    "③ λ(6.0 MHz) = 0.257 mm",
    "④ 판단: 진동수 2배 → 파장 절반"
   ],
   "ans": "6.0 MHz; 0.513 mm → 0.257 mm",
   "py": "l3 = 1540 / 3.0e6 * 1e3\nl6 = 1540 / 6.0e6 * 1e3\nassert round(l3, 3) == 0.513 and round(l6, 3) == 0.257\nprint(f'{l3:.3f} mm -> {l6:.3f} mm')"
  },
  {
   "lvl": 3,
   "q": "An imaging pulse contains 3 cycles at 5.0 MHz. Determine the pulse duration in μs. Using the rough rule bandwidth ≈ 1/(pulse duration), estimate the bandwidth and the quality factor Q = f₀/bandwidth. What happens to Q if the pulse is shortened to 2 cycles?",
   "steps": [
    "① 주기 T = 1/f = 0.20 μs",
    "② 펄스 지속시간 τ = 3 × 0.20 = 0.60 μs",
    "③ 대역폭 ≈ 1/τ = 1.7 MHz (근사)",
    "④ Q ≈ 5.0/1.67 = 3.0",
    "⑤ 2주기: τ = 0.40 μs → 대역폭 ≈ 2.5 MHz, Q ≈ 2.0 (낮아짐)"
   ],
   "ans": "τ = 0.60 μs, 대역폭 약 1.7 MHz, Q 약 3 (2주기면 Q 약 2로 감소)",
   "py": "f0 = 5.0e6\ntau = 3 / f0\nbw = 1 / tau\nQ = f0 / bw\nQ2 = f0 / (1 / (2 / f0))\nassert abs(tau * 1e6 - 0.60) < 1e-9 and round(bw / 1e6, 1) == 1.7 and round(Q, 1) == 3.0 and round(Q2, 1) == 2.0\nprint(f'tau = {tau*1e6:.2f} us, BW ~ {bw/1e6:.1f} MHz, Q ~ {Q:.1f} (2 cycles: {Q2:.1f})')"
  },
  {
   "lvl": 3,
   "q": "사각파는 홀수 배음만 가지며 제n배음의 진폭이 기본음의 1/n이다. 제5배음의 진폭은 기본음의 몇 배이고, 이를 dB(진폭 비)로 나타내면 얼마인가? 제2배음의 진폭은 얼마인가?",
   "steps": [
    "① 제5배음 진폭 비 = 1/5 = 0.20",
    "② dB = 20 log₁₀(0.20) = −14.0 dB (진폭이므로 20 log)",
    "③ 제2배음: 짝수 배음이므로 0"
   ],
   "ans": "0.20배, 약 −14.0 dB; 제2배음은 0",
   "py": "import math\nr5 = 1 / 5\ndb = 20 * math.log10(r5)\nassert math.isclose(r5, 0.20) and round(db, 1) == -14.0\nprint(f'ratio = {r5:.2f}, {db:.1f} dB, 2nd harmonic = 0')"
  }
 ],
 "traps": [
  {
   "wrong": "기타 줄의 \"first overtone\"은 기본음 자체이므로 f₁과 같다.",
   "why": "overtone은 기본음 위의 공명을 세는 이름이다. 기본음은 first harmonic이다.",
   "fix": "줄: first overtone = second harmonic = 2f₁. 닫힌 관: first overtone = third harmonic = 3f₁."
  },
  {
   "wrong": "피아노와 플루트가 같은 440 Hz 음을 내면 파형도 같아야 한다. 진동수가 같기 때문이다.",
   "why": "같은 것은 기본 진동수(음 높이)뿐이다. 배음의 상대 진폭과 위상, 시간 포락선이 달라 파형과 음색이 다르다.",
   "fix": "음 높이 ↔ f₁, 음색 ↔ 스펙트럼(배음 구성) + 포락선."
  },
  {
   "wrong": "펄스를 짧게 만들면 주파수가 하나로 더 깨끗해져 대역폭이 좁아진다.",
   "why": "짧은 시간에 급격히 변하는 신호를 만들려면 더 많은 주파수 성분이 필요하다. 대역폭은 펄스 길이에 대략 반비례한다.",
   "fix": "짧은 펄스 → 넓은 대역폭, 낮은 Q, 좋은 축 분해능.",
   "py": "f0 = 5e6\nfor cyc in (2, 4, 8):\n    print(cyc, 'cycles -> BW ~', round(f0 / cyc / 1e6, 2), 'MHz')\nassert f0 / 2 > f0 / 8"
  },
  {
   "wrong": "조직 고조파 영상에서는 변환자가 2f₀ 주파수를 송신해 해상도를 높인다.",
   "why": "변환자는 f₀로 송신한다. 2f₀는 조직 안에서 비선형 전파로 생긴 성분이다.",
   "fix": "송신 f₀ → 조직에서 2f₀ 생성 → 장비가 2f₀를 골라 수신."
  }
 ],
 "essay": {
  "q": "배음과 음색을 푸리에 관점에서 설명하고, 펄스 길이와 대역폭의 관계를 거쳐 조직 고조파 영상의 원리까지 연결해 서술하라.",
  "intro": "현이나 관은 여러 정상파 모드를 동시에 가지므로 실제 소리는 기본음과 그 정수배인 배음들의 합이다.",
  "body": [
   "배음은 f_n = n·f₁이며 줄·열린 관은 모든 배음을, 닫힌 관은 홀수 배음만 가진다. 상음 번호는 존재하는 공명을 세므로 계에 따라 배음 번호와 다르다.",
   "음 높이는 주로 기본 진동수가, 음색은 배음들의 상대 진폭과 시간 포락선이 정한다. 푸리에 분석은 복합파를 사인파 성분으로 분해해 이를 스펙트럼으로 보여 준다.",
   "급격한 변화일수록 높은 주파수 성분이 필요하므로 짧은 펄스는 넓은 대역폭과 낮은 Q를 가진다. 영상용 변환자는 축 분해능을 위해 짧은 펄스, 광대역을 쓴다.",
   "높은 압력에서는 비선형 전파로 파형이 일그러져 2f₀ 성분이 생긴다. 조직 고조파 영상은 f₀로 송신하고 이 2f₀를 수신해 영상의 잡음을 줄이는 방향으로 활용한다."
  ],
  "concl": "따라서 \"소리를 주파수 성분의 합으로 본다\"는 하나의 관점이 악기의 음색, 펄스의 대역폭, 고조파 영상을 함께 설명한다.",
  "kw": [
   "harmonic",
   "overtone",
   "timbre",
   "Fourier",
   "spectrum",
   "bandwidth",
   "Q",
   "nonlinear"
  ]
 },
 "rel": [
  "wv-standing-waves",
  "ea-resolution",
  "ea-piezo-transducer"
 ],
 "runs": [
  "harmonics up to  1: value at T/4 = 1.273\nharmonics up to  3: value at T/4 = 0.849\nharmonics up to  9: value at T/4 = 1.063\nharmonics up to 99: value at T/4 = 0.994\n5th harmonic / fundamental = 0.2 -> -14.0 dB",
  "2 cycles: -6 dB bandwidth = 0.60 f0, Q = 1.7\n4 cycles: -6 dB bandwidth = 0.30 f0, Q = 3.4\n8 cycles: -6 dB bandwidth = 0.15 f0, Q = 6.9"
 ]
}
);
