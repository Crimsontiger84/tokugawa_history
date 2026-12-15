const generalsData = {
    // 사천왕
    honda: {
        id: 'honda',
        name: '혼다 다다카쓰',
        role: '사천왕 (四天王)',
        img: 'images/honda.png',
        desc: '도쿠가와 사천왕 중 한 명. 평생 57회의 전투에 참가했음에도 단 한 번도 상처를 입지 않았다는 전설적인 맹장입니다. 도요토미 히데요시조차 "천하 무쌍의 장수"라 칭찬했으며, 그의 상징인 녹각(사슴뿔) 투구는 적들에게 공포의 대상이었습니다. 무용뿐만 아니라 의리 또한 깊어 이에야스의 두터운 신임을 받았습니다.'
    },
    sakai: {
        id: 'sakai',
        name: '사카이 다다쓰구',
        role: '사천왕 (四天王)',
        img: 'images/sakai.png',
        desc: '도쿠가와 사천왕의 필두이자 가신단의 최고참. 나가시노 전투에서 오다-도쿠가와 연합군이 승리하는 데 결정적인 역할을 한 다케다 군의 배후 기습을 성공시킨 인물입니다. 노련한 전술과 충성심으로 이에야스의 패업에 지대한 공헌을 하였습니다.'
    },
    sakakibara: {
        id: 'sakakibara',
        name: '사카키바라 야스마사',
        role: '사천왕 (四天王)',
        img: 'images/sakakibara.png',
        desc: '사천왕 중 한 명으로, 혼다 다다카쓰와 동갑내기이자 라이벌이었습니다. 코마키-나가쿠테 전투에서 도요토미 히데요시의 분노를 사는 격문을 발표할 정도로 대담했으며, 무용뿐만 아니라 서예와 행정에도 능했던 지장(智将)이었습니다.'
    },
    ii_naomasa: {
        id: 'ii_naomasa',
        name: '이이 나오마사',
        role: '사천왕 (四天王)',
        img: 'images/ii_naomasa.png',
        desc: '사천왕 중 가장 젊은 장수. 붉은 갑옷으로 무장한 부대인 \'이이의 붉은 악마(아카조나에)\'를 이끌며 전장을 누볐습니다. 세키가하라 전투에서 최선봉에 서서 용맹하게 싸우다 입은 총상으로 인해 젊은 나이에 요절했지만, 그의 활약은 도쿠가와 가문의 승리에 쐐기를 박았습니다.'
    },
    // 기타 십육신장 (사천왕 제외 12명)
    okubo_tadayo: {
        id: 'okubo_tadayo',
        name: '오쿠보 다다요',
        role: '십육신장',
        img: 'images/okubo_tadayo.png',
        desc: '도쿠가와 가문의 오랜 가신으로 미카와 일향종 반란 진압 등 수많은 전투에서 활약했습니다. 항상 이에야스의 곁에서 그를 지켰으며, 충직하고 성실한 성품으로 널리 알려져 있습니다.'
    },
    okubo_tadasuke: {
        id: 'okubo_tadasuke',
        name: '오쿠보 다다스케',
        role: '십육신장',
        img: 'images/okubo_tadasuke.png',
        desc: '다다요의 동생. 형과 함께 이에야스를 위해 분골쇄신했으며 뛰어난 창술을 자랑했습니다. 타케다 가문과의 여러 전투에서 선봉에 서서 큰 공을 세웠습니다.'
    },
    torii_mototada: {
        id: 'torii_mototada',
        name: '토리이 모토타다',
        role: '십육신장',
        img: 'images/torii_mototada.png',
        desc: '이에야스의 어린 시절(인질 시절)부터 함께한 최측근. 세키가하라 전투 직전, 서군의 대군을 막기 위해 후시미성에서 장렬히 결사항전하여 이에야스가 동군을 결집할 시간을 벌어주고 전사한 충신입니다.'
    },
    torii_tadayoshi: {
        id: 'torii_tadayoshi',
        name: '토리이 다다요시',
        role: '십육신장',
        img: 'images/torii_tadayoshi.png',
        desc: '토리이 모토타다의 아버지로, 이마가와 가문의 인질이었던 이에야스를 위해 쌀을 몰래 비축하며 가문의 재건을 준비했던 눈물겨운 충성심의 소유자입니다.'
    },
    hattori_hanzo: {
        id: 'hattori_hanzo',
        name: '핫토리 한조',
        role: '십육신장',
        img: 'images/hattori_hanzo.png',
        desc: '이가 닌자들을 통솔했던 인물로 유명하지만, 실제로는 창술에 매우 뛰어난 무장이기도 했습니다. 이가 넘기(혼노지의 변 직후 이에야스의 탈출)에서 이가와 고가 닌자들을 동원해 이에야스를 무사히 탈출시킨 일등 공신입니다.'
    },
    watanabe_moritsuna: {
        id: 'watanabe_moritsuna',
        name: '와타나베 모리쓰나',
        role: '십육신장',
        img: 'images/watanabe_moritsuna.png',
        desc: '뛰어난 창술 덕분에 \'창의 한조\'라 불렸습니다. 미카와 일향종 반란 때는 일시적으로 이에야스에게 반기를 들었으나, 용서받은 후 아네가와 전투, 미카타가하라 전투 등에서 수많은 전공을 세웠습니다.'
    },
    hiraiwa_chikayoshi: {
        id: 'hiraiwa_chikayoshi',
        name: '히라이와 지카요시',
        role: '십육신장',
        img: 'images/hiraiwa_chikayoshi.png',
        desc: '이에야스의 슨푸 인질 시절부터 동고동락한 가신. 이에야스의 장남 노부야스의 후견인을 맡을 정도로 신임이 두터웠으며, 내정과 군사 양면에서 활약했습니다.'
    },
    naito_masanari: {
        id: 'naito_masanari',
        name: '나이토 마사나리',
        role: '십육신장',
        img: 'images/naito_masanari.png',
        desc: '활의 명수로 유명하여 \'나이토의 백발백중\'이라 불렸습니다. 수많은 전장에서 적의 무장들을 활로 쓰러뜨렸으며, 이에야스의 본진을 호위하는 중요한 임무를 맡았습니다.'
    },
    takagi_kiyohide: {
        id: 'takagi_kiyohide',
        name: '다카기 기요히데',
        role: '십육신장',
        img: 'images/takagi_kiyohide.png',
        desc: '오다 노부나가와 도요토미 히데요시의 가신으로도 있었으나 이후 도쿠가와 가문에 합류하여 공을 세운 무장. 노련한 전술안을 가진 장수였습니다.'
    },
    yonekitsu_tsuneharu: {
        id: 'yonekitsu_tsuneharu',
        name: '요네키쓰 쓰네하루',
        role: '십육신장',
        img: 'images/yonekitsu_tsuneharu.png',
        desc: '미카와 시대부터 헌신적으로 도쿠가와를 섬겼던 무장. 타케다 군과의 격전에서 두각을 나타냈으며 막부의 기초를 다지는 데 기여했습니다.'
    },
    matsudaira_yasutada: {
        id: 'matsudaira_yasutada',
        name: '마쓰다이라 야스타다',
        role: '십육신장',
        img: 'images/matsudaira_yasutada.png',
        desc: '도쿠가와 이에야스의 친족(일문) 출신으로, 여러 전투에서 선봉을 맡아 막강한 무력을 과시했습니다. 도쿠가와 가문의 굳건한 결속력을 보여주는 상징적 인물입니다.'
    },
    hachiya_tadatsugu: {
        id: 'hachiya_tadatsugu',
        name: '하치야 다다쓰구',
        role: '십육신장',
        img: 'images/hachiya_tadatsugu.png',
        desc: '본래 오다 노부나가의 가신이었으나 나중에 이에야스를 섬기게 된 장수. 전투 경험이 풍부하여 도쿠가와 군의 전력 강화에 큰 도움을 주었습니다.'
    }
};

const fourKingsIds = ['sakai', 'honda', 'sakakibara', 'ii_naomasa'];
const sixteenGeneralsIds = [
    'okubo_tadayo', 'okubo_tadasuke', 'torii_mototada', 'torii_tadayoshi',
    'hattori_hanzo', 'watanabe_moritsuna', 'hiraiwa_chikayoshi', 'naito_masanari', 
    'takagi_kiyohide', 'yonekitsu_tsuneharu', 'matsudaira_yasutada', 'hachiya_tadatsugu'
];

const warsData = {
    okehazama: {
        id: 'okehazama',
        title: '오케하자마 전투 (1560)',
        subtitle: '상대: 오다 노부나가 | 독립의 분기점',
        img: 'images/war_okehazama.jpg',
        details: [
            {
                heading: '배경',
                text: '어린 시절부터 스루가의 거대 다이묘 이마가와 요시모토의 인질로 지내던 이에야스(당시 마쓰다이라 모토야스)는 이마가와군의 선봉장으로 오와리 침공에 참전하여 오다카성에 군량을 보급하고 마루네 요새를 함락하는 공을 세웠습니다.'
            },
            {
                heading: '전개',
                text: '약 2만 5천 대군을 이끌고 상경하던 이마가와 요시모토는 1560년 5월 19일 오케하자마의 좁은 협곡에서 승리에 도취해 휴식을 취하다가, 폭우를 틈탄 오다 노부나가(약 2~3천 병력)의 전격적인 기습 공격을 받아 전사했습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '요시모토의 사망으로 이마가와 가문이 급격히 흔들리자, 이에야스는 즉시 본거지인 미카와 오카자키성으로 귀환해 독립을 선언했습니다. 이후 1562년 오다 노부나가와 ‘기요스 동맹’을 체결하며 독자적인 센고쿠 다이묘로 도약하는 결정적 발판을 마련했습니다.'
            }
        ]
    },
    mikawa_ikko: {
        id: 'mikawa_ikko',
        title: '미카와 일향종의 난 (1563~1564)',
        subtitle: '상대: 일향종 문도 및 반란 가신들 | 생애 최대의 내부 위기',
        img: 'images/war_mikawa_ikko.jpg',
        details: [
            {
                heading: '배경',
                text: '이마가와 가문에서 독립한 이에야스가 미카와 통일을 추진하는 과정에서, 영내에 강력한 세력과 면세 특권을 가지고 있던 정토진종(일향종) 사원들과 세금 징수 및 치외법권 문제를 두고 충돌하면서 대규모 내란이 발발했습니다.'
            },
            {
                heading: '전개',
                text: '가장 치명적이었던 점은 혼다 마사노부, 와타나베 모리쓰나, 하치야 사다쓰구 등 이에야스의 핵심 가신들 중 상당수가 신앙을 이유로 주군에게 등을 돌리고 일향종 반란군에 가담했다는 것입니다. 이에야스는 직접 전선에 나서 싸우다 총탄을 맞는 등 여러 차례 생명의 위협을 겪었습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '약 반년간의 격전 끝에 이에야스는 무력 진압과 더불어 이탈 가신들에 대한 관대한 사면령을 병행하여 반란을 평정했습니다. 이 위기를 극복한 뒤 가신단의 결속력을 한층 강화하고 영내 종교 세력을 완전히 통제하여 미카와 통일의 기틀을 완성했습니다.'
            }
        ]
    },
    anegawa: {
        id: 'anegawa',
        title: '아네가와 전투 (1570)',
        subtitle: '상대: 아자이 나가마사 · 아사쿠라 요시카게 연합군',
        img: 'images/war_anegawa.jpg',
        details: [
            {
                heading: '배경',
                text: '오다 노부나가가 교토를 장악하고 세력을 넓히자, 노부나가의 매제였던 오미의 아자이 나가마사가 에치젠의 아사쿠라 요시카게와 손잡고 반(反)노부나가 전선을 구축했습니다. 이에야스는 기요스 동맹의 의리를 지켜 노부나가의 원군으로 출진했습니다.'
            },
            {
                heading: '전개',
                text: '1570년 6월, 오미 아네가와 강변에서 오다·도쿠가와 연합군(약 3만 4천)과 아자이·아사쿠라 연합군(약 1만 8천)이 격돌했습니다. 전투 초반 아자이군의 맹공에 오다 본대가 밀리며 위기를 맞았으나, 우측에서 아사쿠라군을 상대하던 도쿠가와군의 사카이 다다쓰구와 혼다 다다카쓰 등이 적진을 돌파했습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '아사쿠라군을 격파한 도쿠가와군이 곧바로 아자이군의 측면을 강타하면서 연합군의 대승으로 막을 내렸습니다. 이 전투를 통해 도쿠가와군(미카와 무사단)의 막강한 전투력이 천하에 알려졌으며, 오다 노부나가와의 동맹 관계도 더욱 공고해졌습니다.'
            }
        ]
    },
    mikatagahara: {
        id: 'mikatagahara',
        title: '미카타가하라 전투 (1572)',
        subtitle: '상대: 다케다 신겐 | 생애 최대의 참패와 교훈',
        img: 'images/war_mikatagahara.jpg',
        details: [
            {
                heading: '배경',
                text: '‘가이의 호랑이’ 다케다 신겐이 교토 상경을 목표로 약 2만 7천의 대군을 이끌고 도쿠가와 영지인 도토미로 침공했습니다. 신겐이 이에야스의 거점인 하마마쓰성을 공격하지 않고 그대로 지나쳐 가려 하자, 이에야스는 가신들의 만류를 뿌리치고 성 밖으로 출격했습니다.'
            },
            {
                heading: '전개',
                text: '1572년 음력 12월, 눈보라가 몰아치는 미카타가하라 고원에서 약 1만 1천의 도쿠가와·오다 연합군은 다케다 신겐의 완벽한 어린진(魚鱗陣) 함정에 걸려들었습니다. 전국 최강 다케다 기마 군단의 맹공 앞에 도쿠가와군은 궤멸 직전까지 몰렸고, 나쓰메 요시노부 등 충신들이 대역을 자처해 전사하며 이에야스를 탈출시켰습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '구사일생으로 하마마쓰성에 돌아온 이에야스는 성문을 활짝 열고 횃불을 밝히는 ‘공성계’로 다케다군의 추격을 멈춰 세웠습니다. 당시의 공포와 굴욕을 평생 잊지 않기 위해 찡그린 얼굴의 초상화(빈상·顰像)를 그려 곁에 두었으며, 이듬해 다케다 신겐이 급사하면서 멸망의 위기를 넘겼습니다.'
            }
        ]
    },
    nagashino: {
        id: 'nagashino',
        title: '나가시노 전투 (1575)',
        subtitle: '상대: 다케다 가쓰요리 | 일본 전쟁사의 패러다임 전환',
        img: 'images/war_nagashino.jpg',
        details: [
            {
                heading: '배경',
                text: '다케다 신겐의 뒤를 이은 다케다 가쓰요리가 약 1만 5천의 대군으로 도쿠가와 영지의 요충지인 나가시노성을 포위했습니다. 성주 오쿠다이라 사다마사가 필사적으로 버티는 사이, 이에야스는 오다 노부나가에게 구원을 요청해 약 3만 8천의 대연합군을 편성했습니다.'
            },
            {
                heading: '전개',
                text: '오다·도쿠가와 연합군은 시타라가하라 평원에 겹겹이 목책(말방책)을 세우고 대량의 조총(철포) 부대를 배치했습니다. 전투 전날 밤, 사카이 다다쓰구가 이끈 별동대가 다케다군의 배후 요새(도비가스산)를 기습 함락하자, 퇴로가 위협받은 다케다 기마대는 무리하게 정면 돌격을 감행했습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '목책 앞에서 속도가 줄어든 다케다 기마대는 연합군의 집중 철포 사격에 궤멸되었고, 바바 노부하루·야마가타 마사카게 등 다케다 가문의 명장 대부분이 전사했습니다. 이 승리로 다케다 가문은 쇠락의 길을 걸었으며, 근대적 화기 전술이 기마 전술을 압도하는 시대가 열렸습니다.'
            }
        ]
    },
    komaki_nagakute: {
        id: 'komaki_nagakute',
        title: '고마키·나가쿠테 전투 (1584)',
        subtitle: '상대: 도요토미 히데요시 | 전술적 승리와 전략적 화친',
        img: 'images/war_komaki_nagakute.jpg',
        details: [
            {
                heading: '배경',
                text: '1582년 혼노지의 변으로 오다 노부나가가 사망한 뒤, 실권을 장악한 도요토미 히데요시와 노부나가의 차남 오다 노부카쓰가 대립했습니다. 이에야스는 노부카쓰의 요청을 받아들여 히데요시와 천하의 패권을 놓고 정면으로 충돌했습니다.'
            },
            {
                heading: '전개',
                text: '오와리 고마키산에 견고한 진지를 구축해 히데요시의 대군(약 10만)과 대치하던 이에야스는, 히데요시 측이 자신의 본거지 미카와를 기습하려 보낸 별동대(이케다 쓰네오키·모리 나가요시 등)의 움직임을 간파했습니다. 이에야스는 나가쿠테에서 적 별동대를 역기습해 이케다·모리 등 히데요시의 핵심 장수들을 전사시키는 대승을 거두었습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '전투에서는 이에야스가 압도적인 전술적 승리를 거두었으나, 히데요시가 외교전으로 오다 노부카쓰와 단독 강화를 맺어 이에야스의 명분을 무력화했습니다. 결국 이에야스는 히데요시의 신하로 들어가는 형식을 취했지만, 히데요시조차 함부로 건드릴 수 없는 독보적인 실력자임을 천하에 각인시켰습니다.'
            }
        ]
    },
    odawara: {
        id: 'odawara',
        title: '오다와라 정벌 (1590)',
        subtitle: '상대: 호조 우지마사 · 우지나오 | 간토 이봉과 에도의 시작',
        img: 'images/war_odawara.jpg',
        details: [
            {
                heading: '배경',
                text: '일본 통일의 마지막 관문으로 남은 간토의 패자 호조 가문이 도요토미 히데요시의 상경 명령을 거부하고 나구루미성을 공격하자, 히데요시는 전국의 다이묘를 총동원해 약 20만 대군으로 오다와라 정벌에 나섰습니다.'
            },
            {
                heading: '전개',
                text: '이에야스는 도요토미 연합군의 선봉 주력으로 참전하여 야마나카성 등 호조 가문의 외곽 거점을 함락하고 오다와라성 포위망의 핵심 축을 담당했습니다. 난공불락으로 불리던 오다와라성은 압도적인 물량과 3개월에 걸친 장기 포위, 그리고 이시가키야마 하룻밤 성(一夜城)의 심리전에 굴복해 항복했습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '전후 히데요시는 이에야스에게 선조 대대로 내려온 도카이 5개국 영지를 거두는 대신, 구 호조 영지인 간토 8개국(약 250만 석)으로 영지를 옮길 것(간토 이봉)을 명했습니다. 겉으로는 견제성 조치였으나, 이에야스는 미개척지였던 에도(현 도쿄)를 대대적으로 개발해 훗날 천하를 제패할 막강한 경제·군사적 본거지로 탈바꿈시켰습니다.'
            }
        ]
    },
    sekigahara: {
        id: 'sekigahara',
        title: '세키가하라 전투 (1600)',
        subtitle: '상대: 이시다 미쓰나리 (서군) | 천하를 가른 단 하루의 결전',
        img: 'images/war_sekigahara.jpg',
        details: [
            {
                heading: '배경',
                text: '1598년 도요토미 히데요시가 사망하자, 도요토미 정권 내부는 최대 세력가인 도쿠가와 이에야스(동군)와 이를 저지하려는 이시다 미쓰나리·모리 데루모토(서군)로 양분되었습니다. 1600년 9월 15일, 미노국 세키가하라 분지에서 동·서 양군 합계 약 16만~18만 명이 운명을 건 결전에 돌입했습니다.'
            },
            {
                heading: '전개',
                text: '짙은 안개 속에서 이이 나오마사와 후쿠시마 마사노리의 선봉전으로 시작된 전투는 초반 서군의 유리한 포진(학익진) 속에 팽팽하게 전개되었습니다. 그러나 이에야스는 개전 전부터 치밀한 외교·첩보전을 펼쳐 서군 내부의 균열을 만들어 두었습니다. 정오 무렵 서군의 핵심 위치에 있던 고바야카와 히데아키가 동군으로 배신해 오타니 요시쓰구 부대를 공격하면서 전세가 순식간에 무너졌습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '오전 8시에 시작된 일본 역사상 최대 규모의 내전은 불과 6시간 만인 오후 2시경 동군의 완승으로 끝났습니다. 이시다 미쓰나리 등 서군 수뇌부는 처형되었고, 이에야스는 1603년 정이대장군에 올라 에도 막부를 개창하며 일본의 실질적 지배자가 되었습니다.'
            }
        ]
    },
    osaka: {
        id: 'osaka',
        title: '오사카 전투 (1614~1615)',
        subtitle: '상대: 도요토미 히데요리 | 260년 태평성대의 완성',
        img: 'images/war_osaka.jpg',
        details: [
            {
                heading: '배경',
                text: '에도 막부를 연 뒤에도 오사카성에 거점을 둔 도요토미 히데요리와 그를 따르는 전국의 낭인 세력은 막부에 남은 마지막 위협이었습니다. 이에야스는 호코지(方広寺) 범종 명문 사건(국가안강·군신풍락)을 빌미로 1614년 말 약 20만 대군을 일으켜 오사카를 포위했습니다.'
            },
            {
                heading: '전개',
                text: '‘오사카 겨울의 진(1614)’에서는 사나다 유키무라가 축조한 사나다마루 등의 결사 항전으로 고전하자, 이에야스는 대포 포격으로 심리적 압박을 가한 뒤 외성 해자를 메우는 조건으로 화친을 맺었습니다. 해자가 사라져 무방비 상태가 된 이듬해 ‘오사카 여름의 진(1615)’에서 사나다 유키무라가 이에야스 본진 직전까지 돌격하는 맹투를 벌였으나, 압도적인 병력 차이를 극복하지 못했습니다.'
            },
            {
                heading: '결과 및 의의',
                text: '오사카성이 화염에 휩싸여 함락되고 도요토미 히데요리와 어머니 요도도노가 자결하면서 도요토미 가문은 완전히 멸망했습니다. 이로써 100여 년 넘게 이어진 센고쿠 시대의 전란이 완전히 종식되었고, 도쿠가와 막부는 260년 이상 지속되는 ‘겐나엔부(元和偃武)’의 평화 시대를 확고히 열었습니다.'
            }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const fourKingsContainer = document.getElementById('four-kings-grid');
    const sixteenGeneralsContainer = document.getElementById('sixteen-generals-grid');
    
    const modal = document.getElementById('info-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalImgContainer = document.querySelector('.modal-img-container');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalRole = document.getElementById('modal-role');
    const modalDesc = document.getElementById('modal-desc');

    function openModal({ img, title, subtitle, descHtml, isTextOnly = true, placeholderText = '' }) {
        const existingPlaceholder = modalImgContainer.querySelector('.modal-img-placeholder');
        if (existingPlaceholder) {
            existingPlaceholder.remove();
        }

        if (img) {
            modalImg.src = img;
            modalImg.alt = title;
            modalImg.style.display = 'block';
        } else {
            modalImg.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.className = 'modal-img-placeholder';
            placeholder.innerHTML = `<span>${placeholderText || title}</span>`;
            modalImgContainer.appendChild(placeholder);
        }

        modalTitle.textContent = title;
        modalRole.textContent = subtitle;

        if (isTextOnly) {
            modalDesc.textContent = descHtml;
        } else {
            modalDesc.innerHTML = descHtml;
        }

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    }

    // 카드 생성 함수
    function createCard(id, container) {
        const data = generalsData[id];
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img">
                <img src="${data.img}" alt="${data.name}">
            </div>
            <div class="card-info">
                <h3>${data.name}</h3>
                <span>${data.role}</span>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openModal({
                img: data.img,
                title: data.name,
                subtitle: data.role,
                descHtml: data.desc,
                isTextOnly: true
            });
        });

        container.appendChild(card);
    }

    // 그리드 렌더링
    fourKingsIds.forEach(id => createCard(id, fourKingsContainer));
    sixteenGeneralsIds.forEach(id => createCard(id, sixteenGeneralsContainer));

    // 주요 전쟁 카드 클릭 이벤트 연결
    document.querySelectorAll('.war-card[data-war-id]').forEach(card => {
        card.addEventListener('click', () => {
            const warId = card.dataset.warId;
            const war = warsData[warId];
            if (!war) return;

            const detailsHtml = war.details.map(item => `
                <div class="modal-war-section">
                    <h5>${item.heading}</h5>
                    <p>${item.text}</p>
                </div>
            `).join('');

            openModal({
                img: war.img,
                title: war.title,
                subtitle: war.subtitle,
                descHtml: detailsHtml,
                isTextOnly: false,
                placeholderText: `${war.title}<br><small>이미지 생성 대기중</small>`
            });
        });
    });

    // 모달 닫기 로직
    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // transition 시간과 일치
    };

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
});
