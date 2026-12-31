/* English copy for the portfolio. The Korean source remains in data.js. */
(() => {
  'use strict';
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  const toggle = document.getElementById('lang-toggle');
  const nextUrl = () => location.pathname + (english ? '' : '?lang=en') + (location.hash || '#/');
  toggle.href = nextUrl();
  toggle.setAttribute('aria-label', english ? '한국어로 전환' : 'Switch to English');
  addEventListener('hashchange', () => { toggle.href = nextUrl(); });
  toggle.addEventListener('click', event => {
    event.preventDefault();
    location.assign(nextUrl());
  });
  window.PORTFOLIO_LANG = english ? 'en' : 'ko';
  window.PORTFOLIO_T = (ko, en) => english ? en : ko;
  if (!english) return;
  // Project pages resolve their links against <base href="/">: keep the language when one of them leads to the home file.
  document.querySelector('base')?.setAttribute('href', '/?lang=en');

  document.documentElement.lang = 'en';
  const D = window.PORTFOLIO;
  const P = (title, context, lead, role) => ({ title, context, lead, role });
  const projects = {
    FEELD: P(
      'FEELD', 'Capstone project · interactive media art',
      'An interactive artwork made from six forests we visited, captured in 360 degrees, scanned, and recorded. Touching real natural materials awakens a colourless forest while sound responds to the visitor’s hand position.',
      'Tech lead · Unity interaction and Gaussian Splatting visual development'
    ),
    OURNAMENTS: P(
      'OURNAMENTS', 'Interactive Christmas media art',
      'Visitors draw ornaments on their own phones and hang them together on one tree on the wall. Light raised by one person never reaches the star; it only lights when several people press together.',
      'Team project · concept and overall production'
    ),
    FlatDepth: P(
      'Flat Depth', 'Interactive projection mapping demo',
      'A proposed four-surface projection space where flat walls and a floor appear to have depth from the viewer’s position. A spatial simulation and two demo films show the transition from an everyday room to a neon grid and test how perspective changes with head position.',
      'Team project · co-planning, demo video production and installation planning'
    ),
    Seungmu: {
      title: 'Seungmu',
      context: '2026 HCF Media Art Show',
      lead: 'A media art performance created with a team for the 2026 HCF Media Art Show. Two dancers perform Seungmu, a dance that prays for the peace of the departed, alongside stage visuals.',
      role: 'Team member',
    },
    AllAllowed: {
      title: 'All Allowed',
      context: '2026 HCF Media Art Show · video-based media art',
      lead: 'All Allowed portrays people who gradually hand over judgement and choice to AI until they begin to move like machines.',
      role: 'Visual concept and TouchDesigner production',
    },
    XMF2026: P(
      'XMF 2026 — Korean artist stage visuals', 'XMF FESTIVAL · live stage visuals',
      'At XMF 2026 I led the stage visuals for five Korean acts — Younha, LUCY, HI-FI UN!CORN, HRTZWAV and THE FIX — and produced sound-interactive visuals for each song. The work is organised by artist, with on-site footage, stage-preview mock-ups and audio-reactive videos.',
      'Visual lead for Korean artists · sound-interactive visual production'
    ),
    MATMI: P(
      'MATMI', '2026 Global Start-up Design Thinking Hackathon · Team 13 Hexagon',
      'MATMI helps travellers understand unfamiliar food before ordering. A menu scan leads to a 3D food preview, taste and texture details, ingredient warnings and a personal Taste Match score.',
      'Service planning, UX/UI design, web MVP development and Unity XR prototyping'
    ),
    TimeOfExtinction: P(
      'Jambinai — Time of Extinction', 'KALEIDOSCOPE · live audiovisual performance',
      'An audiovisual work made for Jambinai’s performance Time of Extinction. Visual motion extends the density and emotional arc of the music across the stage.',
      'Audiovisual concept, production and live visuals'
    ),
    SilgamSujevi: P(
      'Silgam Sujebi', '2026 SUMMER WEEK AI+XR Competition',
      'A Unity 6 experience that recreates the memory of skipping stones on a Jeju beach. MediaPipe tracks an arm gesture so visitors can throw a virtual stone with their bodies.',
      'Concept, character assets and Unity game development'
    ),
    GetTheOceanSummerReady: P(
      'Get The Ocean Summer Ready', 'MAD STARS Young Stars Competition',
      'A campaign that asks whether the ocean is ready for summer too. It turns exercise and walking into repeatable everyday actions for marine protection.',
      'Campaign strategy, concept and visual boards'
    ),
    BioAx: P(
      'Yeongyeol', 'Jeju Bio AX Hackathon',
      'A travel service that connects scattered Jeju bio-related places and activities into a personal route. It uses location, time and interests to suggest experiences around citrus, camellia, lava seawater and local food.',
      'Project planning and front-end design'
    ),
    Neuroscape: P(
      'Neuroscape', '2026 BCM Academy AI X Media Startup Project',
      'An EEG-driven VR meditation experience designed around teachers’ short breaks. Live brainwave changes shape the motion and form of a personal immersive environment.',
      'Concept and interactive content development'
    ),
    BeyondTheCenter: P(
      'Beyond the Center', '2nd Immersive Exhibition',
      'An immersive media-art work about people and AI forming a shared ecosystem. A single point grows into synapses, urban networks and cosmic structures across a three-sided projection space.',
      'Projection mapping and media-art production'
    ),
    XrStudio: P(
      'Orbit of Ruin', 'XR Studio Showcase',
      'A media-art interpretation of lust, violence and betrayal from Dante’s Divine Comedy. The three circles become stages in the collapse of a relationship.',
      'Media-art concept and production'
    ),
    Chilya: P(
      'Chilya', 'PC side-scrolling action RPG',
      'A PC side-scrolling action RPG in which you fight while swapping lacquered masks. I designed the game UI first and am now building it in Unity as a game that can actually be played.',
      'Game concept, UI design and Unity production (with AI)'
    ),
    Nokcheong: P(
      'Nokcheong', 'PC third-person action RPG',
      'A PC third-person action RPG in which you tear the armour off fallen knights and wear it on the way up to the royal castle. I designed the game UI first and am now building it in Unity as a game that can actually be played.',
      'Game concept, UI design and Unity production (with AI)'
    ),
    Invader: P(
      'Invader', 'Unity Programming',
      'A 3D arcade shooter that puts a monkey with bananas against drones. It explores Unity components, collisions, prefab spawning and game-state management in a complete play loop.',
      'Game concept and Unity development'
    ),
    JalTayo: P(
      'JalTayo VR', 'Dalant Startup Competition',
      'An educational VR experience that lets children practise using a bus safely. They wait, board, tap a transit card, press the stop bell and get off inside a virtual environment.',
      'Concept and VR development'
    ),
    PiratesStorm: P(
      'Pirates Storm', 'Unity Programming',
      'A vertical 2D shooter in which a pirate ship breaks through a fleet, collects coins and defeats a boss. It is built on a free template from the Unity Asset Store, with a boss battle and a treasure chest added.',
      'Game concept, boss battle and treasure chest, UI'
    ),
    Dolbom: P(
      'Caring for Carers', 'World Human Bridge, young-carer campaign',
      'A campaign site by World Human Bridge that introduces children, teenagers and young adults who care for their families and connects visitors to donation. I reworked the flow so that scattered information follows one person’s day, and built a web prototype that shows that day inside a 3D house.',
      'Problem analysis, user flow, web prototype, 3D scene and motion tuning, Figma handoff'
    ),
    TeamPL: P(
      'TeamPL!', '3rd COSS Startup Competition',
      'An AI-based collaboration platform for university group work. It helps absent members recover the context behind a meeting, not just its minutes.',
      'Service planning, presentation design, website and demo redesign'
    ),
    dndn: P(
      'Dundeun AI', 'Y-Startup',
      'An AI-assisted service designed to make short-form content creation and publishing easier for people with little production experience, while exploring new ways to earn from their work.',
      'UI/UX planning and design'
    ),
    CITY: P(
      'CITY: Civic Innovation Through You', 'NextGen Startup Challenge',
      'A civic participation platform for proposing, discussing and following up on urban issues. It aims to create a more useful dialogue between residents and public administration.',
      'Service planning, UX/UI design and web prototype rebuild'
    ),
    Jeonger: P(
      'Jeonger', 'Think City 2026 Hackathon',
      'A community matching concept that connects older residents who need everyday help with neighbours who can provide it. It is rooted in jeong, the Korean idea of enduring human connection.',
      'Service concept, presentation design and web prototype rebuild'
    ),
    toss: P(
      'Toss Securities Ad', '3D Motion Graphics',
      'A 3D motion-graphics advertisement that expresses Toss Securities’ message of “investing for everyone” through an approachable mobile interface and financial imagery.',
      'Concept, production and presentation'
    ),
    sds: P(
      'Student Life in Switzerland', 'Content Design',
      'A web-service concept for students living in Switzerland to find practical local information and share experiences with one another.',
      'Service concept, web design and presentation'
    ),
    supporters: P(
      'Superplay Supporters, Season 2', 'Superplay',
      'Card-news posts and videos introducing esports and gaming-culture spaces. The work conveys the atmosphere, experiences and brand identity of places fans can visit.',
      'Visit, concept and content production'
    ),
    learncation: P(
      'Value Jeju, Together Jeju', 'Jeju Value & Learncation Hackathon',
      'A participatory travel concept combining Jeju’s environmental challenges with local culture. Visitors experience conservation and community life as part of the same journey.',
      'Programme planning and presentation design'
    ),
    hana: P(
      'Fill The [ ], Feel My [ ]', '3rd Hana Card Plate Design Competition',
      'A Young Premium Card concept that lets people express their tastes and feelings through the design of the card itself.',
      'Concept and card design'
    ),
    climate: P(
      'Climate Card Ad', '3D Motion Graphics',
      'A motion-graphics advertisement for Seoul’s Climate Card, a public-transport pass intended to encourage greener travel.',
      'Concept and motion production'
    ),
    naver: P(
      'Naver Map Ad', 'Video Production',
      'An advertisement combining live-action footage and 2D graphics to communicate Naver Map’s features through the experience of finding a destination.',
      'Concept, filming and editing'
    ),
    dmd: P(
      'DMD, Like the Universe', 'Design Planning',
      'A motion film about the character of Digital Media Design students. Survey responses were interpreted through MBTI patterns and developed into a cosmic visual metaphor for a large LED display.',
      'Concept and motion production'
    ),
  };
  // Story sections follow the same order as `story` in data.js.
  const stories = {
    "OURNAMENTS": [
      {
        "title": "Christmas on a childhood TV",
        "body": [
          "As Christmas came near, TV showed animations unlike those of other days. The plots are forgotten, but the feeling of waiting for Christmas in front of a snowy village and a soft, grainy picture remains. The work began with that memory.",
          "What we wanted to bring back was the old image and the way it was watched. People once gathered in front of one screen and waited for the next scene. Now, even in the same room, each person looks at their own. We asked how we might look at one landscape together today."
        ]
      },
      {
        "title": "From a phone to the tree on the wall",
        "body": [
          "The experience starts on a visitor’s phone. A QR code opens a drawing page with no sign-up, and a tap on the tree hangs the ornament there. On the wall, the visitor’s own gnome throws it into place, so visitors look up to find it.",
          "Each ornament rings as a bell. Its shape sets the timbre and its height sets the pitch. Ringing someone else’s ornament sends them a greeting, and a reply joins the two with a thread of light. Wishes float in the sky until Santa passes by and collects them."
        ]
      },
      {
        "title": "A star that needs more than one person",
        "body": [
          "About once a minute, bells call everyone to press and hold together, and light climbs the tree. One person’s light does not reach the star. It lights when at least half of those present hold on, and then returns the light to their ornaments.",
          "A scene that one person cannot finish makes time for people to wait for each other. As children we watched Christmas on TV. Here, people build that landscape together from their own memories and wishes."
        ]
      },
      {
        "title": "A village drawn in particles",
        "body": [
          "The snowy village, the tree and the gnomes are drawn with glowing particles to recall the soft, rough picture of an old TV. Phone screens, wall visuals and sound run as one.",
          "The wall film and stills on this page show the working piece with simulated visitors. The cover places the wall image in an LED wall mockup and is not a photograph of an exhibition."
        ]
      }
    ],
    "FlatDepth": [
      {
        "title": "Depth that stays when you touch the wall",
        "body": [
          "Flat Depth starts from a question: is what we see all there is? Three walls and a floor are flat, but when the image is projected for one person’s viewpoint, a room and a corridor seem to continue beyond them. The depth remains even after a visitor touches the wall and finds it flat. That moment, when eye and hand disagree, is the centre of the work."
        ]
      },
      {
        "title": "How the room turns into a grid",
        "body": [
          "Pressing a hand cue on the front wall turns an ordinary room through a white grid into a green neon space. The side walls are planned to give way or ripple when touched, and floor blocks to appear to sink as the visitor walks. The real walls and floor do not move."
        ]
      },
      {
        "title": "Two demo films",
        "body": [
          "The one-take demo follows the whole sequence from the room to the grid and back. The technical demo tests how perspective continues across the walls and floor as the head moves. Both films and the spatial images are simulations, not footage of a completed installation."
        ]
      },
      {
        "title": "Selection and what comes next",
        "body": [
          "Flat Depth was selected for the National Science Museum’s experiential media call for its 2027 special exhibition, “The Illusion of the Body, Unfamiliar Senses.” Depth-camera and lidar integration and on-site calibration of four projectors are planned for the next stage. It is a team project; Yebum Ko took part in planning, film production and installation planning."
        ]
      }
    ],
    "FEELD": [
      {
        "title": "Six forests we visited",
        "body": [
          "The name FEELD holds FEEL, FILL and FIELD. Our team visited the forests, captured and scanned them in 360 degrees, and rebuilt six different places with Gaussian Splatting. Sound recorded at the same sites plays in the background, so the forest you see and the one you hear are the same place."
        ]
      },
      {
        "title": "Colour that returns through moss",
        "body": [
          "Placing a hand on the tactile station opens a forest without colour. While visitors touch real moss and bark, Leap Motion reads the position and movement of the hand, and the forest on screen regains its colour as the touch builds up.",
          "The field recordings run through Pure Data and change with the position of the hand, while Unity controls the colour and the progress of each scene. One gesture reaches touch, image and sound together."
        ]
      },
      {
        "title": "Holding a stone to move on",
        "body": [
          "When the colour gauge reaches 100%, the visitor closes a fist around a stone to move to the next forest. The next Gaussian Splatting scene is baked in advance to shorten the wait.",
          "There is no fixed playtime. Visitors move through the six forests at their own pace and stop when they choose."
        ]
      }
    ],
    "Seungmu": [
      {
        "title": "Performance",
        "body": [
          "The video sequence and its transitions were designed around the two dancers’ paths, the drum at the centre of the stage and the rhythm of the performance. Movement and imagery together convey Seungmu’s wish for the peace of the departed."
        ]
      },
      {
        "title": "Visual sequence",
        "body": [
          "The film opens with a night view of Yongjusa Temple, one of Hwaseong’s Eight Scenic Views and the setting of Jo Ji-hun’s poem “Seungmu,” and closes there in daylight. Monochrome ink scenes give way to the colours of dancheong, the traditional five colours and saekdong stripes before returning to colourless ink. The shift between black and white and vivid colour marks the boundary between death and life."
        ]
      }
    ],
    "AllAllowed": [
      {
        "title": "About the work",
        "body": [
          "A small permission becomes a habit of dependence. Rather than depicting AI itself, the work looks at what happens when people let go of their own capacity to think and choose. What, and how much, have we allowed?"
        ]
      },
      {
        "title": "Figures on screen",
        "body": [
          "Human-shaped figures walk in one direction, fall, push against an invisible wall and hang from lines. Their smooth surfaces and repeated gestures suggest a loss of autonomy and individuality."
        ]
      },
      {
        "title": "Final scene",
        "body": [
          "Seen from above, the synchronized crowd forms one enormous human figure. A red glow near its heart suggests that feeling and humanity still remain within the mechanical movement."
        ]
      }
    ],
    "XMF2026": [
      {
        "title": "Five acts, a different screen for every song",
        "body": [
          "I took on the stages of five artists with different genres and moods within one festival. I set a visual direction for each artist first, then built scenes in TouchDesigner with their own colour and imagery for each song. The visuals respond to sound."
        ]
      },
      {
        "title": "Checking the stage in advance",
        "body": [
          "Every scene had to read clearly across a wide LED stage and from distant seats. I checked each one in stage previews that show the full stage together with the individual screens.",
          "Choose an artist below to see footage from the show, preview mock-ups and audio-reactive videos. In the stacked films, the top half is on-site footage and the bottom half is the preview."
        ]
      }
    ],
    "MATMI": [
      {
        "title": "Stuck on explaining gimbap",
        "body": [
          "On the first day of a global hackathon, we tried to explain gimbap to teammates from other countries. The name and ingredients translated easily; the taste and texture did not. Travellers face the same thing. Even after translating a menu, they have to look up photos and reviews before they can choose.",
          "MATMI helps travellers and international students who are curious about local food understand a dish and choose it without a separate search."
        ]
      },
      {
        "title": "After scanning a menu",
        "body": [
          "In four days we planned, designed and built a mobile web MVP that covers five dishes: tteokbokki, phở, pad thai, nasi goreng and lángos. It works without a login, and a photo can be uploaded when the camera is not available."
        ],
        "points": [
          {
            "label": "Menu scan",
            "body": "Tesseract.js reads the text on the menu, tidies the spelling and matches it with supported dishes."
          },
          {
            "label": "Food Lens",
            "body": "A 3D model can be turned and enlarged next to notes on taste, texture, ingredients and cautions."
          },
          {
            "label": "Taste Match",
            "body": "Favourite tastes and ingredients to avoid give each dish a score from 0 to 100."
          },
          {
            "label": "Community Lens, My MATMI",
            "body": "People share food notes across cultures and keep the dishes they saved or tried."
          }
        ]
      },
      {
        "title": "MATMI Glass",
        "body": [
          "We also built a HUD prototype with Unity, OpenXR and Meta XR in which food information appears in view. Device permissions and ADB limits on Quest 3 kept us from testing camera recognition on the headset, so we showed it with webcam footage in the Unity Editor and a selection mode for the presentation. The project received the Grand Award at the hackathon."
        ]
      },
      {
        "title": "After the hackathon",
        "body": [
          "In November 2026 the catalogue grew to 60 dishes from five countries. Wikidata aliases and typo-tolerant matching raised recognition on our own menu test from 9% to 100%, and a sample-menu demo that needs no camera was added.",
          "In December the interface was redesigned. The logo, the blue and lime palette and the comparisons with familiar food stayed, while the black outlines went. The home screen became a dish carousel, and the main actions moved into one button at the bottom. I set the direction and pointed out what to change, and revised the drafts and code with Claude Code."
        ]
      }
    ],
    "Dolbom": [
      {
        "title": "Where the first design got stuck",
        "body": [
          "We were asked to improve the UX of a finished design. The content had to stay, and the reality of a life held in place at home had to come across with more depth.",
          "The donate button appeared before the situation was explained. The definition, statistics and spending comparison sat apart and never became one young person’s day. Three stories came at once, so readers had to finish long text to tell them apart, and the reasons, amounts and uses of a donation came late, after the messages of support."
        ]
      },
      {
        "title": "The issue, a day, the stories, then giving",
        "body": [
          "We reordered the page so that visitors learn about the issue, see a day, hear the stories and then donate. The button on the first screen stayed for people who are ready to give. Donate buttons now sit between the stories, and donation and its uses moved ahead of the messages.",
          "Example spending by two people of the same age is set side by side as two receipts. The stories are read one person per screen. A message starts with one line, and consent is asked for in a pop-up."
        ]
      },
      {
        "title": "A day inside the house",
        "body": [
          "Scrolling moves a day through a 3D house. The carer goes between the bedside, kitchen and front door until night, and time for themselves is put off. We made this scene four times. It read better when we took information away."
        ]
      },
      {
        "title": "Handover and launch",
        "body": [
          "The team organised PC and mobile screens, components, transitions, button states and pop-ups in Figma and handed them over with the web prototype. Separate developers built the live service from them, and it opened in December 2026."
        ]
      }
    ],
    "TimeOfExtinction": [
      {
        "title": "A storm of ink",
        "body": [
          "Time of Extinction is music with fierce energy and tension, and with feelings that vanish and form again. I carried that movement into an abstract landscape in which ink spreads, collides and changes shape, as if the music were seeping through the space."
        ]
      },
      {
        "title": "From cyan to pink and back",
        "body": [
          "The screen moves from icy cyan through red and pink, then returns to cyan. I built the spreading, bursting images in TouchDesigner so that the density and colour of each scene could follow the music."
        ]
      },
      {
        "title": "On the stage screen",
        "body": [
          "Strong contrast between cyan and white keeps the forms readable on a dark stage and from distant seats. I checked the output for aspect ratio, brightness and how much of the view the visuals fill. I handled the concept, the production and the playback for the show, and the visuals were shown on the LED screen at the performance."
        ]
      }
    ],
    "SilgamSujevi": [
      {
        "title": "A beach on Jeju",
        "body": [
          "As a child I picked stones and skipped them across the water with my family on a Jeju beach. I wanted that memory to be something you do with your body rather than watch. The action was cut down to one gesture so that anyone could understand it quickly."
        ]
      },
      {
        "title": "From an arm swing to a flying stone",
        "body": [
          "The player stands in front of a camera with both arms out in a T, then swings one arm to the side. MediaPipe in Python reads the shoulder, elbow and wrist. Judging the ready pose and the throw separately cuts down on accidental throws.",
          "The result goes to Unity 6 over localhost UDP and moves the character’s arm and the stone. How often the stone skips depends on its speed, angle, spin and the way it meets the water."
        ]
      },
      {
        "title": "One round",
        "body": [
          "Start, play, result and retry follow each other without a break. The result becomes a score on a local top-ten board.",
          "I handled the concept, character assets and Unity development. Varco 3D was used for the character assets, Suno AI for the background music, and Codex for developing the input, physics and scoring systems."
        ]
      }
    ],
    "GetTheOceanSummerReady": [
      {
        "title": "Is the ocean ready for summer?",
        "body": [
          "People spend months getting in shape for summer but rarely ask whether the ocean is ready for them. Marine problems feel large and distant, so they seldom turn into something people do every day."
        ]
      },
      {
        "title": "From WORK OUT to WALK OUT",
        "body": [
          "We turned the summer workout into a walk. The key action is replacing a short car trip with walking, which anyone can repeat without equipment or special knowledge.",
          "People start from a QR marker on the pavement or the campaign page, choose a beach they want to help and add the distance they walk."
        ]
      },
      {
        "title": "One kilometre per visitor",
        "body": [
          "Each beach has a target distance equal to its previous official annual visitor count: “1 visitor = 1 kilometer for the ocean.” A gauge shows the total distance and number of participants, and at 100% the beach becomes SUMMER READY.",
          "The figure is a symbolic goal and does not claim that the beach has been scientifically cleaned. Environmental effect was not applied to every step either. An estimate of reduced tyre wear counts only for distance that really replaced a car or taxi."
        ]
      },
      {
        "title": "Board and film",
        "body": [
          "We entered the MAD STARS Young Stars competition with a campaign board and a film showing the distance markers, QR codes, shared goals and progress by beach. I worked on campaign planning, creative strategy and the board."
        ]
      }
    ],
    "BioAx": [
      {
        "title": "A clue in public data",
        "body": [
          "Jeju has many bio-related resources, such as citrus, camellia, lava seawater and fermented food. Public data showed that these places draw less attention than popular sights, yet 73% of popular sights already had one nearby.",
          "They were close but scattered across farming, food and nature activities, so they did not look like one trip. Companies and the province also had no easy way to see whether visits led to purchases."
        ]
      },
      {
        "title": "Choose a route, walk it, get something back",
        "body": [
          "“Bio” can sound unfamiliar, so industry information does not come first. People meet the stories while choosing a route, moving, recording and receiving benefits."
        ],
        "points": [
          {
            "label": "Route suggestion",
            "body": "Location, time left and interests give one route that can be finished."
          },
          {
            "label": "Drawing course",
            "body": "The path traces the shape of a local ingredient such as a citrus fruit, with a short mission at each stop."
          },
          {
            "label": "Step-by-step vouchers",
            "body": "Product and activity benefits grow with the number of places visited."
          },
          {
            "label": "Operator dashboard",
            "body": "We proposed a view of route choices, visits, completions and coupon use for companies and operators."
          }
        ]
      },
      {
        "title": "Data and the recommendation model",
        "body": [
          "We combined Jeju POI data, VisitJeju information and data from the lava-seawater industrial complex, cleaned the places and coordinates, and filled gaps with what we checked on site. A CatBoost Regressor uses traveller personas and place features to predict satisfaction, and the suggested places lead into routes, missions and vouchers."
        ]
      },
      {
        "title": "At the hackathon",
        "body": [
          "We finished a mobile MVP that runs from home and trip conditions to route suggestions, a map tour, drawing courses and vouchers, and won an Excellence Award. I was responsible for UI/UX design, user flow and the presentation."
        ]
      }
    ],
    "Neuroscape": [
      {
        "title": "A teacher’s break",
        "body": [
          "Even in a free period, teachers find it hard to get away from paperwork, calls with parents and the noise and eyes of the staff room. We looked less at whether there is a break and more at whether those few minutes can separate the mind from work."
        ]
      },
      {
        "title": "Ten minutes",
        "body": [
          "The session lasts about ten minutes so that it fits a free period or lunch. The visitor puts on the headset, checks in, has a personal baseline measured, meditates from a fixed viewpoint and sees the result. The viewpoint hardly moves; the landscape changes within one space."
        ]
      },
      {
        "title": "A landscape changed by brainwaves",
        "body": [
          "EEG is not shown as a score. It drives the particles, light, colour and movement of objects in the TouchDesigner visuals. Later changes are read against the state measured at the start, so visitors can stay with the landscape instead of interpreting numbers."
        ]
      },
      {
        "title": "Research and awards",
        "body": [
          "We asked more than 20 teachers and more than five people at educational institutions about the problem and possible adoption. 87% agreed that places to recover are lacking, 79% saw a budget or a chance of adoption, and 54.5% were willing to join an early trial. These answers describe awareness and intent, not a measured recovery effect.",
          "As a team project it won the top prize at the 2026 Immersive Media Competition (National Research Foundation of Korea Chairperson’s Award), the Grand Prix at the MAD STARS Immersive Media Competition 2026 and the BCM Academy Creativity Award. I took part in planning, experience design and interactive content development."
        ]
      }
    ],
    "BeyondTheCenter": [
      {
        "title": "A story that starts from one point",
        "body": [
          "AI is no longer only a tool we pick up when needed; it runs through how people think and act and through social systems. The work looks at that relationship from a posthumanist view, where the line between people and technology blurs.",
          "Everyday actions such as messages, searches and payments become points, the smallest unit of data. The points join into synapses, grow into a city’s networks and the orbits of the universe, and return to a single point."
        ]
      },
      {
        "title": "Four scenes",
        "body": [
          "The film runs for about 1 minute 35 seconds, and its end meets its beginning when it loops."
        ],
        "points": [
          {
            "label": "LOG",
            "body": "Points and text that stand for human behaviour appear in a black space."
          },
          {
            "label": "WEAVE",
            "body": "Separate data connects into synapses and grows into the data network of a city."
          },
          {
            "label": "COSMOS",
            "body": "The connections widen into constellations and orbits."
          },
          {
            "label": "LOOP",
            "body": "The expanded network returns to one point."
          }
        ]
      },
      {
        "title": "Filling three walls",
        "body": [
          "The direction in which the image expands and the way objects travel were set for the three-sided projection space of the 2nd Immersive Exhibition, so that visitors feel they are inside the data.",
          "The network of points and lines was made in TouchDesigner, with AI-generated images of synapses, cities and space as video sources. Blob tracking and compositing join the scenes. The tools were TouchDesigner and MadMapper. I took part in exhibition planning, story structure and film production."
        ]
      }
    ],
    "XrStudio": [
      {
        "title": "The Divine Comedy as one relationship",
        "body": [
          "Dante’s Divine Comedy divides hell by kinds of sin. This work joins three of its circles, lust, violence and betrayal, into the collapse of a single relationship. A feeling that begins as desire passes through violence and betrayal to ruin. Colour, movement and mood carry the story for people who do not know the original."
        ]
      },
      {
        "title": "Three circles",
        "body": [
          "The movement and form of objects, the colour and the speed change step by step so that tension rises towards the end."
        ],
        "points": [
          {
            "label": "Lust",
            "body": "Repeated movements of attraction and obsession show the desire within the relationship."
          },
          {
            "label": "Violence",
            "body": "Movement turns faster and rougher, and the collisions on screen grow."
          },
          {
            "label": "Betrayal",
            "body": "It closes with the impression of a bond cut off and falling apart."
          }
        ]
      },
      {
        "title": "A red eye at both ends",
        "body": [
          "The work opens with a red eye and ends with the same one. It watches human choices and suggests that hell is the outcome of those choices. I planned the concept and visual direction and made the real-time graphics in TouchDesigner for the XR Studio Showcase. Suno was used for the music."
        ]
      }
    ],
    "Chilya": [
      {
        "title": "Material that came from Seungmu",
        "body": [
          "While working on the stage visuals for Seungmu, I also wanted to make a game with Korean tradition as its material. That is why I chose masks and mother-of-pearl lacquerware."
        ]
      },
      {
        "title": "Fighting by changing masks",
        "body": [
          "You take up to three masks into a dungeon and change them in the middle of a fight. A short press of Tab moves to the next mask. Holding it slows time so you can choose one. The five skills, the ultimate and the weapon in hand all change with the mask.",
          "Cheoyong cuts at close range with a sword, Bangsangsi blocks with a shield, and Gaksi hits distant enemies with a fan. The game starts with six masks, including Malttuk, Chwibari and Imae. Defeating the serpent gives the seventh, Gwimyeon."
        ]
      },
      {
        "title": "Misty Ferry and Black Pond",
        "body": [
          "Two places are playable now. At the Misty Ferry you pass through four rooms and face eight goblins. Clearing it on Hard opens the Black Pond, where the serpent Imugi waits. Each of its attacks has its own answer."
        ],
        "points": [
          {
            "label": "Tail slam",
            "body": "Block it with Bangsangsi’s shield. A block takes 30% off the stagger gauge."
          },
          {
            "label": "Bite",
            "body": "Roll to avoid it."
          },
          {
            "label": "Water spray",
            "body": "Interrupt it with Gaksi’s ranged attack."
          },
          {
            "label": "Stagger",
            "body": "When the gauge reaches zero, the serpent falls for eight seconds and takes 50% more damage."
          }
        ]
      },
      {
        "title": "A UI taken from mother-of-pearl lacquerware",
        "body": [
          "The reference is najeon, Korean black lacquer inlaid with mother-of-pearl. At first even the button and panel borders were inlaid, and the selected item was hard to see. Now the pearl dotted line appears only on a selection.",
          "When several enemies appear at once, it is easy to miss who is about to attack. The name of the skill therefore shows under the health bar of the enemy preparing it. The stagger is the moment to attack hardest, so its text is the largest on the screen. Players can drag the battle HUD to rearrange it."
        ]
      },
      {
        "title": "The surface of masks and cloth",
        "body": [
          "Seen up close, the first masks and armour looked like new plastic. I added carved facets, fine cracks and worn lacquer and made the gloss uneven, so that they look used. The clothes have a weave and creases, and the white sleeves flow with the body.",
          "The combat motion was first posed by hand and later replaced with openly available motion data. For masks that use a spear, both hands are fitted to the shaft separately."
        ]
      },
      {
        "title": "Freezes at every new skill",
        "body": [
          "On the first launch the screen froze for about 0.1 seconds each time a new skill appeared. Sound, game code and shaders were being loaded at the moment they were first used, and sound took the longest.",
          "All three are now prepared right after the first screen appears. On an RTX 4060 laptop the slowest frame fell from 150 ms to 17 ms at the Misty Ferry and from 100 ms to 17 ms in the serpent fight. Both now hold 60 fps."
        ]
      },
      {
        "title": "How it is made and what is left",
        "body": [
          "Models, textures and sound were made with Python scripts. The scripts and the game code were written together with AI (Claude).",
          "One full loop works, from the title to defeating the serpent and returning to the map. The next area, the Bier Road, exists only on the map so far, and difficulty, controls and sound still need tuning."
        ]
      }
    ],
    "Nokcheong": [
      {
        "title": "Tearing armour off and wearing it",
        "body": [
          "Press an enemy hard enough and its posture breaks. You then choose a part and hold F, and three joints open one by one. A hit stops you, but the open joints stay open and you can carry on. Press E to wear the torn part at once. After eight seconds it goes to storage.",
          "An enemy that loses a part loses the attacks that used it. Tear off one of the Gatekeeper’s arms and it can no longer swing the bell with both hands. Without its helmet it can no longer charge."
        ]
      },
      {
        "title": "The heavier, the slower the roll",
        "body": [
          "Every piece of gear has a weight. Up to 30% of the limit the roll is fast, up to 70% it is normal, and beyond that it is slow. A full set of sturdy armour makes attacks harder to avoid.",
          "Skills also belong to gear. Changing one part changes the load, the roll, the skill and the set effect together, so every changed value is shown before you equip it."
        ]
      },
      {
        "title": "The Bull Gate and the Gatekeeper",
        "body": [
          "The first area, the Bull Gate, is playable now. Past four soldiers and a bull knight, from the stone bridge to the gate, the boss waits in the belfry yard. After a defeat the game shows which attack hit you and puts its range next to the length of your roll. If changing one piece of armour would let you dodge it, the game names that piece, and you can restart at once with it on."
        ]
      },
      {
        "title": "Verdigris and ink lines",
        "body": [
          "The main colour is the green of rusted copper. With the official site of Riot’s Ruined King as a reference, panels are torn paper and buttons are brush strokes. The 3D view also has ink outlines and ink shading, so it matches the UI.",
          "To keep the eyes from travelling far in a fight, attack warnings appear beside the enemy, and the player’s health and skills are gathered at the bottom."
        ]
      },
      {
        "title": "Stutter in the first battle",
        "body": [
          "On the first launch the screen froze when a battle began and when the first skill was used. Files were being read from disk in the middle of the fight. With the first skill it was a single spreading-ring effect, which loaded a built-in Unity shape at that moment.",
          "Files are now read while the game starts, and the shape for the ring is made in advance. The first screen takes no longer than before, and over 45 seconds of fighting on an RTX 4060 laptop the slowest frame fell from 98 ms to 18 ms."
        ]
      },
      {
        "title": "How it is made and what is left",
        "body": [
          "The armour and the stage were made with Python scripts in Blender. The armour is split into parts, so a piece can come off an enemy and go onto the hero. Combat motion is openly available animation data moved onto the armour’s skeleton. The scripts, the game code and the sound were made together with AI (Claude).",
          "The Lampkeeper’s Tower, the Underground Waterway and the Royal Castle exist only on the map so far. Difficulty, controls and sound still need tuning."
        ]
      }
    ],
    "Invader": [
      {
        "title": "A monkey and drones",
        "body": [
          "A monkey, not a spaceship, holds off drones by throwing bananas. I made it to join the input, prefabs, collisions and scene changes learned in a Unity programming class into one round of a game. The controls are the up and down keys to move and Space to throw. It was selected as an outstanding department project."
        ]
      },
      {
        "title": "Three stages in 90 seconds",
        "body": [
          "Stage 1 teaches the controls with drones that move in a line. In stage 2 the drones begin to aim at the player. In stage 3 a new drone appears every 1.5 seconds, and lasting until 90 seconds wins the game. Bananas can also clear incoming bullets."
        ]
      },
      {
        "title": "Screens and UI",
        "body": [
          "One line at the start of each stage explains the rule, such as having to hit every drone before moving on. An aiming line appears just before a drone fires, which leaves a moment to dodge. There are pause and settings, and the result screen shows the time survived and the best score.",
          "Buttons and pop-ups are pixel art based on the soil and grass of the game’s ground, and the titles are built from voxels like the characters. The UI graphics and scripts were made together with AI (Claude). The background is the American Forest asset from the Unity Asset Store."
        ]
      },
      {
        "title": "How the C# is organised",
        "body": [
          "A single drone prefab covers all three stages. A stage value changes how it moves and fires."
        ],
        "points": [
          {
            "label": "GameMaster.cs",
            "body": "Checks the time limit and the drones left, moves the stages on and decides success or failure."
          },
          {
            "label": "Monkey.cs, Banana.cs",
            "body": "Handle movement and throwing. After a hit, the sound finishes before the game-over screen appears."
          },
          {
            "label": "Drone.cs",
            "body": "Changes speed and firing interval by stage. Drones move together in stage 1 and separately in stage 3."
          },
          {
            "label": "EnemyBullet.cs",
            "body": "Flies straight towards the player at a constant speed. All hits are judged on one plane, so collisions stay reliable in 3D."
          }
        ]
      }
    ],
    "JalTayo": [
      {
        "title": "The first bus ride alone",
        "body": [
          "As more parents work, more children have to use public transport by themselves. Safety lessons rely on videos and theory, so tapping a card, pressing the bell and getting off are first tried on a real bus. JalTayo VR lets children practise that order with their own bodies beforehand."
        ]
      },
      {
        "title": "Two buses",
        "body": [
          "The child rides blue bus 101 to Pureun Park, crosses the road and changes to green bus 7. The first leg follows a guide, and the second is done alone with a map. Everything runs in the real order: lining up, checking the number, tapping the card, pressing the bell, getting off and crossing on green."
        ]
      },
      {
        "title": "Practice where mistakes are fine",
        "body": [
          "A bus with a similar number arrives first, so the child has to read the number to the end. Stepping over the yellow line or getting off at the wrong stop brings a one-line reason on the spot. Guidance uses text, voice and on-screen cues together.",
          "The ride ends with a bus licence. Stamps show which of nine actions the child did alone or with help, along with one thing done well and one to practise next. The result is also saved to a file for teachers."
        ]
      },
      {
        "title": "Keeping motion comfortable",
        "body": [
          "There are settings for eye height for seated or shorter children, vignetting and snap turning. Bus meshes were merged and foveated rendering applied so that it runs on a Quest alone with fewer stutters.",
          "The startup plan based on it won the Excellence Award at the Dalant Startup Competition. The flow was redesigned in November 2026, and in December the street outside school, the buses, the people and the signs were all given a new look. The film and pictures show this version."
        ]
      }
    ],
    "PiratesStorm": [
      {
        "title": "Starting from a template",
        "body": [
          "I made this in a Unity programming class on top of Space Shooter Template FREE, a free template from the Asset Store. Ship movement, auto-fire, four weapon levels, timed enemies on curved paths and the repeating background come with the template.",
          "The template has no ending: the game goes on even when every enemy is gone. I turned the space battle into a pirate voyage and gave it a goal and an end."
        ]
      },
      {
        "title": "A boss and a treasure chest",
        "body": [
          "After 60 seconds against the fleet, a boss appears. It has 60 health and fires while circling a set path. When it falls, a treasure chest drifts down, and touching it wins the game. The ship sinks after three hits and cannot be hurt for two seconds after each one. Sinking an enemy adds to the score and sometimes drops a coin.",
          "The boss uses the template’s enemy script (Enemy.cs) with a value that marks it as the boss. The chest (TreasureChest.cs) handles repeated contact only once."
        ]
      },
      {
        "title": "Screens and UI",
        "body": [
          "The time left until the boss and the cannon level stay visible during the fight, and the boss’s health appears with the boss. A note beside the treasure chest tells the player to collect it. The start screen has a how-to-play window, and the result screen can restart the game right away.",
          "The UI graphics and scripts were made together with AI (Claude). Some of the boss, enemy ship and background pictures were made with an image-generation AI."
        ]
      },
      {
        "title": "The overlapping background",
        "body": [
          "During testing the background broke up or overlapped. Logging its coordinates showed that the scale of the parent object was shifting its position, and I fixed it. The finished game was selected as an outstanding department project."
        ]
      }
    ],
    "TeamPL": [
      {
        "title": "The day after a missed meeting",
        "body": [
          "Class schedules and part-time jobs make it hard for every member of a student team to attend every meeting. Those who miss one get the minutes, but carry on without knowing why things were decided. TeamPL! was planned to help them catch up on the reasons too."
        ]
      },
      {
        "title": "Four ways to catch up",
        "body": [
          "We wrote a day in the life of a member who missed a meeting and drew the functions from it. The goal was to understand the last meeting and one’s own tasks in about five minutes."
        ],
        "points": [
          {
            "label": "Discussion summary",
            "body": "Organised by the order of the discussion and its decisions."
          },
          {
            "label": "Context replay",
            "body": "Team characters replay the meeting as a conversation."
          },
          {
            "label": "Task cards",
            "body": "Turn what was decided into things to do."
          },
          {
            "label": "Ask AI",
            "body": "Someone who was absent can ask questions right away."
          }
        ]
      },
      {
        "title": "The competition demo",
        "body": [
          "With a live presentation in mind, we focused on a web demo over integrations with other tools. It had six screens: landing page, upload, AI analysis, summary, context replay and task cards. I planned the project and made the presentation. It won an Excellence Award at the 3rd COSS Startup Competition."
        ]
      },
      {
        "title": "A rebuilt website and demo",
        "body": [
          "After the competition the website and demo were rebuilt in one design: a black background with a cobalt gradient and rounded dark-grey cards. Ten website sections and seven demo screens were settled in Figma before they moved to the web.",
          "The demo follows a member coming back to the team. The three-minute catch-up, upload and analysis, minutes, roles and deadlines, and the next meeting time can all be tried. On mobile, a bottom tab bar carries the same flow."
        ]
      }
    ],
    "dndn": [
      {
        "title": "People new to making videos",
        "body": [
          "YouTube Shorts and TikTok have opened more ways for individuals to earn from video. Planning and editing still take time and skill, and for middle-aged people who are not used to production tools, even starting is hard."
        ]
      },
      {
        "title": "An app in a few steps",
        "body": [
          "Pick an idea, make a script, produce a short video and upload it. The steps are divided so that a first-time user reaches the end by following them in order. A flow that is easy to follow came before complex functions.",
          "Generating a video with AI takes time. I designed separate loading screens and interactions that show progress so that people do not leave. I joined as an outside member and handled UI/UX planning and design in Figma."
        ]
      },
      {
        "title": "Six weeks of testing",
        "body": [
          "Over six weeks the team tested the service through a survey, a community, real production and an offline class. Of 50 middle-aged respondents, 90% said they needed one combined AI tool and 80% were willing to pay. A newly opened YouTube channel passed 10,000 views within five days.",
          "The offline class filled up within 24 hours, and participants made and published a video within an hour."
        ]
      }
    ],
    "CITY": [
      {
        "title": "After a complaint is filed",
        "body": [
          "A civic complaint often ends when the resident sends it. How far it has been reviewed and why a decision was made stay out of sight, so it is hard to keep taking part. CITY keeps the steps after a proposal on screen."
        ]
      },
      {
        "title": "The resident view and the city view",
        "body": [
          "Residents post urban problems, read other opinions, discuss and vote. They can always see whether an idea is submitted, in review or decided. The city sees duplicate reports merged into one theme as a priority signal. Adopting or holding an idea can only be published together with a reason.",
          "Badges come from taking part, while impact rank rises only when an idea is adopted."
        ]
      },
      {
        "title": "Interviews with a US team",
        "body": [
          "I joined a project led by US university students as a team member in Korea and worked on the service structure, functions and participation flow. We explained the concept to 18 local residents and interviewed each for about three minutes. Eleven were positive, five neutral and two negative.",
          "Many liked seeing progress openly and being rewarded. Long-term operation, the reward model and privacy remained to be improved. The project received third prize at the final of the NextGen Startup Challenge."
        ]
      },
      {
        "title": "A rebuilt web prototype",
        "body": [
          "After the competition the web prototype was rebuilt from a Figma design. Both the resident and city views can be tried on this page. Because the project began with a US team, it is in English first and can be switched to Korean."
        ]
      }
    ],
    "Jeonger": [
      {
        "title": "The same problem in two countries",
        "body": [
          "Talking together at a hackathon, teammates from Korea and the US found the same problem in both societies. More older people live alone, and those who need everyday help do not know the neighbours who could give it. We decided to connect neighbours where public services cannot fill the gap alone."
        ]
      },
      {
        "title": "Asking out loud",
        "body": [
          "An older resident asks for help by voice, and the AI helper Jeongi separates what can be solved on the spot from what needs a person. Requests that need someone go to a nearby neighbour, matched by skill and distance.",
          "Type is large, and each helper’s identity check and safety training are shown. A calendar gathers the days spent together so that the connection does not end with one errand."
        ]
      },
      {
        "title": "At the hackathon",
        "body": [
          "I planned the service, organised its structure and user flow, and made the presentation in Figma. Within limited time we brought together opinions across languages and cultures, and received the Community Impact Award at ThinkCity 2026."
        ]
      },
      {
        "title": "A rebuilt web prototype",
        "body": [
          "After the hackathon the web prototype was rebuilt from scratch. A lavender background, round characters with faces and purple pill buttons set a friendly mood, and the Figma design was settled first. Both the resident and helper sides can be tried on this page. It is in English first, with Korean available everywhere."
        ]
      }
    ],
    "toss": [
      {
        "title": "Investing for everyone",
        "body": [
          "Toss Securities is known for simple screens and easy access. To show “investing for everyone” without making it difficult, the ad follows the process of investing as a phone screen, graphs and icons move one after another."
        ]
      },
      {
        "title": "Scenes without a break",
        "body": [
          "A storyboard set the whole flow first. Camera and object movement carry something from each scene into the next, so the cuts do not feel separate. 2D graphics among the 3D objects balance the picture."
        ]
      },
      {
        "title": "From modelling to compositing",
        "body": [
          "I modelled and textured the phone, financial graphs and icons in Blender and Maya, then combined the renders and graphics in After Effects and adjusted colour and timing. It was chosen as an outstanding work in the 3D Motion Graphics class and presented at the joint presentation."
        ]
      }
    ],
    "sds": [
      {
        "title": "What students face in Switzerland",
        "body": [
          "High living costs and cultural differences make it hard for students new to Switzerland to find the practical information they need. With a language barrier, finding someone to ask is not easy either. I researched services for living abroad and online communities to decide on the functions."
        ]
      },
      {
        "title": "Four menus",
        "body": [
          "Four functions sit in one service, so that a student looking for information also connects with others."
        ],
        "points": [
          {
            "label": "Living information",
            "body": "Practical information for life in Switzerland."
          },
          {
            "label": "Language exchange",
            "body": "A programme in which students learn each other’s languages."
          },
          {
            "label": "Community",
            "body": "A place to share experience and information."
          },
          {
            "label": "Marketplace",
            "body": "A market for sharing what is useful in daily life there."
          }
        ]
      },
      {
        "title": "The web screens",
        "body": [
          "After setting the user flow, I made the web UI in Figma as a working service would look. Rules for colour, type and layout tie the four menus together. I handled planning, production and presentation."
        ]
      }
    ],
    "supporters": [
      {
        "title": "Five places we visited",
        "body": [
          "As part of Superplay Supporters Season 2, I introduced places gaming fans can actually visit through two card-news posts and three videos."
        ],
        "points": [
          {
            "label": "Card news, Superplay Uiwang",
            "body": "The goods shop, gaming gear and play area follow the order of a walk through the store."
          },
          {
            "label": "Card news, T1 Base Camp PC café",
            "body": "Location, hours, facilities, goods and food come in turn, with red for an esports mood."
          },
          {
            "label": "Video, PUBG Seongsu",
            "body": "A vlog of visiting and trying the store. I filmed and edited it."
          },
          {
            "label": "Video, Maple Agit",
            "body": "A one-day part-time job at a newly opened store. I edited it."
          },
          {
            "label": "Video, Superplay Hongdae",
            "body": "Staff interviews combined with scenes from the store. I edited it."
          }
        ]
      },
      {
        "title": "Card news and video",
        "body": [
          "People flick through card news quickly on social media, so the information they need comes first. The videos keep the flow of walking around, so that someone who has never been there can sense the mood. They were made with Figma, After Effects and Premiere Pro."
        ]
      }
    ],
    "learncation": [
      {
        "title": "More visitors on Jeju",
        "body": [
          "As visitor numbers grow, Jeju also faces marine waste and damage to its ecosystems. We looked for a way to connect travel with protecting the environment and with the local community. The team mapped the relationship between environmental problems and tourism using Needs/Wants, 3C and SWOT."
        ]
      },
      {
        "title": "Activities within the trip",
        "body": [
          "Marine ecology, environmental action, local culture and nature walks are combined in one programme. Visitors take part in caring for the sea and meet the culture and nature of the area along the way."
        ]
      },
      {
        "title": "The hackathon proposal",
        "body": [
          "We proposed it as an experience-based travel model called “Value Jeju, Together Jeju” at the Jeju Value & Learncation Hackathon and received an Encouragement Award. I worked on planning and the presentation."
        ]
      }
    ],
    "hana": [
      {
        "title": "Two blanks",
        "body": [
          "This is an entry for the 3rd Hana Card Plate Design Competition. A card can also show a person’s taste, so the name says that Young Premium users fill it with what they like (Fill) and express how they feel through it (Feel). The blanks are left to the person using it."
        ]
      },
      {
        "title": "Fill it, express it, use it",
        "body": [
          "The design moves through three steps, from choosing tastes to expressing feelings and using the finished card. Combinations of graphics and colour give each person a different card."
        ]
      },
      {
        "title": "Colour and graphics",
        "body": [
          "Three colours form the base: #EC91FA, #E9FC88 and #05AA82. The graphic elements were made in Figma, Photoshop and Illustrator, with rules that keep any combination in the same series. I handled concept and design."
        ]
      }
    ],
    "climate": [
      {
        "title": "Haechi changes the card",
        "body": [
          "The Climate Card encourages people to use public transport. Instead of explaining its functions, the ad tells a short story in which Haechi, the character of Seoul, turns the existing card into a new design."
        ]
      },
      {
        "title": "Type and colour",
        "body": [
          "The Andong Kkaturi typeface gives a cute, friendly tone, and the colours come from the Climate Card itself. Tones were matched so that the 3D card and character sit naturally with the 2D graphics."
        ]
      },
      {
        "title": "How it was made",
        "body": [
          "After the storyboard, the graphics were made in Illustrator and the card and Haechi in Blender. The scenes were joined in After Effects, where I refined the camera and transitions. I handled concept, production and presentation."
        ]
      }
    ],
    "naver": [
      {
        "title": "Moments for a destination",
        "body": [
          "A map seems to be for finding the way, but it is already open while people wonder where to go. The ad takes that moment as its concept: checking ratings, looking at nearby sights and facilities, and choosing a place to travel."
        ]
      },
      {
        "title": "A map over live footage",
        "body": [
          "Following a storyboard, I filmed people using a map in real situations. 2D graphics that resemble the Naver Map screen sit on top and show functions such as ratings, sights and facilities. Framing and movement were matched so that the graphics do not float above the footage."
        ]
      },
      {
        "title": "Production and presentation",
        "body": [
          "It was edited in After Effects and Premiere Pro, and I handled planning, filming, editing and presentation. It was chosen as an outstanding work in the Video Basics class and shown at the joint presentation."
        ]
      }
    ],
    "dmd": [
      {
        "title": "Three days of a doodle wall",
        "body": [
          "What are Digital Media Design students like? For three days a doodle wall stood in the design building and asked how they work, where ideas come from, how they collaborate and how they meet deadlines."
        ]
      },
      {
        "title": "From INTP to the universe",
        "body": [
          "Sorted by the four MBTI axes, the answers had much in common with INTP: thinking deeply, looking widely, and using logic together with experiment. Those traits became the universe in the storyboard and sketches."
        ]
      },
      {
        "title": "A 4096×1344 screen",
        "body": [
          "The motion graphics of outer space were made for a wide 4096×1344 frame, aimed at a screening on the X-Space LED wall. I used Illustrator, After Effects and Premiere Pro and handled concept, production and presentation."
        ]
      }
    ]
  };
  const awardNames = {
    '국립중앙과학관 특별전 체험형 미디어 공모 선정': 'National Science Museum · Experiential Media Selection',
    '제33회 계원조형예술제 학과우수작': '33rd Kaywon Arts Festival · Outstanding Department Work',
    '2026 GLOBAL STARTUP COMPETITION 중앙대학교 가상융합대학장상': '2026 Global Startup Competition · Dean’s Award, Chung-Ang University College of Virtual Convergence',
    '제주 바이오 AX 해커톤 우수상': 'Jeju Bio AX Hackathon · Excellence Award',
    'BCM Academy 창의상': 'BCM Academy · Creativity Award',
    '2026 실감미디어 경진대회 최우수상 · 한국연구재단 이사장상': '2026 Immersive Media Competition · Top Prize, National Research Foundation of Korea Chairperson’s Award',
    '부산국제마케팅광고제 MAD STARS IMMERSIVE MEDIA COMPETITION 2026 · GRAND PRIX': 'MAD STARS IMMERSIVE MEDIA COMPETITION 2026 · GRAND PRIX',
    '학과 우수작 연합PT': 'Outstanding Department Project',
    'COSS 스타트업 경진대회 우수상': 'COSS Startup Competition · Excellence Award',
    '달란트 창업 경진대회 우수상': 'Dalant Startup Competition · Excellence Award',
    '런케이션 해커톤 장려상': 'Learncation Hackathon · Encouragement Award',
  };
  const hasKorean = value => /[가-힣]/.test(value || '');
  const captionCopy = {
    '웹 프로토타입 · 어르신 화면': 'Web prototype · Resident screens',
    '웹 프로토타입 · 이웃 도우미 화면': 'Web prototype · Helper screens',
    '웹 프로토타입 · 주민 화면': 'Web prototype · Resident screens',
    '웹 프로토타입 · 시청 화면과 결정 공개': 'Web prototype · City view and published decisions',
    '발표 덱 표지': 'Presentation cover',
    'OURNAMENTS · 벽 화면 한 바퀴 (1분 2초, 무음)': 'OURNAMENTS · One cycle of the wall (1 min 2 sec, silent)',
    'OURNAMENTS · 함께 눌러 별이 켜진 순간': 'OURNAMENTS · The star lit by people pressing together',
    'OURNAMENTS · 휴대폰 화면 (그리기, 걸기, 걸린 뒤, 소원)': 'OURNAMENTS · Phone screens (draw, hang, after hanging, wish)',
    'OURNAMENTS · 노움이 장식을 던져 거는 장면': 'OURNAMENTS · A gnome throwing an ornament onto the tree',
    'OURNAMENTS · 여러 사람의 빛이 트리를 오르는 장면': 'OURNAMENTS · Light from several people climbing the tree',
    'OURNAMENTS · 소원을 거두어 가는 산타': 'OURNAMENTS · Santa collecting wishes',
    'OURNAMENTS · LED 월 설치 목업': 'OURNAMENTS · LED wall installation mockup',
    'Flat Depth · 원테이크 공간 데모 (1분 42초)': 'Flat Depth · One-take spatial demo (1 min 42 sec)',
    'Flat Depth · 시점 추적 기술 데모 (54초)': 'Flat Depth · Head-position perspective demo (54 sec)',
    'Flat Depth · 전시 공간 시뮬레이션': 'Flat Depth · Proposed exhibition space simulation',
    'Flat Depth · 일상의 방 시뮬레이션': 'Flat Depth · Everyday room simulation',
    'Flat Depth · 손 입력 장면 시뮬레이션': 'Flat Depth · Touch cue simulation',
    'Flat Depth · 공간 전환 시뮬레이션': 'Flat Depth · Scene transition simulation',
    'Flat Depth · 네온 그리드 공간 시뮬레이션': 'Flat Depth · Neon grid space simulation',
    'Flat Depth · 바닥 깊이 연출 시뮬레이션': 'Flat Depth · Floor depth illusion simulation',
    'Flat Depth · 벽면 반응 시뮬레이션': 'Flat Depth · Wall response simulation',
    'Flat Depth · 상부 시점 공간 시뮬레이션': 'Flat Depth · Overhead spatial simulation',
    'FEELD · 전시 설치 전경': 'FEELD · Exhibition installation',
    'FEELD · 관람객과 숲 체험': 'FEELD · Visitors exploring the forest',
    'FEELD · 자연물 터치 인터랙션': 'FEELD · Touch interaction with natural materials',
    'FEELD · 현장 숲 영상': 'FEELD · Forest visuals on site',
    'FEELD · 전시 현장 전경': 'FEELD · Exhibition overview',
    'FEELD · 자연물 체험 디테일': 'FEELD · Tactile experience detail',
    'FEELD · 체험 인트로': 'FEELD · Experience introduction',
    'FEELD · 숲 장면': 'FEELD · Reconstructed forest',
    'FEELD · 숲길': 'FEELD · Forest path',
    'FEELD · 손짓에 반응하는 풍경': 'FEELD · Landscape responding to hand movement',
    '몸에 남은 온기': 'Warmth remaining in the body',
    '정해진 방향으로 걷는 사람들': 'Figures walking in a prescribed direction',
    '보이지 않는 벽을 미는 사람': 'Pushing against an invisible wall',
    '선에 매달린 몸': 'A body suspended by threads',
    '녹아내리는 얼굴': 'A face dissolving',
    '군중의 흐름': 'The flow of the crowd',
    '모두 허용 · MAP 하반기트랙 기록 영상 (3분 29초)': 'All Allowed · MAP second-half track film (3:29)',
    '모두 허용 · 무대 프리뷰 (3분 18초)': 'All Allowed · Stage preview (3:18)',
    '모두 허용 · 현장 촬영 (3분 24초)': 'All Allowed · Live documentation (3:24)',
    '잠비나이 · 공연 현장': 'Jambinai · Live performance',
    '소멸의시간 · 차가운 시작': 'Time of Extinction · Cold opening',
    '소멸의시간 · 붉은 전환': 'Time of Extinction · Turning red',
    '소멸의시간 · 분홍빛 폭풍': 'Time of Extinction · Pink storm',
    '소멸의시간 · 절정': 'Time of Extinction · Climax',
    '소멸의시간 · 차가운 귀환': 'Time of Extinction · Cold return',
    'FEELD · 플레이 영상 (30초)': 'FEELD · Play film (30 sec)',
    '참가 증명서': 'Certificate of participation',
    "잘타요VR · 전체 플레이 영상 (에디터 녹화, 4분 35초)": "JalTayo VR · Full playthrough (recorded in the editor, 4 min 35 sec)",
    "잘타요VR · 손 연습 (카드 태그와 하차벨)": "JalTayo VR · Hand practice (card tap and stop bell)",
    "잘타요VR · 오늘의 미션 카드": "JalTayo VR · Today’s mission card",
    "잘타요VR · 버스에 타서 카드 태그": "JalTayo VR · Tapping the card after boarding",
    "잘타요VR · 노약자석·임산부 배려석 퀴즈": "JalTayo VR · Priority seat quiz",
    "잘타요VR · 정류장 방송 듣고 하차벨 누르기": "JalTayo VR · Listening for the stop and pressing the bell",
    "잘타요VR · 학교 앞 정류장으로 걸어가기": "JalTayo VR · Walking to the stop by the school",
    "잘타요VR · 7번 초록 버스 번호 확인": "JalTayo VR · Checking the number of green bus 7",
    "2026 · 잘타요VR · IR 계획서": "2026 · JalTayo VR · IR deck",
    "잘타요VR · 초록불에 횡단보도 건너기": "JalTayo VR · Crossing on the green light",
    "잘타요VR · 번호가 다른 버스 보내기": "JalTayo VR · Letting the wrong bus go",
    "잘타요VR · 버스 면허증 결과판": "JalTayo VR · Bus licence result board",
    '지출 비교, 영수증 두 장 (실제 영케어러 사진을 바탕으로 일부 AI 보정)': 'Spending comparison as two receipts (photo based on a real young carer, partly AI-retouched)',
    '세 사람의 이야기 (실제 영케어러 사진을 바탕으로 일부 AI 보정)': 'Three people’s stories (photos based on real young carers, partly AI-retouched)',
    '후원과 사용처': 'Donation and where it goes',
    'Neuroscape · 2026 실감미디어 경진대회 현장 발표': 'Neuroscape · On-site presentation, 2026 Immersive Media Competition',
    '칠야 · 타이틀': 'Chilya · Title',
    '칠야 · 탈 일곱 개': 'Chilya · The seven masks',
    '칠야 · 안개 나루 전투': 'Chilya · Battle at the Misty Ferry',
    '칠야 · 이무기 앞에서 탈 고르기': 'Chilya · Choosing a mask in front of the serpent',
    '칠야 · 방상시로 꼬리 막기': 'Chilya · Blocking the tail with Bangsangsi',
    '칠야 · 이무기 무력화': 'Chilya · The serpent staggered',
    '칠야 · 지도': 'Chilya · Map',
    '칠야 · 탈 고르기와 교체 순서': 'Chilya · Masks and swap order',
    '칠야 · 자개 세공': 'Chilya · Mother-of-pearl inlay',
    '칠야 · 기술': 'Chilya · Skills',
    '칠야 · UI 편집': 'Chilya · HUD editor',
    '칠야 · 새 탈 귀면 획득': 'Chilya · New mask, Gwimyeon',
    '칠야 · 처용 모델': 'Chilya · Cheoyong model',
    '칠야 · 말뚝이 모델': 'Chilya · Malttuk model',
    '칠야 · 각시 모델': 'Chilya · Gaksi model',
    '녹청 · 타이틀': 'Nokcheong · Title',
    '녹청 · 황소 기사와의 전투': 'Nokcheong · Fighting the bull knight',
    '녹청 · 뜯을 부위 고르기': 'Nokcheong · Choosing a part to tear off',
    '녹청 · 이음매 벌리기': 'Nokcheong · Opening the joints',
    '녹청 · 뜯어낸 왼팔 장착': 'Nokcheong · Wearing the torn left arm',
    '녹청 · 성문지기': 'Nokcheong · The Gatekeeper',
    '녹청 · 지도': 'Nokcheong · Map',
    '녹청 · 장비': 'Nokcheong · Gear',
    '녹청 · 기술': 'Nokcheong · Skills',
    '녹청 · 강화': 'Nokcheong · Upgrade',
    '녹청 · 보관함': 'Nokcheong · Storage',
    '녹청 · 토벌 완료': 'Nokcheong · Boss defeated',
    '녹청 · 패배와 추천 장비': 'Nokcheong · Defeat and suggested gear',
    '칠야 · 플레이 영상 (1분 11초, 무음)': 'Chilya · Gameplay film (1 min 11 sec, silent)',
    '녹청 · 플레이 영상 (1분 3초, 무음)': 'Nokcheong · Gameplay film (1 min 3 sec, silent)',
    'Invader · 플레이 영상 (1분 6초, 무음)': 'Invader · Gameplay film (1 min 6 sec, silent)',
    'Invader · 타이틀': 'Invader · Title',
    'Invader · 조작 방법': 'Invader · Controls',
    'Invader · 1단계 안내': 'Invader · Stage 1 guide',
    'Invader · 드론이 쏘기 직전의 조준선': 'Invader · Aiming line just before a drone fires',
    'Invader · 일시정지': 'Invader · Pause',
    'Invader · 마지막 10초': 'Invader · Last ten seconds',
    'Invader · 실패': 'Invader · Failure',
    'Invader · 성공': 'Invader · Success',
    'Pirates Storm · 플레이 영상 (1분 8초, 무음)': 'Pirates Storm · Gameplay film (1 min 8 sec, silent)',
    'Pirates Storm · 타이틀': 'Pirates Storm · Title',
    'Pirates Storm · 게임 방법': 'Pirates Storm · How to play',
    'Pirates Storm · 전투': 'Pirates Storm · Battle',
    'Pirates Storm · 보스전': 'Pirates Storm · Boss battle',
    'Pirates Storm · 일시정지': 'Pirates Storm · Pause',
    'Invader · 3단계 안내': 'Invader · Stage 3 guide',
    'Pirates Storm · 보물상자 안내': 'Pirates Storm · Treasure chest guide',
    'Pirates Storm · 게임 오버': 'Pirates Storm · Game over',
    'Pirates Storm · 보물 획득': 'Pirates Storm · Treasure collected',
  };
  const translateCaption = label => {
    if (captionCopy[label]) return captionCopy[label];
    return String(label || '').replace(/오디오 리액티브 영상/g, 'Audio-reactive study')
      .replace(/프리비즈/g, 'Stage preview').replace(/이미지/g, 'Visual')
      .replace(/비밀번호486/g, 'Password 486').replace(/윤하/g, 'Younha')
      .replace(/개화/g, 'Flowering').replace(/아지랑이/g, 'Ajirangi')
      .replace(/아니 근데 진짜/g, 'Ani Geunde Jinjja').replace(/맞네/g, 'Matne').replace(/어리버리/g, 'Eoribeori');
  };
  const retrospectives = { FEELD: {"title": "What we worked through", "items": [{"label": "Visuals — from scattering to awakening", "body": "How to show Gaussian Splatting was the question we spent the most time on. Our first version scattered the points and gathered them again, but we decided it did not suit a hands-on station. We switched to a forest that starts without colour and fills in as hands touch it, so visitors feel they are waking the forest themselves."}, {"label": "The station — from artificial plants to real ones", "body": "Building the tactile station was new to me. I studied staging references and bought materials at the flower market in the Express Bus Terminal. The first version used only artificial plants; to make touch part of the immersion, we placed real moss, driftwood and grass wherever hands land."}, {"label": "Sensor placement — hidden, but never covered", "body": "We first planned to hide the Leap Motion under the station, but more hands on the surface could block a sensor below it. We also wanted first-time visitors to wonder how it works rather than see the sensor, so we tucked it naturally under the stand."}, {"label": "Interaction — easy for anyone", "body": "Early drafts had many gestures. We reduced them so that visitors of any age could understand the experience straight away. For the fist gesture that moves to the next forest, we placed a fist-sized stone on the station: holding it becomes the gesture, and it fits the mood of the work."}, {"label": "Sound — cleaning field recordings and making them respond", "body": "The field recordings needed more work than expected, with footsteps on leaves and background noise to clean up. Instead of only playing them back, we used Pure Data to add sounds that change with the hand position above the station."}]} };
  for (const p of D.projects) {
    const copy = projects[p.id];
    if (!copy) throw new Error(`Missing English project copy: ${p.id}`);
    p.title = copy.title;
    p.fullTitle = copy.title;
    p.context = copy.context;
    p.lead = copy.lead;
    if (!stories[p.id]) throw new Error(`Missing English story: ${p.id}`);
    p.story = stories[p.id];
    if (p.retrospective) p.retrospective = retrospectives[p.id] || null;
    p.details = [
      { k: 'Project type', v: copy.context },
      { k: 'Role', v: copy.role },
      ...p.details.filter(d => ['사용 툴', '사용 도구', '사용 기술', '제작 도구'].includes(d.k)).map(d => ({ k: 'Tools & technology', v: d.v })),
      ...(p.id === 'MATMI' ? [{ k: 'Duration', v: 'Four days · 2026' }] : []),
      ...(p.id === 'Dolbom' ? [{ k: 'Team', v: 'FEELD team Itda, seven people (the live service was built by separate developers)' }, { k: 'Duration', v: 'From 25 November 2026, public in December' }] : []),
      ...(p.id === 'FlatDepth' ? [{ k: 'Status', v: 'Spatial simulation and technical demo · before physical installation' }] : []),
      ...(p.id === 'Chilya' ? [{ k: 'Status', v: 'In development · December 2026: playable up to the first boss' }, { k: 'Motion data', v: 'Quaternius Universal Animation Library 1, 2 (CC0) · Microsoft Rocketbox (MIT) · CMU Graphics Lab Motion Capture Database. The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.' }] : []),
      ...(p.id === 'Nokcheong' ? [{ k: 'Status', v: 'In development · December 2026: playable up to the first boss' }, { k: 'Motion data', v: 'Quaternius Universal Animation Library 1, 2 (CC0)' }] : []),
      ...(p.id === 'JalTayo' ? [{ k: 'Status', v: 'Development build in progress · December 2026' }] : []),
      ...(p.id === 'MATMI' ? [{ k: 'Update', v: 'November 2026: 60 dishes and sample-menu demo · December 2026: UI redesign' }] : []),
      ...(p.id === 'PiratesStorm' ? [{ k: 'Base template', v: 'Space Shooter Template FREE (Unity Asset Store)' }] : []),
      ...(['Invader', 'PiratesStorm'].includes(p.id) ? [{ k: 'Update', v: 'December 2026: UI, made together with AI (Claude)' }] : []),
      ...(p.media.artists?.length ? [{ k: 'Artists', v: p.media.artists.map(a => a.nameEn || a.name).join(' · ') }] : []),
    ];
    p.awards = p.awards.map(a => awardNames[a] || a);
    p.media.films.forEach((item, i) => {
      item.label = translateCaption(item.label);
      if (hasKorean(item.label)) item.label = `${copy.title} · Film ${String(i + 1).padStart(2, '0')}`;
    });
    p.media.decks.forEach((item, i) => {
      if (hasKorean(item.label)) item.label = `${copy.title} · Presentation ${String(i + 1).padStart(2, '0')} (Korean PDF)`;
    });
    p.media.images.forEach((item, i) => {
      item.label = translateCaption(item.label);
      if (hasKorean(item.label)) item.label = `${copy.title} · Image ${String(i + 1).padStart(2, '0')}`;
    });
    (p.media.clips || []).forEach(item => { item.label = item.labelEn || translateCaption(item.label); });
    (p.media.artists || []).forEach(a => {
      a.name = a.nameEn || a.name; a.songs = a.songsEn || a.songs; a.note = a.noteEn || a.note;
      (a.clips || []).forEach(item => { item.label = item.labelEn || translateCaption(item.label); });
      (a.films || []).forEach((item, i) => {
        item.label = translateCaption(item.label);
        if (hasKorean(item.label)) item.label = `${a.name} · Film ${String(i + 1).padStart(2, '0')}`;
      });
    });
    p.media.links.forEach((item, i) => {
      if (hasKorean(item.label)) item.label = `Project link ${i + 1}`;
    });
  }

  const set = (selector, copy) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = copy;
  };
  const attr = (selector, name, copy) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(name, copy);
  };
  const staticCopy = {
    '.index .sec-head .sec-sub': 'From live visuals to interactive systems. Explore projects by discipline.',
    '#work-empty': 'No projects found in this discipline.',
    '.index-head span:nth-child(3)': 'Discipline',
    '.recognition .sec-head .sec-sub': 'Awards, selections and activities. Each award links to its project and to supporting material where available.',
    '.legend-label': 'Awarded / selected',
    '#gb-h': 'Leave a note.',
    '.gb-name-field span': 'Name / nickname',
    '.gb-field:nth-child(2) span': 'Message',
    '#gb-status': 'Loading guestbook…',
    '#gb-submit': 'Post ↗',
    '.gb-bar .ctx': 'Newest first',
    '#gb-more': 'More posts',
    '#open-inquiry': 'Project inquiry ↗',
    '#inquiry-title': 'Project inquiry',
    '#inquiry-form label:nth-of-type(1) span': 'Project title *',
    '#inquiry-form label:nth-of-type(2) span': 'Name / team *',
    '#inquiry-form label:nth-of-type(3) span': 'Reply email *',
    '#inquiry-form label:nth-of-type(4) span': 'Project details *',
    '#inquiry-form label:nth-of-type(5) span': 'Project type',
    '#inquiry-form label:nth-of-type(6) span': 'Preferred schedule',
    '#inquiry-form label:nth-of-type(7) span': 'Budget',
    '#inquiry-form label:nth-of-type(8) span': 'Phone',
    '#inquiry-form label:nth-of-type(9) span': 'Reference file (optional, one PNG/JPG/PDF, up to 10 MB)',
    '#copy-inquiry': 'Copy details',
    '#inquiry-submit': 'Send inquiry ↗',
    '.to-top': 'Back to top ↑',
    '[data-close]': 'Close',
  };
  Object.entries(staticCopy).forEach(([selector, copy]) => set(selector, copy));
  if (!location.pathname.startsWith('/work/')) attr('meta[name="description"]', 'content', 'Yebum Ko portfolio — media art, XR, UX and motion at the intersection of art and technology.');
  attr('.inquiry-close', 'aria-label', 'Close inquiry');
  attr('#inquiry-form [name="type"]', 'placeholder', 'e.g. live visuals, XR, UX');
  attr('#gallery-viewer', 'aria-label', 'Project image gallery');
  attr('[data-gallery-close]', 'aria-label', 'Close image gallery');
  attr('[data-gallery-prev]', 'aria-label', 'Previous image');
  attr('[data-gallery-next]', 'aria-label', 'Next image');
  attr('.showreel', 'aria-label', 'Featured project reel');
  attr('.showreel-timeline', 'aria-label', 'Choose a reel scene');
  attr('#filters', 'aria-label', 'Filter by discipline');
  attr('#gb-name', 'placeholder', 'Up to 20 characters');
  attr('#gb-message', 'placeholder', 'Say hello or share a thought.');
  attr('.nav-menu', 'aria-label', 'Open navigation menu');
  document.querySelectorAll('.showreel-slide').forEach(slide => {
    const id = slide.getAttribute('href').split('/').pop();
    const copy = projects[id];
    if (!copy) return;
    set(`#${slide.id} .showreel-caption strong`, copy.title);
    set(`#${slide.id} .showreel-caption > span:last-child`, 'View project ↗');
    slide.setAttribute('aria-label', `View ${copy.title}`);
  });
  document.querySelectorAll('.showreel-timeline button').forEach((button, i) => {
    const slide = document.getElementById(`reel-slide-${i + 1}`);
    const title = slide.querySelector('.showreel-caption strong').textContent;
    button.setAttribute('aria-label', `Show ${title} scene`);
    button.querySelector('strong').textContent = title;
  });
  set('#showreel-now-title', document.querySelector('.showreel-slide.is-active .showreel-caption strong').textContent);

  D.disciplines.forEach(d => { d.ko = d.label; });
  D.experience = [
    ['2026.12', 'Artistic Activity Certification as an emerging artist', 'Korean Artists Welfare Foundation'],
    ['2026.11', 'Selected for National Science Museum interactive media open call “Illusions of the Body, Unfamiliar Senses”', 'Flat Depth'],

    ['2026.10', 'Participating artist, HCF Media Art Show', 'Allow All, Seungmu'],
    ['2026.10', 'Lead Korean-artist visuals and sound-interactive production for XMF Festival', 'XMF FESTIVAL'],
    ['2026.08', 'Audiovisual production for Jambinai — Time of Extinction', 'KALEIDOSCOPE'],
    ['2026.08', 'YOUNG STARS Competition · finalist', 'MAD STARS'],
    ['2026.08', 'PRISM 2026 Convergence Startup Camp', 'Convergence & Open Sharing System for Immersive Media'],
    ['2026.07–10', 'MAP Public-Space Media Art Project', 'Hwaseong City Cultural Foundation'],
    ['2026.06–07', 'Immersive Media Social Living Lab PBL', 'Convergence & Open Sharing System for Immersive Media'],
    ['2026.06', '2nd Immersive Exhibition', 'Kaywon University of Art & Design'],
    ['2026.06', 'XR Studio Showcase', 'Chung-Ang University'],
    ['2026.06', 'Joint presentation of outstanding department work', 'Unity Programming'],
    ['2026.05', 'AI Product Planning Specialist, Level 1', 'MainContents Co., Ltd'],
    ['2026.04–Present', 'Immersive Media COSS Supporters, Season 5', 'Convergence & Open Sharing System for Immersive Media'],
    ['2026.01', 'UI/UX team, Dundeun AI · Y-Startup Season 3', 'Y-Ventures'],
    ['2026.01', 'Keimyung University Winter Global Programme', 'Convergence & Open Sharing System for Immersive Media'],
    ['2025.12', 'Kyung Hee University Unity & Blender Programme', 'Convergence & Open Sharing System for Immersive Media'],
    ['2025.10–12', 'Superplay Supporters, Season 2', 'Superplay'],
    ['2025.12', 'Joint presentation of outstanding department work', '3D Motion Graphics'],
    ['2025.06', 'Joint presentation of outstanding department work', 'Immersive Media Basics · Video Basics'],
    ['2025', 'GTQ Photoshop & Illustrator, Level 1', 'Korea Productivity Center'],
  ];
  const awardCopy = {
    MATMI: ['2026 Global Start-up Design Thinking Hackathon', 'MATMI', 'Grand Award', 'Chosun Edu article'],
    Neuroscape: null,
    BioAx: ['Jeju Bio AX Hackathon', 'Yeongyeol', 'Excellence Award', 'Event announcement'],
    TeamPL: ['“Let’s Go!” COSS Startup Competition', 'TeamPL!', 'Excellence Award', 'Money Today article'],
    CITY: ['NextGen Startup Challenge', 'CITY', 'Third Prize', 'Project listing'],
    JalTayo: ['Dalant Startup Competition', 'JalTayo VR', 'Excellence Award', 'News article on the results'],
    Jeonger: ['Think City Hackathon 2026', 'Jeonger', 'Community Impact Award', 'Devpost project'],
    learncation: ['Jeju Value & Learncation Hackathon', 'Value Jeju, Together Jeju', 'Encouragement Award', 'Jeju press release'],
  };
  D.awards.forEach(a => {
    let copy = awardCopy[a.id];
    if (a.id === 'FlatDepth') copy = ['National Science Museum 2027 Special Exhibition “The Illusion of the Body, Unfamiliar Senses” · Experiential Media Call', 'Flat Depth', 'Selected work', 'National Science Museum selection announcement'];
    if (a.id === 'FEELD') copy = ['33rd Kaywon Arts Festival', 'FEELD', 'Outstanding Department Work', ''];
    if (a.id === 'MATMI' && a.title.includes('GLOBAL STARTUP COMPETITION')) copy =
      ['2026 Global Startup Competition', 'MATMI', 'Dean’s Award, Chung-Ang University College of Virtual Convergence', 'Chung-Ang University article'];
    if (a.id === 'Neuroscape') copy = a.title.includes('실감미디어 경진대회')
      ? ['2026 Immersive Media Competition', 'Neuroscape', 'Top Prize · National Research Foundation of Korea Chairperson’s Award', 'News article on the results']
      : a.title.includes('MAD STARS')
        ? ['MAD STARS IMMERSIVE MEDIA COMPETITION 2026', 'Neuroscape', 'GRAND PRIX', 'MAD STARS website']
        : ['2026 BCM Academy AI X Media Startup Project', 'Neuroscape', 'Creativity Award', 'BCM Academy post'];
    if (copy) [a.title, a.project, a.prize, a.sourceLabel] = copy;
    else if (!a.id) [a.title, a.project, a.prize, a.sourceLabel] =
      ['Korea Game Society × Nexon Games National Student Digital Art Competition', 'Texture of White', 'Special Selection', 'Award winners PDF'];
  });

  const metricCopy = {
    BioAx: {
      title: 'Data analysis and model performance',
      source: 'Presentation pp. 3, 10 · public tourism and certified-company data',
      groups: [
        ['Public-data analysis', 'Evidence for the problem', [
          ['Popular attractions with a bio-related point of interest within 3 km'],
          ['Lower median views of bio-related points of interest than top attractions', '52.5×'],
          ['Average share of new Visit Jeju content related to bio resources, 2016–2025'],
        ]],
        ['AI route recommendation model', 'CatBoost Regressor · random search · 10-fold cross-validation', [
          ['Recall@10 for the top ten recommended points of interest'],
        ]],
      ],
    },
    Neuroscape: {
      title: 'Validation results',
      source: 'Presentation p. 9 · interviews with teachers and education staff',
      groups: [
        ['Participants and problem intensity', 'Problem–customer fit validation', [
          ['Teachers', '20+'], ['Education staff', '5+'], ['Pain score — work stress and need for recovery'],
        ]],
        ['Response rates', 'As reported in the presentation', [
          ['Problem resonance', null, 'Lack of a restorative space at work'],
          ['Willingness to pay', null, 'Budget or adoption potential'],
          ['Early adopters', null, 'Interest in an early trial'],
        ]],
      ],
    },
    dndn: {
      title: 'Six-week field test',
      source: 'Presentation pp. 8–10 · team validation',
      groups: [
        ['Middle-aged user survey', 'Google Forms survey, 50 respondents', [
          ['Need an integrated AI tool'], ['Willing to pay'], ['Have considered a side business'], ['Find AI hard to use'],
        ]],
        ['YouTube channel proof of concept', 'Channel launched and videos made with Dundeun AI over five days', [
          ['Views within five days', '10,000+'], ['Time to make one video', 'Under 10 min'],
        ]],
        ['In-person workshop', 'Participants from partner Middle-aged YouTube School', [
          ['Time until all seats were filled', '24 hours'], ['Time to publish a participant video', '1 hour'],
        ]],
      ],
    },
    CITY: {
      title: 'Resident validation',
      source: 'Presentation pp. 3, 31',
      groups: [
        ['Evidence for the problem', 'Citizen survey cited in the presentation', [
          ['Citizens who felt public agencies did not value their opinions'],
        ]],
        ['Response to the concept', '18 residents · short interviews after a concept explanation', [
          ['Positive', null, 'Transparent progress and incentives to participate'],
          ['Neutral', null, 'Questions about staffing, continuity and incentives'],
          ['Negative', null, 'Concerns about vote manipulation, privacy and fatigue'],
        ]],
      ],
    },
  };
  for (const p of D.projects) {
    const copy = metricCopy[p.id];
    if (!copy || !p.metrics) continue;
    p.metrics.title = copy.title;
    p.metrics.source = copy.source;
    p.metrics.groups.forEach((g, gi) => {
      const [label, sample, items] = copy.groups[gi];
      g.label = label; g.sample = sample;
      g.items.forEach((item, ii) => {
        const [itemLabel, value, sub] = items[ii];
        item.label = itemLabel;
        if (value) item.value = value;
        if (sub) item.sub = sub;
      });
    });
  }
})();
