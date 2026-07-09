(function () {
  "use strict";

  const STORAGE_LANG = "pixelGrug.lang";
  const STORAGE_THEME = "pixelGrug.theme";
  const supportedLangs = ["ko", "en", "ja"];
  const root = document.documentElement;

  const translations = {
    ko: {
      "nav.aria.mainMenu": "주요 메뉴",
      "nav.about": "소개",
      "nav.features": "주요 기능",
      "nav.gallery": "픽셀 갤러리",
      "nav.audience": "타겟",
      "nav.tech": "기술 스택",
      "nav.start": "시작하기",
      "nav.openMenu": "메뉴 열기",
      "nav.closeMenu": "메뉴 닫기",
      "controls.language": "언어",
      "controls.languageSelect": "언어 선택",
      "controls.themeToggle": "다크 모드 전환",
      "controls.darkMode": "다크 모드",
      "controls.lightMode": "라이트 모드",
      "hero.eyebrow": "Tiny Pixel Stories for Better Days",
      "hero.title": "매일 한 문장,<br />한 개의 <span class=\"accent\">픽셀 친구</span>,<br />그리고 작은 미소.",
      "hero.lead": "<strong>Pixel Grug</strong>는 AI가 생성하는 픽셀 아트 캐릭터와 함께 매일 새로운 짧은 메시지를 전달하는 감성 마이크로 저널 앱입니다. 하루 10초, 그것이면 충분합니다.",
      "hero.ctaFeatures": "기능 둘러보기",
      "hero.ctaGallery": "픽셀 갤러리 보기",
      "hero.stats.timeValue": "10초",
      "hero.stats.timeLabel": "하루 루틴",
      "hero.stats.dailyValue": "매일",
      "hero.stats.dailyLabel": "새로운 캐릭터",
      "hero.stats.aiLabel": "AI 변주",
      "daily.alt": "오늘의 픽셀 친구, 꽃을 든 아기 용",
      "daily.shuffle": "다른 친구 만나기",
      "about.eyebrow": "앱 소개",
      "about.title": "우리는 하루에도 수천 개의 정보를 소비합니다.",
      "about.sub": "하지만 하루를 바꾸는 것은 긴 글보다 짧은 한 문장, 그리고 작은 이미지일지도 모릅니다.",
      "about.quote1": "작은 용이 꽃을 들고 있을 수도 있고,",
      "about.quote2": "모험을 떠나는 슬라임이 등장할 수도 있으며,",
      "about.quote3": "작은 로봇이 오늘의 용기를 건네줄 수도 있습니다.",
      "about.step1": "오늘의 픽셀 친구를 만나고",
      "about.step2": "짧은 문장을 읽고",
      "about.step3": "오늘 하루를 시작합니다",
      "concept.eyebrow": "핵심 컨셉",
      "concept.title": "\"AI가 매일 새로운 픽셀 친구를 만들어 준다.\"",
      "concept.desc": "매일의 메시지는 AI가 생성한 아래 요소 중 하나와 함께 제공됩니다.",
      "concept.tag1": "캐릭터",
      "concept.tag2": "아이템",
      "concept.tag3": "작은 풍경",
      "concept.tag4": "몬스터",
      "concept.tag5": "식물",
      "concept.tag6": "우주 생명체",
      "concept.note": "모든 이미지는 <strong>Gemini Nano Banana Image API</strong>를 이용하여 실시간 또는 사전 생성됩니다.",
      "features.eyebrow": "주요 기능",
      "features.title": "작지만 매일 다시 찾게 되는 경험",
      "features.dailyPixel": "매일 하나의 픽셀아트가 생성됩니다. 작은 용, 선인장 친구, 구름 고래, 모험 개구리, 우주 감자처럼 귀여운 캐릭터가 등장합니다.",
      "features.tinyWisdom": "복잡한 자기계발 대신 하루의 작은 생각을 담은 매우 짧은 한 문장을 전합니다.",
      "features.collection": "매일 생성된 캐릭터는 자동으로 컬렉션에 저장됩니다. \"오늘 만난 친구들\"이라는 감성 도감을 완성해 보세요.",
      "features.variation": "같은 문장이라도 AI는 다른 표정, 다른 색상, 다른 소품, 다른 계절 버전을 생성합니다. 매일 조금씩 새로운 경험입니다.",
      "features.widget": "홈 화면에서도 오늘의 캐릭터와 오늘의 한 문장을 바로 만날 수 있습니다.",
      "features.widgetQuote": "Smile first.",
      "features.share": "오늘의 픽셀 친구를 SNS 카드 형태로 저장하고 공유할 수 있습니다.",
      "features.shareQuote": "Smile first.",
      "gallery.eyebrow": "AI 이미지 생성",
      "gallery.title": "Gemini Nano Banana가 그리는 픽셀 세계",
      "gallery.sub": "캐릭터부터 사물, 자연, 감정까지 — AI가 매일 새로운 스타일을 생성합니다.",
      "philosophy.eyebrow": "디자인 철학",
      "philosophy.title": "복잡한 기능보다<br /><span class=\"accent\">감정 경험</span>을 디자인합니다.",
      "philosophy.desc": "우리는 사용자가 앱을 오래 사용하는 것이 아니라, 매일 다시 찾아오는 경험을 만들고 싶습니다.",
      "philosophy.big": "하루 10초. 그것이면 충분합니다.",
      "audience.eyebrow": "타겟 사용자",
      "audience.title": "이런 분들을 위해 만들었어요",
      "audience.card1Title": "따뜻한 감성을 원하는 사람",
      "audience.card1Desc": "AI 시대에도 사람의 온기와 감성을 그리워하는 분들을 위해.",
      "audience.card2Title": "게임과 픽셀아트를 좋아하는 사람",
      "audience.card2Desc": "이런 감성을 사랑하는 분들에게.",
      "audience.card3Title": "기분 좋게 하루를 시작하고 싶은 직장인",
      "audience.card3Desc": "복잡한 생산성 앱보다 간단한 루틴을 선호하는 분들에게.",
      "audience.card4Title": "감성 디자인을 좋아하는 사람",
      "audience.card4Desc": "미니멀한 서비스를 선호하는 분들에게.",
      "diff.eyebrow": "차별화 포인트",
      "diff.title": "기존 명언 앱과 무엇이 다를까요?",
      "diff.oldTitle": "기존 명언 앱",
      "diff.old1": "텍스트 중심",
      "diff.old2": "고정 이미지",
      "diff.old3": "단순 명언",
      "diff.old4": "이미지 없음",
      "diff.old5": "읽고 끝",
      "diff.newTitle": "Pixel Grug",
      "diff.new1": "AI 생성 픽셀 캐릭터 중심",
      "diff.new2": "매일 새로운 AI 이미지",
      "diff.new3": "이야기와 캐릭터가 있는 경험",
      "diff.new4": "Pixel Collection 제공",
      "diff.new5": "수집하는 재미",
      "tech.eyebrow": "기술 스택",
      "tech.title": "탄탄한 기술 위에 세운 감성",
      "vision.eyebrow": "장기 비전",
      "vision.quote": "\"Duolingo가 학습 습관을 만들었다면,<br />Pixel Grug는 <span class=\"accent\">작은 행복의 습관</span>을 만든다.\"",
      "vision.desc": "장기적으로 캐릭터는 사용자의 감정과 취향을 반영해 성장하는 <strong>AI Companion</strong>으로 확장됩니다. 생성형 AI + 감성 UX + 수집형 콘텐츠를 결합한, 나만의 작은 세계를 만들어 갑니다.",
      "vision.cta": "오늘의 픽셀 친구 만나기",
      "footer.aria.menu": "푸터 메뉴",
      "footer.about": "소개",
      "footer.features": "주요 기능",
      "footer.gallery": "픽셀 갤러리",
      "footer.tech": "기술 스택",
      "footer.copy": "&copy; 2026 Pixel Grug. 하루 10초의 작은 행복."
    },
    en: {
      "nav.aria.mainMenu": "Main menu", "nav.about": "About", "nav.features": "Features", "nav.gallery": "Gallery", "nav.audience": "Audience", "nav.tech": "Tech Stack", "nav.start": "Get Started",
      "nav.openMenu": "Open menu", "nav.closeMenu": "Close menu", "controls.language": "Language", "controls.languageSelect": "Select language", "controls.themeToggle": "Toggle dark mode", "controls.darkMode": "Dark mode", "controls.lightMode": "Light mode",
      "hero.eyebrow": "Tiny Pixel Stories for Better Days",
      "hero.title": "One sentence a day,<br />one <span class=\"accent\">pixel friend</span>,<br />and a small smile.",
      "hero.lead": "<strong>Pixel Grug</strong> is an emotional micro-journal app where AI-generated pixel art friends deliver a short message every day. Ten seconds a day is enough.",
      "hero.ctaFeatures": "Explore features", "hero.ctaGallery": "View gallery", "hero.stats.timeValue": "10 sec", "hero.stats.timeLabel": "daily routine", "hero.stats.dailyValue": "Every day", "hero.stats.dailyLabel": "new character", "hero.stats.aiLabel": "AI variations",
      "daily.alt": "Today's pixel friend, baby dragon with a flower", "daily.shuffle": "Meet another friend",
      "about.eyebrow": "About", "about.title": "We consume thousands of pieces of information every day.", "about.sub": "But what changes a day might be one short sentence and one small image, not a long article.",
      "about.quote1": "A little dragon might hold a flower,", "about.quote2": "an adventurous slime might appear,", "about.quote3": "or a tiny robot might deliver today's courage.",
      "about.step1": "Meet today’s pixel friend", "about.step2": "Read one short sentence", "about.step3": "Start your day",
      "concept.eyebrow": "Core Concept", "concept.title": "\"AI creates a new pixel friend every day.\"", "concept.desc": "Each daily message comes with one AI-generated element below.",
      "concept.tag1": "Character", "concept.tag2": "Item", "concept.tag3": "Small Scene", "concept.tag4": "Monster", "concept.tag5": "Plant", "concept.tag6": "Space Creature",
      "concept.note": "All images are generated in real-time or pre-generated using <strong>Gemini Nano Banana Image API</strong>.",
      "features.eyebrow": "Features", "features.title": "A small experience you want to revisit every day",
      "features.dailyPixel": "One new pixel art is generated daily. Cute characters appear like a little dragon, cactus buddy, cloud whale, adventure frog, and space potato.",
      "features.tinyWisdom": "Instead of complex self-help, it delivers one very short sentence with a small thought for your day.",
      "features.collection": "Daily characters are automatically saved in your collection. Build your emotional encyclopedia of \"friends you met today.\"",
      "features.variation": "Even with the same sentence, AI creates different expressions, colors, props, and seasonal versions for a fresh experience every day.",
      "features.widget": "Meet today’s character and sentence right from your home screen.",
      "features.widgetQuote": "Smile first.", "features.share": "Save and share today’s pixel friend as an SNS card.", "features.shareQuote": "Smile first.",
      "gallery.eyebrow": "AI Image Generation", "gallery.title": "Pixel worlds drawn by Gemini Nano Banana", "gallery.sub": "From characters to objects, nature, and emotion — AI generates a new style every day.",
      "philosophy.eyebrow": "Design Philosophy", "philosophy.title": "We design<br /><span class=\"accent\">emotional experiences</span><br />over complex features.",
      "philosophy.desc": "We don't want users to stay in the app longer. We want them to come back every day.", "philosophy.big": "10 seconds a day. That is enough.",
      "audience.eyebrow": "Audience", "audience.title": "Made for people like this",
      "audience.card1Title": "People who want warm emotions", "audience.card1Desc": "For those who still miss human warmth in the AI era.",
      "audience.card2Title": "People who love games and pixel art", "audience.card2Desc": "For those who love this kind of vibe.",
      "audience.card3Title": "Workers who want a pleasant start", "audience.card3Desc": "For people who prefer simple routines over complex productivity apps.",
      "audience.card4Title": "People who love emotional design", "audience.card4Desc": "For people who prefer minimal services.",
      "diff.eyebrow": "Differentiation", "diff.title": "How is it different from quote apps?", "diff.oldTitle": "Traditional Quote Apps", "diff.old1": "Text-centered", "diff.old2": "Static images", "diff.old3": "Simple quotes", "diff.old4": "No image experience", "diff.old5": "Read and done",
      "diff.newTitle": "Pixel Grug", "diff.new1": "AI-generated pixel characters", "diff.new2": "New AI image every day", "diff.new3": "Story + character experience", "diff.new4": "Pixel collection", "diff.new5": "Joy of collecting",
      "tech.eyebrow": "Tech Stack", "tech.title": "Emotion built on solid tech",
      "vision.eyebrow": "Long-term Vision", "vision.quote": "\"If Duolingo built learning habits,<br />Pixel Grug builds <span class=\"accent\">tiny happiness habits</span>.\"",
      "vision.desc": "In the long run, characters evolve into an <strong>AI Companion</strong> reflecting users’ emotions and preferences. We build your own tiny world by combining generative AI, emotional UX, and collectible content.",
      "vision.cta": "Meet today’s pixel friend", "footer.aria.menu": "Footer menu", "footer.about": "About", "footer.features": "Features", "footer.gallery": "Gallery", "footer.tech": "Tech Stack", "footer.copy": "&copy; 2026 Pixel Grug. 10 seconds of tiny happiness."
    },
    ja: {
      "nav.aria.mainMenu": "メインメニュー", "nav.about": "紹介", "nav.features": "主な機能", "nav.gallery": "ピクセルギャラリー", "nav.audience": "ターゲット", "nav.tech": "技術スタック", "nav.start": "はじめる",
      "nav.openMenu": "メニューを開く", "nav.closeMenu": "メニューを閉じる", "controls.language": "言語", "controls.languageSelect": "言語を選択", "controls.themeToggle": "ダークモード切替", "controls.darkMode": "ダークモード", "controls.lightMode": "ライトモード",
      "hero.eyebrow": "Tiny Pixel Stories for Better Days",
      "hero.title": "毎日ひとこと、<br />ひとりの <span class=\"accent\">ピクセルフレンド</span>、<br />そして小さな笑顔。",
      "hero.lead": "<strong>Pixel Grug</strong>は、AI生成のピクセルアートキャラクターと共に毎日短いメッセージを届ける感性マイクロジャーナルアプリです。1日10秒で十分です。",
      "hero.ctaFeatures": "機能を見る", "hero.ctaGallery": "ギャラリーを見る", "hero.stats.timeValue": "10秒", "hero.stats.timeLabel": "毎日のルーティン", "hero.stats.dailyValue": "毎日", "hero.stats.dailyLabel": "新しいキャラ", "hero.stats.aiLabel": "AIバリエーション",
      "daily.alt": "今日のピクセルフレンド、花を持つベビードラゴン", "daily.shuffle": "ほかのフレンドを見る",
      "about.eyebrow": "アプリ紹介", "about.title": "私たちは毎日、膨大な情報を消費しています。", "about.sub": "でも一日を変えるのは、長い文章より短いひとことと小さな画像かもしれません。",
      "about.quote1": "小さなドラゴンが花を持っているかもしれないし、", "about.quote2": "冒険に出るスライムが現れるかもしれません。", "about.quote3": "小さなロボットが今日の勇気を届けることもあります。",
      "about.step1": "今日のピクセルフレンドに会う", "about.step2": "短い文章を読む", "about.step3": "一日を始める",
      "concept.eyebrow": "コアコンセプト", "concept.title": "\"AIが毎日新しいピクセルフレンドを作る。\"", "concept.desc": "毎日のメッセージには、以下のAI生成要素の1つが添えられます。",
      "concept.tag1": "キャラクター", "concept.tag2": "アイテム", "concept.tag3": "小さな風景", "concept.tag4": "モンスター", "concept.tag5": "植物", "concept.tag6": "宇宙生命体",
      "concept.note": "すべての画像は<strong>Gemini Nano Banana Image API</strong>でリアルタイムまたは事前生成されます。",
      "features.eyebrow": "主な機能", "features.title": "小さいのに毎日戻ってきたくなる体験",
      "features.dailyPixel": "毎日1つのピクセルアートが生成されます。小さなドラゴン、サボテンの友だち、雲クジラなどのかわいいキャラクターが登場します。",
      "features.tinyWisdom": "複雑な自己啓発ではなく、1日の小さな気づきを短い一文で届けます。",
      "features.collection": "毎日生成されたキャラクターは自動でコレクションに保存されます。「今日出会った友だち図鑑」を完成させましょう。",
      "features.variation": "同じ文章でもAIは表情・色・小物・季節違いを生成し、毎日少し新しい体験を作ります。",
      "features.widget": "ホーム画面から今日のキャラと一文をすぐ確認できます。",
      "features.widgetQuote": "Smile first.", "features.share": "今日のピクセルフレンドをSNSカードとして保存・共有できます。", "features.shareQuote": "Smile first.",
      "gallery.eyebrow": "AI画像生成", "gallery.title": "Gemini Nano Bananaが描くピクセル世界", "gallery.sub": "キャラクターからモノ、自然、感情まで。AIが毎日新しいスタイルを生成します。",
      "philosophy.eyebrow": "デザイン哲学", "philosophy.title": "複雑な機能より<br /><span class=\"accent\">感情体験</span>をデザインします。",
      "philosophy.desc": "私たちはユーザーを長く滞在させるのではなく、毎日戻ってきたくなる体験を目指します。", "philosophy.big": "1日10秒。それで十分です。",
      "audience.eyebrow": "ターゲットユーザー", "audience.title": "こんな方のために作りました",
      "audience.card1Title": "あたたかい感性を求める人", "audience.card1Desc": "AI時代でも人の温もりを求める方へ。",
      "audience.card2Title": "ゲームやピクセルアートが好きな人", "audience.card2Desc": "この雰囲気が好きな方へ。",
      "audience.card3Title": "気持ちよく一日を始めたい会社員", "audience.card3Desc": "複雑な生産性アプリよりシンプルな習慣を好む方へ。",
      "audience.card4Title": "感性デザインが好きな人", "audience.card4Desc": "ミニマルなサービスが好きな方へ。",
      "diff.eyebrow": "差別化ポイント", "diff.title": "既存の名言アプリと何が違う？", "diff.oldTitle": "既存の名言アプリ", "diff.old1": "テキスト中心", "diff.old2": "固定画像", "diff.old3": "単純な名言", "diff.old4": "画像体験なし", "diff.old5": "読んで終わり",
      "diff.newTitle": "Pixel Grug", "diff.new1": "AI生成ピクセルキャラ中心", "diff.new2": "毎日新しいAI画像", "diff.new3": "物語とキャラの体験", "diff.new4": "Pixel Collection提供", "diff.new5": "集める楽しさ",
      "tech.eyebrow": "技術スタック", "tech.title": "堅実な技術の上に感性を",
      "vision.eyebrow": "長期ビジョン", "vision.quote": "\"Duolingoが学習習慣を作ったなら、<br />Pixel Grugは<span class=\"accent\">小さな幸せの習慣</span>を作る。\"",
      "vision.desc": "長期的には、キャラクターはユーザーの感情や好みを反映して成長する<strong>AI Companion</strong>へ拡張されます。生成AI + 感性UX + コレクション型コンテンツで、自分だけの小さな世界を作ります。",
      "vision.cta": "今日のピクセルフレンドに会う", "footer.aria.menu": "フッターメニュー", "footer.about": "紹介", "footer.features": "主な機能", "footer.gallery": "ギャラリー", "footer.tech": "技術スタック", "footer.copy": "&copy; 2026 Pixel Grug. 1日10秒の小さな幸せ。"
    }
  };

  const friendsByLang = {
    ko: [
      { img: "assets/hero-dragon.png", name: "🐉 작은 용", quote: "오늘의 작은 한 걸음이 내일의 큰 산이 됩니다." },
      { img: "assets/char-fox.png", name: "🦊 작은 여우", quote: "다정한 말 한마디가 큰 나무로 자랍니다." },
      { img: "assets/char-spacecat.png", name: "🚀 우주 고양이", quote: "용기는 작은 발걸음에서 시작됩니다." },
      { img: "assets/char-robot.png", name: "🤖 로봇 가드너", quote: "천천히 자라도, 분명히 피어납니다." },
      { img: "assets/char-slime.png", name: "🟢 모험 슬라임", quote: "작은 기쁨이 큰 미소를 만듭니다." },
      { img: "assets/char-cloudwhale.png", name: "☁️ 구름 고래", quote: "가볍게 떠오르고, 크게 꿈꾸세요." }
    ],
    en: [
      { img: "assets/hero-dragon.png", name: "🐉 Baby Dragon", quote: "A small step today becomes tomorrow’s mountain." },
      { img: "assets/char-fox.png", name: "🦊 Little Fox", quote: "One kind word can grow into the biggest tree." },
      { img: "assets/char-spacecat.png", name: "🚀 Space Cat", quote: "Brave hearts begin with tiny steps." },
      { img: "assets/char-robot.png", name: "🤖 Robot Gardener", quote: "Grow slowly, bloom surely." },
      { img: "assets/char-slime.png", name: "🟢 Adventure Slime", quote: "Small joy makes a big smile." },
      { img: "assets/char-cloudwhale.png", name: "☁️ Cloud Whale", quote: "Float light, dream big." }
    ],
    ja: [
      { img: "assets/hero-dragon.png", name: "🐉 ちいさなドラゴン", quote: "今日の小さな一歩は、明日の大きな山になる。" },
      { img: "assets/char-fox.png", name: "🦊 ちいさなキツネ", quote: "やさしいひとことは大きな木に育つ。" },
      { img: "assets/char-spacecat.png", name: "🚀 宇宙ねこ", quote: "勇気は小さな一歩から始まる。" },
      { img: "assets/char-robot.png", name: "🤖 ロボットガーデナー", quote: "ゆっくり育っても、ちゃんと咲く。" },
      { img: "assets/char-slime.png", name: "🟢 冒険スライム", quote: "小さな喜びが大きな笑顔をつくる。" },
      { img: "assets/char-cloudwhale.png", name: "☁️ くもクジラ", quote: "軽やかに浮かび、大きく夢見る。" }
    ]
  };

  let currentLang = "ko";
  let currentTheme = "light";
  let idx = 0;

  const getDictionary = function () {
    return translations[currentLang] || translations.ko;
  };

  const t = function (key) {
    const dict = getDictionary();
    return dict[key] || translations.ko[key] || "";
  };

  const applyLanguage = function (lang) {
    currentLang = supportedLangs.includes(lang) ? lang : "ko";
    root.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      const map = el.getAttribute("data-i18n-attr");
      if (!map) return;
      map.split(",").forEach(function (entry) {
        const pair = entry.trim().split(":");
        if (pair.length !== 2) return;
        el.setAttribute(pair[0].trim(), t(pair[1].trim()));
      });
    });

    const langSelect = document.getElementById("langSelect");
    if (langSelect) langSelect.value = currentLang;
    localStorage.setItem(STORAGE_LANG, currentLang);
    renderCurrentFriend();
    syncThemeButtonText();
  };

  const syncThemeButtonText = function () {
    const themeText = document.getElementById("themeToggleText");
    if (!themeText) return;
    themeText.textContent = currentTheme === "dark" ? t("controls.lightMode") : t("controls.darkMode");
  };

  const applyTheme = function (theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    root.dataset.theme = currentTheme;
    localStorage.setItem(STORAGE_THEME, currentTheme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.setAttribute("aria-pressed", String(currentTheme === "dark"));
    syncThemeButtonText();
  };

  const detectInitialTheme = function () {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const detectInitialLang = function () {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved && supportedLangs.includes(saved)) return saved;
    const browser = (navigator.language || "ko").toLowerCase();
    if (browser.startsWith("en")) return "en";
    if (browser.startsWith("ja")) return "ja";
    return "ko";
  };

  const renderCurrentFriend = function () {
    const dailyImg = document.getElementById("dailyImg");
    const dailyName = document.getElementById("dailyName");
    const dailyQuote = document.getElementById("dailyQuote");
    if (!dailyImg || !dailyName || !dailyQuote) return;
    const friends = friendsByLang[currentLang] || friendsByLang.ko;
    const f = friends[idx % friends.length];
    dailyImg.src = f.img;
    dailyImg.alt = t("daily.alt");
    dailyName.textContent = f.name;
    dailyQuote.textContent = f.quote;
  };

  /* ===== Mobile menu toggle ===== */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? t("nav.closeMenu") : t("nav.openMenu"));
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ===== Nav background on scroll ===== */
  const nav = document.getElementById("nav");
  const onScroll = function () {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ===== Scroll reveal ===== */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ===== Daily Pixel demo ===== */
  const dailyImg = document.getElementById("dailyImg");
  const dailyName = document.getElementById("dailyName");
  const dailyQuote = document.getElementById("dailyQuote");
  const shuffleBtn = document.getElementById("shuffleBtn");

  const preload = function () {
    friendsByLang.ko.forEach(function (f) {
      const im = new Image();
      im.src = f.img;
    });
  };
  preload();

  if (shuffleBtn && dailyImg && dailyName && dailyQuote) {
    shuffleBtn.addEventListener("click", function () {
      const friends = friendsByLang[currentLang] || friendsByLang.ko;
      idx = (idx + 1) % friends.length;
      const f = friends[idx];

      dailyImg.style.opacity = "0";
      dailyImg.style.transform = "scale(0.92)";

      window.setTimeout(function () {
        renderCurrentFriend();
        dailyImg.style.opacity = "1";
        dailyImg.style.transform = "scale(1)";
      }, 220);
    });
  }

  /* ===== Language + Theme controls ===== */
  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.addEventListener("change", function (e) {
      applyLanguage(e.target.value);
    });
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  applyTheme(detectInitialTheme());
  applyLanguage(detectInitialLang());

  /* ===== Footer year ===== */
  const yearEls = document.querySelectorAll("[data-year]");
  yearEls.forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
