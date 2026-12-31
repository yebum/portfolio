/* Portfolio content — edit freely. */
window.PORTFOLIO = {
  "projects": [
    {
      "id": "Chilya",
      "title": "칠야",
      "fullTitle": "칠야",
      "context": "PC 횡스크롤 액션 RPG",
      "year": "2026",
      "disciplines": [
        "xr"
      ],
      "awards": [],
      "cover": "Chilya-Title",
      "thumb": "Chilya-Laptop",
      "lead": "옻칠한 탈을 바꿔 쓰며 싸우는 PC 횡스크롤 액션 RPG. 게임 UI를 먼저 디자인했고, 지금은 Unity에서 실제로 할 수 있는 게임으로 만들고 있다.",
      "story": [
        {
          "title": "「승무」에서 이어진 소재",
          "body": [
            "무대 영상 「승무」를 작업하면서 한국 전통을 소재로 한 게임도 만들어 보고 싶었다. 그래서 탈과 나전칠기를 골랐다."
          ]
        },
        {
          "title": "탈을 바꿔 쓰는 싸움",
          "body": [
            "던전에 탈을 세 개까지 가지고 들어가 싸우는 도중에 바꿔 쓴다. Tab을 짧게 누르면 다음 탈로 바뀌고, 길게 누르면 시간이 느려지면서 직접 고를 수 있다. 탈을 바꾸면 기술 다섯 개와 필살기, 손에 든 무기가 같이 바뀐다.",
            "처용은 칼로 가까이에서 베고, 방상시는 방패로 막고, 각시는 부채로 멀리 있는 적을 맞힌다. 말뚝이, 취발이, 이매까지 여섯 개로 시작하고, 이무기를 쓰러뜨리면 일곱 번째 탈 귀면을 얻는다."
          ]
        },
        {
          "title": "안개 나루와 검은 못",
          "body": [
            "지금은 두 곳을 플레이할 수 있다. 안개 나루에서는 방 네 개를 지나며 도깨비 여덟을 상대한다. 어려움 난이도로 깨면 검은 못이 열리고 이무기가 나온다. 이무기의 공격은 종류마다 막거나 피하는 방법이 다르다."
          ],
          "points": [
            {
              "label": "꼬리 내려치기",
              "body": "방상시의 방패로 막는다. 막으면 무력화 게이지가 30% 줄어든다."
            },
            {
              "label": "물기",
              "body": "구르기로 피한다."
            },
            {
              "label": "물보라",
              "body": "각시의 원거리 공격으로 끊는다."
            },
            {
              "label": "무력화",
              "body": "게이지가 0이 되면 이무기가 8초 동안 쓰러지고 피해를 50% 더 받는다."
            }
          ]
        },
        {
          "title": "나전칠기에서 가져온 UI",
          "body": [
            "검은 옻칠 바탕에 자개를 박은 나전칠기를 레퍼런스로 정했다. 처음에는 버튼과 패널 테두리까지 자개로 둘렀는데 선택한 항목이 잘 보이지 않았다. 지금은 선택했을 때만 자개 점선이 나온다.",
            "적이 한꺼번에 여럿 나오면 누가 공격하려는지 놓치기 쉽다. 그래서 기술을 준비하는 적의 체력바 밑에 기술 이름을 띄웠다. 무력화 때는 공격을 몰아넣어야 해서 글자를 화면에서 가장 크게 놓았다. 전투 화면의 배치는 플레이어가 끌어서 옮길 수 있다."
          ]
        },
        {
          "title": "탈과 옷의 질감",
          "body": [
            "처음 만든 탈과 갑옷은 가까이에서 보면 새 플라스틱 같았다. 오래 쓴 옻칠처럼 보이게 깎은 면과 잔금, 벗겨진 칠을 넣고 윤기를 고르지 않게 바꿨다. 옷에는 천의 결과 주름을 넣었고, 흰 한삼은 몸의 움직임을 따라 흐른다.",
            "전투 동작은 손으로 자세를 잡아 만들었다가 공개된 동작 자료로 바꿨다. 창을 쓰는 탈은 두 손이 자루를 쥐도록 따로 맞췄다."
          ]
        },
        {
          "title": "새 기술마다 멈추던 화면",
          "body": [
            "게임을 처음 켰을 때는 새 기술이 나올 때마다 화면이 0.1초 안팎으로 멈췄다. 소리와 게임 코드, 셰이더를 처음 쓰는 순간에 불러오고 있었고, 그중 소리가 가장 오래 걸렸다.",
            "지금은 첫 화면이 나온 직후부터 셋을 미리 준비한다. RTX 4060 노트북에서 재 보니 가장 느린 프레임이 안개 나루에서는 150ms에서 17ms로, 이무기전에서는 100ms에서 17ms로 줄었다. 둘 다 60fps가 끊기지 않는 값이다."
          ]
        },
        {
          "title": "만드는 방법과 남은 일",
          "body": [
            "모델과 텍스처, 소리는 파이썬 스크립트로 만들었다. 스크립트와 게임 코드는 AI(Claude)와 함께 썼다.",
            "타이틀에서 이무기를 쓰러뜨리고 지도로 돌아오기까지 한 바퀴가 이어진다. 다음 지역인 상여 길은 아직 지도에만 있고, 난이도와 조작감, 소리는 더 맞춰야 한다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "Unity PC 게임"
        },
        {
          "k": "사용 툴",
          "v": "Unity 6 · C# · URP · Blender · Python"
        },
        {
          "k": "역할",
          "v": "게임 기획, UI 디자인, Unity 제작 (AI 협업)"
        },
        {
          "k": "진행 상태",
          "v": "제작 중 · 2026.12 이무기 토벌까지 플레이 가능"
        },
        {
          "k": "동작 자료",
          "v": "Quaternius Universal Animation Library 1, 2 (CC0) · Microsoft Rocketbox (MIT) · CMU Graphics Lab Motion Capture Database. The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217."
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/Chilya-Play-20261229.mp4",
            "label": "칠야 · 플레이 영상 (1분 11초, 무음)",
            "poster": "Chilya-Ferry"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "Chilya-Title",
            "label": "칠야 · 타이틀"
          },
          {
            "src": "Chilya-Masks",
            "label": "칠야 · 탈 일곱 개"
          },
          {
            "src": "Chilya-Ferry",
            "label": "칠야 · 안개 나루 전투"
          },
          {
            "src": "Chilya-Swap",
            "label": "칠야 · 이무기 앞에서 탈 고르기"
          },
          {
            "src": "Chilya-Guard",
            "label": "칠야 · 방상시로 꼬리 막기"
          },
          {
            "src": "Chilya-Break",
            "label": "칠야 · 이무기 무력화"
          },
          {
            "src": "Chilya-Map",
            "label": "칠야 · 지도"
          },
          {
            "src": "Chilya-Mask",
            "label": "칠야 · 탈 고르기와 교체 순서"
          },
          {
            "src": "Chilya-Craft",
            "label": "칠야 · 자개 세공"
          },
          {
            "src": "Chilya-Skill",
            "label": "칠야 · 기술"
          },
          {
            "src": "Chilya-HudEdit",
            "label": "칠야 · UI 편집"
          },
          {
            "src": "Chilya-NewMask",
            "label": "칠야 · 새 탈 귀면 획득"
          },
          {
            "src": "Chilya-Cheoyong",
            "label": "칠야 · 처용 모델"
          },
          {
            "src": "Chilya-Malttuk",
            "label": "칠야 · 말뚝이 모델"
          },
          {
            "src": "Chilya-Gaksi",
            "label": "칠야 · 각시 모델"
          }
        ],
        "links": []
      }
    },
    {
      "id": "Nokcheong",
      "title": "녹청",
      "fullTitle": "녹청",
      "context": "PC 3인칭 액션 RPG",
      "year": "2026",
      "disciplines": [
        "xr"
      ],
      "awards": [],
      "cover": "Nokcheong-Title",
      "thumb": "Nokcheong-Laptop",
      "lead": "쓰러뜨린 기사의 갑옷을 뜯어 입으면서 왕성까지 올라가는 PC 3인칭 액션 RPG. 게임 UI를 먼저 디자인했고, 지금은 Unity에서 실제로 할 수 있는 게임으로 만들고 있다.",
      "story": [
        {
          "title": "갑옷을 뜯어 입는 규칙",
          "body": [
            "적을 몰아붙이면 자세가 무너진다. 그때 뜯을 부위를 고르고 F를 누르고 있으면 이음매 세 곳이 하나씩 벌어진다. 도중에 맞으면 멈추지만 벌어진 이음매는 그대로 남아 이어서 뜯을 수 있다. 뜯어낸 부위는 E를 눌러 바로 입을 수 있고, 8초가 지나면 보관함으로 간다.",
            "부위를 잃은 적은 그 부위로 하던 공격을 못 한다. 성문지기의 팔을 하나 뜯으면 양손으로 종을 휘두르지 못하고, 투구를 뜯으면 들이받지 못한다."
          ]
        },
        {
          "title": "무거울수록 느려지는 구르기",
          "body": [
            "장비마다 무게가 있다. 한도의 30%까지는 구르기가 빠르고, 70%까지는 보통, 그보다 무거우면 느리다. 튼튼한 갑옷을 다 입으면 공격을 피하기 어려워진다.",
            "기술도 장비에 붙어 있다. 부위 하나를 바꾸면 하중과 구르기, 기술, 세트 효과가 함께 달라지기 때문에, 장착하기 전에 바뀌는 수치를 모두 보여 준다."
          ]
        },
        {
          "title": "황소 성문과 성문지기",
          "body": [
            "지금은 첫 구역인 황소 성문을 플레이할 수 있다. 돌다리에서 성문까지 병사 넷과 황소 기사를 지나면 종루 마당에서 보스 성문지기가 나온다. 지면 어떤 공격에 당했는지, 그 공격의 범위와 내 구르기 거리가 얼마였는지를 나란히 보여 준다. 갑옷 하나를 바꿔서 피할 수 있으면 그 장비를 알려 주고, 바꾼 채로 바로 다시 시작할 수 있다."
          ]
        },
        {
          "title": "녹슨 구리색과 먹선",
          "body": [
            "구리에 녹이 슨 색을 가운데 두었다. 라이엇 〈몰락한 왕〉 공식 사이트를 참고해 패널은 찢어진 종이, 버튼은 붓 자국으로 만들었다. 3D 화면에도 먹선과 먹 그늘을 넣어 UI와 그림체를 맞췄다.",
            "싸우는 동안 시선이 많이 움직이지 않도록 공격 경고는 적 옆에 띄우고, 내 생명력과 기술은 아래에 모았다."
          ]
        },
        {
          "title": "첫 전투의 끊김",
          "body": [
            "게임을 처음 켰을 때 전투가 시작되는 순간과 첫 기술을 쓰는 순간에 화면이 멈췄다. 처음 쓰는 파일을 싸우는 도중에 디스크에서 읽은 탓이었다. 첫 기술에서는 퍼지는 고리 효과 하나가 Unity 기본 도형을 그때 따로 불러오고 있었다.",
            "지금은 게임이 켜지는 동안 파일을 미리 읽고, 고리에 쓸 도형도 만들어 둔다. 첫 화면이 나오는 시간은 늘지 않았고, RTX 4060 노트북으로 45초 동안 싸웠을 때 가장 느린 프레임이 98ms에서 18ms로 줄었다."
          ]
        },
        {
          "title": "만드는 방법과 남은 일",
          "body": [
            "갑옷과 무대는 Blender에서 파이썬 스크립트로 만들었다. 갑옷이 부위별 조각으로 나뉘어 있어 적의 몸에서 떼어 주인공에게 붙일 수 있다. 전투 동작은 공개된 동작 자료를 갑옷 뼈대에 옮겼다. 스크립트와 게임 코드, 소리는 AI(Claude)와 함께 만들었다.",
            "등지기 탑, 지하 수로, 왕성은 아직 지도에만 있다. 난이도와 조작감, 소리는 더 맞춰야 한다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "Unity PC 게임"
        },
        {
          "k": "사용 툴",
          "v": "Unity 6 · C# · URP · Blender · Python"
        },
        {
          "k": "역할",
          "v": "게임 기획, UI 디자인, Unity 제작 (AI 협업)"
        },
        {
          "k": "진행 상태",
          "v": "제작 중 · 2026.12 성문지기 토벌까지 플레이 가능"
        },
        {
          "k": "동작 자료",
          "v": "Quaternius Universal Animation Library 1, 2 (CC0)"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/Nokcheong-Play-20261229b.mp4",
            "label": "녹청 · 플레이 영상 (1분 3초, 무음)",
            "poster": "Nokcheong-Fight"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "Nokcheong-Title",
            "label": "녹청 · 타이틀"
          },
          {
            "src": "Nokcheong-Fight",
            "label": "녹청 · 황소 기사와의 전투"
          },
          {
            "src": "Nokcheong-Choose",
            "label": "녹청 · 뜯을 부위 고르기"
          },
          {
            "src": "Nokcheong-Tear",
            "label": "녹청 · 이음매 벌리기"
          },
          {
            "src": "Nokcheong-Equip",
            "label": "녹청 · 뜯어낸 왼팔 장착"
          },
          {
            "src": "Nokcheong-Boss",
            "label": "녹청 · 성문지기"
          },
          {
            "src": "Nokcheong-Map",
            "label": "녹청 · 지도"
          },
          {
            "src": "Nokcheong-Gear",
            "label": "녹청 · 장비"
          },
          {
            "src": "Nokcheong-Skill",
            "label": "녹청 · 기술"
          },
          {
            "src": "Nokcheong-Forge",
            "label": "녹청 · 강화"
          },
          {
            "src": "Nokcheong-Bag",
            "label": "녹청 · 보관함"
          },
          {
            "src": "Nokcheong-Win",
            "label": "녹청 · 토벌 완료"
          },
          {
            "src": "Nokcheong-Dead",
            "label": "녹청 · 패배와 추천 장비"
          }
        ],
        "links": []
      }
    },
    {
      "id": "OURNAMENTS",
      "title": "OURNAMENTS",
      "fullTitle": "OURNAMENTS",
      "context": "크리스마스 인터랙티브 미디어아트",
      "year": "2026",
      "disciplines": ["media"],
      "awards": [],
      "cover": "OURNAMENTS-Star",
      "thumb": "OURNAMENTS-Hall",
      "lead": "관객이 각자의 휴대폰에서 그린 장식을 벽의 트리 하나에 함께 거는 인터랙티브 작품. 혼자 올린 빛은 별까지 닿지 않고, 여러 사람이 함께 눌러야 별이 켜진다.",
      "story": [
        {
          "title": "어린 시절의 크리스마스 TV",
          "body": [
            "어린 시절 크리스마스가 다가오면 TV에서 평소와 다른 애니메이션이 나왔다. 줄거리는 잊혔지만, 눈 쌓인 마을과 흐릿하고 거친 화면을 바라보며 크리스마스를 기다리던 감각은 남아 있다. 작업은 이 기억에서 시작했다.",
            "다시 가져오고 싶었던 것은 옛 이미지와 그 이미지를 보던 방식이다. 예전에는 여러 사람이 한 화면 앞에 모여 앉아 다음 장면을 기다렸다. 지금은 같은 공간에 있어도 각자의 화면을 본다. 오늘날 우리는 어떻게 하나의 풍경을 함께 바라볼 수 있을지를 물었다."
          ]
        },
        {
          "title": "휴대폰에서 벽의 트리로",
          "body": [
            "체험은 관객의 휴대폰에서 시작한다. QR을 찍으면 가입 없이 바로 장식을 그릴 수 있고, 트리를 누르면 그 자리에 걸린다. 벽에서는 관객마다 하나씩 배정된 노움이 장식을 던져 건다. 관객은 자기 장식을 찾으려고 고개를 들어 벽을 보게 된다.",
            "장식은 종이 되어 울린다. 그림의 모양이 음색을, 걸린 높이가 음높이를 정한다. 다른 사람의 장식을 울리면 그 사람에게 인사가 가고, 답이 오면 두 장식이 빛의 실로 이어진다. 하늘에 띄운 소원은 산타가 지나가며 거두어 간다."
          ]
        },
        {
          "title": "함께 눌러야 켜지는 별",
          "body": [
            "약 1분마다 종이 사람들을 부른다. 함께 누르고 있으면 빛이 트리를 타고 오른다. 혼자서는 별에 닿지 않고, 함께 있는 사람의 절반 이상이 누르면 별이 켜진다. 별은 그 빛을 누른 사람들의 장식에 돌려준다.",
            "한 사람의 힘으로는 끝나지 않는 장면을 두어 서로를 기다리는 시간을 만들었다. 어린 시절에는 TV 속 크리스마스를 바라보았다면, 이제는 각자의 기억과 소망을 담아 그 풍경을 함께 만든다."
          ]
        },
        {
          "title": "입자로 그린 마을",
          "body": [
            "눈 덮인 마을과 트리, 노움은 빛나는 입자로 그려 흐릿하고 거친 옛 TV 화면의 질감을 떠올리게 했다. 휴대폰 화면과 벽 영상, 소리는 한 흐름으로 움직인다.",
            "이 페이지의 벽 영상과 이미지는 프로그램으로 만든 시험 관객이 참여한 실제 작동 화면이다. 대표 이미지는 벽 화면을 LED 월 목업에 합성한 것이며 전시 현장 사진이 아니다."
          ]
        }
      ],
      "details": [
        { "k": "프로젝트 유형", "v": "인터랙티브 미디어아트 · LED 월" },
        { "k": "제작", "v": "팀 공동 작업" },
        { "k": "역할", "v": "기획 · 제작 전반" },
        { "k": "제작 도구", "v": "TouchDesigner · GLSL · Python · JavaScript" },
        { "k": "참여 방식", "v": "개인 휴대폰 · 가입 없음" }
      ],
      "media": {
        "films": [
          { "kind": "local", "src": "assets/video/OURNAMENTS-Wall.mp4", "label": "OURNAMENTS · 벽 화면 한 바퀴 (1분 2초, 무음)", "poster": "OURNAMENTS-Star" }
        ],
        "decks": [],
        "images": [
          { "src": "OURNAMENTS-Star", "label": "OURNAMENTS · 함께 눌러 별이 켜진 순간" },
          { "src": "OURNAMENTS-Phone", "label": "OURNAMENTS · 휴대폰 화면 (그리기, 걸기, 걸린 뒤, 소원)" },
          { "src": "OURNAMENTS-Throw", "label": "OURNAMENTS · 노움이 장식을 던져 거는 장면" },
          { "src": "OURNAMENTS-Together", "label": "OURNAMENTS · 여러 사람의 빛이 트리를 오르는 장면" },
          { "src": "OURNAMENTS-Santa", "label": "OURNAMENTS · 소원을 거두어 가는 산타" },
          { "src": "OURNAMENTS-Hall", "label": "OURNAMENTS · LED 월 설치 목업" }
        ],
        "links": []
      }
    },
    {
      "id": "FlatDepth",
      "title": "Flat Depth",
      "fullTitle": "Flat Depth",
      "context": "인터랙티브 프로젝션 매핑 데모",
      "year": "2026",
      "disciplines": ["media"],
      "awards": ["국립중앙과학관 특별전 체험형 미디어 공모 선정"],
      "cover": "FlatDepth-Cover",
      "lead": "평평한 벽과 바닥이 관객의 시점에서 깊이 있는 공간처럼 보이도록 구상한 4면 프로젝션 작품. 일상의 방이 네온 그리드로 바뀌는 공간 시뮬레이션과 시점 변화 기술 데모를 제작했다.",
      "story": [
        {
          "title": "만져도 사라지지 않는 깊이",
          "body": [
            "Flat Depth는 ‘우리가 보는 것이 정말 전부일까?’라는 질문에서 출발했다. 세 벽과 바닥은 평평하지만, 한 사람의 시점에 맞춰 영상을 투사하면 그 너머에 방과 복도가 이어지는 것처럼 보인다. 벽을 직접 만져 평면임을 확인해도 깊이는 그대로 보인다. 눈과 손의 판단이 어긋나는 이 순간이 작품의 중심이다."
          ]
        },
        {
          "title": "방에서 그리드로 바뀌는 순서",
          "body": [
            "정면 벽의 손 모양 표시를 누르면 일상의 방이 흰 격자를 거쳐 초록 네온 그리드 공간으로 바뀐다. 옆벽을 만지면 벽면이 밀리거나 울렁이는 듯 반응하고, 걸으면 앞쪽 바닥 블록이 내려가는 것처럼 보이도록 계획했다. 실제 벽과 바닥의 높이는 변하지 않는다."
          ]
        },
        {
          "title": "두 편의 데모",
          "body": [
            "원테이크 데모는 방에서 그리드 공간으로 갔다가 다시 돌아오는 체험 순서를 한 번에 보여준다. 기술 데모에서는 머리 위치에 따라 투영 시점이 달라질 때 벽과 바닥의 원근이 어떻게 이어지는지 확인했다. 두 영상과 공간 이미지는 실제 전시장 촬영이 아닌 시뮬레이션 결과물이다."
          ]
        },
        {
          "title": "공모 선정과 남은 제작",
          "body": [
            "국립중앙과학관 2027년 특별전 《몸의 착각, 낯선 감각》 체험형 미디어 공모에 선정됐다. 깊이 카메라와 라이다 연동, 프로젝터 4대의 현장 보정은 다음 제작 단계로 계획되어 있다. 팀의 공동 작업으로, 고예범은 기획과 영상 제작, 설치 계획에 참여했다."
          ]
        }
      ],
      "details": [
        { "k": "프로젝트 유형", "v": "프로젝션 매핑 제안 · 공간 시뮬레이션" },
        { "k": "제작", "v": "팀 공동 작업" },
        { "k": "역할", "v": "공동 기획 · 데모 영상 제작 · 설치 계획" },
        { "k": "제작 도구", "v": "TouchDesigner · Blender" },
        { "k": "진행 상태", "v": "시뮬레이션 및 기술 데모 · 현장 설치 전" }
      ],
      "media": {
        "films": [
          { "kind": "local", "src": "assets/video/FlatDepth-OneTake.mp4", "label": "Flat Depth · 원테이크 공간 데모 (1분 42초)", "poster": "FlatDepth-Room" },
          { "kind": "local", "src": "assets/video/FlatDepth-HeadTracking.mp4", "label": "Flat Depth · 시점 추적 기술 데모 (54초)", "poster": "FlatDepth-Grid" }
        ],
        "decks": [],
        "images": [
          { "src": "FlatDepth-Cover", "label": "Flat Depth · 전시 공간 시뮬레이션" },
          { "src": "FlatDepth-Room", "label": "Flat Depth · 일상의 방 시뮬레이션" },
          { "src": "FlatDepth-Touch", "label": "Flat Depth · 손 입력 장면 시뮬레이션" },
          { "src": "FlatDepth-Transition", "label": "Flat Depth · 공간 전환 시뮬레이션" },
          { "src": "FlatDepth-Grid", "label": "Flat Depth · 네온 그리드 공간 시뮬레이션" },
          { "src": "FlatDepth-Floor", "label": "Flat Depth · 바닥 깊이 연출 시뮬레이션" },
          { "src": "FlatDepth-Wall", "label": "Flat Depth · 벽면 반응 시뮬레이션" },
          { "src": "FlatDepth-Overhead", "label": "Flat Depth · 상부 시점 공간 시뮬레이션" }
        ],
        "links": []
      }
    },
    {
      "id": "FEELD",
      "title": "FEELD",
      "fullTitle": "FEELD",
      "context": "캡스톤디자인 · 인터랙티브 미디어아트",
      "year": "2026",
      "disciplines": [
        "media",
        "xr"
      ],
      "awards": ["제33회 계원조형예술제 학과우수작"],
      "cover": "FEELD-ForestLive",
      "thumb": "FEELD-Thumb",
      "lead": "직접 찾아가 촬영하고 녹음한 여섯 숲을 Gaussian Splatting으로 옮겼다. 관객이 이끼와 나무껍질을 만지면 색을 잃었던 숲이 서서히 살아나고, 손의 위치에 따라 현장의 소리도 달라진다.",
      "story": [
        {
          "title": "직접 찾아간 여섯 숲",
          "body": [
            "FEELD의 이름에는 FEEL, FILL, FIELD를 담았다. 팀이 직접 숲을 찾아가 360도로 촬영하고 스캔한 데이터를 Gaussian Splatting으로 옮겨 서로 다른 여섯 숲을 재구성했다. 배경에는 같은 현장에서 녹음한 소리를 넣어 눈에 보이는 숲과 들리는 숲을 한 장소로 맞췄다."
          ]
        },
        {
          "title": "이끼를 만지면 돌아오는 색",
          "body": [
            "체험대에 손을 올리면 색이 사라진 숲으로 들어간다. 이끼와 나무껍질 같은 실제 자연물을 만지는 동안 Leap Motion이 손의 위치와 움직임을 읽고, 손길이 쌓일수록 화면의 숲이 색을 되찾는다.",
            "현장 녹음은 Pure Data에 연결해 손의 위치에 따라 소리가 달라지게 했다. 색 변화와 장면 진행은 Unity가 맡는다. 손동작 하나가 촉감, 영상, 소리에 함께 닿는다."
          ]
        },
        {
          "title": "돌을 쥐고 다음 숲으로",
          "body": [
            "색 채우기 게이지가 100%에 이르면 앞에 놓인 돌을 주먹 쥐듯 잡아 다음 숲으로 넘어간다. 다음 Gaussian Splatting 씬은 미리 베이킹해 두어 넘어갈 때의 지연을 줄였다.",
            "정해진 플레이타임은 없다. 관객은 여섯 숲을 자신의 속도로 둘러보고 원할 때 체험을 마친다."
          ]
        }
      ],
      "retrospective": {
        "title": "만들면서 고민한 것들",
        "items": [
          {
            "label": "비주얼 — 흩어짐에서 깨어남으로",
            "body": "가우시안 스플래팅을 어떻게 보여줄지가 가장 오래 고민한 부분이다. 처음에는 점이 흩어졌다가 다시 모이는 방식으로 표현했지만, 체험대에서 손으로 하는 인터랙션에는 맞지 않는다고 판단했다. 그래서 색이 사라진 숲의 형태에서 시작해, 손길이 닿을수록 색이 채워지는 방식으로 바꿨다. 관객이 직접 숲을 깨운다는 느낌을 주는 것이 목표였다."
          },
          {
            "label": "체험대 — 조화에서 실제 자연물로",
            "body": "체험대 연출은 처음 해보는 일이었다. 관련 연출 레퍼런스를 찾아보고, 이를 구현하기 위해 고속터미널 꽃시장에서 재료를 직접 구매했다. 처음에는 조화로만 구성했지만, 촉각으로도 몰입할 수 있도록 손이 닿는 자리에는 실제 이끼와 유목, 풀을 배치했다."
          },
          {
            "label": "센서 위치 — 드러내지 않고, 가려지지 않게",
            "body": "Leap Motion을 어디에 둘지도 여러 번 고민했다. 처음에는 체험대 아래에 숨기려 했지만, 관람객의 손이 많이 닿을수록 아래의 센서가 가려질 수 있다고 봤다. 또 센서를 그대로 드러내기보다, 처음 체험했을 때 “이거 어떻게 되는 거지?” 하는 궁금증을 주고 싶었다. 그래서 스탠드 아래에 자연스럽게 숨기는 방식으로 정했다."
          },
          {
            "label": "인터랙션 — 누구나 바로 할 수 있도록",
            "body": "초기에는 여러 형태의 인터랙션을 구상했지만, 남녀노소 누구나 직관적으로 체험할 수 있도록 동작을 줄였다. 다음 숲으로 넘어가는 ‘주먹 쥐기’에는 주먹만 한 돌을 체험대에 놓았다. 돌을 쥐는 행동이 자연스럽게 동작으로 이어지고, 콘텐츠의 분위기와도 어울리도록 한 연출이다."
          },
          {
            "label": "사운드 — 채집한 소리를 다듬고, 손에 반응하게",
            "body": "현장에서 녹음한 소리는 예상보다 손볼 곳이 많았다. 낙엽 밟는 소리나 주변 소음처럼 정리해야 할 소리가 섞여 있었다. 채집한 소리만 그대로 들려주기보다, Pure Data로 체험대 위 손의 위치에 따라 다른 소리가 함께 흘러나오게 해 듣는 재미를 더했다."
          }
        ]
      },
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "인터랙티브 미디어아트 · 캡스톤디자인"
        },
        {
          "k": "사용 툴",
          "v": "Unity · C# · Gaussian Splatting · Leap Motion · Pure Data · TouchDesigner"
        },
        {
          "k": "역할",
          "v": "테크 리드 · Unity 인터랙션 및 Gaussian Splatting 비주얼 개발"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/FEELD-Play.mp4",
            "label": "FEELD · 플레이 영상 (30초)",
            "poster": "FEELD-Play"
          }
        ],
        "decks": [
          {
            "src": "assets/pdf/FEELD.pdf",
            "label": "FEELD · 프로젝트 발표 자료"
          }
        ],
        "images": [
          {
            "src": "FEELD-Installation",
            "label": "FEELD · 전시 설치 전경"
          },
          {
            "src": "FEELD-Visitors",
            "label": "FEELD · 관람객과 숲 체험"
          },
          {
            "src": "FEELD-Touch",
            "label": "FEELD · 자연물 터치 인터랙션"
          },
          {
            "src": "FEELD-ForestLive",
            "label": "FEELD · 현장 숲 영상"
          },
          {
            "src": "FEELD-VisitorsAlt",
            "label": "FEELD · 전시 현장 전경"
          },
          {
            "src": "FEELD-NatureDetail",
            "label": "FEELD · 자연물 체험 디테일"
          },
          {
            "src": "FEELD",
            "label": "FEELD · 체험 인트로"
          },
          {
            "src": "FEELD-Forest",
            "label": "FEELD · 숲 장면"
          },
          {
            "src": "FEELD-Path",
            "label": "FEELD · 숲길"
          },
          {
            "src": "FEELD-Reveal",
            "label": "FEELD · 손짓에 반응하는 풍경"
          }
        ],
        "links": []
      }
    },
    {
      "id": "Seungmu",
      "title": "승무",
      "fullTitle": "승무",
      "context": "2026 HCF 미디어아트쇼",
      "year": "2026",
      "disciplines": [
        "media",
        "motion"
      ],
      "awards": [],
      "cover": "Seungmu",
      "thumb": "Seungmu-Thumb",
      "lead": "두 무용수의 승무 동선과 북의 위치에 맞춰 영상을 구성했다. 용주사의 밤에서 시작해 먹빛과 단청의 색을 거쳐 낮의 풍경으로 돌아오는 2026 HCF 미디어아트쇼 무대 작품이다.",
      "story": [
        {
          "title": "공연 구성",
          "body": [
            "두 무용수가 무대 중앙의 북을 중심으로 춤추는 동선과 공연의 흐름에 맞춰 영상의 구성과 전환 시점을 설계했다. 승무가 지닌 망자의 안녕을 비는 뜻을 무용수의 움직임과 무대 이미지가 함께 전하도록 했다."
          ]
        },
        {
          "title": "영상의 흐름",
          "body": [
            "영상은 조지훈의 시 「승무」의 배경인 화성시 8경 용주사의 밤 풍경으로 시작해 낮 풍경으로 닫힌다. 흑과 백의 수묵 장면에서 단청과 오방색, 색동의 컬러 장면으로 전개한 뒤 다시 무채색의 수묵으로 마무리한다. 죽음과 삶의 경계를 흑백과 유채색의 변화로 표현했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "공연 · 미디어아트"
        },
        {
          "k": "전시",
          "v": "2026 HCF 미디어아트쇼"
        },
        {
          "k": "참여",
          "v": "팀원"
        }
      ],
      "media": {
        "films": [],
        "decks": [],
        "images": [
          {
            "src": "Seungmu",
            "label": "승무 · 공연 장면"
          },
          {
            "src": "Seungmu-Performance",
            "label": "승무 · 무대 전경"
          },
          {
            "src": "Seungmu-Calligraphy",
            "label": "승무 · 서예 장면"
          },
          {
            "src": "Seungmu-Dancer",
            "label": "승무 · 무용 장면"
          },
          {
            "src": "Seungmu-Spiral",
            "label": "승무 · 흑백 장면"
          },
          {
            "src": "Seungmu-Garden",
            "label": "승무 · 녹색 장면"
          }
        ],
        "links": []
      }
    },
    {
      "id": "AllAllowed",
      "title": "모두 허용",
      "fullTitle": "모두 허용",
      "context": "2026 HCF 미디어아트쇼 · 영상 기반 미디어아트",
      "year": "2026",
      "disciplines": [
        "media",
        "motion"
      ],
      "awards": [],
      "cover": "AllAllowed-Stage",
      "lead": "화면 속 사람들은 관절의 이음새와 반복되는 몸짓 때문에 기계처럼 보인다. 판단과 선택을 넘겨주다 스스로 AI처럼 움직이게 된 사람들이다. 이 작품은 그들의 몸에 남은 온기를 바라보며, 우리가 무엇을 허용했는지 묻는다.",
      "story": [
        {
          "title": "작품 소개",
          "body": [
            "처음에는 작은 권한만 허용하지만, 점차 판단과 선택까지 외부에 맡긴다. 작품은 AI 자체보다 그 과정에서 스스로 생각하는 힘을 내려놓는 인간을 바라보며 묻는다. 우리는 무엇을, 어디까지 허용했는가?"
          ]
        },
        {
          "title": "화면 속 존재들",
          "body": [
            "사람의 형상을 한 존재들은 같은 방향으로 걷고, 추락하고, 보이지 않는 벽을 밀고, 선에 매달린다. 매끈한 표면과 반복되는 몸짓은 자율성과 개별성이 흐려진 상태를 드러낸다."
          ]
        },
        {
          "title": "마지막 장면",
          "body": [
            "기계적인 군무를 멀리서 내려다보면 개별 존재들이 하나의 거대한 사람 형태를 이룬다. 심장 부근의 붉은 빛은 차가운 몸짓 안에도 감정과 인간성이 아직 남아 있음을 보여준다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "디지털 미디어아트 · 영상 기반 작품"
        },
        {
          "k": "전시",
          "v": "2026 HCF 미디어아트쇼"
        },
        {
          "k": "제작 도구",
          "v": "TouchDesigner"
        },
        {
          "k": "역할",
          "v": "비주얼 기획 및 TouchDesigner 제작"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/AllAllowed-MAPFilm.mp4",
            "label": "모두 허용 · MAP 하반기트랙 기록 영상 (3분 29초)",
            "poster": "AllAllowed-MAPFilm"
          },
          {
            "kind": "local",
            "src": "assets/video/AllAllowed-StagePreview.mp4",
            "label": "모두 허용 · 무대 프리뷰 (3분 18초)",
            "poster": "AllAllowed-Stage"
          },
          {
            "kind": "local",
            "src": "assets/video/AllAllowed-LiveDocumentation.mp4",
            "label": "모두 허용 · 현장 촬영 (3분 24초)",
            "poster": "AllAllowed-Live"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "AllAllowed-Stage",
            "label": "모두 허용 · 중심 인물"
          },
          {
            "src": "AllAllowed-Sequence",
            "label": "모두 허용 · 장면 구성"
          },
          {
            "src": "AllAllowed-Corridor-2026",
            "label": "같은 방향으로 걷는 존재들"
          },
          {
            "src": "AllAllowed-Crowd-2026",
            "label": "반복되는 군중"
          },
          {
            "src": "AllAllowed-Figure",
            "label": "인간 형상"
          },
          {
            "src": "AllAllowed-Live",
            "label": "HCF 미디어아트쇼 현장"
          }
        ],
        "links": []
      }
    },
    {
      "id": "XMF2026",
      "title": "XMF 2026",
      "fullTitle": "XMF 2026 — 한국 아티스트 무대 비주얼",
      "context": "XMF FESTIVAL · 공연 무대 비주얼",
      "year": "2026",
      "disciplines": [
        "media",
        "motion"
      ],
      "awards": [],
      "cover": "XMF2026-Artists",
      "lead": "XMF 2026에서 윤하, LUCY, 하이파이유니콘, HRTZWAV, THE FIX의 공연 비주얼 제작을 이끌었다. 곡마다 다른 화면을 만들고 사운드에 반응하도록 구성했다. 실제 무대 기록과 화면별 제작 영상을 아티스트별로 모았다.",
      "story": [
        {
          "title": "다섯 팀, 곡마다 다른 화면",
          "body": [
            "한 페스티벌 안에서 장르와 분위기가 다른 다섯 아티스트의 무대를 맡았다. 아티스트마다 비주얼 방향을 먼저 정하고, 곡에 맞춰 색과 이미지를 달리한 장면을 TouchDesigner로 만들었다. 영상은 사운드에 반응해 움직인다."
          ]
        },
        {
          "title": "무대에 올리기 전의 확인",
          "body": [
            "넓은 LED 무대와 멀리 있는 객석에서도 장면의 중심이 읽혀야 했다. 무대 전체와 개별 스크린을 함께 보여 주는 프리비즈를 만들어 장면마다 점검했다.",
            "아래에서 아티스트를 고르면 현장 영상과 프리비즈 목업, 오디오 리액티브 영상을 볼 수 있다. 위아래로 합친 영상은 위가 현장 촬영, 아래가 프리비즈 목업이다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "페스티벌 공연 비주얼 · 무대 프리비즈"
        },
        {
          "k": "역할",
          "v": "한국 아티스트 비주얼 총괄 · 사운드 인터랙티브 비주얼 제작"
        },
        {
          "k": "사용 툴",
          "v": "TouchDesigner"
        },
        {
          "k": "아티스트",
          "v": "윤하 · LUCY · HI-FI UN!CORN · HRTZWAV · THE FIX"
        }
      ],
      "media": {
        "films": [],
        "decks": [],
        "images": [],
        "artists": [
          {
            "key": "YOUNHA",
            "name": "윤하",
            "nameEn": "Younha",
            "cover": "XMF-YOUNHA-05",
            "songs": "비밀번호 486",
            "songsEn": "Password 486",
            "note": "「비밀번호 486」을 중심으로 Y2K 키치 감성의 장면과 486 숫자를 레트로 인쇄물처럼 다룬 타이포그래피 장면을 만들었다.",
            "noteEn": "Built around “Password 486”: kitsch Y2K scenes and typography scenes that treat the numbers 486 like retro print.",
            "films": [
              {
                "kind": "youtube",
                "id": "wxKWAmbJP9c",
                "label": "윤하 · 오디오 리액티브 영상 01"
              },
              {
                "kind": "youtube",
                "id": "iNRbCWRgl9k",
                "label": "윤하 · 오디오 리액티브 영상 02"
              },
              {
                "kind": "youtube",
                "id": "3XmZn50R7sk",
                "label": "윤하 · 오디오 리액티브 영상 03"
              }
            ],
            "clips": [
              {
                "src": "assets/video/XMF-live-YOUNHA-486-1.mp4",
                "poster": "XMF-live-YOUNHA-486-1",
                "label": "비밀번호 486 · 01",
                "labelEn": "Password 486 · 01"
              },
              {
                "src": "assets/video/XMF-live-YOUNHA-486-2.mp4",
                "poster": "XMF-live-YOUNHA-486-2",
                "label": "비밀번호 486 · 02",
                "labelEn": "Password 486 · 02"
              },
              {
                "src": "assets/video/XMF-live-YOUNHA-486-3.mp4",
                "poster": "XMF-live-YOUNHA-486-3",
                "label": "비밀번호 486 · 03",
                "labelEn": "Password 486 · 03"
              },
              {
                "src": "assets/video/XMF-live-YOUNHA-486-4.mp4",
                "poster": "XMF-live-YOUNHA-486-4",
                "label": "비밀번호 486 · 04",
                "labelEn": "Password 486 · 04"
              },
              {
                "src": "assets/video/XMF-live-YOUNHA-486-5.mp4",
                "poster": "XMF-live-YOUNHA-486-5",
                "label": "비밀번호 486 · 05",
                "labelEn": "Password 486 · 05"
              }
            ]
          },
          {
            "key": "LUCY",
            "name": "LUCY",
            "nameEn": "LUCY",
            "cover": "XMF-LUCY-06",
            "songs": "개화 · 아지랑이 · 아니 근데 진짜",
            "songsEn": "Flowering · Ajirangi · Ani Geunde Jinjja",
            "note": "곡마다 질감을 다르게 정했다. 「개화」는 흰 종이 위로 번지는 물감, 「아지랑이」는 열기로 일렁이는 화면, 「아니 근데 진짜」는 종이 콜라주로 풀었다.",
            "noteEn": "Each song has its own texture: pigment spreading over white paper for “Flowering,” a heat-haze shimmer for “Ajirangi,” and paper collage for “Ani Geunde Jinjja.”",
            "films": [
              {
                "kind": "youtube",
                "id": "goaGQ2QL6uc",
                "label": "LUCY · 오디오 리액티브 영상 01"
              },
              {
                "kind": "youtube",
                "id": "8Ft9amaR4Rg",
                "label": "LUCY · 오디오 리액티브 영상 02"
              },
              {
                "kind": "youtube",
                "id": "Eas6KYp2h1I",
                "label": "LUCY · 오디오 리액티브 영상 03"
              },
              {
                "kind": "youtube",
                "id": "ouYcTYhB5Vw",
                "label": "LUCY · 오디오 리액티브 영상 04"
              }
            ],
            "clips": [
              {
                "src": "assets/video/XMF-live-LUCY-Gaehwa-1.mp4",
                "poster": "XMF-live-LUCY-Gaehwa-1",
                "label": "개화 · 01",
                "labelEn": "Flowering · 01"
              },
              {
                "src": "assets/video/XMF-live-LUCY-Gaehwa-2.mp4",
                "poster": "XMF-live-LUCY-Gaehwa-2",
                "label": "개화 · 02",
                "labelEn": "Flowering · 02"
              },
              {
                "src": "assets/video/XMF-live-LUCY-Ajirangi-1.mp4",
                "poster": "XMF-live-LUCY-Ajirangi-1",
                "label": "아지랑이 · 01",
                "labelEn": "Ajirangi · 01"
              },
              {
                "src": "assets/video/XMF-live-LUCY-Ajirangi-2.mp4",
                "poster": "XMF-live-LUCY-Ajirangi-2",
                "label": "아지랑이 · 02",
                "labelEn": "Ajirangi · 02"
              },
              {
                "src": "assets/video/XMF-live-LUCY-Anigeunde-1.mp4",
                "poster": "XMF-live-LUCY-Anigeunde-1",
                "label": "아니 근데 진짜 · 01",
                "labelEn": "Ani Geunde Jinjja · 01"
              },
              {
                "src": "assets/video/XMF-live-LUCY-Anigeunde-2.mp4",
                "poster": "XMF-live-LUCY-Anigeunde-2",
                "label": "아니 근데 진짜 · 02",
                "labelEn": "Ani Geunde Jinjja · 02"
              }
            ]
          },
          {
            "key": "HIFI",
            "name": "HI-FI UN!CORN",
            "nameEn": "HI-FI UN!CORN",
            "cover": "XMF-Intro",
            "songs": "Intro · Super Duper · Stop It · Hungry Heart · Butterfly · Cotton Candy",
            "songsEn": "Intro · Super Duper · Stop It · Hungry Heart · Butterfly · Cotton Candy",
            "note": "Intro의 푸른 조명, Super Duper의 밝은 그래픽, Hungry Heart의 강한 붉은 계열, Butterfly의 파스텔 톤, Cotton Candy의 분홍빛 장면처럼 곡마다 다른 색과 그래픽으로 무대 흐름을 구성했다.",
            "noteEn": "Blue light for the Intro, bright graphics for “Super Duper,” strong reds for “Hungry Heart,” pastel tones for “Butterfly” and pink scenes for “Cotton Candy” give each song its own colour within one stage flow.",
            "films": [
              {
                "kind": "youtube",
                "id": "aWXtcUzruUY",
                "label": "2026 · HI-FI UN!CORN · 프리비즈 01"
              },
              {
                "kind": "youtube",
                "id": "y3D2Cf-OJag",
                "label": "2026 · HI-FI UN!CORN · 프리비즈 02"
              },
              {
                "kind": "youtube",
                "id": "-ukPUqmVUCE",
                "label": "2026 · HI-FI UN!CORN · 프리비즈 03"
              }
            ],
            "clips": [
              {
                "src": "assets/video/XMF-live-HIFI-StopIt.mp4",
                "poster": "XMF-live-HIFI-StopIt",
                "label": "Stop It",
                "labelEn": "Stop It"
              },
              {
                "src": "assets/video/XMF-live-HIFI-HungryHeart.mp4",
                "poster": "XMF-live-HIFI-HungryHeart",
                "label": "Hungry Heart",
                "labelEn": "Hungry Heart"
              },
              {
                "src": "assets/video/XMF-live-HIFI-Butterfly.mp4",
                "poster": "XMF-live-HIFI-Butterfly",
                "label": "Butterfly",
                "labelEn": "Butterfly"
              }
            ]
          },
          {
            "key": "HRTZWAV",
            "name": "HRTZWAV",
            "nameEn": "HRTZWAV",
            "cover": "XMF-hrtzwav-13",
            "songs": "alive · dream · mind · nineteen",
            "songsEn": "alive · dream · mind · nineteen",
            "note": "하늘과 구름, 말랑한 3D 오브젝트, 파스텔 에어브러시 같은 장면으로 곡마다 분위기를 나눴다.",
            "noteEn": "Skies and clouds, soft inflated 3D objects and pastel airbrush scenes separate the mood of each song.",
            "films": [
              {
                "kind": "youtube",
                "id": "acpRG-9LG_8",
                "label": "HRTZWAV · 오디오 리액티브 영상 01"
              },
              {
                "kind": "youtube",
                "id": "ENCqru3BxpM",
                "label": "HRTZWAV · 오디오 리액티브 영상 02"
              },
              {
                "kind": "youtube",
                "id": "ievkp4UASfk",
                "label": "HRTZWAV · 오디오 리액티브 영상 03"
              }
            ],
            "clips": [
              {
                "src": "assets/video/XMF-live-HRTZWAV-Dream.mp4",
                "poster": "XMF-live-HRTZWAV-Dream",
                "label": "dream",
                "labelEn": "dream"
              },
              {
                "src": "assets/video/XMF-live-HRTZWAV-Nineteen.mp4",
                "poster": "XMF-live-HRTZWAV-Nineteen",
                "label": "nineteen",
                "labelEn": "nineteen"
              },
              {
                "src": "assets/video/XMF-live-HRTZWAV-Mind-1.mp4",
                "poster": "XMF-live-HRTZWAV-Mind-1",
                "label": "mind · 01",
                "labelEn": "mind · 01"
              },
              {
                "src": "assets/video/XMF-live-HRTZWAV-Mind-2.mp4",
                "poster": "XMF-live-HRTZWAV-Mind-2",
                "label": "mind · 02",
                "labelEn": "mind · 02"
              },
              {
                "src": "assets/video/XMF-live-HRTZWAV-Alive.mp4",
                "poster": "XMF-live-HRTZWAV-Alive",
                "label": "alive",
                "labelEn": "alive"
              }
            ]
          },
          {
            "key": "THEFIX",
            "name": "THE FIX",
            "nameEn": "THE FIX",
            "cover": "XMF-THEFIX-03",
            "songs": "Intro · Moonrise · Oddventure",
            "songsEn": "Intro · Moonrise · Oddventure",
            "note": "밴드의 무대를 여는 흑백 오디오 리액티브 Intro와 보랏빛 신스웨이브 달 장면 등 밴드 사운드에 맞춘 화면을 만들었다.",
            "noteEn": "Screens shaped around the band’s sound, from a monochrome audio-reactive intro to a purple synthwave moon scene.",
            "films": [
              {
                "kind": "youtube",
                "id": "7aTukKpvQtA",
                "label": "THE FIX · 오디오 리액티브 영상 01"
              },
              {
                "kind": "youtube",
                "id": "Lymi5xGcOTw",
                "label": "THE FIX · 오디오 리액티브 영상 02"
              },
              {
                "kind": "youtube",
                "id": "IX0Gb-b-izw",
                "label": "THE FIX · 오디오 리액티브 영상 03"
              }
            ],
            "clips": [
              {
                "src": "assets/video/XMF-live-THEFIX-Intro.mp4",
                "poster": "XMF-live-THEFIX-Intro",
                "label": "Intro",
                "labelEn": "Intro"
              },
              {
                "src": "assets/video/XMF-live-THEFIX-Moonrise-1.mp4",
                "poster": "XMF-live-THEFIX-Moonrise-1",
                "label": "Moonrise · 01",
                "labelEn": "Moonrise · 01"
              },
              {
                "src": "assets/video/XMF-live-THEFIX-Moonrise-2.mp4",
                "poster": "XMF-live-THEFIX-Moonrise-2",
                "label": "Moonrise · 02",
                "labelEn": "Moonrise · 02"
              },
              {
                "src": "assets/video/XMF-live-THEFIX-Oddventure.mp4",
                "poster": "XMF-live-THEFIX-Oddventure",
                "label": "Oddventure",
                "labelEn": "Oddventure"
              }
            ]
          }
        ],
        "links": []
      }
    },
    {
      "id": "MATMI",
      "title": "MATMI",
      "fullTitle": "MATMI",
      "context": "2026 Global Start-up Design Thinking Hackathon · Team 13 Hexagon",
      "year": "2026",
      "disciplines": ["ux", "xr"],
      "awards": [
        "Grand Award",
        "2026 GLOBAL STARTUP COMPETITION 중앙대학교 가상융합대학장상"
      ],
      "cover": "MATMI-App",
      "thumb": "MATMI-Mockup",
      "lead": "낯선 나라의 메뉴를 번역해도 어떤 음식인지는 알기 어렵다. MATMI는 메뉴를 스캔하면 음식의 3D 모습, 맛과 식감, 재료 정보, 취향에 맞을 가능성을 함께 보여주는 여행자용 서비스다.",
      "story": [
        {
          "title": "김밥을 설명하다 막힌 첫날",
          "body": [
            "글로벌 해커톤 첫날, 다른 나라에서 온 팀원에게 김밥을 설명했다. 음식 이름과 재료는 번역이 됐지만 실제 맛과 식감은 전하기 어려웠다. 여행자도 같은 일을 겪는다. 메뉴를 번역한 뒤에도 이미지와 리뷰를 다시 찾아봐야 음식을 고를 수 있다.",
            "MATMI는 현지 음식에 관심이 있는 여행자와 유학생이 따로 검색하지 않고도 어떤 음식인지 알아보고 고를 수 있게 하려고 만들었다."
          ]
        },
        {
          "title": "메뉴판을 찍은 다음",
          "body": [
            "4일 동안 다섯 가지 음식(Tteokbokki, Phở, Pad Thai, Nasi Goreng, Lángos)을 지원하는 모바일 웹 MVP를 기획하고 디자인하고 구현했다. 로그인 없이 바로 쓸 수 있고, 카메라를 쓰기 어려우면 사진을 올려도 된다."
          ],
          "points": [
            {
              "label": "메뉴 스캔",
              "body": "Tesseract.js로 메뉴판의 글자를 읽고 표기를 정리해 지원하는 음식과 맞춰 본다."
            },
            {
              "label": "Food Lens",
              "body": "3D 음식 모델을 돌리고 확대해 보면서 맛과 식감, 재료, 주의할 점을 같은 화면에서 읽는다."
            },
            {
              "label": "Taste Match",
              "body": "좋아하는 맛과 피하고 싶은 재료를 적어 두면 음식마다 0–100점으로 적합도를 계산한다."
            },
            {
              "label": "Community Lens, My MATMI",
              "body": "문화권별 음식 후기를 남기고 보며, 저장한 음식과 먹어 본 음식을 모아 볼 수 있다."
            }
          ]
        },
        {
          "title": "안경으로 옮겨 본 MATMI Glass",
          "body": [
            "Unity와 OpenXR, Meta XR로 음식 정보가 시야에 나타나는 HUD 프로토타입도 만들었다. Quest 3의 기기 권한과 ADB 연결 제한으로 실기기 카메라 인식은 검증하지 못했고, Unity Editor의 웹캠 영상과 발표용 선택 모드로 시연했다. 해커톤에서 Grand Award를 받았다."
          ]
        },
        {
          "title": "해커톤이 끝난 뒤",
          "body": [
            "2026년 11월에 지원 음식을 5개국 60종으로 늘렸다. Wikidata 별칭과 오타를 허용하는 매칭을 더해 자체 메뉴 테스트의 인식률이 9%에서 100%로 올랐다. 카메라 없이 샘플 메뉴로 써 볼 수 있는 데모도 추가했다.",
            "12월에는 화면을 다시 디자인했다. 로고와 블루, 라임 색, 익숙한 음식에 빗대어 설명하는 방식은 그대로 두고 검정 윤곽선을 걷어 냈다. 홈은 음식을 하나씩 넘겨 보는 캐러셀이 됐고, 주요 동작은 화면 아래 버튼 하나로 모았다. 시안과 코드는 Claude Code와 함께 고쳤다. 방향과 고칠 점은 내가 정했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "글로벌 해커톤 · AI 푸드 경험 서비스"
        },
        {
          "k": "기간",
          "v": "4일 · 2026"
        },
        {
          "k": "역할",
          "v": "서비스 기획 · UX/UI · 웹 MVP 개발 · Unity XR 프로토타이핑"
        },
        {
          "k": "사용 기술",
          "v": "Expo Router · React · TypeScript · Tesseract.js · 3D Web · Supabase · Unity · Figma · Claude Code"
        },
        {
          "k": "업데이트",
          "v": "2026.11 지원 음식 60종 · 샘플 메뉴 데모 / 2026.12 UI 리디자인"
        }
      ],
      "media": {
        "live": [
          {
            "src": "https://try-matmi.vercel.app/scanner?mode=demo",
            "mode": "mobile",
            "heading": "Demo",
            "label": "MATMI 샘플 메뉴 데모",
            "labelEn": "MATMI sample-menu demo",
            "note": "카메라 없이 샘플 메뉴로 바로 시작하는 데모입니다. 메뉴에서 음식을 누르고 화살표를 누르면 Food Lens로 넘어갑니다.",
            "noteEn": "Starts straight from a sample menu, no camera needed. Tap a dish on the menu, then the arrow to open its Food Lens."
          },
          {
            "src": "https://try-matmi.vercel.app/",
            "mode": "mobile",
            "heading": "Live prototype",
            "label": "MATMI 웹 프로토타입",
            "labelEn": "MATMI web prototype",
            "note": "실제로 동작하는 웹 앱입니다. 「Try a sample menu」를 누르면 카메라나 가입 없이 바로 체험할 수 있습니다.",
            "noteEn": "The working web app. Tap “Try a sample menu” to try it without a camera or sign-up."
          }
        ],
        "films": [
          {
            "kind": "youtube",
            "id": "F-NkzQlBaaY",
            "label": "2026 · MATMI · Video 01"
          }
        ],
        "decks": [
          {
            "src": "assets/pdf/MATMI-Team13-Hexagon.pdf",
            "label": "2026 · MATMI · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "MATMI-App",
            "label": "2026.12 Update · Welcome · Sample menu · Food Lens · My MATMI"
          },
          {
            "src": "MATMI-AppSetup",
            "label": "2026.12 Update · Food culture · Comfort level · Home · 60 dishes"
          },
          {
            "src": "MATMI-AppLens",
            "label": "2026.12 Update · Food Lens · Taste vs. comfort · Typical ingredients · Saved to try"
          },
          {
            "src": "MATMI",
            "label": "Hackathon version · App flow"
          }
        ],
        "links": [
          {
            "href": "https://try-matmi.vercel.app/",
            "label": "Live Prototype"
          },
          {
            "href": "https://try-matmi.vercel.app/scanner?mode=demo",
            "label": "Sample Menu Demo"
          },
          {
            "href": "https://github.com/yebum/matmi",
            "label": "GitHub Repository"
          }
        ]
      }
    },
    {
      "id": "Dolbom",
      "title": "돌봄을 돌봄",
      "fullTitle": "돌봄을 돌봄",
      "context": "월드휴먼브리지 영케어러 캠페인",
      "year": "2026",
      "disciplines": ["ux", "motion"],
      "awards": [],
      "cover": "Dolbom-Cover",
      "thumb": "Dolbom-Mockup",
      "lead": "가족을 돌보는 아동, 청소년, 청년을 알리고 후원으로 잇는 월드휴먼브리지의 캠페인 사이트다. 흩어져 있던 정보를 한 사람의 하루로 이어지도록 흐름을 다시 짜고, 그 하루를 3D 집에서 보여주는 웹 프로토타입을 만들었다.",
      "story": [
        {
          "title": "기존 시안에서 막히던 곳",
          "body": [
            "기존 시안이 완성된 상태에서 UX 개선을 의뢰받았다. 내용은 유지하면서 집에 멈춰 있는 현실을 입체적으로 전하는 것이 조건이었다.",
            "시안에서는 상황을 설명하기 전에 후원 버튼이 나왔다. 정의와 통계, 지출 비교는 따로 놓여 한 청년의 하루로 이어지지 않았다. 세 사연은 한꺼번에 나와 긴 글을 다 읽어야 차이를 알 수 있었고, 후원 이유와 금액, 사용처는 응원 메시지 뒤에 있어 늦게 만났다."
          ]
        },
        {
          "title": "문제, 하루, 이야기, 후원 순서",
          "body": [
            "문제를 알고, 하루를 보고, 이야기를 들은 다음 후원하는 순서로 바꿨다. 바로 후원하려는 사람을 위해 첫 화면의 버튼은 남겼다. 이야기 중간마다 후원 버튼을 두고, 후원과 사용처를 응원 앞으로 옮겼다.",
            "같은 나이 두 청년의 지출 예시는 영수증 두 장으로 나란히 놓았다. 세 이야기는 한 화면에 한 명씩 넘겨 읽는다. 응원은 메시지 한 줄로 시작하고 개인정보 동의는 팝업에서 받는다."
          ]
        },
        {
          "title": "집 안에서 흐르는 하루",
          "body": [
            "스크롤하면 3D로 만든 집 안에서 하루가 흐른다. 침대 곁과 부엌, 현관을 오가다 밤이 되고 나를 위한 시간은 미뤄진다. 이 장면은 네 번 다시 만들었다. 정보를 더할 때보다 덜어 낼 때 장면이 잘 읽혔다."
          ]
        },
        {
          "title": "개발 전달과 공개",
          "body": [
            "팀은 PC와 모바일 화면, 컴포넌트, 장면 전환, 버튼 상태, 팝업을 Figma로 정리해 웹 프로토타입과 함께 전달했다. 개발자가 이를 바탕으로 실서비스를 만들어 2026년 12월에 공개했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "캠페인 웹사이트 UX 개선"
        },
        {
          "k": "사용 툴",
          "v": "Figma, Next.js, React, TypeScript, GSAP, three.js, Blender, Claude Code"
        },
        {
          "k": "역할",
          "v": "문제 분석, 사용자 흐름, 웹 프로토타입 구현, 3D 장면과 모션 조정, Figma 개발 전달"
        },
        {
          "k": "팀",
          "v": "FEELD 팀 잇다 7명 (실서비스 개발은 별도 개발자)"
        },
        {
          "k": "기간",
          "v": "2026.11.25 시작, 12월 공개"
        }
      ],
      "media": {
        "films": [],
        "decks": [],
        "images": [
          {
            "src": "Dolbom-Compare",
            "label": "지출 비교, 영수증 두 장 (실제 영케어러 사진을 바탕으로 일부 AI 보정)"
          },
          {
            "src": "Dolbom-Stories",
            "label": "세 사람의 이야기 (실제 영케어러 사진을 바탕으로 일부 AI 보정)"
          },
          {
            "src": "Dolbom-Donate",
            "label": "후원과 사용처"
          }
        ],
        "links": [
          {
            "href": "https://whb-youngcarer.co.kr/",
            "label": "Campaign Website"
          },
          {
            "href": "https://dolbom-youngcarer.vercel.app/",
            "label": "Web Prototype"
          }
        ]
      }
    },
    {
      "id": "TimeOfExtinction",
      "title": "소멸의시간",
      "fullTitle": "잠비나이 — 소멸의시간",
      "context": "KALEIDOSCOPE : 만화경",
      "year": "2026",
      "disciplines": ["media", "motion"],
      "awards": [],
      "cover": "TimeOfExtinction",
      "thumb": "TimeOfExtinction-Thumb",
      "lead": "잠비나이의 ‘소멸의 시간’ 무대에 쓰인 실시간 비주얼. 차가운 청록에서 붉은색과 분홍빛으로 번졌다가 다시 청록으로 돌아오는 화면을 음악의 변화에 맞춰 만들었다.",
      "story": [
        {
          "title": "잉크 폭풍",
          "body": [
            "〈소멸의시간〉은 강한 에너지와 긴장, 사라지고 다시 생겨나는 감정의 흐름을 가진 음악이다. 잉크가 퍼지고 서로 충돌하며 형태를 바꾸는 추상적인 풍경으로 그 흐름을 옮겼다. 음악이 공간 안에서 번져 나가는 것처럼 보이게 했다."
          ]
        },
        {
          "title": "청록에서 분홍으로, 다시 청록으로",
          "body": [
            "화면은 차가운 청록에서 붉은색과 분홍색을 거쳐 다시 청록으로 돌아온다. TouchDesigner로 번지고 폭발하는 듯한 이미지를 만들고, 장면의 밀도와 색을 음악의 흐름에 맞춰 조절할 수 있게 구성했다."
          ]
        },
        {
          "title": "무대의 LED 스크린",
          "body": [
            "어두운 무대와 먼 객석에서도 형태가 읽히도록 청록과 백색의 대비를 강하게 두고, 화면 비율과 밝기, 객석에서 비주얼이 차지하는 크기를 보며 송출 화면을 점검했다. 기획과 제작, 공연 송출을 맡았고, 영상은 공연 현장의 LED 스크린에 상영됐다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "공연 오디오비주얼"
        },
        {
          "k": "사용 도구",
          "v": "TouchDesigner"
        },
        {
          "k": "역할",
          "v": "오디오비주얼 기획 · 제작 · 공연 송출"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "Yiv7aBwdAU4",
            "label": "2026 · 잠비나이 — 소멸의시간 · Video 01"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "TimeOfExtinction",
            "label": "잠비나이 · 공연 현장"
          },
          {
            "src": "TimeOfExtinction-IceOpen",
            "label": "소멸의시간 · 차가운 시작"
          },
          {
            "src": "TimeOfExtinction-RedTurn",
            "label": "소멸의시간 · 붉은 전환"
          },
          {
            "src": "TimeOfExtinction-PinkStorm",
            "label": "소멸의시간 · 분홍빛 폭풍"
          },
          {
            "src": "TimeOfExtinction-AngerPeak",
            "label": "소멸의시간 · 절정"
          },
          {
            "src": "TimeOfExtinction-IceReturn",
            "label": "소멸의시간 · 차가운 귀환"
          }
        ],
        "links": []
      }
    },
    {
      "id": "SilgamSujevi",
      "title": "실감수제비",
      "fullTitle": "실감수제비",
      "context": "2026 SUMMER WEEK AI+XR 공모전",
      "year": "2026",
      "disciplines": [
        "xr"
      ],
      "awards": [],
      "cover": "SilgamSujevi",
      "thumb": "SilgamSujevi-Mockup",
      "lead": "제주 바닷가에서 물수제비를 뜨던 기억을 몸으로 다시 해보는 게임. 카메라가 팔의 준비 자세와 스윙을 읽으면 가상의 돌이 날아가 물 위를 튄다.",
      "story": [
        {
          "title": "제주 바닷가의 기억",
          "body": [
            "어릴 때 제주 바닷가에서 가족과 함께 돌을 고르고 물수제비를 던졌다. 그 기억을 바라보는 콘텐츠 대신 몸을 움직여 다시 해 보는 놀이로 만들고 싶었다. 누구나 짧은 시간 안에 이해하고 할 수 있도록 동작은 하나로 줄였다."
          ]
        },
        {
          "title": "팔을 휘두르면 돌이 날아가기까지",
          "body": [
            "카메라 앞에서 양팔을 T자로 벌려 준비하고 한쪽 팔을 옆으로 휘두른다. Python의 MediaPipe가 어깨, 팔꿈치, 손목의 위치를 읽고, 준비와 투척을 나눠 판정해 의도하지 않은 발사를 줄였다.",
            "판정 결과는 localhost UDP로 Unity 6에 전달되어 캐릭터의 팔과 돌을 움직인다. 돌은 속도와 각도, 회전, 수면에 닿는 조건에 따라 튀는 횟수가 달라진다."
          ]
        },
        {
          "title": "한 판의 흐름",
          "body": [
            "시작, 플레이, 결과, 재도전이 한 번에 이어진다. 결과는 점수로 바뀌어 로컬 TOP 10 리더보드에 남는다.",
            "기획과 캐릭터 에셋 제작, Unity 개발을 맡았다. 캐릭터 에셋에는 Varco 3D, 배경음악에는 Suno AI를 썼고, 입력과 물리, 점수 시스템 개발에는 Codex를 활용했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "AI+XR 체험형 게임"
        },
        {
          "k": "사용 도구",
          "v": "Unity 6 · MediaPipe · OpenCV · Varco 3D · Suno AI · Codex"
        },
        {
          "k": "역할",
          "v": "기획 · 캐릭터 에셋 제작 · 게임 개발"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "BgE90X3G_rA",
            "label": "2026 · 실감수제비 · Video 01"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "SilgamSujevi",
            "label": "Gameplay Thumbnail"
          }
        ],
        "links": []
      }
    },
    {
      "id": "GetTheOceanSummerReady",
      "title": "GET THE OCEAN SUMMER READY",
      "fullTitle": "Get The Ocean Summer Ready",
      "context": "부산국제마케팅광고제 YOUNG STARS 경진대회",
      "year": "2026",
      "disciplines": ["motion"],
      "awards": [],
      "cover": "GetTheOceanSummerReady",
      "thumb": "GetTheOceanSummerReady-Mockup",
      "lead": "여름을 준비할 때 바다도 함께 떠올리자는 캠페인. 걷기와 운동처럼 이미 하는 활동을 해양 보호에 참여하는 행동으로 연결했다.",
      "story": [
        {
          "title": "바다도 여름을 준비했을까",
          "body": [
            "사람들은 여름을 위해 몇 달 동안 몸을 만들지만, 바다가 우리를 맞이할 준비가 되었는지는 자주 묻지 않는다. 해양 환경 문제는 크고 멀게 느껴져서 매일 할 수 있는 행동으로 이어지기 어렵다."
          ]
        },
        {
          "title": "WORK OUT에서 WALK OUT으로",
          "body": [
            "여름을 준비하며 하는 운동(WORK OUT)을 걷기(WALK OUT)로 바꿨다. 짧은 자동차 이동을 걷기로 대신하는 것이 캠페인의 핵심 행동이다. 특별한 장비나 지식이 없어도 누구나 되풀이할 수 있다.",
            "참가자는 보도 위의 QR 마커나 캠페인 페이지에서 시작하고, 돕고 싶은 해변을 골라 자신이 걸은 거리를 더한다."
          ]
        },
        {
          "title": "방문객 한 명에 1km",
          "body": [
            "해변마다 이전 연간 공식 방문객 수만큼 목표 거리를 정했다. “1 visitor = 1 kilometer for the ocean”이라는 규칙이다. 누적 거리와 참여자 수가 게이지로 보이고, 100%가 되면 그 해변은 SUMMER READY가 된다.",
            "이 숫자는 상징적인 목표이며 해변이 과학적으로 깨끗해졌다는 뜻은 아니다. 환경 효과도 모든 걸음에 곱하지 않았다. 자동차나 택시를 실제로 대신한 거리에만 타이어 마모 감소 추정치를 적용했다."
          ]
        },
        {
          "title": "보드와 영상",
          "body": [
            "부산국제마케팅광고제 YOUNG STARS 경진대회에 캠페인 보드와 영상으로 냈다. 거리 마커, QR 코드, 함께 채우는 목표와 해변별 진행률을 담았다. 캠페인 기획과 크리에이티브 전략, 보드 제작을 맡았다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "광고 캠페인 기획"
        },
        {
          "k": "참가 대회",
          "v": "부산국제마케팅광고제 YOUNG STARS"
        },
        {
          "k": "역할",
          "v": "캠페인 기획 · 크리에이티브 전략 · 보드 제작"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "wltwVsVlePI",
            "label": "2026 · Get The Ocean Summer Ready · Video 01"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "YoungStars",
            "label": "참가 증명서"
          },
          {
            "src": "GetTheOceanSummerReady",
            "label": "Presentation Board"
          }
        ],
        "links": []
      }
    },
    {
      "id": "BioAx",
      "title": "연결",
      "fullTitle": "연결",
      "context": "제주 바이오 AX 해커톤",
      "year": "2026",
      "disciplines": ["ux"],
      "awards": [
        "제주 바이오 AX 해커톤 우수상"
      ],
      "cover": "BioAx",
      "thumb": "BioAx-Mockup",
      "lead": "제주의 감귤, 동백, 용암해수, 로컬 푸드와 관련된 장소를 여행 동선으로 묶은 모바일 서비스. 위치와 남은 시간, 관심사에 맞춰 들를 곳을 추천한다.",
      "metrics": {
        "title": "데이터 분석 · 모델 성능",
        "source": "발표 자료 p.3, p.10 · 비짓제주 콘텐츠·제주 관광지·인증기업 공공데이터",
        "groups": [
          {
            "kind": "stats",
            "label": "공공데이터 분석",
            "sample": "문제 정의의 근거",
            "items": [
              {
                "value": "73%",
                "label": "인기 관광지 상위 30곳 중 반경 3km 안에 바이오 POI가 있는 비율"
              },
              {
                "value": "52.5배",
                "label": "인기 상위 50개 관광지 대비 낮은 바이오 POI 조회수(중앙값)"
              },
              {
                "value": "3.4%",
                "label": "2016–2025 비짓제주 신규 콘텐츠 중 바이오 관련 평균 비중"
              }
            ]
          },
          {
            "kind": "stats",
            "label": "AI 코스 추천 모델",
            "sample": "CatBoost Regressor · Random Search · K-Fold 교차검증(k=10)",
            "items": [
              {
                "value": "0.3745",
                "label": "Recall@10 — 추천 POI Top-10 기준"
              }
            ]
          }
        ]
      },
      "story": [
        {
          "title": "공공데이터에서 찾은 단서",
          "body": [
            "제주에는 감귤, 동백, 용암해수, 발효식품 같은 바이오 자원이 많다. 공공데이터를 분석해 보니 바이오 관련 장소의 주목도는 인기 관광지보다 낮았지만, 인기 관광지의 73% 주변에 이미 바이오 관련 장소가 있었다.",
            "가까이 있는데도 농업, 먹거리, 자연 체험으로 흩어져 있어 하나의 여행으로 보이지 않았다. 기업과 제주도 역시 이런 방문이 구매로 이어지는지 확인하기 어려웠다."
          ]
        },
        {
          "title": "코스를 고르고, 걷고, 받는 여행",
          "body": [
            "‘바이오’라는 말이 낯설 수 있어 산업 정보를 앞세우지 않았다. 코스를 고르고, 이동하고, 기록하고, 혜택을 받는 사이에 이야기를 만나도록 화면을 짰다."
          ],
          "points": [
            {
              "label": "코스 추천",
              "body": "위치와 남은 시간, 관심사를 넣으면 다 돌 수 있는 코스 하나를 제안한다."
            },
            {
              "label": "드로잉 코스",
              "body": "이동 경로가 감귤 같은 바이오 원료의 모양을 그린다. 지점마다 짧은 미션이 있다."
            },
            {
              "label": "단계형 바우처",
              "body": "방문한 곳이 늘수록 제품과 체험 혜택이 커진다."
            },
            {
              "label": "운영 대시보드",
              "body": "코스 선택, 방문, 완주, 쿠폰 사용을 기업과 운영자가 볼 수 있는 구조를 제안했다."
            }
          ]
        },
        {
          "title": "데이터와 추천 모델",
          "body": [
            "제주 POI 공공데이터, VisitJeju 관광정보, 용암해수 산업단지 데이터를 모아 장소와 좌표를 정리하고, 직접 확인한 현장 정보로 보완했다. 여행자 페르소나와 장소 특성으로 CatBoost Regressor가 예상 만족도를 예측하고, 추천 장소를 코스와 미션, 바우처로 잇는 구조를 설계했다."
          ]
        },
        {
          "title": "해커톤 결과",
          "body": [
            "홈, 조건 입력, 코스 추천, 지도 투어, 드로잉 코스와 바우처까지 이어지는 모바일 MVP를 완성해 제주 바이오 AX 해커톤에서 우수상을 받았다. UI/UX 디자인과 사용자 흐름 설계, 발표자료 제작을 담당했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "해커톤"
        },
        {
          "k": "사용 툴",
          "v": "HTML, CSS, JS, Figma, Python"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 및 프론트엔드 디자인"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "wP5sIceJL0Q",
            "label": "2026 · 연결 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1lGwf16m7RxHmH7VpNh3JtwxCkvsnhoiz",
            "label": "2026 · 연결 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "BioAx",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "Neuroscape",
      "title": "Neuroscape",
      "fullTitle": "Neuroscape",
      "context": "2026 BCM Academy AI X Media Startup Project",
      "year": "2026",
      "disciplines": [
        "media",
        "xr"
      ],
      "awards": [
        "2026 실감미디어 경진대회 최우수상 · 한국연구재단 이사장상",
        "부산국제마케팅광고제 MAD STARS IMMERSIVE MEDIA COMPETITION 2026 · GRAND PRIX",
        "BCM Academy 창의상"
      ],
      "cover": "Neuroscape-Booth",
      "thumb": "Neuroscape-Mockup",
      "lead": "교사의 짧은 휴식 시간을 위해 기획한 뇌파 연동 VR 명상 콘텐츠. EEG 입력에 따라 몰입형 공간의 형태와 움직임이 달라지는 프로토타입을 만들었다.",
      "metrics": {
        "title": "검증 결과",
        "source": "발표 자료 p.9 · 교사·교육기관 담당자 대상 PCF 검증",
        "groups": [
          {
            "kind": "stats",
            "label": "검증 대상과 문제 강도",
            "sample": "PCF(문제–고객 적합성) 검증",
            "items": [
              {
                "value": "20명+",
                "label": "교사"
              },
              {
                "value": "5명+",
                "label": "교육기관 담당자"
              },
              {
                "value": "7.6",
                "unit": "/10",
                "label": "Pain Score — 직무 스트레스와 회복 필요도"
              }
            ]
          },
          {
            "kind": "bars",
            "label": "응답 비율",
            "sample": "자료 기준",
            "items": [
              {
                "label": "문제 공감",
                "sub": "직장 내 회복 공간 부족에 공감",
                "value": 87
              },
              {
                "label": "지불 가능성",
                "sub": "담당자의 예산 또는 도입 가능성 응답",
                "value": 79
              },
              {
                "label": "Early Adopter",
                "sub": "초기 체험·실증 참여 의향",
                "value": 54.5
              }
            ]
          }
        ]
      },
      "story": [
        {
          "title": "교사의 쉬는 시간",
          "body": [
            "교사는 공강이 있어도 행정업무, 학부모 연락, 교무실의 소음과 시선에서 벗어나기 어렵다. 쉬는 시간이 있는지보다, 그 짧은 시간에 업무 환경과 마음을 분리할 수 있는지를 문제로 보았다."
          ]
        },
        {
          "title": "10분 동안의 체험",
          "body": [
            "공강과 점심시간에 쓸 수 있도록 약 10분으로 설계했다. VR을 쓰고 상태를 확인한 뒤 개인 기준선을 재고, 고정된 시점에서 명상 체험을 하고, 결과를 확인한다. 시점 이동을 최소화하고 한 공간 안에서 풍경이 바뀌게 했다."
          ]
        },
        {
          "title": "뇌파가 바꾸는 풍경",
          "body": [
            "EEG 신호는 점수로 보여 주지 않는다. TouchDesigner 비주얼의 입자, 빛, 색, 오브젝트의 움직임에 반영했다. 체험을 시작할 때 잰 상태를 기준으로 이후의 변화를 읽어, 측정값을 해석하지 않고 달라지는 풍경에 집중할 수 있다."
          ]
        },
        {
          "title": "조사와 수상",
          "body": [
            "교사 20명 이상과 교육기관 담당자 5명 이상에게 문제와 도입 가능성을 물었다. 발표 자료 기준으로 회복 공간이 부족하다는 데 87%가 공감했고, 79%가 예산이나 도입 가능성이 있다고, 54.5%가 초기 체험에 참여할 뜻이 있다고 답했다. 모두 문제 인식과 의향에 관한 응답이며 회복 효과를 측정한 결과는 아니다.",
            "팀 프로젝트로 2026 실감미디어 경진대회 최우수상(한국연구재단 이사장상), MAD STARS IMMERSIVE MEDIA COMPETITION 2026 GRAND PRIX, BCM Academy 창의상을 받았다. 프로젝트 기획과 체험 구조 설계, 인터랙티브 콘텐츠 개발에 참여했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "스타트업 경진대회"
        },
        {
          "k": "사용 툴",
          "v": "TouchDesigner, Blender, GaussianSplatting, Claude"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 및 인터랙티브 콘텐츠 개발"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "_e3P-kXF5Ds",
            "label": "2026 · Neuroscape · Video 01"
          }
        ],
        "decks": [
          {
            "id": "14aEgKFRFp5sHhzpV5MRiNV2jdBPXoddr",
            "label": "2026 · Neuroscape · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "Neuroscape",
            "label": ""
          },
          {
            "src": "Neuroscape-Presentation",
            "label": "Neuroscape · 2026 실감미디어 경진대회 현장 발표"
          }
        ],
        "clipsTitle": "Scenes",
        "clipsNote": "위 완성된 장면 · 아래 입자로 흩어지는 장면",
        "clipsNoteEn": "Top: formed scene · Bottom: dissolving into particles",
        "clips": [
          {
            "src": "assets/video/Neuroscape-live-Room.mp4",
            "poster": "Neuroscape-live-Room",
            "label": "방",
            "labelEn": "Room"
          },
          {
            "src": "assets/video/Neuroscape-live-Forest.mp4",
            "poster": "Neuroscape-live-Forest",
            "label": "숲",
            "labelEn": "Forest"
          },
          {
            "src": "assets/video/Neuroscape-live-Desert.mp4",
            "poster": "Neuroscape-live-Desert",
            "label": "사막",
            "labelEn": "Desert"
          }
        ],
        "links": []
      }
    },
    {
      "id": "BeyondTheCenter",
      "title": "Beyond The Center",
      "fullTitle": "Beyond The Center",
      "context": "제 2회 이머시브 전시회",
      "year": "2026",
      "disciplines": ["media"],
      "awards": [],
      "cover": "BeyondTheCenter",
      "thumb": "BeyondTheCenter-Thumb",
      "lead": "한 점이 시냅스와 도시의 망, 우주의 구조로 커졌다가 다시 점으로 돌아온다. 사람과 AI의 관계를 3면 프로젝션 공간에 펼친 미디어아트 작품이다.",
      "story": [
        {
          "title": "점 하나에서 시작하는 이야기",
          "body": [
            "AI는 이제 필요할 때만 꺼내 쓰는 도구라기보다 사람의 생각과 행동, 사회 시스템에 깊게 이어져 있다. 작품은 사람과 기술의 경계가 흐려지는 포스트휴머니즘의 관점에서 둘의 관계를 바라본다.",
            "메시지, 검색, 결제 같은 일상의 행동을 데이터의 가장 작은 단위인 ‘점’으로 두었다. 점은 이어져 시냅스가 되고, 도시의 망과 우주의 궤도로 커졌다가 다시 점으로 돌아온다."
          ]
        },
        {
          "title": "네 장면",
          "body": [
            "약 1분 35초 영상을 반복 상영해도 처음과 끝이 이어진다."
          ],
          "points": [
            {
              "label": "LOG",
              "body": "검은 공간에 사람의 행동 데이터를 뜻하는 점과 텍스트가 생겨난다."
            },
            {
              "label": "WEAVE",
              "body": "떨어져 있던 데이터가 이어져 시냅스가 되고 도시의 데이터망으로 커진다."
            },
            {
              "label": "COSMOS",
              "body": "연결이 별자리와 궤도로 넓어진다."
            },
            {
              "label": "LOOP",
              "body": "커진 네트워크가 다시 하나의 점으로 돌아간다."
            }
          ]
        },
        {
          "title": "세 면을 채우는 영상",
          "body": [
            "제 2회 이머시브 전시회의 3면 프로젝션 공간에 맞춰 화면이 넓어지는 방향과 오브젝트의 이동을 정했다. 관객이 데이터 구조 안에 들어온 것처럼 느끼게 하려는 연출이다.",
            "점과 선의 네트워크는 TouchDesigner로 만들고, AI로 생성한 시냅스, 도시, 우주 이미지를 영상 소스로 썼다. 블랍 트래킹과 합성으로 장면을 이었다. 사용 툴은 TouchDesigner와 MadMapper다. 전시 기획과 스토리 구조, 영상 제작에 참여했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "전시 프로젝트"
        },
        {
          "k": "사용 툴",
          "v": "TouchDesigner, MadMapper"
        },
        {
          "k": "역할",
          "v": "프로젝션 매핑 및 미디어아트 제작"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "F-boO8_qjlw",
            "label": "2026 · Beyond The Center · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1cjBZXPzT4YzQaqhe9ZykZBE1D7h4b_Ie",
            "label": "2026 · Beyond The Center · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "BeyondTheCenter",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "XrStudio",
      "title": "파국의 궤도",
      "fullTitle": "파국의 궤도",
      "context": "XR스튜디오 쇼케이스",
      "year": "2026",
      "disciplines": ["media"],
      "awards": [],
      "cover": "XrStudio",
      "thumb": "XrStudio-Thumb",
      "lead": "단테의 『신곡』에 나오는 욕망, 폭력, 배신의 세 원을 한 관계가 무너지는 과정으로 다시 읽었다. 붉은 눈과 달라지는 그래픽 형태로 세 장면을 잇는 실시간 미디어아트 작품이다.",
      "story": [
        {
          "title": "한 관계로 다시 읽은 『신곡』",
          "body": [
            "단테의 『신곡』은 죄의 종류에 따라 지옥을 나눈다. 이 작품은 애욕, 폭력, 배신의 세 지옥을 한 관계가 무너지는 과정으로 이었다. 욕망에서 시작된 감정이 폭력과 배신을 거쳐 파국에 이른다. 원작을 모르는 관객도 색과 움직임, 분위기만으로 그 흐름을 느낄 수 있게 했다."
          ]
        },
        {
          "title": "세 개의 지옥",
          "body": [
            "뒤로 갈수록 긴장이 높아지도록 오브젝트의 움직임과 형태, 색과 속도를 단계적으로 바꿨다."
          ],
          "points": [
            {
              "label": "애욕",
              "body": "끌림과 집착이 되풀이되는 움직임으로 관계 속 욕망을 표현했다."
            },
            {
              "label": "폭력",
              "body": "움직임이 빠르고 거칠어지고, 화면 안의 충돌이 커진다."
            },
            {
              "label": "배신",
              "body": "관계가 끊어지고 무너지는 인상으로 마무리된다."
            }
          ]
        },
        {
          "title": "처음과 끝의 붉은 눈",
          "body": [
            "작품은 붉은 눈으로 시작해 같은 눈으로 끝난다. 인간의 선택을 지켜보는 시선이고, 지옥이 스스로의 선택에서 나온 결과라는 뜻이다. XR스튜디오 쇼케이스를 위해 콘셉트와 시각 연출을 기획하고 TouchDesigner로 실시간 그래픽을 만들었다. 음악에는 Suno를 썼다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "전시 프로젝트"
        },
        {
          "k": "사용 툴",
          "v": "TouchDesigner, Suno"
        },
        {
          "k": "역할",
          "v": "미디어아트 기획 및 제작"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "bo1T_u7wUDk",
            "label": "2026 · 파국의 궤도 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1prjilM8YLbc1_YWmU75l4wwPsLqhfFHn",
            "label": "2026 · 파국의 궤도 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "XrStudio",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "Invader",
      "title": "Invader",
      "fullTitle": "Invader",
      "context": "유니티 프로그래밍",
      "year": "2026",
      "disciplines": ["xr"],
      "awards": [
        "학과 우수작 연합PT"
      ],
      "cover": "Invader-UI-Title",
      "thumb": "Invader-Mockup",
      "lead": "바나나를 던지는 원숭이가 드론과 싸우는 3D 아케이드 슈팅 게임. 이동, 충돌, 적 생성, 점수와 스테이지 전환을 Unity 컴포넌트로 나눠 완성했다.",
      "story": [
        {
          "title": "원숭이와 드론",
          "body": [
            "우주선 대신 원숭이가 바나나를 던져 드론을 막는다. 유니티 프로그래밍 수업에서 배운 입력, 프리팹, 충돌, 씬 전환을 한 판의 게임으로 이어 보려고 만들었다. 조작은 방향키로 위아래를 움직이고 Space로 바나나를 던지는 것뿐이다. 학과 우수작 연합PT에 선정됐다."
          ]
        },
        {
          "title": "90초 동안의 세 단계",
          "body": [
            "1단계는 줄지어 움직이는 드론을 맞히며 조작을 익힌다. 2단계에서는 드론이 플레이어를 겨냥해 쏘기 시작한다. 3단계는 1.5초마다 새 드론이 나오고, 90초까지 버티면 성공이다. 날아오는 총알은 바나나로 지울 수 있다."
          ]
        },
        {
          "title": "화면과 UI",
          "body": [
            "드론을 모두 맞혀야 다음 단계로 넘어간다는 규칙을 단계가 시작될 때 한 줄로 알려 준다. 드론이 쏘기 직전에는 조준선이 나와 피할 틈을 준다. 일시정지와 설정이 있고, 결과 화면에는 버틴 시간과 최고 점수가 나온다.",
            "버튼과 팝업은 게임 바닥의 흙과 풀을 본떠 도트로 그리고, 제목은 캐릭터처럼 복셀로 쌓았다. UI의 그래픽과 스크립트는 AI(Claude)와 함께 만들었다. 게임 배경은 에셋스토어의 American Forest 에셋이다."
          ]
        },
        {
          "title": "C#으로 짠 구조",
          "body": [
            "드론은 프리팹 하나로 세 단계를 모두 맡는다. 단계 값에 따라 움직임과 사격이 달라진다."
          ],
          "points": [
            {
              "label": "GameMaster.cs",
              "body": "제한 시간과 남은 드론 수를 보고 단계를 넘기고 성공과 실패를 정한다."
            },
            {
              "label": "Monkey.cs, Banana.cs",
              "body": "이동과 발사를 맡는다. 맞으면 소리가 끝난 뒤 실패 화면으로 넘어간다."
            },
            {
              "label": "Drone.cs",
              "body": "단계마다 이동 속도와 사격 간격을 바꾼다. 1단계는 함께 움직이고 3단계는 따로 움직인다."
            },
            {
              "label": "EnemyBullet.cs",
              "body": "플레이어를 향해 같은 속도로 곧게 날아간다. 모든 판정을 한 평면에 맞춰 3D에서도 충돌이 어긋나지 않는다."
            }
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "Unity 3D 아케이드 게임"
        },
        {
          "k": "사용 툴",
          "v": "Unity 2022.3 · C# · URP"
        },
        {
          "k": "역할",
          "v": "게임 기획 및 Unity 개발"
        },
        {
          "k": "업데이트",
          "v": "2026.12 UI 제작, AI(Claude)와 함께"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/Invader-UI.mp4",
            "label": "Invader · 플레이 영상 (1분 6초, 무음)",
            "poster": "Invader-UI-Title"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "Invader-UI-Title",
            "label": "Invader · 타이틀"
          },
          {
            "src": "Invader-UI-HowTo",
            "label": "Invader · 조작 방법"
          },
          {
            "src": "Invader-UI-Stage",
            "label": "Invader · 1단계 안내"
          },
          {
            "src": "Invader-UI-Aim",
            "label": "Invader · 드론이 쏘기 직전의 조준선"
          },
          {
            "src": "Invader-UI-Stage3",
            "label": "Invader · 3단계 안내"
          },
          {
            "src": "Invader-UI-Pause",
            "label": "Invader · 일시정지"
          },
          {
            "src": "Invader-UI-Last10",
            "label": "Invader · 마지막 10초"
          },
          {
            "src": "Invader-UI-Fail",
            "label": "Invader · 실패"
          },
          {
            "src": "Invader-UI-Success",
            "label": "Invader · 성공"
          }
        ],
        "links": [
          {
            "href": "https://github.com/yebum/Invader/blob/main/Assets/Scripts/GameMaster.cs",
            "label": "GameMaster.cs"
          },
          {
            "href": "https://github.com/yebum/Invader/blob/main/Assets/Scripts/Monkey.cs",
            "label": "Monkey.cs"
          },
          {
            "href": "https://github.com/yebum/Invader/blob/main/Assets/Scripts/Drone.cs",
            "label": "Drone.cs"
          },
          {
            "href": "https://github.com/yebum/Invader/blob/main/Assets/Scripts/EnemyBullet.cs",
            "label": "EnemyBullet.cs"
          },
          {
            "href": "https://github.com/yebum/Invader",
            "label": "GitHub"
          }
        ]
      }
    },
    {
      "id": "JalTayo",
      "title": "잘타요VR",
      "fullTitle": "잘타요VR",
      "context": "달란트 창업 경진대회",
      "year": "2026",
      "disciplines": ["xr"],
      "awards": [
        "달란트 창업 경진대회 우수상"
      ],
      "cover": "JalTayo",
      "thumb": "JalTayo-Mockup",
      "lead": "버스를 처음 혼자 타는 어린이를 위한 VR 연습. 정류장에서 기다리고, 버스 번호를 확인하고, 카드를 찍고, 벨을 누른 뒤 안전하게 내리는 순서를 직접 해볼 수 있다.",
      "story": [
        {
          "title": "처음 혼자 타는 버스",
          "body": [
            "맞벌이 가정이 늘면서 어린이가 혼자 대중교통을 타야 하는 일이 많아졌다. 안전교육은 영상이나 이론이 중심이라, 카드를 찍고 벨을 누르고 내리는 일은 실제 버스에서 처음 해 보게 된다. 잘타요VR은 그 순서를 미리 몸으로 연습하는 콘텐츠다."
          ]
        },
        {
          "title": "두 번의 버스",
          "body": [
            "파란 버스 101번으로 푸른공원까지 간 뒤, 횡단보도를 건너 초록 버스 7번으로 갈아탄다. 첫 구간은 안내를 따라 하고, 두 번째 구간은 지도를 보며 혼자 한다. 줄 서기부터 번호 확인, 카드 태그, 하차벨, 하차, 초록불에 건너기까지 실제 순서를 그대로 따른다."
          ]
        },
        {
          "title": "실수해도 괜찮은 연습",
          "body": [
            "번호가 비슷한 다른 버스를 먼저 보내 번호를 끝까지 읽게 했다. 노란 선을 넘거나 엉뚱한 정류장에서 내리면 그 자리에서 이유를 한 줄로 알려 준다. 안내는 글과 음성, 화면 표시를 함께 쓴다.",
            "마지막에는 버스 면허증이 나온다. 아홉 가지 행동을 혼자 했는지, 도움을 받았는지 도장으로 보여 주고, 칭찬 한 가지와 다음에 연습할 한 가지를 적어 준다. 결과는 교사용 기록 파일에도 남는다."
          ]
        },
        {
          "title": "어지럽지 않게",
          "body": [
            "앉은 아이와 키가 작은 아이를 위한 시점 높이 조절, 비네팅, 스냅 회전을 넣었다. Quest만으로 돌아가도록 버스 메쉬를 합치고 포비에이티드 렌더링을 적용해 끊김을 줄였다.",
            "이 콘텐츠를 바탕으로 만든 창업 계획으로 달란트 창업 경진대회에서 우수상을 받았다. 2026년 11월에 체험 흐름을 다시 설계했고, 12월에는 학교 앞 동네와 버스, 사람, 안내판을 모두 새 모습으로 바꿨다. 영상과 사진은 이 버전이다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "창업 경진대회"
        },
        {
          "k": "사용 툴",
          "v": "Unity, Blender"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 및 VR 개발"
        },
        {
          "k": "진행 상태",
          "v": "2026.12 개발 버전 업데이트 중"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/JalTayo-Playthrough-20261225.mp4",
            "label": "잘타요VR · 전체 플레이 영상 (에디터 녹화, 4분 35초)",
            "poster": "JalTayo-Playthrough"
          }
        ],
        "decks": [
          {
            "src": "assets/pdf/JalTayoVR-IR-Deck-2026.pdf",
            "label": "2026 · 잘타요VR · IR 계획서"
          }
        ],
        "images": [
          {
            "src": "JalTayo",
            "label": ""
          },
          {"src": "JalTayo-Practice", "label": "잘타요VR · 손 연습 (카드 태그와 하차벨)"},
          {"src": "JalTayo-Mission", "label": "잘타요VR · 오늘의 미션 카드"},
          {"src": "JalTayo-Walk", "label": "잘타요VR · 학교 앞 정류장으로 걸어가기"},
          {"src": "JalTayo-NumberCheck", "label": "잘타요VR · 번호가 다른 버스 보내기"},
          {"src": "JalTayo-TagIn", "label": "잘타요VR · 버스에 타서 카드 태그"},
          {"src": "JalTayo-Priority", "label": "잘타요VR · 노약자석·임산부 배려석 퀴즈"},
          {"src": "JalTayo-Announce", "label": "잘타요VR · 정류장 방송 듣고 하차벨 누르기"},
          {"src": "JalTayo-Crosswalk", "label": "잘타요VR · 초록불에 횡단보도 건너기"},
          {"src": "JalTayo-Transfer", "label": "잘타요VR · 7번 초록 버스 번호 확인"},
          {"src": "JalTayo-Licence", "label": "잘타요VR · 버스 면허증 결과판"}
        ],
        "links": []
      }
    },
    {
      "id": "PiratesStorm",
      "title": "PiratesStorm",
      "fullTitle": "Pirates Storm",
      "context": "유니티 프로그래밍",
      "year": "2026",
      "disciplines": ["xr"],
      "awards": [
        "학과 우수작 연합PT"
      ],
      "cover": "PiratesStorm-UI-Title",
      "thumb": "PiratesStorm-Mockup",
      "lead": "해적선을 움직여 함대를 뚫고 코인을 모은 뒤 보스를 쓰러뜨리는 2D 세로 슈팅 게임. 유니티 에셋스토어의 무료 템플릿에 보스전과 보물상자를 추가해 만들었다.",
      "story": [
        {
          "title": "템플릿에서 출발한 게임",
          "body": [
            "유니티 프로그래밍 수업에서 에셋스토어의 무료 템플릿 Space Shooter Template FREE를 바탕으로 만들었다. 배의 이동과 자동 발사, 4단계로 강해지는 무기, 정해진 시각에 나오는 적과 곡선 경로, 반복되는 배경은 템플릿에 들어 있는 기능이다.",
            "템플릿에는 끝이 없어서 적을 모두 물리쳐도 게임이 계속된다. 우주선 전투를 해적선의 항해로 바꾸고 목표와 끝을 만들어 넣었다."
          ]
        },
        {
          "title": "보스와 보물상자",
          "body": [
            "60초 동안 함대와 싸우면 보스가 나온다. 보스는 체력이 60이고, 정해진 경로를 돌면서 포를 쏜다. 쓰러뜨리면 보물상자가 천천히 내려오고, 배가 상자에 닿으면 성공이다. 배는 세 번 맞으면 침몰하고, 한 번 맞으면 2초 동안 무적이 된다. 적을 격침하면 점수가 오르고 가끔 코인이 나온다.",
            "보스는 템플릿의 적 스크립트(Enemy.cs)에 보스 구분 값을 더해 만들었고, 보물상자(TreasureChest.cs)는 여러 번 닿아도 한 번만 처리되게 했다."
          ]
        },
        {
          "title": "화면과 UI",
          "body": [
            "싸우는 동안 보스까지 남은 시간과 대포 단계가 보이고, 보스가 나오면 체력이 함께 나온다. 보물상자 옆에는 획득하라는 안내가 붙어 다음에 할 일을 알 수 있다. 시작 화면에서 게임 방법을 볼 수 있고, 결과 화면에서 바로 다시 시작할 수 있다.",
            "UI의 그래픽과 스크립트는 AI(Claude)와 함께 만들었다. 게임에 나오는 보스와 적 배, 배경 그림의 일부는 이미지 생성 AI로 만들었다."
          ]
        },
        {
          "title": "배경이 겹치던 문제",
          "body": [
            "테스트하다가 배경이 끊기거나 겹쳐 보였다. 좌표를 로그로 찍어 보니 부모 오브젝트의 Scale 때문에 위치가 다르게 계산되고 있어서 고쳤다. 완성한 게임은 학과 우수작 연합PT에 선정됐다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "Unity 2D 슈팅 게임"
        },
        {
          "k": "사용 툴",
          "v": "Unity 2022.3 · C# · URP"
        },
        {
          "k": "바탕 템플릿",
          "v": "Space Shooter Template FREE (유니티 에셋스토어)"
        },
        {
          "k": "역할",
          "v": "게임 기획 · 보스전과 보물상자 추가 · UI 제작"
        },
        {
          "k": "업데이트",
          "v": "2026.12 UI 제작, AI(Claude)와 함께"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "local",
            "src": "assets/video/PiratesStorm-UI.mp4",
            "label": "Pirates Storm · 플레이 영상 (1분 8초, 무음)",
            "poster": "PiratesStorm-UI-Title"
          }
        ],
        "decks": [],
        "images": [
          {
            "src": "PiratesStorm-UI-Title",
            "label": "Pirates Storm · 타이틀"
          },
          {
            "src": "PiratesStorm-UI-HowTo",
            "label": "Pirates Storm · 게임 방법"
          },
          {
            "src": "PiratesStorm-UI-Battle",
            "label": "Pirates Storm · 전투"
          },
          {
            "src": "PiratesStorm-UI-Pause",
            "label": "Pirates Storm · 일시정지"
          },
          {
            "src": "PiratesStorm-UI-Boss",
            "label": "Pirates Storm · 보스전"
          },
          {
            "src": "PiratesStorm-UI-Chest",
            "label": "Pirates Storm · 보물상자 안내"
          },
          {
            "src": "PiratesStorm-UI-GameOver",
            "label": "Pirates Storm · 게임 오버"
          },
          {
            "src": "PiratesStorm-UI-Success",
            "label": "Pirates Storm · 보물 획득"
          }
        ],
        "links": [
          {
            "href": "https://github.com/yebum/PiratesStorm/blob/main/Assets/MySpaceShooter/Scipts/Enemy.cs",
            "label": "Enemy.cs"
          },
          {
            "href": "https://github.com/yebum/PiratesStorm/blob/main/Assets/Pirates/Scripts/TreasureChest.cs",
            "label": "TreasureChest.cs"
          },
          {
            "href": "https://github.com/yebum/PiratesStorm",
            "label": "GitHub"
          },
          {
            "href": "https://assetstore.unity.com/packages/templates/packs/space-shooter-free-107260",
            "label": "Space Shooter Template FREE · DinV Studio"
          }
        ]
      }
    },
    {
      "id": "TeamPL",
      "title": "팀플!",
      "fullTitle": "팀플!",
      "context": "제 3회 COSS 스타트업 경진대회",
      "year": "2026",
      "disciplines": ["ux"],
      "awards": [
        "COSS 스타트업 경진대회 우수상"
      ],
      "cover": "TeamPL-Site",
      "thumb": "TeamPL-Mockup",
      "lead": "회의에 빠진 팀원이 회의록만 보고는 놓치기 쉬운 결정의 이유를 따라잡도록 기획한 서비스. 논의 흐름을 요약하고, 다시 보여주고, 할 일로 옮기는 화면을 설계했다.",
      "story": [
        {
          "title": "회의에 빠진 다음 날",
          "body": [
            "대학생 팀 프로젝트에서는 수업 시간표와 아르바이트 때문에 모두가 매번 모이기 어렵다. 빠진 사람은 회의록을 받지만, 왜 그렇게 정해졌는지는 알기 어려운 채로 다음 작업을 이어 간다. 팀플!은 결정의 이유까지 따라잡게 해 주는 서비스로 기획했다."
          ]
        },
        {
          "title": "회의를 따라잡는 네 가지 기능",
          "body": [
            "지난 회의에 빠진 팀원의 하루를 시나리오로 쓰고, 거기서 필요한 기능을 뽑았다. 약 5분 안에 지난 회의의 흐름과 내가 할 일을 알게 되는 것을 목표로 했다."
          ],
          "points": [
            {
              "label": "회의 흐름 요약",
              "body": "논의가 전개된 순서와 결정을 중심으로 정리한다."
            },
            {
              "label": "맥락 리플레이",
              "body": "팀원 캐릭터들이 대화하듯 회의를 다시 보여 준다."
            },
            {
              "label": "업무 카드",
              "body": "회의에서 정한 내용을 할 일로 옮긴다."
            },
            {
              "label": "AI 질문",
              "body": "빠진 사람이 궁금한 점을 바로 물어본다."
            }
          ]
        },
        {
          "title": "경진대회에 낸 데모",
          "body": [
            "시연을 생각해 외부 툴 연동보다 웹 데모에 집중했다. 랜딩페이지, 회의 업로드, AI 분석, 흐름 요약, 맥락 리플레이, 업무 카드의 여섯 화면이다. 프로젝트 기획과 발표 자료를 맡았고, 제3회 COSS 스타트업 경진대회에서 우수상을 받았다."
          ]
        },
        {
          "title": "다시 만든 웹사이트와 데모",
          "body": [
            "대회가 끝난 뒤 웹사이트와 데모를 한 가지 디자인으로 다시 만들었다. 검정 배경에 코발트 그라디언트, 둥근 진회색 카드로 분위기를 정하고, Figma에서 웹사이트 10개 섹션과 데모 7개 화면을 확정한 뒤 웹으로 옮겼다.",
            "데모는 회의에 빠진 팀원이 돌아오는 순서로 이어진다. 3분 캐치업, 회의 올리기와 분석, 회의록, 역할과 마감, 다음 회의 시간까지 실제로 눌러 볼 수 있다. 모바일에서는 아래쪽 탭바로 같은 흐름을 쓴다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "스타트업 경진대회"
        },
        {
          "k": "사용 툴",
          "v": "ChatGPT, Figma, Stitch, HTML·CSS·JS, Vercel"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획, 발표 자료 제작, 웹사이트·데모 리디자인"
        }
      ],
      "media": {
        "films": [],
        "decks": [
          {
            "id": "1vUOMus0FEbTqhQKHVSmslc3Jl8AiEQYA",
            "label": "2026 · 팀플! · Presentation 01"
          }
        ],
        "live": [
          {
            "src": "https://teampl-site.vercel.app/",
            "heading": "Live website",
            "label": "팀플! 서비스 웹사이트",
            "labelEn": "TeamPL! service website",
            "note": "실제 웹사이트입니다. 안에서 스크롤해 보세요.",
            "noteEn": "The live website. Scroll inside it."
          },
          {
            "src": "https://teampl-site.vercel.app/demo/",
            "heading": "Live demo",
            "label": "팀플! 인터랙티브 데모",
            "labelEn": "TeamPL! interactive demo",
            "note": "실제로 동작하는 웹 데모입니다. 이 안에서 바로 눌러 보세요.",
            "noteEn": "The working web demo. Try it right here.",
            "caption": "진행 상태는 브라우저에 저장되며, 데모 메뉴의 「데모 초기화」로 되돌릴 수 있습니다.",
            "captionEn": "Progress is saved in your browser; use “Reset demo” in the demo menu to start over."
          }
        ],
        "images": [
          {
            "src": "TeamPL-DemoCatchup",
            "label": "데모 · 3분 캐치업"
          },
          {
            "src": "TeamPL-DemoHome",
            "label": "데모 · 홈 대시보드"
          },
          {
            "src": "TeamPL-DemoMobile",
            "label": "데모 · 모바일 화면"
          },
          {
            "src": "TeamPL",
            "label": "IR 덱 표지"
          }
        ],
        "links": [
          {
            "href": "https://teampl-site.vercel.app/demo/",
            "label": "Interactive demo"
          },
          {
            "href": "https://teampl-site.vercel.app/",
            "label": "Website"
          }
        ]
      }
    },
    {
      "id": "dndn",
      "title": "든든AI",
      "fullTitle": "든든AI",
      "context": "Y-Startup",
      "year": "2026",
      "disciplines": ["ux"],
      "awards": [],
      "cover": "dndn",
      "thumb": "dndn-Mockup",
      "lead": "영상 제작이 낯선 중장년층도 짧은 영상을 만들 수 있도록 기획한 AI 서비스. 아이디어부터 대본, 영상 제작과 업로드까지 단계를 단순하게 나눈 UI/UX를 맡았다.",
      "metrics": {
        "title": "6주 실증 실험",
        "source": "발표 자료 p.8–10 · 팀 검증 결과",
        "groups": [
          {
            "kind": "bars",
            "label": "중장년층 설문",
            "sample": "구글폼 설문 50명",
            "items": [
              {
                "label": "통합된 AI 툴 필요",
                "value": 90
              },
              {
                "label": "유료 사용 의향",
                "value": 80
              },
              {
                "label": "부업 고민 경험",
                "value": 70
              },
              {
                "label": "AI 사용이 어렵다",
                "value": 65
              }
            ]
          },
          {
            "kind": "stats",
            "label": "유튜브 채널 PoC",
            "sample": "5일 내 채널 개설 후 든든AI로 영상 제작",
            "items": [
              {
                "value": "1만 회+",
                "label": "5일 누적 조회수"
              },
              {
                "value": "10분 이내",
                "label": "영상 1편 제작 시간"
              }
            ]
          },
          {
            "kind": "stats",
            "label": "오프라인 실습 특강",
            "sample": "협력업체 중년유튜브학교 수강생",
            "items": [
              {
                "value": "24시간",
                "label": "모집 정원 마감까지"
              },
              {
                "value": "1시간",
                "label": "수강생 영상 제작·발행 성공까지"
              }
            ]
          }
        ]
      },
      "story": [
        {
          "title": "영상 제작이 낯선 사람들",
          "body": [
            "유튜브 쇼츠와 틱톡이 커지면서 개인이 영상으로 수익을 낼 기회가 늘었다. 하지만 기획과 편집에는 여전히 시간과 기술이 필요하고, 제작 도구가 낯선 중장년층에게는 시작부터 어렵다."
          ]
        },
        {
          "title": "몇 단계로 줄인 앱",
          "body": [
            "아이디어를 고르고, 대본을 만들고, 짧은 영상을 만들어 올린다. 처음 해 보는 사람도 순서대로 따라가면 끝나도록 단계를 나눴다. 복잡한 기능보다 알아보기 쉬운 흐름을 먼저 생각했다.",
            "생성형 AI가 영상을 만드는 동안에는 기다려야 한다. 그 사이에 앱을 떠나지 않도록 진행 상태를 알려 주는 로딩 화면과 인터랙션을 따로 디자인했다. 외부 참여자로 합류해 Figma로 UI/UX 기획과 디자인을 맡았다."
          ]
        },
        {
          "title": "6주 동안의 실증",
          "body": [
            "팀은 6주 동안 설문과 커뮤니티, 실제 제작, 오프라인 교육으로 서비스를 확인했다. 중장년층 50명 설문에서 90%가 통합된 AI 툴이 필요하다고 답했고, 80%가 유료로 쓸 뜻이 있다고 했다. 새로 연 유튜브 채널은 5일 안에 누적 조회수 1만 회를 넘겼다.",
            "오프라인 특강은 모집 24시간 안에 정원이 찼고, 수강생은 1시간 안에 영상을 만들어 올렸다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "창업 경진대회"
        },
        {
          "k": "사용 툴",
          "v": "Figma"
        },
        {
          "k": "역할",
          "v": "UI/UX 기획 및 디자인"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "YoNpgE3ONRM",
            "label": "2026 · 든든AI · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1tfKhd0_O-NiNJvgiWghQEl2nztwo0W11",
            "label": "2026 · 든든AI · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "dndn",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "CITY",
      "title": "CITY",
      "fullTitle": "CITY: Civic Innovation Through You",
      "context": "NextGen Startup Challenge",
      "year": "2026",
      "disciplines": ["ux"],
      "awards": [
        "NextGen Startup Challenge 3rd Prize"
      ],
      "cover": "CITY-Site",
      "thumb": "CITY-Mockup",
      "lead": "시민이 도시 문제를 제안하고 토론한 뒤 시청의 결정까지 확인하는 참여 플랫폼. 주민 화면과 행정 화면을 함께 설계해 제안이 어디까지 진행됐는지 보이도록 했다.",
      "metrics": {
        "title": "주민 검증",
        "source": "발표 자료 p.3, p.31",
        "groups": [
          {
            "kind": "stats",
            "label": "문제 근거",
            "sample": "발표 자료에 인용된 시민 설문",
            "items": [
              {
                "value": "85%",
                "label": "공공기관이 시민 의견을 중요하게 여기지 않는다고 느끼는 시민"
              }
            ]
          },
          {
            "kind": "stack",
            "label": "콘셉트 반응",
            "sample": "지역 주민 18명 · 콘셉트 설명 후 약 3분 인터뷰",
            "items": [
              {
                "label": "긍정",
                "value": 61,
                "n": 11,
                "sub": "진행 상황의 투명한 공유, 보상 기반 참여 동기"
              },
              {
                "label": "중립",
                "value": 28,
                "n": 5,
                "sub": "운영 지속성과 인력, 보상 모델 검증 필요"
              },
              {
                "label": "부정",
                "value": 11,
                "n": 2,
                "sub": "투표 조작 우려, 프라이버시와 참여 피로"
              }
            ]
          }
        ]
      },
      "story": [
        {
          "title": "민원을 넣은 다음",
          "body": [
            "지금의 민원은 시민이 의견을 보내는 것으로 끝나는 경우가 많다. 어디까지 검토됐는지, 왜 그렇게 결정됐는지 보이지 않아 계속 참여하기 어렵다. CITY는 제안 이후의 과정을 화면에 남기는 플랫폼이다."
          ]
        },
        {
          "title": "주민 화면과 시청 화면",
          "body": [
            "주민은 도시 문제를 올리고, 다른 의견을 읽고, 토론과 투표에 참여한다. 내 아이디어가 제안, 검토, 결정 중 어디에 있는지 언제든 볼 수 있다. 시청은 여러 제보를 하나의 주제로 묶은 우선순위 신호를 본다. 채택이든 보류든 이유를 함께 적어야만 결정을 공개할 수 있다.",
            "배지는 참여하면 얻지만 영향력 순위는 아이디어가 채택될 때만 오른다."
          ]
        },
        {
          "title": "미국 팀과 함께한 인터뷰",
          "body": [
            "미국 대학생들이 진행하던 프로젝트에 한국 팀원으로 합류해 서비스 구조와 기능, 시민 참여 흐름을 맡았다. 지역 주민 18명에게 콘셉트를 설명하고 약 3분씩 인터뷰했다. 11명이 긍정, 5명이 중립, 2명이 부정으로 답했다.",
            "진행 상황이 투명하게 보이는 점과 보상을 좋게 본 사람이 많았고, 운영 지속성과 보상 모델, 프라이버시는 보완할 점으로 남았다. NextGen Startup Challenge 최종 발표에서 3rd Prize를 받았다."
          ]
        },
        {
          "title": "다시 만든 웹 프로토타입",
          "body": [
            "대회 이후 Figma 시안을 바탕으로 웹 프로토타입을 새로 만들었다. 이 페이지에서 주민 화면과 시청 화면을 직접 눌러 볼 수 있다. 미국 팀과 함께한 프로젝트라 영어가 기본이고 한국어로 바꿀 수 있다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "창업 경진대회"
        },
        {
          "k": "사용 도구",
          "v": "Figma, PowerPoint, HTML·CSS·JS, Vercel"
        },
        {
          "k": "역할",
          "v": "서비스 기획 · UX/UI 디자인 · 웹 프로토타입 재제작"
        }
      ],
      "media": {
        "live": [
          {
            "src": "https://city-civic.vercel.app/",
            "heading": "Live website",
            "label": "CITY 웹 프로토타입",
            "labelEn": "CITY web prototype",
            "note": "실제로 동작하는 소개 사이트입니다. 오른쪽 휴대폰 화면의 앱도 이 안에서 바로 눌러 볼 수 있습니다.",
            "noteEn": "The working website. The phone on the right runs the app, so you can tap through it right here.",
            "caption": "영어가 기본이며, 상단의 「한국어」 버튼으로 바꿀 수 있습니다. 진행 상태는 브라우저에 저장됩니다.",
            "captionEn": "English by default; switch with the 한국어 button at the top. Progress is saved in your browser."
          },
          {
            "src": "https://city-civic.vercel.app/demo/",
            "mode": "mobile",
            "heading": "Live demo",
            "label": "CITY 인터랙티브 데모",
            "labelEn": "CITY interactive demo",
            "note": "앱만 따로 띄운 데모입니다. 홈의 「전체 흐름 따라 해 보기」를 따라 주소 인증, 아이디어 제안, 투표, 시청의 결정 공개까지 차례로 눌러 보세요.",
            "noteEn": "The app on its own, in a phone view. Follow “Try the full loop” on the home screen: verify your address, submit an idea, vote, then publish a decision as the city.",
            "caption": "영어가 기본이며, 시작 화면의 「한국어」 버튼이나 내 정보 › 언어에서 바꿀 수 있습니다. 새 창으로 열면 화면 바로가기와 데모 초기화 패널이 함께 나옵니다.",
            "captionEn": "English by default; switch with the 한국어 button on the first screen or Me › Language. Opened in a new window, it adds a screen list and a demo reset."
          }
        ],
        "films": [
          {
            "kind": "youtube",
            "id": "4AX5Xxhnpgo",
            "label": "2026 · CITY: Civic Innovation Through You · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1pDGy4QFKj2mA4kPbb1UaeIiLeWrnDanh",
            "label": "2026 · CITY: Civic Innovation Through You · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "CITY-AppResident",
            "label": "웹 프로토타입 · 주민 화면"
          },
          {
            "src": "CITY-AppCity",
            "label": "웹 프로토타입 · 시청 화면과 결정 공개"
          },
          {
            "src": "CITY01",
            "label": "발표 덱 표지"
          }
        ],
        "links": [
          {
            "href": "https://city-civic.vercel.app/demo/",
            "label": "Interactive demo"
          },
          {
            "href": "https://city-civic.vercel.app/",
            "label": "Live website"
          }
        ]
      }
    },
    {
      "id": "Jeonger",
      "title": "Jeonger",
      "fullTitle": "Jeonger",
      "context": "Think City 2026 Hackathon",
      "year": "2026",
      "disciplines": ["ux"],
      "awards": [
        "ThinkCity 2026 Community Impact Award"
      ],
      "cover": "Jeonger-Site-EN",
      "thumb": "Jeonger-Mockup",
      "lead": "일상에서 도움이 필요한 어르신과 가까운 이웃을 연결하는 서비스. 말로 부탁하면 AI 도우미가 바로 해결할 수 있는 일과 사람의 도움이 필요한 일을 나누고, 거리와 기술에 맞는 이웃을 찾는다.",
      "story": [
        {
          "title": "두 나라에서 찾은 같은 문제",
          "body": [
            "한국과 미국 팀원이 해커톤에서 함께 이야기하다가 두 사회에 같은 문제가 있다는 것을 알았다. 혼자 사는 어르신은 늘고, 일상에서 도움이 필요한 사람과 도울 수 있는 이웃은 서로를 모른다. 행정만으로 채우기 어려운 자리에 이웃을 잇기로 했다."
          ]
        },
        {
          "title": "말로 부탁하는 서비스",
          "body": [
            "어르신이 말로 부탁하면 AI 도우미 ‘정이’가 바로 풀 수 있는 일과 사람 손이 필요한 일을 나눈다. 사람이 필요한 일은 기술과 거리를 보고 가까운 이웃에게 이어 준다.",
            "글씨는 크게 하고, 이웃의 신원 확인과 안전 교육 여부를 표시했다. 한 번의 심부름으로 끝나지 않도록 ‘함께한 날’이 달력에 쌓인다."
          ]
        },
        {
          "title": "해커톤에서",
          "body": [
            "서비스 기획을 맡아 구조와 사용자 흐름을 정리하고 Figma로 발표 문서를 만들었다. 정해진 시간 안에 언어와 문화가 다른 팀원들과 의견을 맞췄고, ThinkCity 2026에서 Community Impact Award를 받았다."
          ]
        },
        {
          "title": "다시 만든 웹 프로토타입",
          "body": [
            "해커톤 이후 웹 프로토타입을 처음부터 다시 만들었다. 라벤더 배경과 얼굴이 있는 둥근 캐릭터, 보라색 알약 버튼으로 친근한 분위기를 정하고 Figma 시안을 먼저 확정했다. 어르신 화면과 이웃 화면을 이 페이지에서 바로 써 볼 수 있다. 영어가 기본이고 어디서든 한국어로 바꿀 수 있다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "해커톤"
        },
        {
          "k": "사용 도구",
          "v": "Figma, HTML·CSS·JS, Leaflet, Vercel"
        },
        {
          "k": "역할",
          "v": "서비스 기획 · 발표 문서 제작 · 웹 프로토타입 재제작"
        }
      ],
      "media": {
        "live": [
          {
            "src": "https://jeonger.vercel.app/",
            "heading": "Live website",
            "label": "Jeonger 웹 프로토타입",
            "labelEn": "Jeonger web prototype",
            "note": "실제로 동작하는 웹 프로토타입입니다. 어르신 화면과 이웃 화면을 이 안에서 바로 눌러 보세요.",
            "noteEn": "The working web prototype. Try both the resident and the helper side right here.",
            "caption": "영어가 기본이며, 상단의 「한국어」 버튼이나 앱의 내 정보 › 언어에서 한국어로 바꿀 수 있습니다. 진행 상태는 브라우저에 저장되며, 내 정보 메뉴에서 처음 화면으로 되돌릴 수 있습니다.",
            "captionEn": "English by default; switch to Korean with the 한국어 button or Me › Language in the app. Progress is saved in your browser, and the Me menu takes you back to the start."
          },
          {
            "src": "https://jeonger.vercel.app/demo/",
            "mode": "mobile",
            "heading": "Live demo",
            "label": "Jeonger 인터랙티브 데모",
            "labelEn": "Jeonger interactive demo",
            "note": "앱만 따로 띄운 데모입니다. 어르신과 이웃 도우미 화면을 휴대폰 화면 그대로 눌러 보세요.",
            "noteEn": "The app on its own, in a phone view. Tap through the resident and helper screens.",
            "caption": "영어가 기본이며, 시작 화면의 「한국어」 버튼이나 내 정보 › 언어에서 바꿀 수 있습니다. 새 창으로 열면 화면 바로가기와 데모 초기화 패널이 함께 나옵니다.",
            "captionEn": "English by default; switch with the 한국어 button on the first screen or Me › Language. Opened in a new window, it adds a screen list and a demo reset."
          }
        ],
        "films": [],
        "decks": [
          {
            "id": "1SEB_wZJ091y3TBxCYEev0TQSTiCqqPdu",
            "label": "2026 · Jeonger · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "Jeonger-AppSenior-EN",
            "label": "웹 프로토타입 · 어르신 화면"
          },
          {
            "src": "Jeonger-AppHelper-EN",
            "label": "웹 프로토타입 · 이웃 도우미 화면"
          },
          {
            "src": "Jeonger",
            "label": "발표 덱 표지"
          }
        ],
        "links": [
          {
            "href": "https://jeonger.vercel.app/demo/",
            "label": "Interactive demo"
          },
          {
            "href": "https://jeonger.vercel.app/",
            "label": "Website"
          }
        ]
      }
    },
    {
      "id": "toss",
      "title": "토스증권 광고",
      "fullTitle": "토스증권 광고",
      "context": "3D모션그래픽스",
      "year": "2025",
      "disciplines": ["motion"],
      "awards": [
        "학과 우수작 연합PT"
      ],
      "cover": "toss",
      "thumb": "toss-Mockup",
      "lead": "토스증권의 ‘모두를 위한 투자’를 주제로 만든 3D 모션그래픽 광고. 스마트폰 화면과 그래프, 아이콘이 움직이며 투자 과정을 친근하게 보여준다.",
      "story": [
        {
          "title": "모두를 위한 투자",
          "body": [
            "토스증권은 간편한 화면과 접근성을 내세우는 브랜드다. ‘모두를 위한 투자’라는 말을 어렵지 않게 보여 주려고, 스마트폰 화면과 그래프, 아이콘이 차례로 움직이며 투자 과정을 따라가는 광고를 만들었다."
          ]
        },
        {
          "title": "끊기지 않는 장면",
          "body": [
            "스토리보드로 전체 흐름을 먼저 정했다. 한 장면의 오브젝트가 다음 장면으로 이어지도록 카메라와 움직임을 맞춰, 컷이 나뉜 느낌이 들지 않게 했다. 3D 오브젝트 사이에 2D 그래픽을 섞어 화면의 균형을 잡았다."
          ]
        },
        {
          "title": "모델링부터 합성까지",
          "body": [
            "Blender와 Maya로 스마트폰과 금융 그래프, 아이콘을 직접 모델링하고 텍스처를 입혔다. After Effects에서 렌더와 그래픽을 합성하고 색감과 타이밍을 다듬었다. 3D모션그래픽스 수업의 학과 우수작으로 뽑혀 연합 PT에서 발표했다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "3D모션그래픽 광고"
        },
        {
          "k": "사용 도구",
          "v": "Figma · Blender · After Effects · Premiere Pro"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 제작 · 발표"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "ZopMM2QZTKg",
            "label": "2025 · 토스증권 광고 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1Su_Uf8-D8JcqjWiwdS3QK164y_9119wK",
            "label": "2025 · 토스증권 광고 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "toss",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "sds",
      "title": "스대살",
      "fullTitle": "스대살: 스위스에서 대학생으로 살아남기",
      "context": "콘텐츠디자인",
      "year": "2025",
      "disciplines": ["ux"],
      "awards": [],
      "cover": "sds",
      "thumb": "sds-Mockup",
      "lead": "스위스에 사는 유학생을 위해 생활 정보, 언어 교류, 커뮤니티와 생활 마켓을 한곳에 모은 웹 서비스 디자인.",
      "story": [
        {
          "title": "스위스에서 유학생이 겪는 일",
          "body": [
            "스위스는 생활비가 높고 문화 차이도 커서, 처음 온 학생이 현지에서 필요한 정보를 찾기 어렵다. 언어 장벽까지 있으면 도움을 구할 사람을 만나기도 쉽지 않다. 해외 생활 정보 서비스와 커뮤니티를 조사해 필요한 기능을 정했다."
          ]
        },
        {
          "title": "네 가지 메뉴",
          "body": [
            "정보를 찾다가 다른 학생과도 이어지도록 네 기능을 한 서비스에 묶었다."
          ],
          "points": [
            {
              "label": "생활 정보",
              "body": "스위스 생활에 필요한 정보를 모아 보여 준다."
            },
            {
              "label": "언어 교류",
              "body": "유학생끼리 서로의 언어를 배우는 프로그램이다."
            },
            {
              "label": "커뮤니티",
              "body": "경험과 정보를 나눈다."
            },
            {
              "label": "생활 마켓",
              "body": "현지 생활에 필요한 정보를 주고받는 마켓이다."
            }
          ]
        },
        {
          "title": "웹 화면",
          "body": [
            "사용자 흐름을 짠 뒤 Figma로 실제 서비스 형태의 웹 UI를 만들었다. 색과 글자, 레이아웃 규칙을 정리해 네 메뉴가 한 서비스로 보이게 했다. 기획부터 제작, 발표까지 맡았다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "웹 디자인"
        },
        {
          "k": "사용 도구",
          "v": "Figma"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 제작 · 발표"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "k1sjn-lrOUE",
            "label": "2025 · 스대살: 스위스에서 대학생으로 살아남기 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1HrcltPkX0Wb9poozIlV3RdgQ8YHSkgBR",
            "label": "2025 · 스대살: 스위스에서 대학생으로 살아남기 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "sds",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "supporters",
      "title": "슈퍼플레이 서포터즈 2기",
      "fullTitle": "슈퍼플레이 서포터즈 2기",
      "context": "슈퍼플레이",
      "year": "2025",
      "disciplines": ["motion"],
      "awards": [],
      "cover": "supporters",
      "thumb": "supporters-Mockup",
      "lead": "슈퍼플레이 서포터즈 2기로 게임 문화 공간 다섯 곳을 직접 찾아가 카드뉴스 두 편과 영상 세 편으로 소개했다. 공간마다 무엇을 보여줄지 정하고 촬영·편집했다.",
      "story": [
        {
          "title": "직접 찾아간 다섯 곳",
          "body": [
            "슈퍼플레이 서포터즈 2기로 게임 팬들이 실제로 갈 수 있는 공간을 찾아가 카드뉴스 두 편과 영상 세 편으로 소개했다."
          ],
          "points": [
            {
              "label": "카드뉴스, 슈퍼플레이 의왕점",
              "body": "굿즈샵, 게이밍 장비, 게임 체험 공간을 매장을 둘러보는 순서대로 담았다."
            },
            {
              "label": "카드뉴스, T1 베이스캠프 PC방",
              "body": "위치와 운영시간, 시설, 굿즈, 식음 메뉴를 차례로 보여 주고 붉은색으로 e-sports 분위기를 냈다."
            },
            {
              "label": "영상, PUBG 성수",
              "body": "매장을 찾아가 체험하는 브이로그다. 촬영과 편집을 맡았다."
            },
            {
              "label": "영상, 메이플 아지트",
              "body": "새로 연 매장에서 일일 아르바이트를 해 보는 영상이다. 편집을 맡았다."
            },
            {
              "label": "영상, 홍대 슈퍼플레이",
              "body": "직원 인터뷰와 매장 장면을 엮은 영상이다. 편집을 맡았다."
            }
          ]
        },
        {
          "title": "카드뉴스와 영상의 차이",
          "body": [
            "카드뉴스는 SNS에서 빠르게 넘겨 보기 때문에 필요한 정보가 먼저 보이게 정리했다. 영상은 가 보지 않은 사람도 분위기를 알 수 있도록 공간을 돌아다니는 흐름을 살렸다. Figma, After Effects, Premiere Pro로 만들었다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "콘텐츠 제작"
        },
        {
          "k": "사용 도구",
          "v": "Figma · After Effects · Premiere Pro"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 제작"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "Kt5bfUfRhF4",
            "label": "2025 · 슈퍼플레이 서포터즈 2기 · Video 01"
          },
          {
            "kind": "youtube",
            "id": "Od628ih6_Dc",
            "label": "2025 · 슈퍼플레이 서포터즈 2기 · Video 02"
          },
          {
            "kind": "youtube",
            "id": "sQVPFUkcPnk",
            "label": "2025 · 슈퍼플레이 서포터즈 2기 · Video 03"
          }
        ],
        "decks": [
          {
            "id": "1LSL1heUjAEidimMM9U11UW_caHeAXls0",
            "label": "2025 · 슈퍼플레이 서포터즈 2기 · Presentation 01"
          },
          {
            "id": "1tlOMW97xPLHF73XSXjM_yCjv69ZZOQ7r",
            "label": "2025 · 슈퍼플레이 서포터즈 2기 · Presentation 02"
          }
        ],
        "images": [
          {
            "src": "supporters",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "learncation",
      "title": "가치 제주, 고치 제주",
      "fullTitle": "가치 제주, 고치 제주",
      "context": "제주가치 공감, 런케이션 해커톤",
      "year": "2025",
      "disciplines": ["ux"],
      "awards": [
        "런케이션 해커톤 장려상"
      ],
      "cover": "learncation",
      "thumb": "learncation-Mockup",
      "lead": "제주의 해양 환경 보호 활동에 지역 문화 체험과 자연 탐방을 더한 여행 프로그램. 관광객이 방문하는 동안 직접 참여할 수 있는 활동으로 구성했다.",
      "story": [
        {
          "title": "관광객이 늘어난 제주",
          "body": [
            "제주는 관광객이 늘면서 해양 쓰레기와 생태계 훼손 문제를 함께 겪고 있다. 여행이 소비로 끝나지 않고 환경을 지키는 일과 지역 공동체로 이어지게 할 방법을 찾았다. 팀원들과 Needs/Wants, 3C, SWOT으로 환경 문제와 관광 산업의 관계를 정리했다."
          ]
        },
        {
          "title": "여행 안에 넣은 활동",
          "body": [
            "해양 생태 체험과 환경 보호 활동, 지역 문화 체험, 자연 탐방을 한 프로그램으로 묶었다. 방문객은 제주 바다를 돌보는 일에 직접 참여하고, 그 사이에 지역의 문화와 자연을 만난다."
          ]
        },
        {
          "title": "해커톤 제안",
          "body": [
            "제주가치 공감 런케이션 해커톤에서 ‘가치 제주, 고치 제주’라는 이름의 체험형 관광 모델로 제안해 장려상을 받았다. 프로젝트 기획과 발표 자료 제작을 맡았다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "해커톤"
        },
        {
          "k": "사용 도구",
          "v": "Figma"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 발표 자료 제작"
        }
      ],
      "media": {
        "films": [],
        "decks": [
          {
            "id": "1cVQEFDFSgZjkz9HkMvL5L2xHr8G2AabS",
            "label": "2025 · 가치 제주, 고치 제주 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "learncation",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "hana",
      "title": "Fill The [ ], Feel MY [ ]",
      "fullTitle": "Fill The [ ], Feel My [ ]",
      "context": "제3회 하나카드 plate 디자인 공모전",
      "year": "2025",
      "disciplines": ["motion"],
      "awards": [],
      "cover": "hana",
      "thumb": "hana-Mockup",
      "lead": "카드에 자신의 취향을 채우고 감정을 표현한다는 아이디어로 만든 하나카드 공모전 출품작. Fill과 Feel을 그래픽과 색으로 풀었다.",
      "story": [
        {
          "title": "빈칸 두 개",
          "body": [
            "제3회 하나카드 Plate 디자인 공모전의 출품작이다. 요즘 카드는 취향을 드러내는 물건이기도 해서, 젊은 프리미엄 고객(Young Premium User)이 자기 취향을 채워 넣고(Fill) 그 카드로 감정을 표현한다(Feel)는 뜻을 이름에 담았다. 빈칸은 쓰는 사람의 몫으로 남겼다."
          ]
        },
        {
          "title": "채우고, 표현하고, 쓰는 카드",
          "body": [
            "취향을 고르고, 감정을 표현하고, 완성한 카드를 쓰는 데까지 세 단계로 짰다. 그래픽 요소와 색을 조합해 사람마다 다른 카드가 나온다."
          ]
        },
        {
          "title": "색과 그래픽",
          "body": [
            "#EC91FA, #E9FC88, #05AA82 세 가지 색을 기본으로 했다. 그래픽 요소는 Figma, Photoshop, Illustrator로 만들고 어떤 조합에서도 한 시리즈로 보이도록 규칙을 정리했다. 기획과 디자인을 맡았다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "공모전"
        },
        {
          "k": "사용 도구",
          "v": "Figma · Photoshop · Illustrator"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 디자인"
        }
      ],
      "media": {
        "films": [],
        "decks": [
          {
            "id": "12ZpVYoN8BwvyhsX6RDUIm6oktkmVbWpf",
            "label": "2025 · Fill The [ ], Feel My [ ] · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "hana",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "climate",
      "title": "기후동행카드 광고",
      "fullTitle": "기후동행카드 광고",
      "context": "3D모션그래픽스",
      "year": "2025",
      "disciplines": ["motion"],
      "awards": [],
      "cover": "climate",
      "thumb": "climate-Mockup",
      "lead": "해치가 등장해 기존 기후동행카드가 새 디자인으로 바뀌는 3D 모션그래픽 광고. 카드와 캐릭터의 움직임으로 정책을 친근하게 소개했다.",
      "story": [
        {
          "title": "해치가 바꾸는 카드",
          "body": [
            "기후동행카드는 대중교통 이용을 장려하는 카드다. 기능을 설명하는 대신 서울의 상징 캐릭터 해치가 나와 기존 카드를 새 디자인으로 바꾸는 짧은 이야기로 소개했다."
          ]
        },
        {
          "title": "글자와 색",
          "body": [
            "귀엽고 친근한 분위기를 위해 안동까투리체를 쓰고, 색은 기후동행카드의 주요 색에서 가져왔다. 3D로 만든 카드와 캐릭터가 2D 그래픽과 한 화면에서 어색하지 않도록 색감을 맞췄다."
          ]
        },
        {
          "title": "제작 순서",
          "body": [
            "스토리보드로 장면을 정한 뒤 Illustrator로 그래픽을, Blender로 카드와 해치를 만들었다. After Effects에서 장면을 이어 붙이고 카메라와 전환을 다듬었다. 기획부터 제작, 발표까지 맡았다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "3D모션그래픽 광고"
        },
        {
          "k": "사용 도구",
          "v": "Illustrator · Blender · After Effects · Premiere Pro"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 제작 · 발표"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "80ZupkcMMvU",
            "label": "2025 · 기후동행카드 광고 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1IqdAof2B6x5eCni_IJt4WS9YDK9KPTvf",
            "label": "2025 · 기후동행카드 광고 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "climate",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "naver",
      "title": "네이버지도 광고",
      "fullTitle": "네이버지도 광고",
      "context": "영상기초",
      "year": "2025",
      "disciplines": ["motion"],
      "awards": [
        "학과 우수작 연합PT"
      ],
      "cover": "naver",
      "thumb": "naver-Mockup",
      "lead": "목적지를 고르는 순간부터 네이버 지도를 쓰는 모습을 담은 광고 영상. 실사 촬영 위에 지도 인터페이스를 닮은 2D 그래픽을 얹었다.",
      "story": [
        {
          "title": "목적지를 위한 순간",
          "body": [
            "지도는 길을 찾을 때만 쓰는 것 같지만, 어디로 갈지 고민할 때 이미 켜져 있다. 평점을 보고, 근처 명소와 시설을 살피고, 여행지를 고르는 그 순간을 광고의 콘셉트로 잡았다."
          ]
        },
        {
          "title": "촬영 위에 얹은 지도",
          "body": [
            "스토리보드를 바탕으로 사람이 실제로 지도를 쓰는 상황을 촬영했다. 그 위에 네이버 지도 화면을 닮은 2D 그래픽을 얹어 평점, 명소, 시설 같은 기능을 보여 준다. 그래픽이 영상에서 떠 보이지 않도록 구도와 움직임을 맞췄다."
          ]
        },
        {
          "title": "제작과 발표",
          "body": [
            "After Effects와 Premiere Pro로 편집했고, 기획부터 촬영, 편집, 발표까지 맡았다. 영상기초 수업의 학과 우수작으로 뽑혀 연합 PT에서 소개됐다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "광고 영상"
        },
        {
          "k": "사용 도구",
          "v": "After Effects · Premiere Pro"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 제작 · 발표"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "wn0vvi3ypE4",
            "label": "2025 · 네이버지도 광고 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1FfVr12HGsg2W4EUkYw_diqXAORAfDtF3",
            "label": "2025 · 네이버지도 광고 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "naver",
            "label": ""
          }
        ],
        "links": []
      }
    },
    {
      "id": "dmd",
      "title": "디미디, 우주를 닮다",
      "fullTitle": "디미디, 우주를 닮다",
      "context": "기획기초",
      "year": "2025",
      "disciplines": ["media", "motion"],
      "awards": [],
      "cover": "dmd",
      "thumb": "dmd-Mockup",
      "lead": "학과 학생들에게 3일 동안 받은 낙서벽 설문을 바탕으로 디지털미디어디자인과의 성향을 우주 이미지로 옮긴 LED 월 영상. 조사 결과에서 찾은 INTP와 닮은 특징을 모션그래픽으로 풀었다.",
      "story": [
        {
          "title": "3일 동안의 낙서벽",
          "body": [
            "디지털미디어디자인과 학생들은 어떤 사람들일까. 디자인관에 3일 동안 낙서벽을 두고 작업 방식, 아이디어를 얻는 곳, 협업 스타일, 마감 방식을 물었다."
          ]
        },
        {
          "title": "INTP에서 우주로",
          "body": [
            "모인 답을 MBTI의 네 기준(E/I, S/N, T/F, J/P)으로 나눠 보니 INTP와 닮은 점이 많았다. 깊이 생각하고, 넓게 보고, 논리와 실험을 함께 쓰는 모습이다. 이 특징을 우주로 옮겨 스토리보드와 화면 스케치를 만들었다."
          ]
        },
        {
          "title": "4096×1344 화면",
          "body": [
            "X-Space LED 월 상영을 목표로 4096×1344의 가로로 긴 화면에 맞춰 우주 공간의 모션그래픽을 만들었다. Illustrator, After Effects, Premiere Pro를 썼고, 기획부터 제작, 발표까지 맡았다."
          ]
        }
      ],
      "details": [
        {
          "k": "프로젝트 유형",
          "v": "LED월 프로젝트"
        },
        {
          "k": "사용 도구",
          "v": "Illustrator · After Effects · Premiere Pro"
        },
        {
          "k": "역할",
          "v": "프로젝트 기획 · 제작 · 발표"
        }
      ],
      "media": {
        "films": [
          {
            "kind": "youtube",
            "id": "0o5WdAOJBRo",
            "label": "2025 · 디미디, 우주를 닮다 · Video 01"
          }
        ],
        "decks": [
          {
            "id": "1xl7mfpjuZwcHLrvhH9YCMnV-OqiUc0Ad",
            "label": "2025 · 디미디, 우주를 닮다 · Presentation 01"
          }
        ],
        "images": [
          {
            "src": "dmd",
            "label": ""
          }
        ],
        "links": []
      }
    }
  ],
  "redirects": {"XMF2026-YOUNHA": "XMF2026/YOUNHA", "XMF2026-LUCY": "XMF2026/LUCY", "XMF2026-hrtzwav": "XMF2026/HRTZWAV", "XMF2026-THEFIX": "XMF2026/THEFIX"},
  "featured": [
    "FEELD",
    "Neuroscape",
    "JalTayo",
    "MATMI"
  ],
  "disciplines": [
    {
      "key": "media",
      "label": "Media Art",
      "ko": "미디어아트 · 오디오비주얼"
    },
    {
      "key": "xr",
      "label": "XR · Game",
      "ko": "XR · 인터랙티브 게임"
    },
    {
      "key": "ux",
      "label": "UX · Service",
      "ko": "서비스 기획 · UX/UI"
    },
    {
      "key": "motion",
      "label": "Motion · Campaign",
      "ko": "모션그래픽 · 캠페인"
    }
  ],
  /* date, host: kept here for reference only. The site shows year (month) and never prints these two. */
  "awards": [
    {
      "year": "2026.12",
      "date": "2026-12-03",
      "host": "계원예술대학교",
      "title": "달란트 창업 경진대회",
      "prize": "우수상",
      "project": "잘타요VR",
      "id": "JalTayo",
      "source": "https://ket.kr/news/article.html?no=42605",
      "sourceLabel": "달란트 경진대회 결과 기사"
    },
    {
      "year": "2026.11",
      "date": "2026-11-23",
      "host": "국립중앙과학관",
      "title": "국립중앙과학관 2027 특별전 《몸의 착각, 낯선 감각》 체험형 미디어 공모",
      "prize": "선정작",
      "project": "Flat Depth",
      "id": "FlatDepth",
      "source": "https://science.go.kr/mps/1111/bbs/208/moveBbsNttDetail.do?nttSn=50374",
      "sourceLabel": "국립중앙과학관 선정 결과 공지"
    },
    {
      "year": "2026.11",
      "date": "2026-11-20",
      "host": "교육부",
      "title": "2026 실감미디어 경진대회",
      "prize": "최우수상 · 한국연구재단 이사장상",
      "project": "Neuroscape",
      "id": "Neuroscape",
      "source": "https://dhnews.co.kr/news/view/1065594454313052",
      "sourceLabel": "실감미디어 경진대회 결과 기사"
    },
    {
      "year": "2026.11",
      "date": "2026-11-20",
      "host": "계원예술대학교",
      "title": "제33회 계원조형예술제",
      "prize": "학과우수작",
      "project": "FEELD",
      "id": "FEELD",
      "sourceKind": "none"
    },
    {
      "year": "2026.11",
      "date": "2026-11-11",
      "host": "중앙대학교",
      "title": "2026 GLOBAL STARTUP COMPETITION",
      "prize": "중앙대학교 가상융합대학장상",
      "project": "MATMI",
      "id": "MATMI",
      "source": "https://news.cau.ac.kr/cms/FR_CON/BoardView.do?MENU_ID=10&CONTENTS_NO=&SITE_NO=5&BOARD_SEQ=1&BOARD_CATEGORY_NO=&BBS_SEQ=9867",
      "sourceLabel": "중앙대학교 공식 기사"
    },
    {
      "year": "2026.10",
      "date": "2026-10-02",
      "host": "중앙대학교",
      "title": "2026 Global Start-up Design Thinking Hackathon",
      "prize": "GRAND AWARD",
      "project": "MATMI",
      "id": "MATMI",
      "source": "https://edu.chosun.com/site/data/html_dir/2026/10/07/2026100780040.html",
      "sourceLabel": "조선에듀 기사"
    },
    {
      "year": "2026.08",
      "date": "2026-08-28",
      "host": "부산국제마케팅광고제",
      "title": "부산국제마케팅광고제 MAD STARS IMMERSIVE MEDIA COMPETITION 2026",
      "prize": "GRAND PRIX",
      "project": "Neuroscape",
      "id": "Neuroscape",
      "source": "https://www.madstars.org/",
      "sourceLabel": "MAD STARS 공식 사이트",
      "sourceKind": "event"
    },
    {
      "year": "2026.07",
      "date": "2026-07-11",
      "host": "제주테크노파크, 제주산학융합원",
      "title": "제주 바이오 AX 해커톤",
      "prize": "우수상",
      "project": "연결",
      "id": "BioAx",
      "sourceKind": "none"
    },
    {
      "year": "2026.07",
      "date": "2026-07-03",
      "host": "부산콘텐츠마켓조직위원회",
      "title": "2026 BCM Academy AI X Media Startup Project",
      "prize": "창의상",
      "project": "Neuroscape",
      "id": "Neuroscape",
      "source": "https://ibcm.tv/copn/bbs/BbsView.do?is_mng=&_idxn=133&pageNo=1&bbs_id=000000016975&ntc_id=000000017432&ctgry_id=&sch_ntc_sel=ntc_all&sch_ntc_txt=&gridKind=kjs",
      "sourceLabel": "BCM Academy 공개 게시글",
      "sourceKind": "event"
    },
    {
      "year": "2026.05",
      "date": "2026-05-30",
      "host": "배재대학교 신기술혁신융합대학사업단",
      "title": "\"Let's Go!\" COSS 스타트업 경진대회",
      "prize": "우수상",
      "project": "팀플!",
      "id": "TeamPL",
      "source": "https://www.mt.co.kr/industry/2026/06/09/2026060917111116196",
      "sourceLabel": "머니투데이 기사 · 수상팀명 숨뱉어"
    },
    {
      "year": "2026.05",
      "date": "2026-05-30",
      "host": "한국게임학회, 넥슨게임즈",
      "title": "한국게임학회 × 넥슨게임즈 전국 대학생 디지털 아트 공모전",
      "prize": "특선",
      "project": "백색의 결",
      "id": null,
      "source": "https://kcgs.or.kr/homepage/boardMedia/210101",
      "sourceLabel": "한국게임학회 수상자 명단 PDF"
    },
    {
      "year": "2026.01",
      "date": "2026-01-20",
      "host": "Bellevue College",
      "title": "NextGen Startup Challenge",
      "prize": "3rd Prize",
      "project": "CITY",
      "id": "CITY",
      "source": "https://nextgenstartup.org/projects.html",
      "sourceLabel": "NextGen Startup Challenge 프로젝트 목록",
      "sourceKind": "event"
    },
    {
      "year": "2026.01",
      "date": "2026-01-10",
      "host": "Bellevue College",
      "title": "Think City Hackathon 2026",
      "prize": "Community Impact Award",
      "project": "Jeonger",
      "id": "Jeonger",
      "source": "https://devpost.com/software/team-13-jeonger",
      "sourceLabel": "Devpost 수상 프로젝트"
    },
    {
      "year": "2025.11",
      "date": "2025-11-09",
      "host": "제주평생교육장학진흥원",
      "title": "제주가치 공감 런케이션 해커톤",
      "prize": "장려상",
      "project": "가치 제주, 고치 제주",
      "id": "learncation",
      "source": "https://jiles.or.kr/community/report.htm?act=view&category=426&page=1&seq=10935",
      "sourceLabel": "제주평생교육장학진흥원 행사 보도자료",
      "sourceKind": "event"
    }
  ],
  "experience": [
    [
      "2026.12",
      "신진예술인 예술활동증명",
      "한국예술인복지재단"
    ],
    [
      "2026.11",
      "국립중앙과학관 ‘몸의 착각, 낯선 감각’ 체험형 미디어 오픈콜 선정",
      "Flat Depth"
    ],

    [
      "2026.10",
      "HCF 미디어아트쇼 참여작가",
      "모두 허용, 승무"
    ],
    [
      "2026.10",
      "XMF 페스티벌 한국 아티스트 총괄 사운드 인터랙티브 비주얼 제작",
      "XMF FESTIVAL"
    ],
    [
      "2026.08",
      "잠비나이 — 소멸의시간 오디오비주얼 제작",
      "KALEIDOSCOPE : 만화경"
    ],
    [
      "2026.08",
      "YOUNG STARS 경진대회 본선 진출",
      "부산국제마케팅광고제"
    ],
    [
      "2026.08",
      "융합창업캠프 PRISM 2026",
      "실감미디어 혁신융합대학사업단"
    ],
    [
      "2026.07–10",
      "2026 공공공간 미디어아트 프로젝트 MAP",
      "화성시문화관광재단"
    ],
    [
      "2026.06–07",
      "소셜리빙랩 실감미디어 PBL",
      "실감미디어 혁신융합대학사업단"
    ],
    [
      "2026.06",
      "제2회 이머시브 전시회",
      "계원예술대학교"
    ],
    [
      "2026.06",
      "XR스튜디오 쇼케이스",
      "중앙대학교"
    ],
    [
      "2026.06",
      "학과 우수작 연합PT",
      "유니티 프로그래밍"
    ],
    [
      "2026.05",
      "AI프로덕트 기획전문가 1급",
      "MainContents Co., Ltd"
    ],
    [
      "2026.04–현재",
      "실감미디어 COSS 서포터즈 5기",
      "실감미디어 혁신융합대학사업단"
    ],
    [
      "2026.01",
      "Y-Startup 3기 '든든AI' UI/UX 팀",
      "Y-Ventures"
    ],
    [
      "2026.01",
      "계명대 동계 글로벌 프로그램 수료",
      "실감미디어 혁신융합대학사업단"
    ],
    [
      "2025.12",
      "경희대 Unity · Blender 비교과 프로그램 수료",
      "실감미디어 혁신융합대학사업단"
    ],
    [
      "2025.10–12",
      "슈퍼플레이 서포터즈 2기",
      "슈퍼플레이"
    ],
    [
      "2025.12",
      "학과 우수작 연합PT",
      "3D모션그래픽스"
    ],
    [
      "2025.06",
      "학과 우수작 연합PT",
      "실감미디어기초 · 영상기초"
    ],
    [
      "2025",
      "GTQ 포토샵 · 일러스트 1급",
      "한국생산성본부"
    ]
  ]
};
