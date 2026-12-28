// learn-A.js : Open Games (1.e4 e5)
LEARN.push({
  id: 'ruy-lopez', group: 'open', level: 3,
  name: { fa: 'روی لوپز', en: 'Ruy Lopez' },
  tagline: { fa: 'فیل b5 به اسب c6 فشار می‌آورد تا در درازمدت پیادهٔ e5 را سست کند.', en: 'The bishop on b5 pressures the c6 knight, aiming to weaken the e5 pawn in the long run.' },
  style: { fa: 'استراتژیک و پرنظریه', en: 'Strategic and theory-rich' },
  moves: 'e4 e5 Nf3 Nc6 Bb5',
  intro: [
    { fa: 'در روی لوپز سفید پس از رشد اسب و فیل، بلافاصله به e5 حمله نمی‌کند؛ فیل را روی b5 می‌گذارد تا اسب c6 را که از e5 دفاع می‌کند زیر فشار بگیرد. تهدید فوری نیست، اما فشار دائمی است.', en: 'White develops the knight and then puts the bishop on b5, where it eyes the c6 knight, the defender of e5. There is no immediate threat, but the pressure never goes away.' },
    { fa: 'بازی معمولاً به ساختارهای مرکزی بسته و جابه‌جایی آهستهٔ مهره‌ها می‌رسد. مهم‌ترین چیز درک طرح‌هاست: پیشروی c3 و d4، رخ در ستون e و جابه‌جایی اسب به سمت شاه.', en: 'Games often reach closed centres with slow manoeuvring. Understanding plans matters more than memory: the c3 and d4 break, a rook on the e-file, and knights rerouted toward the kingside.' },
    { fa: 'این گشایش برای کسانی مناسب است که از بازی موضعی و طولانی لذت می‌برند و حاضرند نظریهٔ زیادی بیاموزند.', en: 'It suits players who enjoy long positional struggles and are ready to learn a fair amount of theory.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 Nc6 Bb5', title: { fa: 'فشار بر مدافع e5', en: 'Pressure on the defender of e5' },
      text: { fa: 'فیل b5 به اسب c6 اشاره می‌کند. اگر اسب حذف شود، پیادهٔ e5 می‌تواند بی‌دفاع بماند. با این حال سیاه فعلاً می‌تواند آرام بماند چون Bxc6 پیاده را مجبور نمی‌کند رها شود.', en: 'The bishop on b5 points at the c6 knight. If that knight disappears, e5 may lose its guard. Black can stay calm for now, because Bxc6 does not win the pawn by force.' },
      arrows: ['b5c6', 'c6e5:r'], marks: ['e5:r'] },
    { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7', title: { fa: 'خط بسته', en: 'The Closed Ruy Lopez' },
      text: { fa: 'سیاه با a6 از سفید سؤال می‌کند و فیل به a4 عقب می‌رود. سفید قلعه می‌رود و سیاه با Be7 شاه خود را آماده می‌کند. این ساختار پایهٔ بیشتر بازی‌های روی لوپز است.', en: 'Black asks the bishop a question with a6 and it retreats to a4. White castles and Black prepares his own king with Be7. This set-up is the foundation of most Ruy Lopez games.' },
      arrows: ['a4c6', 'e1g1:y'], marks: ['a4'] },
    { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O', title: { fa: 'طرح مرکزی c3 و d4', en: 'The c3 and d4 plan' },
      text: { fa: 'فیل به b3 می‌رود و پیادهٔ c3 جای خانه برای اسب و آمادگی برای d4 می‌سازد. هدف سفید این است که با d4 مرکز را باز کند و از فیل‌ها و رخ e1 استفاده کند.', en: 'The bishop sits on b3 and the c3 pawn prepares d4. White wants to open the centre at the right moment and make use of the bishops and the rook on e1.' },
      arrows: ['c2c3', 'd2d4', 'b3f7:y'], marks: ['d4'] },
    { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5', title: { fa: 'حملهٔ مارشال', en: 'The Marshall Attack' },
      text: { fa: 'به‌جای d6 آرام، سیاه با d5 پیاده‌ای را فدا می‌کند تا در برابر شاه سفید فعالیت و حمله بگیرد. برای سفید پذیرفتن سخت و نیازمند دقت است و بیشتر نظریه از حفظ لازم دارد.', en: 'Instead of the quiet d6, Black sacrifices a pawn with d5 for activity and attacking chances against the white king. White must accept with care, and the line demands a lot of preparation.' },
      arrows: ['d7d5', 'e4d5:r'], marks: ['d5:r'] },
    { moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8', title: { fa: 'دیوار برلین', en: 'The Berlin Wall' },
      text: { fa: 'سیاه با Nf6 فوراً پاسخ می‌دهد و به پایان‌بازی بدون وزیر می‌رسد. شاه سیاه در مرکز می‌ماند ولی وزیران نیستند و ساختار محکم است. سفید برتری کوچک ساختاری دارد و سیاه دو فیل دارد.', en: 'Black answers at once with Nf6 and heads for a queenless endgame. The king stays in the centre, but without queens it is safe and the structure is solid. White has a small structural edge, Black has the two bishops.' },
      arrows: ['d6f5', 'd8d1:r'], marks: ['c6'] },
    { moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6', title: { fa: 'تعویض', en: 'The Exchange Variation' },
      text: { fa: 'سفید فیل را با اسب سیاه عوض می‌کند و پیاده‌های سیاه روی ستون c دوبل می‌شوند. ساختار سفید سالم‌تر است و در پایان‌بازی امتیاز دارد؛ سیاه با دو فیل و بازی فعال جبران می‌کند.', en: 'White trades the bishop for the knight and doubles Black’s c-pawns. White has the healthier pawn structure for the endgame, while Black gets the bishop pair and active play as compensation.' },
      arrows: ['b5c6', 'c7c6:r'], marks: ['c6:r', 'c7:r'] }
  ],
  plans: {
    white: [
      { fa: 'با c3 و d4 مرکز را در لحظهٔ مناسب باز کنید.', en: 'Prepare c3 and d4 and open the centre at the right moment.' },
      { fa: 'رخ را روی e1 و اسب را از d2 به f1 و g3 ببرید.', en: 'Place a rook on e1 and reroute the knight via d2 and f1 to g3.' },
      { fa: 'با h3 از فیل g4 جلوگیری کنید و فیل b3 را روی قطر a2-g8 نگه دارید.', en: 'Play h3 to stop ...Bg4 and keep the bishop on the a2-g8 diagonal.' },
      { fa: 'در خط تعویض، به پایان‌بازی با ساختار پیادهٔ بهتر فکر کنید.', en: 'In the Exchange, aim for an endgame with the better pawn structure.' }
    ],
    black: [
      { fa: 'پیاده‌های a6 و b5 را پیش ببرید تا فیل سفید جا کم بیاورد.', en: 'Use the a6 and b5 pawns to push the white bishop around.' },
      { fa: 'با d6 و Be7 جمع‌وجور بازی کنید و منتظر ...d5 یا ...Na5 بمانید.', en: 'Build a compact set-up with ...d6 and ...Be7 and wait for ...d5 or ...Na5.' },
      { fa: 'اسب را از a5 یا b8 به c4 و d7 بیاورید و مرکز را زیر نظر بگیرید.', en: 'Reroute the queenside knight through a5 or b8 and d7 to keep an eye on the centre.' },
      { fa: 'اگر پیاده‌ها دوبل شدند، فعالیت فیل‌ها را جبران بدانید.', en: 'If your pawns get doubled, play for the activity of the bishops.' }
    ]
  },
  variations: [
    { name: { fa: 'دفاع مورفی', en: 'Morphy Defense' }, moves: 'e4 e5 Nf3 Nc6 Bb5 a6', text: { fa: 'متداول‌ترین پاسخ: سیاه فوراً از فیل می‌خواهد تصمیم بگیرد.', en: 'The most common reply: Black immediately forces the bishop to decide.' } },
    { name: { fa: 'تعویض', en: 'Exchange Variation' }, moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6', text: { fa: 'سفید ساختار پیادهٔ سیاه را خراب می‌کند و به پایان‌بازی فکر می‌کند.', en: 'White damages Black’s pawn structure and plays for the endgame.' } },
    { name: { fa: 'خط بسته', en: 'Closed Variation' }, moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7', text: { fa: 'خط اصلی با بازی موضعی و طرح‌های بلندمدت.', en: 'The main line with positional play and long-term plans.' } },
    { name: { fa: 'حملهٔ مارشال', en: 'Marshall Attack' }, moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5', text: { fa: 'گامبی پیاده سیاه برای رسیدن به حمله.', en: 'Black’s pawn gambit in search of an attack.' } },
    { name: { fa: 'خط باز', en: 'Open Variation' }, moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4', text: { fa: 'سیاه پیادهٔ e4 را می‌گیرد و بازی را باز و تاکتیکی می‌کند.', en: 'Black grabs the e4 pawn and the game becomes open and tactical.' } },
    { name: { fa: 'دفاع برلین', en: 'Berlin Defense' }, moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6', text: { fa: 'پاسخ سخت و مطمئن که اغلب به پایان‌بازی می‌رسد.', en: 'A sturdy and reliable reply that often leads to an endgame.' } },
    { name: { fa: 'دیوار برلین', en: 'Berlin Wall' }, moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8', text: { fa: 'پایان‌بازی بدون وزیر؛ سیاه دو فیل دارد و سفید ساختار بهتر.', en: 'The queenless endgame: Black has the two bishops, White a better structure.' } },
    { name: { fa: 'دفاع کلاسیک', en: 'Classical Defense' }, moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5', text: { fa: 'سیاه فیل را فعال رشد می‌دهد و به f2 فشار می‌آورد.', en: 'Black develops the bishop actively and eyes f2.' } },
    { name: { fa: 'دفاع اشتاینیتز', en: 'Steinitz Defense' }, moves: 'e4 e5 Nf3 Nc6 Bb5 d6', text: { fa: 'دفاع سفت و قدیمی که e5 را با پیاده نگه می‌دارد.', en: 'A solid, old-fashioned defence that holds e5 with a pawn.' } },
    { name: { fa: 'گامبی شلیمان', en: 'Schliemann Defense' }, moves: 'e4 e5 Nf3 Nc6 Bb5 f5', text: { fa: 'ضدحملهٔ تیز با f5؛ بازی دو لبه و ریسک‌دار.', en: 'A sharp counter-attack with ...f5; double-edged and risky.' } }
  ],
  traps: [
    { name: { fa: 'تله کشتی نوح', en: 'Noah’s Ark Trap' }, moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4', text: { fa: 'اگر سفید پیاده را بگیرد و وزیر را بیرون بیاورد، پیاده‌های c و b فیل b3 را محبوس می‌کنند و فیل از دست می‌رود.', en: 'If White grabs the pawn and brings the queen out, the c- and b-pawns trap the bishop on b3 and it is lost.' } }
  ],
  players: { fa: 'روی لوپز در همهٔ سطوح بازی می‌شود و از قدیمی‌ترین گشایش‌های آموزشی است.', en: 'The Ruy Lopez is played at every level and is one of the oldest openings still studied closely.' },
  tips: [
    { fa: 'ابتدا خط بسته را از نظر طرح بیاموزید، نه با حفظ خط‌های بلند.', en: 'Learn the Closed line by its plans first, not by memorising long lines.' },
    { fa: 'اگر با سیاه از نظریه نمی‌ترسید، دیوار برلین انتخاب مطمئنی است.', en: 'As Black, the Berlin Wall is a safe choice if you want less theory.' },
    { fa: 'حواستان باشد که Bxc6 همیشه e5 را نمی‌برد؛ ابتدا تاکتیک را حساب کنید.', en: 'Remember that Bxc6 does not always win e5; calculate the tactics first.' }
  ],
  sources: [
    { title: 'Wikibooks: Chess / Ruy Lopez', url: 'https://en.wikibooks.org/wiki/Chess/Ruy_Lopez' },
    { title: 'Wikipedia: Ruy Lopez', url: 'https://en.wikipedia.org/wiki/Ruy_Lopez' },
    { title: 'Wikiwand: Open Game', url: 'https://www.wikiwand.com/en/articles/Open_Game' },
    { title: 'Chessworld: Open Game guide', url: 'https://www.chessworld.net/open-game.asp' }
  ]
});

LEARN.push({
  id: 'italian-game', group: 'open', level: 1,
  name: { fa: 'بازی ایتالیایی', en: 'Italian Game' },
  tagline: { fa: 'فیل c4 مستقیم به f7، نقطهٔ ضعیف سیاه، نشانه می‌رود.', en: 'The bishop on c4 aims straight at f7, Black’s weak point.' },
  style: { fa: 'طبیعی و قابل فهم', en: 'Natural and easy to understand' },
  moves: 'e4 e5 Nf3 Nc6 Bc4',
  intro: [
    { fa: 'سفید مهره‌ها را سریع و طبیعی رشد می‌دهد: اسب، فیل به c4، قلعه‌رفتن. فیل c4 به f7 نگاه می‌کند، خانه‌ای که فقط شاه از آن دفاع می‌کند.', en: 'White develops quickly and naturally: knight, bishop to c4, then castling. The bishop looks at f7, a square defended only by the king.' },
    { fa: 'سیاه دو راه اصلی دارد: Bc5 (جوکو پیانو، بازی آرام) یا Nf6 (دو اسب، بازی تیز). گامبی ایوانز هم راه تهاجمی سفید در برابر Bc5 است.', en: 'Black has two main replies: ...Bc5 (Giuoco Piano, a quiet game) or ...Nf6 (Two Knights, sharper). The Evans Gambit is White’s aggressive try against ...Bc5.' },
    { fa: 'برای شروع‌کنندگان عالی است چون اصول گشایش را یاد می‌دهد: مرکز، رشد مهره‌ها، ایمنی شاه.', en: 'It is excellent for beginners because it teaches the basic principles: centre, development and king safety.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 Nc6 Bc4', title: { fa: 'فشار بر f7', en: 'Pressure on f7' },
      text: { fa: 'فیل c4 از همان ابتدا نقطهٔ f7 را هدف می‌گیرد. سفید هنوز برنامهٔ مشخصی لازم ندارد؛ فقط رشد را ادامه می‌دهد و قلعه می‌رود.', en: 'From the very first moves the bishop eyes f7. White needs no sharp plan yet; he just keeps developing and castles.' },
      arrows: ['c4f7:r'], marks: ['f7:r'] },
    { moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O', title: { fa: 'جوکو پیانوی آرام', en: 'The slow Giuoco Pianissimo' },
      text: { fa: 'سفید با c3 و d3 بازی را بسته نگه می‌دارد و اسب را از طریق d2 یا بعداً با h3 و Re1 آماده می‌کند. هدف: ساختن بازی بلندمدت و آماده کردن d4.', en: 'White plays c3 and d3, keeping things solid, and later reroutes the queenside knight. The aim is a long manoeuvring game with d4 prepared.' },
      arrows: ['c2c3', 'd3d4:y'], marks: ['d3'] },
    { moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', title: { fa: 'خط اصلی جوکو پیانو', en: 'The Giuoco Piano main line' },
      text: { fa: 'سفید مرکز بزرگ می‌سازد و سیاه با کیش Bb4 پاسخ می‌دهد. سفید باید با فیل یا اسب جلوی کیش را بگیرد و در عوض مرکز پیاده‌ای قوی نگه دارد.', en: 'White builds a big pawn centre and Black answers with the check ...Bb4+. White must block with a minor piece and keeps a strong centre in return.' },
      arrows: ['d4d5:y', 'b4e1:r'], marks: ['d4'] },
    { moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4', title: { fa: 'گامبی ایوانز', en: 'The Evans Gambit' },
      text: { fa: 'سفید با b4 پیاده‌ای فدا می‌کند تا زمان بگیرد. پس از c3 و d4 مرکز عظیمی می‌سازد و مهره‌ها سریع رشد می‌کنند. این گامبی بازی را سریع و تهاجمی می‌کند.', en: 'White sacrifices the b-pawn to gain time. After c3 and d4 he has a large centre and fast development, which makes the game quick and aggressive.' },
      arrows: ['b2b4', 'c2c3', 'd2d4'], marks: ['d4'] },
    { moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7', title: { fa: 'جگر سرخ‌شده', en: 'The Fried Liver Attack' },
      text: { fa: 'پس از Ng5 و d5، اگر سیاه با اسب d5 را پس بگیرد، سفید با Nxf7 دست به قربانی می‌زند و شاه را به مرکز می‌کشد. این خط تیز است و سیاه می‌تواند با ...Na5 از آن بپرهیزد.', en: 'After Ng5 and ...d5, if Black recaptures with the knight, White sacrifices with Nxf7 and drags the king into the open. The line is sharp, and Black can avoid it with ...Na5.' },
      arrows: ['g5f7:r', 'c4f7:r'], marks: ['f7:r'] },
    { moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6 d4', title: { fa: 'پاسخ Na5', en: 'The ...Na5 reply' },
      text: { fa: 'سیاه پیاده‌ای فدا می‌کند اما فیل c4 را کنار می‌زند. سفید پیاده اضافه دارد، سیاه فعالیت و مهره‌های رشدیافته. بازی برای هر دو طرف پیچیده است.', en: 'Black gives up a pawn but chases away the c4 bishop. White is a pawn up, Black has activity and developed pieces. The game is rich for both sides.' },
      arrows: ['c6a5', 'b5e2:y'], marks: ['a5'] }
  ],
  plans: {
    white: [
      { fa: 'سریع رشد کنید و قلعه بروید؛ سپس c3 و d3 یا d4 را انتخاب کنید.', en: 'Develop quickly and castle; then pick c3 with d3 or d4.' },
      { fa: 'اسب b1 را از d2 به f1 و g3 یا به c3 برسانید.', en: 'Bring the b1 knight to c3, or to g3 via d2 and f1.' },
      { fa: 'با گامبی ایوانز یا c3-d4 مرکز بزرگ بسازید.', en: 'Build a big centre with the Evans Gambit or c3 and d4.' },
      { fa: 'روی f7 و قطر a2-g8 فشار نگه دارید.', en: 'Keep pressure on f7 and on the a2-g8 diagonal.' }
    ],
    black: [
      { fa: 'با Bc5 و Nf6 رشد کنید و سریع قلعه بروید.', en: 'Develop with ...Bc5 and ...Nf6 and castle quickly.' },
      { fa: 'پیشروی ...d5 را در لحظهٔ مناسب برای برابری آماده کنید.', en: 'Prepare ...d5 at the right moment to equalize.' },
      { fa: 'در برابر Ng5 از تهدید f7 آگاه باشید و ...d5 یا ...Na5 را بشناسید.', en: 'Against Ng5, respect the f7 threat and know ...d5 and ...Na5.' },
      { fa: 'فیل را در برابر c3 و d4 با ...Bb6 یا ...Bb4+ فعال نگه دارید.', en: 'Keep the bishop active against c3 and d4 with ...Bb6 or ...Bb4+.' }
    ]
  },
  variations: [
    { name: { fa: 'جوکو پیانو', en: 'Giuoco Piano' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5', text: { fa: 'بازی کلاسیک و متقارن؛ هر دو فیل روی قطرهای فعال.', en: 'The classical, symmetrical set-up with both bishops on active diagonals.' } },
    { name: { fa: 'جوکو پیانو: خط اصلی', en: 'Giuoco Piano: Main Line' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4', text: { fa: 'سفید مرکز را باز می‌کند و سیاه با exd4 پاسخ می‌دهد.', en: 'White opens the centre and Black answers with ...exd4.' } },
    { name: { fa: 'جوکو پیانوی آرام', en: 'Giuoco Pianissimo' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', text: { fa: 'سفید با d3 بازی را آرام و مانوری می‌کند.', en: 'White plays d3 for a slow, manoeuvring game.' } },
    { name: { fa: 'گامبی ایوانز', en: 'Evans Gambit' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4', text: { fa: 'پیاده‌ای در برابر زمان و مرکز.', en: 'A pawn given for time and the centre.' } },
    { name: { fa: 'دفاع دو اسب', en: 'Two Knights Defense' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6', text: { fa: 'سیاه به‌جای دفاع، ضدحمله می‌کند و e4 را هدف می‌گیرد.', en: 'Black counters rather than defends and targets e4.' } },
    { name: { fa: 'دو اسب: حملهٔ Ng5', en: 'Two Knights: Ng5' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5', text: { fa: 'سفید مستقیم به f7 حمله می‌کند و سیاه باید دقیق پاسخ دهد.', en: 'White strikes f7 directly and Black must answer precisely.' } },
    { name: { fa: 'حملهٔ جگر سرخ‌شده', en: 'Fried Liver Attack' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7', text: { fa: 'قربانی اسب برای حمله به شاه سیاه.', en: 'A knight sacrifice to hunt the black king.' } },
    { name: { fa: 'دفاع مجارستانی', en: 'Hungarian Defense' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Be7', text: { fa: 'پاسخ محکم اما منفعل که بازی را آرام نگه می‌دارد.', en: 'A solid but passive reply that keeps things quiet.' } }
  ],
  traps: [
    { name: { fa: 'تله لگال', en: 'Légal’s Mate' }, moves: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#', text: { fa: 'اگر سیاه فیل را به g4 ببرد و اسب e5 را نادیده بگیرد، سفید وزیر را فدا می‌کند و با مهره‌های سبک مات می‌دهد.', en: 'If Black pins the knight with ...Bg4 and ignores e5, White sacrifices the queen and mates with minor pieces.' } },
    { name: { fa: 'اشتباه Nxd5 در Ng5', en: 'The ...Nxd5 mistake' }, moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7', text: { fa: 'گرفتن مستقیم با اسب سیاه را به خط جگر سرخ‌شده می‌کشاند که برای سیاه خطرناک است.', en: 'The natural recapture with the knight walks into the Fried Liver, which is dangerous for Black.' } }
  ],
  players: { fa: 'بازی ایتالیایی از قدیمی‌ترین گشایش‌های مکتوب است و در همهٔ سطوح، به‌ویژه در بازی‌های باشگاهی، دیده می‌شود.', en: 'The Italian is among the oldest recorded openings and is seen at all levels, especially in club games.' },
  tips: [
    { fa: 'برای شروع، جوکو پیانوی آرام (c3 و d3) را یاد بگیرید.', en: 'To start, learn the quiet Giuoco Pianissimo (c3 and d3).' },
    { fa: 'پیش از Ng5 مطمئن شوید که سیاه نمی‌تواند با ...d5 پاسخ دهد.', en: 'Before playing Ng5, make sure you know how Black answers with ...d5.' },
    { fa: 'با سیاه روی f7 حواس‌جمع باشید و زود قلعه بروید.', en: 'As Black, watch f7 and castle early.' }
  ],
  sources: [
    { title: 'Wikipedia: Italian Game', url: 'https://en.wikipedia.org/wiki/Italian_Game' },
    { title: 'Wikipedia: Giuoco Piano', url: 'https://en.wikipedia.org/wiki/Giuoco_Piano' },
    { title: 'Wikiwand: Open Game', url: 'https://www.wikiwand.com/en/articles/Open_Game' },
    { title: 'Chessworld: Open Game guide', url: 'https://www.chessworld.net/open-game.asp' }
  ]
});

LEARN.push({
  id: 'scotch-game', group: 'open', level: 2,
  name: { fa: 'بازی اسکاتلندی', en: 'Scotch Game' },
  tagline: { fa: 'سفید با d4 مرکز را فوراً باز می‌کند.', en: 'White opens the centre at once with d4.' },
  style: { fa: 'مستقیم و باز', en: 'Direct and open' },
  moves: 'e4 e5 Nf3 Nc6 d4 exd4',
  intro: [
    { fa: 'در بازی اسکاتلندی سفید بی‌درنگ با d4 مرکز را به چالش می‌کشد. پس از تعویض پیاده‌ها، اسب سفید روی d4 مستقر می‌شود و بازی باز می‌ماند.', en: 'In the Scotch, White challenges the centre immediately with d4. After the pawn exchange the white knight lands on d4 and the position stays open.' },
    { fa: 'برخلاف روی لوپز، نیازی به حفظ طرح‌های پیچیده نیست؛ ایده‌ها ساده‌اند: رشد سریع و استفاده از فضا.', en: 'Unlike the Ruy Lopez, there is little long-term theory to digest. The ideas are simple: quick development and use of space.' },
    { fa: 'مناسب کسانی است که بازی باز و روشن را دوست دارند.', en: 'It suits players who like open, clear play.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 Nc6 d4', title: { fa: 'ضربه به مرکز', en: 'Striking the centre' },
      text: { fa: 'پیادهٔ d4 به e5 حمله می‌کند. اگر سیاه کاری نکند، سفید با dxe5 یا d5 فضا می‌گیرد.', en: 'The d4 pawn attacks e5. If Black does nothing, White gains ground with dxe5 or d5.' },
      arrows: ['d4e5:r'], marks: ['e5:r'] },
    { moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', title: { fa: 'اسب بر d4', en: 'The knight on d4' },
      text: { fa: 'اسب d4 مرکز را کنترل می‌کند و به c6 نگاه می‌کند. سیاه معمولاً اسب c6 را حفظ می‌کند یا آن را تعویض می‌کند.', en: 'The d4 knight controls the centre and eyes c6. Black normally keeps the c6 knight or exchanges it.' },
      arrows: ['d4c6:y', 'c6d4'], marks: ['d4'] },
    { moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4', title: { fa: 'خط کلاسیک', en: 'The Classical line' },
      text: { fa: 'سیاه با Bc5 فشار می‌آورد و Qf6 به d4 نگاه می‌کند. سفید با Be3 و c3 اسب را پشتیبانی می‌کند و بعد فیل را روی c4 می‌گذارد.', en: 'Black pressures d4 with ...Bc5 and ...Qf6. White supports the knight with Be3 and c3 and then develops the bishop to c4.' },
      arrows: ['c5d4:r', 'f6d4:r'], marks: ['d4:r'] },
    { moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4', title: { fa: 'خط میزس', en: 'The Mieses Variation' },
      text: { fa: 'با Nxc6 و e5 سفید اسب را بیرون می‌راند و ساختار پیادهٔ سیاه را خراب می‌کند. اما سیاه فعالیت دارد و سفید باید با c4 اسب d5 را بیرون کند.', en: 'With Nxc6 and e5 White drives the knight away and damages Black’s pawns. Black has activity though, and White needs c4 to kick the d5 knight.' },
      arrows: ['e4e5', 'c2c4', 'e7e5:r'], marks: ['c6:r', 'c7:r'] },
    { moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3', title: { fa: 'گامبی اسکاتلندی', en: 'The Scotch Gambit' },
      text: { fa: 'سفید به‌جای گرفتن d4 فیل را رشد می‌دهد. با c3 می‌تواند پیاده‌ای فدا کند یا بعداً d4 را بگیرد. بازی شبیه ایتالیایی تیز است.', en: 'White develops the bishop instead of recapturing at once. With c3 he can offer a pawn or take on d4 later. The game feels like a sharp Italian.' },
      arrows: ['c4f7:y', 'c2c3'], marks: ['f7'] }
  ],
  plans: {
    white: [
      { fa: 'اسب d4 را با Be3 و c3 یا Nb3 پشتیبانی کنید.', en: 'Support the d4 knight with Be3 and c3, or retreat it to b3.' },
      { fa: 'فیل را روی c4 بگذارید و به f7 فشار بیاورید.', en: 'Put the bishop on c4 and press on f7.' },
      { fa: 'در خط میزس پیشروی e5 را حفظ کنید و ساختار سیاه را هدف بگیرید.', en: 'In the Mieses, keep the e5 pawn and target Black’s doubled pawns.' },
      { fa: 'پس از رشد، قلعه بروید و رخ‌ها را به مرکز ببرید.', en: 'Castle after developing and bring the rooks to the centre.' }
    ],
    black: [
      { fa: 'با Bc5 یا Nf6 مهره‌ها را فعال رشد دهید.', en: 'Develop actively with ...Bc5 or ...Nf6.' },
      { fa: 'روی d4 فشار بیاورید و در صورت امکان ...d5 را بزنید.', en: 'Pressure d4 and aim for ...d5 when possible.' },
      { fa: 'اگر وزیر زود بیرون آمد، مراقب تهدید اسب و فیل باشید.', en: 'If you bring the queen out early, watch for tempo-gaining knight and bishop moves.' },
      { fa: 'پس از تعویض اسب‌ها، ضعف‌های سفید را در مرکز پیدا کنید.', en: 'After knight exchanges, look for weaknesses in White’s centre.' }
    ]
  },
  variations: [
    { name: { fa: 'بازی اسکاتلندی', en: 'Scotch Game' }, moves: 'e4 e5 Nf3 Nc6 d4 exd4', text: { fa: 'پایهٔ همهٔ خط‌ها: سیاه پیاده را می‌گیرد.', en: 'The base of all lines: Black takes the pawn.' } },
    { name: { fa: 'خط کلاسیک', en: 'Classical' }, moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5', text: { fa: 'سیاه به اسب d4 فشار می‌آورد.', en: 'Black pressures the d4 knight.' } },
    { name: { fa: 'خط میزس', en: 'Mieses Variation' }, moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5', text: { fa: 'سفید ساختار پیادهٔ سیاه را خراب می‌کند و فضا می‌گیرد.', en: 'White ruins Black’s pawn structure and takes space.' } },
    { name: { fa: 'گامبی اسکاتلندی', en: 'Scotch Gambit' }, moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4', text: { fa: 'فیل زودتر از اسب رشد می‌کند.', en: 'The bishop develops before the knight recaptures.' } },
    { name: { fa: 'گونهٔ اشتاینیتز', en: 'Steinitz Variation' }, moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4', text: { fa: 'سیاه زود وزیر را بیرون می‌آورد و به e4 و d4 حمله می‌کند.', en: 'Black brings the queen out early to attack e4 and d4.' } },
    { name: { fa: 'چهار اسب اسکاتلندی', en: 'Four Knights Scotch' }, moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4', text: { fa: 'همان ایده با اسب‌های رشدیافته.', en: 'The same idea, reached with both knights already out.' } }
  ],
  traps: [],
  players: { fa: 'بازی اسکاتلندی از نظر ساختار یک جایگزین مستقیم‌تر برای روی لوپز و ایتالیایی است و در سطوح باشگاهی و بالاتر دیده می‌شود.', en: 'The Scotch is a more direct alternative to the Ruy Lopez and Italian, used at club level and above.' },
  tips: [
    { fa: 'پس از Nxd4 قبل از هر کار به تهدیدهای سیاه روی d4 و c3 نگاه کنید.', en: 'After Nxd4, check Black’s threats on d4 before anything else.' },
    { fa: 'اگر سیاه با Qh4 بازی کرد، رشد مهره‌ها را فراموش نکنید.', en: 'If Black plays ...Qh4, keep developing and use tempo moves.' },
    { fa: 'با سیاه، ...Bc5 و ...Nf6 را به‌عنوان پاسخ‌های اصلی بشناسید.', en: 'As Black, know ...Bc5 and ...Nf6 as the main replies.' }
  ],
  sources: [
    { title: '365chess: Scotch Game guide', url: 'https://365chess.com/chess-openings/Scotch-Game' },
    { title: 'Wikipedia: Scotch Game', url: 'https://en.wikipedia.org/wiki/Scotch_Game' },
    { title: 'Wikiwand: Open Game', url: 'https://www.wikiwand.com/en/articles/Open_Game' }
  ]
});

LEARN.push({
  id: 'four-knights', group: 'open', level: 1,
  name: { fa: 'بازی چهار اسب', en: 'Four Knights Game' },
  tagline: { fa: 'هر دو طرف با اسب‌ها به‌طور متقارن رشد می‌کنند.', en: 'Both sides develop their knights symmetrically.' },
  style: { fa: 'متقارن و محکم', en: 'Symmetrical and solid' },
  moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6',
  intro: [
    { fa: 'پس از رشد چهار اسب، بازی متعادل و ساده است. مرکز هنوز بسته‌تر از بازی‌های دیگر است و هر دو طرف می‌توانند تصمیم بگیرند فیل‌ها کجا بروند.', en: 'After all four knights come out, the game is balanced and simple. Each side decides where the bishops go.' },
    { fa: 'خانوادهٔ بزرگ‌تر شامل بازی سه اسب و پونزیانی هم می‌شود که سفید در آن‌ها مسیر متفاوتی برمی‌گزیند.', en: 'The wider family also includes the Three Knights and the Ponziani, in which White chooses a different path.' },
    { fa: 'برای کسی که می‌خواهد بدون یادگیری نظریهٔ زیاد بازی سالمی داشته باشد مناسب است.', en: 'It suits a player who wants a sound game without heavy theory.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 Nc6 Nc3', title: { fa: 'بازی سه اسب', en: 'Three Knights' },
      text: { fa: 'سفید به‌جای فیل، اسب دوم را رشد می‌دهد. این حرکت از e4 محافظت می‌کند و گزینه‌های بعدی را باز می‌گذارد.', en: 'White develops the second knight before any bishop. It guards e4 and leaves options open.' },
      arrows: ['c3e4:y'], marks: ['e4'] },
    { moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6', title: { fa: 'چهار اسب', en: 'Four Knights' },
      text: { fa: 'سیاه همان کار را می‌کند. حالا فیل‌ها آزادند: سفید می‌تواند Bb5، d4 یا Bc4 را انتخاب کند.', en: 'Black copies. Now the bishops are free: White can pick Bb5, d4 or Bc4.' },
      arrows: ['f1b5:y', 'd2d4:y'], marks: ['c3', 'f3', 'c6', 'f6'] },
    { moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 Bxc3 bxc3 d6 Bg5 Ne7', title: { fa: 'چهار اسب اسپانیایی', en: 'The Spanish Four Knights' },
      text: { fa: 'هر دو فیل مقابل اسب‌ها قرار می‌گیرند. سفید پیاده‌های دوبل c دارد اما فیل‌ها را حفظ می‌کند. سیاه هم ساختار محکمی دارد.', en: 'Both bishops pin knights. White gets doubled c-pawns but keeps pieces active; Black has a sturdy structure too.' },
      arrows: ['b5c6', 'b4c3', 'g5f6'], marks: ['c3'] },
    { moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5', title: { fa: 'چهار اسب اسکاتلندی', en: 'The Scotch Four Knights' },
      text: { fa: 'سفید مرکز را باز می‌کند و بازی تیزتر می‌شود. پس از تعویض اسب‌ها، سیاه با d5 مرکز را به چالش می‌کشد و بازی تعادل پیدا می‌کند.', en: 'White opens the centre and the game gets sharper. After the knight exchange Black challenges with ...d5 and the position is balanced.' },
      arrows: ['d4c6', 'd7d5'], marks: ['d5'] },
    { moves: 'e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Ne7 Nxe5', title: { fa: 'پونزیانی', en: 'The Ponziani' },
      text: { fa: 'سفید با c3 می‌خواهد d4 بزند و مرکز بزرگی بسازد. سیاه می‌تواند پیاده e4 را بگیرد یا با d5 پاسخ دهد. این خط کم‌نظریه و غیرمنتظره است.', en: 'White prepares d4 with c3 to get a big centre. Black can take e4 or answer with ...d5. The line is little-known and unusual.' },
      arrows: ['c2c3', 'd3d4'], marks: ['e4'] }
  ],
  plans: {
    white: [
      { fa: 'اگر بازی آرام می‌خواهید Bb5 و قلعه‌رفتن را انتخاب کنید.', en: 'For a calm game, choose Bb5 and castle.' },
      { fa: 'اگر بازی باز می‌خواهید d4 را بزنید.', en: 'For an open game, play d4.' },
      { fa: 'فیل g5 را به اسب f6 فشار بدهید.', en: 'Pin the f6 knight with Bg5.' },
      { fa: 'مراقب پیاده‌های دوبل و خانه‌های ضعیف باشید.', en: 'Watch for doubled pawns and weak squares.' }
    ],
    black: [
      { fa: 'متقارن بازی کنید و ...Bb4 را با فشار روی c3 به کار ببرید.', en: 'Mirror White and use ...Bb4 to pressure c3.' },
      { fa: 'در خطوط باز، ...d5 را در زمان مناسب بزنید.', en: 'In open lines, strike with ...d5 at the right moment.' },
      { fa: 'شاه را زود قلعه ببرید و اسب e7 را فعال کنید.', en: 'Castle early and activate the knight via e7.' },
      { fa: 'برای تعویض اسب‌ها آماده باشید و ساختار را سالم نگه دارید.', en: 'Be ready to trade knights and keep your structure healthy.' }
    ]
  },
  variations: [
    { name: { fa: 'بازی اسب‌ها', en: 'King’s Knight: Normal' }, moves: 'e4 e5 Nf3 Nc6', text: { fa: 'نقطهٔ شروع تمام خط‌های زیر.', en: 'The starting point of all the lines below.' } },
    { name: { fa: 'بازی سه اسب', en: 'Three Knights Game' }, moves: 'e4 e5 Nf3 Nc6 Nc3', text: { fa: 'سفید اسب را رشد می‌دهد و بازی را منعطف نگه می‌دارد.', en: 'White develops the knight and stays flexible.' } },
    { name: { fa: 'سه اسب: اشتاینیتز', en: 'Three Knights: Steinitz' }, moves: 'e4 e5 Nf3 Nc6 Nc3 g6 d4 exd4 Nd5', text: { fa: 'سیاه فیل را به g7 می‌برد و سفید با Nd5 مرکز را کنترل می‌کند.', en: 'Black fianchettoes and White meets it with Nd5 and central control.' } },
    { name: { fa: 'بازی چهار اسب', en: 'Four Knights Game' }, moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6', text: { fa: 'پایهٔ بازی متقارن.', en: 'The base of the symmetrical game.' } },
    { name: { fa: 'چهار اسب اسپانیایی', en: 'Spanish Variation' }, moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', text: { fa: 'فیل b5 اسب c6 را زیر فشار می‌گیرد.', en: 'The bishop pins the c6 knight.' } },
    { name: { fa: 'چهار اسب اسپانیایی: روبینشتاین', en: 'Spanish: Rubinstein' }, moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4', text: { fa: 'سیاه به‌جای Bb4 اسب را به d4 می‌برد.', en: 'Black places the knight on d4 instead of pinning.' } },
    { name: { fa: 'چهار اسب اسکاتلندی', en: 'Scotch Variation' }, moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4', text: { fa: 'مرکز باز می‌شود و بازی تیزتر است.', en: 'The centre opens and the game is sharper.' } },
    { name: { fa: 'چهار اسب ایتالیایی', en: 'Italian Four Knights' }, moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bc4', text: { fa: 'فیل c4 روی f7 فشار می‌آورد.', en: 'The bishop on c4 presses f7.' } },
    { name: { fa: 'پونزیانی', en: 'Ponziani Opening' }, moves: 'e4 e5 Nf3 Nc6 c3', text: { fa: 'سفید به‌جای اسب c3 را می‌زند تا d4 بسازد.', en: 'White plays c3 to build d4.' } },
    { name: { fa: 'پونزیانی: d5', en: 'Ponziani: ...d5' }, moves: 'e4 e5 Nf3 Nc6 c3 d5 Qa4 f6', text: { fa: 'سیاه مرکز را می‌گیرد و پس از Qa4 با f6 از e5 دفاع می‌کند.', en: 'Black strikes in the centre and defends e5 with ...f6 after Qa4.' } }
  ],
  traps: [],
  players: { fa: 'بازی چهار اسب برای رسیدن به تعادل مناسب است و در سطوح مختلف دیده می‌شود.', en: 'The Four Knights is chosen for solid equality and appears at many levels.' },
  tips: [
    { fa: 'با سفید، Bb5 و d3 مسیر امن است؛ d4 مسیر تیزتر.', en: 'With White, Bb5 and d3 is safe; d4 is the sharper path.' },
    { fa: 'با سیاه، به قطرهٔ فیل b5 و پیاده‌های دوبل توجه کنید.', en: 'As Black, mind the bishop pin on b5 and potential doubled pawns.' },
    { fa: 'برای پونزیانی، فضای مرکز و d4 را فراموش نکنید.', en: 'In the Ponziani, remember the centre and the d4 break.' }
  ],
  sources: [
    { title: 'Wikipedia: Four Knights Game', url: 'https://en.wikipedia.org/wiki/Four_Knights_Game' },
    { title: 'Wikipedia: Three Knights Opening', url: 'https://en.wikipedia.org/wiki/Three_Knights_Opening' },
    { title: 'Wikipedia: Ponziani Opening', url: 'https://en.wikipedia.org/wiki/Ponziani_Opening' },
    { title: 'Chessworld: Open Game guide', url: 'https://www.chessworld.net/open-game.asp' }
  ]
});

LEARN.push({
  id: 'petrov', group: 'open', level: 2,
  name: { fa: 'دفاع پتروف', en: 'Petrov’s Defense' },
  tagline: { fa: 'سیاه به‌جای دفاع از e5، به e4 ضدحمله می‌کند.', en: 'Instead of defending e5, Black counter-attacks e4.' },
  style: { fa: 'محکم و متقارن', en: 'Solid and symmetrical' },
  moves: 'e4 e5 Nf3 Nf6',
  intro: [
    { fa: 'سیاه پس از Nf3 به‌جای دفاع از e5، اسب را به f6 می‌برد و به e4 حمله می‌کند. سفید نباید به‌سادگی e5 را بگیرد و بعد به‌دقت ادامه دهد.', en: 'After Nf3, Black counter-attacks e4 with ...Nf6 instead of defending e5. White must not grab greedily and must then play precisely.' },
    { fa: 'اگر سفید Nxe5 بزند، سیاه با d6 اسب را بیرون می‌راند و سپس e4 را پس می‌گیرد. نتیجه معمولاً بازی متقارن و محکم است.', en: 'If White plays Nxe5, Black drives the knight back with ...d6 and then takes on e4. The result is usually a solid, symmetrical game.' },
    { fa: 'این دفاع برای کسی مناسب است که برابری مطمئن را به پیچیدگی ترجیح می‌دهد.', en: 'It suits a player who prefers safe equality to complications.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 Nf6', title: { fa: 'ضدحمله به e4', en: 'Counter-attack on e4' },
      text: { fa: 'اسب f6 به e4 حمله می‌کند. سیاه e5 را بی‌دفاع می‌گذارد، چون در صورت Nxe5 پاسخ آماده دارد.', en: 'The knight attacks e4. Black leaves e5 hanging on purpose, because Nxe5 can be answered.' },
      arrows: ['f6e4:r', 'f3e5:y'], marks: ['e4:r', 'e5'] },
    { moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4', title: { fa: 'خط کلاسیک', en: 'The Classical line' },
      text: { fa: 'پس از Nxe5 سیاه با d6 اسب را بیرون می‌راند. سفید باید با Nf3 عقب برود و سیاه پیادهٔ e4 را پس می‌گیرد. اگر سفید خیلی طمع کند و Nxe4 نخورد، بازی را از دست می‌دهد.', en: 'After Nxe5 Black kicks the knight with ...d6. White retreats with Nf3 and Black recaptures on e4. Move order matters: the knight must retreat before ...Nxe4.' },
      arrows: ['d6e5', 'f6e4'], marks: ['e4'] },
    { moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4', title: { fa: 'خط اصلی', en: 'The main line' },
      text: { fa: 'با d4 و Bd3 سفید مرکز را پیاده‌ای سالم می‌کند. سیاه با d5 می‌گیرد و هر دو شاه را امن می‌کنند. سفید برای برتری کوچک با c4 فضا می‌گیرد.', en: 'White gets a healthy centre with d4 and Bd3, Black replies with ...d5, and both kings are safe. White seeks a small edge with c4 and space.' },
      arrows: ['c2c4', 'e4d6:y'], marks: ['d5', 'd4'] },
    { moves: 'e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7', title: { fa: 'حملهٔ اشتاینیتز', en: 'The Steinitz Attack' },
      text: { fa: 'سفید به‌جای e5 مرکز را با d4 به چالش می‌کشد. پس از Nxe4 فیل d3 مهم است و سیاه باید با دقت ...d5 و ...Nd7 بازی کند.', en: 'White strikes with d4 at once. After ...Nxe4, Bd3 is important and Black must play ...d5 and ...Nd7 carefully.' },
      arrows: ['d2d4', 'd3e4:y'], marks: ['e5'] },
    { moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7', title: { fa: 'گامبی کوکرین', en: 'The Cochrane Gambit' },
      text: { fa: 'سفید اسب را روی f7 فدا می‌کند تا شاه سیاه را از قلعه‌رفتن بازدارد. سیاه با Kxf7 پاسخ می‌دهد و باید حمله را دفع کند.', en: 'White gives up the knight on f7 to prevent castling. Black takes with the king and must meet the attack.' },
      arrows: ['e5f7:r'], marks: ['f7:r'] }
  ],
  plans: {
    white: [
      { fa: 'پس از Nxe5 و d6 حتماً Nf3 بزنید و سپس مرکز را با d4 بسازید.', en: 'After Nxe5 and ...d6, play Nf3 and build the centre with d4.' },
      { fa: 'با Bd3، O-O و Re1 فشار بیاورید.', en: 'Develop with Bd3, castle and bring a rook to e1.' },
      { fa: 'از c4 برای فضا و فشار روی d5 استفاده کنید.', en: 'Use c4 for space and pressure on d5.' },
      { fa: 'در خط‌های آرام، با d3 و Nc3 بازی کنید.', en: 'In quiet lines, play d3 and Nc3.' }
    ],
    black: [
      { fa: 'ترتیب حرکت‌ها را رعایت کنید: ...d6 سپس ...Nxe4.', en: 'Respect the move order: ...d6 first, then ...Nxe4.' },
      { fa: 'با d5 مرکز را در دست بگیرید.', en: 'Take the centre with ...d5.' },
      { fa: 'اسب e4 را با d5 و Bd6 پشتیبانی کنید.', en: 'Support the e4 knight with ...d5 and ...Bd6.' },
      { fa: 'برای حفظ برابری آرام و قلعه‌رفتن را در نظر بگیرید.', en: 'Aim for calm equality and early castling.' }
    ]
  },
  variations: [
    { name: { fa: 'دفاع پتروف', en: 'Petrov’s Defense' }, moves: 'e4 e5 Nf3 Nf6', text: { fa: 'پایهٔ همهٔ خط‌ها.', en: 'The base of all lines.' } },
    { name: { fa: 'خط کلاسیک', en: 'Classical' }, moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4', text: { fa: 'خط اصلی با ساختار متقارن.', en: 'The main line with a symmetrical structure.' } },
    { name: { fa: 'حملهٔ اشتاینیتز', en: 'Steinitz Attack' }, moves: 'e4 e5 Nf3 Nf6 d4 Nxe4', text: { fa: 'سفید با d4 مرکز را بلافاصله می‌گیرد.', en: 'White claims the centre immediately with d4.' } },
    { name: { fa: 'گامبی کوکرین', en: 'Cochrane Gambit' }, moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7', text: { fa: 'فدا کردن اسب برای حمله به شاه.', en: 'A knight sacrifice to attack the king.' } },
    { name: { fa: 'گامبی استافورد', en: 'Stafford Gambit' }, moves: 'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6', text: { fa: 'سیاه پیاده فدا می‌کند و رشد سریع را هدف می‌گیرد.', en: 'Black gives a pawn for rapid development.' } },
    { name: { fa: 'بازی سه اسب', en: 'Three Knights' }, moves: 'e4 e5 Nf3 Nf6 Nc3', text: { fa: 'سفید رشد را ادامه می‌دهد و از تعویض پرهیز می‌کند.', en: 'White develops and avoids early simplification.' } }
  ],
  traps: [
    { name: { fa: 'تلهٔ وزیر', en: 'The Queen Trap' }, moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+', text: { fa: 'اگر سیاه بدون d6 اسب e4 را بگیرد و پس از Qe2 عقب برود، Nc6+ کیش کشف‌شده است و وزیر سیاه از دست می‌رود.', en: 'If Black takes on e4 without ...d6 and then retreats, Nc6+ is a discovered check and the queen falls.' } }
  ],
  players: { fa: 'دفاع پتروف به‌عنوان یک جواب محکم به e4 شناخته می‌شود و در سطوح بالا هم کاربرد دارد.', en: 'The Petrov is known as a reliable answer to 1.e4 and is used even at high levels.' },
  tips: [
    { fa: 'پیش از ...Nxe4 مطمئن شوید که d6 زده شده است.', en: 'Make sure ...d6 has been played before ...Nxe4.' },
    { fa: 'با سفید، Nxe5 را فقط بعد از دانستن پاسخ‌های سیاه بزنید.', en: 'As White, play Nxe5 only once you know Black’s replies.' },
    { fa: 'ساختار متقارن را بشناسید و دنبال برتری‌های کوچک باشید.', en: 'Know the symmetrical structures and play for small edges.' }
  ],
  sources: [
    { title: 'Wikipedia: Petrov’s Defence', url: 'https://en.wikipedia.org/wiki/Petrov%27s_Defence' },
    { title: 'Wikiwand: Open Game', url: 'https://www.wikiwand.com/en/articles/Open_Game' },
    { title: 'Chessworld: Open Game guide', url: 'https://www.chessworld.net/open-game.asp' }
  ]
});

LEARN.push({
  id: 'philidor', group: 'open', level: 1,
  name: { fa: 'دفاع فیلیدور', en: 'Philidor Defense' },
  tagline: { fa: 'سیاه e5 را با پیادهٔ d6 نگه می‌دارد.', en: 'Black holds e5 with a modest ...d6.' },
  style: { fa: 'جمع‌وجور و منفعل', en: 'Compact and passive' },
  moves: 'e4 e5 Nf3 d6',
  intro: [
    { fa: 'سیاه به‌جای اسب c6 از d6 استفاده می‌کند. این حرکت e5 را محکم نگه می‌دارد و راه فیل f8 را باز می‌کند.', en: 'Black defends e5 with the pawn instead of a knight. The move keeps e5 solid and frees the f8 bishop.' },
    { fa: 'بهای آن فضای کمتر و فیل c8 است که کمی بسته می‌ماند. به همین دلیل سفید معمولاً با d4 مرکز را می‌گیرد.', en: 'The price is less space and a somewhat cramped c8 bishop. White usually seizes the centre with d4.' },
    { fa: 'برای کسی که ساختار ساده و سالم می‌خواهد خوب است.', en: 'Good for a player who wants a simple, healthy structure.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 d6', title: { fa: 'دفاع از e5 با پیاده', en: 'Defending e5 with a pawn' },
      text: { fa: 'پیادهٔ d6 از e5 دفاع می‌کند. اسب c6 فعلاً آزاد می‌ماند و فیل f8 راه باز دارد. اما فیل c8 هنوز محدود است.', en: 'The d6 pawn guards e5. The c6 square stays free, and the f8 bishop gets a path. The c8 bishop is still limited.' },
      arrows: ['d6e5'], marks: ['e5', 'd6'] },
    { moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7', title: { fa: 'تعویض در مرکز', en: 'Exchange in the centre' },
      text: { fa: 'پس از d4 و تعویض، بازی باز می‌شود. سیاه فضای کمتری دارد اما ساختار محکم و رشد آسان دارد.', en: 'After d4 and the exchange, the game opens. Black has less space but a solid structure and easy development.' },
      arrows: ['d4c6', 'f8e7'], marks: ['d4'] },
    { moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O', title: { fa: 'خط اصلی با Nbd7', en: 'The main Nbd7 line' },
      text: { fa: 'سیاه e5 را نگه می‌دارد و با Nbd7 و Be7 جمع‌وجور رشد می‌کند. سفید فضا دارد و باید طرح داشته باشد.', en: 'Black keeps e5, developing compactly with ...Nbd7 and ...Be7. White has more space and needs a plan.' },
      arrows: ['b8d7', 'f8e7'], marks: ['e5'] },
    { moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 O-O Be7', title: { fa: 'گونهٔ هانهام', en: 'The Hanham Variation' },
      text: { fa: 'اسب d7 و پیادهٔ c6 مرکز را نگه می‌دارند. ساختار محکم اما کمی منفعل است.', en: 'The d7 knight and c6 pawn hold the centre. The structure is solid but a little passive.' },
      arrows: ['b8d7', 'c6c5'], marks: ['c6'] },
    { moves: 'e4 e5 Nf3 d6 d4 f5', title: { fa: 'گامبی ضدحمله', en: 'The Counter-Gambit' },
      text: { fa: 'سیاه با f5 به تیز بازی می‌کند. این خط ریسک زیادی دارد و دقت می‌خواهد.', en: 'Black plays ...f5, taking a sharp, risky approach that needs care.' },
      arrows: ['f7f5'], marks: ['f5'] }
  ],
  plans: {
    white: [
      { fa: 'با d4 مرکز را بگیرید و اسب را به d4 یا c3 بیاورید.', en: 'Take the centre with d4 and bring the knights to c3 and d4.' },
      { fa: 'فیل c4 و قلعه‌رفتن را سریع انجام دهید.', en: 'Develop Bc4 and castle quickly.' },
      { fa: 'از فضای بیشتر برای فشار استفاده کنید.', en: 'Use your extra space for pressure.' },
      { fa: 'مراقب تاکتیک‌های روی f7 باشید.', en: 'Look for tactics on f7.' }
    ],
    black: [
      { fa: 'با Nf6، Be7 و Nbd7 جمع‌وجور رشد کنید.', en: 'Develop compactly with ...Nf6, ...Be7 and ...Nbd7.' },
      { fa: 'پیاده e5 را محکم نگه دارید.', en: 'Keep e5 firmly protected.' },
      { fa: 'با ...c6 یا ...exd4 بازی را متعادل کنید.', en: 'Balance with ...c6 or ...exd4.' },
      { fa: 'منتظر فرصت ...d5 یا ...c5 بمانید.', en: 'Wait for a chance to play ...d5 or ...c5.' }
    ]
  },
  variations: [
    { name: { fa: 'دفاع فیلیدور', en: 'Philidor Defense' }, moves: 'e4 e5 Nf3 d6', text: { fa: 'پایهٔ همهٔ خط‌ها.', en: 'The base of all lines.' } },
    { name: { fa: 'تعویض', en: 'Exchange Variation' }, moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4', text: { fa: 'مرکز باز می‌شود و بازی ساده‌تر است.', en: 'The centre opens and the game is simpler.' } },
    { name: { fa: 'خط Nbd7', en: 'Nbd7 Line' }, moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7', text: { fa: 'راه اصلی برای نگه داشتن e5.', en: 'The main way to hold e5.' } },
    { name: { fa: 'گونهٔ هانهام', en: 'Hanham Variation' }, moves: 'e4 e5 Nf3 d6 d4 Nd7', text: { fa: 'اسب d7 فیل c8 را مسدود می‌کند اما مرکز را محکم می‌کند.', en: 'The knight on d7 blocks the c8 bishop but supports the centre.' } },
    { name: { fa: 'فیل c4', en: 'Bc4 line' }, moves: 'e4 e5 Nf3 d6 Bc4 Be7', text: { fa: 'سفید تعویض را به تأخیر می‌اندازد و به f7 نگاه می‌کند.', en: 'White delays the centre break and looks at f7.' } },
    { name: { fa: 'گامبی ضدحمله', en: 'Counter-Gambit' }, moves: 'e4 e5 Nf3 d6 d4 f5', text: { fa: 'ریسک‌دار و تیز.', en: 'Risky and sharp.' } }
  ],
  traps: [
    { name: { fa: 'مات لگال', en: 'Légal’s Mate' }, moves: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#', text: { fa: 'سیاه با ...Bg4 اسب را به بند می‌کشد و اسب e5 را نادیده می‌گیرد؛ سفید وزیر فدا می‌کند و مات می‌دهد.', en: 'Black pins the knight and ignores e5; White sacrifices the queen and delivers mate.' } }
  ],
  players: { fa: 'فیلیدور نام آن را از فرانسوا-آندره فیلیدور دارد و برای بازیکنان با طرز فکر دفاعی جذاب است.', en: 'Named after François-André Philidor, it appeals to players who prefer a defensive mindset.' },
  tips: [
    { fa: 'به یاد داشته باشید که فیل c8 باید فعال شود؛ ...c6 و ...Nd7 راه خوبی است.', en: 'Remember to activate the c8 bishop; ...c6 and ...Nd7 is a good way.' },
    { fa: 'با سفید، از تاکتیک‌های Bc4 استفاده کنید.', en: 'As White, use Bc4 tactics.' },
    { fa: 'پیش از ...Bg4 حواستان به Nxe5 باشد.', en: 'Before ...Bg4, watch out for Nxe5.' }
  ],
  sources: [
    { title: 'Wikipedia: Philidor Defence', url: 'https://en.wikipedia.org/wiki/Philidor_Defence' },
    { title: 'Wikiwand: Open Game', url: 'https://www.wikiwand.com/en/articles/Open_Game' },
    { title: 'Chessworld: Open Game guide', url: 'https://www.chessworld.net/open-game.asp' }
  ]
});
