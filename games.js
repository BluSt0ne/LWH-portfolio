// 플레이 기록 데이터. 이 파일만 고치면 화면이 바뀝니다.

// 왼쪽 버튼 하나가 묶음 하나이고, parts가 그 안의 장르입니다. 버튼 옆 시간은 자동으로 합산하고, time을 적으면 그 말을 대신 씁니다. 장르가 여러 개면 작은 버튼으로 바꿔 보고, 게임이 많으면 자동으로 쪽이 나뉩니다.
//   highlight : 대표 기록    learned : 분석과 적용    period : 플레이 타임 칸에 시간 대신 적을 말
//               글은 문단마다 하나씩, [소제목, 분석한 점, 적용할 곳]은 항목으로 표시
//   rest      : 사진 없이 이름과 기간만 적을 게임, restPaid는 그 게임들의 과금 합계(원)
//   hideTime  : 플레이 타임 칸 숨기기
//   more      : 마지막 칸에 회색 … 상자 넣기
//   games     : minutes 플레이 시간(분), period 시간 대신 적을 기간, paid 확인된 과금액(원), note 기록, genre 장르 이름,
//               cover 이미지 경로("assets/covers/파일.jpg", 가로 460 세로 215 비율)
//               "3:12" 형식은 sheet-3.webp의 12번째 칸(0부터)
window.FEEDS=[
{"id":"collect","title":"수집형 RPG","time":"9년+","parts":[
{"id":"mobile",
 "title":"수집형 모바일 RPG",
 "highlight":"서브컬처 게임을 처음 시작한 소녀전선 이후 수집형 RPG를 꾸준히 플레이했습니다.",
 "learned":[["반복하는 루프","새 콘텐츠는 금방 소모되고, 매일 반복하는 코어 루프가 게임을 붙잡아 준다고 생각합니다.","매일 쓰는 행동력과 재화에 목표를 정해 주는 육성 가이드"],
   ["관리자의 재미","재화를 모아 두고, 제한된 양으로 최대 효율을 내는 과정이 재미있었습니다.","부족한 재화와 획득처를 한 화면에 모아, 무엇을 키울지만 고민하게 하는 성장 UI"]],
 "rest":[["카운터사이드","4년+"],["데스티니 차일드","2년+"],["백야극광","2년+"],["소녀전선","1년+"],["SNOWBREAK","4개월+"],["Zenless Zone Zero","1개월+"]],
 "restPaid":1005490,
 "games":[
   {"name":"라스트오리진","cover":"1:1","period":"6년+","paid":756100,"note":"레벨 154, 캐릭터 227 / 254종"},
   {"name":"블루 아카이브","cover":"1:6","period":"5년+","paid":4499300,"note":"레벨 90, 총력전 최고 1,921위"},
   {"name":"명일방주","cover":"1:4","period":"4년+","paid":4802561,"note":"레벨 120, 오퍼레이터 402명"},
   {"name":"트릭컬 리바이브","cover":"1:9","period":"2년+","paid":1170180,"note":"레벨 122, 전투력 2억 1천만"},
   {"name":"승리의 여신: 니케","cover":"1:7","period":"2년+","paid":566500,"note":"지휘관 레벨 331"},
   {"name":"림버스 컴퍼니","cover":"1:8","period":"2년+","paid":390300,"note":"레벨 114"}
 ]}
]},

{"id":"mmo","title":"MMORPG","parts":[
{"id":"mmo",
 "title":"MMORPG",
 "highlight":"로스트아크 기간제 최상위 콘텐츠 칭호 보유:\n죽음을 부르는 자, 이클립스, 심연의 군주",
 "learned":[["오래 가는 목표","파밍할 이유와 재화를 쓸 곳이 오래 이어질수록 접속할 이유가 남습니다.","새 장비가 나와도 이전 재화를 계속 쓸 수 있는 성장 구조"],
   ["운과 선택지의 균형","운의 비중이 큰 성장일수록, 최고점이 아니어도 쓸 만한 세팅이 필요합니다.","무작위 옵션에 피해량 말고도 유틸리티 선택지를 넣은 장비 시스템"]],
 "games":[
   {"name":"로스트아크","cover":"1:12","minutes":539473,"paid":6128100},
   {"name":"메이플스토리","cover":"1:13","period":"1달째 플레이 중","note":"새로 시작한 게임"}
 ]}
]},

{"id":"versus","title":"MOBA·대전","parts":[
{"id":"moba",
 "title":"MOBA",
 "highlight":"히어로즈 오브 더 스톰 9,306판",
 "learned":[["싸움이 일어나는 장소","좋은 맵은 교전을 시키지 않아도 특정 장소로 자연스럽게 모이게 합니다.","여러 명이 함께하는 맵에서 보상과 갈림길을 겹쳐 두는 배치"],
   ["모이는 이유","전장 오브젝트, 금지구역, 제한된 파밍 장소처럼 게임마다 모이게 하는 이유가 다릅니다.","확장과 교전 중 어디에 투자할지 고르게 한 갤럭티카의 승리 조건"]],
 "games":[
   {"name":"히어로즈 오브 더 스톰","cover":"1:14","minutes":186120,"estimated":true,"note":"9,306판, 계정 레벨 1,467"},
   {"name":"리그 오브 레전드","cover":"1:15","minutes":9780},
   {"name":"Eternal Return","cover":"1:16","minutes":2421}
 ]},
{"id":"fps",
 "title":"FPS·대전",
 "learned":[["상성과 뒤집을 수단","상성이 분명할수록, 특전이나 무기로 뒤집을 수단이 있어야 불리한 쪽도 할 일이 생깁니다.","불리한 상성을 만났을 때 전투 중에 바꿀 수 있는 장비나 특성"],
   ["역할의 크기","보조 역할이 메인 역할보다 강해지면 역할을 나눈 의미가 사라집니다.","서포터의 화력이 딜러를 넘지 않도록 상한을 두는 버프 수치"]],
 "games":[
   {"name":"Team Fortress 2","cover":"3:13","minutes":22135},
   {"name":"오버워치","cover":"3:12","minutes":9720},
   {"name":"Dead by Daylight","cover":"3:14","minutes":6760},
   {"name":"슈퍼 스매시브라더스 얼티밋","cover":"3:15","minutes":4200,"atLeast":true}
 ]}
]},

{"id":"card","title":"카드·로그라이크","parts":[
{"id":"rogue",
 "title":"로그라이크·덱 빌딩",
 "highlight":"Slay the Spire 도전과제 46개 모두 달성",
 "learned":[["구간마다 요구하는 능력","Slay the Spire는 1막에서 큰 대미지, 2막에서 수비와 성장, 3막에서 시너지를 요구합니다.","초반은 합 위력, 중후반은 피해량으로 효과를 나눈 E.G.O 시너지"],
   ["덱의 방향을 정하는 정보","보스를 미리 보여 주면 덱의 콘셉트를 정하게 되고, 다시 플레이할 이유도 생깁니다.","다음 보스의 특징을 보고 보상을 고르게 하는 스테이지 지도"],
   ["덜어 내는 선택","카드를 모으는 것만큼, 방해되는 카드를 덜어 내는 선택도 재미있습니다.","퍽이나 유물처럼 계속 쌓이는 보상에 넣는 제거와 교체 선택지"]],
 "games":[
   {"name":"Slay the Spire","cover":"1:21","minutes":15100,"note":"도전과제 46개 모두 달성"},
   {"name":"The Binding of Isaac: Rebirth","cover":"2:0","minutes":5597},
   {"name":"Slay the Spire 2","cover":"1:22","minutes":5183},
   {"name":"Enter the Gungeon","cover":"2:1","minutes":4262},
   {"name":"Noita","cover":"2:2","minutes":3675},
   {"name":"Vampire Survivors","cover":"2:3","minutes":2401},
   {"name":"BALL x PIT","cover":"2:4","minutes":2088},
   {"name":"Hades","cover":"1:24","minutes":1800,"atLeast":true},
   {"name":"Balatro","cover":"1:23","minutes":912,"paid":14000},
   {"name":"CloverPit","cover":"2:5","minutes":734}
 ]},
{"id":"card",
 "title":"카드·전략",
 "highlight":"클래시 로얄 무과금 1년, 전설 아레나 달성",
 "learned":[["덱을 고르는 전략","가장 강한 덱과, 자주 만나는 덱을 노린 카운터 덱이 모두 통해야 환경이 고이지 않습니다.","유행하는 덱을 견제할 카드를 함께 내는 신규 카드 구성"],
   ["성장과 공정함","카드 레벨이 있는 게임은 과금의 만족감을 주면서도 비슷한 상대끼리 만나게 해야 합니다.","성장 요소가 있는 대전 게임의 레벨 구간별 매칭"]],
 "games":[
   {"name":"하스스톤","cover":"1:17","minutes":93096,"estimated":true,"paid":1171700,"note":"등급전 4,220승, 500승+ 직업 5개"},
   {"name":"FTL: Faster Than Light","cover":"1:20","minutes":11596},
   {"name":"작혼","cover":"1:19","period":"2년+","paid":566500},
   {"name":"클래시 로얄","cover":"1:18","note":"무과금 1년, 전설 아레나 달성"}
 ]}
]},

{"id":"action","title":"액션·플랫포머","parts":[
{"id":"action",
 "title":"액션 RPG·오픈월드",
 "learned":[["시점","이동할 때 지나친 아이템이 전투나 귀환 중에 시점을 돌리면 보이기도 합니다.","시야가 제한된 맵에서, 되돌아가는 길에 보이는 보상 배치"],
   ["지형지물","다크 소울의 온슈타인과 스모우 전투에서는 기둥이 공격을 막고 회복할 틈을 만들어 줍니다.","큰 공격을 피해 숨을 돌릴 수 있는 엄폐물을 둔 보스전 맵"]],
 "games":[
   {"name":"젤다의 전설 브레스 오브 더 와일드","cover":"2:7","minutes":15600,"atLeast":true},
   {"name":"젤다의 전설 티어스 오브 더 킹덤","cover":"2:8","minutes":8100,"atLeast":true},
   {"name":"ELDEN RING","cover":"2:6","minutes":5773},
   {"name":"Fallout 4","cover":"2:13","minutes":5670},
   {"name":"DARK SOULS™ III","cover":"2:10","minutes":2659},
   {"name":"젤다의 전설 스카이워드 소드 HD","cover":"2:9","minutes":2400,"atLeast":true},
   {"name":"다크 소울 리마스터","cover":"2:11","minutes":2400,"atLeast":true},
   {"name":"The Elder Scrolls V: Skyrim","cover":"2:14","minutes":2206}
 ]},
{"id":"platform",
 "title":"플랫포머·액션",
 "learned":[["조작을 조합하는 쾌감","제한된 조건에서 조작을 조합할 때의 쾌감이 플랫포머의 가장 큰 매력이라고 생각합니다.","점프와 훅샷을 하나씩 익힌 뒤 함께 쓰게 한 Hook Adventure의 스테이지 순서"],
   ["이동과 전투의 연결","슈퍼 마리오 오디세이, 할로우 나이트, 산나비는 이동하던 흐름이 끊기지 않고 전투로 이어집니다.","이동 기술이 그대로 공격과 회피가 되는 액션 설계"]],
 "games":[
   {"name":"슈퍼 마리오 오디세이","cover":"3:3","minutes":3300,"atLeast":true},
   {"name":"슈퍼 마리오 3D 컬렉션","cover":"3:4","minutes":3300,"atLeast":true},
   {"name":"슈퍼 마리오 3D 월드 + 퓨리 월드","cover":"3:5","minutes":3300,"atLeast":true},
   {"name":"Hollow Knight: Silksong","cover":"2:24","minutes":2684},
   {"name":"요시 크래프트 월드","cover":"3:6","minutes":2100,"atLeast":true},
   {"name":"Hollow Knight","cover":"3:0","minutes":1875},
   {"name":"별의 커비 디스커버리","cover":"3:7","minutes":1500,"atLeast":true},
   {"name":"뉴 슈퍼 마리오브라더스 U 디럭스","cover":"3:8","minutes":1500,"atLeast":true},
   {"name":"메트로이드 드레드","cover":"3:9","minutes":1200,"atLeast":true},
   {"name":"슈퍼 마리오브라더스 원더","cover":"3:10","minutes":1200,"atLeast":true},
   {"name":"Ori and the Will of the Wisps","cover":"3:11","minutes":951},
   {"name":"SANABI","cover":"3:1","minutes":842}
 ]}
]},

{"id":"etc","title":"그 외","parts":[
{"id":"rpg",
 "title":"턴제 RPG·CRPG",
 "games":[
   {"name":"Darkest Dungeon®","cover":"2:17","minutes":11134},
   {"name":"페르소나 5 더 로열","cover":"2:16","minutes":5100,"atLeast":true},
   {"name":"포켓몬스터 소드","cover":"2:18","minutes":4500,"atLeast":true},
   {"name":"드래곤 퀘스트 11 S","cover":"2:20","minutes":3000,"atLeast":true},
   {"name":"Baldur's Gate 3","cover":"2:15","minutes":2874},
   {"name":"옥토패스 트래블러","cover":"2:19","minutes":2400,"atLeast":true},
   {"name":"페이퍼 마리오 종이접기 킹","cover":"2:21","minutes":2400,"atLeast":true},
   {"name":"페이퍼 마리오 1000년의 문","cover":"2:22","minutes":1500,"atLeast":true},
   {"name":"Disco Elysium","cover":"2:23","minutes":916}
 ]},
{"id":"sim",
 "title":"생존·시뮬레이션",
 "games":[
   {"name":"모여봐요 동물의 숲","cover":"4:1","minutes":13800,"atLeast":true},
   {"name":"Cookie Clicker","cover":"4:2","minutes":11966},
   {"name":"Terraria","cover":"4:3","minutes":6996},
   {"name":"Stardew Valley","cover":"4:4","minutes":3367},
   {"name":"Oxygen Not Included","cover":"4:5","minutes":2401},
   {"name":"DAVE THE DIVER","cover":"4:6","minutes":1914}
 ]},
{"id":"puzzle",
 "title":"퍼즐",
 "games":[
   {"name":"Portal 2","cover":"3:20","minutes":1616},
   {"name":"Return of the Obra Dinn","cover":"3:21","minutes":764},
   {"name":"열일하는 UFO","cover":"3:22","minutes":600,"atLeast":true},
   {"name":"Portal","cover":"3:23","minutes":582}
 ]},
{"id":"coop",
 "title":"협동·파티",
 "games":[
   {"name":"Overcooked! All You Can Eat","cover":"3:18","minutes":2400,"atLeast":true},
   {"name":"PEAK","cover":"3:16","minutes":2354},
   {"name":"Lethal Company","cover":"3:17","minutes":983},
   {"name":"Human: Fall Flat","cover":"3:19","minutes":480,"atLeast":true}
 ]},
{"id":"rhythm",
 "title":"리듬",
 "games":[
   {"name":"DJMAX RESPECT V","cover":"4:7","minutes":6260},
   {"name":"Muse Dash","cover":"4:8","minutes":1858},
   {"name":"리듬천국 미라클 스타즈","cover":"4:9","minutes":900,"atLeast":true},
   {"name":"Hi-Fi RUSH","cover":"4:10","minutes":466}
 ]},
{"id":"story",
 "title":"비주얼 노벨",
 "games":[
   {"name":"역전재판 123","cover":"4:24","minutes":4797},
   {"name":"단간론파2","cover":"5:1","minutes":1595},
   {"name":"단간론파1","cover":"5:0","minutes":1482},
   {"name":"Va-11 Hall-A","cover":"5:2","minutes":703},
   {"name":"포춘 하모니","cover":"4:12"},
   {"name":"미래세계의 맹인","cover":"4:13"},
   {"name":"무인세계","cover":"4:14"},
   {"name":"용님과 희생양","cover":"4:15"},
   {"name":"당신을 기다리는 여우","cover":"4:16"},
   {"name":"당신을 기다리는 여우 화","cover":"4:17"},
   {"name":"방구석에 인어아가씨","cover":"4:18"},
   {"name":"죽어버린 별의 넋두리","cover":"4:19"},
   {"name":"미래의 여친님이 나에게 인사를 건네왔다","cover":"4:20"},
   {"name":"데드엔드99%","cover":"4:21"},
   {"name":"니그레도 라비린스","cover":"4:22"},
   {"name":"흡혈귀의 연애방법","cover":"4:23"}
 ],
 "hideTime":true},
{"id":"short",
 "title":"짧게 플레이한 게임",
 "more":true,
 "games":[
   {"name":"Sekiro™: Shadows Die Twice","cover":"2:12","minutes":477,"genre":"액션 RPG·오픈월드"},
   {"name":"Katana ZERO","cover":"3:2","minutes":450,"genre":"플랫포머·액션"},
   {"name":"Rhythm Doctor","cover":"4:11","minutes":244,"genre":"리듬"},
   {"name":"Superliminal","cover":"3:24","minutes":180,"atLeast":true,"genre":"퍼즐"},
   {"name":"Baba Is You","cover":"4:0","minutes":162,"genre":"퍼즐"}
 ]}
]}
];
