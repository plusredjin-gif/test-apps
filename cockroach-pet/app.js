(() => {
'use strict';
const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
const params = new URLSearchParams(location.search);
const DEMO = params.has('demo');
const KEY = DEMO ? 'roach-pet-demo' : 'roach-pet-v1';


/* ---------- i18n ---------- */
const I18N = {
  "ko": {
    "title": "바퀴벌레 쓰담쓰담 시뮬레이터",
    "metaDesc": "바퀴벌레를 살살 쓰담쓰담 해 주는 작은 놀이. 간식을 주고, 색을 입히고, 이름을 지어 주세요.",
    "happiness": "행복도",
    "coins": "간식 코인",
    "level": "레벨",
    "colors": "바퀴벌레 색상",
    "ownedColors": "보유 색상",
    "snacksItems": "간식 / 아이템",
    "petBtn": "쓰담쓰담",
    "petBtnSub": "(기본)",
    "cuteBtn": "귀여워해줘",
    "cuteBtnSub": "행복도 +10",
    "nameBtn": "이름 지어주기",
    "nameBtnChange": "이름 바꾸기",
    "nameBtnSub": "특별한 애정",
    "hint": "바퀴벌레를 손가락으로 살살 문질러 보세요",
    "moodGood": "기분이 좋아요!",
    "moodOk": "편안해요~",
    "moodMeh": "조금 심심해요…",
    "moodSad": "배고파요, 간식 주세요",
    "levelUp": "레벨 업!",
    "tapToClose": "눌러서 닫기",
    "ratingAria": "평점 4.8",
    "statsAria": "상태",
    "freeCoinAria": "무료 코인 받기",
    "soundAria": "소리 켜기/끄기",
    "petAria": "바퀴벌레",
    "homeAria": "홈",
    "color_choco": "초코 갈색",
    "color_black": "칠흑",
    "color_cream": "크림",
    "color_russet": "적갈색",
    "color_forest": "숲 초록",
    "color_silver": "은빛",
    "color_sky": "하늘 파랑",
    "color_blossom": "벚꽃 분홍",
    "color_grape": "포도 보라",
    "color_sunset": "노을 주황",
    "color_gold": "황금",
    "color_rainbow": "무지개",
    "snack_crumb": "부스러기",
    "snack_leaf": "신선한 잎",
    "snack_protein": "단백질 알갱이",
    "snack_water": "물방울",
    "eat_crumb": "바삭바삭 맛있어요!",
    "eat_leaf": "싱싱한 잎, 최고예요!",
    "eat_protein": "힘이 불끈! 든든해요",
    "eat_water": "시원해요~ 꿀꺽!",
    "lockedAria": "{name} 잠김 {price}코인",
    "levelUpTxt": "Lv. {lv} 달성!<br>보너스 🪙 {coins} · 부스러기 +2 · 잎 +1{protein}",
    "proteinBonus": " · 알갱이 +1",
    "levelMood": "레벨 {lv}! 너무 행복해요!",
    "tooFastBub": "💢 너무 빨라!",
    "tooFastMood": "앗, 너무 빨라요! 뒤집혔어요!",
    "enoughBub": "💢 이제 그만!",
    "enoughMood": "너무 오래 만졌어요… 뒤집혔어요",
    "oopsBub": "으앗! 넘어졌다!",
    "idleFlipMood": "심심해서… 으앗, 뒤집혔어요!",
    "wiggleBub": "다리 허우적!",
    "flipWhoosh": "휙!",
    "hideBub": "잠깐 숨어요!",
    "fleeBub": "도망가요~",
    "stillThereBub": "아직이야…?",
    "peekMood": "구석에서 눈만 내밀고 있어요",
    "backIdleMood": "다시 왔어요. 쓰담쓰담 해 주세요!",
    "backFleeMood": "휴~ 이제 괜찮아요. 살살 해주세요",
    "flippedMood": "으앗, 뒤집혔어요!",
    "rightedMood": "휙! 다시 일어났어요",
    "fleeMood": "도망가요~",
    "antMood": "더듬이가 살랑살랑!",
    "walkMood": "살랑살랑 걸어요",
    "head1": "머리가 간질간질해요!",
    "head2": "더듬이도 좋아해요~",
    "head3": "헤헤, 이마 쓰담 좋아!",
    "head4": "더듬이가 살랑살랑!",
    "back1": "등이 시원해요~",
    "back2": "꾹꾹 좋아요!",
    "back3": "몸이 말랑말랑해졌어요",
    "back4": "다리가 간질간질!",
    "bangBub": "…!",
    "sulkMood": "아직 삐쳐 있어요…",
    "busyMood": "지금은 조금 바빠요!",
    "headPetBub": "머리 쓰담! +2",
    "backPetBub": "토닥! +1",
    "tickleMood": "슬슬 간지러워요…",
    "restBub": "잠깐 쉬어요~",
    "slowMood": "너무 빨라요! 살살~",
    "slowBub": "살살~!",
    "petBub": "쓰담쓰담! +{n}",
    "combo6": "좋아요 좋아요~ 더 해줘요!",
    "combo14": "황홀해요… 💚",
    "antTickle": "더듬이가 간질간질~",
    "petBest": "쓰담쓰담 최고!",
    "snackGone": "{name}이(가) 없어요. 코인 {price}개가 필요해요",
    "snackBought": "{name} 1개를 코인 {price}개로 샀어요",
    "yumBub": "냠냠! +{xp}",
    "fullMood": "배불러요~ 그래도 맛있어요!",
    "dropHint": "바퀴벌레 위에 놓아 주세요",
    "needCoinsCute": "코인이 부족해요. + 버튼으로 무료 코인을 받아 보세요",
    "cuteBub": "꺄~ 귀여워! +10",
    "cuteMood1": "세상에서 제일 행복해요!",
    "cuteMood2": "귀엽다니 부끄러워요~",
    "petModeMood": "쓰담쓰담 모드! 문질러 주세요",
    "freeCoinWait": "무료 코인은 {n}초 뒤에 또 받을 수 있어요",
    "freeCoinGot": "무료 간식 코인 +5! 1분 뒤에 또 받을 수 있어요",
    "ratingToast": "평점 4.8 ♥ 바퀴벌레 보호 협회 추천!",
    "soundOn": "소리를 켰어요",
    "soundOff": "소리를 껐어요",
    "nameTitleNew": "이름 지어주기",
    "nameTitleChange": "이름 바꾸기",
    "nameIntroNew": "처음 이름을 지어주면 특별한 애정 보너스를 받아요!",
    "nameIntroChange": "새 이름을 불러 주세요.",
    "namePlaceholder": "이름 (최대 8글자)",
    "cancel": "취소",
    "confirmName": "정했어요",
    "needName": "이름을 입력해 주세요",
    "nameLoveBub": "{name}! 특별한 애정 +15",
    "nameLoveMood": "{name} 이름이 마음에 들어요!",
    "nameLoveToast": "{name}고 불러 줄게요! 행복도 +15 · XP +30 · 코인 +10",
    "nameChangeMood": "{name} 불러 주세요!",
    "nameChangeToast": "이름을 '{name}'(으)로 바꿨어요",
    "colorAlready": "지금 {name} 색이에요",
    "colorNice": "{name} 색 멋져요!",
    "colorLockedTitle": "{name} 색 🔒",
    "colorNeed": "🪙 {price} 코인이 필요해요.<br>지금은 코인이 <b>{need}</b>개 모자라요. 쓰담쓰담으로 모으거나 + 버튼을 눌러 보세요.",
    "gotIt": "알겠어요",
    "buyColorTitle": "{name} 색을 살까요?",
    "buyColorBody": "🪙 {price} 코인을 쓰고 새 색을 영구히 가질 수 있어요.",
    "buy": "구매하기",
    "colorGot": "{name} 색을 얻었어요!",
    "newClothes": "새 옷이다! 반짝반짝~",
    "statsTitle": "{name}의 상태",
    "statsTitleAnon": "상태",
    "statHappy": "행복도",
    "statLevel": "레벨",
    "statStrokes": "쓰담쓰담 횟수",
    "statFed": "먹인 간식",
    "statEarned": "모은 코인",
    "statNext": "다음 레벨까지",
    "soundOffBtn": "소리 끄기",
    "soundOnBtn": "소리 켜기",
    "close": "닫기",
    "restart": "처음부터 다시 시작",
    "restartTitle": "처음부터 다시 시작할까요?",
    "restartBody": "레벨, 코인, 색상, 이름이 모두 초기화돼요.",
    "reset": "초기화",
    "freshStart": "새 바퀴벌레와 시작해요!"
  },
  "en": {
    "title": "Cockroach Petting Sim",
    "metaDesc": "A little game where you gently pet a cockroach, feed it snacks, pick a color, and give it a name.",
    "happiness": "Happy",
    "coins": "Coins",
    "level": "Level",
    "colors": "Colors",
    "ownedColors": "Owned",
    "snacksItems": "Snacks / Items",
    "petBtn": "Pet",
    "petBtnSub": "(default)",
    "cuteBtn": "So cute!",
    "cuteBtnSub": "Happy +10",
    "nameBtn": "Name them",
    "nameBtnChange": "Rename",
    "nameBtnSub": "Special love",
    "hint": "Gently stroke the roach with your finger",
    "moodGood": "Feeling great!",
    "moodOk": "Feeling cozy~",
    "moodMeh": "A little bored…",
    "moodSad": "I'm hungry — snack please",
    "levelUp": "Level up!",
    "tapToClose": "Tap to close",
    "ratingAria": "Rating 4.8",
    "statsAria": "Status",
    "freeCoinAria": "Get a free coin",
    "soundAria": "Sound on/off",
    "petAria": "Cockroach",
    "homeAria": "Home",
    "color_choco": "Chocolate",
    "color_black": "Pitch black",
    "color_cream": "Cream",
    "color_russet": "Russet",
    "color_forest": "Forest",
    "color_silver": "Silver",
    "color_sky": "Sky blue",
    "color_blossom": "Blossom pink",
    "color_grape": "Grape",
    "color_sunset": "Sunset",
    "color_gold": "Gold",
    "color_rainbow": "Rainbow",
    "snack_crumb": "Crumbs",
    "snack_leaf": "Fresh leaf",
    "snack_protein": "Protein",
    "snack_water": "Droplet",
    "eat_crumb": "Crunchy and yummy!",
    "eat_leaf": "This fresh leaf is the best!",
    "eat_protein": "Power up! So filling",
    "eat_water": "So cool~ gulp!",
    "lockedAria": "{name}, locked, {price} coins",
    "levelUpTxt": "Reached Lv. {lv}!<br>Bonus 🪙 {coins} · Crumbs +2 · Leaf +1{protein}",
    "proteinBonus": " · Protein +1",
    "levelMood": "Level {lv}! I'm so happy!",
    "tooFastBub": "💢 Too fast!",
    "tooFastMood": "Whoa, too fast! I flipped over!",
    "enoughBub": "💢 That's enough!",
    "enoughMood": "You pet me too long… I flipped over",
    "oopsBub": "Whoops! I tipped over!",
    "idleFlipMood": "I got bored… oops, I flipped!",
    "wiggleBub": "Legs flailing!",
    "flipWhoosh": "Whoosh!",
    "hideBub": "I'll hide a sec!",
    "fleeBub": "I'm running away~",
    "stillThereBub": "Still here…?",
    "peekMood": "Just peeking from the corner",
    "backIdleMood": "I'm back. Pet me, please!",
    "backFleeMood": "Phew~ I'm okay now. Be gentle",
    "flippedMood": "Ahh, I flipped over!",
    "rightedMood": "Whoosh! I'm back on my feet",
    "fleeMood": "I'm running away~",
    "antMood": "My antennae are swaying!",
    "walkMood": "Swaying as I walk",
    "head1": "My head feels all tingly!",
    "head2": "The antennae love this too~",
    "head3": "Hehe, forehead pets are the best!",
    "head4": "My antennae are swaying!",
    "back1": "My back feels so nice~",
    "back2": "Those pats feel great!",
    "back3": "I'm all soft and squishy now",
    "back4": "My legs are ticklish!",
    "bangBub": "…!",
    "sulkMood": "I'm still a bit sulky…",
    "busyMood": "A bit busy right now!",
    "headPetBub": "Head pets! +2",
    "backPetBub": "Pat! +1",
    "tickleMood": "Starting to get ticklish…",
    "restBub": "Let's rest a bit~",
    "slowMood": "Too fast! Easy~",
    "slowBub": "Easy~!",
    "petBub": "Pets! +{n}",
    "combo6": "Yes yes~ keep going!",
    "combo14": "I'm in heaven… 💚",
    "antTickle": "Antennae feel tingly~",
    "petBest": "Petting is the best!",
    "snackGone": "You're out of {name}. Need {price} coins",
    "snackBought": "Bought 1 {name} for {price} coins",
    "yumBub": "Nom nom! +{xp}",
    "fullMood": "I'm full~ but still tasty!",
    "dropHint": "Drop it on the cockroach",
    "needCoinsCute": "Not enough coins. Try the + button for a free one",
    "cuteBub": "Yay~ I'm cute! +10",
    "cuteMood1": "I'm the happiest in the world!",
    "cuteMood2": "Calling me cute makes me shy~",
    "petModeMood": "Petting mode! Stroke me",
    "freeCoinWait": "Free coins again in {n}s",
    "freeCoinGot": "Free snack coins +5! Come back in 1 minute",
    "ratingToast": "Rated 4.8 ♥ Recommended by the Cockroach Protection Society!",
    "soundOn": "Sound on",
    "soundOff": "Sound off",
    "nameTitleNew": "Name them",
    "nameTitleChange": "Rename",
    "nameIntroNew": "Give a first name and you'll get a special-love bonus!",
    "nameIntroChange": "Tell me the new name.",
    "namePlaceholder": "Name (max 8 characters)",
    "cancel": "Cancel",
    "confirmName": "Done",
    "needName": "Please enter a name",
    "nameLoveBub": "{name}! Special love +15",
    "nameLoveMood": "{name}… I love that name!",
    "nameLoveToast": "I'll call you {name}! Happiness +15 · XP +30 · Coins +10",
    "nameChangeMood": "Call me {name}!",
    "nameChangeToast": "Name changed to '{name}'",
    "colorAlready": "You're already in {name}",
    "colorNice": "{name} looks great!",
    "colorLockedTitle": "{name} 🔒",
    "colorNeed": "You need 🪙 {price} coins.<br>You're short <b>{need}</b>. Pet to earn more, or try the + button.",
    "gotIt": "Got it",
    "buyColorTitle": "Buy the {name} color?",
    "buyColorBody": "Spend 🪙 {price} coins to keep this color forever.",
    "buy": "Buy",
    "colorGot": "You got the {name} color!",
    "newClothes": "New outfit! Sparkle sparkle~",
    "statsTitle": "{name}'s Status",
    "statsTitleAnon": "Status",
    "statHappy": "Happiness",
    "statLevel": "Level",
    "statStrokes": "Pets given",
    "statFed": "Snacks fed",
    "statEarned": "Coins earned",
    "statNext": "Until next level",
    "soundOffBtn": "Mute",
    "soundOnBtn": "Unmute",
    "close": "Close",
    "restart": "Start over",
    "restartTitle": "Start over from the beginning?",
    "restartBody": "Level, coins, colors, and the name will all reset.",
    "reset": "Reset",
    "freshStart": "Starting with a new cockroach!"
  },
  "ja": {
    "title": "ゴキブリなでなでシミュレーター",
    "metaDesc": "ゴキブリをやさしくなでなでする小さな遊び。おやつをあげて、色を選んで、名前をつけよう。",
    "happiness": "しあわせ",
    "coins": "コイン",
    "level": "レベル",
    "colors": "いろ",
    "ownedColors": "所持",
    "snacksItems": "おやつ",
    "petBtn": "なでなで",
    "petBtnSub": "(いつもの)",
    "cuteBtn": "かわいいね",
    "cuteBtnSub": "しあわせ+10",
    "nameBtn": "なまえ",
    "nameBtnChange": "改名",
    "nameBtnSub": "とくべつ",
    "hint": "指でやさしくなでてみてね",
    "moodGood": "きぶんいい！",
    "moodOk": "のんびり～",
    "moodMeh": "ちょっとつまんない…",
    "moodSad": "おなかすいた、おやつちょうだい",
    "levelUp": "レベルアップ！",
    "tapToClose": "タップして閉じる",
    "ratingAria": "評価 4.8",
    "statsAria": "ようす",
    "freeCoinAria": "無料コインをもらう",
    "soundAria": "音のオン/オフ",
    "petAria": "ゴキブリ",
    "homeAria": "ホーム",
    "color_choco": "チョコブラウン",
    "color_black": "まっくろ",
    "color_cream": "クリーム",
    "color_russet": "あかちゃ",
    "color_forest": "もりみどり",
    "color_silver": "シルバー",
    "color_sky": "そらいろ",
    "color_blossom": "さくらピンク",
    "color_grape": "ぶどうむらさき",
    "color_sunset": "ゆうやけ",
    "color_gold": "ゴールド",
    "color_rainbow": "にじいろ",
    "snack_crumb": "パンくず",
    "snack_leaf": "新鮮な葉",
    "snack_protein": "たんぱく粒",
    "snack_water": "水滴",
    "eat_crumb": "サクサクおいしい！",
    "eat_leaf": "フレッシュで最高！",
    "eat_protein": "パワーもりもり！",
    "eat_water": "つめたい～ごくん！",
    "lockedAria": "{name} ロック {price}コイン",
    "levelUpTxt": "Lv. {lv} 達成！<br>ボーナス 🪙 {coins} · パンくず +2 · 葉 +1{protein}",
    "proteinBonus": " · たんぱく粒 +1",
    "levelMood": "レベル{lv}！うれしすぎ！",
    "tooFastBub": "💢 はやい！",
    "tooFastMood": "あっ、はやすぎ！ひっくりかえった！",
    "enoughBub": "💢 もうやめて！",
    "enoughMood": "なですぎ… ひっくりかえった",
    "oopsBub": "うわっ！ころんだ！",
    "idleFlipMood": "たいくつで… あっ、ひっくりかえった！",
    "wiggleBub": "あしじたじた！",
    "flipWhoosh": "ひゅん！",
    "hideBub": "ちょっと隠れるね！",
    "fleeBub": "にげるよ～",
    "stillThereBub": "まだいるの…？",
    "peekMood": "すみからチラッ",
    "backIdleMood": "もどったよ。なでなでして！",
    "backFleeMood": "ふぅ～もう大丈夫。やさしくね",
    "flippedMood": "うわっ、ひっくりかえった！",
    "rightedMood": "ひゅん！おきなおした",
    "fleeMood": "にげるよ～",
    "antMood": "しょっかくぷらぷら！",
    "walkMood": "よたよた歩いてる",
    "head1": "あたまくすぐったい！",
    "head2": "しょっかくも好き～",
    "head3": "えへへ、おでこなで好き！",
    "head4": "しょっかくぷらぷら！",
    "back1": "せなかすっきり～",
    "back2": "ぐーぐーいいね！",
    "back3": "体がふにゃふにゃ",
    "back4": "あしくすぐったい！",
    "bangBub": "…！",
    "sulkMood": "まだプンプンしてる…",
    "busyMood": "いまちょっと忙しい！",
    "headPetBub": "あたまなで！+2",
    "backPetBub": "とん！+1",
    "tickleMood": "そろそろくすぐったい…",
    "restBub": "ちょっと休憩～",
    "slowMood": "はやいよ！やさしく～",
    "slowBub": "やさしく～！",
    "petBub": "なでなで！+{n}",
    "combo6": "いいねいいね～もっと！",
    "combo14": "うっとり… 💚",
    "antTickle": "しょっかくくすぐったい～",
    "petBest": "なでなで最高！",
    "snackGone": "{name}がないよ。コインが{price}枚いるよ",
    "snackBought": "{name}を1つ、コイン{price}枚で買ったよ",
    "yumBub": "もぐもぐ！+{xp}",
    "fullMood": "おなかいっぱい～でもおいしい！",
    "dropHint": "ゴキブリの上においてね",
    "needCoinsCute": "コインが足りないよ。＋ボタンで無料コインをもらってね",
    "cuteBub": "きゃーかわいい！+10",
    "cuteMood1": "せかいいちしあわせ！",
    "cuteMood2": "かわいいって言われると恥ずかしい～",
    "petModeMood": "なでなでモード！なでてね",
    "freeCoinWait": "無料コインはあと{n}秒でまたもらえるよ",
    "freeCoinGot": "無料おやつコイン+5！1分後またもらえるよ",
    "ratingToast": "評価4.8 ♥ ゴキブリ保護協会おすすめ！",
    "soundOn": "音をつけたよ",
    "soundOff": "音を消したよ",
    "nameTitleNew": "なまえをつける",
    "nameTitleChange": "なまえを変える",
    "nameIntroNew": "はじめて名前をつけると、とくべつな愛情ボーナスがもらえるよ！",
    "nameIntroChange": "新しい名前を教えてね。",
    "namePlaceholder": "名前（最大8文字）",
    "cancel": "やめる",
    "confirmName": "これに決めた",
    "needName": "名前を入れてね",
    "nameLoveBub": "{name}！とくべつな愛情 +15",
    "nameLoveMood": "{name}って、いい名前！",
    "nameLoveToast": "{name}って呼ぶね！しあわせ+15 · XP+30 · コイン+10",
    "nameChangeMood": "{name}って呼んでね！",
    "nameChangeToast": "名前を「{name}」に変えたよ",
    "colorAlready": "いま{name}だよ",
    "colorNice": "{name}、かっこいい！",
    "colorLockedTitle": "{name} 🔒",
    "colorNeed": "🪙 {price}コインが必要だよ。<br>いま <b>{need}</b>枚たりないよ。なでなでして集めるか、＋ボタンを押してね。",
    "gotIt": "わかった",
    "buyColorTitle": "{name}を買う？",
    "buyColorBody": "🪙 {price}コインで、この色をずっと持てるよ。",
    "buy": "買う",
    "colorGot": "{name}をゲット！",
    "newClothes": "お新しい！きらきら～",
    "statsTitle": "{name}のようす",
    "statsTitleAnon": "ようす",
    "statHappy": "しあわせ",
    "statLevel": "レベル",
    "statStrokes": "なでなでした回数",
    "statFed": "あげたおやつ",
    "statEarned": "集めたコイン",
    "statNext": "次のレベルまで",
    "soundOffBtn": "音を消す",
    "soundOnBtn": "音をつける",
    "close": "とじる",
    "restart": "はじめからやり直す",
    "restartTitle": "はじめからやり直す？",
    "restartBody": "レベル、コイン、色、名前が全部リセットされるよ。",
    "reset": "リセット",
    "freshStart": "新しいゴキブリとはじめるよ！"
  },
  "zh-CN": {
    "title": "蟑螂摸摸模拟器",
    "metaDesc": "轻轻摸摸蟑螂的小游戏。喂点零食、换身颜色、再给它起个名字吧。",
    "happiness": "开心度",
    "coins": "零食币",
    "level": "等级",
    "colors": "颜色",
    "ownedColors": "已有",
    "snacksItems": "零食",
    "petBtn": "摸摸",
    "petBtnSub": "(默认)",
    "cuteBtn": "夸夸我",
    "cuteBtnSub": "开心+10",
    "nameBtn": "起个名字",
    "nameBtnChange": "改名字",
    "nameBtnSub": "特别的爱",
    "hint": "用手指轻轻摸摸看吧",
    "moodGood": "心情超好！",
    "moodOk": "好舒服～",
    "moodMeh": "有点无聊…",
    "moodSad": "好饿，给我点零食吧",
    "levelUp": "升级了！",
    "tapToClose": "点一下关闭",
    "ratingAria": "评分 4.8",
    "statsAria": "状态",
    "freeCoinAria": "领取免费币",
    "soundAria": "开关声音",
    "petAria": "蟑螂",
    "homeAria": "首页",
    "color_choco": "巧克力棕",
    "color_black": "漆黑",
    "color_cream": "奶油色",
    "color_russet": "红棕色",
    "color_forest": "森林绿",
    "color_silver": "银色",
    "color_sky": "天空蓝",
    "color_blossom": "樱花粉",
    "color_grape": "葡萄紫",
    "color_sunset": "晚霞橙",
    "color_gold": "金色",
    "color_rainbow": "彩虹",
    "snack_crumb": "面包屑",
    "snack_leaf": "鲜嫩叶子",
    "snack_protein": "蛋白粒",
    "snack_water": "水珠",
    "eat_crumb": "咔嚓咔嚓，好吃！",
    "eat_leaf": "叶子好新鲜，太棒了！",
    "eat_protein": "力气满满，好饱！",
    "eat_water": "好凉～咕嘟！",
    "lockedAria": "{name} 未解锁 {price}币",
    "levelUpTxt": "达到 Lv. {lv}！<br>奖励 🪙 {coins} · 面包屑 +2 · 叶子 +1{protein}",
    "proteinBonus": " · 蛋白粒 +1",
    "levelMood": "等级 {lv}！好开心！",
    "tooFastBub": "💢 太快了！",
    "tooFastMood": "啊，太快了！翻过去了！",
    "enoughBub": "💢 行了行了！",
    "enoughMood": "摸太久了… 翻过去了",
    "oopsBub": "哇啊！摔倒了！",
    "idleFlipMood": "无聊了… 哎呀，翻过去了！",
    "wiggleBub": "腿在乱蹬！",
    "flipWhoosh": "咻！",
    "hideBub": "先躲一下！",
    "fleeBub": "我跑啦～",
    "stillThereBub": "还在啊…？",
    "peekMood": "在角落里只露出眼睛",
    "backIdleMood": "我回来了。摸摸我吧！",
    "backFleeMood": "呼～现在没事了。要轻轻的哦",
    "flippedMood": "哎呀，翻过去了！",
    "rightedMood": "咻！又站起来了",
    "fleeMood": "我跑啦～",
    "antMood": "触角在轻轻摇！",
    "walkMood": "摇摇晃晃走着",
    "head1": "脑袋痒痒的！",
    "head2": "触角也很喜欢～",
    "head3": "嘿嘿，摸脑门最舒服！",
    "head4": "触角在轻轻摇！",
    "back1": "后背好凉快～",
    "back2": "按按好舒服！",
    "back3": "身体变得软软的",
    "back4": "腿好痒！",
    "bangBub": "…！",
    "sulkMood": "还在别扭呢…",
    "busyMood": "现在有点忙！",
    "headPetBub": "摸头！+2",
    "backPetBub": "拍拍！+1",
    "tickleMood": "渐渐有点痒了…",
    "restBub": "休息一下～",
    "slowMood": "太快了！轻轻的～",
    "slowBub": "轻轻的～！",
    "petBub": "摸摸！+{n}",
    "combo6": "好喜欢好喜欢～再来！",
    "combo14": "好幸福… 💚",
    "antTickle": "触角痒痒的～",
    "petBest": "摸摸最棒了！",
    "snackGone": "{name}没了。需要 {price} 枚币",
    "snackBought": "用 {price} 枚币买了 1 个{name}",
    "yumBub": "吃吃！+{xp}",
    "fullMood": "吃饱了～不过还是好吃！",
    "dropHint": "放到蟑螂身上吧",
    "needCoinsCute": "币不够了。点 + 按钮领免费币吧",
    "cuteBub": "呀～好可爱！+10",
    "cuteMood1": "我是世界上最开心的！",
    "cuteMood2": "说我可爱好害羞～",
    "petModeMood": "摸摸模式！来摸摸吧",
    "freeCoinWait": "免费币要再过 {n} 秒才能领",
    "freeCoinGot": "免费零食币 +5！1 分钟后再来领",
    "ratingToast": "评分 4.8 ♥ 蟑螂保护协会推荐！",
    "soundOn": "声音打开了",
    "soundOff": "声音关闭了",
    "nameTitleNew": "起个名字",
    "nameTitleChange": "改名字",
    "nameIntroNew": "第一次起名会得到特别的爱之奖励！",
    "nameIntroChange": "叫一声新名字吧。",
    "namePlaceholder": "名字（最多 8 个字）",
    "cancel": "取消",
    "confirmName": "就它了",
    "needName": "请输入名字",
    "nameLoveBub": "{name}！特别的爱 +15",
    "nameLoveMood": "{name}这个名字我好喜欢！",
    "nameLoveToast": "以后就叫你{name}啦！开心度 +15 · XP +30 · 币 +10",
    "nameChangeMood": "请叫我{name}！",
    "nameChangeToast": "名字改成「{name}」了",
    "colorAlready": "现在就是{name}色",
    "colorNice": "{name}色真好看！",
    "colorLockedTitle": "{name}色 🔒",
    "colorNeed": "需要 🪙 {price} 枚币。<br>现在还差 <b>{need}</b> 枚。摸摸攒币，或点 + 按钮试试。",
    "gotIt": "好的",
    "buyColorTitle": "要买{name}色吗？",
    "buyColorBody": "花 🪙 {price} 枚币就能永远拥有这个颜色。",
    "buy": "购买",
    "colorGot": "得到{name}色了！",
    "newClothes": "新衣服！闪闪的～",
    "statsTitle": "{name}的状态",
    "statsTitleAnon": "状态",
    "statHappy": "开心度",
    "statLevel": "等级",
    "statStrokes": "摸摸次数",
    "statFed": "喂过的零食",
    "statEarned": "攒下的币",
    "statNext": "距离下一级",
    "soundOffBtn": "关闭声音",
    "soundOnBtn": "打开声音",
    "close": "关闭",
    "restart": "从头再来",
    "restartTitle": "要从头再来吗？",
    "restartBody": "等级、币、颜色和名字都会清空。",
    "reset": "重置",
    "freshStart": "和新的蟑螂重新开始吧！"
  },
  "zh-TW": {
    "title": "蟑螂摸摸模擬器",
    "metaDesc": "輕輕摸摸蟑螂的小遊戲。餵點零食、換身顏色、再幫它取個名字吧。",
    "happiness": "開心度",
    "coins": "零食幣",
    "level": "等級",
    "colors": "顏色",
    "ownedColors": "已有",
    "snacksItems": "零食",
    "petBtn": "摸摸",
    "petBtnSub": "(預設)",
    "cuteBtn": "誇誇我",
    "cuteBtnSub": "開心+10",
    "nameBtn": "取個名字",
    "nameBtnChange": "改名字",
    "nameBtnSub": "特別的愛",
    "hint": "用手指輕輕摸摸看吧",
    "moodGood": "心情超好！",
    "moodOk": "好舒服～",
    "moodMeh": "有點無聊…",
    "moodSad": "好餓，給我點零食吧",
    "levelUp": "升級了！",
    "tapToClose": "點一下關閉",
    "ratingAria": "評分 4.8",
    "statsAria": "狀態",
    "freeCoinAria": "領取免費幣",
    "soundAria": "開關聲音",
    "petAria": "蟑螂",
    "homeAria": "首頁",
    "color_choco": "巧克力棕",
    "color_black": "漆黑",
    "color_cream": "奶油色",
    "color_russet": "紅棕色",
    "color_forest": "森林綠",
    "color_silver": "銀色",
    "color_sky": "天空藍",
    "color_blossom": "櫻花粉",
    "color_grape": "葡萄紫",
    "color_sunset": "晚霞橙",
    "color_gold": "金色",
    "color_rainbow": "彩虹",
    "snack_crumb": "麵包屑",
    "snack_leaf": "鮮嫩葉子",
    "snack_protein": "蛋白粒",
    "snack_water": "水珠",
    "eat_crumb": "喀嚓喀嚓，好吃！",
    "eat_leaf": "葉子好新鮮，太棒了！",
    "eat_protein": "力氣滿滿，好飽！",
    "eat_water": "好涼～咕嘟！",
    "lockedAria": "{name} 未解鎖 {price}幣",
    "levelUpTxt": "達到 Lv. {lv}！<br>獎勵 🪙 {coins} · 麵包屑 +2 · 葉子 +1{protein}",
    "proteinBonus": " · 蛋白粒 +1",
    "levelMood": "等級 {lv}！好開心！",
    "tooFastBub": "💢 太快了！",
    "tooFastMood": "啊，太快了！翻過去了！",
    "enoughBub": "💢 行了行了！",
    "enoughMood": "摸太久了… 翻過去了",
    "oopsBub": "哇啊！摔倒了！",
    "idleFlipMood": "無聊了… 哎呀，翻過去了！",
    "wiggleBub": "腿在亂蹬！",
    "flipWhoosh": "咻！",
    "hideBub": "先躲一下！",
    "fleeBub": "我跑啦～",
    "stillThereBub": "還在啊…？",
    "peekMood": "在角落裡只露出眼睛",
    "backIdleMood": "我回來了。摸摸我吧！",
    "backFleeMood": "呼～現在沒事了。要輕輕的哦",
    "flippedMood": "哎呀，翻過去了！",
    "rightedMood": "咻！又站起來了",
    "fleeMood": "我跑啦～",
    "antMood": "觸角在輕輕搖！",
    "walkMood": "搖搖晃晃走著",
    "head1": "腦袋癢癢的！",
    "head2": "觸角也很喜歡～",
    "head3": "嘿嘿，摸腦門最舒服！",
    "head4": "觸角在輕輕搖！",
    "back1": "後背好涼快～",
    "back2": "按按好舒服！",
    "back3": "身體變得軟軟的",
    "back4": "腿好癢！",
    "bangBub": "…！",
    "sulkMood": "還在彆扭呢…",
    "busyMood": "現在有點忙！",
    "headPetBub": "摸頭！+2",
    "backPetBub": "拍拍！+1",
    "tickleMood": "漸漸有點癢了…",
    "restBub": "休息一下～",
    "slowMood": "太快了！輕輕的～",
    "slowBub": "輕輕的～！",
    "petBub": "摸摸！+{n}",
    "combo6": "好喜歡好喜歡～再來！",
    "combo14": "好幸福… 💚",
    "antTickle": "觸角癢癢的～",
    "petBest": "摸摸最棒了！",
    "snackGone": "{name}沒了。需要 {price} 枚幣",
    "snackBought": "用 {price} 枚幣買了 1 個{name}",
    "yumBub": "吃吃！+{xp}",
    "fullMood": "吃飽了～不過還是好吃！",
    "dropHint": "放到蟑螂身上吧",
    "needCoinsCute": "幣不夠了。點 + 按鈕領免費幣吧",
    "cuteBub": "呀～好可愛！+10",
    "cuteMood1": "我是世界上最開心的！",
    "cuteMood2": "說我可愛好害羞～",
    "petModeMood": "摸摸模式！來摸摸吧",
    "freeCoinWait": "免費幣要再過 {n} 秒才能領",
    "freeCoinGot": "免費零食幣 +5！1 分鐘後再來領",
    "ratingToast": "評分 4.8 ♥ 蟑螂保護協會推薦！",
    "soundOn": "聲音打開了",
    "soundOff": "聲音關閉了",
    "nameTitleNew": "取個名字",
    "nameTitleChange": "改名字",
    "nameIntroNew": "第一次取名會得到特別的愛之獎勵！",
    "nameIntroChange": "叫一聲新名字吧。",
    "namePlaceholder": "名字（最多 8 個字）",
    "cancel": "取消",
    "confirmName": "就它了",
    "needName": "請輸入名字",
    "nameLoveBub": "{name}！特別的愛 +15",
    "nameLoveMood": "{name}這個名字我好喜歡！",
    "nameLoveToast": "以後就叫你{name}啦！開心度 +15 · XP +30 · 幣 +10",
    "nameChangeMood": "請叫我{name}！",
    "nameChangeToast": "名字改成「{name}」了",
    "colorAlready": "現在就是{name}色",
    "colorNice": "{name}色真好看！",
    "colorLockedTitle": "{name}色 🔒",
    "colorNeed": "需要 🪙 {price} 枚幣。<br>現在還差 <b>{need}</b> 枚。摸摸攢幣，或點 + 按鈕試試。",
    "gotIt": "好的",
    "buyColorTitle": "要買{name}色嗎？",
    "buyColorBody": "花 🪙 {price} 枚幣就能永遠擁有這個顏色。",
    "buy": "購買",
    "colorGot": "得到{name}色了！",
    "newClothes": "新衣服！閃閃的～",
    "statsTitle": "{name}的狀態",
    "statsTitleAnon": "狀態",
    "statHappy": "開心度",
    "statLevel": "等級",
    "statStrokes": "摸摸次數",
    "statFed": "餵過的零食",
    "statEarned": "攢下的幣",
    "statNext": "距離下一級",
    "soundOffBtn": "關閉聲音",
    "soundOnBtn": "打開聲音",
    "close": "關閉",
    "restart": "從頭再來",
    "restartTitle": "要從頭再來嗎？",
    "restartBody": "等級、幣、顏色和名字都會清空。",
    "reset": "重置",
    "freshStart": "和新的蟑螂重新開始吧！"
  },
  "es": {
    "title": "Simulador de mimos",
    "metaDesc": "Un jueguito para acariciar suavemente a una cucaracha, darle snacks, elegir su color y ponerle nombre.",
    "happiness": "Ánimo",
    "coins": "Monedas",
    "level": "Nivel",
    "colors": "Colores",
    "ownedColors": "Tienes",
    "snacksItems": "Snacks",
    "petBtn": "Mimos",
    "petBtnSub": "(base)",
    "cuteBtn": "¡Qué mona!",
    "cuteBtnSub": "Ánimo +10",
    "nameBtn": "Nombrar",
    "nameBtnChange": "Renombrar",
    "nameBtnSub": "Cariño extra",
    "hint": "Acaríciala suavemente con el dedo",
    "moodGood": "¡Qué bien estoy!",
    "moodOk": "Qué a gusto~",
    "moodMeh": "Estoy un poco aburrida…",
    "moodSad": "Tengo hambre, ¿un snack?",
    "levelUp": "¡Subiste de nivel!",
    "tapToClose": "Toca para cerrar",
    "ratingAria": "Valoración 4.8",
    "statsAria": "Estado",
    "freeCoinAria": "Moneda gratis",
    "soundAria": "Sonido sí/no",
    "petAria": "Cucaracha",
    "homeAria": "Inicio",
    "color_choco": "Chocolate",
    "color_black": "Azabache",
    "color_cream": "Crema",
    "color_russet": "Rojizo",
    "color_forest": "Bosque",
    "color_silver": "Plata",
    "color_sky": "Celeste",
    "color_blossom": "Rosa sakura",
    "color_grape": "Uva",
    "color_sunset": "Atardecer",
    "color_gold": "Oro",
    "color_rainbow": "Arcoíris",
    "snack_crumb": "Migas",
    "snack_leaf": "Hoja",
    "snack_protein": "Proteína",
    "snack_water": "Gotita",
    "eat_crumb": "¡Crujiente y rico!",
    "eat_leaf": "¡Qué hoja tan fresca!",
    "eat_protein": "¡Qué fuerza! Estoy llena",
    "eat_water": "¡Qué fresquita! Glup",
    "lockedAria": "{name}, bloqueado, {price} monedas",
    "levelUpTxt": "¡Llegaste al Nv. {lv}!<br>Bonus 🪙 {coins} · Migas +2 · Hoja +1{protein}",
    "proteinBonus": " · Proteína +1",
    "levelMood": "¡Nivel {lv}! Qué felicidad!",
    "tooFastBub": "💢 ¡Muy rápido!",
    "tooFastMood": "¡Ay, muy rápido! ¡Me di la vuelta!",
    "enoughBub": "💢 ¡Basta ya!",
    "enoughMood": "Me acariciaste demasiado… me di la vuelta",
    "oopsBub": "¡Uy! ¡Me caí!",
    "idleFlipMood": "Me aburrí… ¡uy, me di la vuelta!",
    "wiggleBub": "¡Patas al aire!",
    "flipWhoosh": "¡Fss!",
    "hideBub": "¡Me escondo un toque!",
    "fleeBub": "¡Me escapo~!",
    "stillThereBub": "¿Sigues ahí…?",
    "peekMood": "Solo asomo un ojo desde el rincón",
    "backIdleMood": "Volví. ¡Acaríciame, porfa!",
    "backFleeMood": "Uf~ ya estoy bien. Con suavidad, ¿sí?",
    "flippedMood": "¡Ay, me di la vuelta!",
    "rightedMood": "¡Fss! Ya me levanté",
    "fleeMood": "¡Me escapo~!",
    "antMood": "¡Las antenas me bailan!",
    "walkMood": "Camino bamboleándome",
    "head1": "¡La cabeza me hace cosquillas!",
    "head2": "A las antenas también les gusta~",
    "head3": "Jeje, ¡me encanta que me toques la frente!",
    "head4": "¡Las antenas me bailan!",
    "back1": "Qué bien en la espalda~",
    "back2": "¡Eso, un poquito más de presión!",
    "back3": "Me he quedado blandita",
    "back4": "¡Las patas me hacen cosquillas!",
    "bangBub": "¡…!",
    "sulkMood": "Todavía estoy un poco mohína…",
    "busyMood": "¡Ahora estoy un poco ocupada!",
    "headPetBub": "¡Mimos en la cabeza! +2",
    "backPetBub": "¡Toque! +1",
    "tickleMood": "Ya me empieza a hacer cosquillas…",
    "restBub": "Un descansito~",
    "slowMood": "¡Muy rápido! Despacito~",
    "slowBub": "¡Suave~!",
    "petBub": "¡Mimos! +{n}",
    "combo6": "¡Así, así~ sigue, sigue!",
    "combo14": "Qué dicha… 💚",
    "antTickle": "Las antenas me hacen cosquillas~",
    "petBest": "¡Los mimos son lo mejor!",
    "snackGone": "No te queda {name}. Necesitas {price} monedas",
    "snackBought": "Has comprado 1 {name} por {price} monedas",
    "yumBub": "¡Ñam ñam! +{xp}",
    "fullMood": "Estoy llena~ ¡pero qué rico!",
    "dropHint": "Déjalo encima de la cucaracha",
    "needCoinsCute": "Te faltan monedas. Prueba el botón + para una gratis",
    "cuteBub": "¡Ay, qué mona! +10",
    "cuteMood1": "¡Soy la más feliz del mundo!",
    "cuteMood2": "Decir que soy mona me da vergüenza~",
    "petModeMood": "¡Modo mimos! Acaríciame",
    "freeCoinWait": "Podrás coger más monedas gratis en {n} s",
    "freeCoinGot": "¡Monedas snack +5! Vuelve en 1 minuto",
    "ratingToast": "Valoración 4.8 ♥ ¡Recomendado por la Sociedad Protectora de Cucarachas!",
    "soundOn": "Sonido activado",
    "soundOff": "Sonido desactivado",
    "nameTitleNew": "Ponerle nombre",
    "nameTitleChange": "Cambiar el nombre",
    "nameIntroNew": "¡Si le pones nombre por primera vez, hay un bonus de cariño extra!",
    "nameIntroChange": "Dime el nombre nuevo.",
    "namePlaceholder": "Nombre (máx. 8 caracteres)",
    "cancel": "Cancelar",
    "confirmName": "Ya está",
    "needName": "Escribe un nombre",
    "nameLoveBub": "¡{name}! Cariño extra +15",
    "nameLoveMood": "¡{name}… me encanta ese nombre!",
    "nameLoveToast": "¡Te llamaré {name}! Ánimo +15 · XP +30 · Monedas +10",
    "nameChangeMood": "¡Llámame {name}!",
    "nameChangeToast": "El nombre ahora es «{name}»",
    "colorAlready": "Ya estás en {name}",
    "colorNice": "¡{name} te queda genial!",
    "colorLockedTitle": "{name} 🔒",
    "colorNeed": "Necesitas 🪙 {price} monedas.<br>Te faltan <b>{need}</b>. Acaricia para ganar más, o prueba el botón +.",
    "gotIt": "Vale",
    "buyColorTitle": "¿Compras el color {name}?",
    "buyColorBody": "Gasta 🪙 {price} monedas y te quedas este color para siempre.",
    "buy": "Comprar",
    "colorGot": "¡Has conseguido el color {name}!",
    "newClothes": "¡Ropa nueva! Brilli brilli~",
    "statsTitle": "Estado de {name}",
    "statsTitleAnon": "Estado",
    "statHappy": "Ánimo",
    "statLevel": "Nivel",
    "statStrokes": "Mimos dados",
    "statFed": "Snacks dados",
    "statEarned": "Monedas ganadas",
    "statNext": "Hasta el siguiente nivel",
    "soundOffBtn": "Silenciar",
    "soundOnBtn": "Activar sonido",
    "close": "Cerrar",
    "restart": "Empezar de cero",
    "restartTitle": "¿Empezamos de cero?",
    "restartBody": "El nivel, las monedas, los colores y el nombre se reiniciarán.",
    "reset": "Reiniciar",
    "freshStart": "¡Empezamos con una cucaracha nueva!"
  }
};
const SUPPORTED_LANGS = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'es'];
function normalizeLang(raw) {
  if (!raw) return null;
  const tag = String(raw).trim().replace(/_/g, '-');
  if (!tag) return null;
  const low = tag.toLowerCase();
  const exact = SUPPORTED_LANGS.find(s => s.toLowerCase() === low);
  if (exact) return exact;
  const parts = low.split('-');
  const base = parts[0];
  if (base === 'zh') {
    if (low.includes('hant') || parts[1] === 'tw' || parts[1] === 'hk' || parts[1] === 'mo') return 'zh-TW';
    return 'zh-CN';
  }
  if (base === 'ko' || base === 'en' || base === 'ja' || base === 'es') return base;
  return null;
}
function detectLang() {
  const fromQuery = normalizeLang(params.get('lang'));
  if (fromQuery) return fromQuery;
  const list = [...(navigator.languages || []), navigator.language];
  for (const item of list) {
    const n = normalizeLang(item);
    if (n) return n;
  }
  return 'en';
}
const LANG = detectLang();
const LOCALE = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', 'zh-CN': 'zh-CN', 'zh-TW': 'zh-TW', es: 'es-ES' }[LANG] || 'en-US';
function t(key, vars) {
  const dict = I18N[LANG] || I18N.en;
  let s = (dict && dict[key]) || I18N.en[key] || I18N.ko[key] || key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : ''));
  return s;
}
function applyStaticI18n() {
  document.documentElement.lang = LANG;
  document.title = t('title');
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t('metaDesc'));
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
}
const colorName = c => t('color_' + c.key);
const snackName = s => t('snack_' + s.id);
const snackEat = s => t('eat_' + s.id);
const headMsgs = () => [t('head1'), t('head2'), t('head3'), t('head4')];
const backMsgs = () => [t('back1'), t('back2'), t('back3'), t('back4')];
applyStaticI18n();


/* ---------- data ---------- */
const COLORS = [
  { key: 'choco', c1: '#d9a066', c2: '#7a3a18', c3: '#2c1408', leg: '#4a2810', price: 0, filter: 'none' },
  { key: 'black', c1: '#6a6a72', c2: '#26262b', c3: '#0b0b0e', leg: '#16161a', price: 0, filter: 'grayscale(1) contrast(1.2) brightness(.42)' },
  { key: 'cream', c1: '#fffaf0', c2: '#ece0c4', c3: '#b9a67e', leg: '#a8946a', price: 0, filter: 'grayscale(.2) sepia(.45) saturate(.5) brightness(1.72) contrast(.92)' },
  { key: 'russet', c1: '#e88f66', c2: '#b4492a', c3: '#68230f', leg: '#8a3118', price: 0, filter: 'hue-rotate(-18deg) saturate(1.35) brightness(.92)' },
  { key: 'forest', c1: '#7fb98a', c2: '#2f5a3a', c3: '#12301c', leg: '#1f4128', price: 0, filter: 'hue-rotate(72deg) saturate(1.15) brightness(.9)' },
  { key: 'silver', c1: '#f4f6f8', c2: '#aeb2b7', c3: '#666b72', leg: '#7a7f86', price: 0, filter: 'grayscale(1) brightness(1.42) contrast(1.15)' },
  { key: 'sky', c1: '#9cc9f5', c2: '#3d82d6', c3: '#1a4a8c', leg: '#2a5fae', price: 60, filter: 'hue-rotate(185deg) saturate(1.2) brightness(1.05)' },
  { key: 'blossom', c1: '#ffc2d4', c2: '#e88aa8', c3: '#a8466a', leg: '#c76688', price: 60, filter: 'hue-rotate(-50deg) saturate(1.4) brightness(1.18)' },
  { key: 'grape', c1: '#b99be3', c2: '#7b4fb3', c3: '#3f2070', leg: '#5a3694', price: 80, filter: 'hue-rotate(-110deg) saturate(1.25) brightness(.95)' },
  { key: 'sunset', c1: '#ffbf86', c2: '#e87a2a', c3: '#9a3f0a', leg: '#c15a16', price: 80, filter: 'hue-rotate(-8deg) saturate(1.45) brightness(1.08)' },
  { key: 'gold', c1: '#fff0a0', c2: '#d8a521', c3: '#8a5e08', leg: '#b07c10', price: 150, filter: 'sepia(.55) saturate(1.7) hue-rotate(8deg) brightness(1.22)' },
  { key: 'rainbow', c1: '#ffd0e8', c2: '#c06ae0', c3: '#4a2a9a', leg: '#7a44c4', price: 250, filter: 'none', rainbow: true },
];
const SNACKS = [
  { id: 'crumb', sym: 'i-crumb', happy: 4, xp: 5, price: 6, col: '#d9a85e' },
  { id: 'leaf', sym: 'i-fleaf', happy: 6, xp: 8, price: 10, col: '#62ae48' },
  { id: 'protein', sym: 'i-pellet', happy: 10, xp: 15, price: 16, col: '#5d4128' },
  { id: 'water', sym: 'i-drop', happy: 3, xp: 2, inf: true, col: '#5eb2ea' },
];
const xpNeed = lv => 40 + lv * 20;

/* ---------- state ---------- */
const defaults = () => ({
  happy: 70, coins: 50, level: 1, xp: 0, owned: [0, 1, 2, 3, 4, 5], color: 0,
  snacks: { crumb: 12, leaf: 8, protein: 5 }, name: '', named: false,
  lastSeen: Date.now(), lastFree: 0, sound: false, st: { strokes: 0, fed: 0, earned: 0 },
});
let S = defaults();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    const o = JSON.parse(raw);
    S = Object.assign(defaults(), o);
    S.st = Object.assign(defaults().st, o.st || {});
    S.snacks = Object.assign(defaults().snacks, o.snacks || {});
    const away = Math.max(0, (Date.now() - (o.lastSeen || Date.now())) / 1000);
    S.happy = clamp(S.happy - Math.min(25, away / 90), Math.min(S.happy, 15), 100);
  } else if (DEMO) {
    Object.assign(S, { happy: 92, coins: 1250, level: 7, xp: 120 });
  }
} catch (e) { /* storage blocked: play without saving */ }
let dirty = true;
const save = () => {
  S.lastSeen = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  dirty = false;
};

/* ---------- elements ---------- */
const stage = $('stage'), pet = $('pet'), petPos = $('petPos'), petRot = $('petRot'), petLean = $('petLean'), petSquish = $('petSquish');
const fx = $('fx'), toastEl = $('toast'), moodEl = $('mood'), moodTxt = $('moodTxt'), hintEl = $('hint');

/* ---------- audio (off by default) ---------- */
let actx = null;
function beep(f, d = .08, type = 'sine', vol = .05, slide = 0, delay = 0) {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + d + .02);
  } catch (e) {}
}
const sfx = {
  pet: () => beep(rand(520, 660), .07, 'sine', .035, 90),
  tap: () => beep(rand(380, 440), .09, 'triangle', .05, 120),
  chomp: () => { beep(200, .06, 'square', .03, -60); beep(180, .06, 'square', .03, -50, .1); },
  coin: () => { beep(880, .08, 'square', .03); beep(1320, .12, 'square', .03, 0, .08); },
  level: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .18, 'triangle', .06, 0, i * .11)),
  annoy: () => beep(220, .25, 'sawtooth', .035, -120),
  buy: () => { beep(660, .08, 'triangle', .05); beep(990, .14, 'triangle', .05, 0, .08); },
  no: () => beep(160, .18, 'square', .03, -40),
};

/* ---------- toast / mood ---------- */
let toastT;
function toast(msg, ms = 2200) {
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), ms);
}
const FACES = {
  happy: ['#9be15d', '#5fa02f', '<circle cx="11" cy="14" r="1.9" fill="#2a3a14"/><circle cx="21" cy="14" r="1.9" fill="#2a3a14"/><path d="M10 19.5q6 6 12 0" fill="none" stroke="#2a3a14" stroke-width="2" stroke-linecap="round"/>'],
  joy: ['#9be15d', '#5fa02f', '<path d="M8.500 15q2.500-4 5 0M18.500 15q2.500-4 5 0" fill="none" stroke="#2a3a14" stroke-width="2" stroke-linecap="round"/><path d="M10 19q6 7 12 0z" fill="#2a3a14"/>'],
  meh: ['#f2dc72', '#c4a82e', '<circle cx="11" cy="14" r="1.9" fill="#4a3a10"/><circle cx="21" cy="14" r="1.9" fill="#4a3a10"/><path d="M11 21h10" stroke="#4a3a10" stroke-width="2" stroke-linecap="round"/>'],
  sad: ['#a9cdee', '#5f93c4', '<circle cx="11" cy="14" r="1.9" fill="#1f3a56"/><circle cx="21" cy="14" r="1.9" fill="#1f3a56"/><path d="M10.500 23q5.500-5 11 0" fill="none" stroke="#1f3a56" stroke-width="2" stroke-linecap="round"/>'],
  angry: ['#f6a470', '#c4582a', '<path d="M7.500 11l6 2.500M24.500 11l-6 2.500" stroke="#5a1f0a" stroke-width="2.200" stroke-linecap="round"/><circle cx="11" cy="16" r="1.800" fill="#5a1f0a"/><circle cx="21" cy="16" r="1.800" fill="#5a1f0a"/><path d="M11 22q5-3 10 0" fill="none" stroke="#5a1f0a" stroke-width="2" stroke-linecap="round"/>'],
};
let tempMood = null, curMoodKey = '';
function setMoodNow(txt, face, bad) {
  const key = txt + face;
  if (key === curMoodKey) return;
  curMoodKey = key;
  const f = FACES[face] || FACES.happy;
  moodEl.querySelector('.face').innerHTML = `<circle cx="16" cy="16" r="14" fill="${f[0]}" stroke="${f[1]}" stroke-width="2"/>${f[2]}`;
  moodTxt.textContent = txt;
  moodEl.classList.toggle('bad', !!bad);
  moodEl.classList.remove('pop'); void moodEl.offsetWidth; moodEl.classList.add('pop');
}
function setMood(txt, face = 'happy', ms = 2600, bad = false) {
  tempMood = { txt, face, bad, until: performance.now() + ms };
  setMoodNow(txt, face, bad);
}
function baseMood() {
  const h = S.happy;
  if (h >= 80) return [t('moodGood'), 'happy'];
  if (h >= 55) return [t('moodOk'), 'happy'];
  if (h >= 30) return [t('moodMeh'), 'meh'];
  return [t('moodSad'), 'sad'];
}
function refreshMood() {
  const now = performance.now();
  if (tempMood && tempMood.until > now) return;
  tempMood = null;
  const [t, f] = baseMood(); setMoodNow(t, f, f === 'sad');
}
const josa = (name, a, b) => {
  const c = name.charCodeAt(name.length - 1);
  if (c >= 0xAC00 && c <= 0xD7A3) return name + (((c - 0xAC00) % 28) ? a : b);
  return name + `(${a})${b}`;
};

/* ---------- render ---------- */
function applyColor() {
  const c = COLORS[S.color];
  pet.style.setProperty('--c1', c.c1); pet.style.setProperty('--c2', c.c2);
  pet.style.setProperty('--c3', c.c3); pet.style.setProperty('--leg', c.leg);
  const art = $('roachArt');
  if (art) art.style.filter = c.rainbow ? '' : (c.filter || 'none');
  pet.classList.toggle('rainbow', !!c.rainbow);
}
const dotBg = c => c.rainbow
  ? 'conic-gradient(#ff6b6b,#ffd93d,#6bcb77,#4d96ff,#c06ae0,#ff6b6b)'
  : `radial-gradient(circle at 35% 30%,${c.c1},${c.c2} 58%,${c.c3})`;
function renderSwatches() {
  const sc = $('swatches').scrollLeft;
  $('swatches').innerHTML = COLORS.map((c, i) => {
    const own = S.owned.includes(i), sel = S.color === i;
    return `<button class="sw ${own ? '' : 'lock'} ${sel ? 'sel' : ''}" data-i="${i}" aria-label="${own ? colorName(c) : t('lockedAria', { name: colorName(c), price: c.price })}">
      <span class="dot" style="background:${dotBg(c)}">${own ? '' : '<svg class="lk"><use href="#i-lock"/></svg>'}${sel ? '<svg class="ck"><use href="#i-check"/></svg>' : ''}</span>
      <span class="pr">${own ? '' : `<svg class="ic"><use href="#i-coin"/></svg>${c.price}`}</span></button>`;
  }).join('');
  $('swatches').scrollLeft = sc;
  $('ownTxt').textContent = `${S.owned.length}/12`;
}
function renderSnacks() {
  $('snackRow').innerHTML = SNACKS.map(s => {
    const n = s.inf ? '∞' : S.snacks[s.id], empty = !s.inf && n <= 0;
    const cnt = empty ? `<svg class="ic" style="font-size:12px"><use href="#i-coin"/></svg> ${s.price}` : `<i style="background:${s.col}"></i>${n}`;
    return `<button class="snk ${empty ? 'empty' : ''}" data-id="${s.id}" aria-label="${snackName(s)}"><svg class="pic"><use href="#${s.sym}"/></svg><b>${snackName(s)}</b><span class="cnt">${cnt}</span></button>`;
  }).join('');
}
const fmt = n => Math.floor(n).toLocaleString(LOCALE);
function render() {
  const h = Math.round(clamp(S.happy, 0, 100));
  $('happyTxt').textContent = `${h}/100`;
  $('happyBar').style.width = h + '%';
  $('happyBar').style.background = h < 30 ? 'linear-gradient(90deg,#d9803a,#e8a24a)' : '';
  $('coinTxt').textContent = fmt(S.coins);
  $('lvTxt').textContent = `Lv. ${S.level}`;
  $('xpBar').style.width = clamp(S.xp / xpNeed(S.level) * 100, 0, 100) + '%';
  const tag = $('nameTag');
  tag.hidden = !S.name; $('nameTxt').textContent = S.name;
  $('nameBtnT').textContent = S.name ? t('nameBtnChange') : t('nameBtn');
  $('nameBtnS').textContent = S.named ? S.name : t('nameBtnSub');
  $('btnCute').classList.toggle('off', S.coins < 10);
  $('soundBtn').classList.toggle('on', S.sound);
  $('soundBtn').innerHTML = `<svg><use href="#${S.sound ? 'i-sound' : 'i-mute'}"/></svg>`;
  dirty = true;
}

/* ---------- fx ---------- */
const stageXY = (cx, cy) => { const r = stage.getBoundingClientRect(); return [cx - r.left, cy - r.top]; };
function petRect() {
  const back = pet.querySelector('.hit-back'), head = pet.querySelector('.hit-head');
  const a = back ? back.getBoundingClientRect() : pet.getBoundingClientRect();
  const b = head ? head.getBoundingClientRect() : a;
  const x = Math.min(a.left, b.left), y = Math.min(a.top, b.top);
  const r = Math.max(a.right, b.right), bt = Math.max(a.bottom, b.bottom);
  return { left: x, top: y, right: r, bottom: bt, width: r - x, height: bt - y, x, y };
}
function headPoint() { const el = pet.querySelector('.hit-head'); const r = (el && el.getBoundingClientRect()) || petRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
function particles(kind, cx, cy, n = 6, spread = 60) {
  const [x, y] = stageXY(cx, cy);
  for (let i = 0; i < n; i++) {
    const e = document.createElement('div');
    e.className = 'pt';
    e.style.left = x + rand(-12, 12) + 'px'; e.style.top = y + rand(-8, 8) + 'px';
    e.style.setProperty('--dx', rand(-spread, spread) + 'px');
    e.style.setProperty('--dy', -rand(30, spread * 1.5) + 'px');
    e.style.setProperty('--rot', rand(-50, 50) + 'deg');
    e.style.setProperty('--t', rand(.8, 1.3) + 's');
    if (kind === 'heart') { e.style.setProperty('--col', pick(['#ff6f91', '#ff8fab', '#f0506e', '#7cc34a'])); e.style.setProperty('--s', rand(14, 24) + 'px'); e.innerHTML = '<svg><use href="#i-heart"/></svg>'; }
    else if (kind === 'leaf') { e.style.setProperty('--col', pick(['#7fb34a', '#5f9a3a', '#9bc95c'])); e.style.setProperty('--s', rand(12, 20) + 'px'); e.innerHTML = '<svg><use href="#i-leaf"/></svg>'; }
    else if (kind === 'coin') { e.style.setProperty('--s', '20px'); e.innerHTML = '<svg><use href="#i-coin"/></svg>'; }
    else { e.classList.add('dot'); e.style.setProperty('--col', kind); e.style.setProperty('--s', rand(4, 8) + 'px'); }
    fx.appendChild(e);
    e.addEventListener('animationend', () => e.remove());
  }
}
function bubble(txt, cx, cy, warn) {
  const [x, y] = stageXY(cx, cy);
  const e = document.createElement('div');
  e.className = 'bub' + (warn ? ' warn' : '');
  e.style.left = clamp(x, 70, stage.clientWidth - 70) + 'px'; e.style.top = Math.max(40, y) + 'px';
  e.innerHTML = (warn ? '' : '<svg class="ic"><use href="#i-heart"/></svg>') + `<span>${txt}</span>`;
  fx.appendChild(e);
  e.addEventListener('animationend', () => e.remove());
}
function confetti(n = 60) {
  const layer = document.createElement('div');
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:95;overflow:hidden';
  for (let i = 0; i < n; i++) {
    const e = document.createElement('div');
    e.className = 'conf';
    e.style.left = rand(0, 100) + '%';
    e.style.setProperty('--col', pick(['#f2c744', '#7cc34a', '#ff6f91', '#5eb2ea', '#c06ae0', '#ff9a3c']));
    e.style.setProperty('--dx', rand(-80, 80) + 'px'); e.style.setProperty('--rot', rand(200, 900) + 'deg');
    e.style.setProperty('--t', rand(1.6, 2.8) + 's'); e.style.animationDelay = rand(0, .5) + 's';
    layer.appendChild(e);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3600);
}
function anim(el, cls, ms) {
  el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), ms);
}
const squish = (big) => anim(petSquish, big ? 'sqbig' : 'sq', big ? 650 : 420);

/* ---------- game logic ---------- */
function addCoins(n, track = true) { S.coins += n; if (track && n > 0) S.st.earned += n; }
function addHappy(n) { S.happy = clamp(S.happy + n, 0, 100); }
let lvQueue = [];
function addXp(n) {
  S.xp += n;
  while (S.xp >= xpNeed(S.level)) {
    S.xp -= xpNeed(S.level); S.level++;
    const coins = 20 + S.level * 5;
    S.snacks.crumb += 2; S.snacks.leaf += 1; if (S.level % 3 === 0) S.snacks.protein += 1;
    addCoins(coins); addHappy(5);
    lvQueue.push({ lv: S.level, coins, protein: S.level % 3 === 0 });
  }
  if (lvQueue.length) setTimeout(showLevelUp, 350);
}
function showLevelUp() {
  if (!lvQueue.length || !$('lvUp').hidden) return;
  const q = lvQueue.pop(); lvQueue = [];
  $('lvUpTxt').innerHTML = t('levelUpTxt', { lv: q.lv, coins: q.coins, protein: q.protein ? t('proteinBonus') : '' });
  $('lvUp').hidden = false; confetti(70); sfx.level(); render(); renderSnacks();
  setPose({ ...pose }, true); anim(petSquish, 'hop', 520);
  pet.classList.add('joy', 'happy'); setTimeout(() => pet.classList.remove('joy', 'happy'), 2200);
  setMood(t('levelMood', { lv: q.lv }), 'joy', 3500);
  clearTimeout(showLevelUp.t); showLevelUp.t = setTimeout(closeLvUp, 4200);
}
function closeLvUp() { $('lvUp').hidden = true; }
$('lvUp').addEventListener('click', closeLvUp);

/* ---------- pose / wander ---------- */
let pose = { dx: 0, dy: 0, rot: 0, s: 1 };
let annoyedUntil = 0, eatingUntil = 0;
const dims = {};
const BASE_ROT = 0;
function layout() {
  const w = stage.clientWidth, h = stage.clientHeight;
  const ph = clamp(h * .68, 148, 275), pw = ph * 512 / 432;
  stage.style.setProperty('--ph', ph + 'px'); stage.style.setProperty('--pw', pw + 'px');
  petPos.style.setProperty('--ph', ph + 'px'); pet.style.setProperty('--pw', pw + 'px'); pet.style.setProperty('--ph', ph + 'px');
  Object.assign(dims, { w, h, pw, ph, mx: Math.max(36, (w - pw * .55) / 2), my: Math.max(24, (h - ph * .6) / 2) });
  setPose(pose, false, true);
}
function setPose(p, fast, instant, unbounded) {
  const mx = unbounded ? dims.w * .85 : dims.mx;
  const my = unbounded ? dims.h * .7 : dims.my;
  pose = { dx: clamp(p.dx, -mx, mx), dy: clamp(p.dy, -my - 8, my + 6), rot: p.rot, s: p.s };
  petPos.classList.toggle('fast', !!fast && fast !== 'dart');
  petPos.classList.toggle('dart', fast === 'dart');
  if (instant) { petPos.style.transition = petRot.style.transition = 'none'; }
  petPos.style.transform = `translate(${pose.dx}px,${pose.dy + 8}px) scale(${pose.s})`;
  petRot.style.transform = `rotate(${pose.rot + BASE_ROT}deg)`;
  if (instant) { void petPos.offsetWidth; petPos.style.transition = petRot.style.transition = ''; }
}
function walkFor(ms) { pet.classList.add('walk'); clearTimeout(walkFor.t); walkFor.t = setTimeout(() => pet.classList.remove('walk', 'scurry'), ms); }
function wander() {
  const now = performance.now();
  if (scene === 'idle' && now > annoyedUntil && now > eatingUntil && !drag && !feedBusy) {
    const kind = Math.random();
    const ndx = clamp(pose.dx + rand(-70, 70), -dims.mx * .55, dims.mx * .55);
    const ndy = clamp(pose.dy + rand(-28, 28), -dims.my * .45, dims.my * .45);
    let rot = Math.atan2(ndy - pose.dy, ndx - pose.dx) * 180 / Math.PI - 35;
    while (rot > 180) rot -= 360;
    while (rot < -180) rot += 360;
    rot = clamp(rot, -28, 28);
    const next = { dx: ndx, dy: ndy, rot, s: 1 };
    if (kind < 0.16) {
      setPose({ dx: pose.dx, dy: pose.dy, rot: clamp(pose.rot + rand(-16, 16), -28, 28), s: 1 }, false);
      const g = $('viewClose'); if (g) anim(g, 'tw', 450);
    } else if (kind < 0.28) {
      pet.classList.add('shiver');
      clearTimeout(wander.shivT);
      wander.shivT = setTimeout(() => pet.classList.remove('shiver'), 500);
    } else if (kind < 0.40) {
      const g = $('viewClose'); if (g) anim(g, 'tw', 500);
    } else if (kind < 0.52 && S.happy >= 72) {
      wiggle(900); happyFace(900); pet.classList.add('joy');
      clearTimeout(wander.joyT);
      wander.joyT = setTimeout(() => pet.classList.remove('joy', 'wiggle'), 900);
    } else if (kind < 0.82) {
      setPose(next, false);
      walkFor(2400);
    } else {
      pet.classList.add('scurry');
      setPose(next, 'dart');
      clearTimeout(wander.dartT);
      wander.dartT = setTimeout(() => pet.classList.remove('scurry', 'walk'), 320);
    }
  }
  setTimeout(wander, rand(2200, 5200));
}

/* ---------- flip / flee / idle ---------- */
let scene = 'idle';
let sceneT = [];
let lastInteract = performance.now();
let nextIdleAt = lastInteract + rand(8000, 12000);
let fleeDir = { x: 1, y: -1 };
const later = (ms, fn) => { const t = setTimeout(fn, ms); sceneT.push(t); return t; };
const clearSceneT = () => { sceneT.forEach(clearTimeout); sceneT = []; };
function touchClock() {
  lastInteract = performance.now();
  nextIdleAt = lastInteract + rand(8000, 12000);
}
function hidePeek() {
  const m = $('peekMini');
  if (m) { m.classList.remove('show'); m.style.opacity = ''; m.style.left = ''; m.style.top = ''; }
}
function showPeek(dir) {
  const m = $('peekMini'); if (!m) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  const left = dir.x < 0 ? 18 : w - 18;
  const top = clamp(h * (dir.y < 0 ? .18 : .78), 28, h - 28);
  m.style.left = left + 'px'; m.style.top = top + 'px';
  m.classList.add('show');
}
function cancelScene(toCenter) {
  clearSceneT(); hidePeek();
  scene = 'idle';
  pet.classList.remove('topdown', 'flipped', 'tumbling', 'righting', 'fleeing', 'gone', 'scurry', 'walk', 'annoyed', 'shiver', 'petting', 'head', 'back');
  if (toCenter) setPose({ dx: 0, dy: 0, rot: 0, s: 1 }, true);
  annoyedUntil = 0;
  relaxHead();
  touchClock();
}
function startFlipFlee(reason, cx, cy) {
  if (scene !== 'idle') return;
  touchClock();
  nextIdleAt = performance.now() + 20000;
  scene = 'flipped';
  annoyedUntil = performance.now() + 7000;
  irr = 0; streakMs = 0; warned = false; longWarned = false; combo = 0;
  if (drag) drag.acc = 0;
  if (reason !== 'idle') addHappy(-4);
  clearTimeout(wander.dartT); clearTimeout(walkFor.t); clearTimeout(wander.shivT); clearTimeout(wander.joyT);
  pet.classList.remove('happy', 'wiggle', 'walk', 'scurry', 'joy', 'eating', 'petting', 'shiver', 'head', 'back');
  lean(0, 0);
  const r = petRect();
  const x = cx ?? (r.left + r.width / 2);
  if (reason === 'fast') {
    bubble(t('tooFastBub'), x, r.top + 30, true);
    setMood(t('tooFastMood'), 'angry', 4200, true);
  } else if (reason === 'long') {
    bubble(t('enoughBub'), x, r.top + 30, true);
    setMood(t('enoughMood'), 'angry', 4200, true);
  } else {
    bubble(t('oopsBub'), x, r.top + 30, true);
    setMood(t('idleFlipMood'), 'meh', 4200, true);
  }
  sfx.annoy();
  pet.classList.add('topdown', 'tumbling');
  if (reason !== 'idle') pet.classList.add('annoyed');
  later(350, () => {
    pet.classList.remove('tumbling');
    pet.classList.add('flipped');
    bubble(t('wiggleBub'), x, r.top + 20, true);
  });
  later(1400, () => {
    scene = 'righting';
    pet.classList.remove('flipped');
    pet.classList.add('righting');
    bubble(t('flipWhoosh'), x, r.top + 24);
    sfx.tap();
  });
  later(1800, () => {
    scene = 'fleeing';
    pet.classList.remove('righting');
    pet.classList.add('scurry', 'walk', 'fleeing');
    bubble(reason === 'idle' ? t('hideBub') : t('fleeBub'), x, r.top + 24, reason !== 'idle');
    const awayX = (cx != null && cx < r.left + r.width / 2) ? 1 : -1;
    const awayY = pick([-1, 1]);
    fleeDir = { x: awayX, y: awayY };
    setPose({ dx: awayX * dims.w * .7, dy: awayY * dims.h * .45, rot: awayX * rand(20, 40), s: .42 }, 'dart', false, true);
  });
  later(2450, () => {
    scene = 'gone';
    pet.classList.add('gone');
  });
  later(3200, () => {
    scene = 'peek';
    showPeek(fleeDir);
    const m = $('peekMini');
    if (m) {
      const pr = m.getBoundingClientRect();
      bubble(t('stillThereBub'), pr.left + pr.width / 2, pr.top);
    }
    setMood(t('peekMood'), 'meh', 2000);
  });
  later(4400, () => {
    hidePeek();
    scene = 'returning';
    pet.classList.remove('gone');
    pet.classList.add('scurry', 'walk', 'topdown');
    setPose({ dx: rand(-40, 40), dy: rand(-18, 18), rot: 0, s: 1 }, false);
  });
  later(5300, () => {
    pet.classList.remove('scurry', 'walk', 'topdown', 'fleeing', 'tumbling', 'righting', 'flipped', 'annoyed', 'gone');
    scene = 'idle';
    annoyedUntil = 0;
    setMood(reason === 'idle' ? t('backIdleMood') : t('backFleeMood'), 'happy', 2600);
    touchClock();
    render();
  });
  render();
}
function holdScene(phase) {
  clearSceneT(); hidePeek();
  fx.querySelectorAll('.bub').forEach(e => e.remove());
  pet.classList.remove('topdown', 'flipped', 'tumbling', 'righting', 'fleeing', 'gone', 'scurry', 'walk', 'petting', 'wiggle', 'happy', 'shiver', 'head', 'back', 'joy', 'annoyed', 'hold-flip', 'hold-right');
  layout();
  const r = () => petRect();
  if (phase === 'flipped') {
    scene = 'flipped';
    pet.classList.add('topdown', 'flipped', 'hold-flip');
    setPose({ dx: 0, dy: 0, rot: 0, s: 1 }, true, true);
    setMood(t('flippedMood'), 'angry', 8000, true);
    bubble(t('wiggleBub'), r().left + r().width / 2, r().top + 20, true);
  } else if (phase === 'righting') {
    scene = 'righting';
    pet.classList.add('topdown', 'righting', 'hold-right');
    setPose({ dx: 0, dy: 4, rot: 0, s: 1 }, true, true);
    setMood(t('rightedMood'), 'meh', 8000);
    bubble(t('flipWhoosh'), r().left + r().width / 2, r().top + 24);
  } else if (phase === 'fleeing') {
    scene = 'fleeing';
    pet.classList.add('topdown', 'scurry', 'walk', 'fleeing');
    setPose({ dx: dims.mx * .85, dy: -dims.my * .55, rot: 32, s: .42 }, true, true, true);
    setMood(t('fleeMood'), 'angry', 8000, true);
    bubble(t('fleeBub'), r().left + r().width / 2, r().top + 20, true);
  } else if (phase === 'petting') {
    scene = 'idle';
    pet.classList.add('petting', 'wiggle', 'happy', 'head');
    setPose({ dx: 0, dy: 0, rot: 0, s: 1 }, true, true);
    const r = pet.getBoundingClientRect();
    aimHead(r.left + r.width * .85, r.top + r.height * .55);
    setMood(t('antMood'), 'joy', 8000);
  } else if (phase === 'walk') {
    scene = 'idle';
    pet.classList.add('walk');
    setPose({ dx: 28, dy: 6, rot: 8, s: 1 }, true, true);
    setMood(t('walkMood'), 'happy', 8000);
  } else {
    scene = 'idle';
    relaxHead();
    setPose({ dx: 0, dy: 0, rot: 0, s: 1 }, true, true);
    setMood(t('moodGood'), 'happy', 8000);
  }
}

/* ---------- petting ---------- */
let drag = null, irr = 0, combo = 0, lastStroke = 0, pendingVal = 0, lastBub = 0, lastHeart = 0, streakMs = 0, lastMoveT = 0, warned = false, longWarned = false;
let calmT, tapT = 0;
const hitEl = (x, y) => document.elementFromPoint(x, y);
const overPet = (x, y) => { const e = hitEl(x, y); return !!(e && e.closest && e.closest('#pet')); };
const isHead = el => !!(el && el.classList && el.classList.contains('hit-head'));


function happyFace(ms = 700) { pet.classList.add('happy'); clearTimeout(happyFace.t); happyFace.t = setTimeout(() => pet.classList.remove('happy'), ms); }
function wiggle(ms = 500) { pet.classList.add('wiggle'); clearTimeout(wiggle.t); wiggle.t = setTimeout(() => pet.classList.remove('wiggle'), ms); }
function aimHead(cx, cy) {
  const r = pet.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const hx = r.left + r.width * .62, hy = r.top + r.height * .7;
  const turn = clamp((cx - hx) / r.width * 28, -14, 14);
  const nod = clamp((cy - hy) / r.height * 18, -7, 7);
  pet.style.setProperty('--head-turn', turn.toFixed(1) + 'deg');
  pet.style.setProperty('--head-nod', nod.toFixed(1) + 'px');
}
function relaxHead() {
  pet.style.setProperty('--head-turn', '0deg');
  pet.style.setProperty('--head-nod', '0px');
}

stage.addEventListener('pointerdown', e => {
  if (e.target.closest('.sound')) return;
  hintEl.classList.add('hide');
  touchClock();
  const t = hitEl(e.clientX, e.clientY);
  const on = !!(t && t.closest && t.closest('#pet'));
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), on, acc: 0, ema: 0 };
  try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  if (!on) return;
  const now = performance.now();
  if (scene !== 'idle' || now < annoyedUntil) { bubble(t('bangBub'), e.clientX, petRect().top + 20, true); setMood(scene === 'idle' ? t('sulkMood') : t('busyMood'), scene === 'idle' ? 'angry' : 'meh', 1500, true); return; }
  if (now - tapT < 350) return; tapT = now;
  const head = isHead(t);
  pet.classList.add('petting'); pet.classList.toggle('head', head); pet.classList.toggle('back', !head);
  aimHead(e.clientX, e.clientY);
  squish(false); wiggle(700); happyFace(head ? 1100 : 700); sfx.tap();
  if (head) {
    particles('heart', e.clientX, e.clientY - 10, 6, 50);
    setMood(pick(headMsgs()), 'joy', 1800); addHappy(1.2); addXp(2);
    bubble(t('headPetBub'), e.clientX, petRect().top + 30);
    anim(petSquish, 'hop', 520);
  } else {
    particles('leaf', e.clientX, e.clientY - 10, 4, 45);
    setMood(pick(backMsgs()), 'happy', 1800); addHappy(.6); addXp(1);
    bubble(t('backPetBub'), e.clientX, petRect().top + 30);
  }
  render();
});
stage.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const now = performance.now(), dx = e.clientX - drag.x, dy = e.clientY - drag.y, d = Math.hypot(dx, dy), dt = Math.max(1, now - drag.t);
  drag.x = e.clientX; drag.y = e.clientY; drag.t = now;
  if (d < .5) return;
  if (!overPet(e.clientX, e.clientY)) { lean(0, 0); return; }
  if (scene !== 'idle' || now < annoyedUntil) return;
  pet.classList.add('petting');
  pet.classList.toggle('shiver', drag.ema > 1.45);
  aimHead(e.clientX, e.clientY);
  // gap > 1.5s resets the "long petting" streak
  if (now - lastMoveT > 1500) { streakMs = 0; longWarned = false; }
  streakMs += Math.min(dt, 200); lastMoveT = now;
  drag.ema = drag.ema * .7 + (d / dt) * .3;
  const r = petRect(); lean(clamp((e.clientX - (r.left + r.width / 2)) * .07, -9, 9), clamp((e.clientY - (r.top + r.height / 2)) * .07, -9, 9));
  wiggle(450); happyFace(650);
  drag.acc += d; S.st.strokes += 0;
  while (drag.acc >= 140) { drag.acc -= 140; stroke(e, isHead(hitEl(e.clientX, e.clientY))); }
  // too fast / too long = irritation
  if (drag.ema > 1.9) irr += d * .0012; else irr = Math.max(0, irr - d * .0004);
  if (streakMs > 18000 && !longWarned) { longWarned = true; setMood(t('tickleMood'), 'meh', 2500); bubble(t('restBub'), e.clientX, petRect().top + 30, true); }
  if (irr > .55 && !warned) { warned = true; setMood(t('slowMood'), 'meh', 2200); bubble(t('slowBub'), e.clientX, petRect().top + 30, true); }
  if (irr >= 1) annoy('fast', e.clientX, e.clientY);
  else if (streakMs > 28000) annoy('long', e.clientX, e.clientY);
});
const endDrag = e => {
  if (!drag || (e && e.pointerId !== drag.id)) return;
  drag = null; lean(0, 0);
  clearTimeout(calmT); calmT = setTimeout(() => { pet.classList.remove('wiggle', 'happy', 'petting', 'head', 'back', 'shiver'); relaxHead(); }, 500);
};
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);
function lean(x, y) { petLean.style.transform = `translate(${x}px,${y}px) rotate(${x * .35}deg)`; }

function stroke(e, head) {
  const now = performance.now();
  combo = now - lastStroke < 1400 ? combo + 1 : 1; lastStroke = now;
  const val = 1 + (combo >= 6 ? 1 : 0) + (combo >= 14 ? 1 : 0) + (head ? 1 : 0);
  pendingVal += val;
  S.st.strokes++;
  addHappy(.7); addXp(val);
  if (S.st.strokes % 5 === 0) { addCoins(1); particles('coin', e.clientX, e.clientY - 20, 1, 30); sfx.coin(); }
  if (now - lastHeart > 160) { lastHeart = now; particles(head ? 'heart' : pick(['heart', 'heart', 'leaf']), e.clientX, e.clientY - 12, 2, 55); sfx.pet(); if (Math.random() < .4) squish(false); }
  if (now - lastBub > 650) { bubble(t('petBub', { n: pendingVal }), e.clientX + rand(-30, 30), petRect().top + rand(25, 55)); pendingVal = 0; lastBub = now; }
  if (combo === 6) setMood(t('combo6'), 'joy', 2200);
  else if (combo === 14) setMood(t('combo14'), 'joy', 2200);
  else if (now > (tempMood ? tempMood.until : 0)) setMood(pick([t('moodGood'), t('moodGood'), t('antTickle'), t('petBest')]), 'happy', 1800);
  render();
}

function annoy(reason, cx, cy) { startFlipFlee(reason, cx, cy); }
setInterval(() => {
  const now = performance.now();
  if (scene === 'idle' && pet.classList.contains('annoyed') && now >= annoyedUntil) {
    pet.classList.remove('annoyed', 'walk');
    setMood(t('backFleeMood'), 'happy', 2600);
    setPose({ dx: 0, dy: 0, rot: 0, s: 1 }, false);
  }
}, 250);

/* ---------- feeding ---------- */
let feedBusy = 0;
function feed(id, from) {
  touchClock();
  const s = SNACKS.find(x => x.id === id);
  if (!s) return;
  if (!s.inf && S.snacks[id] <= 0) {
    if (S.coins < s.price) { sfx.no(); toast(t('snackGone', { name: snackName(s), price: s.price })); const c = document.querySelector(`.snk[data-id="${id}"]`); c && anim(c, 'shake', 400); return; }
    S.coins -= s.price; S.snacks[id] += 1; sfx.buy(); toast(t('snackBought', { name: snackName(s), price: s.price }));
  }
  if (!s.inf) S.snacks[id]--;
  renderSnacks(); render();
  const card = document.querySelector(`.snk[data-id="${id}"]`);
  let sx, sy;
  if (from) { sx = from.x; sy = from.y; } else { const r = card.getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top + r.height / 2; }
  const [hx, hy] = headPoint();
  const fl = document.createElement('div');
  fl.style.cssText = 'position:fixed;left:0;top:0;width:44px;height:36px;margin:-18px 0 0 -22px;z-index:75;pointer-events:none';
  fl.innerHTML = `<svg style="width:100%;height:100%"><use href="#${s.sym}"/></svg>`;
  document.body.appendChild(fl);
  feedBusy++;
  const a = fl.animate([
    { transform: `translate(${sx}px,${sy}px) scale(1)` },
    { transform: `translate(${(sx + hx) / 2}px,${Math.min(sy, hy) - 50}px) scale(1.15)`, offset: .5 },
    { transform: `translate(${hx}px,${hy}px) scale(.6)` },
  ], { duration: 480, easing: 'ease-in', fill: 'forwards' });
  if (from) setPose({ dx: pose.dx + clamp((from.x - (petRect().left + petRect().width / 2)) * .25, -30, 30), dy: pose.dy, rot: pose.rot, s: 1 }, true);
  a.onfinish = () => { fl.remove(); feedBusy--; eat(s); };
}
function eat(s) {
  const now = performance.now();
  cancelScene(false);
  annoyedUntil = 0; pet.classList.remove('annoyed', 'scurry');
  touchClock();
  eatingUntil = now + 1500;
  pet.classList.add('eating'); clearTimeout(eat.t); eat.t = setTimeout(() => { pet.classList.remove('eating'); pet.classList.add('happy'); setTimeout(() => pet.classList.remove('happy'), 900); }, 1500);
  const full = S.happy >= 99;
  addHappy(s.happy); addXp(s.xp); S.st.fed++;
  const [hx, hy] = headPoint();
  particles(s.col, hx, hy, 9, 45); particles('heart', hx, hy - 10, 3, 40);
  bubble(t('yumBub', { xp: s.xp }), hx, petRect().top + 40);
  setMood(full ? t('fullMood') : snackEat(s), 'joy', 2800);
  sfx.chomp(); setTimeout(sfx.chomp, 250); setTimeout(sfx.chomp, 500);
  squish(false); render();
}
let sd = null;
const snackRow = $('snackRow');
snackRow.addEventListener('pointerdown', e => {
  const card = e.target.closest('.snk'); if (!card) return;
  sd = { card, id: card.dataset.id, x: e.clientX, y: e.clientY, drag: false, pid: e.pointerId };
  try { card.setPointerCapture(e.pointerId); } catch (err) {}
});
snackRow.addEventListener('pointermove', e => {
  if (!sd || e.pointerId !== sd.pid) return;
  const s = SNACKS.find(x => x.id === sd.id);
  const g = $('ghost');
  if (!sd.drag && Math.hypot(e.clientX - sd.x, e.clientY - sd.y) > 10 && (s.inf || S.snacks[s.id] > 0)) {
    sd.drag = true; g.innerHTML = `<svg><use href="#${s.sym}"/></svg>`; g.hidden = false; sd.card.classList.add('drag'); hintEl.classList.add('hide');
  }
  if (sd.drag) { g.style.transform = `translate(${e.clientX}px,${e.clientY - 34}px)`; }
});
const endSnack = e => {
  if (!sd || e.pointerId !== sd.pid) return;
  const was = sd; sd = null; $('ghost').hidden = true; was.card.classList.remove('drag');
  if (e.type === 'pointercancel') return;
  if (was.drag) {
    const r = petRect(), x = e.clientX, y = e.clientY - 34;
    const inside = x > r.left - 10 && x < r.right + 10 && y > r.top - 10 && y < r.bottom + 10;
    if (inside) feed(was.id, { x, y }); else toast(t('dropHint'));
  } else feed(was.id);
};
snackRow.addEventListener('pointerup', endSnack);
snackRow.addEventListener('pointercancel', endSnack);

/* ---------- buttons ---------- */
let cuteLock = 0;
$('btnCute').addEventListener('click', () => {
  const now = performance.now();
  if (now < cuteLock) return;
  if (S.coins < 10) { sfx.no(); toast(t('needCoinsCute')); anim($('btnCute'), 'shake', 400); return; }
  cuteLock = now + 1300;
  S.coins -= 10; addHappy(10); addXp(3);
  const r = petRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  particles('heart', cx, cy, 16, 100); squish(true); happyFace(1800); wiggle(1200); pet.classList.add('joy'); setTimeout(() => pet.classList.remove('joy'), 1500);
  bubble(t('cuteBub'), cx, r.top + 35);
  setMood(pick([t('cuteMood1'), t('cuteMood2')]), 'joy', 2800);
  sfx.pet(); setTimeout(sfx.pet, 120); setTimeout(sfx.coin, 260);
  cancelScene(false);
  annoyedUntil = 0; pet.classList.remove('annoyed', 'scurry');
  pet.classList.add('petting', 'wiggle');
  hintEl.classList.add('hide'); touchClock(); render();
});
$('btnPet').addEventListener('click', () => {
  hintEl.classList.remove('hide'); hintEl.textContent = t('hint');
  setTimeout(() => hintEl.classList.add('hide'), 4000);
  setMood(t('petModeMood'), 'happy', 2200); wiggle(800); pet.classList.add('petting'); setTimeout(() => pet.classList.remove('petting'), 800); sfx.tap(); touchClock();
});
$('coinPlus').addEventListener('click', () => {
  const now = Date.now(), left = Math.ceil((S.lastFree + 60000 - now) / 1000);
  if (left > 0) { sfx.no(); toast(t('freeCoinWait', { n: left })); return; }
  S.lastFree = now; addCoins(5); sfx.coin();
  const r = $('coinPlus').getBoundingClientRect();
  toast(t('freeCoinGot')); render();
  const [x, y] = [stage.getBoundingClientRect().left + 40, stage.getBoundingClientRect().top + 30];
  particles('coin', x + 140, y, 5, 40);
});
$('ratingBtn').addEventListener('click', () => toast(t('ratingToast')));
$('soundBtn').addEventListener('click', () => { S.sound = !S.sound; render(); if (S.sound) { sfx.coin(); toast(t('soundOn')); } else toast(t('soundOff')); });

/* sheets */
let sheetFn = null;
function openSheet(html, fn) {
  $('sheet').innerHTML = html; sheetFn = fn; $('sheetWrap').hidden = false;
  const inp = $('sheet').querySelector('input'); if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 80);
}
function closeSheet() { $('sheetWrap').hidden = true; sheetFn = null; }
$('sheetWrap').addEventListener('click', e => {
  if (e.target === $('sheetWrap')) { closeSheet(); return; }
  const b = e.target.closest('[data-act]'); if (b && sheetFn) sheetFn(b.dataset.act);
});

$('btnName').addEventListener('click', () => {
  openSheet(`<h3>${S.name ? t('nameTitleChange') : t('nameTitleNew')}</h3><p>${S.named ? t('nameIntroChange') : t('nameIntroNew')}</p>
    <input id="nameInp" maxlength="8" placeholder="${t('namePlaceholder')}" value="${S.name.replace(/"/g, '')}" autocomplete="off">
    <div class="btns"><button data-act="cancel">${t('cancel')}</button><button class="ok" data-act="ok">${t('confirmName')}</button></div>`, act => {
    if (act === 'cancel') return closeSheet();
    const v = $('nameInp').value.trim().replace(/[<>&"]/g, '').slice(0, 8);
    if (!v) { toast(t('needName')); return; }
    closeSheet(); S.name = v;
    const r = petRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (!S.named) {
      S.named = true; addHappy(15); addXp(30); addCoins(10);
      particles('heart', cx, cy, 26, 120); squish(true); anim(petSquish, 'hop', 520); happyFace(2500); pet.classList.add('joy'); setTimeout(() => pet.classList.remove('joy'), 2500);
      bubble(t('nameLoveBub', { name: v }), cx, r.top + 30);
      const subj = LANG === 'ko' ? josa(v, '이', '가') : v;
      const quoted = LANG === 'ko' ? josa(v, '이', '라') : v;
      setMood(t('nameLoveMood', { name: subj }), 'joy', 4000);
      toast(t('nameLoveToast', { name: quoted }), 3200); sfx.level();
    } else {
      const as = LANG === 'ko' ? josa(v, '이', '로') : v;
      setMood(t('nameChangeMood', { name: as }), 'happy', 2500); particles('heart', cx, cy, 8, 70); toast(t('nameChangeToast', { name: v }));
    }
    render();
  });
});

$('swatches').addEventListener('click', e => {
  const b = e.target.closest('.sw'); if (!b) return;
  const i = +b.dataset.i, c = COLORS[i], cn = colorName(c);
  if (S.owned.includes(i)) {
    if (S.color === i) { toast(t('colorAlready', { name: cn })); return; }
    S.color = i; applyColor(); renderSwatches(); anim(petSquish, 'hop', 520); sfx.tap(); touchClock();
    setMood(t('colorNice', { name: cn }), 'joy', 2200); render(); return;
  }
  const need = c.price - S.coins;
  if (need > 0) {
    sfx.no();
    openSheet(`<h3>${t('colorLockedTitle', { name: cn })}</h3><p>${t('colorNeed', { price: c.price, need })}</p><div class="btns"><button class="ok" data-act="cancel">${t('gotIt')}</button></div>`, closeSheet);
    return;
  }
  openSheet(`<h3>${t('buyColorTitle', { name: cn })}</h3><p>${t('buyColorBody', { price: c.price })}</p><div class="btns"><button data-act="cancel">${t('cancel')}</button><button class="ok" data-act="buy">${t('buy')}</button></div>`, act => {
    if (act === 'cancel') return closeSheet();
    if (S.coins < c.price) return closeSheet();
    S.coins -= c.price; S.owned.push(i); S.color = i; closeSheet(); applyColor(); renderSwatches(); render();
    confetti(40); sfx.buy(); squish(true); toast(t('colorGot', { name: cn })); setMood(t('newClothes'), 'joy', 3000);
  });
});

$('btnHome').addEventListener('click', () => {
  cancelScene(true); irr = 0; annoyedUntil = 0; pet.classList.remove('annoyed', 'scurry');
  $('swatches').scrollTo({ left: 0, behavior: 'smooth' }); closeLvUp();
  showStats();
});
function showStats() {
  openSheet(`<h3>${S.name ? t('statsTitle', { name: S.name }) : t('statsTitleAnon')}</h3>
    <div class="grid"><div>${t('statHappy')}<b>${Math.round(S.happy)}/100</b></div><div>${t('statLevel')}<b>Lv. ${S.level}</b></div>
    <div>${t('statStrokes')}<b>${fmt(S.st.strokes)}</b></div><div>${t('statFed')}<b>${fmt(S.st.fed)}</b></div>
    <div>${t('statEarned')}<b>🪙 ${fmt(S.st.earned)}</b></div><div>${t('statNext')}<b>${Math.max(0, xpNeed(S.level) - Math.floor(S.xp))} XP</b></div></div>
    <div class="btns col"><div class="btns"><button data-act="sound">${S.sound ? t('soundOffBtn') : t('soundOnBtn')}</button><button class="ok" data-act="close">${t('close')}</button></div>
    <button data-act="reset" style="flex:none;height:40px;font-size:13px;color:#8a3a20">${t('restart')}</button></div>`, act => {
    if (act === 'close') return closeSheet();
    if (act === 'sound') { S.sound = !S.sound; render(); if (S.sound) sfx.coin(); return showStats(); }
    if (act === 'reset') {
      openSheet(`<h3>${t('restartTitle')}</h3><p>${t('restartBody')}</p><div class="btns"><button data-act="cancel">${t('cancel')}</button><button class="danger" data-act="yes">${t('reset')}</button></div>`, a2 => {
        if (a2 === 'yes') { try { localStorage.removeItem(KEY); } catch (e) {} S = defaults(); cancelScene(true); closeSheet(); applyColor(); renderSwatches(); renderSnacks(); render(); toast(t('freshStart')); }
        else showStats();
      });
    }
  });
}

/* ---------- ambience ---------- */
function buildLeaves() {
  const L = [[5, 9, 46, -25], [78, 17, 36, 32], [2, 52, 36, 12], [88, 50, 44, -38], [68, 90, 30, 70], [20, 89, 28, -60], [44, 4, 22, 140], [92, 82, 30, 20]];
  const cols = ['#7aa84f', '#5f9238', '#8fba58'];
  $('leaves').innerHTML = L.map((l, i) => `<svg class="lf" style="left:${l[0]}%;top:${l[1]}%;width:${l[2]}px;height:${l[2]}px;transform:rotate(${l[3]}deg)" viewBox="0 0 40 40"><path d="M36 4C16 4 5 14 5 27c0 3 .8 5.500 2 8 1-8 6-15 16-19C16 23 13 29 14 36c15-2 24-14 22-32z" fill="${cols[i % 3]}"/><path d="M8 34C16 24 24 16 33 8" stroke="#3f6a26" stroke-width="1.400" fill="none" opacity=".55"/></svg>`).join('')
    + Array.from({ length: 16 }, () => `<i class="dot" style="left:${rand(2, 98)}%;top:${rand(4, 96)}%;width:${rand(2, 5)}px;height:${rand(2, 5)}px"></i>`).join('');
}

/* ---------- loops ---------- */
setInterval(() => {
  S.happy = clamp(S.happy - 1 / 18, 0, 100);
  irr = Math.max(0, irr - .25); if (irr < .3) warned = false;
  const left = Math.ceil((S.lastFree + 60000 - Date.now()) / 1000), p = $('coinPlus');
  if (left > 0) { p.classList.add('cool'); p.textContent = left; } else { p.classList.remove('cool'); p.textContent = '+'; }
  refreshMood(); render();
}, 1000);
setInterval(() => { if (dirty) save(); }, 2500);
setInterval(() => {
  if (scene !== 'idle' || drag || feedBusy) return;
  if (Math.random() < .55) { const g = $('viewClose'); if (g) anim(g, 'tw', 420); }
}, 2300);
setInterval(() => {
  if (scene !== 'idle') return;
  if (document.hidden) return;
  if (feedBusy || drag) return;
  if (!$('lvUp').hidden || !$('sheetWrap').hidden) return;
  if (performance.now() >= nextIdleAt) startFlipFlee('idle');
}, 400);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
addEventListener('pagehide', save);
addEventListener('resize', layout);
document.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- boot ---------- */
buildLeaves(); applyColor(); renderSwatches(); renderSnacks(); layout(); render(); refreshMood();
setTimeout(wander, 3000);
setTimeout(() => hintEl.classList.add('hide'), 9000);
window.__roach = {
  get state() { return S; },
  get pose() { return pose; },
  get scene() { return scene; },
  get lang() { return LANG; },
  t,
  flip: (reason) => startFlipFlee(reason || 'idle'),
  hold: (phase) => holdScene(phase || 'normal'),
  aim: (x, y) => aimHead(x, y),
  relaxHead,
  touchClock,
};
})();
