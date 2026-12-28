// learn-E.js : closed games and other 1.d4 d5 / 1.d4 systems
LEARN.push({
  id: 'queens-gambit', group: 'closed', level: 2,
  name: { fa: 'گامبی وزیر', en: "Queen's Gambit" },
  tagline: { fa: 'سفید پیادهٔ c را عرضه می‌کند تا پیادهٔ مرکزی سیاه را از جا بکند.', en: "White offers the c-pawn to pull Black's central pawn away." },
  style: { fa: 'کلاسیک، مرکزی و موضعی', en: 'Classical, central and positional' },
  moves: 'd4 d5 c4',
  intro: [
    { fa: 'گامبی وزیر یکی از قدیمی‌ترین و پرکاربردترین شروع‌ها پس از 1.d4 است. سفید با c4 به پیادهٔ d5 فشار می‌آورد تا کنترل مرکز را به دست بگیرد.', en: "The Queen's Gambit is one of the oldest and most common ways to continue after 1.d4. White's c4 puts pressure on the d5 pawn in order to win control of the centre." },
    { fa: 'این گامبی واقعی نیست: اگر سیاه پیاده را بگیرد، سفید معمولاً به‌راحتی آن را پس می‌گیرد. سیاه دو راه اصلی دارد: پذیرفتن (...dxc4) یا نگه داشتن مرکز با ...e6 یا ...c6.', en: 'It is not a true gambit: if Black takes the pawn, White can usually win it back with ease. Black has two main approaches: accept with ...dxc4, or keep the centre with ...e6 or ...c6.' },
    { fa: 'برای بازیکنانی مناسب است که بازی موضعی، مرکز قوی و طرح‌های روشن را دوست دارند.', en: 'It suits players who like positional play, a strong centre and clear plans.' }
  ],
  steps: [
    { moves: 'd4 d5 c4', title: { fa: 'ضربه به d5', en: 'Hitting d5' }, text: { fa: 'پیادهٔ c4 به پیادهٔ d5 حمله می‌کند. اگر d5 را بردارد، سفید مرکز را با e3 یا e4 دوباره می‌سازد و پیاده را پس می‌گیرد.', en: 'The c4 pawn attacks d5. If Black gives up the pawn, White rebuilds the centre with e3 or e4 and takes the pawn back.' }, arrows: ['c4d5', 'd4d5:b'], marks: ['d5:r'] },
    { moves: 'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5', title: { fa: 'گامبی پذیرفته', en: 'Accepted' }, text: { fa: 'سیاه پیاده را می‌گیرد، اما سفید با e3 و Bxc4 آن را پس می‌گیرد. سیاه با ...c5 به مرکز ضربه می‌زند و بازی برابر است.', en: 'Black takes the pawn, but White regains it with e3 and Bxc4. Black then strikes at the centre with ...c5 and the game is balanced.' }, arrows: ['f1c4', 'c7c5:r'] },
    { moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7', title: { fa: 'ردشده: ارتدکس', en: 'Declined: Orthodox' }, text: { fa: 'سیاه با ...e6 مرکز را محکم می‌کند. فیل c8 در پشت پیاده‌ها می‌ماند، اما ساختار سالم است. سفید با فیل g5 اسب f6 را زیر فشار می‌گذارد.', en: 'Black supports the centre with ...e6. The c8 bishop stays behind its pawns, but the structure is sound. White pins and pressures the f6 knight with Bg5.' }, arrows: ['g5f6', 'e7f6:r'] },
    { moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O', title: { fa: 'ردشده: تعویض', en: 'Declined: Exchange' }, text: { fa: 'پس از cxd5 exd5 ساختار پیاده‌ها ثابت می‌شود. سفید می‌تواند با Nge2 و f3 در مرکز، یا با b4-b5 به «حملهٔ اقلیت» روی جناح وزیر برود.', en: 'After cxd5 exd5 the pawn structure is fixed. White can play in the centre with Nge2 and f3, or go for the "minority attack" with b4-b5 on the queenside.' }, arrows: ['b2b4', 'b4b5'], marks: ['c6:r'] },
    { moves: 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6', title: { fa: 'تاراش', en: 'Tarrasch' }, text: { fa: 'سیاه با ...c5 فعالانه بازی می‌کند و در عوض یک پیادهٔ ایزوله روی d5 می‌گیرد. در برابر آن، فعالیت مهره‌ها و فضا دارد.', en: 'Black plays actively with ...c5 and accepts an isolated pawn on d5 in return. The compensation is piece activity and space.' }, arrows: ['c7c5', 'c5d4:r'], marks: ['d5:y'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز را با e3 و Nf3 بسازید و مهره‌ها را آرام بیرون بیاورید. بعد با قلعه‌رفتن به حمله یا فشار روی c-ستون فکر کنید.', en: 'Build the centre with e3 and Nf3, develop calmly, castle, then think about pressure on the c-file or an e4 break.' },
      { fa: 'در ساختار تعویض، حملهٔ اقلیت با b4 و b5 را برای ایجاد ضعف روی c6 به کار ببرید.', en: 'In the Exchange structure, use the minority attack with b4 and b5 to create a weakness on c6.' },
      { fa: 'به شکستن مرکز با e4 فکر کنید؛ اگر موفق شود، فضای بیشتری دارید.', en: 'Keep the e4 break in mind; if it works, you gain a lot of space.' }
    ],
    black: [
      { fa: 'خانه‌های مرکزی را با ...e6 و ...Nf6 نگه دارید و قلعه بروید.', en: 'Hold the centre with ...e6 and ...Nf6 and castle early.' },
      { fa: 'مشکل فیل c8 را با ...c5 یا ...b6 و ...Bb7 یا ...dxc4 و ...b5 حل کنید.', en: 'Solve the problem of the c8 bishop with ...c5, or ...b6 and ...Bb7, or ...dxc4 followed by ...b5.' },
      { fa: 'با مبادلهٔ مهره‌ها فضای تنگ را آزاد کنید و در صورت امکان با ...c5 یا ...e5 مرکز را باز کنید.', en: 'Trade pieces to ease your cramped position and open the centre with ...c5 or ...e5 when possible.' }
    ]
  },
  variations: [
    { name: { fa: 'گامبی پذیرفته', en: 'Accepted (QGA)' }, moves: 'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5', text: { fa: 'سیاه پیاده را می‌گیرد و سفید با توسعه سریع آن را پس می‌گیرد. سیاه برای برابری با ...c5 بازی می‌کند.', en: 'Black takes the pawn and White regains it with quick development. Black aims for equality with ...c5.' } },
    { name: { fa: 'ردشده', en: 'Declined (QGD)' }, moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7', text: { fa: 'خط اصلی و سالم. سیاه مرکز را نگه می‌دارد و بعدتر با ...c6 یا ...c5 فعال می‌شود.', en: 'The main and solid line. Black keeps the centre and becomes active later with ...c6 or ...c5.' } },
    { name: { fa: 'ردشده: ارتدکس', en: 'Orthodox' }, moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7', text: { fa: 'ساختار کلاسیک با فیل سفید روی g5 و فیل سیاه روی e7. این ساختار پایهٔ بسیاری از بازی‌های موضعی است.', en: 'The classical set-up with the white bishop on g5 and the black bishop on e7. It is the base of many positional games.' } },
    { name: { fa: 'ردشده: تعویض', en: 'Exchange' }, moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6', text: { fa: 'ساختار مرکزی روشن می‌شود. سفید اغلب حملهٔ اقلیت می‌کند و سیاه در جناح شاه بازی فعال می‌جوید.', en: 'The central structure becomes clear. White often plays the minority attack while Black looks for activity on the kingside.' } },
    { name: { fa: 'ردشده: تاراش', en: 'Tarrasch' }, moves: 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6', text: { fa: 'سیاه پیادهٔ ایزولهٔ d5 را می‌پذیرد و در عوض مهره‌های فعال دارد. سفید معمولاً با g3 و Bg2 به d5 فشار می‌آورد.', en: 'Black accepts an isolated d5 pawn in return for active pieces. White usually presses on d5 with g3 and Bg2.' } }
  ],
  traps: [
    { name: { fa: 'تلهٔ فیل', en: 'Elephant Trap' }, moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8', text: { fa: 'اگر سفید طمع کند و پیادهٔ d5 را بگیرد، سیاه وزیر را فدا می‌کند و پس از کیش در b4، یک مهره بیشتر می‌گیرد.', en: 'If White greedily takes on d5, Black allows the queen to be captured, checks on b4 and ends up a piece ahead.' } },
    { name: { fa: 'تلهٔ وزیر در پذیرفته', en: 'Queen trap in the QGA' }, moves: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3', text: { fa: 'اگر سیاه بخواهد پیادهٔ اضافه را با ...b5 نگه دارد، جناح وزیرش سست می‌شود. وزیر f3 هم به رخ a8 و هم به f7 حمله می‌کند و سیاه مواد از دست می‌دهد.', en: 'If Black tries to hold the extra pawn with ...b5, the queenside gets loose. The queen on f3 attacks both the a8 rook and f7, and Black loses material.' } }
  ],
  players: { fa: 'این شروع در سطوح بالا بسیار رایج است و بسیاری از قهرمانان جهان آن را بازی کرده‌اند.', en: 'This opening is very common at the top level and many world champions have played it.' },
  tips: [
    { fa: 'گامبی وزیر یک گامبی واقعی نیست؛ اگر سیاه ...dxc4 بازی کرد، عجله نکنید و ابتدا مهره‌ها را بیرون بیاورید.', en: 'It is not a real gambit; if Black plays ...dxc4, do not rush, develop your pieces first.' },
    { fa: 'ساختارهای تعویض و حملهٔ اقلیت را یاد بگیرید؛ در بسیاری از بازی‌ها به کارتان می‌آید.', en: 'Learn the Exchange structure and the minority attack; they come up in many games.' },
    { fa: 'به‌عنوان سیاه، مشکل فیل c8 را فراموش نکنید و برایش برنامه داشته باشید.', en: 'As Black, never forget the c8 bishop and have a plan for it.' }
  ],
  sources: [
    { title: "Queen's Gambit (Wikipedia)", url: 'https://en.wikipedia.org/wiki/Queen%27s_Gambit' },
    { title: "Queen's Gambit Declined (Wikipedia)", url: 'https://en.wikipedia.org/wiki/Queen%27s_Gambit_Declined' },
    { title: "Queen's Gambit Accepted (Wikipedia)", url: 'https://en.wikipedia.org/wiki/Queen%27s_Gambit_Accepted' },
    { title: "Queen's Gambit (Chess.com)", url: 'https://www.chess.com/openings/Queens-Gambit' }
  ]
});

LEARN.push({
  id: 'slav', group: 'closed', level: 2,
  name: { fa: 'دفاع اسلاو', en: 'Slav Defense' },
  tagline: { fa: 'با ...c6 مرکز را نگه می‌دارد، بی‌آنکه فیل c8 را حبس کند.', en: 'It holds the centre with ...c6 without locking in the c8 bishop.' },
  style: { fa: 'سالم و محکم', en: 'Solid and sturdy' },
  moves: 'd4 d5 c4 c6',
  intro: [
    { fa: 'در دفاع اسلاو سیاه پیادهٔ d5 را با c6 محافظت می‌کند. بر خلاف ...e6، فیل c8 آزاد می‌ماند و می‌تواند به f5 یا g4 برود.', en: 'In the Slav Black defends d5 with ...c6. Unlike ...e6, this keeps the c8 bishop free to develop on f5 or g4.' },
    { fa: 'دفاع اسلاو ساختاری محکم دارد و در عین حال امکان بازی فعال می‌دهد. شاخهٔ نیمه‌اسلاو با ...e6 آن را به یک سیستم تهاجمی و پیچیده تبدیل می‌کند.', en: 'The Slav has a sturdy structure but still allows active play. The Semi-Slav branch adds ...e6 and becomes a sharp, complex system.' },
    { fa: 'برای بازیکنانی مناسب است که دفاعی سالم می‌خواهند و دوست دارند خودشان را آزاد توسعه دهند.', en: 'It suits players who want a sound defence and like to develop freely.' }
  ],
  steps: [
    { moves: 'd4 d5 c4 c6', title: { fa: 'پیادهٔ c6', en: 'The c6 pawn' }, text: { fa: 'پیادهٔ c6 از d5 دفاع می‌کند و مسیر فیل c8 را باز نگه می‌دارد. سیاه می‌تواند بعداً پیاده c4 را بگیرد و آن را با ...b5 نگه دارد.', en: 'The c6 pawn supports d5 and keeps the c8 bishop\'s path open. Black can later take on c4 and try to hold it with ...b5.' }, arrows: ['c6d5', 'c8f5:b'], marks: ['c6:y'] },
    { moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5', title: { fa: 'اسلاو اصلی', en: 'Main Slav' }, text: { fa: 'سیاه c4 را می‌گیرد و سفید با a4 جلوی ...b5 را می‌گیرد. فیل f5 بیرون می‌رود، پیش از آنکه پیاده‌ها آن را ببندند.', en: 'Black takes on c4 and White stops ...b5 with a4. The bishop comes out to f5 before the pawns shut it in.' }, arrows: ['a2a4', 'c8f5'], marks: ['b5:r'] },
    { moves: 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6', title: { fa: 'تعویض', en: 'Exchange' }, text: { fa: 'سفید پیاده‌ها را عوض می‌کند و ستون c باز می‌شود. این خط ساده است و بیشتر برای بازی بی‌دردسر انتخاب می‌شود.', en: 'White exchanges pawns and the c-file opens. This is a simple line, often chosen for trouble-free play.' }, arrows: ['f1c1', 'f4c7:y'] },
    { moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5', title: { fa: 'نیمه‌اسلاو: مران', en: 'Semi-Slav: Meran' }, text: { fa: 'پس از ...e6، سیاه فیل c8 را بسته نگه می‌دارد اما بعد با ...dxc4 و ...b5 و ...c5 آن را آزاد می‌کند. بازی تیز و پر از طرح‌هاست.', en: 'After ...e6 Black keeps the c8 bishop shut in, but frees it later with ...dxc4, ...b5 and ...c5. The play is sharp and full of plans.' }, arrows: ['b7b5', 'c6c5:b'], marks: ['b5:y'] },
    { moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 e4 b5', title: { fa: 'نیمه‌اسلاو: بوتوینیک', en: 'Semi-Slav: Botvinnik' }, text: { fa: 'یکی از تیزترین خط‌های نظریه. سفید فیل را به g5 می‌برد و با e4 به مرکز می‌زند. هر دو طرف پیاده‌ها را به جلو می‌برند و تاکتیک‌ها فراوان است.', en: 'One of the sharpest theory lines. White places the bishop on g5 and plays e4. Both sides push pawns and tactics abound.' }, arrows: ['g5f6', 'e4e5:r'] }
  ],
  plans: {
    white: [
      { fa: 'با Nf3 و Nc3 و e3 بازی کنید، یا با e4 مرکز را بگیرید. فشار روی c-ستون یا خانه‌ی c6 یک ایدهٔ مهم است.', en: 'Develop with Nf3, Nc3 and e3, or take the centre with e4. Pressure on the c-file or c6 square is a key idea.' },
      { fa: 'اگر سیاه ...dxc4 بازی کند، مسیر پیاده را با a4 ببندید و آن را با Bxc4 یا e4 پس بگیرید.', en: 'If Black plays ...dxc4, stop ...b5 with a4 and regain the pawn with Bxc4 or e4.' },
      { fa: 'در برابر نیمه‌اسلاو، با e3 و Bd3 آرام بازی کنید یا با Bg5 به دنبال تیزی بروید.', en: 'Against the Semi-Slav, play calmly with e3 and Bd3, or go for sharp play with Bg5.' }
    ],
    black: [
      { fa: 'فیل c8 را پیش از آنکه با ...e6 ببندید، به f5 یا g4 بیاورید.', en: 'Bring the c8 bishop out to f5 or g4 before shutting it in with ...e6.' },
      { fa: 'برای آزاد کردن مرکز از ...e5 یا ...c5 استفاده کنید.', en: 'Use ...e5 or ...c5 to free your position.' },
      { fa: 'در نیمه‌اسلاو، با ...dxc4 و ...b5 و ...c5 زمان را برای حمله‌ی متقابل بخرید.', en: 'In the Semi-Slav, use ...dxc4, ...b5 and ...c5 to build counterplay.' }
    ]
  },
  variations: [
    { name: { fa: 'اسلاو اصلی', en: 'Main Slav (4.Nc3 dxc4)' }, moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5', text: { fa: 'خط اصلی با ...dxc4 و فیل فعال f5. سیاه سالم بازی می‌کند و برای برابری تلاش می‌کند.', en: 'The main line with ...dxc4 and an active bishop on f5. Black plays soundly and works for equality.' } },
    { name: { fa: 'تعویض', en: 'Exchange' }, moves: 'd4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Bf4 Nc6', text: { fa: 'سفید ساده بازی می‌کند. معمولاً بازی برابر است و برنده اغلب با دقت در بازی میانی تعیین می‌شود.', en: 'White keeps it simple. The game is usually level and the winner is decided by accuracy in the middlegame.' } },
    { name: { fa: 'اسلاو آرام (e3)', en: 'Slow Slav (e3)' }, moves: 'd4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6', text: { fa: 'سفید e3 بازی می‌کند و جلوی فیل f5 را به اسب h4 می‌گیرد. سیاه با ...Bg6 فیل را نگه می‌دارد.', en: 'White plays e3 and challenges the f5 bishop with Nh4. Black keeps the bishop with ...Bg6.' } },
    { name: { fa: 'نیمه‌اسلاو', en: 'Semi-Slav' }, moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6', text: { fa: 'سیاه به‌جای دادن فیل، مرکز را محکم می‌کند و ساختار انعطاف‌پذیری می‌سازد. یک سیستم تهاجمی و نظری.', en: 'Black strengthens the centre instead of developing the bishop. A flexible, theory-rich system.' } },
    { name: { fa: 'مران', en: 'Meran' }, moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5', text: { fa: 'سیاه پیاده c4 را می‌گیرد و با b5 فیل سفید را می‌راند. بعد معمولاً ...a6 و ...c5 می‌آید.', en: 'Black takes on c4 and drives the white bishop back with ...b5. ...a6 and ...c5 usually follow.' } },
    { name: { fa: 'بوتوینیک', en: 'Botvinnik' }, moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4 e4 b5', text: { fa: 'خطی تیز و پر از ضدحمله. هر دو طرف باید دقیق محاسبه کنند.', en: 'A sharp line full of counter-chances. Both sides need to calculate accurately.' } }
  ],
  traps: [],
  players: { fa: 'دفاع اسلاو و نیمه‌اسلاو هر دو در بازی‌های سطح بالا پرکاربرد هستند.', en: 'Both the Slav and the Semi-Slav are widely used in high-level play.' },
  tips: [
    { fa: 'فیل c8 را پیش از ...e6 بیرون بیاورید؛ این ایدهٔ اصلی اسلاو است.', en: 'Bring the c8 bishop out before ...e6; that is the main idea of the Slav.' },
    { fa: 'پس از ...dxc4، حرکت ...b5 را فقط وقتی بازی کنید که سفید نتواند آن را تنبیه کند.', en: 'After ...dxc4, play ...b5 only when White cannot punish it.' },
    { fa: 'اگر طرح‌های ساده می‌خواهید، با اسلاو اصلی شروع کنید و نیمه‌اسلاو را بعداً یاد بگیرید.', en: 'If you want simple plans, start with the main Slav and learn the Semi-Slav later.' }
  ],
  sources: [
    { title: 'Slav Defense (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Slav_Defense' },
    { title: 'Semi-Slav Defense (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Semi-Slav_Defense' },
    { title: 'Slav Defense (Chess.com)', url: 'https://www.chess.com/openings/Slav-Defense' }
  ]
});

LEARN.push({
  id: 'albin-chigorin', group: 'closed', level: 3,
  name: { fa: 'گامبی آلبین و دفاع چیگورین', en: 'Albin Countergambit and Chigorin Defense' },
  tagline: { fa: 'دو پاسخ غیرمعمول و تهاجمی به گامبی وزیر.', en: "Two uncommon, aggressive replies to the Queen's Gambit." },
  style: { fa: 'تهاجمی و غیرمعمول', en: 'Aggressive and offbeat' },
  moves: 'd4 d5 c4 e5',
  intro: [
    { fa: 'در گامبی آلبین سیاه با ...e5 یک پیاده فدا می‌کند تا مرکز را فعال کند. دفاع چیگورین با ...Nc6 به‌جای حفظ پیاده d5، مهره‌ها را فعال می‌کند.', en: 'In the Albin Countergambit Black sacrifices a pawn with ...e5 to gain activity. The Chigorin Defense plays ...Nc6 and prefers piece play over holding the d5 pawn.' },
    { fa: 'هر دو خط از اصول معمول گامبی وزیر فاصله می‌گیرند. سیاه ساختار سنتی را رها می‌کند و با فعالیت مهره‌ها بازی می‌کند.', en: 'Both lines depart from the normal rules of the Queen\'s Gambit. Black gives up the traditional structure and plays for piece activity.' },
    { fa: 'این خط‌ها برای بازیکنانی که می‌خواهند حریف را از نظریه بیرون بکشند مناسب‌اند، اما بدون دانش دقیق خطرناک‌اند.', en: 'They suit players who want to pull the opponent out of theory, but they are risky without precise knowledge.' }
  ],
  steps: [
    { moves: 'd4 d5 c4 e5', title: { fa: 'ضربهٔ آلبین', en: 'The Albin strike' }, text: { fa: 'سیاه با ...e5 به مرکز سفید ضربه می‌زند. اگر سفید پیاده را بگیرد، سیاه با ...d4 جلوی گسترش او را می‌گیرد.', en: "Black hits White's centre with ...e5. If White takes, Black plays ...d4 and cramps White's development." }, arrows: ['e7e5', 'd4e5:r'], marks: ['e5:y'] },
    { moves: 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7', title: { fa: 'خط اصلی آلبین', en: 'Albin main line' }, text: { fa: 'پیاده d4 فضای سیاه را زیاد می‌کند و اسب c6 به e5 فشار می‌آورد. سیاه به جای پیاده، فعالیت و فضا دارد. سفید معمولاً با g3 و Bg2 پیاده را نگه می‌دارد.', en: 'The d4 pawn gives Black space and the c6 knight pressures e5. Black has activity and space instead of the pawn. White usually holds the extra pawn with g3 and Bg2.' }, arrows: ['c6e5', 'e6c4:b'], marks: ['d4:y'] },
    { moves: 'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+', title: { fa: 'تلهٔ لاسکر', en: 'Lasker Trap' }, text: { fa: 'اگر سفید با e3 به ...d4 پاسخ دهد، سیاه با کیش و پیاده‌ی عجیب f2 حمله‌ای قوی می‌سازد. ارتقا به اسب و کیش دادن ایده‌ی اصلی است.', en: 'If White answers ...d4 with e3, Black builds a strong attack with a check and a pawn on f2. Promoting to a knight with check is the key idea.' }, arrows: ['f2g1:r', 'e3f2:r'] },
    { moves: 'd4 d5 c4 Nc6', title: { fa: 'چیگورین', en: 'Chigorin' }, text: { fa: 'اسب c6 به d4 و e5 فشار می‌آورد، اما فیل‌های سیاه رها می‌شوند. سیاه حاضر است ساختار پیاده خود را برای فعالیت قربانی کند.', en: 'The c6 knight eyes d4 and e5 but blocks the c-pawn. Black is ready to damage the pawn structure for activity.' }, arrows: ['c6d4', 'c6e5:b'], marks: ['d5:y'] },
    { moves: 'd4 d5 c4 Nc6 Nf3 Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5', title: { fa: 'خط اصلی چیگورین', en: 'Main Chigorin' }, text: { fa: 'سیاه جفت فیل را فدا می‌کند و پیاده‌های سفید را روی f دوبل می‌کند. در برابر آن، مرکز و فعالیت دارد.', en: "Black gives up a bishop for a knight and doubles White's f-pawns. In return he gets the centre and activity." }, arrows: ['e7e5', 'd5d1:y'] }
  ],
  plans: {
    white: [
      { fa: 'در آلبین، با g3 و Bg2 پیادهٔ اضافه را نگه دارید و به پیاده ...d4 فشار بیاورید.', en: 'Against the Albin, play g3 and Bg2 to keep the extra pawn and pressure the d4 pawn.' },
      { fa: 'مراقب تله‌های تاکتیکی ...d4 باشید و مهره‌ها را سریع بیرون بیاورید.', en: 'Watch out for the tactical traps after ...d4 and develop your pieces quickly.' },
      { fa: 'در چیگورین، با cxd5 و Nf3 ساختار سالم نگه دارید و از زوج فیل استفاده کنید.', en: 'Against the Chigorin, keep a healthy structure with cxd5 and Nf3 and use the bishop pair.' }
    ],
    black: [
      { fa: 'پیادهٔ d4 را قوی نگه دارید و با ...Nge7، ...Ng6 یا ...f6 حمله کنید.', en: 'Keep the d4 pawn strong and attack with ...Nge7, ...Ng6 or ...f6.' },
      { fa: 'در آلبین به فشار روی ستون‌های e و d و تهدید ...Bg4 فکر کنید.', en: 'In the Albin, think about pressure on the e- and d-files and threats like ...Bg4.' },
      { fa: 'در چیگورین مرکز را با ...e5 به چالش بکشید و از فعالیت مهره‌ها برای جبران ساختار ضعیف استفاده کنید.', en: 'In the Chigorin, challenge the centre with ...e5 and use piece activity to compensate for the structure.' }
    ]
  },
  variations: [
    { name: { fa: 'آلبین: خط اصلی', en: 'Albin: main line' }, moves: 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7', text: { fa: 'سفید پیاده را نگه می‌دارد و سیاه با فشار مهره‌ها جبران می‌کند.', en: 'White keeps the pawn and Black compensates with piece pressure.' } },
    { name: { fa: 'آلبین: تلهٔ لاسکر', en: 'Albin: Lasker Trap' }, moves: 'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+', text: { fa: 'پاسخ ناشیانه e3 با حملهٔ سیاه روبه‌رو می‌شود.', en: 'The careless e3 runs into a strong attack.' } },
    { name: { fa: 'چیگورین: خط اصلی', en: 'Chigorin: main line' }, moves: 'd4 d5 c4 Nc6 Nf3 Bg4 cxd5 Bxf3 gxf3 Qxd5 e3 e5', text: { fa: 'سفید جفت فیل را ندارد اما ساختار پیاده‌اش دوبل می‌شود. سیاه با ...e5 مرکز را فعال می‌کند.', en: 'White ends up with doubled f-pawns while Black activates the centre with ...e5.' } },
    { name: { fa: 'چیگورین: با 3.Nc3', en: 'Chigorin: 3.Nc3' }, moves: 'd4 d5 c4 Nc6 Nc3 dxc4 Nf3 Nf6 e3 e5', text: { fa: 'سیاه پیاده را می‌گیرد و با ...e5 به مرکز ضربه می‌زند.', en: 'Black takes the pawn and hits the centre with ...e5.' } },
    { name: { fa: 'چیگورین: 3.cxd5', en: 'Chigorin: 3.cxd5' }, moves: 'd4 d5 c4 Nc6 cxd5 Qxd5 e3 e5 Nc3 Bb4', text: { fa: 'سیاه با وزیر پیاده را پس می‌گیرد و سریع مهره‌ها را فعال می‌کند.', en: 'Black retakes with the queen and activates his pieces quickly.' } }
  ],
  traps: [
    { name: { fa: 'تلهٔ لاسکر', en: 'Lasker Trap' }, moves: 'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+', text: { fa: 'سفید خیال می‌کند فیل b4 را می‌گیرد ولی شاهش در مرکز گیر می‌افتد. با ارتقا به اسب و کیش، سیاه حمله را ادامه می‌دهد.', en: 'White thinks he wins the b4 bishop, but his king is caught in the centre. With the knight promotion and check Black keeps the attack going.' } }
  ],
  players: { fa: 'این خط‌ها در سطوح بالا کمتر دیده می‌شوند و بیشتر به‌عنوان سلاح غافلگیری استفاده می‌شوند.', en: 'These lines are rare at the top level and are mostly used as surprise weapons.' },
  tips: [
    { fa: 'در آلبین، تله‌ها را بشناسید؛ حریفان ناآشنا اغلب اشتباه می‌کنند.', en: 'In the Albin, know the traps; unfamiliar opponents often go wrong.' },
    { fa: 'در چیگورین، فیل را روی g4 بیرون ببرید و برای جفت فیل فدا بدهید.', en: 'In the Chigorin, take the bishop pair into account and be ready to give up your bishop on g4.' },
    { fa: 'پیش از بازی، نظریه را حداقل تا حرکت هشتم یاد بگیرید.', en: 'Before using these lines, learn the theory at least to move eight.' }
  ],
  sources: [
    { title: 'Albin Countergambit (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Albin_Countergambit' },
    { title: 'Chigorin Defense (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Chigorin_Defense' },
    { title: 'Albin Countergambit (Chess.com)', url: 'https://www.chess.com/openings/Albin-Countergambit' }
  ]
});

LEARN.push({
  id: 'london', group: 'd4other', level: 1,
  name: { fa: 'سیستم لندن', en: 'London System' },
  tagline: { fa: 'یک چیدمان ثابت و ساده که تقریباً در برابر هر دفاعی کار می‌کند.', en: 'A fixed, easy set-up that works against almost any defence.' },
  style: { fa: 'ساده و سیستمی', en: 'Simple and systematic' },
  moves: 'd4 d5 Bf4',
  intro: [
    { fa: 'در سیستم لندن سفید فیل را پیش از e3 به f4 می‌برد، تا فیلش پشت پیاده‌ها نماند. سپس با e3، Nf3، Bd3 و c3 یک چیدمان محکم می‌سازد.', en: 'In the London System White develops the bishop to f4 before playing e3, so it does not get stuck behind the pawns. Then e3, Nf3, Bd3 and c3 complete a solid set-up.' },
    { fa: 'این سیستم نظریهٔ کمی دارد و در برابر بسیاری از پاسخ‌های سیاه تقریباً یکسان بازی می‌شود.', en: 'It needs little theory and is played in nearly the same way against many Black replies.' },
    { fa: 'برای بازیکنانی که می‌خواهند بدون حفظ زیاد، ساختاری محکم داشته باشند مناسب است.', en: 'It suits players who want a solid structure without much memorisation.' }
  ],
  steps: [
    { moves: 'd4 d5 Bf4', title: { fa: 'فیل پیش از e3', en: 'Bishop before e3' }, text: { fa: 'فیل f4 قطر c1-h6 را کنترل می‌کند و پیش از بسته شدن با e3 بیرون آمده است. همین ایده نام سیستم را مشخص می‌کند.', en: 'The f4 bishop eyes the c1-h6 diagonal and comes out before e3 locks it in. That idea defines the system.' }, arrows: ['f4b8', 'f4c7:b'], marks: ['f4:y'] },
    { moves: 'd4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3', title: { fa: 'چیدمان استاندارد', en: 'Standard set-up' }, text: { fa: 'سفید با e3، Nbd2، c3 و Bd3 یک ساختار ساده می‌سازد. اگر سیاه فیل f4 را مبادله کند، سفید با Bxd6 یا پیاده h-ستون واکنش می‌دهد.', en: 'White builds a simple structure with e3, Nbd2, c3 and Bd3. If Black challenges the f4 bishop, White answers with Bg3 or Bxd6.' }, arrows: ['f4g3', 'd3h7:y'] },
    { moves: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qxb6 axb6', title: { fa: 'پاسخ به ...c5 و ...Qb6', en: 'Against ...c5 and ...Qb6' }, text: { fa: 'اگر سیاه به b2 حمله کند، Qb3 مبادلهٔ وزیر را پیشنهاد می‌دهد. پس از آن سفید ساختار سالمی دارد و سیاه روی a-ستون پیادهٔ دوبل می‌گیرد.', en: 'If Black attacks b2, Qb3 offers a queen trade. After it White has a healthy structure and Black ends up with a doubled pawn on the b-file.' }, arrows: ['d1b3', 'b6b2:r'], marks: ['b2:r'] },
    { moves: 'd4 d5 Bf4 Nf6 e3 Bf5 Nf3 e6 Nh4 Bg6 Nxg6 hxg6', title: { fa: 'مقابله با Bf5', en: 'Against ...Bf5' }, text: { fa: 'اسب h4 فیل f5 را به چالش می‌کشد. اگر سیاه Bg6 بزند، پس از مبادله ستون h باز می‌شود و سیاه ساختار پیاده‌اش کمی تغییر می‌کند.', en: "The h4 knight challenges the f5 bishop. If Black plays ...Bg6, after the trade the h-file opens and Black's pawn structure changes." }, arrows: ['f3h4', 'f5g6:b'] },
    { moves: 'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O h3 d6 Be2', title: { fa: 'در برابر دفاع هندی', en: 'Against Indian set-ups' }, text: { fa: 'سفید همان چیدمان را در برابر دفاع‌های هندی هم دنبال می‌کند. h3 جای فیل را نگه می‌دارد.', en: 'White keeps the same set-up against Indian defences. The move h3 gives the bishop a safe retreat.' }, arrows: ['h2h3', 'f1e2'] }
  ],
  plans: {
    white: [
      { fa: 'e3، Nf3، Bd3، c3 و Nbd2 را بازی کنید و قلعه بروید.', en: 'Play e3, Nf3, Bd3, c3 and Nbd2, then castle.' },
      { fa: 'اگر فرصت شد، Ne5 را بازی کنید و به سمت جناح شاه حمله کنید.', en: 'When possible, place a knight on e5 and attack on the kingside.' },
      { fa: 'برای مرکز می‌توانید e4 یا c4 بازی کنید.', en: 'Consider e4 or c4 to challenge the centre.' },
      { fa: 'مراقب خانه b2 و ...Qb6 باشید و آمادهٔ Qb3 یا Qc1 باشید.', en: 'Watch b2 against ...Qb6 and be ready with Qb3 or Qc1.' }
    ],
    black: [
      { fa: 'با ...c5 و ...Nc6 به مرکز سفید فشار بیاورید.', en: "Pressure White's centre with ...c5 and ...Nc6." },
      { fa: 'فیل c8 را پیش از ...e6 بیرون بیاورید.', en: 'Bring the c8 bishop out before ...e6.' },
      { fa: 'با ...Bd6 فیل f4 را مبادله کنید یا ...Qb6 را برای فشار روی b2 به کار ببرید.', en: 'Trade the f4 bishop with ...Bd6 or use ...Qb6 to pressure b2.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی با ...c5', en: 'Main line with ...c5' }, moves: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qxb6 axb6', text: { fa: 'سیاه با فشار روی b2 بازی می‌کند و سفید با Qb3 جواب می‌دهد.', en: 'Black pressures b2 and White replies with Qb3.' } },
    { name: { fa: 'لندن با Nf3', en: 'London with Nf3' }, moves: 'd4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6 Bd3', text: { fa: 'چیدمان استاندارد که با ترتیب‌های مختلف به همین موقعیت می‌رسد.', en: 'The standard set-up, reached by several move orders.' } },
    { name: { fa: 'در برابر ...Bf5', en: 'Against ...Bf5' }, moves: 'd4 d5 Bf4 Nf6 e3 Bf5 Nf3 e6 Nh4 Bg6 Nxg6 hxg6', text: { fa: 'سفید می‌کوشد فیل f5 را مبادله کند و ستون h را برای حمله باز کند.', en: 'White tries to trade the f5 bishop and open the h-file.' } },
    { name: { fa: 'در برابر دفاع هندی', en: 'Against Indian set-ups' }, moves: 'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O h3 d6 Be2', text: { fa: 'سفید همان ساختار را دنبال می‌کند، اما فیل f4 را از ...Nh5 محفوظ نگه می‌دارد.', en: 'White keeps the same structure and prevents trouble from ...Nh5.' } },
    { name: { fa: 'لندن با ...Bd6', en: 'London with ...Bd6' }, moves: 'd4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bxd6 cxd6', text: { fa: 'اگر فیل‌ها مبادله شوند، ساختار پیاده‌ی سیاه عوض می‌شود. سفید باید با Nbd2 و c4 بازی کند.', en: "If the bishops trade, Black's pawn structure changes. White then plays Nbd2 and c4 for activity." } }
  ],
  traps: [],
  players: { fa: 'این سیستم در سطح باشگاهی و آنلاین بسیار محبوب است و گاهی در سطح بالا هم دیده می‌شود.', en: 'It is very popular at club and online level and sometimes seen at the top.' },
  tips: [
    { fa: 'ترتیب حرکات را یاد بگیرید، اما به تاکتیک‌های سیاه هم توجه کنید؛ سیستم ثابت است، ولی حریف ثابت نیست.', en: 'Learn the set-up, but watch for tactics; the system is fixed, the opponent is not.' },
    { fa: 'مراقب ...Qb6 و ...Nh5 باشید، چون به فیل f4 یا پیادهٔ b2 فشار می‌آورند.', en: 'Beware of ...Qb6 and ...Nh5, which hit the f4 bishop or the b2 pawn.' },
    { fa: 'به دنبال Ne5 و حمله به جناح شاه باشید، اما فراموش نکنید که قلعه بروید.', en: 'Look for Ne5 and a kingside attack, but do not forget to castle.' }
  ],
  sources: [
    { title: 'London System (Wikipedia)', url: 'https://en.wikipedia.org/wiki/London_System' },
    { title: 'London System (Chess.com)', url: 'https://www.chess.com/openings/London-System' },
    { title: 'London System (Lichess)', url: 'https://lichess.org/opening/London_System' }
  ]
});

LEARN.push({
  id: 'colle', group: 'd4other', level: 1,
  name: { fa: 'سیستم کوله', en: 'Colle System' },
  tagline: { fa: 'ساختار آرام با e3 و Bd3 و آمادگی برای حملهٔ e4.', en: 'A calm structure with e3 and Bd3, ready for the e4 break.' },
  style: { fa: 'سیستمی و آماده برای حمله', en: 'Systematic with attacking chances' },
  moves: 'd4 d5 Nf3 Nf6 e3',
  intro: [
    { fa: 'در سیستم کوله، سفید با e3 و Bd3 و گاهی c3 و Nbd2 آرام مهره‌ها را آماده می‌کند. هدف اصلی پیاده‌ی e4 است که فیل d3 و اسب‌ها را به جناح شاه سیاه می‌فرستد.', en: 'In the Colle System White calmly prepares with e3, Bd3 and often c3 and Nbd2. The main goal is the e4 break, which points the bishop and knights at the black kingside.' },
    { fa: 'این سیستم مانند لندن به نظریهٔ کمی نیاز دارد. نسخهٔ کوله-زوکرتورت با b3 و Bb2 فیل را به قطر بلند می‌فرستد.', en: 'Like the London it needs little theory. The Colle-Zukertort version uses b3 and Bb2 to put a bishop on the long diagonal.' },
    { fa: 'برای بازیکنانی مناسب است که چیدمان ثابت و بازی حمله‌ای در جناح شاه را دوست دارند.', en: 'It suits players who like a fixed set-up and kingside attacking play.' }
  ],
  steps: [
    { moves: 'd4 d5 Nf3 Nf6 e3', title: { fa: 'پایهٔ کوله', en: 'Colle foundation' }, text: { fa: 'e3 مرکز را محکم می‌کند و راه فیل f1 را باز می‌گذارد. اکنون سفید به d3 و بعد به قلعه و e4 فکر می‌کند.', en: 'e3 supports the centre and opens the f1 bishop. White now thinks of Bd3, castling and e4.' }, arrows: ['f1d3', 'e3e4:b'] },
    { moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 e4 dxe4 Nxe4 Nxe4 Bxe4 O-O', title: { fa: 'حملهٔ e4', en: 'The e4 break' }, text: { fa: 'ضربهٔ e4 مرکز را باز می‌کند. مهره‌های سفید به سمت جناح شاه نشانه می‌روند و فیل e4 خطرناک است.', en: 'The e4 break opens the centre. White pieces point at the kingside and the bishop on e4 is dangerous.' }, arrows: ['e3e4', 'e4h7:r'] },
    { moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3 Nc6 O-O Bd6 Bb2 O-O', title: { fa: 'کوله-زوکرتورت', en: 'Colle-Zukertort' }, text: { fa: 'با b3 و Bb2 فیل به قطر بزرگ می‌آید و فشار روی e5 یا g7 را آماده می‌کند. بعد معمولاً c4 یا Nbd2 و e4 می‌آید.', en: 'With b3 and Bb2 the bishop takes the long diagonal and prepares pressure on e5 or g7. c4 or Nbd2 and e4 usually follow.' }, arrows: ['c1b2', 'b2g7:y'] },
    { moves: 'd4 d5 Nf3 Nf6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 O-O Bd6', title: { fa: 'پاسخ به ...Bf5', en: 'Against ...Bf5' }, text: { fa: 'سیاه فیل را فعال می‌کند. سفید با Bxd3 فیل خوب سیاه را مبادله می‌کند و بازی برابر می‌ماند.', en: "Black activates the bishop. White trades off Black's good bishop with Bxd3 and the game is level." }, arrows: ['d3f5', 'f5d3:b'] },
    { moves: 'd4 d5 Nf3 Nf6 e3 g6 Bd3 Bg7 O-O O-O b3 c5 Bb2 Nc6', title: { fa: 'پاسخ ...g6', en: 'Against ...g6' }, text: { fa: 'اگر سیاه با فیانکتو جواب دهد، سفید باز همان چیدمان را حفظ می‌کند و فیل b2 را به بازی می‌آورد.', en: 'If Black answers with a fianchetto, White keeps the same set-up and brings the bishop to b2.' }, arrows: ['b2g7', 'c5d4:r'] }
  ],
  plans: {
    white: [
      { fa: 'e3، Bd3، O-O و Nbd2 را بازی کنید و آمادهٔ e4 شوید.', en: 'Play e3, Bd3, O-O and Nbd2 and get ready for e4.' },
      { fa: 'در نسخهٔ زوکرتورت فیل را با b3 به قطر بزرگ بیاورید.', en: 'In the Zukertort version, bring the bishop to the long diagonal with b3.' },
      { fa: 'پس از e4، مهره‌ها را به سمت جناح شاه ببرید و به Bxh7+ هم نگاه کنید.', en: 'After e4, shift pieces to the kingside and watch for Bxh7+.' }
    ],
    black: [
      { fa: 'با ...c5 و ...Nc6 به مرکز سفید فشار بیاورید.', en: "Hit White's centre with ...c5 and ...Nc6." },
      { fa: 'جلوی e4 را با ...Bd6، ...Qe7 یا ...e5 بگیرید.', en: 'Stop e4 with ...Bd6, ...Qe7 or ...e5.' },
      { fa: 'فیل c8 را با ...Bf5 یا ...b6 فعال کنید.', en: 'Activate the c8 bishop with ...Bf5 or ...b6.' }
    ]
  },
  variations: [
    { name: { fa: 'کوله استاندارد', en: 'Standard Colle' }, moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 e4 dxe4 Nxe4 Nxe4 Bxe4 O-O', text: { fa: 'سفید با c3 و Nbd2 آماده می‌شود و ضربهٔ e4 را می‌زند.', en: 'White prepares with c3 and Nbd2 and plays the e4 break.' } },
    { name: { fa: 'کوله-زوکرتورت', en: 'Colle-Zukertort' }, moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3 Nc6 O-O Bd6 Bb2 O-O', text: { fa: 'فیل b2 به قطر بزرگ می‌آید و برای e4 آماده می‌شود.', en: 'The b2 bishop takes the long diagonal and prepares for e4.' } },
    { name: { fa: 'در برابر ...Bf5', en: 'Against ...Bf5' }, moves: 'd4 d5 Nf3 Nf6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 O-O Bd6', text: { fa: 'سفید فیل فعال سیاه را مبادله می‌کند و بازی ساده ادامه می‌یابد.', en: 'White trades the active black bishop and the game stays simple.' } },
    { name: { fa: 'در برابر ...g6', en: 'Against ...g6' }, moves: 'd4 d5 Nf3 Nf6 e3 g6 Bd3 Bg7 O-O O-O b3 c5 Bb2 Nc6', text: { fa: 'سیاه با فیانکتو بازی می‌کند. سفید با b3 و Bb2 فشار روی مرکز را حفظ می‌کند.', en: 'Black fianchettoes. White keeps pressure on the centre with b3 and Bb2.' } },
    { name: { fa: 'کوله با ...c5 و ...e6', en: 'Colle vs ...c5 and ...e6' }, moves: 'd4 d5 Nf3 Nf6 e3 c5 c3 e6 Bd3 Nc6 Nbd2 Bd6', text: { fa: 'سیاه با ...c5 زود ضربه می‌زند. سفید با c3 و Nbd2 همان ساختار را حفظ می‌کند.', en: 'Black strikes early with ...c5. White holds the same structure with c3 and Nbd2.' } }
  ],
  traps: [],
  players: { fa: 'سیستم کوله توسط ادگار کوله رواج یافت و بعدها زوکرتورت آن را توسعه داد. امروز در سطح باشگاهی محبوب است.', en: 'The system is named after Edgar Colle and was later developed by Zukertort. It is popular at club level today.' },
  tips: [
    { fa: 'پیش از e4 مطمئن شوید همهٔ مهره‌ها آماده‌اند؛ ضربهٔ زودهنگام بدون آمادگی اثر ندارد.', en: 'Before e4 make sure all your pieces are ready; an early break without preparation backfires.' },
    { fa: 'به Bxh7+ و فشار روی جناح شاه توجه کنید، اما فقط وقتی تاکتیک درست باشد.', en: 'Watch for Bxh7+ and kingside play, but only when the tactics work.' },
    { fa: 'اگر سیاه ...c5 بازی کرد، ساختار را با c3 نگه دارید و عجله نکنید.', en: 'If Black plays ...c5, keep the structure with c3 and do not rush.' }
  ],
  sources: [
    { title: 'Colle System (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Colle_System' },
    { title: 'Colle System (Chess.com)', url: 'https://www.chess.com/openings/Colle-System' },
    { title: 'Colle System (Lichess)', url: 'https://lichess.org/opening/Colle_System' }
  ]
});

LEARN.push({
  id: 'dutch', group: 'd4other', level: 2,
  name: { fa: 'دفاع هلندی', en: 'Dutch Defense' },
  tagline: { fa: 'سیاه با ...f5 مرکز را کنترل می‌کند و به جنگ می‌رود.', en: 'Black takes control of e4 with ...f5 and plays to win.' },
  style: { fa: 'تهاجمی و نامتعادل', en: 'Aggressive and unbalanced' },
  moves: 'd4 f5',
  intro: [
    { fa: 'پیادهٔ f5 خانهٔ e4 را کنترل می‌کند و برای سیاه حمله‌ی شاه را آماده می‌سازد. بهای آن ضعف کمی در جناح شاه و ردهٔ a7-g1 است.', en: 'The f5 pawn controls e4 and prepares a kingside attack. The price is a slight weakening of the king and the a7-g1 diagonal.' },
    { fa: 'سه ساختار اصلی دارد: استون‌وال با ...d5 و ...e6، لنینگراد با ...g6 و فیانکتو، و کلاسیک با ...d6.', en: 'It has three main structures: Stonewall with ...d5 and ...e6, Leningrad with ...g6 and a fianchetto, and the Classical with ...d6.' },
    { fa: 'برای بازیکنانی مناسب است که بازی نامتعادل و حمله به شاه را دوست دارند.', en: 'It suits players who like unbalanced play and attacks on the king.' }
  ],
  steps: [
    { moves: 'd4 f5', title: { fa: 'پیادهٔ f5', en: 'The f5 pawn' }, text: { fa: 'f5 مرکز را کنترل می‌کند و سیاه را آماده حمله به شاه می‌کند. در عوض شاه سیاه کمی آسیب‌پذیر می‌شود.', en: 'f5 controls e4 and prepares an attack on the king. In return the black king is slightly more exposed.' }, arrows: ['f5e4', 'g1f3:b'], marks: ['e4:y'] },
    { moves: 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8', title: { fa: 'لنینگراد', en: 'Leningrad' }, text: { fa: 'فیل g7 از قطر بزرگ استفاده می‌کند. سیاه با ...d6 و ...Qe8 آماده می‌شود تا ...e5 را بزند.', en: 'The g7 bishop uses the long diagonal. Black prepares ...e5 with ...d6 and ...Qe8.' }, arrows: ['g7b2', 'e8h5:b'] },
    { moves: 'd4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nc3 O-O Nf3 d5 O-O c6', title: { fa: 'استون‌وال', en: 'Stonewall' }, text: { fa: 'پیاده‌های c6، d5، e6 و f5 دیواری می‌سازند. خانهٔ e4 کنترل می‌شود اما خانه‌ی e5 و فیل c8 مشکل دارند.', en: 'The pawns on c6, d5, e6 and f5 form a wall. e4 is controlled, but the e5 square and the c8 bishop are problems.' }, arrows: ['f5e4', 'f3e5:r'], marks: ['e5:r'] },
    { moves: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8', title: { fa: 'کلاسیک', en: 'Classical' }, text: { fa: 'سیاه با ...d6 و ...Qe8 شاه را پیش می‌برد. ...e5 یا ...Ne4 را در آینده آماده می‌کند.', en: 'Black plays ...d6 and ...Qe8 to prepare ...e5 or ...Ne4 later.' }, arrows: ['d7d6', 'e8h5'] },
    { moves: 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O', title: { fa: 'گامبی استونتون', en: 'Staunton Gambit' }, text: { fa: 'سفید پیاده را فدا می‌کند تا فعالیت بگیرد. سیاه با دقت و بازگرداندن پیاده می‌تواند بازی را برابر کند.', en: 'White sacrifices a pawn for activity. Black can equalise with accurate play and by returning the pawn.' }, arrows: ['g5f6', 'c3e4'] }
  ],
  plans: {
    white: [
      { fa: 'با g3 و Bg2 فیل را فیانکتو کنید و به مرکز ضربه بزنید.', en: 'Fianchetto with g3 and Bg2 and strike at the centre.' },
      { fa: 'با c4 و Nc3 فضا بگیرید و روی e4 و ضعف‌های جناح شاه فشار بیاورید.', en: 'Take space with c4 and Nc3 and pressure e4 and the weak squares on the black kingside.' },
      { fa: 'اگر استون‌وال است، اسب را به e5 یا فیل را به f3 ببرید و خانهٔ e5 را قوی کنید.', en: 'Against the Stonewall, put a knight on e5 or play Bf3 and make the e5 square strong.' }
    ],
    black: [
      { fa: 'با ...Nf6 و ...e6 یا ...g6 مهره‌ها را سالم بیرون بیاورید.', en: 'Develop with ...Nf6 and ...e6 or ...g6.' },
      { fa: 'در لنینگراد، با ...d6 و ...Qe8 آمادهٔ ...e5 شوید.', en: 'In the Leningrad prepare ...e5 with ...d6 and ...Qe8.' },
      { fa: 'در استون‌وال، فیل c8 را از طریق ...b6 و ...Ba6 یا ...Bd7 فعال کنید.', en: 'In the Stonewall, activate the c8 bishop via ...b6 and ...Ba6 or ...Bd7.' }
    ]
  },
  variations: [
    { name: { fa: 'لنینگراد', en: 'Leningrad' }, moves: 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8', text: { fa: 'سیاه فیل را فیانکتو می‌کند و بازی تهاجمی می‌طلبد.', en: 'Black fianchettoes and goes for an aggressive game.' } },
    { name: { fa: 'استون‌وال', en: 'Stonewall' }, moves: 'd4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nc3 O-O Nf3 d5 O-O c6', text: { fa: 'دیوار پیاده‌ها خانه e4 را محکم می‌کند اما فیل خانه‌سفید بد است.', en: 'The pawn wall secures e4, but the light-squared bishop is poor.' } },
    { name: { fa: 'کلاسیک', en: 'Classical' }, moves: 'd4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8', text: { fa: 'سیاه با ...d6 و ...Qe8 آمادهٔ ...e5 می‌شود.', en: 'Black prepares ...e5 with ...d6 and ...Qe8.' } },
    { name: { fa: 'گامبی استونتون', en: 'Staunton Gambit' }, moves: 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 Nxe4 Be7 Bxf6 Bxf6 Nf3 O-O', text: { fa: 'سفید پیاده را فدا می‌کند. سیاه با ...e6 و ...Be7 بازی را مهار می‌کند.', en: 'White sacrifices a pawn. Black contains the position with ...e6 and ...Be7.' } },
    { name: { fa: 'با Bg5', en: 'Bg5 line' }, moves: 'd4 f5 Bg5 Nf6 Nd2 g6 e3 Bg7 c3 O-O', text: { fa: 'سفید زود فیل را به g5 می‌برد. سیاه با فیانکتو و ...O-O ساده بازی می‌کند.', en: 'White develops the bishop early to g5. Black plays simply with a fianchetto and ...O-O.' } }
  ],
  traps: [],
  players: { fa: 'دفاع هلندی به‌خاطر ساختار تهاجمی‌اش میان بازیکنان تهاجمی محبوب است.', en: 'The Dutch is popular among aggressive players because of its fighting structure.' },
  tips: [
    { fa: 'مراقب قطر a7-g1 و ردهٔ h5-e8 باشید؛ سفید ممکن است با Qh5+ یا Nc3-e4 بازی کند.', en: 'Watch the a7-g1 diagonal and the h5-e8 diagonal; White may use Qh5+ or Nc3-e4.' },
    { fa: 'در استون‌وال، خانهٔ e5 مهم است. اگر سفید آن را کنترل کند، بازی سیاه تنگ می‌شود.', en: 'In the Stonewall, e5 is important. If White controls it, Black gets cramped.' },
    { fa: 'پیش از ...e5 همیشه ببینید آیا مهره‌هایتان آماده‌اند.', en: 'Before ...e5, always check that your pieces are ready.' }
  ],
  sources: [
    { title: 'Dutch Defence (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Dutch_Defence' },
    { title: 'Dutch Defense (Chess.com)', url: 'https://www.chess.com/openings/Dutch-Defense' },
    { title: 'Dutch Defence (Lichess)', url: 'https://lichess.org/opening/Dutch_Defense' }
  ]
});

LEARN.push({
  id: 'englund', group: 'd4other', level: 3,
  name: { fa: 'گامبی انگلوند', en: 'Englund Gambit' },
  tagline: { fa: 'گامبی غافلگیرکننده با 1...e5 که حریف را به دام می‌اندازد.', en: 'A surprise gambit with 1...e5 that sets traps.' },
  style: { fa: 'تیز و پرخطر', en: 'Sharp and risky' },
  moves: 'd4 e5',
  intro: [
    { fa: 'سیاه بلافاصله یک پیاده فدا می‌کند: 1.d4 e5. اگر سفید 2.dxe5 را بزند، سیاه به فعالیت مهره‌ها و تله‌ها امیدوار است.', en: 'Black sacrifices a pawn at once: 1.d4 e5. If White takes with 2.dxe5, Black hopes for piece activity and traps.' },
    { fa: 'این گامبی از نظر نظری مشکوک است و با بازی دقیق سفید معمولاً مزیت می‌دهد. اما تله‌های آن زیاد است.', en: 'The gambit is theoretically dubious and with accurate play it gives White an edge. But it contains many traps.' },
    { fa: 'برای بازیکنان باشگاهی که می‌خواهند حریف را غافلگیر کنند مناسب است، اما باید تله‌ها را بشناسید.', en: 'It suits club players who want to surprise opponents, but you must know the traps.' }
  ],
  steps: [
    { moves: 'd4 e5', title: { fa: 'ضربه به d4', en: 'Striking d4' }, text: { fa: 'سیاه پیادهٔ e را فدا می‌کند تا سفید را از ساختار آشنا بیرون ببرد.', en: 'Black offers the e-pawn to pull White out of familiar structures.' }, arrows: ['e5d4', 'd4e5:r'], marks: ['e5:y'] },
    { moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7', title: { fa: 'ایده Qe7', en: 'The Qe7 idea' }, text: { fa: 'اسب c6 به e5 فشار می‌آورد و وزیر e7 آن را حمایت می‌کند. سیاه می‌خواهد پیاده را پس بگیرد.', en: 'The c6 knight pressures e5 and the e7 queen supports the attack. Black wants to win the pawn back.' }, arrows: ['c6e5', 'e7e5:y'] },
    { moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Nxc3 Qxa1+', title: { fa: 'تلهٔ اصلی', en: 'The main trap' }, text: { fa: 'اگر سفید به وزیر b2 اجازه بدهد و Qd2 بزند، سیاه رخ a1 را می‌گیرد. این ایده‌ی تله‌ی انگلوند است.', en: 'If White allows the queen on b2 and plays Qd2, Black wins the a1 rook. This is the Englund trap.' }, arrows: ['b4b2', 'b2a1:r'], marks: ['a1:r'] },
    { moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Qd5 f6 exf6 Nxf6', title: { fa: 'پاسخ Qd5', en: 'The Qd5 reply' }, text: { fa: 'سفید وزیر را فعال می‌کند. سیاه با ...f6 و ...Nxf6 مهره‌ها را آزاد می‌کند.', en: 'White activates the queen. Black frees his pieces with ...f6 and ...Nxf6.' }, arrows: ['d1d5', 'f7f6'] },
    { moves: 'd4 e5 dxe5 d6 exd6 Bxd6 Nf3 Nf6', title: { fa: 'هارتلاوب', en: 'Hartlaub' }, text: { fa: 'سیاه با ...d6 پیاده دوم را می‌دهد، اما فیل d6 و اسب f6 را سریع بیرون می‌آورد.', en: 'Black plays ...d6 and offers a second pawn but develops the bishop and knight quickly.' }, arrows: ['f8d6', 'g8f6'] }
  ],
  plans: {
    white: [
      { fa: 'پیاده را نگه دارید و با Nf3، Bf4 و e3 مهره‌ها را سالم بیرون بیاورید.', en: 'Keep the pawn and develop with Nf3, Bf4 and e3.' },
      { fa: 'مراقب ...Qb4+ و ...Qxb2 باشید و فیل را با دقت جابه‌جا کنید.', en: 'Watch for ...Qb4+ and ...Qxb2 and move the bishop carefully.' },
      { fa: 'بدون عجله، پیاده‌ی اضافه را نگه دارید و از تله‌ها دوری کنید.', en: 'Stay calm, keep the extra pawn and avoid the traps.' }
    ],
    black: [
      { fa: 'با ...Nc6 و ...Qe7 پیاده e5 را بگیرید.', en: 'Win the e5 pawn back with ...Nc6 and ...Qe7.' },
      { fa: 'برای تله‌ها آماده باشید، به ویژه ...Qb4+ و ...Qxb2.', en: 'Be ready for the traps, especially ...Qb4+ and ...Qxb2.' },
      { fa: 'اگر حریف دقیق بازی کند، مهره‌ها را سالم توسعه دهید و تلاش کنید جبران بگیرید.', en: 'If White plays accurately, develop soundly and look for compensation.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی: ...Nc6 و ...Qe7', en: 'Main line: ...Nc6 and ...Qe7' }, moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7', text: { fa: 'سیاه پیاده را پس می‌گیرد یا تلهٔ تاکتیکی می‌سازد.', en: 'Black wins the pawn back or sets a tactical trap.' } },
    { name: { fa: 'خط Bf4', en: 'Bf4 line' }, moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4', text: { fa: 'سیاه وزیر را فعال می‌کند. سفید باید بسیار دقیق باشد.', en: 'Black activates the queen. White must be very careful.' } },
    { name: { fa: 'خط Qd5', en: 'Qd5 line' }, moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Qd5 f6 exf6 Nxf6', text: { fa: 'سفید وزیر را به مرکز می‌آورد. سیاه با ...f6 جواب می‌دهد.', en: 'White centralises the queen. Black replies with ...f6.' } },
    { name: { fa: 'هارتلاوب', en: 'Hartlaub' }, moves: 'd4 e5 dxe5 d6 exd6 Bxd6 Nf3 Nf6', text: { fa: 'سیاه پیاده‌ای دیگر می‌دهد و با مهره‌ها فشار می‌آورد.', en: 'Black gives another pawn and presses with pieces.' } }
  ],
  traps: [
    { name: { fa: 'تلهٔ انگلوند', en: 'Englund Trap' }, moves: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Nxc3 Qxa1+', text: { fa: 'سفید به دام Qxb2 می‌افتد و پس از Qd2؟ رخ a1 را از دست می‌دهد.', en: 'White falls into ...Qxb2 and after Qd2? loses the a1 rook.' } }
  ],
  players: { fa: 'این گامبی به‌عنوان سلاح غافلگیری در بازی‌های سریع و باشگاهی دیده می‌شود.', en: 'It is seen as a surprise weapon in fast and club games.' },
  tips: [
    { fa: 'اگر با سفید هستید، بی‌دلیل وارد پیچیدگی نشوید و فقط مهره‌ها را سالم بیرون بیاورید.', en: 'As White, do not rush into complications; simply develop soundly.' },
    { fa: 'تله‌های وزیر b4 و b2 را حفظ کنید، چون در بازی سریع زیاد پیش می‌آیند.', en: 'Know the queen traps on b4 and b2 because they come up often in fast games.' },
    { fa: 'به‌عنوان سیاه، فقط در برابر بازیکنان ضعیف‌تر یا برای تفریح از آن استفاده کنید.', en: 'As Black, use it mainly for fun or against weaker opponents.' }
  ],
  sources: [
    { title: 'Englund Gambit (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Englund_Gambit' },
    { title: 'Englund Gambit (Chess.com)', url: 'https://www.chess.com/openings/Englund-Gambit' },
    { title: 'Englund Gambit (Lichess)', url: 'https://lichess.org/opening/Englund_Gambit' }
  ]
});
