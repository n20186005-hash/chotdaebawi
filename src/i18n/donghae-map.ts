export const officialUrls = {
  "mukho": "https://dh.go.kr/tour/index.do?menuCd=DOM_000000204001000000",
  "lighthouse": "https://access.visitkorea.or.kr/ms/detail.do?cotId=b084c6f2-9ba8-4456-b97e-10047192e284",
  "valley": "https://www.dhsisul.org/pages/sub.htm?mv_data=aWR4PTI3%7C%7C&nav_code=new1701823163",
  "valleyHours": "https://access.visitkorea.or.kr/ms/detail.do?cotId=72aadee7-5d98-468c-b00b-42ee60b6f9cd",
  "coast": "https://access.visitkorea.or.kr/ms/detail.do?cotId=022727b9-4e80-4e5b-a77f-826fe13ca5dc",
  "rock": "https://access.visitkorea.or.kr/ms/detail.do?cotId=3d80ed0f-e004-4032-b0a6-312f218c3d4b",
  "bridge": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=60226",
  "bridgeHours": "https://badaon.or.kr/seantour_map/travel/destination/detail.do?destId=DEST000530&lang=ko",
  "cave": "https://www.dhsisul.org/pages/sub.htm?mv_data=aWR4PTE%3D%7C%7C&nav_code=new1701823163",
  "park": "https://access.visitkorea.or.kr/ms/detail.do?cotId=e87d8b52-3a1f-40b3-b39c-08cc232fa632",
  "hanseom": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=220693",
  "market": "https://access.visitkorea.or.kr/ms/detail.do?cotId=dfb606cb-b4d9-470f-af9c-84d71755d515",
  "river": "https://www.welfarehello.com/community/hometownNews/%EC%A0%84%EC%B2%9C%ED%8C%8C%ED%81%AC%EA%B3%A8%ED%94%84%EC%9E%A5-%EC%A0%84%EC%B2%9C-%EB%9C%AC%EB%8B%A4%EB%A6%AC%EC%A0%95%EC%9B%90-%EB%A7%88%EB%A3%A8-%EA%B0%9C%EC%9E%A5--a395aed6-1a0e-4bd8-b530-6c57ffc1cd33",
  "quarry": "https://www.dh.go.kr/mubu/index.do",
  "rail": "https://www.korail.com/ticket/main",
  "bus": "https://www.donghae-pti.kr/index.php",
  "fare": "https://donghae-pti.kr/index.php?BID=1161&CAT_ID=&cmd=view&cpage=1&key=&mm=oxbbs&mp=p5_1&mt=page&oxid=3&val=",
  "sun": "https://astro.kasi.re.kr/life/pageView/6?type=main",
  "swell": "https://www.weather.go.kr/w/forecast/ocean/swell.do",
  "help": "https://english.visitkorea.or.kr/svc/contents/infoHtmlView.do?vcontsId=140042",
  "electric": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140041",
  "essentials": "https://english.visitkorea.or.kr/svc/sub/subessentials.do?menuSn=1065"
} as const;

type Source = keyof typeof officialUrls;
type Stop = [name: string, visit: string];
type Route = [title: string, timing: string, advice: string, stops: Stop[]];
type Question = [heading: string, answer: string];

interface MapCopy {
  title: string;
  h1: string;
  desc: string;
  intro: string;
  map: string;
  alt: string;
  caption: string;
  scrollHint: string;
  index: string;
  routesLabel: string;
  tipsLabel: string;
  faqLabel: string;
  official: string;
  linksHeading: string;
  back: string;
  entry: string;
  stopTimes: string;
  nav: string[];
  sources: Record<Source, string>;
  routes: Route[];
  tips: Question[];
  faq: Question[];
}

export const routeSources: readonly (readonly Source[])[] = [
  ['mukho', 'lighthouse'],
  ['valley', 'valleyHours'],
  ['coast', 'rock', 'bridge', 'bridgeHours'],
  ['cave', 'park', 'hanseom'],
  ['market', 'river', 'quarry'],
];

export const tipSources: readonly (readonly Source[])[] = [
  ['sun', 'swell'],
  ['rail', 'bus', 'fare'],
  ['essentials', 'electric', 'help'],
];

// Shared marker colors match public/donghae-route-map.svg.
export const routeColors = ['#8a3634', '#335c43', '#00647c', '#743a76', '#76500c'];

// Editorial headline options in the site’s four languages.
// ko · Directory / lesser-known / seasonal / walking / photography / practical
// 추암 촛대바위와 동해 여행지도, 반나절부터 즐기는 다섯 코스
// 촛대바위 너머의 동해, 북평 오일장과 전천 산책
// 계절별 동해 여행, 겨울 일출과 여름 무릉계곡
// 묵호항에서 등대까지, 동해 골목 걷기
// 추암 일출과 묵호항을 담는 동해 사진 여행
// 차 없이 추암 가기, 동해 5코스와 교통비·입장료
//
// en · Directory / lesser-known / seasonal / walking / photography / practical
// Chuam and Donghae travel map: Five routes for a half-day or longer
// Beyond Candlestick Rock: A Donghae market and riverside escape
// Donghae by season: Winter sunrises and summer valley walks
// Donghae on foot: From Mukho’s fishing port to the lighthouse
// Where to photograph Donghae: Chuam at sunrise and Mukho from above
// Visiting Chuam without a car: Five Donghae routes, fares and stops
//
// zh · Directory / lesser-known / seasonal / walking / photography / practical
// 楚岩燭台岩與東海市旅遊地圖，半天起走的五條路線
// 燭台岩之外的東海市，北坪五日市與箭川散步
// 跟著季節走東海，冬天看日出、夏天走武陵溪谷
// 從墨湖港走上燈塔，東海漁村半日散策
// 東海拍照點，楚岩晨光與墨湖港高處視角
// 不開車去楚岩，東海五條路線的交通與票價
//
// ja · Directory / lesser-known / seasonal / walking / photography / practical
// 楚岩燭台岩と東海市の観光マップ、半日から楽しむ5コース
// 燭台岩の先へ、北坪の五日市とチョンチョン川散歩
// 季節で選ぶ東海市、冬の朝日と夏の武陵渓谷
// 墨湖港から灯台まで、漁港の路地を歩く半日
// 楚岩の朝日と墨湖の港を撮る東海市の写真散歩
// 車なしで楚岩へ、東海市5コースの交通と料金
export const donghaeMapCopy: Record<string, MapCopy> = {
  "ko": {
    "title": "추암 촛대바위 여행지도 | 동해시 5가지 코스",
    "h1": "추암 촛대바위와 동해 여행지도, 반나절부터 즐기는 다섯 코스",
    "desc": "추암 일출부터 묵호 골목, 무릉계곡 폭포, 천곡동굴, 북평 오일장까지. 동해시 다섯 코스의 동선과 교통, 입장료를 비교해 보세요.",
    "intro": "촛대바위나 해돋이가 목적이라면 추암부터 보세요. 지도에 걸어서 잇는 곳과 따로 이동해야 할 권역을 함께 표시했습니다. 어항의 이야기는 묵호, 화강암과 폭포는 무릉, 일출과 해안은 추암, 아이와 함께라면 천곡, 오일장과 강변 풍경은 북평 코스가 어울립니다.",
    "map": "동해시 코스 지도",
    "alt": "북쪽 묵호, 그 아래 도심 천곡, 동남 해안의 추암, 서쪽 내륙으로 이어지는 북평·전천·무릉을 보여 주는 개략도.",
    "caption": "위쪽은 북쪽이고 오른쪽은 동해입니다. 코스별 정차 순서를 알아보기 쉽게 배치한 개략도입니다. 실제 이동에는 현장 표지와 번호별 지명을 확인하세요.",
    "scrollHint": "지도가 잘리면 좌우로 밀어 보세요. 키보드에서는 지도 영역으로 이동한 뒤 왼쪽·오른쪽 화살표 키를 사용하세요.",
    "index": "번호별 방문지",
    "routesLabel": "코스 고르기",
    "tipsLabel": "출발 전 확인",
    "faqLabel": "자주 묻는 질문",
    "official": "공식 관광 안내",
    "linksHeading": "추암 관련 가이드",
    "back": "추암 메인 가이드",
    "entry": "추암·동해시 테마 여행지도와 5가지 코스",
    "nav": [
      "일출 가이드",
      "주차 및 오시는 길",
      "추암해변",
      "추암출렁다리",
      "추암 반나절 산책",
      "공식 출처"
    ],
    "sources": {
      "mukho": "동해시 묵호 탐방 안내",
      "lighthouse": "한국관광공사 묵호등대 안내",
      "valley": "동해시시설관리공단 무릉계곡 코스·요금",
      "valleyHours": "한국관광공사 무릉계곡 계절별 이용시간",
      "coast": "한국관광공사 추암해변·해안산책로",
      "bridge": "한국관광공사 추암출렁다리",
      "bridgeHours": "해양관광포털 출렁다리 이용시간",
      "cave": "동해시시설관리공단 동굴 운영·요금",
      "park": "한국관광공사 자연학습 체험공원",
      "hanseom": "한국관광공사 한섬감성바닷길",
      "market": "한국관광공사 북평민속오일장",
      "river": "동해시 전천 뜬다리정원 마루 개장 안내",
      "quarry": "동해시 무릉별유천지 요금·정류장",
      "rail": "코레일 열차 시간·운임",
      "bus": "동해시 대중교통 경로 검색",
      "fare": "동해시 시내버스 요금표 공지",
      "sun": "한국천문연구원 일출 시각",
      "swell": "기상청 너울 위험 예측정보",
      "help": "한국관광공사 긴급 연락처",
      "rock": "한국관광공사 촛대바위 관람 안내",
      "electric": "한국관광공사 전기·통신 안내",
      "essentials": "한국관광공사 입국 및 여행 기본정보"
    },
    "routes": [
      [
        "인문 · 묵호항과 언덕 골목",
        "묵호에서 도보 2~3시간. 추암에서 오는 택시는 편도 약 25~40분을 따로 잡고, 출발 전 돌아가는 버스 시간을 확인하세요.",
        "아침에 어항을 보고 점심 전에 언덕을 오르세요. 벽화 골목은 주민 생활공간입니다. 좁은 계단에선 양보하고 소리를 낮춰 주세요. 공공 골목과 소공원은 자유롭게 둘러볼 수 있습니다.",
        [
          [
            "묵호항",
            "오전에 30~45분. 어시장 부근 공공 보행로에서 시작하고 하역구역을 비켜 가세요. 시장 구경은 자유이며 물건값은 별도입니다."
          ],
          [
            "논골담길",
            "25~40분. 항구에서 아래쪽 골목 입구까지 걸어서 약 5~10분, 이후 벽화를 따라 등대 쪽으로 오릅니다. 골목 입장료는 없습니다."
          ],
          [
            "묵호등대",
            "20~30분. 위쪽 골목에서 계단을 포함해 도보 10~20분을 잡으세요. 관광공사 등대 안내는 09:00~17:00입니다. 현장 출입 시간을 확인하고 올라온 길로 내려갑니다."
          ]
        ]
      ],
      [
        "생태 · 무릉계곡 바위와 폭포",
        "계곡 입구 기준 왕복 3~4시간, 교통 별도. 추암에서 택시 편도 약 35~50분을 잡으세요. 공단은 관리소에서 폭포까지 휴식 제외 편도 약 40분을 안내합니다.",
        "오전에 출발하세요. 공단의 일반 성인 입장료는 4,000원이며 입구에서 구입합니다. 관광공사 계절 안내는 하절기 06:00~20:00, 동절기 09:00~18:00입니다. 당일 탐방로를 확인하고 비·결빙·수위 상승이 있으면 삼화사에서 돌아서세요.",
        [
          [
            "무릉반석",
            "15~20분. 입구 신선교를 건너 탐방로에서 화강암과 바위 글씨를 보세요. 계곡 입장 구역에 포함됩니다."
          ],
          [
            "삼화사",
            "15~25분. 반석에서 상류로 5~10분 걸으면 사찰에 닿습니다. 법당 주변에서는 조용히 하고 이후 주 탐방로를 이용하세요."
          ],
          [
            "쌍폭포",
            "전망 지점에서 10~15분. 삼화사에서 안내판을 따라 오르막 도보 약 30~45분을 잡으세요. 물기에 미끄러운 바위는 피하고 복귀 시간을 남겨 두세요."
          ],
          [
            "용추폭포",
            "10~15분. 열린 갈림길을 따라 5~10분 더 걸은 뒤 같은 계곡 길로 돌아옵니다. 미끄러울 때는 이 구간을 생략하세요."
          ]
        ]
      ],
      [
        "해안 · 추암 해돋이와 출렁다리",
        "추암해변에서 출렁다리까지 도보 1시간 30분~2시간 30분. 해돋이를 본다면 다리 개방까지 대기하는 시간은 별도입니다.",
        "해변은 연중 개방 안내가 있으며 해수욕 시설은 계절 운영입니다. 해양관광 안내는 다리 통상 09:00~20:00, 여름 해수욕장 개장 기간 연장 운영을 안내합니다. 게시된 시간이 자료마다 다르므로 낮에 방문하고 현장 개방 및 기상 통제를 따르세요. 너울이 크거나 낙석 통제가 있으면 동굴 코스로 바꾸세요. 열린관광 안내의 촛대바위 관람 시간은 3~10월 09:00~18:00, 11~2월 09:00~17:00이며 한 시간 전에 입장이 마감됩니다. 새벽에는 개방된 해변 쪽 전망 구역을 이용하고 바위 진입부 표지를 따르세요.",
        [
          [
            "추암해변",
            "20~30분. 촛대바위길 26 해변 입구에서 공공 산책로를 이용하세요. 낮이나 일출 전에 안전하게 열려 있는 안쪽 조망 지점을 찾으세요."
          ],
          [
            "추암 촛대바위",
            "20~35분. 해변 암석 지대 쪽 지정 전망 구역으로 5~10분 걸으세요. 육지에서 바위를 보고 난간 안쪽에 머무르세요."
          ],
          [
            "북평 해암정",
            "10~15분. 다리 쪽 표지 길을 3~5분 더 걸으세요. 옛 정자는 공공 보행 구역에서 별도 요금 없이 볼 수 있습니다."
          ],
          [
            "추암출렁다리",
            "15~25분. 정자에서 도보 5~10분. 개방 시 무료입니다. 표시된 길로 돌아가거나 열려 있으면 조각공원 출구를 이용하세요."
          ]
        ]
      ],
      [
        "가족 · 천곡 동굴과 자연학습공원, 한섬",
        "동해 도심에서 2시간 30분~3시간 30분. 천곡동굴에서 시작해 한섬해변에서 마칩니다. 추암에서 동굴까지 택시 약 20~30분을 더 잡으세요.",
        "처음 1시간은 동굴과 전시에 배정하세요. 어린이는 야외학습공원과 한섬의 마른 산책 구간만 둘러봐도 좋습니다. 동굴에 젖은 계단과 천장이 낮은 구간이 있습니다. 지급된 안전모를 쓰고 유모차를 써야 한다면 야외공원을 선택하세요.",
        [
          [
            "천곡황금박쥐동굴",
            "오전에 45~60분. 개인권은 현장에서 구입합니다. 공단 안내는 평시 08:30~18:00, 성수기 08:30~19:30입니다. 만 20~64세 5,000원, 만 7~12세 2,000원. 현장 체험학습 단체는 공단 예약 안내를 확인하세요."
          ],
          [
            "천곡동굴 자연학습 체험공원",
            "25~40분. 동굴 옆 야외공간까지 5~10분 걸어가 표지 길에서 돌리네 지형을 봅니다. 야외 산책에 별도 예약 안내는 없습니다."
          ],
          [
            "한섬해변",
            "30~45분. 천곡에서 택시 약 10~15분. 한섬감성바닷길은 무료이며 연중 개방 안내가 있습니다. 너울이 닿지 않는 짧은 보행 구간을 선택하세요."
          ]
        ]
      ],
      [
        "향토 · 북평 오일장, 전천, 옛 채석장",
        "북평에서 삼화까지 점심·택시 이동 포함 3시간 30분~5시간. 추암에서 장까지 택시 약 10~20분을 더 잡고, 채석장 공원에서 돌아오는 교통도 미리 정하세요.",
        "날짜 끝자리가 3이나 8인 날에 오일장이 열립니다. 오전에 장을 보고 점심 전 전천, 오후에 채석장 공원을 둘러보세요. 장이 서지 않거나 공원이 쉬는 날에는 전천만 짧게 걸어도 좋습니다.",
        [
          [
            "북평민속오일장",
            "오전에 45~75분. 장날에는 농산물과 제철 해산물을 구경하세요. 입장료는 없으며 영업시간은 점포마다 다릅니다. 소액 현금이 편리합니다."
          ],
          [
            "전천 뜬다리정원 마루",
            "25~40분. 장터에서 옛 철교 남쪽 진입부까지 도보 약 10~20분. 낮에 열린 강변길과 다리를 걷습니다."
          ],
          [
            "무릉별유천지",
            "60~90분. 전천에서 서쪽 방문자센터까지 택시 약 20~35분. 시 안내는 09:30~17:30, 매표 마감 16:30이며 월요일 휴관(공휴일이면 다음 날)입니다. 성인 6~9월 6,000원, 그 외 4,000원. 셔틀이나 체험을 원하면 수량이 한정되므로 일찍 가세요."
          ]
        ]
      ]
    ],
    "tips": [
      [
        "일출과 해안 안전",
        "한국천문연구원에서 여행일 동해 일출 시각을 조회해 30~45분 일찍 도착하세요. 난간이 있는 지정 전망 구역을 이용하세요. 맑아도 너울이 갯바위와 해안도로를 덮칠 수 있습니다. 방파제와 젖은 바위는 피하고 낙석·출입 통제를 따르며 도로는 표시된 횡단로로 건너세요. 추암 해안길에는 계단이 있습니다. 난간 부근에서는 어린이와 함께 이동하세요."
      ],
      [
        "교통·승차권",
        "코레일에서 날짜를 정해 동해역 열차 운임과 시간표를 확인하고 일정이 확정되면 예매하세요. 추암역은 해당 열차의 정차가 표시된 경우만 이용하세요. 동해시 대중교통정보에서 막차와 환승, 요금표에서 현금·교통카드 운임을 확인하세요. 새벽에 버스가 맞지 않으면 택시를 준비하세요. 시내버스 일반 기본운임은 현금 1,700원, 교통카드 1,530원으로 안내됩니다."
      ],
      [
        "서류·결제·현지 예절",
        "해외에서 온다면 여권별 입국 요건을 확인하고 일정과 보험 정보를 오프라인으로 저장하세요. 휴대전화, 카드, 소액 원화를 준비하세요. 골목 주택과 사찰 법당 근처에서는 조용히 하고, 구급·화재는 119, 경찰은 112, 관광 안내는 1330을 이용하세요. 한국은 원형 2핀 220V·60Hz를 사용합니다. 로밍을 이용한다면 출발 전에 지도를 내려받아 두세요."
      ]
    ],
    "faq": [
      [
        "오전 반나절만 있다면 어디부터 가나요?",
        "추암 해안 코스를 택하세요. 해변에서 출발해 1시간 30분~2시간 30분을 잡습니다. 새벽에 다리가 닫혀 있으면 바위와 정자를 먼저 보고 개방 뒤에 돌아오세요."
      ],
      [
        "일출을 다리 위에서 볼 수 있나요?",
        "열려 있는 육지 전망 구역을 먼저 찾으세요. 여행일 동해 일출 시각보다 30~45분 일찍 도착하고 다리 출입은 현장 통제와 해상 상태를 따르세요."
      ],
      [
        "렌터카 없이도 갈 수 있나요?",
        "동해역과 시내버스를 이용할 수 있습니다. 환승과 막차 시간이 맞는지 확인하고, 맞지 않으면 권역을 하나만 고르세요. 새벽 추암이나 전천에서 채석장까지는 택시가 편합니다."
      ],
      [
        "파도가 큰 날 아이와 어디를 가나요?",
        "천곡동굴과 전시실이 열려 있다면 먼저 방문하세요. 아이가 동굴 계단을 걷기 어렵다면 육지 날씨가 안전할 때 학습공원으로 바꾸거나 야외 일정을 미루세요."
      ]
    ],
    "stopTimes": "방문지와 소요 시간"
  },
  "en": {
    "title": "Chuam Candlestick Rock travel map | 5 Donghae routes",
    "h1": "Chuam and Donghae travel map: Five routes for a half-day or longer",
    "desc": "Plan five Donghae routes from Chuam: sunrise, Mukho’s lanes, valley waterfalls, a family cave outing and market day. Compare stops, fares and access.",
    "intro": "Start with Chuam if the rock or sunrise is your priority. The map shows which stops you can walk between and which call for a separate trip. Choose Mukho for port history, Mureung for granite and waterfalls, Chuam for the coast, Cheongok for a family outing, or Bukpyeong for market day and the inland river landscape.",
    "map": "Donghae route map",
    "alt": "Schematic with Mukho in the north, downtown Cheongok below it, Chuam on the southeast coast, and Bukpyeong, Jeoncheon and Mureung extending west inland.",
    "caption": "North is up and the East Sea is on the right. Route areas are spread out to show the order of stops. Follow local signs and use the numbered index for place names.",
    "scrollHint": "If the map is clipped, swipe sideways. With a keyboard, focus the map area and use the left and right arrow keys.",
    "index": "Numbered stop index",
    "routesLabel": "Choose a route",
    "tipsLabel": "Before you go",
    "faqLabel": "Frequently asked questions",
    "official": "Official visitor information",
    "linksHeading": "More Chuam guides",
    "back": "Chuam guide",
    "entry": "Five themed routes around Chuam and Donghae",
    "nav": [
      "Sunrise guide",
      "Parking and directions",
      "Chuam Beach",
      "Suspension bridge",
      "Chuam half-day walk",
      "Official sources"
    ],
    "sources": {
      "mukho": "Donghae City’s Mukho trail",
      "lighthouse": "Korea Tourism Organization’s lighthouse listing",
      "valley": "Donghae facilities operator: trails and valley fees",
      "valleyHours": "Korea Tourism Organization: seasonal valley hours",
      "coast": "Korea Tourism Organization: Chuam Beach and shore trail",
      "bridge": "Korea Tourism Organization: suspension bridge",
      "bridgeHours": "Coastal tourism portal: suspension bridge hours",
      "cave": "Donghae facilities operator: cave hours and fees",
      "park": "Korea Tourism Organization: nature learning park",
      "hanseom": "Korea Tourism Organization: Hanseom trail",
      "market": "Korea Tourism Organization: Bukpyeong market",
      "river": "Donghae City announcement: Jeoncheon garden bridge",
      "quarry": "Donghae City: quarry park fees and bus stops",
      "rail": "KORAIL times and fares",
      "bus": "Donghae bus journey planner",
      "fare": "Donghae city bus fare notice",
      "sun": "Korea Astronomy and Space Science Institute: sunrise times",
      "swell": "Korea Meteorological Administration: swell forecast",
      "help": "Korea Tourism Organization: emergency contacts",
      "rock": "Korea Tourism Organization: rock viewpoint access",
      "electric": "Korea Tourism Organization: electricity and connectivity",
      "essentials": "Korea Tourism Organization: entry rules and travel essentials"
    },
    "routes": [
      [
        "Culture · Mukho port and hillside lanes",
        "2–3 hours on foot in Mukho. From Chuam, allow a separate 25–40 minute taxi ride each way as a planning estimate and check the return bus before leaving.",
        "Start at the working harbor in the morning, then walk uphill before lunch. The mural streets are residential. Keep voices low and give way on narrow steps. The public streets and park work as a self-guided visit.",
        [
          [
            "Mukho Port",
            "30–45 min in the morning. Start near the fish market and use public paths clear of the unloading areas. Purchases are optional."
          ],
          [
            "Nongoldam-gil",
            "25–40 min. Allow about 5–10 min from the harbor to the lower lanes, then climb toward the lighthouse. The mural lanes are free to walk."
          ],
          [
            "Mukho Lighthouse",
            "20–30 min. Allow 10–20 min from the higher lanes, including steps. The tourism listing gives 09:00–17:00 for the lighthouse visit. Check posted entrance hours and return downhill the way you came."
          ]
        ]
      ],
      [
        "Ecology · Mureung Valley waterfalls",
        "3–4 hours round trip from the valley entrance, plus transfers. From Chuam, allow roughly 35–50 min by taxi each way. The operator gives about 40 min one way from the ticket office to the falls before breaks.",
        "Start in the morning. The valley operator lists ordinary adult admission at ₩4,000. Buy at the entrance. Seasonal hours listed by the national tourism organization are 06:00–20:00 in summer and 09:00–18:00 in winter. Check the day’s trail conditions. Turn at the temple if rain, ice or rising water makes the upper trail unsafe.",
        [
          [
            "Mureungbanseok rock slab",
            "15–20 min. Cross the entrance footbridge and view the granite slab and inscriptions from the trail. The stop is within the valley admission area."
          ],
          [
            "Samhwasa Temple",
            "15–25 min. Walk 5–10 min upstream from the slab to the temple precinct. Keep quiet near worship halls and use the main trail to continue."
          ],
          [
            "Ssang Falls",
            "10–15 min at the viewpoint. Allow 30–45 min uphill from the temple on the marked valley path. Stay on the dry side of the rail and leave extra time for the return."
          ],
          [
            "Yongchu Falls",
            "10–15 min. Follow the signed branch for another 5–10 min when open, then return by the valley trail. Skip the spur if surfaces are slippery."
          ]
        ]
      ],
      [
        "Coast · Chuam sunrise and suspension bridge",
        "1½–2½ hours on foot, starting at Chuam Beach and ending at the suspension bridge. If you watch sunrise, count any wait for daytime bridge access separately.",
        "The beach is listed as open year-round. Swimming services are seasonal. Marine tourism guidance gives 09:00–20:00 as regular bridge hours, with a longer summer schedule during the official bathing season. Published listings vary. Plan the bridge for daytime and follow on-site gates and weather closures. If swell is strong or there are rockfall notices, choose the cave instead. The Korean accessible-tourism listing gives 09:00–18:00 March–October and 09:00–17:00 November–February for the rock site, with last entry an hour earlier. For dawn, use an open beach-side viewpoint and follow signs at the rock entrance.",
        [
          [
            "Chuam Beach",
            "20–30 min. Start at the beach entrance at 26 Chotdaebawi-gil and use the public promenade. Look for open, set-back viewpoints in daylight or before sunrise if access is safe."
          ],
          [
            "Chuam Candlestick Rock",
            "20–35 min. Walk 5–10 min toward the public viewpoint at the rocky end of the beach. The rock is viewed from land. Stay behind railings and off wave-washed rocks."
          ],
          [
            "Bukpyeong Haeamjeong Pavilion",
            "10–15 min. Continue 3–5 min along the marked path toward the bridge. View the old pavilion from the public side at no extra charge."
          ],
          [
            "Chuam Suspension Bridge",
            "15–25 min. Allow 5–10 min from the pavilion. Crossing is free when the gate is open. Return on the signed paths or use the park exit if open."
          ]
        ]
      ],
      [
        "Family · Cheongok cave, nature park and Hanseom",
        "2½–3½ hours in central Donghae. Start at the cave in Cheongok and finish at Hanseom Beach. From Chuam, allow roughly 20–30 min by taxi to the cave.",
        "Use the first hour for the cave and exhibition. Choose the outdoor learning park and a short, dry section of Hanseom for younger children. The cave has wet steps and low sections. Use the issued helmet and choose the outdoor park if a child needs a stroller.",
        [
          [
            "Cheongok Golden Bat Cave",
            "45–60 min in the morning. Buy individual tickets on site. The operator lists 08:30–18:00 normally and 08:30–19:30 in peak season. Ages 20–64 ₩5,000, ages 7–12 ₩2,000. School groups can ask the operator about reservations."
          ],
          [
            "Cheongok Cave Nature Learning Park",
            "25–40 min. Walk 5–10 min beside the cave to the outdoor area and look for the karst depressions on the signed path. No separate booking is listed for the outdoor walk."
          ],
          [
            "Hanseom Beach",
            "30–45 min. Allow about 10–15 min by taxi from Cheongok. The free coastal trail is listed as open year-round. Choose a short promenade segment away from swell."
          ]
        ]
      ],
      [
        "Countryside · Bukpyeong market, Jeoncheon and the old quarry",
        "3½–5 hours from Bukpyeong to Samhwa including lunch and a taxi transfer. From Chuam, add about 10–20 min by taxi to the market and plan a ride back from the quarry park.",
        "Choose a date ending in 3 or 8 for the five-day market. Base the route on the market in the morning, the river before lunch and the quarry park in the afternoon. If the market is quiet or the park is closed, make the river a short independent outing.",
        [
          [
            "Bukpyeong Five-Day Market",
            "45–75 min in the morning. Browse the produce and seasonal seafood stalls on market days. Entry is free and stall hours vary. Bring small notes for purchases."
          ],
          [
            "Jeoncheon Tteundari Garden Maru",
            "25–40 min. Allow around 10–20 min on foot from the market area to the southern approach to the former railway bridge. Walk the public riverside and garden bridge in daylight where open."
          ],
          [
            "Mureung Byeolyucheonji",
            "60–90 min. Take a taxi west to the visitor center, allowing about 20–35 min from the river. The city lists 09:30–17:30, last tickets 16:30. Usually closed Monday, or the next day when Monday is a holiday. Adult admission is ₩6,000 June–September and ₩4,000 otherwise. Limited activity and shuttle tickets can sell out, so arrive early for those."
          ]
        ]
      ]
    ],
    "tips": [
      [
        "Sunrise and coastal safety",
        "Look up your date in Donghae (KST) and aim to arrive 30–45 min early. Pick a designated viewpoint with railings. Swell can reach paths and coastal roads even under clear skies. Keep off breakwaters and wet rock, obey rockfall closures, and use marked road crossings. If an approach is closed, switch to a land-side stop. Chuam’s waterside paths include stairs. Keep young children close near railings."
      ],
      [
        "Transport and tickets",
        "Search Donghae Station in KORAIL for the date-specific train fare and consider reserving seats when your dates are firm. Use Chuam Station only if your train itinerary shows a stop. Check the Donghae bus planner for the last return trip and the official city fare schedule for cash and transport-card fares. Plan a taxi if you need to be at Chuam before the first practical bus. The published adult city-bus base fare is ₩1,700 in cash or ₩1,530 with a transport card."
      ],
      [
        "Documents, payments and local etiquette",
        "Check entry rules for your passport and save offline copies of your itinerary and insurance details. Carry a charged phone, a payment card and some Korean won for small purchases. Keep phones quiet near homes and temple halls. In Korea call 119 for ambulance or fire, 112 for police or 1330 for tourist assistance. Korea uses 220 V / 60 Hz with two round pins. Download a map before leaving if you will rely on roaming."
      ]
    ],
    "faq": [
      [
        "Which route works if I only have one morning?",
        "Choose the Chuam coastal route. Allow 1½–2½ hours from the beach. If early access to the bridge is unavailable, see the rock and pavilion first and return to the bridge after the gate opens."
      ],
      [
        "Can I rely on the bridge as a sunrise viewpoint?",
        "Use an open public viewpoint on land. Check Donghae’s sunrise for your date and aim to be there 30–45 minutes early. Gates and sea conditions determine whether the bridge is accessible."
      ],
      [
        "Can I visit without renting a car?",
        "Yes. Use Donghae Station and check the city bus planner. Keep each outing to one area unless the return and transfer times work. A taxi is useful for a predawn arrival or between the river and quarry park."
      ],
      [
        "Which family option works when the coast is rough?",
        "Start at the Cheongok cave and exhibition if open. For a child who cannot manage cave steps, choose the outdoor learning park only if land conditions are safe, or postpone the outside stops."
      ]
    ],
    "stopTimes": "Stop names and visit times"
  },
  "zh": {
    "title": "楚岩燭台岩旅遊地圖｜韓國東海市五條路線",
    "h1": "楚岩燭台岩與東海市旅遊地圖，半天起走的五條路線",
    "desc": "從楚岩看日出，走訪墨湖漁港、武陵溪谷、泉谷洞窟與北坪五日市。比較韓國東海市五條路線的站點、交通、票價和開放資訊。",
    "intro": "想看燭台岩或追日出，就從楚岩開始。地圖把能走路串聯的景點和需要搭車的區域標清楚。想聽漁港故事選墨湖，想看花崗岩和瀑布選武陵，想看日出與海景選楚岩，帶孩子選泉谷，想逛市集及走河岸則選北坪。",
    "map": "東海市路線地圖",
    "alt": "示意圖上方為墨湖，往下是市區泉谷，東南岸是楚岩，北坪、箭川和武陵往西延伸到內陸。",
    "caption": "上方為北，右側是海。站點經過疏排以呈現停靠次序。實際移動請依現場指示，並以編號索引核對地名。",
    "scrollHint": "若地圖顯示不完整，可向左右滑動。使用鍵盤時，先將焦點移到地圖區，再按左右方向鍵。",
    "index": "站點編號索引",
    "routesLabel": "選擇路線",
    "tipsLabel": "出發前查看",
    "faqLabel": "常見問題",
    "official": "官方旅遊資訊",
    "linksHeading": "楚岩相關指南",
    "back": "楚岩主指南",
    "entry": "楚岩與東海市五條主題路線地圖",
    "nav": [
      "日出指南",
      "停車與交通",
      "楚岩海灘",
      "楚岩吊橋",
      "楚岩半日步行",
      "官方資料來源"
    ],
    "sources": {
      "mukho": "東海市墨湖步行路線",
      "lighthouse": "韓國觀光公社墨湖燈塔資訊",
      "valley": "東海市設施管理公團溪谷路線與票價",
      "valleyHours": "韓國觀光公社溪谷季節開放時間",
      "coast": "韓國觀光公社楚岩海灘與海岸步道",
      "bridge": "韓國觀光公社楚岩吊橋資訊",
      "bridgeHours": "韓國海洋觀光入口網站吊橋時間",
      "cave": "東海市設施管理公團洞窟時間與票價",
      "park": "韓國觀光公社自然學習體驗公園",
      "hanseom": "韓國觀光公社韓島海岸步道",
      "market": "韓國觀光公社北坪民俗五日市",
      "river": "東海市箭川鐵橋花園開放公告",
      "quarry": "東海市武陵別有天地票價與公車站",
      "rail": "韓國鐵道公社列車時刻與票價",
      "bus": "東海市公車路線查詢",
      "fare": "東海市市區公車票價公告",
      "sun": "韓國天文研究院日出時間",
      "swell": "韓國氣象廳長浪預報",
      "help": "韓國觀光公社緊急聯絡方式",
      "rock": "韓國觀光公社燭台岩觀景區資訊",
      "electric": "韓國觀光公社電力與通訊資訊",
      "essentials": "韓國觀光公社入境與旅遊資訊"
    },
    "routes": [
      [
        "人文 · 墨湖漁港與山坡巷弄",
        "墨湖步行約 2–3 小時。從楚岩搭計程車單程另抓 25–40 分鐘，出發前先查回程公車。",
        "上午先逛漁港，再趁午餐前上坡。壁畫巷仍有居民，在窄階梯上相互禮讓並放低音量。公共巷道及小公園適合自助遊覽。",
        [
          [
            "墨湖港",
            "上午停 30–45 分鐘。從魚市場一帶的公共步道開始，避開卸貨區；購物另計。"
          ],
          [
            "論谷壁畫路",
            "停 25–40 分鐘。從港口走 5–10 分鐘到坡下巷口，再沿壁畫往燈塔上坡。巷道免費。"
          ],
          [
            "墨湖燈塔",
            "停 20–30 分鐘。由上段巷道步行約 10–20 分鐘，沿途有階梯。觀光公社燈塔資訊列 09:00–17:00，依現場開放時間入場，再循原路下坡。"
          ]
        ]
      ],
      [
        "生態 · 武陵溪谷岩盤與瀑布",
        "谷口往返抓 3–4 小時，交通另計。楚岩搭計程車單程約 35–50 分鐘。管理公團估算從入口管理所到瀑布單程約 40 分鐘，不含休息。",
        "上午進谷，入口現場購票。管理公團一般成人票 4,000 韓元；觀光公社列夏季 06:00–20:00、冬季 09:00–18:00。先查當日步道狀態，遇雨、結冰或溪水上漲就在三和寺折返。",
        [
          [
            "武陵磐石",
            "停 15–20 分鐘。過入口的新仙橋，從步道看花崗岩與石刻。包含在溪谷門票內。"
          ],
          [
            "三和寺",
            "停 15–25 分鐘。由磐石往上游步行 5–10 分鐘。在佛殿一帶放低聲音，之後走主步道。"
          ],
          [
            "雙瀑布",
            "在觀景點停 10–15 分鐘。由三和寺循主路上坡約 30–45 分鐘，遠離濕岩並留回程時間。"
          ],
          [
            "龍湫瀑布",
            "停 10–15 分鐘。支線開放時再步行約 5–10 分鐘，之後沿溪谷原路返回。路面濕滑時跳過此段。"
          ]
        ]
      ],
      [
        "濱海 · 楚岩日出與吊橋",
        "從楚岩海灘步行到吊橋約 1.5–2.5 小時。若先看日出，等吊橋開放的時間另計。",
        "海灘全年開放，泳區服務按季節提供。韓國海洋觀光資料列吊橋平時 09:00–20:00，正式夏季泳區開放期間延長。各官方資料的時段有差異，安排白天過橋，並以現場閘門和天候管制為準。若有大浪或落石封閉，改走洞窟路線。 韓國無障礙旅遊資料列燭台岩觀景區 3–10 月 09:00–18:00、11–2 月 09:00–17:00，提前一小時停止入場。黎明請使用開放的海灘側觀景點，並遵守岩區入口指示。",
        [
          [
            "楚岩海灘",
            "停 20–30 分鐘。從燭台岩路 26 號的海灘入口走公共步道，白天或黎明時使用安全、開放且離浪較遠的觀景點。"
          ],
          [
            "楚岩燭台岩",
            "停 20–35 分鐘。走 5–10 分鐘到海灘岩岸端的指定觀景區，在陸地看巨岩，留在欄杆內，不踏濕岩。"
          ],
          [
            "北坪海巖亭",
            "停 10–15 分鐘。循往吊橋的指示步行 3–5 分鐘，可在公共步道免費欣賞古亭外觀。"
          ],
          [
            "楚岩吊橋",
            "停 15–25 分鐘。由古亭步行 5–10 分鐘。開放時免費；循指示折返，或在雕塑公園出口開放時由該處離開。"
          ]
        ]
      ],
      [
        "親子 · 泉谷洞窟、自然公園與韓島",
        "市區半日約 2.5–3.5 小時。從泉谷洞窟開始，在韓島海灘結束。由楚岩搭計程車到洞窟另抓 20–30 分鐘。",
        "先留一小時給洞窟與展覽。幼童可改走戶外學習公園，並選韓島乾燥的短段步道。洞內有濕階梯及低矮處，請戴發放的安全帽；需要推車的家庭選戶外公園。",
        [
          [
            "泉谷黃金蝙蝠洞窟",
            "上午停 45–60 分鐘，散客可現場購票。公團列平時 08:30–18:00、旺季至 19:30。20–64 歲 5,000 韓元、7–12 歲 2,000 韓元。校外教學團體可向公團查詢預約。"
          ],
          [
            "泉谷洞窟自然學習體驗公園",
            "停 25–40 分鐘。從洞窟旁步行 5–10 分鐘，沿指示觀察喀斯特窪地。戶外散步未列另行預約。"
          ],
          [
            "韓島海灘",
            "停 30–45 分鐘。從泉谷搭計程車約 10–15 分鐘。韓島海岸步道免費，官方列全年開放。只走遠離浪區的一小段。"
          ]
        ]
      ],
      [
        "鄉野 · 北坪五日市、箭川與舊採石場",
        "北坪出發到三和，含午餐和計程車接駁約 3.5–5 小時。從楚岩到市場另抓 10–20 分鐘車程，先安排離開採石場公園的交通。",
        "每月尾數為 3、8 的日子有五日市。上午到市場，午餐前走箭川，下午去採石場公園。沒有擺攤或公園休館時，可將箭川當作獨立短程散步。",
        [
          [
            "北坪民俗五日市",
            "上午停 45–75 分鐘，逛農產與當季海鮮。入場免費，攤商各有營業時間，購物可備小額現金。"
          ],
          [
            "箭川舊鐵橋花園",
            "停 25–40 分鐘。市場一帶走約 10–20 分鐘到舊鐵橋南端入口。白天走開放的公共河岸和花園橋。"
          ],
          [
            "武陵別有天地",
            "停 60–90 分鐘。從箭川搭計程車往西約 20–35 分鐘到遊客中心。市府列 09:30–17:30，16:30 停售票，週一休館，逢假日順延。成人 6–9 月 6,000 韓元，其餘月份 4,000 韓元。接駁與體驗票有限，想搭乘可早到。"
          ]
        ]
      ]
    ],
    "tips": [
      [
        "日出與海岸安全",
        "用韓國天文研究院查旅行當天的東海市日出，建議早到 30–45 分鐘。選有欄杆的指定觀景區。晴天也可能有長浪撲上海岸道路，請遠離消波堤與濕岩，遵守落石管制，過馬路走標示好的行人穿越道。 楚岩海岸步道有階梯。在欄杆旁請牽好孩子。"
      ],
      [
        "交通與車票",
        "在韓國鐵道公社按日期查東海站列車時刻和票價，日期確定後可訂票。只有班表明列停站才安排在楚岩站下車。用東海市公車系統查回程末班和轉乘，並看官方票價表的現金及交通卡價格。黎明無合適公車時先安排計程車。 公告的一般市區公車基本票價，現金為 1,700 韓元，交通卡為 1,530 韓元。"
      ],
      [
        "證件、付款與禮節",
        "查自己護照適用的入境規定，把行程和保險資料存成離線檔。帶充好電的手機、付款卡與少量韓元。住家巷弄和寺院佛殿旁請保持安靜；在韓國可打 119 叫救護車或報火警，112 報警，1330 尋求旅遊協助。 韓國為 220 V／60 Hz 雙圓孔插座。依賴漫遊上網時，先下載離線地圖。"
      ]
    ],
    "faq": [
      [
        "只有一個上午，應先走哪條？",
        "走楚岩濱海線最直接。從海灘起算 1.5–2.5 小時；若清晨吊橋未開，先看燭台岩與海巖亭，開放後再回來。"
      ],
      [
        "能在吊橋上看日出嗎？",
        "先選開放的陸上指定觀景點，按旅行當天東海市日出時間提早 30–45 分鐘到。吊橋能否通行要看現場閘門和海況。"
      ],
      [
        "不租車能走這些路線嗎？",
        "可以從東海站接市區公車。回程與轉乘班次接不上時，專心遊一個區域。黎明進楚岩或從箭川去採石場，計程車較實用。"
      ],
      [
        "遇上大浪，可以帶孩子去哪裡？",
        "泉谷洞窟和展覽開放時可優先安排。若孩子走不了洞內階梯，只在陸地天候安全時改逛戶外學習公園，或延後戶外行程。"
      ]
    ],
    "stopTimes": "站點與停留時間"
  },
  "ja": {
    "title": "楚岩燭台岩の観光マップ｜韓国・東海市の5コース",
    "h1": "楚岩燭台岩と東海市の観光マップ、半日から楽しむ5コース",
    "desc": "楚岩の日の出、墨湖の路地、武陵渓谷の滝、泉谷の洞窟、北坪の五日市へ。韓国・東海市の5コースを、見どころ・交通・料金から選べます。",
    "intro": "燭台岩や日の出が目当てなら楚岩から。徒歩でつなげる場所と、別に乗り物で移動する地区を地図で確認できます。漁港の歴史は墨湖、花崗岩と滝は武陵、朝日と海は楚岩、親子なら泉谷、市場と川辺の風景は北坪がおすすめです。",
    "map": "東海市のコース地図",
    "alt": "北に墨湖、その南に市街地の泉谷、南東の海岸に楚岩、西の内陸へ北坪、チョンチョン川、武陵が続く概略図。",
    "caption": "上が北、右が海です。訪問順が読みやすいように間隔を広げた概略図です。現地標識と番号別の地名を確認して移動してください。",
    "scrollHint": "地図が見切れるときは左右にスワイプしてください。キーボードでは地図にフォーカスし、左右の矢印キーで移動できます。",
    "index": "立ち寄り先の番号索引",
    "routesLabel": "コースを選ぶ",
    "tipsLabel": "出発前の確認",
    "faqLabel": "よくある質問",
    "official": "公式観光情報",
    "linksHeading": "楚岩の関連ガイド",
    "back": "楚岩のメインガイド",
    "entry": "楚岩と東海市のテーマ別5コース地図",
    "nav": [
      "日の出ガイド",
      "駐車場・アクセス",
      "楚岩海岸",
      "楚岩吊り橋",
      "楚岩半日散歩",
      "公式情報の出典"
    ],
    "sources": {
      "mukho": "東海市の墨湖散策案内",
      "lighthouse": "韓国観光公社の墨湖灯台案内",
      "valley": "東海市施設管理公団の渓谷ルートと料金",
      "valleyHours": "韓国観光公社の渓谷利用時間",
      "coast": "韓国観光公社の楚岩海岸・遊歩道案内",
      "bridge": "韓国観光公社の楚岩吊り橋案内",
      "bridgeHours": "韓国海洋観光ポータルの吊り橋利用時間",
      "cave": "東海市施設管理公団の洞窟時間・料金",
      "park": "韓国観光公社の自然学習体験公園案内",
      "hanseom": "韓国観光公社のハンソム海辺の道",
      "market": "韓国観光公社の北坪五日市案内",
      "river": "東海市の旧鉄道橋庭園の開設案内",
      "quarry": "東海市の武陵別有天地の料金とバス停",
      "rail": "韓国鉄道公社の時刻表と運賃",
      "bus": "東海市のバス経路検索",
      "fare": "東海市の市内バス運賃表",
      "sun": "韓国天文研究院の日の出時刻",
      "swell": "韓国気象庁のうねり予測",
      "help": "韓国観光公社の緊急連絡先",
      "rock": "韓国観光公社の燭台岩利用案内",
      "electric": "韓国観光公社の電源・通信情報",
      "essentials": "韓国観光公社の入国・旅行基本情報"
    },
    "routes": [
      [
        "文化 · 墨湖港と坂の路地",
        "墨湖で徒歩2〜3時間。楚岩からはタクシーで片道約25〜40分を別に見込み、出発前に帰りのバスを調べましょう。",
        "午前中に漁港を見て、昼食前に坂を上ります。壁画の路地は住民の生活道路です。狭い階段では譲り合い、声を落として散策しましょう。公共の路地と小公園は自由に歩けます。",
        [
          [
            "墨湖港",
            "午前に30〜45分。魚市場付近の公共通路から歩き、荷揚げ場所を避けます。買い物は任意です。"
          ],
          [
            "ノンゴルダムギル",
            "25〜40分。港から坂下の路地入口まで徒歩約5〜10分、壁画沿いに灯台を目指します。路地は無料です。"
          ],
          [
            "墨湖灯台",
            "20〜30分。上部の路地から階段を含め徒歩約10〜20分です。韓国観光公社の灯台案内は09:00〜17:00。現地の入場時間を確認し、来た道を下ります。"
          ]
        ]
      ],
      [
        "自然 · 武陵渓谷の花崗岩と滝",
        "渓谷入口から往復3〜4時間、移動は別です。楚岩からタクシーで片道約35〜50分。管理公団によると管理所から滝までは休憩を除き片道約40分です。",
        "朝から歩き、入口で入場券を購入します。管理公団の一般大人料金は4,000ウォン。韓国観光公社の案内では夏季06:00〜20:00、冬季09:00〜18:00です。当日の登山道を確認し、雨、凍結、増水時は三和寺で引き返しましょう。",
        [
          [
            "武陵盤石",
            "15〜20分。入口の橋を渡り、歩道から花崗岩と刻字を見ます。渓谷の入場料に含まれます。"
          ],
          [
            "三和寺",
            "15〜25分。盤石から上流へ5〜10分。仏殿付近では静かにし、次へは主道を利用します。"
          ],
          [
            "双瀑布",
            "展望場所で10〜15分。三和寺から標識のある登り道を約30〜45分。濡れた岩を避け、戻る時間を確保してください。"
          ],
          [
            "龍湫滝",
            "10〜15分。開いていれば分岐をさらに5〜10分歩き、渓谷の道を戻ります。滑りやすい日は分岐を省きます。"
          ]
        ]
      ],
      [
        "海岸 · 楚岩の日の出と吊り橋",
        "楚岩海岸から吊り橋まで徒歩1時間半〜2時間半。朝日を見る場合、吊り橋の開場までの待ち時間は別です。",
        "海岸は通年開放の案内があり、海水浴のサービスは季節限定です。海洋観光ポータルは吊り橋の通常時間を09:00〜20:00、夏の海水浴場開設中は延長と案内しています。公表時間は情報源で異なるため、昼間に計画し、現地ゲートと天候による規制に従ってください。大きなうねりや落石規制があれば洞窟へ。 韓国観光公社のバリアフリー観光案内では燭台岩の観覧は3〜10月09:00〜18:00、11〜2月09:00〜17:00で、最終入場は1時間前です。早朝は開放されている海岸側の展望場所を利用し、岩場側入口の標識に従ってください。",
        [
          [
            "楚岩海岸",
            "20〜30分。チョッテバウィギル26の海岸入口から公共遊歩道へ。日中や明け方は、開放されている波から離れた展望場所を選びます。"
          ],
          [
            "楚岩燭台岩",
            "20〜35分。海岸の岩場側にある指定展望場所まで徒歩5〜10分。陸側から眺め、柵の内側にとどまります。"
          ],
          [
            "北坪海岩亭",
            "10〜15分。吊り橋の標識に沿って3〜5分。公共通路から歴史ある東屋を無料で見られます。"
          ],
          [
            "楚岩吊り橋",
            "15〜25分。東屋から5〜10分で、開場時は無料です。標識に沿って戻るか、開いていれば彫刻公園の出口へ。"
          ]
        ]
      ],
      [
        "親子 · 泉谷の洞窟と自然公園、ハンソム",
        "東海市街で2時間半〜3時間半。泉谷の洞窟から始め、ハンソム海岸で終えます。楚岩から洞窟まではタクシーで約20〜30分を追加。",
        "初めの1時間は洞窟と展示に。小さな子には屋外学習公園とハンソムの乾いた短い遊歩道がおすすめです。洞内は濡れた段差や天井が低い所があります。備え付けのヘルメットを着用し、ベビーカーが必要なら屋外公園を選びます。",
        [
          [
            "泉谷黄金コウモリ洞窟",
            "午前に45〜60分。個人券は現地で購入できます。管理公団は通常08:30〜18:00、繁忙期08:30〜19:30と案内。20〜64歳5,000ウォン、7〜12歳2,000ウォン。校外学習の団体は管理公団へ予約を確認してください。"
          ],
          [
            "泉谷洞窟自然学習体験公園",
            "25〜40分。洞窟の横を5〜10分歩いて屋外へ。標識に沿ってカルスト地形のくぼみを観察します。散策の別途予約案内はありません。"
          ],
          [
            "ハンソム海岸",
            "30〜45分。泉谷からタクシーで約10〜15分。海辺の道は無料で通年開放と案内されています。波から離れた短い区間を歩きましょう。"
          ]
        ]
      ],
      [
        "郷土 · 北坪五日市、川辺と旧採石場",
        "北坪から三和まで、昼食とタクシー移動を含め3時間半〜5時間。楚岩から市場へタクシーで約10〜20分を追加し、採石場公園からの帰路も確認しましょう。",
        "日付の末尾が3か8の日に五日市が立ちます。朝に市場、昼食前にチョンチョン川、午後に採石場公園へ。市の立たない日や休園日には川辺だけでも楽しめます。",
        [
          [
            "北坪民俗五日市",
            "午前に45〜75分。農産物や旬の魚介の露店を見て回ります。入場無料で営業時間は店ごとに異なります。小額の現金があると便利です。"
          ],
          [
            "チョンチョン川の旧鉄道橋庭園",
            "25〜40分。市場付近から旧鉄道橋の南側入口まで徒歩約10〜20分。日中に開放されている川沿いと庭園橋を歩きます。"
          ],
          [
            "武陵別有天地",
            "60〜90分。川から西のビジターセンターへタクシーで約20〜35分。市の案内は09:30〜17:30、販売終了16:30。月曜休園、祝日の場合は翌日休園です。大人は6〜9月6,000ウォン、それ以外は4,000ウォン。シャトルや体験の券数に限りがあるため、利用するなら早めに。"
          ]
        ]
      ]
    ],
    "tips": [
      [
        "朝日と海岸の安全",
        "韓国天文研究院で当日の東海市の日の出時刻を調べ、30〜45分早めに着きましょう。柵のある指定展望場所を選びます。晴天でもうねりが海岸道路に達することがあります。防波堤と濡れた岩を避け、落石規制を守り、道路は指定の横断箇所を使ってください。 楚岩の遊歩道には階段があります。柵の近くでは子どもから目を離さないでください。"
      ],
      [
        "交通と切符",
        "韓国鉄道公社で日付を指定して東海駅への時刻と運賃を確認し、日程が決まれば予約しましょう。楚岩駅は列車の停車が確認できた場合に使います。東海市のバス検索で乗り継ぎと最終便、運賃表で現金・交通カード運賃を確認。日の出前にバスが合わなければタクシーを手配します。 公表されている一般の市内バス基本運賃は現金1,700ウォン、交通カード1,530ウォンです。"
      ],
      [
        "書類・支払い・マナー",
        "旅券に応じた入国要件を確認し、旅程と保険情報をオフラインに保存しましょう。充電した端末、決済カード、少額のウォンを携帯。住宅の路地や寺の仏殿近くでは静かに。韓国内では救急・消防119、警察112、観光案内1330です。 韓国の電源は丸形2ピンの220V・60Hzです。ローミングを利用するなら事前に地図を保存しておきましょう。"
      ]
    ],
    "faq": [
      [
        "午前中だけならどのコースがよいですか？",
        "楚岩の海岸コースが便利です。海岸から1時間半〜2時間半。吊り橋が閉まっている早朝は、岩と海岩亭を先に見て開場後に戻りましょう。"
      ],
      [
        "吊り橋から日の出を見られますか？",
        "開いている陸側の指定展望場所を選び、当日の日の出より30〜45分早く着きましょう。吊り橋の通行は現地ゲートと海況次第です。"
      ],
      [
        "レンタカーなしでも回れますか？",
        "東海駅と市内バスで移動できます。乗り継ぎや帰りのバスが合わない日は1地区に絞り、早朝の楚岩や川から採石場への移動にはタクシーを使うと便利です。"
      ],
      [
        "波が高い日に子どもと行くなら？",
        "開いていれば泉谷の洞窟と展示を先に。子どもが洞内の段差を歩けない場合は、陸上の天候が安全なときだけ屋外学習公園に変更するか、屋外を別日にしましょう。"
      ]
    ],
    "stopTimes": "立ち寄り場所と滞在時間"
  }
};
