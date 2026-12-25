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

  document.documentElement.lang = 'en';
  const D = window.PORTFOLIO;
  const P = (title, context, lead, problem, solution, result, role) => ({
    title, context, lead, role,
    caseStudy: {
      problem: { summary: problem[0], body: [problem[1]] },
      solution: { summary: solution[0], body: [solution[1]] },
      result: { summary: result[0], body: [result[1]] },
    },
  });
  const projects = {
    FEELD: P(
      'FEELD', 'Capstone project · interactive media art',
      'An interactive artwork made from six forests we visited, captured in 360 degrees, scanned, and recorded. Touching real natural materials awakens a colourless forest while sound responds to the visitor’s hand position.',
      ['Feel, fill, and explore the forest', 'FEELD brings FEEL, FILL, and FIELD together: visitors feel natural materials, fill a forest with colour, and explore it at their own pace. Their touch changes the digital landscape rather than merely observing it.'],
      ['Six recorded forests connected through touch', 'Our team visited six forests and combined 360-degree captures and scans with Gaussian Splatting to reconstruct the real locations. We used sounds recorded on site as the background. Placing a hand on the tactile station enters a colourless forest; touching moss and bark gradually restores its colour. Leap Motion tracks the hand, Pure Data changes the recorded sound in real time according to hand position, and Unity controls the visual response. When the colour gauge reaches 100%, the visitor closes a fist around a stone to move to the next forest. The next Gaussian Splatting scene is baked in advance to reduce transition latency.'],
      ['Six forests to explore at your own pace', 'Visitors can stay with each forest and end the experience when they choose; there is no fixed playtime. Field recordings, physical textures, responsive colour and sound, and the stone gesture form one continuous journey.'],
      'Tech lead · Unity interaction and Gaussian Splatting visual development'
    ),
    OURNAMENTS: P(
      'OURNAMENTS', 'Interactive Christmas media art',
      'Visitors draw ornaments on their own phones and hang them together on one tree on the wall. Light raised by one person never reaches the star; it only lights when several people press together.',
      ['Waiting for the same scene in front of one TV', 'Every Christmas in childhood, TV showed animations unlike those of other days. The plots are forgotten, but the feeling of waiting for Christmas in front of a snowy village and a soft, grainy picture remains. The work began with that memory. What we wanted to bring back was not only the old image but the way it was watched. People once gathered in front of one screen and waited for the next scene; now, even in the same room, each person looks at their own. We asked how we might look at one landscape together today.'],
      ['From a personal screen to a shared one', 'The experience starts on a visitor’s phone. A QR code opens a drawing page with no sign-up, and a tap on the tree hangs the ornament there. On the wall, the visitor’s own gnome throws it into place, so visitors look up to find it. Each ornament rings as a bell: its shape sets the timbre and its height sets the pitch. Ringing someone else’s ornament sends them a greeting, and a reply joins the two with a thread of light. Wishes float in the sky until Santa collects them. About once a minute, bells call everyone to press and hold together. One person’s light does not reach the star; it lights when at least half of those present hold on, and then returns the light to their ornaments.'],
      ['A Christmas to watch and wait for together', 'We completed a work in which phone screens, wall visuals and sound run as one. As children we watched Christmas on TV; here, people build that landscape together from their own memories and wishes. The wall film and stills on this page show the working piece with simulated visitors. The cover places the wall image in an LED wall mockup and is not a photograph of an exhibition.'],
      'Team project · concept and overall production'
    ),
    FlatDepth: P(
      'Flat Depth', 'Interactive projection mapping demo',
      'A proposed four-surface projection space where flat walls and a floor appear to have depth from the viewer’s position. A spatial simulation and two demo films show the transition from an everyday room to a neon grid and test how perspective changes with head position.',
      ['Where vision and touch disagree', 'Flat Depth asks whether what we see is the whole space. A room appears to extend beyond flat walls, even after a visitor touches and confirms their physical surface. The difference between the optical illusion and the real space is the work’s central experience.'],
      ['A room that becomes a grid', 'The proposed interaction begins with a hand cue on the front wall, transforming an ordinary room through a white grid into a green neon space. Wall and floor responses are planned as further interactions. The one-take film follows this sequence, while a separate technical demo tests perspective changes with head position across the walls and floor. Both films show simulations, not footage of a completed installation.'],
      ['Spatial simulation and two demo films', 'The team produced spatial images, a one-take experience demo and a head-position perspective study. Flat Depth was selected for the National Science Museum’s experiential media call for its 2027 special exhibition, “The Illusion of the Body, Unfamiliar Senses.” Physical depth-camera and lidar integration, followed by calibration of four projectors on site, remain planned next steps.'],
      'Team project · co-planning, demo video production and installation planning'
    ),
    Seungmu: {
      title: 'Seungmu',
      context: '2026 HCF Media Art Show',
      lead: 'A media art performance created with a team for the 2026 HCF Media Art Show. Two dancers perform Seungmu, a dance that prays for the peace of the departed, alongside stage visuals.',
      role: 'Team member',
      sections: [
        { label: 'Performance', body: 'The video sequence and its transitions were designed around the two dancers’ paths, the drum at the centre of the stage and the rhythm of the performance. Movement and imagery together convey Seungmu’s wish for the peace of the departed.' },
        { label: 'Visual sequence', body: 'The film opens with a night view of Yongjusa Temple, one of Hwaseong’s Eight Scenic Views and the setting of Jo Ji-hun’s poem “Seungmu,” and closes there in daylight. Monochrome ink scenes give way to the colours of dancheong, the traditional five colours and saekdong stripes before returning to colourless ink. The shift between black and white and vivid colour marks the boundary between death and life.' },
      ],
    },
    AllAllowed: {
      title: 'All Allowed',
      context: '2026 HCF Media Art Show · video-based media art',
      lead: 'All Allowed portrays people who gradually hand over judgement and choice to AI until they begin to move like machines.',
      role: 'Visual concept and TouchDesigner production',
      sections: [
        { label: 'About the work', body: 'A small permission becomes a habit of dependence. Rather than depicting AI itself, the work looks at what happens when people let go of their own capacity to think and choose. What, and how much, have we allowed?' },
        { label: 'Figures on screen', body: 'Human-shaped figures walk in one direction, fall, push against an invisible wall and hang from lines. Their smooth surfaces and repeated gestures suggest a loss of autonomy and individuality.' },
        { label: 'Final scene', body: 'Seen from above, the synchronized crowd forms one enormous human figure. A red glow near its heart suggests that feeling and humanity still remain within the mechanical movement.' },
      ],
    },
    XMF2026: P(
      'XMF 2026 — Korean artist stage visuals', 'XMF FESTIVAL · live stage visuals',
      'At XMF 2026 I led the stage visuals for five Korean acts — Younha, LUCY, HI-FI UN!CORN, HRTZWAV and THE FIX — and produced sound-interactive visuals for each song. The work is organised by artist, with on-site footage, stage-preview mock-ups and audio-reactive videos.',
      ['Five acts, a different screen for every song', 'The festival brought together five artists with different genres and moods. Each song needed its own colour and imagery, and every scene had to read clearly on a wide LED stage and from the audience.'],
      ['A visual direction per artist, driven by sound', 'I set a visual direction for each artist first, then built song-specific scenes as audio-reactive visuals in TouchDesigner and checked them in stage previews showing the full stage and individual screens.'],
      ['Five artists on stage', 'Choose an artist below to watch footage from the show and see the screen studies made for each song.'],
      'Visual lead for Korean artists · sound-interactive visual production'
    ),
    MATMI: P(
      'MATMI', '2026 Global Start-up Design Thinking Hackathon · Team 13 Hexagon',
      'MATMI helps travellers understand unfamiliar food before ordering. A menu scan leads to a 3D food preview, taste and texture details, ingredient warnings and a personal Taste Match score.',
      ['A translated name does not explain a meal', 'Travellers still need to search for photos, ingredients and reviews after translating a menu item.'],
      ['Scan, explore and compare', 'The team built a responsive web MVP with menu OCR, five 3D food models, preference matching and a community view. A separate Unity XR prototype explored a wearable interface.'],
      ['Working MVP and Grand Award', 'The end-to-end flow was deployed during the four-day hackathon and received the Grand Award. In November 2026 the catalogue grew to 60 dishes from Korea, Vietnam, Thailand, Indonesia and Hungary, menu OCR gained Wikidata aliases and typo-tolerant matching (recognition on our menu test rose from 9% to 100%), and a sample-menu demo that needs no camera was added. In December the interface was redesigned. It keeps the MATMI logo, blue and lime palette and “familiar food” comparisons; after comparing two Figma proposals I removed every black outline in favour of white surfaces and soft shadows, used the bowl from the MATMI logo as the central graphic, turned the home screen into a dish carousel and moved the main actions into one black button at the bottom. The proposals and code changes were made with Claude Code: I set the references and direction and pointed out what to change, and the agent revised the Figma frames and code, then captured phone and desktop screens for review. Before release the sample menu to Food Lens and back flow was re-checked with an automated test.'],
      'Service planning, UX/UI design, web MVP development and Unity XR prototyping'
    ),
    TimeOfExtinction: P(
      'Jambinai — Time of Extinction', 'KALEIDOSCOPE · live audiovisual performance',
      'An audiovisual work made for Jambinai’s performance Time of Extinction. Visual motion extends the density and emotional arc of the music across the stage.',
      ['Make sound visible at stage scale', 'The piece needed to carry the music’s intensity and changing emotion on a large LED screen.'],
      ['Real-time visuals in TouchDesigner', 'Ink-like forms spread and collide as the palette moves from icy cyan through red and pink, then returns to cyan. The changing colour and density follow the music and stage atmosphere.'],
      ['Presented during the live performance', 'The visuals were shown on the LED screen as part of Jambinai’s stage production.'],
      'Audiovisual concept, production and live visuals'
    ),
    SilgamSujevi: P(
      'Silgam Sujebi', '2026 SUMMER WEEK AI+XR Competition',
      'A Unity 6 experience that recreates the memory of skipping stones on a Jeju beach. MediaPipe tracks an arm gesture so visitors can throw a virtual stone with their bodies.',
      ['Turn a remembered scene into an embodied experience', 'A conventional screen could show the beach but could not reproduce the physical feeling of throwing a stone.'],
      ['Gesture-controlled play', 'The prototype combines webcam motion tracking, a real-time 3D environment and an intuitive throwing gesture.'],
      ['Interactive game prototype', 'A working camera-based prototype connects the player’s movement to the virtual stone and water.'],
      'Concept, character assets and Unity game development'
    ),
    GetTheOceanSummerReady: P(
      'Get The Ocean Summer Ready', 'MAD STARS Young Stars Competition',
      'A campaign that asks whether the ocean is ready for summer too. It turns exercise and walking into repeatable everyday actions for marine protection.',
      ['Summer preparation overlooks the sea', 'People prepare themselves for summer, while the environmental cost to the coast can feel distant and overwhelming.'],
      ['WALKOUT: move for the ocean', 'The campaign reframes familiar movement as an accessible invitation to act for the marine environment.'],
      ['Campaign concept and presentation', 'The idea was developed into a visual board and film for the Young Stars competition.'],
      'Campaign strategy, concept and visual boards'
    ),
    BioAx: P(
      'Yeongyeol', 'Jeju Bio AX Hackathon',
      'A travel service that connects scattered Jeju bio-related places and activities into a personal route. It uses location, time and interests to suggest experiences around citrus, camellia, lava seawater and local food.',
      ['Valuable places remain disconnected', 'Bio-related places already exist across Jeju, but visitors rarely discover them as one coherent travel experience.'],
      ['Personalised routes through local resources', 'The mobile service links places and activities into itineraries tailored to a visitor’s context and interests.'],
      ['Mobile MVP and Excellence Award', 'The team completed a mobile service MVP and won an Excellence Award at the hackathon.'],
      'Project planning and front-end design'
    ),
    Neuroscape: P(
      'Neuroscape', '2026 BCM Academy AI X Media Startup Project',
      'An EEG-driven VR meditation experience designed around teachers’ short breaks. Live brainwave changes shape the motion and form of a personal immersive environment.',
      ['A break is not always restorative', 'Teachers may have short gaps in the day without a quiet space or an effective way to recover.'],
      ['A ten-minute responsive VR experience', 'VR reduces outside stimuli while EEG input drives generative media art for a different experience each time.'],
      ['EEG and VR MVP, top prize', 'The team built an EEG and VR recovery-content MVP and won a top prize at the 2026 Immersive Media Competition, awarded by the National Research Foundation of Korea.'],
      'Concept and interactive content development'
    ),
    BeyondTheCenter: P(
      'Beyond the Center', '2nd Immersive Exhibition',
      'An immersive media-art work about people and AI forming a shared ecosystem. A single point grows into synapses, urban networks and cosmic structures across a three-sided projection space.',
      ['Visualising a changing relationship with AI', 'The work asks how to show AI as something woven into daily life rather than a tool outside it.'],
      ['From a point to a universe', 'A four-part visual sequence expands small traces of behaviour into connected systems and then returns to its point of origin.'],
      ['Three-sided immersive installation', 'The sequence was completed as projection content for an exhibition environment.'],
      'Projection mapping and media-art production'
    ),
    XrStudio: P(
      'Orbit of Ruin', 'XR Studio Showcase',
      'A media-art interpretation of lust, violence and betrayal from Dante’s Divine Comedy. The three circles become stages in the collapse of a relationship.',
      ['Connect three circles into one story', 'The challenge was to make separate scenes feel like a continuous emotional progression.'],
      ['A three-act real-time visual system', 'Rising tension, recurring red eyes and changing graphic forms link desire to violence and betrayal.'],
      ['A completed real-time artwork', 'The final piece presents a cycle of emotional collapse through live media-art visuals.'],
      'Media-art concept and production'
    ),
    Invader: (() => {
      const copy = P(
        'Invader', 'Unity Programming',
        'A 3D arcade shooter that puts a monkey with bananas against drones. It explores Unity components, collisions, prefab spawning and game-state management in a complete play loop.',
        ['Make learned Unity systems work together', 'The project needed to become a coherent game rather than a collection of isolated programming exercises.'],
        ['A compact 90-second shooter', 'C# components structure movement, attacks, enemies and progression across three stages.'],
        ['Complete game loop', 'The finished game was selected as an outstanding department project for a joint presentation.'],
        'Game concept and Unity development'
      );
      copy.caseStudy.result.body.push(
        'In December 2026 I redesigned the UI and put it into the Unity project. The rules and characters stayed the same. The old screen showed only the score and the time. Every drone in a stage has to be hit before the next one starts, and bananas can clear bullets, but the game never said so. The new UI explains the rule in one line at the start of each stage and draws an aiming line just before a drone fires. I also added pause and settings, and the result screen now shows how long the player lasted and the best score.',
        'The buttons and pop-ups are pixel art based on the soil and grass of the game’s ground, and the titles are built from voxels like the characters. The graphics and scripts of the new UI were made together with AI (Claude). The game’s background is the American Forest asset from the Unity Asset Store.'
      );
      return copy;
    })(),
    JalTayo: P(
      'JalTayo VR', 'Dalant Startup Competition',
      'An educational VR experience that lets children practise using a bus safely. They wait, board, tap a transit card, press the stop bell and get off inside a virtual environment.',
      ['Safety lessons need practice', 'Watching instructions alone does not help inexperienced children remember the order of a bus journey.'],
      ['Learn by doing in VR', 'The experience follows the real sequence of a bus trip and lets children repeat each action. The November 2026 development build adds a two-bus mission with a transfer, a look-alike bus for checking route numbers, a priority-seat quiz, a crosswalk with a pedestrian signal, a minimap, and comfort settings for seated or shorter children.'],
      ['A full bus-ride learning experience', 'The prototype covers the journey from waiting at the stop to leaving the bus safely, and the startup plan built on it won the Excellence Award at the Dalant Startup Competition. The current build ends with a bus-licence stamp board that shows which of nine actions the child managed alone. In December 2026 the street outside school, the buses, the people and the guide cards were all given a new look. The full run of this build was recorded on film and in images.'],
      'Concept and VR development'
    ),
    PiratesStorm: (() => {
      const copy = P(
        'Pirates Storm', 'Unity Programming',
        'A vertical 2D shooter in which a pirate ship breaks through a fleet, collects coins and defeats a boss. It is built on a free template from the Unity Asset Store, with a boss battle and a treasure chest added.',
        ['Give the shooter somewhere to go', 'This game was made in a Unity programming class, starting from Space Shooter Template FREE, a free template on the Unity Asset Store. Ship movement, auto-fire, the four weapon levels, timed enemy waves on curved paths and the repeating background are part of the template.'],
        ['A pirate voyage that ends with a treasure chest', 'The space battle became a pirate voyage, and the timing, number and speed of the enemies were set again. After 60 seconds against the fleet a boss appears, and when it is destroyed a treasure chest comes down. Touching the chest leads to the success screen.'],
        ['A game that runs from start to finish', 'The finished game goes from the start screen through the battles and the boss to a success or game-over screen. It was selected as an outstanding department project for a joint presentation.'],
        'Game concept, boss battle and treasure chest, UI redesign'
      );
      copy.caseStudy.problem.body.push('The template has no way to win, so the game does not end even when every enemy is gone. The task was to add a clear goal and a winning condition, so the player has a reason to keep moving forward.');
      copy.caseStudy.solution.body.push('The ship sinks after three hits and cannot be hurt for two seconds after each one. Sinking an enemy adds to the score and sometimes drops a coin. The start screen has a how-to-play window, and the game-over screen shows the score and a restart button.');
      copy.caseStudy.solution.points = [
        { label: 'Boss · Enemy.cs', body: 'A value that marks the boss was added to the template’s enemy script. The boss has 60 health and keeps circling a set path while firing. When it is destroyed, a treasure chest appears above it.' },
        { label: 'Treasure chest · TreasureChest.cs', body: 'The chest drifts down slowly. When the ship touches it, the success screen loads, and repeated contact is handled only once.' },
        { label: 'Overlapping background', body: 'During testing the background broke up or overlapped. Logging its coordinates showed that the scale of the parent object was shifting its position, and I fixed it.' },
      ];
      copy.caseStudy.result.body.push(
        'In December 2026 I redesigned the UI and put it into the Unity project. The old screen did not show the boss’s health or the cannon level, and because enemies kept coming after the boss was beaten, it was hard to tell whether the game had ended. The new UI shows the time left until the boss, the boss’s health and the cannon level, and a note beside the treasure chest tells the player to collect it. The pop-ups and result screens were also remade.',
        'The graphics and scripts of the new UI were made together with AI (Claude). Some of the boss, enemy ship and background pictures in the game were made with an image-generation AI.'
      );
      return copy;
    })(),
    Dolbom: (() => {
      const copy = P(
        'Caring for Carers', 'World Human Bridge, young-carer campaign',
        'A campaign site by World Human Bridge that introduces children, teenagers and young adults who care for their families and connects visitors to donation. I reworked the flow so that scattered information follows one person’s day, and built a web prototype that shows that day inside a 3D house.',
        ['A donate button before the reason to donate', 'A finished draft already existed when the team was asked to improve its UX. The content had to stay, and the reality of being held at home had to come across more vividly. In the draft, the donate button came before any explanation. The definition, statistics and spending comparison sat apart and never joined into one person’s day. All three stories appeared at once, so readers had to finish long texts to tell them apart. The reason to donate, the amounts and how the money is used came late, after the messages of support.'],
        ['A day at home and a reordered flow', 'Visitors now learn the problem, see the day, hear the stories, and then donate. The button on the first screen stayed for people ready to donate right away.'],
        ['A public campaign site and handoff materials', 'The team organised desktop and mobile screens, components, transitions, button states and pop-ups in Figma and handed them over with the web prototype. Separate developers built the live service from them, and it opened in December 2026. Making the day scene four times taught me that it reads better when information is taken away than when it is added.'],
        'Problem analysis, user flow, web prototype, 3D scene and motion tuning, Figma handoff'
      );
      copy.caseStudy.solution.points = [
        { label: 'A day in 3D', body: 'Scrolling moves a day through the house. The carer goes between the bedside, kitchen and front door until night, and time for themselves is put off.' },
        { label: 'Two receipts', body: 'Example spending by two people of the same age is set side by side as receipts.' },
        { label: 'One story at a time', body: 'The three stories are read one person per screen.' },
        { label: 'Closer to taking part', body: 'Donate buttons sit between the stories, and donation and its uses moved ahead of the messages. A message starts with one line, and consent is asked for in a pop-up.' },
      ];
      return copy;
    })(),
    TeamPL: P(
      'TeamPL!', '3rd COSS Startup Competition',
      'An AI-based collaboration platform for university group work. It helps absent members recover the context behind a meeting, not just its minutes.',
      ['Minutes miss the reasons behind decisions', 'Schedules and part-time jobs prevent every member from attending every group meeting.'],
      ['Restore the flow of a discussion', 'Four core functions and six MVP screens were designed around meeting context, decisions and task coordination. After the competition, the website and demo were redesigned in one visual language, and the demo was rebuilt as a single journey that brings an absent member back into the team’s flow on desktop and mobile.'],
      ['Excellence Award and a live demo', 'The concept was developed into a presentation-ready MVP and won an Excellence Award. The redesigned website and interactive demo are public, and the demo can be tried directly on this page.'],
      'Service planning, presentation design, website and demo redesign'
    ),
    dndn: P(
      'Dundeun AI', 'Y-Startup',
      'An AI-assisted service designed to make short-form content creation and publishing easier for people with little production experience, while exploring new ways to earn from their work.',
      ['A high barrier to making short videos', 'Many middle-aged users are interested in content creation but find existing production tools difficult.'],
      ['A simpler AI-assisted workflow', 'The service guides users through making and uploading short videos in a small number of steps.'],
      ['Six-week proof of concept', 'The team surveyed 50 people and tested a channel that passed 10,000 views within five days.'],
      'UI/UX planning and design'
    ),
    CITY: P(
      'CITY: Civic Innovation Through You', 'NextGen Startup Challenge',
      'A civic participation platform for proposing, discussing and following up on urban issues. It aims to create a more useful dialogue between residents and public administration.',
      ['Civic feedback is often one-way', 'Conventional complaint channels rarely show how ideas develop or why a decision is made.'],
      ['Proposals, discussion and feedback', 'The concept brings resident ideas, community deliberation and administrative responses into one transparent flow. After the competition, the web prototype was rebuilt from scratch on an approved Figma design. Residents pass a three-step location check, submit ideas, join discussions and polls, and can always see whether their idea is submitted, in review or decided. In the city view, duplicate reports are merged into one theme as a priority signal, and a decision to adopt or hold an idea can only be published together with a reason. Badges reward taking part, while impact rank rises only when an idea is adopted. Because the project began with a US team, the prototype is English-first, with Korean available throughout.'],
      ['Resident response and third prize', 'In concept interviews, 61% of 18 residents responded positively; the project received third prize at NextGen. The rebuilt prototype is public and can be tried on this page, from both the resident side and the city side.'],
      'Service planning, UX/UI design and web prototype rebuild'
    ),
    Jeonger: P(
      'Jeonger', 'Think City 2026 Hackathon',
      'A community matching concept that connects older residents who need everyday help with neighbours who can provide it. It is rooted in jeong, the Korean idea of enduring human connection.',
      ['A gap in local elder support', 'An ageing population and more older people living alone create needs that formal services do not always meet.'],
      ['Neighbour-to-neighbour matching', 'The service model pairs practical help with opportunities for intergenerational contact. After the hackathon, the web prototype was rebuilt from scratch on an approved Figma design: an older resident asks for help by voice, the AI helper Jeongi separates what can be solved on the spot from what needs a person, and nearby neighbours are matched by skill and distance. Large type, identity checks and a shared calendar answer three gaps the team found in existing platforms: complex screens, weak trust, and one-off matching. Because the hackathon team spanned Korea and the US, the prototype is English-first, with Korean available everywhere in the site and app.'],
      ['Community Impact Award and a live prototype', 'The hackathon project received the Community Impact Award. The rebuilt prototype is public and can be tried on this page, from both the resident and the helper side.'],
      'Service concept, presentation design and web prototype rebuild'
    ),
    toss: P(
      'Toss Securities Ad', '3D Motion Graphics',
      'A 3D motion-graphics advertisement that expresses Toss Securities’ message of “investing for everyone” through an approachable mobile interface and financial imagery.',
      ['Translate accessibility into motion', 'The brand message needed to feel understandable and welcoming rather than technical.'],
      ['Interface and 3D graphics in one flow', 'Phone screens, graphs and objects move through a continuous visual sequence.'],
      ['Selected department work', 'The finished ad was chosen as an outstanding project for a joint presentation.'],
      'Concept, production and presentation'
    ),
    sds: P(
      'Student Life in Switzerland', 'Content Design',
      'A web-service concept for students living in Switzerland to find practical local information and share experiences with one another.',
      ['Scattered information and isolation', 'International students can struggle to find trustworthy everyday guidance and community support.'],
      ['One place for daily student life', 'The interface combines living information, language exchange, community and a marketplace.'],
      ['Integrated web UI', 'Four functions were brought together in one coherent user flow.'],
      'Service concept, web design and presentation'
    ),
    supporters: P(
      'Superplay Supporters, Season 2', 'Superplay',
      'Card-news posts and videos introducing esports and gaming-culture spaces. The work conveys the atmosphere, experiences and brand identity of places fans can visit.',
      ['Convey a place from a distance', 'Online audiences need more than a location listing to imagine the feel of a gaming venue.'],
      ['Stories tailored to each format', 'Two card-news posts and three videos use different rhythms to introduce the spaces.'],
      ['Five pieces of place-focused content', 'The series introduced gaming-culture venues through visual stories shared online.'],
      'Visit, concept and content production'
    ),
    learncation: P(
      'Value Jeju, Together Jeju', 'Jeju Value & Learncation Hackathon',
      'A participatory travel concept combining Jeju’s environmental challenges with local culture. Visitors experience conservation and community life as part of the same journey.',
      ['Tourism can damage what it celebrates', 'Growing visitor numbers put pressure on local environments and communities.'],
      ['Participatory, sustainable travel', 'The programme combines environmental action with cultural activities rather than treating them separately.'],
      ['ESG travel model and Encouragement Award', 'The concept was proposed at the hackathon and received an Encouragement Award.'],
      'Programme planning and presentation design'
    ),
    hana: P(
      'Fill The [ ], Feel My [ ]', '3rd Hana Card Plate Design Competition',
      'A Young Premium Card concept that lets people express their tastes and feelings through the design of the card itself.',
      ['A card as a medium for self-expression', 'The challenge was to move beyond a purely functional view of a payment card.'],
      ['Fill and Feel', 'The concept invites users to fill a blank with their preferences and show how they feel.'],
      ['Competition entry', 'The Young Premium Card concept was submitted to the Hana Card Plate Design Competition.'],
      'Concept and card design'
    ),
    climate: P(
      'Climate Card Ad', '3D Motion Graphics',
      'A motion-graphics advertisement for Seoul’s Climate Card, a public-transport pass intended to encourage greener travel.',
      ['Show the value beyond the physical card', 'The policy needed a memorable story that connected the card to everyday movement.'],
      ['A character-led transformation', 'The Haechi character leads a playful sequence in which the card transforms and moves.'],
      ['Completed motion advertisement', 'The finished film brings Haechi and the Climate Card together in one visual story.'],
      'Concept and motion production'
    ),
    naver: P(
      'Naver Map Ad', 'Video Production',
      'An advertisement combining live-action footage and 2D graphics to communicate Naver Map’s features through the experience of finding a destination.',
      ['Show more than navigation', 'The film needed to express the everyday value of a map service, not merely demonstrate route finding.'],
      ['Live action with graphic overlays', 'The concept “Moments for a Destination” places map graphics over filmed scenes.'],
      ['Selected department work', 'The ad was chosen as an outstanding project for a joint presentation.'],
      'Concept, filming and editing'
    ),
    dmd: P(
      'DMD, Like the Universe', 'Design Planning',
      'A motion film about the character of Digital Media Design students. Survey responses were interpreted through MBTI patterns and developed into a cosmic visual metaphor for a large LED display.',
      ['Express a department’s identity at scale', 'The project sought a visual form for the personalities and interests found in a student survey.'],
      ['From survey to space imagery', 'A doodle-wall survey informed an INTP-like profile that became the basis for the film’s universe motif.'],
      ['Completed LED-wall film', 'The final signage piece turns the department’s character into an animated cosmic story.'],
      'Concept and motion production'
    ),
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
    'Invader · 기존 게임 영상': 'Invader · Original game',
    'Invader · 새 UI 플레이 영상 (1분 6초, 무음)': 'Invader · New UI, gameplay film (1 min 6 sec, silent)',
    'Invader 새 UI · 타이틀': 'Invader, new UI · Title',
    'Invader 새 UI · 조작 방법': 'Invader, new UI · Controls',
    'Invader 새 UI · 1단계 안내': 'Invader, new UI · Stage 1 guide',
    'Invader 새 UI · 드론이 쏘기 직전의 조준선': 'Invader, new UI · Aiming line just before a drone fires',
    'Invader 새 UI · 일시정지': 'Invader, new UI · Pause',
    'Invader 새 UI · 마지막 10초': 'Invader, new UI · Last ten seconds',
    'Invader 새 UI · 실패': 'Invader, new UI · Failure',
    'Invader 새 UI · 성공': 'Invader, new UI · Success',
    'Invader 기존 화면 · 성공': 'Invader, original screen · Success',
    'Pirates Storm · 기존 게임 영상': 'Pirates Storm · Original game',
    'Pirates Storm · 새 UI 플레이 영상 (1분 8초, 무음)': 'Pirates Storm · New UI, gameplay film (1 min 8 sec, silent)',
    'Pirates Storm 새 UI · 타이틀': 'Pirates Storm, new UI · Title',
    'Pirates Storm 새 UI · 게임 방법': 'Pirates Storm, new UI · How to play',
    'Pirates Storm 새 UI · 전투': 'Pirates Storm, new UI · Battle',
    'Pirates Storm 새 UI · 보스 출현': 'Pirates Storm, new UI · Boss appears',
    'Pirates Storm 새 UI · 보물상자 안내': 'Pirates Storm, new UI · Treasure chest guide',
    'Pirates Storm 새 UI · 게임 오버': 'Pirates Storm, new UI · Game over',
    'Pirates Storm 새 UI · 보물 획득': 'Pirates Storm, new UI · Treasure collected',
    'Pirates Storm 기존 화면 · 성공': 'Pirates Storm, original screen · Success',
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
    p.caseStudy = copy.caseStudy;
    if (copy.sections) p.sections = copy.sections;
    if (p.retrospective) p.retrospective = retrospectives[p.id] || null;
    p.details = [
      { k: 'Project type', v: copy.context },
      { k: 'Role', v: copy.role },
      ...p.details.filter(d => ['사용 툴', '사용 도구', '사용 기술', '제작 도구'].includes(d.k)).map(d => ({ k: 'Tools & technology', v: d.v })),
      ...(p.id === 'MATMI' ? [{ k: 'Duration', v: 'Four days · 2026' }] : []),
      ...(p.id === 'Dolbom' ? [{ k: 'Team', v: 'FEELD team Itda, seven people (the live service was built by separate developers)' }, { k: 'Duration', v: 'From 25 November 2026, public in December' }] : []),
      ...(p.id === 'FlatDepth' ? [{ k: 'Status', v: 'Spatial simulation and technical demo · before physical installation' }] : []),
      ...(p.id === 'JalTayo' ? [{ k: 'Status', v: 'Development build in progress · December 2026' }] : []),
      ...(p.id === 'MATMI' ? [{ k: 'Update', v: 'November 2026: 60 dishes and sample-menu demo · December 2026: UI redesign' }] : []),
      ...(p.id === 'PiratesStorm' ? [{ k: 'Base template', v: 'Space Shooter Template FREE (Unity Asset Store)' }] : []),
      ...(['Invader', 'PiratesStorm'].includes(p.id) ? [{ k: 'Update', v: 'December 2026: UI redesign, made together with AI (Claude)' }] : []),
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
    '.about-labels .dim': 'Yebum Ko',
    '#about-h': 'I bring technology and art together to design for people.',
    '.about-body .sec-sub': 'I am drawn to interactions that pull people in, making them step closer, reach out and stay. I make screens and spaces respond to the signals people give off, from gestures and sound to brainwaves, and keep extending that work where technology and art meet. I test every piece on the screens and in the spaces where it will be shown.',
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
