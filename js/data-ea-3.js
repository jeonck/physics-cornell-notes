/* 일반물리 코넬 노트 데이터 (ea3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "ea-em-spectrum-radiation",
 "s": "ea",
 "area": "빛·전자기파",
 "title": "전자기 스펙트럼과 전리·비전리",
 "kw": [
  "electromagnetic wave",
  "electromagnetic spectrum",
  "photon",
  "photon energy",
  "ionizing radiation",
  "non-ionizing",
  "wavelength",
  "mechanical wave"
 ],
 "cues": [
  [
   "전자기파(EM wave)는 무엇이 진동하는 파동이고, 왜 진공에서도 전달되는가?",
   "전자기파는 서로 수직인 전기장과 자기장이 함께 진동하며 퍼지는 횡파(transverse wave)다. 변하는 전기장이 자기장을, 변하는 자기장이 전기장을 만들어 서로를 이어 가므로 매질(medium)이 필요 없고, 진공에서 c = 3.00×10⁸ m/s로 진행한다."
  ],
  [
   "스펙트럼의 모든 영역(전파부터 감마선까지)이 공통으로 가진 것과 서로 다른 것은 무엇인가?",
   "모두 같은 종류의 전자기파이며 진공에서 같은 속력 c로 진행하고 c = fλ를 따른다. 다른 것은 진동수(frequency)와 파장(wavelength)뿐이고, 그 결과 광자 에너지 E = hf와 물질과의 상호작용(흡수·투과·전리)이 달라진다."
  ],
  [
   "어떤 복사가 전리(ionizing)인지 판단할 때 세기(intensity)와 광자 에너지 중 무엇을 먼저 보아야 하며 왜인가?",
   "광자 하나의 에너지 E = hf를 먼저 본다. 원자·분자에서 전자를 떼어 내는 일은 광자 하나가 한 번에 하므로, 광자 에너지가 이온화 에너지(OpenStax College Physics 2e 29.3: 약 10–1000 eV)에 못 미치면 세기를 아무리 키워도 전리가 일어나지 않는다. 세기는 광자의 개수를 늘릴 뿐이다."
  ],
  [
   "진동수가 같은 5 MHz 초음파와 5 MHz 전파는 왜 파장이 전혀 다른가? 이 비교에 어떤 원리를 쓰는가?",
   "v = fλ에서 진동수가 같아도 속력이 다르면 파장이 다르다. 초음파는 매질 입자가 진동하는 역학적 파동(mechanical wave)으로 연부조직에서 약 1540 m/s, 전파는 전자기파로 약 3.00×10⁸ m/s이므로 파장이 약 0.31 mm 대 60 m로 20만 배 가까이 차이 난다."
  ],
  [
   "광자 에너지를 eV로 빠르게 구하는 식은? 파장이 절반이 되면 에너지는?",
   "E = hc/λ이고 hc ≈ 1240 eV·nm이므로 E(eV) ≈ 1240/λ(nm)이다. 에너지는 파장에 반비례하므로 파장이 절반이면 광자 에너지는 2배가 된다."
  ],
  [
   "초음파 검사가 X선·CT와 달리 \"방사선 피폭이 없다\"고 말하는 물리적 근거와, 그렇다고 영향이 없다는 뜻은 아닌 이유는?",
   "초음파는 전자기파가 아니라 압력의 역학적 파동이라 전리를 일으키는 광자가 없다. 다만 에너지를 전달하므로 열 효과(thermal)와 기계적 효과(mechanical, 예: 공동 현상 cavitation)가 있을 수 있어 ALARA 원칙으로 노출을 최소화한다."
  ]
 ],
 "notes": "## 1. 한눈에\n- 전자기파(electromagnetic wave, EM wave)는 전기장 E와 자기장 B가 서로 수직으로, 진행 방향에도 수직으로 진동하는 **횡파**다. 매질 없이 진공에서 c = 3.00×10⁸ m/s로 진행한다.\n- 스펙트럼(electromagnetic spectrum)은 파장이 긴 쪽부터 radio → microwave → infrared → visible → ultraviolet → X-ray → gamma ray. 모두 같은 물리, **진동수만 다르다**.\n- 광자(photon) 하나의 에너지 E = hf = hc/λ. 계산 지름길 hc ≈ 1240 eV·nm (OpenStax College Physics 2e 29.3).\n- **전리(ionizing)** 여부는 광자 하나의 에너지가 정한다. OpenStax 29.3은 원자·분자 이온화에 약 10–1000 eV가 필요하다고 하고, 가시광 광자는 1.63–3.26 eV(빨강→보라), 자외선은 대략 4–300 eV에 걸친다고 정리한다. 그래서 자외선의 높은 쪽, X선, 감마선이 전리 복사다.\n- **초음파는 전자기파가 아니다.** 매질 입자가 밀고 당기는 역학적 종파(mechanical longitudinal wave)이고, 진공에서는 전달되지 않는다.\n\n## 2. 원리 (모델과 직관)\n### 2-1. 왜 매질이 필요 없나\n변하는 전기장은 자기장을 만들고, 변하는 자기장은 전기장을 만든다(Maxwell의 결론, 정성적으로만). 두 장이 서로를 계속 만들어 내며 스스로 진행하므로 밀고 당길 입자가 필요 없다. 소리는 정반대로, 입자 사이의 탄성(elasticity)과 관성(inertia)이 파동을 전달하므로 매질이 반드시 있어야 한다.\n\n### 2-2. 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 메모 |\n|---|---|---|\n| 진동수 f | 파원(source) | 매질이 바뀌어도 유지 |\n| 진공 속력 c | 자연 상수 | 모든 EM파 동일 |\n| 물질 속 속력 v | 물질(굴절률 n = c/v) | 상세는 빛의 반사와 굴절 |\n| 파장 λ | λ = v/f | 매질이 바뀌면 변함 |\n| 광자 에너지 E | E = hf (진동수만) | 세기와 무관 |\n| 세기 I | 광자 수 × 광자 에너지 | 밝기·출력 |\n| 전리 가능성 | 광자 에너지 vs 이온화 에너지 | 세기로 넘을 수 없음 |\n\n### 2-3. 스펙트럼 지도 (대략적인 경계, 영역은 서로 겹침)\n| 영역 | 대략 파장 | 의료·일상 예 | 전리? |\n|---|---|---|---|\n| radio | m ~ km | 방송, MRI의 RF 펄스 | 비전리 |\n| microwave | mm ~ cm | 전자레인지, 레이더 | 비전리 |\n| infrared | μm 대 | 체온계, 열화상 | 비전리 |\n| visible | 약 380–760 nm | 눈, 내시경 조명 | 비전리 |\n| ultraviolet | 약 10–380 nm | 자외선 살균, 햇볕 화상 | 높은 쪽부터 전리 |\n| X-ray | 약 0.01–10 nm | 방사선 촬영, CT | 전리 |\n| gamma | 더 짧음 | 핵의학 | 전리 |\n가시광 범위 380–760 nm는 OpenStax의 가시광 광자 에너지 1.63–3.26 eV와 1240/λ로 서로 맞는 값이다. X선과 감마선은 파장보다 **발생 기원**(전자 대 원자핵)으로 구분하는 경우가 많다.\n\n### 2-4. 세기와 광자 에너지는 다른 축\n밝은 빨간 불빛은 광자가 많을 뿐 광자 하나는 약 1.8 eV다. 희미한 X선이라도 광자 하나가 수십 keV라 분자 결합을 끊을 수 있다. \"많이 = 강하게\"가 아니라 \"한 방의 크기\"가 전리를 결정한다(광전 효과 photoelectric effect가 이 사실의 실험적 증거).\n\n## 3. 문제 푸는 절차\n~~~text\n① 무엇을 묻나: f, λ, E(J 또는 eV), 전리 여부, 다른 파동과 비교\n② 단위 정리: nm → ×10⁻⁹ m, MHz → ×10⁶ Hz, keV → ×10³ eV\n③ 식 고르기: c = fλ (진공 EM파), v = fλ (매질 속 모든 파동), E = hf = hc/λ\n④ eV 지름길: E(eV) ≈ 1240 / λ(nm)\n⑤ 판단: E가 약 10 eV 이상이면 전리 가능 (OpenStax 29.3 기준 범위)\n⑥ 검산: 파장 ↓ → f ↑ → E ↑, 가시광이면 1.6–3.3 eV 근처인가\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nh, c, e = 6.626e-34, 3.00e8, 1.602e-19\nhc_eV_nm = h * c / e / 1e-9\nprint(f'hc = {hc_eV_nm:.0f} eV·nm (c = 3.00e8 반올림 탓, 보통 1240으로 씀)')\nwaves_nm = {'red 700 nm': 700, 'green 532 nm': 532, 'UV 100 nm': 100, 'X-ray 0.025 nm': 0.025}\nfor name, lam_nm in waves_nm.items():\n    f_Hz = c / (lam_nm * 1e-9)\n    E_eV = hc_eV_nm / lam_nm\n    tag = 'ionizing' if E_eV >= 10 else 'non-ionizing'\n    print(f'{name:15s} f = {f_Hz:.2e} Hz  E = {E_eV:.3g} eV  {tag}')\nassert abs(hc_eV_nm - 1240) < 2\nassert hc_eV_nm / 700 < 10 < hc_eV_nm / 100\n~~~\n\n~~~python\n# 같은 5 MHz라도 파동의 종류(속력)가 다르면 파장이 전혀 다르다\nf_Hz = 5e6\nc_tissue = 1540      # m/s, 연부조직 평균 (장비 가정값)\nc_light = 3.00e8     # m/s, 진공의 EM파\nlam_us_mm = c_tissue / f_Hz * 1e3\nlam_em_m = c_light / f_Hz\nprint(f'5 MHz ultrasound in tissue: {lam_us_mm:.3f} mm')\nprint(f'5 MHz radio wave in vacuum: {lam_em_m:.1f} m')\nprint(f'ratio = {lam_em_m / (lam_us_mm / 1e3):.2e}')\nassert abs(lam_us_mm - 0.308) < 1e-9 and abs(lam_em_m - 60.0) < 1e-9\n~~~\n\n## 5. 흔한 오개념과 함정\n- **\"초음파는 아주 높은 진동수의 전자기파\"** — 아니다. 초음파는 20 kHz 이상의 소리, 즉 역학적 종파다. 진동수 숫자가 아니라 **무엇이 진동하는가**로 분류한다.\n- **\"세기를 높이면 언젠가 전리된다\"** — 광자 하나의 에너지가 문턱 아래면 개수를 늘려도 전리되지 않는다.\n- **\"radiation = 방사능\"** — 영어 radiation은 퍼져 나가는 에너지 전반(전파, 빛, 열 복사 포함)을 가리킨다. 핵심 질문은 ionizing인가 non-ionizing인가.\n- **\"MRI도 방사선 피폭\"** — MRI는 강한 자기장과 라디오파(RF)를 쓰므로 비전리다. 다만 RF 가열 같은 다른 안전 쟁점은 있다.\n- **단위 실수** — nm를 m로 바꿀 때 10⁻⁹ 누락, keV를 eV로 바꿀 때 10³ 누락. 결과가 가시광인데 E가 10⁻⁹ eV처럼 나오면 즉시 의심.\n- **c를 소리에 쓰기** — c = 3.00×10⁸ m/s는 빛 전용. 소리 문제에서 c라는 기호가 나와도 음속(예: 1540 m/s)인지 확인.\n\n## 6. 초음파로 가는 다리\n- 초음파는 비전리라서 임신 중 영상 등에서 1차로 쓰이지만, 에너지를 조직에 전달하므로 **열 효과(thermal index, TI)**와 **기계적 효과(mechanical index, MI)**를 관리한다. 수치 한계는 장비 매뉴얼·기관 지침 확인(상세는 생물학적 효과와 ALARA).\n- 진단 초음파는 대략 2–15 MHz 수준으로, 같은 진동수의 전파보다 파장이 수십만 배 짧다. 그래서 mm 이하의 구조를 볼 수 있다. 파장이 분해능의 바탕이 된다는 생각은 분해능 주제로 이어진다.\n- 초음파실 모니터 화면, 내시경 광섬유 조명, 적외선 체온계처럼 주변 장비는 EM파를 쓰지만, **영상을 만드는 신호 자체는 소리**라는 구분을 말로 설명할 수 있어야 한다.\n\n> 메타인지 포인트: \"에너지가 크다\"는 말을 들으면 그것이 세기(광자 수)인지 광자 하나의 에너지(hf)인지 스스로 되물어 보라. 두 축을 섞지 않고 설명할 수 있어야 전리·비전리를 이해한 것이다. 또 어떤 파동이든 \"무엇이 진동하고, 매질이 필요한가\"를 먼저 말해 보는 습관으로 초음파와 EM파를 구분하는지 점검하라.",
 "sum": "전자기파는 전기장과 자기장이 함께 진동하는 횡파로 진공에서 c = 3.00×10⁸ m/s로 진행하며, 스펙트럼의 영역은 진동수(파장)만 다르다. 광자 에너지 E = hf ≈ 1240/λ(nm) eV가 이온화 에너지(약 10 eV 이상)를 넘는 X선·감마선·고에너지 UV가 전리 복사이고, 세기는 이를 바꾸지 못한다. 초음파는 매질이 필요한 역학적 파동이므로 비전리지만 열·기계적 효과는 관리한다.",
 "terms": [
  {
   "en": "electromagnetic (EM) wave",
   "ko": "전자기파",
   "d": "전기장·자기장이 진동하는 횡파. 매질 불필요, 진공 속력 c = 3.00×10⁸ m/s"
  },
  {
   "en": "electromagnetic spectrum",
   "ko": "전자기 스펙트럼",
   "d": "radio, microwave, infrared, visible, ultraviolet, X-ray, gamma 순(파장 긴 쪽부터)"
  },
  {
   "en": "photon",
   "ko": "광자",
   "d": "빛 에너지의 최소 묶음. 에너지 E = hf"
  },
  {
   "en": "Planck's constant",
   "ko": "플랑크 상수",
   "d": "h = 6.626×10⁻³⁴ J·s. hc ≈ 1240 eV·nm로 자주 씀"
  },
  {
   "en": "electron volt (eV)",
   "ko": "전자볼트",
   "d": "1 eV = 1.602×10⁻¹⁹ J. 원자·광자 에너지 단위"
  },
  {
   "en": "ionizing radiation",
   "ko": "전리 방사선",
   "d": "광자 하나가 원자에서 전자를 떼어 낼 만큼 에너지가 큰 복사(X-ray, gamma, 고에너지 UV)"
  },
  {
   "en": "non-ionizing radiation",
   "ko": "비전리 복사",
   "d": "광자 에너지가 이온화에 못 미치는 복사(radio, microwave, IR, visible)"
  },
  {
   "en": "mechanical wave",
   "ko": "역학적 파동",
   "d": "매질 입자의 진동이 전달되는 파동. 소리·초음파. 진공에서 전달 불가"
  },
  {
   "en": "transverse wave",
   "ko": "횡파",
   "d": "진동 방향이 진행 방향에 수직. EM파는 항상 횡파"
  },
  {
   "en": "wavelength / frequency",
   "ko": "파장 / 진동수",
   "d": "c = fλ. 시험 문장 \"Determine the frequency of light with a wavelength of ...\""
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "Green laser light has a wavelength of 532 nm in vacuum. Determine its frequency. Express your answer in Hz to three significant figures.",
   "steps": [
    "① 식: f = c / λ",
    "② λ = 532 nm = 532×10⁻⁹ m",
    "③ f = (3.00×10⁸ m/s)/(532×10⁻⁹ m) = 5.639×10¹⁴ Hz",
    "④ 유효숫자 3개 → 5.64×10¹⁴ Hz",
    "⑤ 검산: 가시광은 약 4×10¹⁴–8×10¹⁴ Hz ✓"
   ],
   "ans": "5.64×10¹⁴ Hz",
   "py": "c = 3.00e8\nlam_m = 532e-9\nf_Hz = c / lam_m\nprint(f'f = {f_Hz:.3e} Hz')\nassert abs(f_Hz - 5.64e14) / 5.64e14 < 0.005"
  },
  {
   "lvl": 2,
   "q": "Find the energy of one photon of the 532 nm light in (a) joules and (b) electron volts. Use h = 6.626×10⁻³⁴ J·s and 1 eV = 1.602×10⁻¹⁹ J. Round to three significant figures.",
   "steps": [
    "① E = hf, f = 5.639×10¹⁴ Hz",
    "② E = 6.626×10⁻³⁴ × 5.639×10¹⁴ = 3.736×10⁻¹⁹ J",
    "③ eV 환산: 3.736×10⁻¹⁹ / 1.602×10⁻¹⁹ = 2.33 eV",
    "④ 지름길 검산: 1240/532 = 2.33 eV ✓",
    "⑤ 가시광 범위 1.63–3.26 eV 안 → 비전리 ✓"
   ],
   "ans": "(a) 3.74×10⁻¹⁹ J (b) 2.33 eV",
   "py": "h, c, e = 6.626e-34, 3.00e8, 1.602e-19\nf_Hz = c / 532e-9\nE_J = h * f_Hz\nE_eV = E_J / e\nprint(f'E = {E_J:.3e} J = {E_eV:.3f} eV')\nassert abs(E_J - 3.74e-19) / 3.74e-19 < 0.005\nassert abs(E_eV - 2.33) < 0.005\nassert abs(1240 / 532 - E_eV) < 0.01"
  },
  {
   "lvl": 1,
   "q": "If the wavelength of a photon is cut in half, what happens to (a) its frequency and (b) its energy?",
   "steps": [
    "① f = c/λ → λ가 1/2이면 f는 2배",
    "② E = hf → E도 2배",
    "③ 예: 700 nm(1.77 eV) → 350 nm(3.54 eV)",
    "④ 비율 검산: 3.54/1.77 = 2 ✓"
   ],
   "ans": "(a) 2배 (b) 2배",
   "py": "hc = 1240.0  # eV·nm\nE1 = hc / 700\nE2 = hc / 350\nprint(f'{E1:.2f} eV -> {E2:.2f} eV, ratio {E2/E1:.1f}')\nassert abs(E2 / E1 - 2.0) < 1e-12"
  },
  {
   "lvl": 2,
   "q": "5 MHz 초음파(연부조직, 1540 m/s)와 5 MHz 전파(진공, 3.00×10⁸ m/s)의 파장을 각각 구하고, 전파 파장이 초음파 파장의 몇 배인지 두 자리 유효숫자로 답하라.",
   "steps": [
    "① λ = v/f (진동수 같음, 속력 다름)",
    "② 초음파: 1540/(5×10⁶) = 3.08×10⁻⁴ m = 0.308 mm",
    "③ 전파: 3.00×10⁸/(5×10⁶) = 60.0 m",
    "④ 비: 60.0/3.08×10⁻⁴ = 1.95×10⁵ → 약 1.9×10⁵배",
    "⑤ 의미: 속력 비 그대로 (3.00×10⁸/1540) ✓"
   ],
   "ans": "초음파 0.308 mm, 전파 60.0 m, 약 1.9×10⁵배",
   "py": "f = 5e6\nlam_us = 1540 / f\nlam_radio = 3.00e8 / f\nratio = lam_radio / lam_us\nprint(f'{lam_us*1e3:.3f} mm, {lam_radio:.1f} m, ratio {ratio:.2e}')\nassert abs(lam_us - 3.08e-4) < 1e-12 and abs(lam_radio - 60.0) < 1e-9\nassert abs(ratio - 3.00e8 / 1540) < 1e-6\nassert round(ratio, -4) == 190000.0"
  },
  {
   "lvl": 3,
   "q": "A diagnostic X-ray photon has an energy of 50.0 keV (example value). (a) Find its wavelength in nm. (b) Is it ionizing? (c) Explain why turning up the brightness of a red (700 nm) lamp can never make it ionizing.",
   "steps": [
    "① λ(nm) = 1240 / E(eV) = 1240 / 50,000",
    "② λ = 0.0248 nm",
    "③ 50.0 keV ≫ 약 10 eV → ionizing",
    "④ 빨강 700 nm: E = 1240/700 = 1.77 eV < 10 eV",
    "⑤ 밝기는 광자 수만 늘림, 광자 하나의 에너지는 그대로 → 전리 불가"
   ],
   "ans": "(a) 0.0248 nm (b) 전리 (c) 광자 하나 1.77 eV로 문턱 미만, 밝기는 광자 수만 바꿈",
   "py": "hc = 1240.0\nE_xray_eV = 50.0e3\nlam_nm = hc / E_xray_eV\nE_red = hc / 700\nprint(f'X-ray lambda = {lam_nm:.4f} nm, red photon = {E_red:.2f} eV')\nassert abs(lam_nm - 0.0248) < 1e-6\nassert E_xray_eV > 10 > E_red\nfor n_photons in (1, 10**6, 10**12):\n    assert E_red < 10  # 광자 수와 무관"
  }
 ],
 "traps": [
  {
   "wrong": "초음파는 진동수가 매우 높은 전자기파이므로 진공에서도 전달된다.",
   "why": "초음파는 매질 입자의 압축·희박이 전달되는 역학적 종파다. 진동수가 높다는 것은 분류 기준이 아니다.",
   "fix": "무엇이 진동하는지로 분류: 초음파 = 매질 입자(소리), EM파 = 전기장·자기장. 초음파는 진공에서 전달되지 않고 공기층에서도 잘 막혀 젤이 필요하다."
  },
  {
   "wrong": "적외선 램프의 출력을 1000배 올리면 광자 에너지도 커져 결국 DNA를 전리시킬 수 있다.",
   "why": "출력(세기)은 광자 수를 늘릴 뿐, 광자 하나의 에너지 E = hf는 진동수로만 정해진다.",
   "fix": "전리 판단은 E = hf가 이온화 에너지(약 10 eV 이상)를 넘는지로. 적외선 광자는 1 eV 미만이라 비전리. 강한 적외선은 가열(화상)이라는 다른 효과를 낸다.",
   "py": "hc = 1240.0\nE_ir = hc / 1000  # 1000 nm 적외선\nfor power_factor in (1, 1000):\n    print(power_factor, 'x power -> photon', round(E_ir, 2), 'eV')\nassert E_ir < 10"
  },
  {
   "wrong": "λ = 500 nm 이므로 f = c/λ = 3.00×10⁸/500 = 6.0×10⁵ Hz.",
   "why": "nm를 m로 바꾸지 않았다. 500 nm = 5.00×10⁻⁷ m.",
   "fix": "f = 3.00×10⁸ / 5.00×10⁻⁷ = 6.00×10¹⁴ Hz. 가시광 진동수는 10¹⁴ Hz대라는 크기 감각으로 검산.",
   "py": "f_Hz = 3.00e8 / 500e-9\nprint(f'{f_Hz:.2e} Hz')\nassert abs(f_Hz - 6.00e14) < 1e9"
  },
  {
   "wrong": "MRI도 X선처럼 전리 방사선을 쓰므로 피폭 선량을 계산해야 한다.",
   "why": "MRI는 강한 자기장과 라디오파(RF)를 쓴다. 라디오파 광자 에너지는 극히 작아 비전리다.",
   "fix": "X선·CT·핵의학 = 전리, MRI·초음파 = 비전리. 단 MRI는 RF 가열·자성 물체 등 다른 안전 쟁점이 있으므로 기관 지침을 따른다."
  }
 ],
 "essay": {
  "q": "전자기 스펙트럼의 구조와 전리·비전리를 가르는 물리적 기준을 설명하고, 초음파가 왜 비전리이면서도 안전 관리가 필요한지 서술하라.",
  "intro": "전자기파는 전기장과 자기장이 서로를 만들며 진행하는 횡파로, 스펙트럼의 모든 영역은 진동수(파장)만 다른 같은 현상이다.",
  "body": [
   "스펙트럼은 파장이 긴 쪽부터 radio, microwave, infrared, visible(약 380–760 nm), ultraviolet, X-ray, gamma 순이며, 모두 진공에서 c = 3.00×10⁸ m/s, c = fλ를 따른다.",
   "광자 하나의 에너지는 E = hf = hc/λ ≈ 1240/λ(nm) eV로 진동수에만 비례한다. 세기는 광자 수를 바꿀 뿐 광자 하나의 에너지를 바꾸지 않는다.",
   "전리는 광자 하나가 원자·분자에서 전자를 떼어 낼 때 일어나므로, 광자 에너지가 이온화 에너지(OpenStax 기준 약 10–1000 eV)를 넘는 고에너지 UV, X선, 감마선이 전리 복사다.",
   "초음파는 매질 입자가 진동하는 역학적 종파로 광자가 없어 전리를 일으키지 않는다. 같은 5 MHz라도 연부조직 초음파 파장은 0.308 mm로 전파의 60 m와 전혀 다르다.",
   "그러나 초음파도 조직에 에너지를 전달하므로 열 효과와 기계적 효과(공동 현상)가 있고, 이를 TI·MI로 감시하며 ALARA 원칙에 따라 필요한 만큼만 노출한다."
  ],
  "concl": "따라서 전리 여부는 \"얼마나 센가\"가 아니라 \"광자 하나가 얼마나 큰가\"로 판단하며, 비전리인 초음파도 에너지 전달에 따른 생물학적 효과를 관리해야 한다.",
  "kw": [
   "photon",
   "E = hf",
   "ionizing",
   "non-ionizing",
   "mechanical wave",
   "세기",
   "1240",
   "ALARA"
  ]
 },
 "rel": [
  "wv-wave-basics",
  "ea-bioeffects-safety",
  "ea-light-reflection-refraction"
 ],
 "runs": [
  "hc = 1241 eV·nm (c = 3.00e8 반올림 탓, 보통 1240으로 씀)\nred 700 nm      f = 4.29e+14 Hz  E = 1.77 eV  non-ionizing\ngreen 532 nm    f = 5.64e+14 Hz  E = 2.33 eV  non-ionizing\nUV 100 nm       f = 3.00e+15 Hz  E = 12.4 eV  ionizing\nX-ray 0.025 nm  f = 1.20e+19 Hz  E = 4.96e+04 eV  ionizing",
  "5 MHz ultrasound in tissue: 0.308 mm\n5 MHz radio wave in vacuum: 60.0 m\nratio = 1.95e+05"
 ]
},
{
 "id": "ea-light-reflection-refraction",
 "s": "ea",
 "area": "빛·전자기파",
 "title": "빛의 반사와 굴절",
 "kw": [
  "law of reflection",
  "specular reflection",
  "diffuse reflection",
  "index of refraction",
  "Snell's law",
  "critical angle",
  "total internal reflection",
  "fiber optics"
 ],
 "cues": [
  [
   "반사 법칙(law of reflection)은 무엇이고, 각도는 무엇을 기준으로 재는가?",
   "입사각과 반사각이 같다(θi = θr). 두 각 모두 표면이 아니라 표면에 수직인 법선(normal)을 기준으로 잰다. 거친 표면에서도 각 지점에서는 이 법칙이 성립하지만 법선 방향이 제각각이라 빛이 흩어진다(diffuse reflection)."
  ],
  [
   "빛이 다른 매질로 들어갈 때 굴절이 일어나는 근본 원인은 무엇이고, f·v·λ 중 무엇이 변하지 않는가?",
   "매질마다 빛의 속력 v = c/n이 다르기 때문이다. 파면의 한쪽이 먼저 느린 매질에 들어가 느려지면서 진행 방향이 꺾인다. 진동수 f는 광원이 정하므로 그대로이고, 속력과 파장 λ = λ₀/n이 변한다."
  ],
  [
   "Snell's law를 쓰고, 느린(굴절률 큰) 매질로 들어갈 때 광선이 법선 쪽과 반대쪽 중 어디로 꺾이는지 설명하라.",
   "n₁ sin θ₁ = n₂ sin θ₂. n₂ > n₁이면 sin θ₂ < sin θ₁이므로 광선은 법선 쪽으로(toward the normal) 꺾인다. 반대로 빠른 매질로 나가면 법선에서 멀어진다."
  ],
  [
   "전반사(total internal reflection)가 일어나려면 어떤 두 조건이 필요한가? 임계각 식은?",
   "① 굴절률이 큰 매질에서 작은 매질로 진행하고(n₁ > n₂) ② 입사각이 임계각보다 커야 한다. 임계각은 sin θc = n₂/n₁이며, 이때 굴절각이 90°가 된다."
  ],
  [
   "소리(초음파)의 굴절에 스넬의 법칙을 쓸 때, 빛과 비교해 식의 모양은 어떻게 바뀌는가?",
   "소리에는 굴절률 대신 음속을 쓴다: sin θ₂ / sin θ₁ = c₂ / c₁. 빛에서 n이 크다는 것은 느리다는 뜻이므로, 두 식 모두 \"느린 매질로 가면 법선 쪽으로 꺾인다\"는 같은 내용이다. 단, 수직 입사(0°)면 어느 쪽도 꺾이지 않는다."
  ],
  [
   "초음파 영상에서 굴절이 문제가 되는 이유는 무엇이며, 경면 반사와 산란의 구분이 영상에 어떻게 연결되는가?",
   "장비는 소리가 직선으로 왕복했다고 가정하므로 굴절로 경로가 꺾이면 구조가 옆으로 잘못 놓이는 굴절 인공물(refraction artifact)이 생긴다. 매끈하고 큰 경계는 경면 반사(specular reflection)라 각도에 민감하고, 작은 구조는 산란(scattering)해 각도와 상관없이 조직의 결(texture)을 만든다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **반사 법칙(law of reflection)**: θi = θr, 각도는 **법선(normal)** 기준.\n- **굴절률(index of refraction)**: n = c/v (OpenStax College Physics 2e 식 25.2). 진공 n = 1, 물질은 n > 1.\n- **스넬의 법칙(Snell's law)**: n₁ sin θ₁ = n₂ sin θ₂ (OpenStax 식 25.7).\n- 경계를 넘어도 **진동수 f는 그대로**, 속력 v와 파장 λ가 변한다(λ = λ₀/n).\n- **전반사(total internal reflection)**: n₁ > n₂이고 θ₁ > θc, sin θc = n₂/n₁. 광섬유(fiber optics)와 내시경의 원리.\n- 소리에도 같은 원리: sin θ₂/sin θ₁ = c₂/c₁ (상세는 굴절과 스넬의 법칙).\n\n## 2. 원리 (모델과 직관)\n### 2-1. 반사: 경면 대 난반사\n매끈한 거울은 모든 지점의 법선이 같은 방향이라 반사광이 한 방향으로 모인다(specular reflection, 경면 반사). 종이처럼 거친 면은 지점마다 법선이 달라 빛이 사방으로 흩어진다(diffuse reflection, 난반사). 반사 법칙은 두 경우 모두 각 지점에서 성립한다. 우리가 물체를 어느 방향에서나 볼 수 있는 것은 난반사 덕분이다.\n\n### 2-2. 굴절: 왜 꺾이나 (행진하는 대열 모델)\n군인들이 비스듬히 포장도로에서 진흙밭으로 들어간다고 생각하자. 먼저 진흙에 닿은 쪽이 느려지고 아직 포장도로에 있는 쪽은 빠르게 가므로 대열 전체가 방향을 튼다. 파면(wavefront)도 같다. 느린 매질에 들어가면 **법선 쪽으로**, 빠른 매질로 나오면 **법선에서 멀어지는 쪽으로** 꺾인다. 수직으로 들어가면 대열 전체가 동시에 느려지므로 꺾이지 않는다.\n\n### 2-3. 무엇이 무엇을 결정하나\n| 양 | 결정하는 것 | 경계에서 |\n|---|---|---|\n| 진동수 f | 광원 | 변하지 않음 |\n| 속력 v | 매질 (v = c/n) | 변함 |\n| 파장 λ | v와 f (λ = v/f = λ₀/n) | 변함 |\n| 꺾이는 각도 | 두 매질의 n 비(빛), c 비(소리)와 입사각 | 스넬의 법칙 |\n| 반사되는 양 | 두 매질의 차이(빛: n 차이, 소리: 임피던스 Z 차이) | 차이가 클수록 많이 |\n\n### 2-4. 대표 굴절률 (OpenStax College Physics 2e 표 25.1)\n| 매질 | n |\n|---|---|\n| 공기(0 °C, 1 atm) | 1.000293 |\n| 물(20 °C) | 1.333 |\n| 얼음(0 °C) | 1.309 |\n| 크라운 유리 | 1.52 |\n| 다이아몬드 | 2.419 |\n보통 계산에서는 공기를 1.00으로 둔다. 다이아몬드의 n이 크면 임계각이 작아(약 24°) 들어온 빛이 안에서 여러 번 전반사되어 반짝인다.\n\n### 2-5. 전반사와 광섬유\nn이 큰 유리 심(core)을 n이 조금 작은 피복(cladding)이 감싸면, 심 안에서 임계각보다 비스듬히 부딪힌 빛은 빠져나가지 못하고 계속 전반사하며 휘어진 섬유를 따라간다. 내시경(endoscope)이 몸 안을 비추고 영상을 가져오는 원리다. 전반사는 \"반사율 100 %\"라는 점에서 거울(일부 흡수)보다 효율적이다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 그림: 경계선, 법선(점선), 입사광·굴절광 표시\n② 각도: 법선 기준인지 확인 (표면 기준이면 90° − 각)\n③ 식: n₁ sin θ₁ = n₂ sin θ₂ → θ₂ = sin⁻¹(n₁ sin θ₁ / n₂)\n④ sin⁻¹ 안이 1보다 크면 → 굴절 없음, 전반사\n⑤ 임계각: sin θc = n₂/n₁ (n₁ > n₂ 일 때만 존재)\n⑥ 검산: 느린 매질로 → θ₂ < θ₁, 계산기 degree 모드 확인\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nimport math\ndef snell(n1, n2, th1_deg):\n    s = n1 * math.sin(math.radians(th1_deg)) / n2\n    return None if s > 1 else math.degrees(math.asin(s))\nn_air, n_water, n_glass = 1.00, 1.333, 1.52\nfor th in (0, 30, 60, 89):\n    print(f'air->water {th:2d} deg -> {snell(n_air, n_water, th):.1f} deg')\nthc = math.degrees(math.asin(n_air / n_glass))\nprint(f'glass->air critical angle = {thc:.1f} deg')\nprint('glass->air at 50 deg:', snell(n_glass, n_air, 50))\nassert snell(n_air, n_water, 0) == 0\nassert snell(n_glass, n_air, 50) is None\nassert math.isclose(thc, 41.1, abs_tol=0.05)\n~~~\n\n~~~python\n# 경계에서 f는 유지, v와 λ만 바뀐다 (600 nm 빛이 물로)\nimport math\nc = 3.00e8\nlam0_nm, n = 600, 1.333\nf_Hz = c / (lam0_nm * 1e-9)\nv = c / n\nlam_nm = lam0_nm / n\nprint(f'f = {f_Hz:.2e} Hz (same), v = {v:.3e} m/s, lambda = {lam_nm:.0f} nm')\nassert math.isclose(v / (lam_nm * 1e-9), f_Hz, rel_tol=1e-9)\n~~~\n\n## 5. 흔한 오개념과 함정\n- **각도를 표면에서 잰다** — 법선 기준이다. 문제에서 \"30° above the surface\"라고 하면 입사각은 60°.\n- **굴절하면 색(진동수)이 바뀐다** — 물속에서도 빨강은 빨강. 바뀌는 것은 속력과 파장.\n- **전반사는 빠른 매질에서 느린 매질로 갈 때** — 반대다. n이 큰(느린) 쪽에서 작은(빠른) 쪽으로 나갈 때만 임계각이 있다.\n- **소리의 스넬 법칙에 굴절률처럼 음속을 곱한다** — 빛은 n₁ sin θ₁ = n₂ sin θ₂(곱), 소리는 sin θ₁/c₁ = sin θ₂/c₂(나눗셈). n은 속력에 반비례하기 때문.\n- **계산기 radian 모드** — sin 30이 −0.988이 나오면 radian 모드다. 미국 시험장 공학용 계산기는 DEG 표시를 꼭 확인.\n- **\"굴절이 크면 반사도 크다\"** — 빛에서는 n 차이가 클수록 둘 다 커지는 경향이 있지만, 소리의 반사는 임피던스 Z = ρc 차이, 굴절은 음속 차이가 결정한다. 원인이 다르다(상세는 반사·투과와 음향 임피던스).\n\n## 6. 초음파로 가는 다리\n- 초음파에서도 수직 입사(normal incidence)면 굴절이 없고, **비스듬한 입사(oblique incidence) + 음속 차이**가 있어야 굴절이 생긴다.\n- 장비는 \"직선 왕복, 1540 m/s\"를 가정하므로 굴절된 경로의 반사체를 **옆으로 잘못 그린다**(굴절 인공물). 지방과 근육 경계처럼 음속 차이가 있는 곳에서 구조가 이중으로 보이는 원인으로 설명된다(상세는 영상 인공물의 물리).\n- 경면 반사는 빔이 경계에 수직일 때 강하게 돌아오므로 탐촉자 각도에 따라 밝기가 크게 변한다. 반면 산란은 각도 의존이 적어 실질 장기의 결을 만든다.\n\n> 메타인지 포인트: \"법선 그리기 → 느린 쪽인가 빠른 쪽인가 → 꺾이는 방향 예측\"을 계산 전에 말로 먼저 해 보라. 예측과 계산 결과의 방향이 다르면 n과 c를 거꾸로 넣었거나 각도 기준을 잘못 잡은 것이다.",
 "sum": "반사는 법선 기준 θi = θr을 따르고, 굴절은 매질마다 속력(n = c/v)이 달라 생기며 n₁ sin θ₁ = n₂ sin θ₂(스넬의 법칙)로 계산한다. 경계에서 진동수는 유지되고 속력·파장이 변하며, n이 큰 매질에서 작은 매질로 임계각보다 비스듬히 가면 전반사가 일어나 광섬유의 원리가 된다. 소리도 같은 원리(sin θ₂/sin θ₁ = c₂/c₁)로 굴절해 초음파 굴절 인공물을 만든다.",
 "terms": [
  {
   "en": "law of reflection",
   "ko": "반사 법칙",
   "d": "입사각 = 반사각, 법선 기준"
  },
  {
   "en": "normal (line)",
   "ko": "법선",
   "d": "경계면에 수직인 기준선. 모든 각도의 기준"
  },
  {
   "en": "specular reflection",
   "ko": "경면 반사",
   "d": "매끈한 면의 한 방향 반사. 초음파에서도 각도 의존적 강한 반사"
  },
  {
   "en": "diffuse reflection / scattering",
   "ko": "난반사 / 산란",
   "d": "거친 면이나 작은 구조에서 사방으로 흩어지는 반사"
  },
  {
   "en": "index of refraction",
   "ko": "굴절률",
   "d": "n = c/v. 물 1.333, 크라운 유리 1.52 (OpenStax 표 25.1)"
  },
  {
   "en": "Snell's law",
   "ko": "스넬의 법칙",
   "d": "n₁ sin θ₁ = n₂ sin θ₂. 시험 문장 \"Use Snell's law to find the angle of refraction\""
  },
  {
   "en": "angle of incidence / refraction",
   "ko": "입사각 / 굴절각",
   "d": "둘 다 법선에서 잰 각"
  },
  {
   "en": "critical angle",
   "ko": "임계각",
   "d": "sin θc = n₂/n₁ (n₁ > n₂). 굴절각이 90°가 되는 입사각"
  },
  {
   "en": "total internal reflection (TIR)",
   "ko": "전반사",
   "d": "임계각보다 큰 입사각에서 빛이 모두 반사됨"
  },
  {
   "en": "fiber optics",
   "ko": "광섬유",
   "d": "전반사로 빛을 가두어 전달. 내시경·통신에 사용"
  },
  {
   "en": "oblique incidence",
   "ko": "비스듬한 입사",
   "d": "수직이 아닌 입사. 굴절의 조건(초음파 SPI 용어)"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "The index of refraction of fresh water is 1.333. What is the speed of light in water? Express your answer in m/s to three significant figures.",
   "steps": [
    "① 식: v = c / n",
    "② v = 3.00×10⁸ / 1.333",
    "③ v = 2.2506×10⁸ m/s",
    "④ 유효숫자 3개 → 2.25×10⁸ m/s",
    "⑤ 검산: n > 1 → v < c ✓"
   ],
   "ans": "2.25×10⁸ m/s",
   "py": "v = 3.00e8 / 1.333\nprint(f'v = {v:.3e} m/s')\nassert abs(v - 2.25e8) / 2.25e8 < 0.005 and v < 3.00e8"
  },
  {
   "lvl": 2,
   "q": "A ray of light in air (n = 1.00) strikes a calm water surface (n = 1.333) at an angle of incidence of 30.0°. Use Snell's law to find the angle of refraction. Round to three significant figures.",
   "steps": [
    "① n₁ sin θ₁ = n₂ sin θ₂",
    "② sin θ₂ = 1.00 × sin 30.0° / 1.333 = 0.500/1.333 = 0.3751",
    "③ θ₂ = sin⁻¹(0.3751) = 22.03°",
    "④ 답: 22.0°",
    "⑤ 검산: 느린 매질로 → 법선 쪽으로, 22.0° < 30.0° ✓"
   ],
   "ans": "22.0°",
   "py": "import math\ns = 1.00 * math.sin(math.radians(30.0)) / 1.333\nth2 = math.degrees(math.asin(s))\nprint(f'theta2 = {th2:.2f} deg')\nassert math.isclose(th2, 22.0, abs_tol=0.05) and th2 < 30.0"
  },
  {
   "lvl": 2,
   "q": "Determine the critical angle for light traveling from crown glass (n = 1.52) into air (n = 1.00). What happens to a ray that hits the glass–air surface from inside at 50.0°?",
   "steps": [
    "① 조건: n₁ = 1.52 > n₂ = 1.00 → 임계각 존재",
    "② sin θc = 1.00/1.52 = 0.6579",
    "③ θc = 41.1°",
    "④ 50.0° > 41.1° → sin θ₂ 계산값 1.16 > 1",
    "⑤ 결론: 굴절광 없음, 전반사"
   ],
   "ans": "θc = 41.1°, 50.0°에서는 전반사",
   "py": "import math\nthc = math.degrees(math.asin(1.00 / 1.52))\ns50 = 1.52 * math.sin(math.radians(50.0)) / 1.00\nprint(f'critical = {thc:.1f} deg, sin(theta2) at 50 deg = {s50:.2f}')\nassert math.isclose(thc, 41.1, abs_tol=0.05)\nassert s50 > 1"
  },
  {
   "lvl": 2,
   "q": "Light with a vacuum wavelength of 600 nm enters water (n = 1.333). Find (a) its frequency and (b) its wavelength in water. Does its color change?",
   "steps": [
    "① f = c/λ₀ = 3.00×10⁸ / 600×10⁻⁹ = 5.00×10¹⁴ Hz",
    "② 경계에서 f 유지",
    "③ λ = λ₀/n = 600/1.333 = 450 nm",
    "④ 색은 진동수(그리고 눈의 반응)가 정하므로 그대로",
    "⑤ 검산: v = fλ = 5.00×10¹⁴ × 450×10⁻⁹ = 2.25×10⁸ m/s = c/n ✓"
   ],
   "ans": "(a) 5.00×10¹⁴ Hz (b) 450 nm, 색은 변하지 않음",
   "py": "f_Hz = 3.00e8 / 600e-9\nlam_w_nm = 600 / 1.333\nv = f_Hz * lam_w_nm * 1e-9\nprint(f'f = {f_Hz:.2e} Hz, lambda_water = {lam_w_nm:.0f} nm, v = {v:.3e} m/s')\nassert abs(f_Hz - 5.00e14) < 1e6 and round(lam_w_nm) == 450\nassert abs(v - 3.00e8 / 1.333) < 1"
  },
  {
   "lvl": 3,
   "q": "초음파 빔이 근육(예시 음속 1580 m/s)에서 지방(예시 음속 1450 m/s)으로 입사각 20.0°로 들어간다. 투과각을 구하고, 빔이 법선 쪽으로 꺾이는지 판단하라. 또 장비가 이 굴절을 모르면 영상에 무엇이 생기는지 한 문장으로 말하라.",
   "steps": [
    "① 소리의 스넬: sin θ₂ / sin θ₁ = c₂ / c₁",
    "② sin θ₂ = sin 20.0° × 1450/1580 = 0.3420 × 0.9177 = 0.3139",
    "③ θ₂ = sin⁻¹(0.3139) = 18.3°",
    "④ 느린 매질로 → 법선 쪽으로 꺾임 (18.3° < 20.0°)",
    "⑤ 장비는 직선 경로 가정 → 반사체를 옆으로 잘못 배치(굴절 인공물)"
   ],
   "ans": "약 18.3°, 법선 쪽으로 꺾임, 구조가 옆으로 잘못 놓이는 굴절 인공물",
   "py": "import math\nc1, c2 = 1580, 1450\nth2 = math.degrees(math.asin(math.sin(math.radians(20.0)) * c2 / c1))\nprint(f'transmission angle = {th2:.1f} deg')\nassert math.isclose(th2, 18.3, abs_tol=0.05) and th2 < 20.0\n# 수직 입사면 굴절 없음\nassert math.asin(math.sin(0.0) * c2 / c1) == 0.0"
  }
 ],
 "traps": [
  {
   "wrong": "광선이 수면과 30°를 이루며 들어오므로 입사각 30°를 스넬의 법칙에 넣었다.",
   "why": "입사각은 표면이 아니라 법선에서 잰다. 수면과 30°면 법선과는 60°다.",
   "fix": "θ₁ = 90° − 30° = 60°를 넣는다. 공기→물이면 sin θ₂ = sin 60°/1.333 = 0.650, θ₂ ≈ 40.5°.",
   "py": "import math\nth2 = math.degrees(math.asin(math.sin(math.radians(60)) / 1.333))\nprint(round(th2, 1))\nassert math.isclose(th2, 40.5, abs_tol=0.1)"
  },
  {
   "wrong": "공기에서 물로 들어가는 빛도 입사각이 충분히 크면 전반사된다.",
   "why": "전반사는 n이 큰 매질에서 작은 매질로 나갈 때만 가능하다. 공기→물은 sin θ₂ = sin θ₁/1.333 < 1이 항상 성립한다.",
   "fix": "물→공기(또는 유리→공기) 방향에서만 임계각 sin θc = n₂/n₁이 존재한다. 물→공기 임계각은 약 48.6°.",
   "py": "import math\nassert all(math.sin(math.radians(t)) / 1.333 < 1 for t in range(0, 90))\nprint(round(math.degrees(math.asin(1 / 1.333)), 1))"
  },
  {
   "wrong": "소리가 근육(1580 m/s)에서 지방(1450 m/s)으로 갈 때 빛처럼 c₁ sin θ₁ = c₂ sin θ₂ 로 계산했다.",
   "why": "빛의 식은 굴절률 n을 곱하는 꼴인데 n은 속력에 반비례한다. 소리는 속력을 그대로 쓰므로 나눗셈 꼴 sin θ₁/c₁ = sin θ₂/c₂가 되어야 한다.",
   "fix": "sin θ₂ = sin θ₁ × c₂/c₁. 느린 지방으로 가면 법선 쪽으로 꺾여 θ₂ < θ₁이 되는지 방향으로 검산."
  },
  {
   "wrong": "빨간 레이저를 물속에 비추면 파장이 짧아지므로 초록색으로 보인다.",
   "why": "색은 진동수(와 눈의 반응)로 정해지며 진동수는 경계에서 변하지 않는다. 짧아지는 것은 물속 파장일 뿐이다.",
   "fix": "f 유지, λ = λ₀/n. 물속에서도 빨강으로 보인다."
  }
 ],
 "essay": {
  "q": "빛의 반사와 굴절의 원리를 스넬의 법칙과 전반사를 중심으로 설명하고, 같은 원리가 초음파 영상의 굴절 인공물로 어떻게 이어지는지 서술하라.",
  "intro": "반사와 굴절은 파동이 두 매질의 경계를 만날 때 일어나며, 굴절은 매질마다 파동의 속력이 다르기 때문에 생긴다.",
  "body": [
   "반사는 법선을 기준으로 입사각과 반사각이 같은 반사 법칙을 따르고, 매끈한 면은 경면 반사, 거친 면은 난반사를 일으킨다.",
   "굴절률 n = c/v가 큰 매질일수록 빛이 느리며, 비스듬히 입사한 파면의 한쪽이 먼저 느려지면서 n₁ sin θ₁ = n₂ sin θ₂에 따라 법선 쪽으로 꺾인다. 진동수는 유지되고 속력과 파장이 변한다.",
   "n이 큰 매질에서 작은 매질로 갈 때 입사각이 sin θc = n₂/n₁로 정해지는 임계각을 넘으면 전반사가 일어나며, 광섬유와 내시경이 이 원리를 쓴다.",
   "소리도 sin θ₂/sin θ₁ = c₂/c₁에 따라 굴절하며, 비스듬한 입사와 음속 차이가 함께 있어야 한다.",
   "초음파 장비는 직선 경로를 가정하므로 굴절된 빔이 만난 반사체를 실제와 다른 옆 위치에 그려 굴절 인공물을 만든다."
  ],
  "concl": "결국 반사·굴절은 \"법선 기준의 각도\"와 \"속력 차이\"라는 두 개념으로 빛과 소리 모두에서 같은 방식으로 이해할 수 있다.",
  "kw": [
   "law of reflection",
   "normal",
   "Snell",
   "index of refraction",
   "critical angle",
   "total internal reflection",
   "oblique",
   "artifact"
  ]
 },
 "rel": [
  "wv-refraction-snell",
  "wv-reflection-impedance",
  "ea-lenses-images"
 ],
 "runs": [
  "air->water  0 deg -> 0.0 deg\nair->water 30 deg -> 22.0 deg\nair->water 60 deg -> 40.5 deg\nair->water 89 deg -> 48.6 deg\nglass->air critical angle = 41.1 deg\nglass->air at 50 deg: None",
  "f = 5.00e+14 Hz (same), v = 2.251e+08 m/s, lambda = 450 nm"
 ]
},
{
 "id": "ea-lenses-images",
 "s": "ea",
 "area": "빛·전자기파",
 "title": "렌즈와 상",
 "kw": [
  "converging lens",
  "diverging lens",
  "focal length",
  "real image",
  "virtual image",
  "thin lens equation",
  "magnification",
  "acoustic lens"
 ],
 "cues": [
  [
   "볼록 렌즈(converging lens)가 빛을 한 점에 모으는 이유를 굴절로 설명하라.",
   "렌즈의 양면이 휘어 있어 렌즈의 어느 높이로 들어온 광선이든 두 번의 굴절로 축 쪽으로 꺾이는데, 가장자리일수록 면이 더 기울어 더 많이 꺾인다. 그래서 축에 평행하게 들어온 광선이 모두 초점(focal point)에 모인다."
  ],
  [
   "얇은 렌즈 방정식과 배율 식을 쓰고, 각 부호가 무엇을 뜻하는지 말하라.",
   "1/f = 1/d_o + 1/d_i, m = −d_i/d_o = h_i/h_o. f > 0은 볼록(수렴), f < 0은 오목(발산) 렌즈이고, d_i > 0은 렌즈 반대편의 실상(real image), d_i < 0은 물체 쪽의 허상(virtual image)이다. m < 0이면 거꾸로 선 상이다."
  ],
  [
   "실상과 허상을 구분하는 물리적 기준은 무엇인가? 스크린에 맺히는 것은?",
   "실상은 광선이 실제로 한 점에 모였다가 퍼지는 상이므로 스크린에 맺힌다. 허상은 광선이 실제로는 모이지 않고 연장선이 모이는 것처럼 보이는 상이라 스크린에 맺히지 않고 눈으로만 볼 수 있다."
  ],
  [
   "볼록 렌즈에서 물체가 초점 밖에 있을 때와 안에 있을 때 상의 종류가 어떻게 바뀌는가? 어느 식으로 판단하는가?",
   "얇은 렌즈 방정식으로 판단한다. d_o > f이면 d_i > 0인 거꾸로 선 실상이고, d_o < f이면 d_i < 0인 바로 선 확대 허상(돋보기)이다. d_o = f이면 광선이 평행하게 나가 상이 무한히 멀어진다."
  ],
  [
   "렌즈 문제를 풀 때 광선 추적(ray diagram)과 렌즈 방정식 중 무엇을 먼저 하는 것이 좋은가? 왜 그런가?",
   "간단한 광선 추적을 먼저 해 상의 위치·방향·크기를 정성적으로 예측한 뒤 방정식으로 숫자를 구한다. 부호 실수가 렌즈 문제의 가장 흔한 오류라서, 미리 그려 둔 예측이 계산 결과의 부호를 검산하는 기준이 된다."
  ],
  [
   "초음파 변환자의 음향 렌즈(acoustic lens)는 광학 렌즈와 어떤 원리를 공유하며, 초점이 영상에 주는 이점은?",
   "둘 다 매질 사이의 속력 차이로 생기는 굴절을 이용해 파면을 휘게 해 빔을 모은다. 초점 부위(focal zone)에서 빔 폭이 가장 좁아 측 분해능(lateral resolution)이 가장 좋아지며, 초점을 지나면 빔이 다시 퍼진다."
  ]
 ],
 "notes": "## 1. 한눈에\n- **볼록 렌즈(converging lens)**: 가운데가 두꺼움, 평행광을 초점 F에 모음, f > 0.\n- **오목 렌즈(diverging lens)**: 가운데가 얇음, 평행광을 퍼뜨림(초점에서 나온 것처럼), f < 0.\n- **얇은 렌즈 방정식(thin lens equation)**: 1/f = 1/d_o + 1/d_i.\n- **배율(magnification)**: m = −d_i/d_o = h_i/h_o.\n- **렌즈 굴절력(power)**: P = 1/f, f를 m로 두면 단위는 diopter(D). 안경 처방 +2.5 D는 f = 0.40 m.\n- 원리는 모두 **굴절**이다(상세는 빛의 반사와 굴절). 렌즈 재료가 주변보다 느리면 볼록 모양이 빛을 모은다.\n\n## 2. 원리 (모델과 직관)\n### 2-1. 렌즈 = 기울기가 연속으로 바뀌는 프리즘 묶음\n렌즈의 아주 작은 조각은 프리즘처럼 작동한다. 볼록 렌즈의 가장자리 조각은 기울기가 커서 많이 꺾고, 중심 조각은 평행판이라 거의 꺾지 않는다. 그래서 평행광은 모두 한 점(초점)에 모인다. 초점거리 f는 렌즈의 **곡률과 재료의 굴절률(주변 매질 대비)**이 정하며, 물체 위치와는 무관하다.\n\n### 2-2. 주요 광선 세 개 (ray diagram)\n~~~text\n① 축에 평행하게 들어온 광선 → 볼록: 반대쪽 F를 지남 / 오목: 앞쪽 F에서 나온 것처럼 퍼짐\n② 렌즈 중심을 지나는 광선 → 꺾이지 않고 직진\n③ 앞쪽 F를 지나(볼록) 들어온 광선 → 축에 평행하게 나감\n→ 두 광선이 실제로 만나면 실상, 연장선이 만나면 허상\n~~~\n\n### 2-3. 볼록 렌즈의 경우 나누기\n| 물체 위치 | 상 위치 | 종류 | 방향 | 크기 | 예 |\n|---|---|---|---|---|---|\n| d_o > 2f | f < d_i < 2f | 실상 | 거꾸로 | 축소 | 카메라, 눈 |\n| d_o = 2f | d_i = 2f | 실상 | 거꾸로 | 같음 | 복사 |\n| f < d_o < 2f | d_i > 2f | 실상 | 거꾸로 | 확대 | 프로젝터 |\n| d_o = f | 무한대 | 상 없음 | — | — | 손전등(평행광) |\n| d_o < f | 물체 쪽 (d_i < 0) | 허상 | 바로 | 확대 | 돋보기 |\n오목 렌즈는 물체가 어디 있든 **바로 선 축소 허상**만 만든다.\n\n### 2-4. 부호 규칙 (OpenStax College Physics 2e 방식)\n| 양 | + | − |\n|---|---|---|\n| f | 볼록(수렴) | 오목(발산) |\n| d_o | 실제 물체(보통 항상 +) | — |\n| d_i | 반대편 실상 | 물체 쪽 허상 |\n| m | 바로 선 상 | 거꾸로 선 상 |\n부호 규칙은 교재마다 다를 수 있으니 수업에서 쓰는 규칙을 확인하고 하나로 고정하라.\n\n### 2-5. 무엇이 무엇을 결정하나\n- f는 렌즈(곡률, 재료와 주변의 굴절률 차)가 결정. 물체를 옮겨도 f는 그대로.\n- d_i와 m은 f와 d_o가 함께 결정.\n- 렌즈 절반을 가려도 상 전체가 맺힌다. 빛의 양이 줄어 **어두워질 뿐**이다. 상의 각 점은 렌즈 전체를 지나온 광선들이 모여 만든다.\n\n## 3. 문제 푸는 절차\n~~~text\n① 렌즈 종류 → f 부호 결정 (오목이면 f < 0)\n② 광선 추적으로 상의 종류·방향을 먼저 예측\n③ 1/d_i = 1/f − 1/d_o → d_i (마지막에 역수 취하기!)\n④ m = −d_i / d_o, h_i = m × h_o\n⑤ 해석: d_i 부호 → 실상/허상, m 부호 → 바로/거꾸로, |m| → 확대/축소\n⑥ 검산: ②의 예측과 일치하는가, d_o → ∞ 이면 d_i → f 인가\n~~~\n\n## 4. 파이썬으로 계산·검산\n~~~python\nfrom fractions import Fraction as F\ndef thin_lens(f, do):\n    di = 1 / (1 / F(f) - 1 / F(do))\n    return di, -di / F(do)\nfor f, do in ((10, 30), (10, 20), (10, 15), (10, 5), (-20, 30)):\n    di, m = thin_lens(f, do)\n    kind = 'real' if di > 0 else 'virtual'\n    way = 'upright' if m > 0 else 'inverted'\n    print(f'f={f:>4} do={do:>3} -> di={float(di):7.2f} cm m={float(m):5.2f} {kind}, {way}')\nassert thin_lens(10, 30) == (15, F(-1, 2))\nassert thin_lens(10, 20)[0] == 20\nassert thin_lens(-20, 30)[0] < 0 < thin_lens(-20, 30)[1] < 1\n~~~\n\n~~~python\n# 극한 검산: 물체가 멀어질수록 상은 초점으로 다가간다 (f = 10 cm)\nf = 10.0\nfor do in (20, 50, 100, 1000, 1e6):\n    di = 1 / (1 / f - 1 / do)\n    print(f'do = {do:>9.0f} cm -> di = {di:.3f} cm')\nassert abs(1 / (1 / f - 1 / 1e6) - f) < 1e-3\n~~~\n\n## 5. 흔한 오개념과 함정\n- **역수를 안 취함** — 1/d_i = 0.0667을 구하고 d_i = 0.0667 cm라고 쓰는 실수. 1/d_i 값의 역수를 취해야 15.0 cm.\n- **오목 렌즈에 f를 +로 넣음** — 발산 렌즈는 f < 0. 이 하나로 실상/허상 판정이 뒤집힌다.\n- **\"렌즈 반을 가리면 상이 반만 보인다\"** — 상 전체가 맺히고 어두워질 뿐이다.\n- **\"실상은 항상 바로 서 있다\"** — 얇은 렌즈 하나가 만드는 실상은 거꾸로(m < 0)다.\n- **\"초점거리는 물체 거리에 따라 변한다\"** — f는 렌즈의 성질이다. 변하는 것은 d_i와 m.\n- **단위 섞기** — d_o는 cm, f는 m(diopter에서)로 섞지 말 것. P = 1/f는 f를 m로.\n\n## 6. 초음파로 가는 다리\n- 단일 원판 변환자는 앞면의 **음향 렌즈(acoustic lens)**나 오목하게 휜 결정으로 빔을 모은다. 광학과 같은 굴절 원리다. 렌즈 재료의 음속이 조직보다 느리면 볼록 모양이 수렴 렌즈가 된다(실제 재료와 모양은 제조사마다 다름).\n- 배열(array) 변환자는 소자마다 발사 시각을 조금씩 늦춰(time delay) 파면을 휘게 하는 **전자 초점(electronic focusing)**을 쓴다. 지연 시간 패턴이 \"휘어진 렌즈\"를 흉내 내는 셈이다.\n- 초점 부위(focal zone)에서 빔이 가장 좁아 **측 분해능(lateral resolution)**이 가장 좋고, 초점 너머에서는 빔이 퍼진다. 초점을 관심 구조의 깊이에 맞추는 습관이 여기서 나온다(상세는 회절과 빔: 근거리장·원거리장, 분해능: 축·측·시간).\n- 광학 렌즈 문제의 \"d_o → ∞이면 d_i → f\" 같은 극한 감각은 빔의 근거리장·원거리장 직관에도 그대로 쓰인다.\n\n> 메타인지 포인트: 숫자를 넣기 전에 \"이 상은 실상인가 허상인가, 바로인가 거꾸로인가\"를 광선 추적으로 먼저 말할 수 있는지 점검하라. 예측 없이 공식만 돌리면 부호 실수를 스스로 잡을 수 없다.",
 "sum": "렌즈는 굴절로 광선을 꺾어 상을 만들며, 볼록 렌즈(f > 0)는 평행광을 초점에 모으고 오목 렌즈(f < 0)는 퍼뜨린다. 얇은 렌즈 방정식 1/f = 1/d_o + 1/d_i와 배율 m = −d_i/d_o로 상의 위치·종류(실상·허상)·방향·크기를 구하고, 광선 추적으로 부호를 검산한다. 초음파 변환자도 음향 렌즈나 전자 초점으로 빔을 모아 초점 부위의 측 분해능을 높인다.",
 "terms": [
  {
   "en": "converging (convex) lens",
   "ko": "볼록(수렴) 렌즈",
   "d": "가운데가 두꺼움. 평행광을 초점에 모음. f > 0"
  },
  {
   "en": "diverging (concave) lens",
   "ko": "오목(발산) 렌즈",
   "d": "가운데가 얇음. 광선을 퍼뜨림. f < 0"
  },
  {
   "en": "focal point / focal length",
   "ko": "초점 / 초점거리",
   "d": "평행광이 모이는 점과 렌즈까지의 거리 f. 렌즈의 성질"
  },
  {
   "en": "thin lens equation",
   "ko": "얇은 렌즈 방정식",
   "d": "1/f = 1/d_o + 1/d_i"
  },
  {
   "en": "object distance / image distance",
   "ko": "물체 거리 / 상 거리",
   "d": "d_o, d_i. 시험 문장 \"An object is placed 30.0 cm in front of a lens\""
  },
  {
   "en": "real image",
   "ko": "실상",
   "d": "광선이 실제로 모여 스크린에 맺히는 상. d_i > 0"
  },
  {
   "en": "virtual image",
   "ko": "허상",
   "d": "연장선이 모이는 것처럼 보이는 상. 스크린에 안 맺힘. d_i < 0"
  },
  {
   "en": "magnification",
   "ko": "배율",
   "d": "m = −d_i/d_o = h_i/h_o. 음수면 거꾸로(inverted), 양수면 바로(upright)"
  },
  {
   "en": "ray diagram",
   "ko": "광선 추적도",
   "d": "주요 광선 세 개로 상을 작도하는 그림"
  },
  {
   "en": "diopter",
   "ko": "디옵터",
   "d": "렌즈 굴절력 P = 1/f (f를 m로) 의 단위"
  },
  {
   "en": "acoustic lens",
   "ko": "음향 렌즈",
   "d": "변환자 앞면에서 굴절로 초음파 빔을 모으는 층"
  },
  {
   "en": "focal zone",
   "ko": "초점 부위",
   "d": "빔이 가장 좁은 구간. 측 분해능이 가장 좋음"
  }
 ],
 "probs": [
  {
   "lvl": 1,
   "q": "An object is placed 30.0 cm in front of a converging lens with a focal length of 10.0 cm. Find the image distance and the magnification. Describe the image.",
   "steps": [
    "① 1/d_i = 1/f − 1/d_o = 1/10.0 − 1/30.0 = 2/30.0",
    "② d_i = 15.0 cm (> 0 → 실상)",
    "③ m = −d_i/d_o = −15.0/30.0 = −0.500",
    "④ 거꾸로 선, 절반 크기의 실상",
    "⑤ 검산: d_o > 2f → f < d_i < 2f (10 < 15 < 20) ✓"
   ],
   "ans": "d_i = 15.0 cm, m = −0.500 (거꾸로 선 축소 실상)",
   "py": "from fractions import Fraction as F\ndi = 1 / (F(1, 10) - F(1, 30))\nm = -di / 30\nprint(f'di = {float(di):.1f} cm, m = {float(m):.3f}')\nassert di == 15 and m == F(-1, 2)"
  },
  {
   "lvl": 2,
   "q": "The same lens (f = 10.0 cm) is used as a magnifying glass with the object 5.00 cm from the lens. Determine the image distance and magnification. Is the image real or virtual?",
   "steps": [
    "① d_o < f → 허상 예측",
    "② 1/d_i = 1/10.0 − 1/5.00 = −1/10.0",
    "③ d_i = −10.0 cm (물체 쪽)",
    "④ m = −(−10.0)/5.00 = +2.00",
    "⑤ 바로 선 2배 확대 허상 ✓ (예측과 일치)"
   ],
   "ans": "d_i = −10.0 cm, m = +2.00 (바로 선 확대 허상)",
   "py": "from fractions import Fraction as F\ndi = 1 / (F(1, 10) - F(1, 5))\nm = -di / 5\nprint(f'di = {float(di):.1f} cm, m = {float(m):+.2f}')\nassert di == -10 and m == 2"
  },
  {
   "lvl": 2,
   "q": "오목 렌즈(초점거리 크기 20.0 cm) 앞 30.0 cm에 물체가 있다. 상 거리와 배율을 구하고 상의 성질을 말하라.",
   "steps": [
    "① 오목 렌즈 → f = −20.0 cm",
    "② 1/d_i = −1/20.0 − 1/30.0 = −5/60",
    "③ d_i = −12.0 cm (허상)",
    "④ m = −(−12.0)/30.0 = +0.400",
    "⑤ 바로 선 축소 허상 — 오목 렌즈의 유일한 경우 ✓"
   ],
   "ans": "d_i = −12.0 cm, m = +0.400 (바로 선 축소 허상)",
   "py": "from fractions import Fraction as F\ndi = 1 / (F(-1, 20) - F(1, 30))\nm = -di / 30\nprint(f'di = {float(di):.1f} cm, m = {float(m):.3f}')\nassert di == -12 and m == F(2, 5)"
  },
  {
   "lvl": 1,
   "q": "An eyeglass lens has a power of +2.50 D. What is its focal length in centimeters? Is it converging or diverging?",
   "steps": [
    "① P = 1/f (f in m)",
    "② f = 1/2.50 = 0.400 m",
    "③ 0.400 m = 40.0 cm",
    "④ P > 0 → 볼록(수렴) 렌즈"
   ],
   "ans": "40.0 cm, 수렴(볼록) 렌즈",
   "py": "f_m = 1 / 2.50\nf_cm = f_m * 100\nprint(f'f = {f_cm:.1f} cm')\nassert abs(f_cm - 40.0) < 1e-9 and f_m > 0"
  },
  {
   "lvl": 3,
   "q": "An object starts at 2f in front of a converging lens (f = 10.0 cm) and is moved very far away. What happens to (a) the image distance and (b) the size of the image? What does this limit tell you about how a lens focuses light from distant sources (or how a transducer focuses a beam)?",
   "steps": [
    "① d_o = 2f = 20.0 cm → d_i = 20.0 cm, |m| = 1",
    "② d_o = 100 cm → d_i = 11.1 cm, |m| = 0.111",
    "③ d_o → ∞ → 1/d_i → 1/f, d_i → f = 10.0 cm",
    "④ |m| = d_i/d_o → 0 (상은 점점 작아짐)",
    "⑤ 해석: 평행광은 초점에 모임 → 초점거리 = 렌즈가 빔을 모으는 깊이"
   ],
   "ans": "(a) 20.0 cm에서 10.0 cm(= f)로 줄어듦 (b) 점점 작아져 0에 가까워짐",
   "py": "f = 10.0\nprev_di = None\nfor do in (20.0, 100.0, 1e3, 1e6):\n    di = 1 / (1 / f - 1 / do)\n    m = di / do\n    print(f'do={do:9.0f}  di={di:7.3f}  |m|={m:.2e}')\n    if prev_di is not None:\n        assert di < prev_di\n    prev_di = di\nassert abs(prev_di - f) < 1e-3 and m < 1e-4"
  }
 ],
 "traps": [
  {
   "wrong": "1/d_i = 1/10 − 1/30 = 0.0667 이므로 상 거리는 0.0667 cm이다.",
   "why": "1/d_i 값을 구한 뒤 역수를 취하지 않았다. 0.0667 cm⁻¹은 거리의 역수다.",
   "fix": "d_i = 1/0.0667 = 15.0 cm. \"상이 렌즈에 거의 붙어 있다\"는 결과가 광선 추적 예측(f와 2f 사이)과 맞는지로 검산.",
   "py": "inv = 1/10 - 1/30\nprint(round(inv, 4), '->', round(1/inv, 1), 'cm')\nassert abs(1/inv - 15.0) < 1e-9"
  },
  {
   "wrong": "오목 렌즈 초점거리 20 cm를 f = +20 cm로 넣어 d_o = 30 cm에서 d_i = +60 cm, 실상을 얻었다.",
   "why": "발산 렌즈는 f < 0이다. 부호 하나로 허상이 실상으로 뒤집혔다. 오목 렌즈는 실제 물체에 대해 실상을 만들 수 없다.",
   "fix": "f = −20 cm → d_i = −12.0 cm, m = +0.400인 바로 선 축소 허상.",
   "py": "wrong = 1 / (1/20 - 1/30)\nright = 1 / (-1/20 - 1/30)\nprint(round(wrong, 1), round(right, 1))\nassert right < 0 < wrong"
  },
  {
   "wrong": "볼록 렌즈의 아랫부분 절반을 종이로 가리면 스크린의 상도 위쪽 절반만 남는다.",
   "why": "상의 각 점은 렌즈 전체를 지나온 광선이 모여 만든다. 가려도 남은 절반으로 지나온 광선이 같은 점에 모인다.",
   "fix": "상 전체가 그대로 맺히고 빛의 양만 줄어 어두워진다."
  },
  {
   "wrong": "물체를 렌즈에서 멀리 옮기면 렌즈의 초점거리도 길어진다.",
   "why": "초점거리는 렌즈의 곡률과 재료(주변 대비 굴절률)가 정하는 렌즈의 성질이다.",
   "fix": "f는 그대로이고 d_i와 m이 변한다. 물체가 멀어지면 d_i는 f에 가까워진다."
  }
 ],
 "essay": {
  "q": "볼록 렌즈와 오목 렌즈가 상을 만드는 원리를 굴절과 얇은 렌즈 방정식으로 설명하고, 실상·허상 판정 방법과 초음파 빔 초점 맞추기와의 연결을 서술하라.",
  "intro": "렌즈는 곡면에서의 굴절로 광선의 방향을 바꾸어, 한 물체점에서 나온 광선들을 다시 한 점(또는 한 점에서 나온 것처럼)으로 모아 상을 만든다.",
  "body": [
   "볼록 렌즈는 가장자리로 갈수록 더 많이 꺾어 평행광을 초점에 모으고(f > 0), 오목 렌즈는 광선을 퍼뜨려 초점에서 나온 것처럼 보이게 한다(f < 0). 초점거리는 곡률과 재료가 정하는 렌즈의 성질이다.",
   "얇은 렌즈 방정식 1/f = 1/d_o + 1/d_i와 배율 m = −d_i/d_o로 상의 위치와 크기를 구한다. d_i > 0이면 광선이 실제로 모이는 실상, d_i < 0이면 연장선이 모이는 허상이며, m의 부호로 바로·거꾸로를 판정한다.",
   "볼록 렌즈는 물체가 초점 밖이면 거꾸로 선 실상, 초점 안이면 바로 선 확대 허상을 만들고, 오목 렌즈는 항상 바로 선 축소 허상을 만든다. 광선 추적으로 먼저 예측하면 부호 실수를 잡을 수 있다.",
   "초음파 변환자는 음향 렌즈의 굴절이나 소자별 시간 지연(전자 초점)으로 파면을 휘게 해 빔을 모은다. 초점 부위에서 빔이 가장 좁아 측 분해능이 가장 좋다."
  ],
  "concl": "렌즈의 핵심은 속력 차이에 의한 굴절로 파면을 휘게 하는 것이며, 이 원리는 빛의 상 맺기와 초음파 빔의 초점 맞추기에 똑같이 적용된다.",
  "kw": [
   "converging",
   "diverging",
   "focal length",
   "thin lens",
   "real image",
   "virtual image",
   "magnification",
   "focal zone"
  ]
 },
 "rel": [
  "ea-light-reflection-refraction",
  "wv-diffraction-beams",
  "ea-resolution"
 ],
 "runs": [
  "f=  10 do= 30 -> di=  15.00 cm m=-0.50 real, inverted\nf=  10 do= 20 -> di=  20.00 cm m=-1.00 real, inverted\nf=  10 do= 15 -> di=  30.00 cm m=-2.00 real, inverted\nf=  10 do=  5 -> di= -10.00 cm m= 2.00 virtual, upright\nf= -20 do= 30 -> di= -12.00 cm m= 0.40 virtual, upright",
  "do =        20 cm -> di = 20.000 cm\ndo =        50 cm -> di = 12.500 cm\ndo =       100 cm -> di = 11.111 cm\ndo =      1000 cm -> di = 10.101 cm\ndo =   1000000 cm -> di = 10.000 cm"
 ]
}
);
