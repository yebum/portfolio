/* Making-of content for the featured projects: planning, design and development
   steps with intermediate results. Each text field is [Korean, English].
   Figure src: an assets/img name, or a full path (deck pages) with w/h. */
window.PORTFOLIO_MAKING = {
  FEELD: {
    tagline: ['직접 걸은 여섯 숲을 손짓으로 깨우는 인터랙티브 미디어아트', 'An interactive artwork where a hand wakes six forests we walked and recorded'],
    role: ['테크 리드 · Unity 인터랙션, Gaussian Splatting', 'Tech lead · Unity interaction, Gaussian Splatting'],
    intro: ['설문과 관람 동선을 정한 기획 문서부터 브랜드와 체험 UI, Unity 구현과 현장 테스트까지 FEELD를 만드는 동안 나온 중간 결과물입니다.',
      'Intermediate results from making FEELD: the survey and visitor flow, the brand and experience UI, and the Unity build and on-site tests.'],
    steps: [
      {
        key: 'plan',
        title: ['설문 61명과 관람 동선으로 체험 조건을 정했다', 'A 61-person survey and a visitor flow set the rules'],
        body: [
          ['2026년 9월 61명에게 자연에서 위로받은 경험, 디지털 콘텐츠를 볼 때의 느낌, 체험형 미디어아트에 대해 물었다. 응답자의 98.4%가 직접 만지고 반응을 보는 전시가 몰입에 도움이 된다고 답해, ‘손을 움직이면 화면과 소리가 바로 달라지는 체험’을 설계 원칙으로 삼았다.',
            'In September 2026 we surveyed 61 people about nature, digital content and hands-on media art. 98.4% said touching a work and seeing it respond helps them engage, so “the screen and sound change the moment a hand moves” became the design rule.'],
          ['입구에서 메이킹 필름과 체험대를 지나 굿즈 공간으로 이어지는 동선을 짜고, 손을 펴서 숲길을 걷고 주먹을 쥐어 다음 숲으로 넘어가는 화면 전환 조건을 표로 정리했다. 손이 3초 넘게 보이지 않을 때 같은 예외 상황도 이 단계에서 정했다.',
            'We planned the route from the entrance past the making-of film and the station to the goods area, and wrote down the screen transitions: open hand to walk, fist to move to the next forest. Exceptions, such as no hand for more than three seconds, were decided here too.'],
        ],
        figures: [
          { src: 'assets/decks/FEELD/12.webp', w: 1600, h: 900, label: ['사용자 설문 결과 · 61명, 2026.09', 'Survey results · 61 people, Sept 2026'] },
          { src: 'assets/decks/FEELD/17.webp', w: 1600, h: 900, label: ['관람 순서와 손 동작에 따른 화면 전환 조건', 'Visitor sequence and hand-driven screen transitions'] },
        ],
      },
      {
        key: 'design',
        title: ['잎의 실루엣과 라임 컬러, 손을 안내하는 UI', 'A leaf silhouette, lime colour and a UI that guides the hand'],
        body: [
          ['숲의 감각을 잎 실루엣 심볼과 FEELD 워드마크, 라임과 화이트, 다크 세 가지 색으로 정리했다.',
            'The feel of the forest became a leaf symbol, the FEELD wordmark and three colours: lime, white and dark.'],
          ['체험 화면에는 손을 펴도록 안내하는 문구와 아이콘, 걸은 만큼 차오르는 FEEL · FILL · FIELD 진행 막대를 넣어 설명을 읽지 않아도 다음 동작을 알 수 있게 했다.',
            'The experience screen uses a short prompt, a hand icon and a FEEL · FILL · FIELD progress bar that fills as you walk, so visitors know the next move without reading instructions.'],
        ],
        figures: [
          { src: 'assets/decks/FEELD/24.webp', w: 1600, h: 900, label: ['심볼, 워드마크, 브랜드 컬러', 'Symbol, wordmark and brand colours'] },
          { src: 'assets/decks/FEELD/25.webp', w: 1600, h: 900, label: ['체험 UI · 안내 문구, 아이콘, 진행률', 'Experience UI · prompt, icon and progress'] },
        ],
      },
      {
        key: 'dev',
        title: ['손 인식을 Unity의 화면과 소리로 잇고, 흔들림을 걸러냈다', 'Hand tracking drives Unity visuals and sound, with the jitter filtered out'],
        body: [
          ['Insta360으로 찍은 숲과 Zoom H3-VR로 녹음한 소리를 Gaussian Splatting과 WAV로 바꾸고, Leap Motion이 읽은 손 펼침과 주먹을 Unity에서 숲의 반응으로 연결했다. 소리는 OSC로 Pure Data와 주고받는다.',
            'Forests filmed with an Insta360 and sound recorded on a Zoom H3-VR became Gaussian Splatting scenes and WAV files. Unity turns the open hand and fist read by Leap Motion into the forest’s response, and exchanges sound cues with Pure Data over OSC.'],
          ['기능별 테스트와 통합 테스트에서 손이 떨리면 화면도 흔들리는 문제를 포함해 8건을 찾았다. 손 위치에는 튀는 값 제거, One Euro 필터, 데드존을 차례로 거는 필터를 만들어 넣었다.',
            'Unit and integration tests found eight problems, including the picture shaking with a trembling hand. Hand positions now pass through a filter that clamps jumps, applies a One Euro filter and then a dead zone.'],
        ],
        figures: [
          { src: 'assets/decks/FEELD/27.webp', w: 1600, h: 900, label: ['기술 구성 · 기록, 변환, Unity 반응, 출력', 'Pipeline · capture, convert, react in Unity, output'] },
          { src: 'assets/decks/FEELD/29.webp', w: 1600, h: 900, label: ['테스트에서 찾은 문제 8건과 해결 방법', 'Eight problems found in testing and how they were fixed'] },
        ],
        code: {
          file: 'FeeldHandFilter.cs', lang: 'C# · Unity',
          label: ['손 위치 필터 (일부)', 'Hand position filter (excerpt)'],
          text: `// 1) 튐 제거
var step = input - raw;
var maxStep = f.maxJumpSpeed * dt;
if (step.magnitude > maxStep) step = step.normalized * maxStep;
raw += step;

// 2) One Euro: 손이 빠를수록 컷오프를 올려 지연을 줄인다
var dx = (raw - euro) / dt;
euroDeriv = Vector3.Lerp(euroDeriv, dx, Alpha(1f, dt));
var cutoff = f.minCutoff + f.beta * euroDeriv.magnitude;
euro = Vector3.Lerp(euro, raw, Alpha(cutoff, dt));

// 3) 타원형 데드존: 작은 떨림은 기준점을 움직이지 않는다
var d = euro - anchor;
var m = new Vector3(d.x / r.x, d.y / r.y, d.z / r.z).magnitude;
if (m > 1f) anchor += d * (1f - 1f / m);`,
        },
        ai: ['Unity C# 코드의 초안은 Claude Code로 만들었고, 필터 값과 반응의 세기는 실제 손으로 테스트하며 정했다.',
          'First drafts of the Unity C# code came from Claude Code; filter values and response strength were tuned by testing with real hands.'],
      },
    ],
  },

  Neuroscape: {
    tagline: ['뇌파에 따라 풍경이 바뀌는, 교사를 위한 10분 VR 명상', 'A ten-minute VR meditation for teachers that changes with brainwaves'],
    role: ['기획 · 인터랙티브 콘텐츠 개발', 'Planning · interactive content development'],
    intro: ['교사의 상황을 정리한 기획부터 부스 운영 화면과 마음 리포트 디자인, 뇌파를 분류하는 백엔드까지의 중간 결과물입니다.',
      'Intermediate results from Neuroscape: planning around teachers’ days, the operator console and mind report, and the EEG backend.'],
    steps: [
      {
        key: 'plan',
        title: ['교사의 하루에서 ‘10분’이라는 조건을 찾았다', 'Finding the ten-minute rule in a teacher’s day'],
        body: [
          ['초등·중학교 담임교사 두 명의 페르소나를 세우고, 필요한 것은 더 긴 휴식이 아니라 짧은 시간이라도 업무 환경과 마음이 분리되는 경험이라고 정리했다.',
            'Two personas, a primary and a middle-school homeroom teacher, showed that the need was not a longer break but a short one that truly separates them from work.'],
          ['VR 착용, 상태 확인, 기준선 측정, 몰입 체험, 결과 리포트로 이어지는 5단계 사용자 여정과, EEG 수집 → 신호 정리 → TouchDesigner → VR 아트와 리포트로 가는 기술 흐름을 한 장에서 함께 설계했다.',
            'A five-step journey (headset on, check-in, baseline, immersion, report) was designed on the same page as the tech flow: EEG capture → signal cleaning → TouchDesigner → VR art and report.'],
        ],
        figures: [
          { src: 'assets/decks/14aEgKFRFp5sHhzpV5MRiNV2jdBPXoddr/04.webp', w: 1600, h: 900, label: ['페르소나 · 초등·중학교 담임교사', 'Personas · primary and middle-school teachers'] },
          { src: 'assets/decks/14aEgKFRFp5sHhzpV5MRiNV2jdBPXoddr/08.webp', w: 1600, h: 900, label: ['사용자 여정과 기술 구조', 'User journey and tech architecture'] },
        ],
      },
      {
        key: 'design',
        title: ['운영자를 위한 화면과 관객을 위한 마음 리포트', 'A console for the operator, a mind report for the visitor'],
        body: [
          ['부스 운영자가 순서를 놓치지 않도록 6단계 진행 표시와 체험 전 체크리스트, 지금 눌러야 할 버튼 하나만 크게 보이는 운영 화면을 디자인했다.',
            'The operator console shows a six-step progress line, a pre-start checklist and one large button for the next action, so the booth never loses its place.'],
          ['체험이 끝나면 관객은 QR로 마음 리포트를 받는다. 측정한 뇌파 진폭에서 계산한 안정 점수와 흐름 그래프만 보여주고, 의료 기기가 아니라는 안내를 함께 넣었다.',
            'After the session visitors scan a QR code for a mind report. It shows only a calm score and a curve computed from measured EEG amplitude, with a note that it is not a medical device.'],
        ],
        figures: [
          { src: 'Neuroscape-Console', label: ['체험 운영 화면 · 헤드밴드 연결 전', 'Operator console · before the headband connects'] },
          { src: 'Neuroscape-Report', label: ['마음 리포트 · 샘플 데이터', 'Mind report · sample data'] },
        ],
      },
      {
        key: 'dev',
        title: ['개인 기준선과 비교해 감정 월드를 고른다', 'Choosing the world against a personal baseline'],
        body: [
          ['Python 백엔드가 EEG 헤드밴드의 시리얼 패킷을 읽고, 체험 초반의 평균을 그 사람의 기준선으로 고정한다. 분석 구간의 평균이 기준선의 몇 배인지로 불안과 분노를 나눠 숲 또는 사막 월드를 고르고, OSC로 TouchDesigner에 보낸다.',
            'A Python backend reads serial packets from the EEG headband and locks the early average as the visitor’s baseline. The ratio of the analysis window to that baseline separates anxiety from anger, picks the forest or desert world and sends it to TouchDesigner over OSC.'],
          ['첫 관객이 늘 같은 월드로 분류되던 문제를 측정 로그를 보고 고쳤다. 시작 기준을 1.8로 두고, 이후 관객들의 결과에 따라 기준이 조금씩 움직이게 했다. 장비 없이 전체 흐름을 확인하는 테스트 모드도 만들었다.',
            'Measured logs revealed that the first visitor was always sorted into the same world. The threshold now starts at 1.8 and drifts with later results. A test mode runs the whole flow without the headset.'],
        ],
        figures: [
          { src: 'assets/decks/14aEgKFRFp5sHhzpV5MRiNV2jdBPXoddr/07.webp', w: 1600, h: 900, label: ['MVP 시연 · 운영 화면과 VR 체험', 'MVP demo · console and VR experience'] },
        ],
        code: {
          file: 'backend.py', lang: 'Python',
          label: ['감정 월드 분류 (일부)', 'World classification (excerpt)'],
          text: `a_avg = sum(analysis3_vals) / len(analysis3_vals)
base = self.baseline_avg if self.baseline_avg >= 1 else 1
ratio = a_avg / base
if self.bal_thresh is None:
    # 첫 관객: 측정 로그로 정한 기준 1.8 (불안 1.5 ↔ 분노 2.06 사이)
    self.bal_thresh = self.init_thresh
emotion = 1 if ratio >= self.bal_thresh else 0   # 1 사막, 0 숲
self.recent_emotions.append(emotion)
if len(self.recent_emotions) >= 3:
    # 한쪽으로 쏠리면 기준을 조금씩 옮긴다
    rate = sum(self.recent_emotions) / len(self.recent_emotions)
    self.bal_thresh += self.active_bal_step * (rate - 0.5) * 2
self.send_emotion(emotion, ratio)   # OSC → TouchDesigner`,
        },
        ai: ['운영 화면과 리포트 페이지는 Claude와 함께 코드를 작성했고, 분류 기준값은 실제 측정 로그를 보고 직접 정했다.',
          'The console and report pages were coded with Claude; the classification threshold was set by reading real measurement logs.'],
      },
    ],
  },

  JalTayo: {
    tagline: ['혼자 타는 첫 버스를 VR로 먼저 연습하는 어린이 교육 콘텐츠', 'Children practise their first solo bus ride in VR first'],
    role: ['기획 · VR 개발', 'Planning · VR development'],
    intro: ['실제 버스 이용 순서를 단계로 나눈 기획부터 아이 눈높이의 화면 디자인, 멀미를 줄이는 Unity 구현까지의 중간 결과물입니다.',
      'Intermediate results from JalTayo VR: turning real bus steps into stages, child-friendly screens, and Unity code that keeps motion comfortable.'],
    steps: [
      {
        key: 'plan',
        title: ['실제 버스 순서를 그대로 연습 단계로 나눴다', 'Real bus steps, split into practice stages'],
        body: [
          ['줄 서기, 번호 확인, 카드 태그, 하차벨, 뒷문 하차, 환승까지 시내버스를 타는 순서를 그대로 체험에 옮겼다. 실수해도 다치지 않고, 그 자리에서 이유를 듣고 다시 해 보게 하는 것이 핵심이다.',
            'Queuing, checking the number, tapping the card, ringing the bell, leaving by the back door and transferring all follow the real order. The point is that mistakes are safe and explained on the spot, then tried again.'],
          ['손 연습 → 따라 하기 → 혼자 하기 → 잘타요 자격증의 4단계로 도움을 점점 줄이도록 흐름을 설계했다.',
            'Four stages (hand practice → follow along → on your own → bus licence) gradually remove the help.'],
        ],
        figures: [
          { src: 'assets/decks/JalTayoVR-IR-Deck-2026/04.webp', w: 1600, h: 900, label: ['실수해도 괜찮은 버스 연습 · 세 가지 원칙', 'Safe-to-fail bus practice · three principles'] },
          { src: 'assets/decks/JalTayoVR-IR-Deck-2026/05.webp', w: 1600, h: 900, label: ['손 연습부터 환승까지 4단계 체험 흐름', 'Four-stage flow from hand practice to transfer'] },
        ],
      },
      {
        key: 'design',
        title: ['한 장의 안내 카드와 학교 앞 동네', 'One guide card and the street outside school'],
        body: [
          ['안내는 카드 하나에 단계 표시, 제목, 설명, 버튼을 모두 담아 시선이 흩어지지 않게 했다. 카드 아래 미니맵은 정류장과 목적지까지 남은 거리를 보여준다.',
            'Every instruction sits on one card with progress, title, text and buttons, so the child’s eyes stay in one place. A minimap below shows the stops and the distance left.'],
          ['2026년 11월에는 블렌더로 학교 앞 동네와 버스 차체, 사람 11종, 지나가는 차를 새로 만들어 비주얼을 모두 바꿨다.',
            'In November 2026 the whole look was rebuilt in Blender: the street outside school, the bus body, eleven kinds of people and passing cars.'],
        ],
        figures: [
          { src: 'assets/decks/JalTayoVR-IR-Deck-2026/12.webp', w: 1600, h: 900, label: ['세 가지 차별점과 실제 화면', 'Three differentiators with real screens'] },
          { src: 'JalTayo-NumberCheck', label: ['안내 카드 · 번호가 다른 버스 보내기', 'Guide card · letting the wrong bus go'] },
        ],
      },
      {
        key: 'dev',
        title: ['버스가 아이를 놀라게 하지 않도록 움직임을 계산했다', 'Calculating bus motion that does not startle a child'],
        body: [
          ['VR에서는 갑작스러운 가속과 정지가 멀미로 이어진다. 버스가 정류장에 설 때는 남은 거리와 현재 속도, 가속도를 조건으로 5차 다항식을 풀어 속도와 가속도가 함께 0으로 부드럽게 줄어들게 했다.',
            'In VR, sudden acceleration or braking causes motion sickness. When the bus stops, a quintic polynomial is solved from the remaining distance, speed and acceleration so both speed and acceleration ease to zero together.'],
          ['Quest에서 프레임을 지키도록 거리 소품을 재질별로 합치고, 자동 플레이 스크립트로 정상 진행과 실수 상황을 반복해서 테스트했다.',
            'To hold frame rate on Quest, street props are merged by material, and an autoplay script repeatedly tests both normal runs and mistakes.'],
        ],
        figures: [
          { src: 'JalTayo-TagIn', label: ['버스 안 · 카드 태그 단계', 'Inside the bus · tapping the card'] },
        ],
        code: {
          file: 'BusDriver.cs', lang: 'C# · Unity',
          label: ['정류장 정차 곡선 (일부)', 'Stopping curve (excerpt)'],
          text: `void BeginBrake(float d)
{
    float v0 = Speed, a0 = Acceleration;
    float T = 2f * d / Mathf.Max(v0, 0.1f);
    c1 = v0; c2 = a0 * 0.5f;
    // 남은 거리 d에서 속도·가속도·저크가 모두 0이 되도록 c3~c5를 푼다
    float A = d - c1 * T - c2 * T * T;
    float B = -(c1 + 2f * c2 * T);
    float C = -2f * c2;
    float T2 = T * T, T3 = T2 * T, T4 = T3 * T, T5 = T4 * T;
    c3 = (20f * A - 8f * B * T + C * T2) / (2f * T3);
    c4 = (-30f * A + 14f * B * T - 2f * C * T2) / (2f * T4);
    c5 = (12f * A - 6f * B * T + C * T2) / (2f * T5);
    brakeT = T; braking = true;
}`,
        },
        ai: ['Unity 스크립트와 블렌더 제작 스크립트는 AI 코딩 에이전트와 함께 작성했고, 체험 순서와 난이도, 안내 문구는 직접 정했다.',
          'Unity and Blender scripts were written with an AI coding agent; the sequence, difficulty and guide copy were my decisions.'],
      },
    ],
  },

  MATMI: {
    tagline: ['메뉴판을 비추면 낯선 음식의 맛과 모습을 보여주는 서비스', 'Point at a menu to see what an unfamiliar dish looks and tastes like'],
    role: ['서비스 기획 · UX/UI · 웹 개발', 'Service planning · UX/UI · web development'],
    intro: ['해커톤에서 문제를 찾은 기획부터 앱 화면 디자인, 메뉴판 인식률을 끌어올린 개발까지의 중간 결과물입니다.',
      'Intermediate results from MATMI: finding the problem at the hackathon, designing the app screens, and raising menu recognition.'],
    steps: [
      {
        key: 'plan',
        title: ['단어를 아는 것과 음식을 아는 것의 차이', 'Knowing the word is not knowing the food'],
        body: [
          ['해커톤 첫날 한국과 헝가리 팀원이 김밥을 설명하다가, 재료는 쉽게 말해도 맛과 식감은 설명하기 어렵다는 것을 발견했다. 번역, 검색, 이미지, 리뷰를 오가는 지금의 흐름을 ‘찍고, 보고, 이해하고, 고르기’ 하나로 줄이는 것을 목표로 잡았다.',
            'On day one, Korean and Hungarian teammates tried to describe gimbap: the ingredients were easy, taste and texture were not. The goal became replacing translate → search → images → reviews with one flow: scan, see, understand, decide.'],
          ['주 사용자는 현지 음식을 먹고 싶지만 모르고 주문하기는 싫은 해외 여행자로 정하고, 카메라에서 텍스트, 음식, 정보, 3D, 취향 적합도로 이어지는 흐름을 설계했다.',
            'The primary user is a traveller who wants local food but not a blind order. The flow runs camera → text → dish → info → 3D → taste fit.'],
        ],
        figures: [
          { src: 'assets/decks/MATMI-Team13-Hexagon/04.webp', w: 1600, h: 900, label: ['주 사용자와 지금의 흐름, 바뀔 흐름', 'Primary user, as-is and to-be flow'] },
          { src: 'assets/decks/MATMI-Team13-Hexagon/06.webp', w: 1600, h: 900, label: ['카메라에서 선택까지 한 번에 이어지는 구조', 'One flow from camera to choice'] },
        ],
      },
      {
        key: 'design',
        title: ['설명 대신 화면으로 보여주기', 'Show the product, not more text'],
        body: [
          ['해커톤 버전은 웰컴, 메뉴 렌즈, 음식 상세 세 화면으로 핵심 흐름만 보여줬다.',
            'The hackathon version showed only the core flow in three screens: welcome, menu lens and dish detail.'],
          ['해커톤이 끝난 뒤 Figma에서 UI를 다시 그렸다. 참고한 서비스의 배치는 가져오되 로고, 블루와 라임, 익숙한 음식에 빗대는 ‘≈’ 표시처럼 MATMI만의 요소는 그대로 남겼다.',
            'After the hackathon the UI was redrawn in Figma, borrowing layout from references while keeping MATMI’s logo, blue and lime, and the “≈ familiar food” marker.'],
          ['12월에는 한 번 더 정리했다. Figma 시안 두 개를 비교한 뒤 검정 윤곽선을 모두 걷어 내고 흰 면과 옅은 그림자로 깊이를 냈다. 중심 그래픽은 MATMI 로고의 라면 그릇을 그대로 쓰고, 주요 동작은 화면 아래 검정 버튼 하나로 모았다. 시안과 코드 수정은 Claude Code와 주고받으며 진행했다.',
            'In December it was refined again. After comparing two Figma proposals I removed every black outline in favour of white surfaces and soft shadows, used the bowl from the MATMI logo as the central graphic and gathered the main actions into one black button at the bottom. Proposals and code changes went back and forth with Claude Code.'],
        ],
        figures: [
          { src: 'assets/decks/MATMI-Team13-Hexagon/07.webp', w: 1600, h: 900, label: ['해커톤 버전 앱 흐름', 'Hackathon app flow'] },
          { src: 'MATMI-App', label: ['2026.12 다시 디자인한 웹 앱 화면', 'Web app screens redesigned in Dec 2026'] },
        ],
      },
      {
        key: 'dev',
        title: ['메뉴판 인식률을 9%에서 100%로', 'Menu recognition from 9% to 100%'],
        body: [
          ['처음 버전은 음식 5종을 철자가 정확히 같을 때만 찾아서, 테스트 메뉴판 12장에 있는 음식 45개 중 4개만 인식했다.',
            'The first version only matched five dishes spelled exactly right, finding 4 of 45 dishes on 12 test menus.'],
          ['지원 음식을 5개 나라 60종으로 늘리고, 오타를 허용하는 매칭과 OCR 전처리를 더해 같은 테스트에서 45개를 모두 찾았다. 잘못 찾은 음식은 모든 단계에서 0개였다.',
            'Expanding to 60 dishes from five countries, adding typo-tolerant matching and OCR clean-up found all 45 on the same test, with zero false matches at every step.'],
        ],
        table: {
          head: [['설정', 'Setup'], ['인식', 'Found']],
          rows: [
            [['5종 · 정확히 일치', '5 dishes · exact match'], '4/45 · 9%'],
            [['60종 · 정확히 일치', '60 dishes · exact match'], '39/45 · 87%'],
            [['60종 · 오타 허용 매칭', '60 dishes · typo-tolerant'], '44/45 · 98%'],
            [['+ 대비 보정과 적응형 이진화', '+ contrast and adaptive threshold'], '45/45 · 100%'],
          ],
          note: ['테스트 메뉴판 12장 · 2026.11.29 측정', '12 test menus · measured 29 Nov 2026'],
        },
        code: {
          file: 'recognition.ts', lang: 'TypeScript',
          label: ['오타를 허용하는 음식 이름 매칭 (일부)', 'Typo-tolerant dish matching (excerpt)'],
          text: `// 편집 거리(레벤슈타인 + 인접 글자 뒤바뀜), cap을 넘으면 바로 멈춘다
export function editDistance(a: string, b: string, cap = 3): number {
  if (Math.abs(a.length - b.length) > cap) return cap + 1;
  let prevPrev: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) value = Math.min(value, prevPrev[j - 2] + 1);
      row.push(value); best = Math.min(best, value);
    }
    if (best > cap) return cap + 1;
    prevPrev = prev; prev = row;
  }
  return prev[b.length];
}

// 긴 이름은 한두 글자 틀려도 인정하고, 짧은 이름은 정확히 맞아야 한다
export function allowedEdits(length: number): number {
  return length >= 10 ? 2 : length >= 6 ? 1 : 0;
}`,
        },
        ai: ['업데이트는 AI 코딩 에이전트와 함께 진행했고, 무엇을 남기고 고칠지는 직접 판단했다. 단계별 수정 기록은 Process 페이지에 있다.',
          'The update was built with an AI coding agent; what to keep and what to fix was my call. The step-by-step log is on the Process page.'],
        aiLink: '#/process/MATMI',
      },
    ],
  },
  Dolbom: {
    tagline: ['집 안에 머무는 하루를 3D로 보여주는 영케어러 캠페인', 'A young-carer campaign that shows a day spent at home in 3D'],
    role: ['문제 분석, 사용자 흐름, 웹 프로토타입', 'Problem analysis, user flow, web prototype'],
    intro: ['기존 시안의 흐름을 바꾼 이유부터 하루 장면의 시행착오, 무거운 3D를 부드럽게 만든 방법까지의 중간 결과물입니다.',
      'Intermediate results: why the flow changed, the trials behind the day scene, and how the heavy 3D was made smooth.'],
    steps: [
      {
        key: 'plan',
        title: ['흐름부터 바꾼 이유', 'Why the flow came first'],
        body: [
          ['화면을 꾸미기 전에 기존 시안을 위에서부터 읽으며 전달이 끊기는 지점을 찾았다. 내용은 그대로 두어야 했으므로 바꿀 수 있는 것은 순서와 보여주는 방식이었다.',
            'Before touching the visuals, I read the existing draft from top to bottom and marked where the message broke off. The content had to stay, so what could change was the order and the way it was shown.'],
          ['바꾼 흐름은 문제 제기, 정의, 통계, 3D 하루, 지출 비교, 세 사람의 이야기, 후원, 사용처, 응원 메시지 순이다.',
            'The new flow runs: the problem, the definition, statistics, a day in 3D, the spending comparison, three stories, donation, where it goes, and messages of support.'],
        ],
        figures: [
          { src: 'Dolbom-Flow', label: ['기존 흐름과 바꾼 흐름', 'The flow before and after'] },
        ],
      },
      {
        key: 'design',
        title: ['네 번 다시 만든 하루 장면', 'The day scene, made four times'],
        body: [
          ['전체 화면은 v3부터 v6까지 분위기를 바꿔 본 뒤 A안과 B안으로 좁혔다. 가장 여러 번 고친 것은 하루 장면이다.',
            'The full page went through moods v3 to v6 before narrowing to options A and B. The scene revised most was the day.'],
          ['처음에는 Blender로 렌더한 120장을 스크롤로 넘겼지만 정해진 그림을 넘겨 보는 데 그쳤다. 이어서 three.js로 실시간 3D 방을 만들고 시간과 할 일을 화면에 띄웠다. 스크롤이 버벅였고 공감이 잘 안 된다는 피드백을 받았다.',
            'It began as 120 Blender frames turned by scrolling, which felt like leafing through fixed pictures. A real-time three.js room followed, with times and tasks on screen. Scrolling stuttered, and feedback said it was hard to empathise with.'],
          ['세 번째는 영케어러가 되어 보는 1인칭 이야기로 바꾸고 설명을 줄였다. 최종안은 팀 모션 시안을 바탕으로 집 전체를 내려다보는 아이소메트릭 장면이다. 카메라는 인물을 따라가고 밤에는 물러난다.',
            'The third version became a first-person story with less explanation. The final one, based on the team’s motion draft, looks down on the whole house in isometric view. The camera follows the person and pulls back at night.'],
          ['07:00 같은 시각 표기는 신빙성이 떨어진다는 피드백을 받아 모두 빼고, 하늘색과 조명으로 시간을 나타냈다. 이후 장소 클릭 이동, 휠 안내, 건너뛰기, 낮과 밤 막대를 더했다.',
            'Clock times such as 07:00 were removed after feedback that they felt unreliable; sky colour and light now show the time. Clickable places, a wheel hint, a skip button and a day-to-night bar came next.'],
        ],
        figures: [
          { src: 'Dolbom-DayTrials', label: ['하루 장면의 네 번의 시도', 'Four attempts at the day scene'] },
          { src: 'Dolbom-Day', label: ['최종 하루 장면, 아침부터 밤까지', 'The final day scene, morning to night'] },
          { src: 'Dolbom-Versions', label: ['전체 화면 시안 v3~v6, 1126 A와 B (앞부분)', 'Page drafts v3 to v6, options A and B (upper part)'] },
        ],
      },
      {
        key: 'dev',
        title: ['끊기지 않는 3D 스크롤', 'A 3D scroll without stutter'],
        body: [
          ['프로토타입을 화면 배율 175% 노트북에서 열면 하루 장면이 끊겼다. 스크롤 중에는 해상도를 낮추고 안티앨리어싱을 끈 뒤, 멈추면 고화질로 다시 그리게 했다. 평균 프레임 시간은 28ms에서 17~19ms로 줄었다.',
            'On a laptop at 175% display scaling, the prototype’s day scene stuttered. It now lowers resolution and turns antialiasing off while scrolling, then redraws in high quality when it stops. Average frame time fell from 28 ms to 17–19 ms.'],
          ['1.4초 동안 멈추는 문제도 있었다. 조명이 숨을 때 빛의 개수가 바뀌어 셰이더를 다시 컴파일하는 것이 원인이었고, 고친 뒤에는 나타나지 않았다.',
            'There was also a 1.4-second freeze. Hiding a lamp changed the number of lights, which forced the shaders to recompile. It no longer appeared after the fix.'],
          ['17개 화면 크기에서 잘림, 넘침, 겹침을 자동으로 점검해 0건을 확인했다. 실서비스를 만드는 개발자에게는 화면과 컴포넌트, 장면 전환, 버튼 상태를 정리해 Figma로 전달했다.',
            'An automatic check for clipping, overflow and overlap across 17 screen sizes found none. Screens, components, scene transitions and button states were organised in Figma for the developers who built the live service.'],
        ],
        figures: [
          { src: 'Dolbom-Mobile', label: ['모바일 화면 (사진은 실제 영케어러 사진을 바탕으로 일부 AI 보정)', 'Mobile screens (photos based on real young carers, partly AI-retouched)'] },
          { src: 'Dolbom-Handoff', label: ['개발 전달용 버튼 상태와 컴포넌트', 'Button states and components for handoff'] },
        ],
        code: {
          file: 'home.ts', lang: 'TypeScript, three.js',
          label: ['웹 프로토타입의 화질 전환 (일부)', 'Quality switching in the web prototype (excerpt)'],
          text: `// 스크롤 중에는 안티앨리어싱(MSAA)을 끄고, 멈추면 4배로 다시 켠다
const setSamples = () => {
  const n = moving ? 0 : 4;
  for (const rt of [composer.renderTarget1, composer.renderTarget2])
    if (rt.samples !== n) { rt.samples = n; rt.dispose(); }
};

function setMoving(mv) {
  if (mv === moving) return;
  moving = mv;
  gtao.enabled = !mv;  // 구석 그림자(AO)도 멈춘 화면에서만
  applyDpr();          // 움직일 때는 해상도를 낮춘다
}`,
        },
        ai: ['코드 작업에 Claude Code를 사용했다. 문제 정의와 장면의 방향은 팀의 논의와 피드백으로 정했다.',
          'Claude Code was used for coding. The problem definition and the direction of the scene came from team discussion and feedback.'],
      },
    ],
  },
};
