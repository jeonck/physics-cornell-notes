/* 일반물리 코넬 노트 데이터 (mc1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "mc-course-map",
 "s": "mc",
 "area": "측정·운동",
 "title": "과목 지도: PHYS 1410과 초음파 과정의 물리",
 "kw": [
  "PHYS 1410 Applied Physics",
  "prerequisite",
  "student learning outcome",
  "lab report",
  "WebAssign",
  "SPI exam",
  "conceptual understanding"
 ],
 "cues": [
  [
   "ACC 초음파 Traditional 과정에 지원할 때 물리 선수과목으로 무엇이 인정되고 무엇이 인정되지 않는가? 수강 신청 전 판단 기준은?",
   "필수는 PHYS 1410 Applied Physics이고, PHYS 1401 General College Physics I 또는 PHYS 1402 General College Physics II가 대체로 인정된다. PHYS 1405·1407 Conceptual Physics와 실험(lab) 없는 3학점 물리는 불인정이다. 판단 기준은 과목 번호와 실험 포함 여부를 공식 지원 안내 목록과 직접 대조하는 것이다."
  ],
  [
   "초음파 과정은 왜 일반물리를 선수과목으로 요구하는가? \"무엇이 무엇을 결정하나\"의 관점으로 설명하라.",
   "초음파 영상은 음파가 매질을 지나고 경계에서 반사되어 돌아오는 시간을 거리로 바꾼 것이다. 음속은 매질의 밀도·탄성이, 진동수는 변환자(음원)가, 반사량은 음향 임피던스 차이가, 도플러 편이는 혈류 속도와 각도가 결정한다. 이 인과 사슬을 이해해야 영상 최적화와 인공물 판단이 가능하다."
  ],
  [
   "강의계획서 SLO 10개 중 ARDMS SPI의 Apply Doppler Concepts(34%) 도메인과 가장 직접 연결되는 것은 무엇이고, 학습 우선순위를 어떻게 정해야 하나?",
   "SLO ⑧ 파동·진동(Doppler shift, standing waves, harmonics, reflection, refraction, transmission)이 가장 직접 연결된다. 다만 도플러 식의 cos θ는 벡터 성분, 혈류역학은 ⑦ 유체에서 오므로 ⑧만 따로 공부하면 기반이 빈다. 순서는 측정·비례 → 벡터·운동 → 유체 → 파동·도플러가 효율적이다."
  ],
  [
   "한 분반의 성적 구조(실험 25%, 시험 2회 각 15%, 종합 기말 30%, 숙제 10%, 출석 5%)에서 C를 받기 위해 평균 외에 반드시 확인할 조건은?",
   "강의 부분과 실험 부분이 각각 70% 이상이어야 C가 된다. 전체 가중 평균이 높아도 실험이 70% 미만이면 C를 받지 못하므로 두 부분을 따로 관리해야 한다. 성적 구조는 분반마다 다를 수 있으니 자기 강의계획서를 확인한다."
  ],
  [
   "\"The emphasis of this course is on conceptual understanding, NOT memorization.\"에서 개념 이해란 구체적으로 무엇을 할 수 있다는 뜻인가?",
   "상황을 보고 어떤 원리(모델)를 쓸지 고르고, 변수가 바뀌면 결과가 어떻게 변하는지 비례로 예측하고, 단위·크기·극한으로 답을 검산할 수 있다는 뜻이다. 계산을 안 한다는 뜻이 아니며 SLO에 뉴턴 법칙·유체·옴의 법칙 정량 풀이가 포함되어 있다."
  ],
  [
   "WebAssign 문제에서 \"starts from rest\", \"at constant velocity\", \"neglect air resistance\", \"round-trip\"은 각각 식에서 어떤 조건이 되는가?",
   "starts from rest는 v₀ = 0, at constant velocity는 a = 0(알짜힘 0), neglect air resistance는 공기저항 무시(포물체의 수평 가속도 0), round-trip은 왕복이므로 이동 거리가 편도의 2배다. 초음파 펄스-에코에서도 왕복 때문에 깊이 = c·t/2가 된다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 오스틴 ACC(Austin Community College) 진단 초음파(Diagnostic Medical Sonography) Traditional 과정의 물리 필수 선수과목은 **PHYS 1410 Applied Physics**다. 강의계획서 한 분반 설명에는 \"designed for students entering ACC's Sonography program\"이라고 적혀 있다.\n- 대체 인정: **PHYS 1401 General College Physics I** 또는 **PHYS 1402 General College Physics II**. 불인정: **PHYS 1405·1407 Conceptual Physics**, 실험(lab) 없는 3학점 물리.\n- PHYS 1410의 선수는 **MATH 1314 College Algebra**(C 이상). 즉 순서는 대수 → 물리다.\n- 과목 성격: 개념 이해 중심(conceptual understanding, NOT memorization)이지만 SLO에 정량 풀이가 들어 있다. 공학용(과학) 계산기 필수, 휴대폰 계산기 불가.\n- 초음파 과정 중에는 ARDMS SPI(Sonography Principles and Instrumentation) 시험을 본다. 이 과목은 그 시험의 물리 바닥이다.\n\n## 2. 지원 요건 지도 — 무엇이 인정되나\n| 과목 | 상태 | 판단 포인트 |\n|---|---|---|\n| PHYS 1410 Applied Physics | 필수(기준 과목) | 초음파 진학생을 염두에 둔 응용 물리 |\n| PHYS 1401 General College Physics I | 대체 인정 | 일반물리 I |\n| PHYS 1402 General College Physics II | 대체 인정 | 일반물리 II |\n| PHYS 1405·1407 Conceptual Physics | 불인정 | 이름에 Physics가 있어도 안 됨 |\n| 실험 없는 3학점 물리 | 불인정 | 실험 포함 여부가 핵심 |\n| MATH 1314 College Algebra | 필수 선수 | PHYS 1410의 선수이기도 함 |\n\n선수과목 공통 규칙(ACC 지원 안내 기준):\n- 선수과목 전체 GPA **2.7 이상**, 과목별 **C 이상**\n- 지원 마감 기준 **5년 이내** 이수\n- 재수강은 **1회**까지, 높은 성적을 반영\n- 다른 필수 선수: MATH 1314, BIOL 2401, BIOL 2402, DMSO 1110\n\n> 규정은 바뀔 수 있다. 지원 직전에 ACC 공식 지원 안내 페이지와 자기 성적표를 다시 대조하자.\n\n## 3. 학습 성과 목표(SLO) → 이 사이트 → SPI\n| SLO | 핵심 능력 | 이 사이트 영역 | 초음파·SPI로 이어지는 곳 |\n|---|---|---|---|\n| ① 서술 ↔ 그림·식·모델 | 문장을 모델로 바꾸기 | 측정·운동(비례, 그래프) | 모든 문제 해석 |\n| ② 데이터 수집·분석 | 측정값에서 관계 찾기 | 측정·단위, 비례 추론 | 품질 보증(QA) 측정 |\n| ③ 개념으로 전달 | 왜 그런지 말하기 | 각 주제 답안 연습 | 보고·설명 |\n| ④ 뉴턴 법칙 정량 | 힘 → 가속도 | 힘·에너지·운동량 | 압력·힘의 감각 |\n| ⑤ 보존 법칙 | 전하·에너지·운동량 | 힘·에너지, 전기 | 세기·출력, 에너지 흐름 |\n| ⑥ 탄성·밀도 | 매질의 성질 | 물질·유체·열 | 음속은 매질이 결정 |\n| ⑦ 유체 압력·부력 | 압력 차와 흐름 | 물질·유체·열 | 혈류역학(pressure gradient, resistance) |\n| ⑧ 파동·진동 | 도플러·정상파·반사·굴절·투과 | 진동, 파동·소리, 경계·도플러 | Doppler 34%, 영상 최적화 26% |\n| ⑨ 빛·광학 정성 | EM 스펙트럼·렌즈·회절·얇은 막 간섭 | 빛·전자기파 | 집속·회절의 유비 |\n| ⑩ 옴의 법칙 회로 | V = IR | 전기·자기 | 변환자 전기 신호, 전기 안전 |\n\nSPI Content Outline v24.1(약 110문항, 2시간, 객관식) 도메인과 물리 뿌리:\n| 도메인 | 비중 | 물리 뿌리 |\n|---|---|---|\n| Perform Ultrasound Examinations | 23% | 거리 = 속력 × 시간, 펄스-에코 |\n| Manage Ultrasound Transducers | 7% | 압전 효과, 공진 |\n| Optimize Sonographic Images | 26% | 분해능, 감쇠, TGC, harmonic imaging |\n| Apply Doppler Concepts | 34% | 도플러, 벡터 성분 cos θ, aliasing, 혈류역학 |\n| Provide Clinical Safety & QA | 10% | 에너지·세기, 열·기계적 효과 |\n\n~~~python\n# SPI 도메인 비중으로 대략적인 문항 수 감 잡기 (약 110문항 기준, 실제 배분은 시험마다 다름)\nw = {'Perform exams': 23, 'Transducers': 7, 'Optimize images': 26,\n     'Doppler': 34, 'Safety & QA': 10}\nassert sum(w.values()) == 100\nn_items = 110\nfor k, p in sorted(w.items(), key=lambda kv: -kv[1]):\n    print(f'{k:16s} {p:3d}%  ~{n_items * p / 100:5.1f} items')\nassert round(n_items * w['Doppler'] / 100) == 37\n~~~\n\n## 4. 수업·실험·성적 구조\n- 지정 교재 없음: Physics Classroom 온라인 튜토리얼 + WebAssign 숙제. 일정표에 Hewitt(Conceptual Physics)와 OpenStax College Physics 2e 장이 인용된다. OpenStax는 무료 온라인 교재라 보조 교재로 쓰기 좋다.\n- 실험(lab) 12개: 측정과 비율, 1D 운동, g 측정, 뉴턴 2법칙, 일-에너지, 밀도, 이상기체, SHM, 파동 기초, 음속, 정상파, 도플러. 앞 6개는 역학·물질, 뒤 6개는 기체·진동·파동이다. 마지막 세 실험(음속·정상파·도플러)이 초음파와 가장 가깝다.\n- 한 분반 성적 예: 실험 25%, 시험 2회 각 15%, 종합 기말 30%, 숙제 10%, 출석 5%. **강의·실험 각각 70% 이상**이어야 C.\n\n~~~python\n# 가중 평균 + \"강의·실험 각각 70%\" 관문 (점수는 가상의 예시)\nW = {'lab': 25, 'exam1': 15, 'exam2': 15, 'final': 30, 'hw': 10, 'attend': 5}\nassert sum(W.values()) == 100\n\ndef course(scores):\n    total = sum(W[k] * scores[k] for k in W) / 100\n    lec_w = sum(v for k, v in W.items() if k != 'lab')\n    lecture = sum(W[k] * scores[k] for k in W if k != 'lab') / lec_w\n    passes_c = total >= 70 and lecture >= 70 and scores['lab'] >= 70\n    return round(total, 1), round(lecture, 1), passes_c\n\na = dict(lab=88, exam1=72, exam2=80, final=76, hw=95, attend=100)\nb = dict(lab=65, exam1=85, exam2=85, final=85, hw=85, attend=85)\nfor name, s in (('A', a), ('B', b)):\n    print(name, course(s))\nassert course(a) == (82.1, 80.1, True)\nassert course(b)[0] >= 70 and course(b)[2] is False   # 평균은 넘어도 실험 미달\n~~~\n> 위 코드의 \"강의 부분 = 실험 외 항목의 가중 평균\"은 설명용 가정이다. 실제 계산 방식은 자기 분반 강의계획서를 따른다.\n\n## 5. 영어 문제 문장 → 물리 조건\n| 영어 표현 | 물리적 의미 | 식에서 |\n|---|---|---|\n| starts from rest / is dropped | 처음 속도 0 | v₀ = 0 |\n| at constant velocity | 가속도 0, 알짜힘 0 | a = 0, ΣF = 0 |\n| neglect air resistance | 공기저항 무시 | 포물체 수평 a = 0 |\n| frictionless | 마찰 없음 | f = 0 |\n| comes to rest / stops | 나중 속도 0 | v = 0 |\n| decelerates | 속력이 줄어듦 | a가 v와 반대 방향 |\n| round-trip | 왕복 | 거리 2배, 깊이 = c·t/2 |\n| Express your answer in cm | 단위 지정 | 마지막에 환산 |\n| Round to three significant figures | 유효숫자 3자리 | 반올림은 마지막에 한 번 |\n\n## 6. 학습 전략: 메타인지 루프\n~~~text\n① 단서 질문을 보고 답을 보지 않은 채 떠올린다 (recall)\n② 확신도(confidence)를 먼저 적고 채점한다 → 확신도와 정답률의 차이가 메타인지 오차\n③ 틀린 이유를 분류: 개념 / 모델 선택 / 단위·유효숫자 / 영어 해석\n④ 간격 복습: 틀린 것·확신 높은데 틀린 것을 먼저\n⑤ 답안 연습: 원리 → 인과(무엇이 무엇을 결정) → 예 → 검산\n~~~\n\"무엇이 무엇을 결정하나\" 지도(이 과목 전체를 꿰는 뼈대):\n- 음속 c ← 매질(밀도·탄성). 음원이 바꾸지 못한다.\n- 진동수 f ← 음원(변환자). 경계를 지나도 유지된다.\n- 파장 λ = c/f ← 매질과 음원 둘 다.\n- 반사량 ← 두 매질의 음향 임피던스 차이(Z = ρc).\n- 도플러 편이 ← 송신 진동수, 반사체 속도, 각도의 cos θ.\n- 전류 ← 전압과 저항(옴의 법칙).\n\n## 7. 흔한 오개념과 함정\n- \"Conceptual Physics도 물리니까 된다\" → 불인정 과목으로 명시되어 있다. 이름이 아니라 공식 목록으로 판단한다.\n- \"전체 평균만 70을 넘으면 C\" → 강의·실험 각각 70% 이상이 필요한 분반이 있다.\n- \"개념 중심이라 계산은 안 나온다\" → SLO ④⑦⑩은 정량 풀이다. 계산기 규정(공학용 필수, 휴대폰 불가)이 있다는 것 자체가 계산을 한다는 뜻이다.\n- \"도플러가 34%니까 도플러만 하면 된다\" → 도플러 식의 cos θ는 벡터 성분, 혈류역학은 유체, aliasing은 표본화 개념이다. 기반 없이 공식만 외우면 각도·단위 함정에 걸린다.\n- \"영어 문제는 수식만 보면 된다\" → 조건(rest, constant, neglect)이 문장 속에만 있다.\n\n## 8. 초음파로 가는 다리\n- 이 과목의 첫 실험(측정과 비율)과 마지막 실험(도플러) 사이가 곧 초음파 물리의 축소판이다: 측정 → 운동 → 힘·에너지 → 물질 → 파동 → 도플러.\n- 상세는 각 주제(예: 반사·투과와 음향 임피던스, 초음파 도플러 방정식과 각도, 펄스-에코 원리와 시간 계산)에서 다룬다.\n\n> 메타인지 포인트: \"이 과목은 안다\"는 느낌은 대개 정의를 읽어 본 친숙함이다. 각 주제에서 ① 어떤 원리를 먼저 쓸지 고르기 ② 변수가 2배일 때 결과 예측하기 ③ 단위로 답 검산하기, 세 가지를 보지 않고 해낼 수 있는지로 점검하자.",
 "sum": "PHYS 1410 Applied Physics는 ACC 초음파 Traditional 과정의 필수 물리 선수과목이며 PHYS 1401·1402가 대체 인정되고 Conceptual Physics와 실험 없는 물리는 불인정이다. 강의계획서의 SLO 10개(모델 변환·데이터·뉴턴 법칙·보존 법칙·탄성·유체·파동·광학·옴의 법칙)는 ARDMS SPI의 도메인, 특히 Doppler 34%와 영상 최적화 26%의 물리 바닥이 된다. 개념 이해란 원리 선택·비례 예측·단위 검산을 스스로 할 수 있다는 뜻이다.",
 "terms": [
  {
   "en": "prerequisite",
   "ko": "선수과목",
   "d": "프로그램 지원 전에 이수해야 하는 과목. ACC 초음파는 과목별 C 이상, 전체 GPA 2.7 이상"
  },
  {
   "en": "course substitution",
   "ko": "대체 인정 과목",
   "d": "PHYS 1410 대신 인정되는 PHYS 1401·1402처럼 공식 목록에 있는 대체 과목"
  },
  {
   "en": "student learning outcome (SLO)",
   "ko": "학습 성과 목표",
   "d": "강의계획서에 적힌 \"이 과목을 마치면 할 수 있는 것\". 시험 범위의 실제 지도"
  },
  {
   "en": "syllabus",
   "ko": "강의계획서",
   "d": "분반별 일정·성적 구조·규정이 적힌 문서. 성적 비중은 분반마다 다를 수 있음"
  },
  {
   "en": "lab report",
   "ko": "실험 보고서",
   "d": "측정·데이터 분석·결론을 정리한 보고서. 실험 부분이 따로 70% 이상이어야 C인 분반이 있음"
  },
  {
   "en": "WebAssign",
   "ko": "웹어사인(온라인 숙제)",
   "d": "미국 대학에서 많이 쓰는 온라인 숙제 시스템. 단위·유효숫자를 지정하는 영어 문장제가 많음"
  },
  {
   "en": "scientific calculator",
   "ko": "공학용(과학) 계산기",
   "d": "시험에 필수. 휴대폰 계산기는 불가. sin·cos·log·지수 표기 사용법을 미리 익힐 것"
  },
  {
   "en": "ARDMS SPI exam",
   "ko": "SPI 시험",
   "d": "Sonography Principles and Instrumentation. 약 110문항 2시간 객관식, 초음파 물리·장비 시험"
  },
  {
   "en": "content outline",
   "ko": "출제 범위표",
   "d": "시험 도메인과 비중을 밝힌 공식 문서. SPI v24.1은 Doppler 34%가 가장 큼"
  },
  {
   "en": "conceptual understanding",
   "ko": "개념 이해",
   "d": "공식을 외우는 것이 아니라 원리를 고르고 결과를 예측·검산할 수 있는 상태"
  },
  {
   "en": "word problem",
   "ko": "문장제",
   "d": "조건이 영어 문장 속에 숨어 있는 문제. at rest, constant velocity 같은 표현을 식으로 번역해야 함"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A section weights its grade as lab 25%, two exams 15% each, comprehensive final 30%, homework 10%, attendance 5%. A student earns lab 88, exam 1 72, exam 2 80, final 76, homework 95, attendance 100. Determine the course average to one decimal place.",
   "steps": [
    "① 가중 평균 = Σ(비중 × 점수)/100",
    "② 0.25·88 = 22.0, 0.15·72 = 10.8, 0.15·80 = 12.0",
    "③ 0.30·76 = 22.8, 0.10·95 = 9.5, 0.05·100 = 5.0",
    "④ 합 = 82.1",
    "⑤ 검산: 모든 점수가 72~100 사이 → 평균도 그 사이 ✓"
   ],
   "ans": "82.1 (100점 만점)",
   "py": "W = [25, 15, 15, 30, 10, 5]\nS = [88, 72, 80, 76, 95, 100]\nassert sum(W) == 100\navg = sum(w * s for w, s in zip(W, S)) / 100\nprint(f'average = {avg:.1f}')\nassert abs(avg - 82.1) < 1e-9"
  },
  {
   "lvl": 2,
   "q": "같은 성적 구조에서 학생 B는 실험 65점, 나머지 모든 항목 85점이다. 전체 평균은 얼마이고, \"강의·실험 각각 70% 이상이어야 C\" 규칙에서 C를 받을 수 있는가?",
   "steps": [
    "① 실험 기여 = 0.25 × 65 = 16.25",
    "② 나머지 기여 = 0.75 × 85 = 63.75",
    "③ 전체 평균 = 80.0",
    "④ 실험 65 < 70 → 관문 미달",
    "⑤ 결론: 평균은 B 수준이어도 C 요건을 못 채움"
   ],
   "ans": "전체 평균 80.0이지만 실험이 70% 미만이라 C 불가",
   "py": "lab, rest = 65, 85\navg = 0.25 * lab + 0.75 * rest\nprint(f'average = {avg:.1f}, lab = {lab}')\nassert abs(avg - 80.0) < 1e-9\npasses = avg >= 70 and lab >= 70 and rest >= 70\nassert passes is False"
  },
  {
   "lvl": 2,
   "q": "Before the final, a student has lab 90, exam 1 70, exam 2 74, homework 92, attendance 100 (weights as above; final is 30%). What minimum final exam score is needed for a course average of at least 80.0? Round up to the nearest whole point.",
   "steps": [
    "① 기말 제외 기여 = 0.25·90 + 0.15·70 + 0.15·74 + 0.10·92 + 0.05·100",
    "② = 22.5 + 10.5 + 11.1 + 9.2 + 5.0 = 58.3",
    "③ 0.30·F ≥ 80.0 − 58.3 = 21.7",
    "④ F ≥ 72.33 → 올림 73",
    "⑤ 검산: 73이면 58.3 + 21.9 = 80.2 ≥ 80 ✓, 72면 79.9 ✗"
   ],
   "ans": "기말 73점 이상",
   "py": "import math\nknown = 0.25*90 + 0.15*70 + 0.15*74 + 0.10*92 + 0.05*100\nneed = (80.0 - known) / 0.30\nf_min = math.ceil(need)\nprint(f'known = {known:.1f}, need >= {need:.2f}, so {f_min}')\nassert math.isclose(known, 58.3)\nassert f_min == 73\nassert known + 0.30 * 73 >= 80.0 and known + 0.30 * 72 < 80.0"
  },
  {
   "lvl": 1,
   "q": "선수과목 성적이 PHYS 1410 A, MATH 1314 B, BIOL 2401 B, BIOL 2402 C, DMSO 1110 A이다. 텍사스 공통 과목 번호 관례대로 번호 둘째 자리를 학점으로 보면(4, 3, 4, 4, 1학점), 학점 가중 GPA(A=4, B=3, C=2)는? 2.7 기준을 넘는가? (학점은 이 관례에 따른 예시이며 실제 값은 카탈로그 확인)",
   "steps": [
    "① 등급점 × 학점: 4·4 = 16, 3·3 = 9, 3·4 = 12, 2·4 = 8, 4·1 = 4",
    "② 합 = 49, 총 학점 = 16",
    "③ GPA = 49/16 = 3.06",
    "④ 3.06 ≥ 2.7 ✓ (모든 과목 C 이상도 ✓)"
   ],
   "ans": "GPA 약 3.06 → 2.7 기준 충족",
   "py": "grades = {'PHYS1410': ('A', 4), 'MATH1314': ('B', 3), 'BIOL2401': ('B', 4),\n          'BIOL2402': ('C', 4), 'DMSO1110': ('A', 1)}\npts = {'A': 4, 'B': 3, 'C': 2}\nqp = sum(pts[g] * h for g, h in grades.values())\nhrs = sum(h for _, h in grades.values())\ngpa = qp / hrs\nprint(f'{qp}/{hrs} = {gpa:.2f}')\nassert qp == 49 and hrs == 16 and round(gpa, 2) == 3.06 and gpa >= 2.7"
  },
  {
   "lvl": 3,
   "q": "The SPI content outline (about 110 items) weights Apply Doppler Concepts at 34% and Manage Ultrasound Transducers at 7%. (a) Estimate the number of Doppler items. (b) If you plan 40 hours of SPI review in proportion to the weights, how many hours go to Doppler? (c) By what factor does the Doppler weight exceed the transducer weight? (estimates only)",
   "steps": [
    "① (a) 110 × 0.34 = 37.4 → 약 37문항",
    "② (b) 40 h × 0.34 = 13.6 h",
    "③ (c) 34/7 = 4.86 → 약 4.9배",
    "④ 판단: 비중이 크다고 기반(벡터 cos θ, 유체)을 건너뛰면 안 됨"
   ],
   "ans": "(a) 약 37문항 (b) 13.6 h (c) 약 4.9배",
   "py": "n, h = 110, 40\ndop, xdcr = 0.34, 0.07\nitems = n * dop\nhours = h * dop\nratio = dop / xdcr\nprint(f'items ~ {items:.1f}, hours = {hours:.1f} h, ratio = {ratio:.2f}')\nassert round(items) == 37\nassert abs(hours - 13.6) < 1e-9\nassert round(ratio, 1) == 4.9"
  }
 ],
 "traps": [
  {
   "wrong": "PHYS 1405 Conceptual Physics도 대학 물리 과목이니 PHYS 1410 대신 인정될 것이다.",
   "why": "ACC 지원 안내는 PHYS 1405·1407 Conceptual Physics를 불인정 과목으로 명시한다. 과목 이름의 \"Physics\"가 아니라 공식 목록이 기준이다.",
   "fix": "PHYS 1410을 듣거나, 대체 인정 과목인 PHYS 1401 또는 1402를 듣는다. 다른 학교 과목이면 공식 안내와 대조한다."
  },
  {
   "wrong": "온라인 3학점 물리(실험 없음)로 빨리 끝내고 제출하면 된다.",
   "why": "실험(lab) 없는 3학점 물리는 불인정이다. 실험이 이 과목의 핵심(측정·데이터 분석 SLO ②)이기 때문이다.",
   "fix": "실험이 포함된 인정 과목을 선택한다."
  },
  {
   "wrong": "전체 가중 평균이 80이니 C 이상은 확정이다.",
   "why": "해당 분반은 강의·실험 각각 70% 이상이어야 C다. 실험이 65면 평균이 80이어도 요건 미달이다.",
   "fix": "강의 부분과 실험 부분을 따로 계산해 둘 다 70 이상인지 확인한다.",
   "py": "lab, lecture = 65, 85\navg = 0.25 * lab + 0.75 * lecture\nprint('avg', avg, 'lab ok?', lab >= 70)\nassert avg == 80.0 and not (lab >= 70)"
  },
  {
   "wrong": "개념 중심 과목이라 시험에서 휴대폰 계산기로 간단한 곱셈만 하면 된다.",
   "why": "SLO에 뉴턴 법칙·유체·옴의 법칙 정량 풀이가 있고, 공학용(과학) 계산기가 필수이며 휴대폰 계산기는 허용되지 않는다.",
   "fix": "공학용 계산기로 sin·cos, 지수 표기(×10⁻⁶), 로그를 미리 연습한다."
  },
  {
   "wrong": "SPI는 Doppler가 34%이니 PHYS 1410에서도 도플러 공식만 외우면 효율적이다.",
   "why": "도플러 식 Δf = 2f₀v cos θ / c의 cos θ는 벡터 성분, 혈류역학은 유체 단원, 반사는 임피던스에서 온다. 기반이 없으면 각도·단위·왕복 함정에 걸린다.",
   "fix": "측정·비례 → 벡터·운동 → 유체 → 파동 → 도플러 순으로 쌓고, 각 단계에서 \"무엇이 무엇을 결정하나\"를 말할 수 있는지 점검한다."
  }
 ],
 "essay": {
  "q": "PHYS 1410의 학습 성과 목표(SLO)를 ARDMS SPI 시험 도메인과 연결하는 학습 지도를 서술하고, 개념 이해 중심 과목에서 메타인지 점검을 어떻게 설계할지 논하라.",
  "intro": "PHYS 1410 Applied Physics는 ACC 초음파 과정의 필수 물리 선수과목으로, 측정에서 도플러까지 이어지는 SLO가 SPI 시험의 물리 바닥을 이룬다.",
  "body": [
   "요건: PHYS 1410 필수, PHYS 1401·1402 대체 인정, Conceptual Physics와 실험 없는 물리는 불인정이다. 선수 GPA 2.7, 과목별 C, 5년 이내 규칙을 함께 관리한다.",
   "연결: SLO ⑥ 탄성·밀도는 음속, ⑦ 유체는 혈류역학(pressure gradient, resistance), ⑧ 파동은 반사·투과·도플러로 이어져 SPI의 Doppler 34%와 영상 최적화 26%를 받친다. ⑩ 옴의 법칙은 변환자 신호와 전기 안전의 기초다.",
   "우선순위: 비중이 큰 도메인일수록 기반 단원(벡터 성분, 비례 추론, 유체)이 먼저 필요하므로 측정·비례 → 운동·벡터 → 유체 → 파동 → 도플러 순서로 쌓는다.",
   "메타인지 설계: 단서 질문 회상 → 확신도 기록 → 채점 → 오류 분류(개념·모델 선택·단위·영어 해석) → 간격 복습. 확신도가 높은데 틀린 항목을 최우선으로 다시 본다.",
   "성적 관리: 강의·실험 각각 70% 관문이 있으므로 실험 보고서의 데이터 분석과 결론 서술을 별도로 점검한다."
  ],
  "concl": "결국 이 과목의 목표는 공식 암기가 아니라 \"무엇이 무엇을 결정하는지\" 설명하고 단위·비례로 검산하는 능력이며, 그것이 초음파 영상 판단으로 그대로 이어진다.",
  "kw": [
   "PHYS 1410",
   "SLO",
   "SPI",
   "Doppler",
   "실험",
   "70%",
   "메타인지",
   "확신도"
  ]
 },
 "rel": [
  "mc-units-measurement",
  "ea-exam-strategy",
  "wv-doppler-ultrasound"
 ],
 "runs": [
  "Doppler           34%  ~ 37.4 items\nOptimize images   26%  ~ 28.6 items\nPerform exams     23%  ~ 25.3 items\nSafety & QA       10%  ~ 11.0 items\nTransducers        7%  ~  7.7 items",
  "A (82.1, 80.1, True)\nB (80.0, 85.0, False)"
 ]
},
{
 "id": "mc-units-measurement",
 "s": "mc",
 "area": "측정·운동",
 "title": "측정·단위·유효숫자·차원 분석",
 "kw": [
  "SI unit",
  "metric prefix",
  "significant figures",
  "accuracy",
  "precision",
  "uncertainty",
  "dimensional analysis",
  "unit conversion"
 ],
 "cues": [
  [
   "초음파 문제에서 MHz, μs, mm가 섞여 나올 때 계산 전에 무엇부터 해야 하며, 왜 그런가?",
   "모든 양을 SI 기본 단위(Hz, s, m)로 바꾼 뒤 계산하고 마지막에 원하는 단위로 되돌린다. 접두사를 섞은 채 곱하면 10³·10⁶배 오류가 나기 쉽고, 단위가 맞는지 확인하는 차원 분석도 어려워진다. 예: 5 MHz = 5×10⁶ Hz, 65 μs = 65×10⁻⁶ s."
  ],
  [
   "정확도(accuracy)와 정밀도(precision)는 각각 무엇이 결정하며, 어떤 오차와 짝지어지는가?",
   "정확도는 측정 평균이 참값에 얼마나 가까운가이며 계통 오차(systematic error)가 떨어뜨린다. 정밀도는 반복 측정값이 서로 얼마나 모여 있나이며 우연 오차(random error)가 떨어뜨린다. 정밀하지만 부정확할 수 있다(보정 안 된 장비)."
  ],
  [
   "곱셈·나눗셈과 덧셈·뺄셈에서 유효숫자 규칙은 어떻게 다르고, 왜 다른가?",
   "곱셈·나눗셈은 유효숫자 개수가 가장 적은 값에 맞추고, 덧셈·뺄셈은 소수점 아래 자리가 가장 적은(가장 거친 자리) 값에 맞춘다. 곱셈에서는 상대 불확도가, 덧셈에서는 절대 불확도(어느 자리까지 믿을 수 있나)가 결과를 지배하기 때문이다."
  ],
  [
   "어떤 공식이 맞는지 기억이 안 날 때 차원 분석(dimensional analysis)으로 무엇을 판단할 수 있고 무엇은 판단할 수 없는가?",
   "양변의 차원(길이 L, 시간 T, 질량 M)이 같아야 하므로 λ = c/f처럼 차원이 맞는 형태를 고르고 λ = c·f 같은 틀린 형태를 버릴 수 있다. 그러나 ½, 2π 같은 무차원 상수나 sin·cos 선택은 차원 분석으로 알 수 없다."
  ],
  [
   "연부조직에서 왕복 13 μs당 깊이 1 cm라는 규칙은 어떤 가정과 계산에서 나오는가?",
   "장비가 연부조직 평균 음속 1540 m/s를 가정하고, 왕복이므로 1 cm 깊이는 2 cm를 이동한다. t = 0.02 m ÷ 1540 m/s ≈ 1.30×10⁻⁵ s = 13 μs이다. 실제 음속이 다르면 깊이 표시가 어긋난다."
  ],
  [
   "미국 문제에 mph, °F, lb가 나오면 어떻게 처리해야 하나?",
   "먼저 SI로 환산한다. 1 mi = 1609.344 m(정의값)이므로 1 mph = 0.44704 m/s, °C = (°F − 32) × 5/9, 1 lb(질량) = 0.45359237 kg(정의값)이고 힘으로서 1 lb ≈ 4.448 N이다. lb가 질량인지 힘인지 문맥을 확인한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 물리량 = **숫자 × 단위**. 단위 없는 답은 답이 아니다.\n- 계산 순서: ① SI 기본 단위로 환산 → ② 기호로 식 정리 → ③ 숫자 대입 → ④ 단위·크기 검산 → ⑤ 유효숫자로 반올림(마지막에 한 번).\n- 초음파에서는 MHz(10⁶), μs(10⁻⁶), mm(10⁻³)가 기본이다. 접두사 실수가 곧 1000배 오류다.\n\n## 2. SI 기본 단위와 접두사\n| 양 | SI 단위 | 기호 | 초음파·의료 예 |\n|---|---|---|---|\n| 길이 | meter | m | 깊이 cm, 파장 mm |\n| 질량 | kilogram | kg | 밀도 kg/m³ |\n| 시간 | second | s | 왕복 시간 μs |\n| 전류 | ampere | A | 변환자 구동 전류 |\n| 온도 | kelvin | K | 조직 가열 °C |\n| 물질량 | mole | mol | 이상기체 |\n| 광도 | candela | cd | (드묾) |\n\n유도 단위: 힘 N = kg·m/s², 에너지 J = N·m, 일률 W = J/s, 압력 Pa = N/m², 진동수 Hz = 1/s, 음향 임피던스 rayl = kg/(m²·s).\n\n| 접두사 | 기호 | 배수 | 예 |\n|---|---|---|---|\n| giga | G | 10⁹ | GHz |\n| mega | M | 10⁶ | 5 MHz 변환자 |\n| kilo | k | 10³ | 20 kHz(가청 상한) |\n| centi | c | 10⁻² | 깊이 8 cm |\n| milli | m | 10⁻³ | 파장 0.3 mm |\n| micro | μ | 10⁻⁶ | 왕복 65 μs |\n| nano | n | 10⁻⁹ | 빛의 파장 nm |\n\n~~~python\n# 13 μs/cm 규칙을 SI로 검산 (c = 1540 m/s는 장비 가정값)\nc_m_per_s = 1540\nd_m = 0.01                      # 깊이 1 cm\nt_s = 2 * d_m / c_m_per_s       # 왕복\nt_us = t_s * 1e6\nprint(f'round trip for 1 cm: {t_us:.2f} us')\nassert abs(t_us - 13.0) < 0.05\n# 1540 m/s = 1.54 mm/us\nc_mm_per_us = c_m_per_s * 1e3 / 1e6\nprint(f'c = {c_mm_per_us} mm/us')\nassert abs(c_mm_per_us - 1.54) < 1e-12\n~~~\n\n## 3. 유효숫자(significant figures)\n규칙:\n- 0이 아닌 숫자는 모두 유효. 0이 아닌 숫자 사이의 0도 유효(1.05 → 3개).\n- 앞에 오는 0은 자리 표시일 뿐(0.0050 → 2개).\n- 소수점이 있을 때 뒤의 0은 유효(2.50 → 3개). 소수점 없는 1500은 모호 → 1.5×10³처럼 과학적 표기로 의도를 밝힌다.\n- 곱셈·나눗셈: 유효숫자 개수가 가장 적은 값에 맞춤.\n- 덧셈·뺄셈: 소수점 아래 자리가 가장 적은 값에 맞춤.\n- 정의값·셀 수 있는 수(왕복의 2, 1 in = 2.54 cm)는 유효숫자를 제한하지 않는다.\n- 중간 계산은 반올림하지 말고 끝에서 한 번만.\n\n## 4. 정확도·정밀도·불확도\n| 구분 | 뜻 | 무엇이 망치나 | 고치는 법 |\n|---|---|---|---|\n| 정확도(accuracy) | 평균이 참값에 가까움 | 계통 오차(보정 안 된 장비, 잘못된 가정) | 보정(calibration), 방법 개선 |\n| 정밀도(precision) | 반복값이 서로 모임 | 우연 오차(손 반응 시간, 잡음) | 반복 측정·평균 |\n\n- 퍼센트 오차(percent error) = (측정 − 참값)/참값 × 100 %. 참값이 있을 때.\n- 퍼센트 차이(percent difference): 두 측정값끼리 비교할 때.\n- 불확도(uncertainty)는 \"± 얼마\"로 쓰고, 불확도의 자리와 측정값의 마지막 자리를 맞춘다(9.81 ± 0.03 m/s²).\n- 초음파 예: 장비가 1540 m/s를 가정하는데 실제 조직 음속이 다르면 깊이 표시가 한쪽으로 치우친다 → 계통 오차의 전형이다(속도 오차 인공물, 상세는 영상 인공물의 물리).\n\n~~~python\n# 정밀 vs 정확: g 측정 두 조 (가상의 데이터)\nimport statistics as st\ng_true = 9.80\nA = [9.62, 9.63, 9.61, 9.62]    # 촘촘하지만 치우침\nB = [9.5, 10.1, 9.8, 9.8]       # 평균은 좋지만 흩어짐\nfor name, d in (('A', A), ('B', B)):\n    m, s = st.mean(d), st.stdev(d)\n    err = (m - g_true) / g_true * 100\n    print(f'{name}: mean={m:.3f}  sd={s:.3f}  error={err:+.1f}%')\nassert st.stdev(A) < st.stdev(B)                       # A가 더 정밀\nassert abs(st.mean(B) - g_true) < abs(st.mean(A) - g_true)   # B가 더 정확\n~~~\n\n## 5. 단위 환산과 차원 분석\n- 환산 인자(conversion factor)는 1과 같은 분수다: (0.44704 m/s)/(1 mph). 지우고 싶은 단위가 분모로 오게 놓는다.\n- 미국식 단위: 1 in = 2.54 cm(정의값), 1 mi = 1609.344 m(정의값) → 1 mph = 0.44704 m/s. 1 lb(질량) = 0.45359237 kg(정의값). 힘 1 lb ≈ 4.448 N. 온도 °C = (°F − 32) × 5/9, K = °C + 273.15. **온도 차이**를 환산할 때는 32를 빼지 않는다(Δ°C = Δ°F × 5/9).\n- 차원 분석(dimensional analysis): L(길이), M(질량), T(시간)의 지수를 맞춰 본다.\n  - v² = v₀² + 2aΔx: (L/T)² = (L/T²)(L) ✓\n  - Z = ρc: (M/L³)(L/T) = M/(L²T) = kg/(m²·s) ✓ (rayl)\n  - 한계: 2, ½, 2π 같은 무차원 수와 sin/cos 선택은 확인 불가.\n\n~~~python\n# 차원 분석: 지수 벡터(M, L, T)로 식의 양변 비교\ndef mul(*qs):\n    return tuple(sum(q[i] for q in qs) for i in range(3))\ndef inv(q):\n    return tuple(-x for x in q)\nL, T, M = (0, 1, 0), (0, 0, 1), (1, 0, 0)\nspeed = mul(L, inv(T))\nfreq = inv(T)\nwavelength = L\ncands = {'c/f': mul(speed, inv(freq)), 'c*f': mul(speed, freq), 'f/c': mul(freq, inv(speed))}\nfor k, v in cands.items():\n    print(k, v, 'OK' if v == wavelength else 'X')\nassert cands['c/f'] == wavelength and cands['c*f'] != wavelength\ndensity = mul(M, inv(mul(L, L, L)))\nprint('rho*c ->', mul(density, speed))   # (1, -2, -1) = kg/(m^2 s)\nassert mul(density, speed) == (1, -2, -1)\n~~~\n\n## 6. 흔한 오개념과 함정\n- 0.0050을 유효숫자 4개로 셈 → 앞의 0은 자리 표시, 2개다.\n- 덧셈에 \"가장 적은 유효숫자 개수\" 규칙을 씀 → 덧셈은 소수점 자리 기준.\n- 65 μs를 65 ms로 읽음 → 깊이가 5 cm가 아니라 50 m로 나온다. 크기 검산(인체 깊이는 수 cm~수십 cm)으로 잡을 수 있다.\n- 왕복의 2를 빼먹음 → 깊이가 2배로 나온다.\n- °F → °C를 °F × 5/9 − 32로 계산 → 순서가 틀렸다. (°F − 32) × 5/9.\n- 중간 단계에서 반올림 → 마지막 자리가 흔들린다.\n- \"정밀하면 정확하다\" → 보정 안 된 장비는 정밀하게 틀린다.\n\n## 7. 초음파로 가는 다리\n- 장비는 거리를 직접 재지 않는다. **시간**을 재고 가정 음속 1540 m/s(= 1.54 mm/μs)로 거리로 바꾼다. 그래서 단위 감각(μs ↔ mm)이 곧 영상 해석 능력이다.\n- 진동수 MHz, 주기 μs, 파장 mm는 서로 역수·곱 관계다: T = 1/f, λ = c/f. 5 MHz → T = 0.2 μs, λ ≈ 0.31 mm.\n\n> 메타인지 포인트: 답을 낸 뒤 \"이 크기가 말이 되나?\"를 묻는 습관이 있는지 점검하자. 인체 깊이 50 m, 걷는 속력 300 m/s 같은 답을 스스로 잡아내지 못한다면, 공식을 아는 것이 아니라 숫자를 옮기고 있는 것이다.",
 "sum": "물리량은 숫자와 단위의 곱이며, SI로 환산한 뒤 계산하고 끝에서 유효숫자(곱셈은 개수, 덧셈은 소수 자리)로 한 번 반올림한다. 정확도는 계통 오차가, 정밀도는 우연 오차가 좌우하고, 차원 분석은 공식의 형태를 점검하지만 무차원 상수는 확인하지 못한다. 초음파 장비는 시간을 재고 1540 m/s 가정으로 거리로 바꾸므로 μs ↔ mm 단위 감각이 핵심이다.",
 "terms": [
  {
   "en": "SI base unit",
   "ko": "SI 기본 단위",
   "d": "m, kg, s, A, K, mol, cd. 계산 전 모든 양을 여기로 환산"
  },
  {
   "en": "metric prefix",
   "ko": "미터법 접두사",
   "d": "M = 10⁶, k = 10³, m = 10⁻³, μ = 10⁻⁶. \"5 MHz\", \"65 μs\"처럼 초음파에서 상시 등장"
  },
  {
   "en": "significant figures (sig figs)",
   "ko": "유효숫자",
   "d": "WebAssign이 \"Round to three significant figures\"로 자주 요구. 정의값은 제한하지 않음"
  },
  {
   "en": "scientific notation",
   "ko": "과학적 표기법",
   "d": "1.5×10³처럼 쓰는 방식. 계산기에서는 EE 또는 EXP 키"
  },
  {
   "en": "accuracy",
   "ko": "정확도",
   "d": "평균이 참값에 가까운 정도. 계통 오차(systematic error)가 떨어뜨림"
  },
  {
   "en": "precision",
   "ko": "정밀도",
   "d": "반복값이 서로 모인 정도. 우연 오차(random error)가 떨어뜨림"
  },
  {
   "en": "uncertainty",
   "ko": "불확도",
   "d": "측정값이 가질 수 있는 범위(± 값). 실험 보고서에 필수"
  },
  {
   "en": "percent error",
   "ko": "퍼센트 오차",
   "d": "(측정 − 참값)/참값 × 100 %. g 측정 실험에서 9.80 m/s²와 비교"
  },
  {
   "en": "dimensional analysis",
   "ko": "차원 분석",
   "d": "양변의 차원(M, L, T)을 맞춰 공식 형태를 점검하는 방법"
  },
  {
   "en": "conversion factor",
   "ko": "환산 인자",
   "d": "1과 같은 분수. 예: 0.44704 m/s per mph"
  },
  {
   "en": "rayl",
   "ko": "레일(임피던스 단위)",
   "d": "음향 임피던스 Z = ρc의 단위 kg/(m²·s). 발음 \"RAIL\""
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A car travels at 65 mph. Convert this speed to meters per second. Round to two significant figures. (1 mph = 0.44704 m/s exactly)",
   "steps": [
    "① 65 mph × 0.44704 (m/s)/mph",
    "② = 29.06 m/s",
    "③ 유효숫자 2개(65) → 29 m/s",
    "④ 검산: m/s 값은 mph의 절반쯤 ✓"
   ],
   "ans": "29 m/s",
   "py": "v_mph = 65\nv_mps = v_mph * 0.44704\nprint(f'{v_mps:.2f} m/s -> {round(v_mps):d} m/s')\nassert round(v_mps) == 29"
  },
  {
   "lvl": 1,
   "q": "A transducer operates at 5.0 MHz. What is the period of the wave in microseconds? Express your answer to two significant figures.",
   "steps": [
    "① f = 5.0 MHz = 5.0×10⁶ Hz",
    "② T = 1/f = 2.0×10⁻⁷ s",
    "③ 2.0×10⁻⁷ s × 10⁶ μs/s = 0.20 μs",
    "④ 검산: 진동수가 클수록 주기는 작다 ✓"
   ],
   "ans": "0.20 μs",
   "py": "f_hz = 5.0e6\nT_s = 1 / f_hz\nT_us = T_s * 1e6\nprint(f'T = {T_us:.2f} us')\nassert abs(T_us - 0.20) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "A cart travels 12.47 m in 3.2 s. Determine its average speed with the correct number of significant figures. Then, separately, add the lengths 12.47 m + 3.2 m with correct sig figs.",
   "steps": [
    "① 나눗셈: 12.47/3.2 = 3.897 m/s",
    "② 3.2가 유효숫자 2개 → 3.9 m/s",
    "③ 덧셈: 12.47 + 3.2 = 15.67 m",
    "④ 3.2가 소수 첫째 자리까지 → 15.7 m",
    "⑤ 규칙 차이: 곱셈은 개수, 덧셈은 소수 자리"
   ],
   "ans": "3.9 m/s, 15.7 m",
   "py": "v = 12.47 / 3.2\ns = 12.47 + 3.2\nprint(f'v = {v:.4f} -> {v:.1f} m/s ; sum = {s:.2f} -> {s:.1f} m')\nassert f'{v:.2g}' == '3.9'\nassert round(s, 1) == 15.7"
  },
  {
   "lvl": 2,
   "q": "두 실험 조가 g를 측정했다(가상의 데이터). A조: 9.62, 9.63, 9.61, 9.62 m/s². B조: 9.5, 10.1, 9.8, 9.8 m/s². 참값을 9.80 m/s²로 보고 각 조의 평균과 퍼센트 오차를 구하고, 어느 조가 더 정확하고 어느 조가 더 정밀한지 판단하라.",
   "steps": [
    "① A 평균 = 9.62 m/s², 오차 = (9.62 − 9.80)/9.80 = −1.8 %",
    "② B 평균 = 9.80 m/s², 오차 = 0.0 %",
    "③ 표준편차: A ≈ 0.008, B ≈ 0.24",
    "④ A: 정밀하지만 부정확(계통 오차 의심), B: 정확하지만 덜 정밀"
   ],
   "ans": "A: 9.62 m/s²(−1.8 %), 더 정밀 / B: 9.80 m/s²(0.0 %), 더 정확",
   "py": "import statistics as st\nA = [9.62, 9.63, 9.61, 9.62]\nB = [9.5, 10.1, 9.8, 9.8]\nea = (st.mean(A) - 9.80) / 9.80 * 100\neb = (st.mean(B) - 9.80) / 9.80 * 100\nprint(f'A {st.mean(A):.2f} ({ea:.1f}%), sd {st.stdev(A):.3f}')\nprint(f'B {st.mean(B):.2f} ({eb:.1f}%), sd {st.stdev(B):.3f}')\nassert round(ea, 1) == -1.8 and abs(eb) < 0.05\nassert st.stdev(A) < st.stdev(B)"
  },
  {
   "lvl": 3,
   "q": "An echo returns to the transducer 65 μs after the pulse was sent. Assuming the soft-tissue speed of 1540 m/s, how deep is the reflector in cm? Check your answer with the 13 μs/cm rule. Round to two significant figures.",
   "steps": [
    "① 왕복 → d = c·t/2",
    "② t = 65 μs = 65×10⁻⁶ s",
    "③ d = 1540 × 65×10⁻⁶ / 2 = 0.0501 m",
    "④ = 5.0 cm",
    "⑤ 검산: 65/13 = 5.0 cm ✓"
   ],
   "ans": "5.0 cm",
   "py": "c = 1540\nt_s = 65e-6\nd_cm = c * t_s / 2 * 100\nprint(f'depth = {d_cm:.2f} cm, rule: {65/13:.1f} cm')\nassert round(d_cm, 1) == 5.0\nassert abs(d_cm - 65 / 13) < 0.02"
  },
  {
   "lvl": 2,
   "q": "Which expression for wavelength is dimensionally consistent: λ = c·f, λ = c/f, or λ = f/c? Use dimensions of L and T. Then compute λ for c = 1540 m/s and f = 5.0 MHz in mm.",
   "steps": [
    "① [c] = L/T, [f] = 1/T, [λ] = L",
    "② c·f → L/T² ✗, f/c → 1/L ✗, c/f → L ✓",
    "③ λ = 1540 / 5.0×10⁶ = 3.08×10⁻⁴ m",
    "④ = 0.31 mm (유효숫자 2개)"
   ],
   "ans": "λ = c/f, 약 0.31 mm",
   "py": "lam_m = 1540 / 5.0e6\nlam_mm = lam_m * 1e3\nprint(f'lambda = {lam_mm:.3f} mm')\nassert round(lam_mm, 2) == 0.31\n# 차원 지수 (L, T)\nc, f = (1, -1), (0, -1)\nassert (c[0] - f[0], c[1] - f[1]) == (1, 0)"
  }
 ],
 "traps": [
  {
   "wrong": "0.0050 m는 유효숫자가 4개다(0, 0, 5, 0).",
   "why": "앞에 오는 0은 소수점 위치만 표시한다. 유효한 것은 5와 그 뒤의 0뿐이다.",
   "fix": "유효숫자 2개. 5.0×10⁻³ m로 쓰면 분명해진다."
  },
  {
   "wrong": "왕복 시간 65 μs → d = 1540 × 65×10⁻³ / 2 = 50 m.",
   "why": "μs(10⁻⁶)를 ms(10⁻³)로 바꿔 넣었다. 인체 깊이가 50 m일 수 없으므로 크기 검산으로 잡혀야 한다.",
   "fix": "65 μs = 65×10⁻⁶ s → d = 0.050 m = 5.0 cm.",
   "py": "wrong = 1540 * 65e-3 / 2\nright = 1540 * 65e-6 / 2\nprint(wrong, 'm vs', round(right * 100, 2), 'cm')\nassert round(wrong / right) == 1000"
  },
  {
   "wrong": "반사체까지 거리 = 음속 × 측정 시간 = 1540 × 65 μs = 10 cm.",
   "why": "측정 시간은 왕복(가서 돌아온) 시간이다. 왕복 거리를 그대로 깊이로 썼다.",
   "fix": "깊이 = c·t/2 = 5.0 cm. 13 μs/cm 규칙으로도 65/13 = 5.0 cm."
  },
  {
   "wrong": "98.6 °F를 섭씨로: 98.6 × 5/9 − 32 = 22.8 °C.",
   "why": "32를 먼저 빼야 한다. 빼는 순서를 바꾸면 체온이 실온처럼 나온다.",
   "fix": "(98.6 − 32) × 5/9 = 37.0 °C.",
   "py": "f = 98.6\nc = (f - 32) * 5 / 9\nprint(round(c, 1), 'C')\nassert round(c, 1) == 37.0"
  },
  {
   "wrong": "덧셈 12.47 m + 3.2 m의 답은 유효숫자 2개인 3.2에 맞춰 16 m로 쓴다.",
   "why": "덧셈·뺄셈은 유효숫자 개수가 아니라 소수점 아래 자리 수로 맞춘다.",
   "fix": "3.2는 소수 첫째 자리까지 → 15.67을 15.7 m로."
  }
 ],
 "essay": {
  "q": "초음파 장비가 \"시간\"을 재서 \"깊이\"를 표시하는 과정을 예로 들어, 단위 환산·유효숫자·정확도와 정밀도·차원 분석이 측정 결과의 신뢰성에 각각 어떤 역할을 하는지 논하라.",
  "intro": "물리 측정의 신뢰성은 단위를 올바르게 다루는 것, 의미 있는 자리까지만 보고하는 것, 오차의 종류를 구분하는 것, 식의 형태를 점검하는 것에 달려 있다.",
  "body": [
   "단위 환산: 장비는 왕복 시간(μs)을 재고 가정 음속 1540 m/s(1.54 mm/μs)로 깊이 = c·t/2를 계산한다. 접두사 μ와 m를 혼동하면 1000배 오류가 난다.",
   "유효숫자: 곱셈·나눗셈은 유효숫자 개수가 가장 적은 값에, 덧셈은 소수 자리에 맞춘다. 정의값과 왕복의 2는 제한하지 않는다.",
   "정확도와 정밀도: 실제 조직 음속이 1540 m/s와 다르면 깊이가 한쪽으로 치우치는 계통 오차(정확도 문제)가 생기고, 잡음은 우연 오차(정밀도 문제)를 만든다. 반복 평균은 정밀도만 개선한다.",
   "차원 분석: λ = c/f, Z = ρc처럼 양변의 M·L·T 지수가 맞는지 확인해 틀린 공식을 걸러 내지만 2나 ½ 같은 무차원 인자는 확인하지 못한다."
  ],
  "concl": "따라서 단위·자릿수·오차 유형·차원을 매번 점검하는 습관이 숫자 계산을 신뢰할 수 있는 물리적 판단으로 바꾼다.",
  "kw": [
   "SI",
   "μs",
   "1540",
   "왕복",
   "유효숫자",
   "accuracy",
   "precision",
   "차원 분석"
  ]
 },
 "rel": [
  "mc-course-map",
  "mc-proportional-reasoning",
  "ea-pulse-echo-timing"
 ],
 "runs": [
  "round trip for 1 cm: 12.99 us\nc = 1.54 mm/us",
  "A: mean=9.620  sd=0.008  error=-1.8%\nB: mean=9.800  sd=0.245  error=+0.0%",
  "c/f (0, 1, 0) OK\nc*f (0, 1, -2) X\nf/c (0, -1, 0) X\nrho*c -> (1, -2, -1)"
 ]
},
{
 "id": "mc-proportional-reasoning",
 "s": "mc",
 "area": "측정·운동",
 "title": "비례 추론과 스케일링",
 "kw": [
  "direct proportion",
  "inverse proportion",
  "inverse-square law",
  "scaling",
  "linearization",
  "power law",
  "slope"
 ],
 "cues": [
  [
   "\"X가 2배가 되면 Y는?\" 문제를 만나면 어떤 순서로 판단하는가?",
   "먼저 Y를 X로 쓴 식에서 X의 지수 n을 찾는다(Y ∝ Xⁿ). 그러면 Y₂/Y₁ = (X₂/X₁)ⁿ이고 나머지 상수는 지워진다. 다른 변수가 고정인지(\"all else constant\") 확인하는 것이 함께 필요하다."
  ],
  [
   "직접 비례(direct proportion)와 단순한 선형 관계(linear relationship)는 어떻게 다른가?",
   "직접 비례는 y = kx로 그래프가 원점을 지나는 직선이다. y = mx + b(b ≠ 0)는 선형이지만 비례가 아니어서, x가 2배여도 y는 2배가 되지 않는다. 데이터 그래프가 원점을 지나는지가 판단 기준이다."
  ],
  [
   "역제곱 법칙(inverse-square law)은 왜 생기는가? 점음원의 세기를 예로 설명하라.",
   "점음원의 출력 P가 반지름 r인 구면 전체(넓이 4πr²)에 퍼지므로 세기 I = P/(4πr²)이다. 거리가 2배면 같은 에너지가 4배 넓이로 퍼져 세기는 1/4이 된다. 에너지 보존과 기하가 원인이다."
  ],
  [
   "측정 데이터가 곡선일 때 지수를 알아내려면 어떤 그래프를 그려야 하나?",
   "log y 대 log x를 그리면(log-log) 거듭제곱 법칙 y = kxⁿ이 기울기 n인 직선이 된다. 지수를 짐작한다면 y 대 x², y 대 1/x처럼 축을 바꿔 직선이 되는지(선형화, linearization) 확인한다."
  ],
  [
   "같은 매질에서 초음파 진동수를 2.5 MHz에서 5.0 MHz로 바꾸면 음속과 파장은 각각 어떻게 되는가? 무엇이 무엇을 결정하는지와 함께 답하라.",
   "음속은 매질이 결정하므로 그대로다. 파장 λ = c/f에서 c가 고정이면 λ ∝ 1/f이므로 파장은 절반이 된다(연부조직에서 약 0.62 mm → 0.31 mm)."
  ],
  [
   "빔 세기 I = P/A에서 빔 지름을 절반으로 줄이면 세기는? 이 관계가 초음파 안전과 어떻게 이어지는가?",
   "넓이 A ∝ 지름²이므로 지름 절반이면 넓이 1/4, 같은 출력이면 세기는 4배다. 집속(focusing)이 세기를 높이므로 같은 출력이라도 초점에서 조직 효과가 커질 수 있다는 점이 안전 판단의 출발점이다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 물리 법칙의 상당수는 **y = k·xⁿ** 꼴이다. 지수 n만 알면 \"2배가 되면?\"에 상수 없이 답할 수 있다: y₂/y₁ = (x₂/x₁)ⁿ.\n- 이 과목이 \"개념 이해\"를 강조할 때 가장 자주 묻는 것이 바로 이 비례 추론(proportional reasoning)이다. 정성 문제(“what happens to X if Y doubles?”)의 대부분이 여기서 풀린다.\n- 실험에서는 반대로 데이터에서 n을 찾는다(선형화, log-log).\n\n## 2. 비례의 다섯 가지 꼴\n| 꼴 | 식 | x가 2배 → y | x가 3배 → y | 예 |\n|---|---|---|---|---|\n| 직접 비례 | y = kx | 2배 | 3배 | Δf ∝ v (도플러) |\n| 역비례 | y = k/x | 1/2 | 1/3 | λ = c/f, T = 1/f |\n| 제곱 비례 | y = kx² | 4배 | 9배 | KE = ½mv², 제동 거리 ∝ v² |\n| 역제곱 비례 | y = k/x² | 1/4 | 1/9 | 점음원 세기, 쿨롱 힘 |\n| 제곱근 비례 | y = k√x | √2 ≈ 1.41배 | √3 ≈ 1.73배 | 진자 주기 T ∝ √L |\n\n> 비율 방법(ratio method): 새 값 / 옛 값 = (새 x / 옛 x)ⁿ × (다른 변수 비율)^m … 바뀌지 않는 변수의 비율은 1이라 사라진다.\n\n## 3. 원리: 왜 이런 꼴이 나오나\n- **기하**: 넓이는 길이², 부피는 길이³. 그래서 퍼지는 에너지(구면 4πr²)는 역제곱, 빔 넓이(지름²)는 세기를 지름의 역제곱으로 만든다.\n- **정의**: λ = c/f는 \"한 주기 동안 간 거리\"라는 정의에서 나온다. c가 고정이면 λ와 f는 역비례.\n- **에너지**: KE = ½mv² → 속력 2배면 운동에너지 4배, 같은 제동력으로 멈추려면 거리 4배.\n- **복합**: 도플러 편이 Δf = 2f₀v cos θ / c는 f₀, v, cos θ에 각각 직접 비례하고 c에 역비례한다. 여러 변수가 동시에 바뀌면 비율을 곱한다.\n\n무엇이 무엇을 결정하나(초음파 쪽):\n- 파장 λ ← c(매질)와 f(변환자). 같은 매질에서 f↑ → λ↓.\n- 축 분해능(axial resolution) = SPL/2 ← 펄스 길이 ← 파장. 그래서 f↑ → 분해능 수치↓(더 좋아짐). 상세는 분해능: 축·측·시간.\n- 감쇠(dB) ← 대략 진동수 × 거리에 비례(연부조직 약 0.5 dB/cm/MHz는 근사). f↑ → 같은 깊이에서 더 많이 감쇠. 계산 연습은 대수 사이트, 물리적 의미는 감쇠: 흡수·산란·반사.\n\n~~~python\n# 비율 방법: 지수 n만으로 \"몇 배?\"에 답하기\ndef factor(ratio_x, n):\n    return ratio_x ** n\ncases = [('direct', 1), ('inverse', -1), ('square', 2), ('inverse-square', -2), ('sqrt', 0.5)]\nfor name, n in cases:\n    print(f'{name:15s} x2 -> {factor(2, n):.3f}   x3 -> {factor(3, n):.3f}')\nassert factor(2, -2) == 0.25 and factor(3, 2) == 9\n# 도플러: f0 2배, v 절반, 각도 같음 -> 변화 없음\nassert factor(2, 1) * factor(0.5, 1) == 1\n~~~\n\n## 4. 실험 데이터에서 관계 찾기(선형화)\n~~~text\n① 데이터를 그대로 그린다 (y vs x) → 직선이고 원점 통과? → 직접 비례\n② 곡선이면 지수를 짐작해 축을 바꾼다: y vs x², y vs 1/x, y vs √x\n③ 직선이 되면 그 기울기가 상수 k\n④ 짐작이 어려우면 log y vs log x → 기울기 = 지수 n\n⑤ 검산: 이론 지수(예: 진자 0.5)와 비교, 단위 확인\n~~~\n- 직선 y = mx + b에서 b ≠ 0이면 **선형이지만 비례는 아니다**. 예: 온도 °F = 1.8·°C + 32. 섭씨가 2배여도 화씨는 2배가 아니다.\n\n### 여러 변수가 동시에 바뀔 때\n- 각 변수의 비율을 지수만큼 올린 뒤 **곱한다**. 더하지 않는다.\n- 예: 세기 I = P/A에서 출력 2배, 빔 지름 절반 → 2 × (1/2)⁻² = 2 × 4 = 8배.\n- 예: Δf = 2f₀v cos θ / c에서 f₀ 2배, v 절반 → 2 × 1/2 = 1, 변화 없음.\n\n### 모델의 적용 조건을 먼저 확인\n| 관계 | 성립 조건 | 깨지는 경우 |\n|---|---|---|\n| I ∝ 1/r² | 사방으로 고르게 퍼지는 점음원, 흡수 없음 | 집속된 초음파 빔, 흡수가 큰 조직 |\n| 제동 거리 ∝ v² | 제동력 일정 | ABS·노면 변화로 힘이 달라질 때 |\n| T ∝ √L (진자) | 작은 진폭, 질점 진자 | 큰 진폭 |\n| λ ∝ 1/f | 같은 매질(c 고정) | 매질이 바뀌면 c도 바뀜 |\n\n> 초음파 빔은 사방으로 퍼지는 점음원이 아니므로 역제곱 법칙을 그대로 적용하면 안 된다. 빔 세기는 넓이(집속)와 감쇠가 함께 결정한다.\n\n~~~python\n# 진자 실험(예시 값): T = 2*pi*sqrt(L/g)로 만든 데이터를 반올림 -> log-log 기울기로 지수 찾기\nimport math, statistics as st\ng = 9.8\nL_m = [0.25, 0.50, 0.75, 1.00, 1.25]\nT_s = [round(2 * math.pi * math.sqrt(L / g), 2) for L in L_m]\nfit = st.linear_regression([math.log(x) for x in L_m], [math.log(y) for y in T_s])\nprint('T (s):', T_s)\nprint(f'log-log slope n = {fit.slope:.3f}')\nassert abs(fit.slope - 0.5) < 0.02\n~~~\n\n## 5. 흔한 오개념과 함정\n- 역제곱을 역비례로 처리: 거리 3배 → 세기 1/3(✗) → 1/9(✓).\n- 퍼센트 증가를 지수와 단순히 곱함: x가 50 % 늘면 x²는 100 % 늘어난다(✗) → 1.5² = 2.25, 즉 125 % 증가(✓). 작은 변화(1~2 %)일 때만 \"지수 × 퍼센트\"가 근사로 맞다.\n- 직선이면 비례라고 결론: 원점을 지나는지 확인해야 한다.\n- 진동수를 높이면 음속도 빨라진다: 음속은 매질이 정한다. 바뀌는 것은 파장.\n- \"다른 조건은 그대로\"를 무시: 비율 방법은 고정된 변수가 무엇인지 먼저 적어야 한다.\n- 곡선 그래프 한 점의 y/x로 지수를 판단: 지수는 log-log 기울기로 본다.\n\n## 6. 초음파로 가는 다리\n- SPI 정성 문항의 상당수가 이 꼴이다: \"진동수를 높이면 파장은? 축 분해능은? 투과 깊이는?\" → 각각 역비례, 좋아짐, 얕아짐.\n- 도플러: 반사체 속도 2배 → 편이 2배. 송신 진동수 2배 → 편이 2배(그래서 aliasing 위험도 바뀜). 각도 0° → 60°는 cos 1 → 0.5로 편이 절반.\n- 집속은 넓이를 줄여 세기를 높인다(지름 절반 → 세기 4배). 출력이 같아도 초점에서 효과가 크다.\n\n> 메타인지 포인트: 공식을 보고 \"어느 변수에 몇 제곱으로 걸려 있나\"를 3초 안에 말할 수 있는지 점검하자. 말할 수 없다면 계산은 맞혀도 정성 문제에서 흔들린다. 반대로 지수만 알고 고정 조건을 빼먹는 실수도 잦으니 \"무엇이 고정인가\"를 항상 같이 적자.",
 "sum": "많은 물리 법칙은 y = kxⁿ 꼴이므로 지수 n만 알면 y₂/y₁ = (x₂/x₁)ⁿ로 \"몇 배가 되나\"를 상수 없이 답할 수 있다. 역제곱 법칙은 에너지가 구면 넓이 4πr²에 퍼지는 기하에서, λ = c/f의 역비례는 정의에서 나오며, 실험 데이터의 지수는 선형화나 log-log 기울기로 찾는다. 직선이어도 원점을 지나지 않으면 비례가 아니고, 비교할 때 무엇이 고정인지 먼저 확인해야 한다.",
 "terms": [
  {
   "en": "directly proportional",
   "ko": "직접 비례",
   "d": "y = kx. \"doubles when x doubles\". 그래프가 원점을 지나는 직선"
  },
  {
   "en": "inversely proportional",
   "ko": "역비례",
   "d": "y = k/x. 예: λ = c/f에서 c 고정 시 λ와 f"
  },
  {
   "en": "inverse-square law",
   "ko": "역제곱 법칙",
   "d": "y ∝ 1/r². 점음원 세기 I = P/(4πr²), 쿨롱 힘"
  },
  {
   "en": "power law",
   "ko": "거듭제곱 법칙",
   "d": "y = kxⁿ. log-log 그래프에서 기울기 n인 직선"
  },
  {
   "en": "linearization",
   "ko": "선형화",
   "d": "축을 x², 1/x, log 등으로 바꿔 데이터를 직선으로 만드는 분석"
  },
  {
   "en": "slope",
   "ko": "기울기",
   "d": "rise over run. 선형화한 그래프에서 상수 k나 지수 n을 줌"
  },
  {
   "en": "y-intercept",
   "ko": "y절편",
   "d": "0이 아니면 선형이지만 비례는 아님(°F = 1.8°C + 32)"
  },
  {
   "en": "scaling",
   "ko": "스케일링",
   "d": "크기·변수를 바꿀 때 다른 양이 어떻게 따라 변하는지의 규칙"
  },
  {
   "en": "all else being equal",
   "ko": "다른 조건이 같다면",
   "d": "영어 정성 문제의 고정 조건 표시. 비율 계산 전에 확인"
  },
  {
   "en": "factor of",
   "ko": "~배",
   "d": "\"increases by a factor of 4\" = 4배가 됨. \"by 4\" (4만큼)와 구별"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "A small speaker radiates sound uniformly in all directions. If you move from 2.0 m to 4.0 m away, by what factor does the intensity change? What if you move to 6.0 m instead?",
   "steps": [
    "① I = P/(4πr²) → I ∝ 1/r²",
    "② 4.0/2.0 = 2 → (1/2)² = 1/4",
    "③ 6.0/2.0 = 3 → (1/3)² = 1/9",
    "④ 검산: 멀어지면 줄어듦 ✓"
   ],
   "ans": "1/4로, 6.0 m에서는 1/9로",
   "py": "from fractions import Fraction as F\nr1 = 2\nf4 = F(r1, 4) ** 2\nf6 = F(r1, 6) ** 2\nprint(f4, f6)\nassert f4 == F(1, 4) and f6 == F(1, 9)"
  },
  {
   "lvl": 1,
   "q": "In soft tissue (c = 1540 m/s), the frequency is changed from 2.5 MHz to 5.0 MHz. Determine both wavelengths in mm (three significant figures) and the factor by which the wavelength changes.",
   "steps": [
    "① λ = c/f, 매질 같음 → c 고정",
    "② 2.5 MHz: 1540/2.5×10⁶ = 6.16×10⁻⁴ m = 0.616 mm",
    "③ 5.0 MHz: 0.308 mm",
    "④ 비율 0.308/0.616 = 1/2 (역비례) ✓"
   ],
   "ans": "0.616 mm → 0.308 mm, 1/2배",
   "py": "c = 1540\nl1 = c / 2.5e6 * 1e3\nl2 = c / 5.0e6 * 1e3\nprint(f'{l1:.3f} mm -> {l2:.3f} mm, ratio {l2/l1:.2f}')\nassert round(l1, 3) == 0.616 and round(l2, 3) == 0.308\nassert abs(l2 / l1 - 0.5) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "A car speeds up from 20 mph to 30 mph. By what factor does its kinetic energy increase? If the braking force is the same, by what factor does the stopping distance change? Express as a decimal.",
   "steps": [
    "① KE = ½mv² → KE ∝ v²",
    "② 30/20 = 1.5 → 1.5² = 2.25",
    "③ 일-에너지: F·d = KE → 같은 F에서 d ∝ KE",
    "④ 제동 거리도 2.25배 (단위 환산 불필요: 비율이므로)"
   ],
   "ans": "운동에너지 2.25배, 제동 거리 2.25배",
   "py": "r = 30 / 20\nke_factor = r ** 2\nd_factor = ke_factor\nprint(ke_factor, d_factor)\nassert ke_factor == 2.25 and d_factor == 2.25\n# 50% 증가가 100% 증가가 아님\nassert ke_factor - 1 != 2 * (r - 1)"
  },
  {
   "lvl": 2,
   "q": "초음파 빔의 출력을 2배로 올리면서 빔 지름은 절반으로 집속했다(다른 조건 동일). 공간 평균 세기 I = P/A는 몇 배가 되는가?",
   "steps": [
    "① I = P/A, A ∝ d²",
    "② P 비율 = 2",
    "③ A 비율 = (1/2)² = 1/4",
    "④ I 비율 = 2 ÷ (1/4) = 8배"
   ],
   "ans": "8배",
   "py": "p_ratio = 2\na_ratio = 0.5 ** 2\ni_ratio = p_ratio / a_ratio\nprint(f'I x{i_ratio:g}')\nassert i_ratio == 8"
  },
  {
   "lvl": 3,
   "q": "A lab group measures pendulum periods (example values): L = 0.25, 0.50, 0.75, 1.00, 1.25 m; T = 1.00, 1.42, 1.74, 2.01, 2.24 s. (a) Find the exponent n in T ∝ Lⁿ from a log-log fit (two decimals). (b) Using T = k√L fitted to the data, predict T for L = 1.60 m (three significant figures).",
   "steps": [
    "① log T 대 log L 회귀 → 기울기 n ≈ 0.50",
    "② T vs √L로 선형화: 원점 통과 기울기 k = Σ(√L·T)/Σ(√L)² ≈ 2.01 s/√m",
    "③ T(1.60) = k·√1.60 = 2.01 × 1.265 ≈ 2.54 s",
    "④ 검산: 이론 2π√(1.60/9.8) = 2.54 s ✓"
   ],
   "ans": "(a) n ≈ 0.50 (b) 약 2.54 s",
   "py": "import math, statistics as st\nL = [0.25, 0.50, 0.75, 1.00, 1.25]\nT = [1.00, 1.42, 1.74, 2.01, 2.24]\nn = st.linear_regression([math.log(x) for x in L], [math.log(y) for y in T]).slope\nsx = [math.sqrt(x) for x in L]\nk = sum(a * b for a, b in zip(sx, T)) / sum(a * a for a in sx)\nT16 = k * math.sqrt(1.60)\nprint(f'n = {n:.2f}, k = {k:.3f}, T(1.60) = {T16:.2f} s')\nassert round(n, 2) == 0.50\nassert round(T16, 2) == 2.54\nassert abs(T16 - 2 * math.pi * math.sqrt(1.60 / 9.8)) < 0.01"
  },
  {
   "lvl": 3,
   "q": "The Doppler shift is Δf = 2f₀v cos θ / c. What happens to Δf if (a) the transmitted frequency doubles and the blood speed halves, with angle unchanged; (b) the insonation angle changes from 0° to 60° with everything else fixed; (c) the angle becomes 90°?",
   "steps": [
    "① Δf ∝ f₀ · v · cos θ (c 고정)",
    "② (a) 2 × 1/2 × 1 = 1 → 변화 없음",
    "③ (b) cos 60°/cos 0° = 0.5 → 절반",
    "④ (c) cos 90° = 0 → 편이 0 (빔이 흐름과 수직)"
   ],
   "ans": "(a) 변화 없음 (b) 절반 (c) 0",
   "py": "import math\na = 2 * 0.5 * 1\nb = math.cos(math.radians(60)) / math.cos(math.radians(0))\nc90 = math.cos(math.radians(90))\nprint(a, round(b, 3), round(c90, 12))\nassert a == 1\nassert math.isclose(b, 0.5)\nassert abs(c90) < 1e-12"
  }
 ],
 "traps": [
  {
   "wrong": "점음원에서 거리가 3배가 되면 세기는 1/3이 된다.",
   "why": "세기는 구면 넓이 4πr²에 반비례하므로 r의 제곱에 반비례한다. 역비례와 역제곱을 혼동했다.",
   "fix": "(1/3)² = 1/9."
  },
  {
   "wrong": "속력이 50 % 늘면 운동에너지는 v²이므로 2 × 50 % = 100 % 늘어난다.",
   "why": "거듭제곱은 비율로 계산해야 한다. \"지수 × 퍼센트\"는 아주 작은 변화에서만 근사로 맞는다.",
   "fix": "1.5² = 2.25 → 125 % 증가.",
   "py": "r = 1.5\nprint((r ** 2 - 1) * 100, '%')\nassert round((r ** 2 - 1) * 100) == 125"
  },
  {
   "wrong": "측정 데이터가 직선 y = 2.0x + 3.0으로 나왔으니 y는 x에 비례한다. x가 2배면 y도 2배다.",
   "why": "y절편이 0이 아니므로 선형(linear)이지만 비례(proportional)는 아니다.",
   "fix": "x = 1 → y = 5, x = 2 → y = 7. 2배가 아니다. 비례는 원점을 지날 때만.",
   "py": "y = lambda x: 2.0 * x + 3.0\nprint(y(1), y(2), y(2) / y(1))\nassert y(2) / y(1) != 2"
  },
  {
   "wrong": "변환자 진동수를 2배로 올리면 음파가 더 빨리 진동하므로 조직 속 음속도 2배가 된다.",
   "why": "음속은 매질(밀도·탄성)이 결정한다. 진동수는 음원이 정하고, 그 결과 바뀌는 것은 파장이다.",
   "fix": "c 그대로, λ = c/f가 절반."
  }
 ],
 "essay": {
  "q": "비례 추론(y ∝ xⁿ)이 물리 문제 해결과 실험 데이터 분석에서 어떤 역할을 하는지 설명하고, 초음파에서 진동수·빔 지름·각도를 바꿀 때의 효과를 예로 들어 논하라.",
  "intro": "물리 법칙의 많은 부분이 y = kxⁿ 꼴이어서, 지수만 알면 상수와 단위 없이도 변화의 방향과 크기를 판단할 수 있다.",
  "body": [
   "비율 방법: y₂/y₁ = (x₂/x₁)ⁿ이며 고정된 변수의 비율은 1이다. 직접·역·제곱·역제곱·제곱근 비례를 구분하는 것이 핵심이다.",
   "원리: 역제곱 법칙은 에너지가 구면 넓이 4πr²에 퍼지는 기하에서, 제곱 비례 KE = ½mv²는 에너지 정의에서, λ = c/f는 파장의 정의에서 나온다.",
   "데이터 분석: 곡선 데이터는 축 변환(선형화)이나 log-log 기울기로 지수를 찾는다. 직선이라도 원점을 지나지 않으면 비례가 아니다.",
   "초음파 예: 같은 매질에서 f를 2배 → λ 절반, 축 분해능 향상, 감쇠 증가로 투과 깊이 감소. 빔 지름 절반 → 넓이 1/4 → 같은 출력에서 세기 4배. 도플러 각도 0°→60° → cos θ가 절반이므로 편이 절반, 90°에서는 0."
  ],
  "concl": "비례 추론은 \"무엇이 고정이고 무엇이 몇 제곱으로 걸려 있나\"를 묻는 사고 습관이며, 정성 문제와 장비 조절의 결과를 예측하는 가장 빠른 도구다.",
  "kw": [
   "비례",
   "inverse-square",
   "지수",
   "log-log",
   "선형화",
   "파장",
   "cos θ",
   "세기"
  ]
 },
 "rel": [
  "mc-units-measurement",
  "wv-intensity-power",
  "wv-wave-speed-medium"
 ],
 "runs": [
  "direct          x2 -> 2.000   x3 -> 3.000\ninverse         x2 -> 0.500   x3 -> 0.333\nsquare          x2 -> 4.000   x3 -> 9.000\ninverse-square  x2 -> 0.250   x3 -> 0.111\nsqrt            x2 -> 1.414   x3 -> 1.732",
  "T (s): [1.0, 1.42, 1.74, 2.01, 2.24]\nlog-log slope n = 0.502"
 ]
}
);
