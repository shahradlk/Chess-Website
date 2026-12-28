// learn-F.js : Indian defences and Catalan
LEARN.push({
  id: 'nimzo-indian', group: 'indian', level: 2,
  name: { fa: 'دفاع نیمتسو-هندی', en: 'Nimzo-Indian Defense' },
  tagline: { fa: 'فیل سیاه روی اسب c3 را به بند می‌کشد و بر خانه e4 فشار می‌آورد.', en: 'Black pins the c3 knight and fights for the e4 square.' },
  style: { fa: 'انعطاف‌پذیر و موضعی', en: 'Flexible and positional' },
  moves: 'd4 Nf6 c4 e6 Nc3 Bb4',
  intro: [
    { fa: 'در این دفاع سیاه به‌جای اینکه مرکز را با پیاده بگیرد، با مهره‌ها آن را کنترل می‌کند. فیل b4 اسب c3 را که مراقب e4 است به بند می‌کشد.', en: 'Instead of grabbing the centre with pawns, Black controls it with pieces. The bishop on b4 pins the c3 knight, which is the guard of the e4 square.' },
    { fa: 'سفید معمولاً باید تصمیم بگیرد: پیاده‌های مرکزی بسازد، یا برای جلوگیری از پیاده‌های دوبل، با وزیر یا پیادهٔ a به مسئله پاسخ دهد. هر انتخاب یک ساختار متفاوت می‌دهد.', en: 'White must decide how to answer the pin: build a broad pawn centre, or avoid doubled pawns with a queen move or a3. Each choice leads to a different structure.' },
    { fa: 'این دفاع برای بازیکنانی مناسب است که ساختارهای پیاده و بازی با مهره‌های فعال را دوست دارند و دنبال یک دفاع سالم در برابر 1.d4 هستند.', en: 'It suits players who enjoy pawn structures and active piece play, and want a sound answer to 1.d4.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 e6 Nc3 Bb4', title: { fa: 'گره روی اسب', en: 'The pin' }, text: { fa: 'فیل b4 اسب c3 را زیر فشار می‌گذارد. اگر اسب حرکت کند، کنترل e4 ضعیف می‌شود. سیاه قصد دارد با ...O-O و ...d5 یا ...c5 مرکز را به چالش بکشد.', en: 'The bishop on b4 pressures the c3 knight. If the knight moves, White loses control of e4. Black plans ...O-O and then ...d5 or ...c5 to challenge the centre.' }, arrows: ['b4c3:r', 'f6e4'], marks: ['e4', 'c3:r'] },
    { moves: 'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6', title: { fa: 'ساختار روبینشتاین', en: 'Rubinstein structure' }, text: { fa: 'سفید با e3 مهره‌ها را آرام و سالم بیرون می‌آورد. سیاه با ...d5 و ...c5 به مرکز ضربه می‌زند. بعد از ...Nc6 هر دو طرف بازی متوازنی دارند و پیاده‌های سفید روی c و d هدف می‌شوند.', en: 'White plays e3 and develops calmly. Black strikes the centre with ...d5 and ...c5. After ...Nc6 the position is balanced, and the white c and d pawns become targets.' }, arrows: ['d3h7', 'c5d4:y', 'c6d4:y'], marks: ['d4'] },
    { moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7', title: { fa: 'کلاسیک با Qc2', en: 'Classical with Qc2' }, text: { fa: 'وزیر روی c2 جلوی پیاده‌های دوبل را می‌گیرد. سیاه در عوض زوج فیل را به سفید می‌دهد و با ...b6 و ...Bb7 خانه e4 را زیر نظر می‌گیرد.', en: 'The queen on c2 means White can recapture without doubling pawns. Black gives up the bishop pair in exchange and uses ...b6 and ...Bb7 to watch e4.' }, arrows: ['b7e4', 'g5f6:r'], marks: ['e4'] },
    { moves: 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6', title: { fa: 'سامیش', en: 'Sämisch' }, text: { fa: 'سفید بی‌درنگ زوج فیل را می‌گیرد و می‌پذیرد پیاده‌هایش روی c دوبل شوند. سیاه به همین ضعف روی c3 و c4 حمله می‌کند و پیاده‌های سفید را هدف می‌گیرد.', en: 'White grabs the bishop pair at once and accepts doubled c-pawns. Black aims at that weakness, targeting the pawns on c3 and c4.' }, arrows: ['c5d4:y', 'b4c3:r'], marks: ['c3:r', 'c4:r'] },
    { moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 Bxc3+ bxc3 d6 e3 e5', title: { fa: 'لنینگراد', en: 'Leningrad' }, text: { fa: 'سفید به‌جای هر چیز دیگر اسب f6 را با فیل g5 زیر فشار می‌گذارد. سیاه پس از ...h6 با ...c5 جواب می‌دهد و بازی به ساختاری تند و باز می‌رسد.', en: 'White pressures the f6 knight with Bg5 straight away. Black asks the bishop a question with ...h6 and counters with ...c5, leading to sharp, open play.' }, arrows: ['g5f6:r', 'e6e5:y'], marks: ['f6'] }
  ],
  plans: {
    white: [
      { fa: 'با e3 و Bd3 و Nf3 مهره‌ها را سالم بیرون بیاورید و قلعه بروید، سپس به پیاده‌های c و d سیاه فشار بیاورید.', en: 'Develop with e3, Bd3 and Nf3, castle, then put pressure on Black\'s c- and d-pawns.' },
      { fa: 'اگر فیل سیاه روی c3 مبادله شد، زوج فیل و مرکز قوی را مزیت اصلی خود کنید.', en: 'When Black takes on c3, use the bishop pair and a strong centre as your main assets.' },
      { fa: 'خانه e4 را با Qc2 یا f3 محکم کنید تا اسب سیاه آنجا جا نگیرد.', en: 'Secure e4 with Qc2 or f3 so a black knight cannot settle there.' }
    ],
    black: [
      { fa: 'برای مرکز با ...d5 یا ...c5 مبارزه کنید و روی خانه e4 فشار نگه دارید.', en: 'Fight for the centre with ...d5 or ...c5 and keep pressure on e4.' },
      { fa: 'اگر سفید پیاده‌هایش را دوبل کرد، فیل را روی c3 مبادله کنید و پیاده‌های ضعیف را هدف بگیرید.', en: 'If White allows doubled pawns, trade on c3 and attack the weak pawns.' },
      { fa: 'قلعه بروید و فیل را با ...b6 و ...Bb7 یا با ...d5 به بازی بیاورید.', en: 'Castle early and bring the other bishop out with ...b6 and ...Bb7 or after ...d5.' }
    ]
  },
  variations: [
    { name: { fa: 'روبینشتاین (4.e3)', en: 'Rubinstein (4.e3)' }, moves: 'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5', text: { fa: 'خط اصلی و ایمن. سفید توسعهٔ ساده را انتخاب می‌کند و سیاه در مرکز به مبارزه می‌پردازد.', en: 'The main and solid line. White develops simply and Black challenges the centre.' } },
    { name: { fa: 'کلاسیک (4.Qc2)', en: 'Classical (4.Qc2)' }, moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 cxd5 exd5 Bg5 h6 Bh4', text: { fa: 'سفید می‌خواهد پیاده‌هایش دوبل نشود. سیاه می‌تواند با ...d5 یا ...O-O ادامه دهد.', en: 'White avoids doubled pawns. Black can answer with ...d5 or ...O-O.' } },
    { name: { fa: 'سامیش (4.a3)', en: 'Sämisch (4.a3)' }, moves: 'd4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 Nc6', text: { fa: 'سفید زوج فیل را می‌گیرد و ساختار را فدا می‌کند. سیاه روی پیاده‌های دوبل c فشار می‌آورد.', en: 'White takes the bishop pair at the cost of structure. Black pressures the doubled c-pawns.' } },
    { name: { fa: 'لنینگراد (4.Bg5)', en: 'Leningrad (4.Bg5)' }, moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5', text: { fa: 'خطی تهاجمی که در آن فیل سفید زود فعال می‌شود و سیاه سریع به مرکز ضربه می‌زند.', en: 'An aggressive line where White activates the bishop early and Black strikes in the centre quickly.' } },
    { name: { fa: 'با 4.Nf3', en: '4.Nf3 line' }, moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Nf3 c5 e3 Nc6 Bd3 Bxc3+ bxc3 d6', text: { fa: 'سفید مهرهٔ ساده بیرون می‌آورد و ساختار انعطاف‌پذیر می‌گیرد. سیاه معمولاً با ...c5 و ...Nc6 بازی می‌کند.', en: 'White develops simply and stays flexible. Black usually plays ...c5 and ...Nc6.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع در همهٔ سطوح، از باشگاهی تا قهرمانی، از دفاع‌های رایج در برابر 1.d4 است. ایدهٔ اصلی آن را آرون نیمتسوویچ (Nimzowitsch) رواج داد.', en: 'It is a regular choice against 1.d4 at every level from clubs to elite events. Its central idea is named after Aron Nimzowitsch.' },
  tips: [
    { fa: 'پیش از هر حرکت بپرسید: آیا سفید می‌خواهد پیاده‌اش دوبل شود؟ پاسخ تعیین می‌کند فیل را مبادله کنید یا نه.', en: 'Before each move ask whether White is happy to get doubled pawns. The answer tells you whether to take on c3.' },
    { fa: 'خانهٔ e4 را فراموش نکنید؛ مبارزه بر سر آن قلب این دفاع است.', en: 'Keep the e4 square in mind; the fight for it is the heart of this defence.' },
    { fa: 'با ساختار روبینشتاین شروع کنید تا طرح‌های ساده‌تر را یاد بگیرید.', en: 'Start with the Rubinstein structure to learn the simpler plans first.' }
  ],
  sources: [
    { title: 'Nimzo-Indian Defence (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Nimzo-Indian_Defence' },
    { title: 'Nimzo-Indian Defense (Chess.com)', url: 'https://www.chess.com/openings/Nimzo-Indian-Defense' },
    { title: 'Nimzo-Indian Defense (chessgames.com)', url: 'https://www.chessgames.com/perl/chessopening?eco=E20' }
  ]
});

LEARN.push({
  id: 'queens-indian', group: 'indian', level: 2,
  name: { fa: 'دفاع هندی وزیر', en: "Queen's Indian Defense" },
  tagline: { fa: 'فیل خانه‌سفید b7 مرکز را از دور کنترل می‌کند.', en: 'The b7 bishop controls the centre from a distance.' },
  style: { fa: 'ایمن و تعادلی', en: 'Solid and balanced' },
  moves: 'd4 Nf6 c4 e6 Nf3 b6',
  intro: [
    { fa: 'سیاه پس از Nf3 از ...Bb4+ دوری می‌کند و با ...b6 فیل را به b7 می‌برد تا خانهٔ e4 و مرکز را کنترل کند.', en: 'After Nf3 Black avoids ...Bb4+ and plays ...b6, putting the bishop on b7 to control e4 and the centre.' },
    { fa: 'این دفاع بیشتر برای جلوگیری از ساختار سفید با e4 ساخته شده است. سیاه ساختار سالمی می‌گیرد و فضای کمی را می‌پذیرد.', en: 'It is mainly aimed at restraining White\'s e4 push. Black keeps a healthy structure and accepts a little less space.' },
    { fa: 'برای بازیکنانی که بازی آرام و بدون ریسک را دوست دارند خوب است، اما تعادل آن می‌تواند به بازی بی‌برنده نزدیک شود.', en: 'It suits players who like calm, low-risk play, though the balance can lead to drawish positions.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 e6 Nf3 b6', title: { fa: 'ایدهٔ ...b6', en: 'The idea of ...b6' }, text: { fa: 'پیادهٔ b6 راه فیل را باز می‌کند. فیل به b7 می‌رود و همراه اسب f6 بر خانهٔ e4 فشار می‌آورد.', en: 'The b6 pawn opens the diagonal for the bishop. It goes to b7 and, with the f6 knight, puts pressure on e4.' }, arrows: ['c8b7', 'b7e4:y'], marks: ['e4'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4', title: { fa: 'فیانکتو', en: 'Fianchetto' }, text: { fa: 'سفید هم فیل را روی g2 می‌گذارد. بعد از قلعه‌رفتن، سیاه با ...Ne4 اسب را روی خانهٔ مورد علاقه‌اش می‌نشاند و می‌خواهد مهره‌ها را مبادله کند.', en: 'White also fianchettoes. After castling, Black puts a knight on e4 and wants to trade pieces to relieve the cramp.' }, arrows: ['g2b7:y', 'f6e4'], marks: ['e4'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5', title: { fa: 'پتروسیان (4.a3)', en: 'Petrosian (4.a3)' }, text: { fa: 'حرکت a3 جلوی ...Bb4 را می‌گیرد و برای Qc2 و e4 آماده می‌شود. سیاه می‌تواند با ...d5 مرکز را زود باز کند.', en: 'a3 stops ...Bb4 and prepares Qc2 and e4. Black can open the centre at once with ...d5.' }, arrows: ['a2a3', 'd7d5:y'], marks: ['b4:r'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 b6 Nc3 Bb7 Bg5 h6 Bh4 g5 Bg3 Ne4', title: { fa: 'فیل g5 با ...h6 و ...g5', en: 'Bg5 with ...h6 and ...g5' }, text: { fa: 'سفید فیل را به g5 می‌آورد تا بر اسب فشار دهد. سیاه جواب تند می‌دهد: ...h6 و ...g5 و اسب به e4. شاه سیاه ممکن است کمی باز شود.', en: 'White brings the bishop to g5 to pressure the knight. Black answers sharply with ...h6, ...g5 and ...Ne4, though the black king gets a bit airy.' }, arrows: ['g5h4', 'h4g3', 'f6e4:y'], marks: ['g5'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7', title: { fa: 'چهارم g3 با فیل a6', en: '4.g3 Ba6' }, text: { fa: 'با ...Ba6 سیاه روی پیادهٔ c4 فشار می‌آورد. سفید با b3 جواب می‌دهد و پس از ...Bb4+ پیادهٔ c4 باید محکم بماند.', en: 'With ...Ba6 Black targets the c4 pawn. White answers with b3, and after ...Bb4+ the c-pawn must stay protected.' }, arrows: ['a6c4:r', 'b2b3'], marks: ['c4:r'] }
  ],
  plans: {
    white: [
      { fa: 'با فیانکتو و قلعه‌رفتن، فیل شاه را فعال کنید و سپس با Nc3 و d5 یا e4 فضا بگیرید.', en: 'Fianchetto and castle, then gain space with Nc3 and d5 or e4.' },
      { fa: 'با a3 و Qc2 جلوی ...Bb4 را بگیرید و پیادهٔ e4 را آماده کنید.', en: 'Stop ...Bb4 with a3 and Qc2 and prepare the e4 advance.' },
      { fa: 'اگر سیاه اسب را روی e4 گذاشت، با مبادلهٔ مهره‌ها و حرکت d5 یا Nd2 بازی را پیش ببرید.', en: 'If a black knight lands on e4, trade it off or challenge it with Nd2 or d5.' }
    ],
    black: [
      { fa: 'فیل b7 را فعال نگه دارید و خانهٔ e4 را کنترل کنید.', en: 'Keep the b7 bishop active and control e4.' },
      { fa: 'با ...Be7 و ...O-O سریع ایمن شوید، سپس ...d5 یا ...c5 را مناسب لحظه بزنید.', en: 'Secure the king with ...Be7 and ...O-O, then choose a moment for ...d5 or ...c5.' },
      { fa: 'مهره‌ها را مبادله کنید تا فضای کمتر مشکل ساز نشود.', en: 'Trade pieces so that the slight lack of space does not become a problem.' }
    ]
  },
  variations: [
    { name: { fa: 'فیانکتو (4.g3)', en: 'Fianchetto (4.g3)' }, moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O', text: { fa: 'خط اصلی با فیل‌های هر دو طرف روی قطرهای بلند.', en: 'The main line, with both sides\' bishops on the long diagonals.' } },
    { name: { fa: 'پتروسیان (4.a3)', en: 'Petrosian (4.a3)' }, moves: 'd4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 Nxd5', text: { fa: 'خطی ایمن و آمادگی برای Qc2 و e4.', en: 'A safe line that prepares Qc2 and e4.' } },
    { name: { fa: 'چهارم g3 با فیل a6', en: '4.g3 Ba6' }, moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7', text: { fa: 'سیاه روی c4 فشار می‌آورد و سفید باید پیاده را با b3 یا Qc2 محافظت کند.', en: 'Black pressures c4 and White must protect it with b3 or Qc2.' } },
    { name: { fa: 'چهارم Nc3 با فیل g5', en: '4.Nc3 with Bg5' }, moves: 'd4 Nf6 c4 e6 Nf3 b6 Nc3 Bb7 Bg5 h6 Bh4 g5 Bg3 Ne4', text: { fa: 'سفید فعالانه بازی می‌کند و سیاه جواب می‌دهد. وضعیت شاه سیاه باید با دقت دیده شود.', en: 'White plays actively and Black counters. Watch the black king carefully.' } },
    { name: { fa: 'چهارم e3 (بازی ساده)', en: '4.e3' }, moves: 'd4 Nf6 c4 e6 Nf3 b6 e3 Bb7 Bd3 d5 O-O Bd6', text: { fa: 'سفید ساده بازی می‌کند و آماده می‌شود. سیاه مرکز را می‌گیرد.', en: 'White develops simply and Black grabs the centre.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع در سطوح مختلف دیده می‌شود و گزینهٔ سالمی برای کسانی است که از نظریهٔ سنگین گریزانند.', en: 'It is seen at all levels and is a sound option for players who want to avoid heavy theory.' },
  tips: [
    { fa: 'فیل b7 را با پیادهٔ f3 یا e3 سفید مسدود نکنید؛ قطر باز نگه دارید.', en: 'Keep the b7 diagonal open; do not let it be blocked by an early ...d5 without reason.' },
    { fa: 'اگر سفید فیانکتو کرد، به مبادلهٔ مهره‌ها فکر کنید.', en: 'Against the fianchetto, think about exchanging pieces.' },
    { fa: 'حواستان به خانه‌های سفید ضعیف در اطراف شاه باشد.', en: 'Watch the weak light squares near your king.' }
  ],
  sources: [
    { title: "Queen's Indian Defence (Wikipedia)", url: 'https://en.wikipedia.org/wiki/Queen%27s_Indian_Defence' },
    { title: "Queen's Indian Defense (Chess.com)", url: 'https://www.chess.com/openings/Queens-Indian-Defense' },
    { title: "Queen's Indian Defense (chessgames.com)", url: 'https://www.chessgames.com/perl/chessopening?eco=E12' }
  ]
});

LEARN.push({
  id: 'bogo-indian', group: 'indian', level: 1, 
  name: { fa: 'دفاع بوگو-هندی', en: 'Bogo-Indian Defense' },
  tagline: { fa: 'کیش زودهنگام فیل و بازی ایمن و ساده.', en: 'An early bishop check that leads to safe, simple play.' },
  style: { fa: 'ایمن و ساده', en: 'Safe and simple' },
  moves: 'd4 Nf6 c4 e6 Nf3 Bb4+',
  intro: [
    { fa: 'پس از Nf3 اگر سفید اسب را به c3 نبرده باشد، سیاه با ...Bb4+ کیش می‌دهد. سفید باید تصمیم بگیرد که چگونه کیش را پاسخ دهد.', en: 'After Nf3, before White has played Nc3, Black can check with ...Bb4+. White has to choose how to answer.' },
    { fa: 'برخلاف نیمتسو-هندی، اینجا اسب سفید پین نمی‌شود. به همین دلیل بازی ساده‌تر و نظریهٔ آن کمتر است.', en: 'Unlike the Nimzo-Indian, no knight is pinned here. The play is simpler and theory is lighter.' },
    { fa: 'برای کسانی که یک دفاع قابل‌اعتماد با ساختار آشنا می‌خواهند مناسب است.', en: 'It suits players who want a reliable defence with familiar structures.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 e6 Nf3 Bb4+', title: { fa: 'کیش', en: 'The check' }, text: { fa: 'کیش روی e1 است. سفید می‌تواند با Bd2 یا Nbd2 یا Nc3 جواب دهد. هر یک مسیر متفاوتی دارد.', en: 'The check is on e1. White can answer with Bd2, Nbd2 or Nc3, and each leads to a different game.' }, arrows: ['b4e1:r', 'c1d2', 'b1d2:y', 'b1c3:b'], marks: ['e1:r'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 b6 g3 Bb7 Bg2 O-O Nc3 Ne4', title: { fa: 'فیل d2 و مبادله', en: 'Bd2 and trade' }, text: { fa: 'پس از مبادله، بازی شبیه هندی وزیر می‌شود. سیاه با ...b6 و ...Bb7 و ...Ne4 مرکز را می‌پوشاند.', en: 'After the trade the game resembles the Queen\'s Indian. Black covers the centre with ...b6, ...Bb7 and ...Ne4.' }, arrows: ['b7g2:y', 'f6e4'], marks: ['e4'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6 Nc3 Bxc3 Bxc3 Ne4', title: { fa: 'فیل d2 و وزیر e7', en: 'Bd2 Qe7' }, text: { fa: 'وزیر روی e7 فیل را پشتیبانی می‌کند و سیاه مبادله را به تأخیر می‌اندازد. اسب e4 دوباره مهم است.', en: 'The queen on e7 supports the bishop and keeps tension. A knight on e4 again plays a key role.' }, arrows: ['e7b4', 'f6e4:y'], marks: ['e4'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 O-O e3 b6 Bd3 Bb7 O-O d5', title: { fa: 'پاسخ با اسب b1 به d2', en: 'Nbd2' }, text: { fa: 'سفید ساختار پیاده‌اش را سالم نگه می‌دارد و از فیل صرف‌نظر نمی‌کند. سیاه با ...b6 و ...d5 مرکز را می‌گیرد.', en: 'White keeps the pawn structure intact. Black gets the centre with ...b6 and ...d5.' }, arrows: ['d7d5:y', 'c8b7'], marks: ['d5'] },
    { moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Nc3 Bxc3+ bxc3 d6', title: { fa: 'پاسخ با اسب به c3', en: 'Nc3' }, text: { fa: 'اسب به c3 می‌رود و پیاده‌های دوبل c ظاهر می‌شوند. سیاه می‌تواند به همین ضعف فشار بیاورد.', en: 'The knight goes to c3 and doubled c-pawns appear. Black can aim at this weakness.' }, arrows: ['b4c3:r'], marks: ['c3:r', 'c4:r'] }
  ],
  plans: {
    white: [
      { fa: 'مهره‌ها را سالم بیرون بیاورید و با g3 یا e3 ساختاری مطمئن بسازید.', en: 'Develop soundly and use g3 or e3 to build a reliable structure.' },
      { fa: 'روی ضعف‌های c4 و خانه‌های سفید سیاه فشار بیاورید.', en: 'Press on the weak squares and the c4 pawn.' },
      { fa: 'اگر فیل سیاه مبادله نشد، آن را با a3 به سؤال بکشید.', en: 'If the bishop stays, challenge it with a3.' }
    ],
    black: [
      { fa: 'با ...b6 و ...Bb7 یا ...d5 مرکز را زیر نظر بگیرید.', en: 'Control the centre with ...b6 and ...Bb7 or with ...d5.' },
      { fa: 'اگر سفید پیاده‌هایش را دوبل کرد، روی آن فشار بیاورید.', en: 'If White doubles pawns, pressure them.' },
      { fa: 'قلعه بروید و مهره‌ها را مبادله کنید.', en: 'Castle and exchange pieces.' }
    ]
  },
  variations: [
    { name: { fa: 'مبادلهٔ فیل (4.Bd2)', en: 'Bishop trade (4.Bd2)' }, moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Bxd2+ Qxd2 b6 g3 Bb7 Bg2 O-O', text: { fa: 'خط اصلی و کاملاً ساده.', en: 'The main, very simple line.' } },
    { name: { fa: 'فیل d2 با وزیر e7', en: 'Bd2 with ...Qe7' }, moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6 Nc3 Bxc3 Bxc3 Ne4', text: { fa: 'سیاه مبادله را عقب می‌اندازد و بازی را پیچیده‌تر می‌کند.', en: 'Black delays the trade and keeps more tension.' } },
    { name: { fa: 'فیل d2 با ...c5', en: 'Bd2 with ...c5' }, moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Bd2 c5 Bxb4 cxb4 g3 O-O Bg2 b6', text: { fa: 'سیاه سریع مرکز را به چالش می‌کشد؛ سفید فیل را می‌گیرد و ساختار تغییر می‌کند.', en: 'Black challenges the centre quickly. White takes the bishop and the structure changes.' } },
    { name: { fa: 'پاسخ با اسب b1 به d2', en: 'Nbd2' }, moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Nbd2 O-O e3 b6 Bd3 Bb7 O-O d5', text: { fa: 'پاسخ محتاطانه با ساختار انعطاف‌پذیر.', en: 'A cautious answer with a flexible setup.' } },
    { name: { fa: 'پاسخ با اسب به c3', en: 'Nc3' }, moves: 'd4 Nf6 c4 e6 Nf3 Bb4+ Nc3 Bxc3+ bxc3 d6', text: { fa: 'سفید پیاده‌ها را دوبل می‌کند ولی زوج فیل می‌گیرد.', en: 'White doubles pawns but gets the bishop pair.' } }
  ],
  traps: [],
  players: { fa: 'گزینه‌ای رایج برای بازیکنانی است که دنبال تعادل و پیچیدگی کمتر هستند.', en: 'A common choice for players who want balance and less theory.' },
  tips: [
    { fa: 'ببینید سفید کدام راه را برای دفع کیش انتخاب کرد و با آن هماهنگ شوید.', en: 'See which way White answers the check and adapt your plan.' },
    { fa: 'اگر پیاده‌های سفید دوبل شد، فشار را حفظ کنید.', en: 'If White gets doubled pawns, keep up the pressure.' },
    { fa: 'پس از مبادلهٔ فیل‌ها، به ساختار هندی وزیر فکر کنید.', en: 'After the bishop trade, think in Queen\'s Indian terms.' }
  ],
  sources: [
    { title: 'Bogo-Indian Defence (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Bogo-Indian_Defence' },
    { title: 'Bogo-Indian Defense (Chess.com)', url: 'https://www.chess.com/openings/Bogo-Indian-Defense' },
    { title: 'Bogo-Indian Defense (chessgames.com)', url: 'https://www.chessgames.com/perl/chessopening?eco=E11' }
  ]
});

LEARN.push({
  id: 'catalan', group: 'indian', level: 2,
  name: { fa: 'کاتالان', en: 'Catalan Opening' },
  tagline: { fa: 'فیل g2 با فشار بلندمدت روی قطر بزرگ.', en: 'The g2 bishop applies long-term pressure down the long diagonal.' },
  style: { fa: 'موضعی و فشاری', en: 'Positional and pressing' },
  moves: 'd4 Nf6 c4 e6 g3',
  intro: [
    { fa: 'سفید ترکیب فیانکتوی فیل شاه و پیادهٔ مرکزی را می‌سازد. فیل g2 روی قطر بلند به مرکز و خانهٔ b7 فشار می‌آورد.', en: 'White combines a kingside fianchetto with the d4 and c4 pawns. The g2 bishop presses on the centre and the long diagonal toward b7.' },
    { fa: 'برخلاف بسیاری از بازی‌های d4، اینجا حمله‌ای سریع وجود ندارد. سفید یک فشار آرام و پایدار می‌سازد و گاهی پیاده‌ای در ازای تسلط می‌دهد.', en: 'Unlike many d4 openings there is no fast attack. White builds a patient, lasting pressure and sometimes offers a pawn for it.' },
    { fa: 'برای بازیکنانی مناسب است که بازی موضعی و صبور را دوست دارند.', en: 'It suits patient players who enjoy positional play.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 e6 g3', title: { fa: 'فیانکتو', en: 'The fianchetto' }, text: { fa: 'سفید با g3 راه فیل شاه را باز می‌کند. این فیل پس از Bg2 بر خانه‌های بلند و روی b7 تأثیر می‌گذارد.', en: 'g3 opens the way for the king\'s bishop. After Bg2 it controls the long diagonal toward b7.' }, arrows: ['f1g2', 'g2b7:y'], marks: ['g2'] },
    { moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7', title: { fa: 'کاتالان باز', en: 'Open Catalan' }, text: { fa: 'سیاه پیادهٔ c4 را می‌گیرد. سفید پیاده را پس می‌گیرد و فشار بر b7 و قطر بلند ادامه دارد. سیاه برای حفظ پیاده‌ها باید دقیق باشد.', en: 'Black takes the c4 pawn. White regains it and keeps pressing the long diagonal. Black must be careful to keep the extra queenside space.' }, arrows: ['g2b7:y', 'c2c4', 'b7g2'], marks: ['c4'] },
    { moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7', title: { fa: 'کاتالان بسته', en: 'Closed Catalan' }, text: { fa: 'سیاه با ...c6 ساختار محکمی می‌سازد و پیاده را نمی‌گیرد. بازی آرام است، اما سفید فضای بیشتری دارد.', en: 'Black builds a solid structure with ...c6 and does not take the pawn. Play is calm, but White has a bit more space.' }, arrows: ['g2d5:y', 'c6d5:b'], marks: ['d5'] },
    { moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ Bd2 Be7', title: { fa: 'خط کیش فیل b4', en: 'The ...Bb4+ line' }, text: { fa: 'سیاه زود کیش می‌دهد تا مرکز را بسنجد. پس از Bd2 فیل به e7 برمی‌گردد و بازی کاتالان معمولی پیش می‌رود.', en: 'Black checks early to test White. After Bd2 the bishop returns to e7 and the game transposes to normal Catalan play.' }, arrows: ['b4e1:r', 'c1d2'], marks: ['e1:r'] },
    { moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Qa4+ Nbd7 Qxc4 c5', title: { fa: 'گرفتن زودهنگام c4', en: 'Early ...dxc4' }, text: { fa: 'سیاه بی‌درنگ c4 را می‌گیرد. کیش وزیر سفید پیاده را پس می‌گیرد و سیاه با ...c5 مرکز را به چالش می‌کشد.', en: 'Black takes c4 immediately. A queen check lets White regain the pawn and Black challenges the centre with ...c5.' }, arrows: ['a4d7:r', 'c5d4:y'], marks: ['c4'] }
  ],
  plans: {
    white: [
      { fa: 'فیل g2 را روی قطر بلند نگه دارید و با Nf3 و قلعه‌رفتن بازی را کامل کنید.', en: 'Keep the g2 bishop on the long diagonal and complete development with Nf3 and castling.' },
      { fa: 'پیادهٔ c4 را پس بگیرید و روی ستون c و b7 فشار آورید.', en: 'Regain c4 and press on the c-file and b7.' },
      { fa: 'با Qc2 و Nbd2 یا Nc3 مرکز را پشتیبانی کنید و در لحظهٔ مناسب e4 را بزنید.', en: 'Support the centre with Qc2 and Nbd2 or Nc3 and push e4 at the right moment.' }
    ],
    black: [
      { fa: 'مرکز را با ...d5 بگیرید و با ...Be7 و ...O-O ایمن شوید.', en: 'Take the centre with ...d5 and get safe with ...Be7 and ...O-O.' },
      { fa: 'یا پیادهٔ c4 را بگیرید و با ...a6 و ...b5 آن را نگه دارید، یا با ...c6 ساختار محکم بسازید.', en: 'Either take c4 and keep it with ...a6 and ...b5, or build a solid structure with ...c6.' },
      { fa: 'فیل b7 را فعال کنید و فشار روی g2 را خنثی کنید.', en: 'Activate the b7 bishop and neutralise the pressure from g2.' }
    ]
  },
  variations: [
    { name: { fa: 'کاتالان باز', en: 'Open Catalan' }, moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4', text: { fa: 'سیاه پیاده را می‌گیرد و سفید با فشار جبران می‌کند.', en: 'Black takes the pawn and White compensates with pressure.' } },
    { name: { fa: 'کاتالان بسته', en: 'Closed Catalan' }, moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7', text: { fa: 'ساختار محکم سیاه و فضای بیشتر سفید.', en: 'Black has a solid setup and White has more space.' } },
    { name: { fa: 'خط کیش فیل b4', en: 'Bb4+ line' }, moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Bb4+ Bd2 Be7', text: { fa: 'کیش سیاه معمولاً به انتقال به ساختار معمولی می‌انجامد.', en: 'Black\'s check usually leads to a normal Catalan.' } },
    { name: { fa: 'گرفتن زودهنگام c4', en: 'Early ...dxc4' }, moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Qa4+ Nbd7 Qxc4 c5', text: { fa: 'با کیش وزیر پیاده پس گرفته می‌شود.', en: 'A queen check lets White regain the pawn.' } },
    { name: { fa: 'ترتیب با Nf3', en: 'Move order with Nf3' }, moves: 'd4 Nf6 c4 e6 g3 d5 Nf3 Be7 Bg2 O-O O-O', text: { fa: 'ترتیب حرکت می‌تواند عوض شود اما موقعیت یکی است.', en: 'The move order can change but the position is the same.' } }
  ],
  traps: [],
  players: { fa: 'کاتالان در سطوح بالا برای ایجاد فشار بدون ریسک زیاد محبوب است.', en: 'The Catalan is popular at higher levels for applying pressure with little risk.' },
  tips: [
    { fa: 'صبور باشید؛ مزیت کوچک ولی پایدار است.', en: 'Be patient; the advantage is small but lasting.' },
    { fa: 'فیل g2 را با پیاده‌ای مسدود نکنید.', en: 'Do not block the g2 bishop with your own pawns.' },
    { fa: 'پیادهٔ c4 را بعداً پس بگیرید؛ عجله نکنید.', en: 'You can regain c4 later; no need to rush.' }
  ],
  sources: [
    { title: 'Catalan Opening (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Catalan_Opening' },
    { title: 'Catalan Opening (Chess.com)', url: 'https://www.chess.com/openings/Catalan-Opening' },
    { title: 'Catalan Opening (chessgames.com)', url: 'https://www.chessgames.com/perl/chessopening?eco=E04' }
  ]
});

LEARN.push({
  id: 'kings-indian', group: 'indian', level: 3,
  name: { fa: 'دفاع هندی شاه', en: "King's Indian Defense" },
  tagline: { fa: 'سیاه مرکز را به سفید می‌دهد تا بعد با حمله به شاه ضربه بزند.', en: 'Black lets White build a big centre, then strikes at it and attacks the king.' },
  style: { fa: 'تهاجمی و پیچیده', en: 'Aggressive and complex' },
  moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6',
  intro: [
    { fa: 'سیاه عمداً به سفید اجازه می‌دهد پیاده‌های مرکزی را بسازد، اما با فیل g7 و پیادهٔ ...e5 یا ...c5 به آن ضربه می‌زند.', en: 'Black deliberately allows a big pawn centre, then attacks it with the g7 bishop and the ...e5 or ...c5 breaks.' },
    { fa: 'اغلب بازی به دو جبهه تقسیم می‌شود: سفید در وزیر فضا می‌گیرد و سیاه با ...f5 و ...g5 به شاه سفید حمله می‌کند.', en: 'Play often splits into two wings: White expands on the queenside while Black attacks the king with ...f5 and ...g5.' },
    { fa: 'برای بازیکنانی که حمله و بازی پویا را دوست دارند مناسب است، ولی نظریهٔ زیادی دارد.', en: 'It suits players who love attack and dynamic play, but it carries a lot of theory.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6', title: { fa: 'ساختار پایه', en: 'Basic setup' }, text: { fa: 'سفید مرکز بزرگی دارد. فیل g7 روی قطر بلند فشار می‌آورد و سیاه آمادهٔ ...O-O و ...e5 است.', en: 'White has a broad centre. The g7 bishop eyes the long diagonal and Black is ready for ...O-O and ...e5.' }, arrows: ['g7d4:y', 'e7e5'], marks: ['d4', 'e4'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7', title: { fa: 'کلاسیک', en: 'Classical' }, text: { fa: 'سفید با d5 مرکز را می‌بندد. سیاه اسب را به e7 می‌برد تا آمادهٔ ...f5 شود. بازی روی دو جناح در جریان است.', en: 'White closes the centre with d5. Black reroutes a knight to e7, ready for ...f5. The game moves to the wings.' }, arrows: ['e7e8', 'f7f5:y', 'c4c5'], marks: ['d5'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5', title: { fa: 'ماردل‌پلاتا', en: 'Mar del Plata' }, text: { fa: 'سیاه به شاه حمله می‌کند و سفید در جناح وزیر فشار می‌آورد. هر طرف باید سریع‌تر عمل کند.', en: 'Black attacks the king while White pushes on the queenside. Each side must be faster than the other.' }, arrows: ['f5f4:y', 'c4c5'], marks: ['f5'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5', title: { fa: 'سامیش', en: 'Sämisch' }, text: { fa: 'f3 مرکز را پشتیبانی می‌کند و جای ...Nxe4 را می‌گیرد. سفید معمولاً به سمت حمله در جناح شاه می‌رود.', en: 'f3 supports the centre and stops ...Nxe4. White usually follows with a kingside attack.' }, arrows: ['h5f4:y', 'e3d4'], marks: ['f3'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5', title: { fa: 'چهار پیاده', en: 'Four Pawns' }, text: { fa: 'سفید چهار پیادهٔ بزرگ در مرکز می‌سازد. سیاه با ...c5 فوراً به مرکز می‌تازد.', en: 'White builds four central pawns. Black hits back immediately with ...c5.' }, arrows: ['c7c5', 'g7d4:y'], marks: ['d4', 'e4', 'f4'] },
    { moves: 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5', title: { fa: 'فیانکتو', en: 'Fianchetto' }, text: { fa: 'سفید به‌جای e4 فیل را به g2 می‌برد. بازی آرام‌تر است و سیاه با ...e5 مرکز را می‌گیرد.', en: 'White plays g3 instead of e4. The game is calmer and Black takes the centre with ...e5.' }, arrows: ['g2b7:y', 'e7e5'], marks: ['e5'] }
  ],
  plans: {
    white: [
      { fa: 'با d5 مرکز را ببندید و در جناح وزیر با c5 و پیاده‌ها بتازید.', en: 'Close the centre with d5 and push c5 and the pawns on the queenside.' },
      { fa: 'اگر سیاه ...f5 زد، مراقب خانه‌های شاه باشید.', en: 'When Black plays ...f5, guard your king.' },
      { fa: 'در سامیش با f3 و Be3 و Qd2 به حمله در جناح شاه فکر کنید.', en: 'In the Sämisch, think kingside attack with f3, Be3 and Qd2.' }
    ],
    black: [
      { fa: 'با ...e5 یا ...c5 به مرکز ضربه بزنید.', en: 'Strike the centre with ...e5 or ...c5.' },
      { fa: 'اگر مرکز بسته شد، با ...f5 و ...g5 به شاه حمله کنید.', en: 'If the centre closes, attack the king with ...f5 and ...g5.' },
      { fa: 'فیل g7 را با ...f5 و ...Nh5 برای حمله آماده کنید.', en: 'Prepare the g7 bishop and the knights for the attack with ...f5.' }
    ]
  },
  variations: [
    { name: { fa: 'کلاسیک (Be2)', en: 'Classical (Be2)' }, moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7', text: { fa: 'خط اصلی که به ماردل‌پلاتا می‌رسد.', en: 'The main line, leading to the Mar del Plata.' } },
    { name: { fa: 'ماردل‌پلاتا', en: 'Mar del Plata' }, moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5', text: { fa: 'بازی مسابقه‌ای دو جناح.', en: 'A race on opposite wings.' } },
    { name: { fa: 'سامیش (f3)', en: 'Sämisch (f3)' }, moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5', text: { fa: 'سفید مرکز را محکم می‌کند و به حمله می‌رود.', en: 'White reinforces the centre and plans an attack.' } },
    { name: { fa: 'چهار پیاده (f4)', en: 'Four Pawns (f4)' }, moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5', text: { fa: 'خطی تهاجمی با مرکز بسیار بزرگ.', en: 'An aggressive line with a huge centre.' } },
    { name: { fa: 'آورباخ (Bg5)', en: 'Averbakh (Bg5)' }, moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 h6 Bh4', text: { fa: 'فیل g5 اسب f6 را زیر نظر می‌گیرد.', en: 'The g5 bishop pressures the f6 knight.' } },
    { name: { fa: 'فیانکتو', en: 'Fianchetto' }, moves: 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5', text: { fa: 'خطی آرام‌تر و ایمن‌تر.', en: 'A calmer, safer approach.' } }
  ],
  traps: [],
  players: { fa: 'دفاعی محبوب برای بازیکنانی است که به دنبال بازی پیچیده و برنده شدن با سیاه هستند.', en: 'A popular choice for players who want complicated play and winning chances with Black.' },
  tips: [
    { fa: 'ضربه‌های ...e5 و ...c5 را در لحظهٔ درست بزنید، نه زودتر.', en: 'Play the ...e5 and ...c5 breaks at the right moment, not too early.' },
    { fa: 'در بازی با مرکز بسته، سرعت حمله مهم‌تر از دقت کامل است.', en: 'With a closed centre, the speed of the attack matters most.' },
    { fa: 'پیش از شروع حمله، شاهتان را ایمن کنید.', en: 'Castle early before starting the attack.' }
  ],
  sources: [
    { title: "King's Indian Defence (Wikipedia)", url: 'https://en.wikipedia.org/wiki/King%27s_Indian_Defence' },
    { title: "King's Indian Defense (Chess.com)", url: 'https://www.chess.com/openings/Kings-Indian-Defense' },
    { title: "King's Indian Defense (chessgames.com)", url: 'https://www.chessgames.com/perl/chessopening?eco=E60' }
  ]
});

LEARN.push({
  id: 'grunfeld', group: 'indian', level: 3,
  name: { fa: 'دفاع گرون‌فلد', en: 'Grünfeld Defense' },
  tagline: { fa: 'سیاه مرکز سفید را می‌سازد و بعد به آن ضربه می‌زند.', en: 'Black lets White build the centre, then hits it.' },
  style: { fa: 'پویا و تهاجمی', en: 'Dynamic and active' },
  moves: 'd4 Nf6 c4 g6 Nc3 d5',
  intro: [
    { fa: 'سیاه بلافاصله با ...d5 به مرکز ضربه می‌زند. اگر سفید بگیرد، سیاه اسب را به d5 می‌آورد و مرکز بزرگ سفید به هدف تبدیل می‌شود.', en: 'Black hits the centre at once with ...d5. If White captures, Black recaptures and the big white centre becomes a target.' },
    { fa: 'فیل g7 و پیادهٔ ...c5 اصلی‌ترین سلاح‌ها هستند. سیاه فضا و مرکز را به سفید می‌دهد ولی به‌جای آن فعالیت می‌گیرد.', en: 'The g7 bishop and the ...c5 break are the main weapons. Black gives up space for activity.' },
    { fa: 'برای بازیکنان تهاجمی و دقیق مناسب است و نظریهٔ سنگینی دارد.', en: 'It suits sharp, precise players and has a lot of theory.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 g6 Nc3 d5', title: { fa: 'ضربه به مرکز', en: 'Hit at the centre' }, text: { fa: 'سیاه به جای ...Bg7 با ...d5 فوراً مرکز را به چالش می‌کشد. فشار روی c4 و d4 آغاز می‌شود.', en: 'Instead of ...Bg7, Black challenges the centre at once with ...d5. Pressure on c4 and d4 begins.' }, arrows: ['d7d5', 'd5c4:y'], marks: ['d5', 'c4'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2', title: { fa: 'تعویض', en: 'Exchange' }, text: { fa: 'سفید مرکز عظیمی می‌سازد. سیاه با ...c5 و فشار فیل g7 به آن ضربه می‌زند. پیاده‌ها هدف می‌شوند و بازی شدید می‌شود.', en: 'White builds a huge centre. Black attacks it with ...c5 and pressure from the g7 bishop. The pawns become targets and the play gets sharp.' }, arrows: ['g7d4:y', 'c5d4:y', 'a5a2:r'], marks: ['d4', 'c3'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Bg4 Be3 Nfd7', title: { fa: 'روسی (Qb3)', en: 'Russian (Qb3)' }, text: { fa: 'سفید به‌جای تعویض، فشار با وزیر را انتخاب می‌کند. سیاه با ...Bg4 و ...Nfd7 به مرکز ضربه می‌زند.', en: 'Instead of the exchange, White chooses pressure with the queen. Black strikes with ...Bg4 and ...Nfd7.' }, arrows: ['g4f3:y', 'd7b6'], marks: ['c4', 'e4'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 O-O Rc1 c5', title: { fa: 'فیل f4', en: 'The Bf4 system' }, text: { fa: 'سفید فیل را بیرون می‌برد و سیاه سریع با ...c5 جواب می‌دهد.', en: 'White develops the bishop outside the pawn chain and Black reacts quickly with ...c5.' }, arrows: ['c7c5', 'g7d4:y'], marks: ['d4'] },
    { moves: 'd4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Bh4 Nxc3 bxc3 dxc4', title: { fa: 'فیل g5', en: 'The Bg5 system' }, text: { fa: 'سفید فیل را به g5 می‌برد و اسب سیاه به e4 می‌پرد. پس از مبادله، پیاده‌های سفید روی c دوبل می‌شوند.', en: 'White pins with Bg5 and the black knight jumps to e4. After the exchange, White\'s c-pawns are doubled.' }, arrows: ['g5f6:r', 'f6e4:y'], marks: ['c3:r'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز را حفظ کنید و روی آن فشار آورید.', en: 'Keep the centre and put pressure on it.' },
      { fa: 'به ...c5 و ...Qa5+ حواستان باشد و پیاده d4 را محافظت کنید.', en: 'Watch for ...c5 and ...Qa5+ and protect d4.' },
      { fa: 'با Rb1 یا Qb3 روی جناح وزیر فشار بیاورید.', en: 'Use Rb1 or Qb3 to pressure the queenside.' }
    ],
    black: [
      { fa: 'با ...c5 و فیل g7 به d4 ضربه بزنید.', en: 'Hit d4 with ...c5 and the g7 bishop.' },
      { fa: 'اسب را روی d5 فعال کنید و مبادله کنید تا فضا آزاد شود.', en: 'Activate the d5 knight and trade pieces to relieve the lack of space.' },
      { fa: 'با ...Bg4 و ...Nc6 فشار را بیشتر کنید.', en: 'Add pressure with ...Bg4 and ...Nc6.' }
    ]
  },
  variations: [
    { name: { fa: 'تعویض (cxd5)', en: 'Exchange (cxd5)' }, moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5', text: { fa: 'خط اصلی با پیاده‌های سفید در مرکز.', en: 'The main line with White\'s pawns in the centre.' } },
    { name: { fa: 'روسی (Qb3)', en: 'Russian (Qb3)' }, moves: 'd4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Bg4 Be3 Nfd7', text: { fa: 'وزیر سفید با فشار روی d5 دخالت می‌کند.', en: 'White uses the queen to pressure d5.' } },
    { name: { fa: 'فیل f4', en: 'Bf4' }, moves: 'd4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 O-O Rc1 c5', text: { fa: 'سیستم آرام‌تر با Bf4.', en: 'A calmer system with Bf4.' } },
    { name: { fa: 'فیل g5', en: 'Bg5' }, moves: 'd4 Nf6 c4 g6 Nc3 d5 Bg5 Ne4 Bh4 Nxc3 bxc3 dxc4', text: { fa: 'خطی شدید با پیاده‌های دوبل سفید.', en: 'A sharp line with doubled white pawns.' } },
    { name: { fa: 'تعویض با Qa5+', en: 'Exchange with ...Qa5+' }, moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 cxd4 cxd4 Qa5+ Bd2 Qxa2', text: { fa: 'سیاه پیادهٔ a2 را می‌گیرد و سفید فشار را حفظ می‌کند.', en: 'Black takes the a2 pawn while White keeps the initiative.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع برای بازیکنان فعال و دقیق مناسب است.', en: 'This defence is suited to active, precise players.' },
  tips: [
    { fa: 'پیاده‌های مرکز سفید را هدف بگیرید و منتظر ضربهٔ ...c5 باشید.', en: 'Target White\'s centre and be ready for ...c5.' },
    { fa: 'به تاکتیک‌های قطر بلند و ...Qa5+ توجه کنید.', en: 'Watch the long-diagonal tactics and ...Qa5+.' },
    { fa: 'نظریه را یاد بگیرید؛ بسیاری از خطوط تند و دقیق هستند.', en: 'Study theory; many lines are sharp and exact.' }
  ],
  sources: [
    { title: 'Grünfeld Defence (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Gr%C3%BCnfeld_Defence' },
    { title: 'Grünfeld Defense (Chess.com)', url: 'https://www.chess.com/openings/Gruenfeld-Defense' },
    { title: 'Grünfeld Defense (chessgames.com)', url: 'https://www.chessgames.com/perl/chessopening?eco=D85' }
  ]
});
