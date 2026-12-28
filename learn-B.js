// learn-B.js : open games (1.e4 e5 side lines) and rare 1.e4 replies
LEARN.push({
  id: 'latvian-gambit', group: 'open', level: 2,
  name: { fa: 'گامبی لتونی', en: 'Latvian Gambit' },
  tagline: { fa: 'سیاه با ...f5 پیاده‌ای فدا می‌کند تا از همان ابتدا بازی تند و پرخطر بسازد.', en: 'Black throws in ...f5 at move two and goes for wild, double-edged play.' },
  style: { fa: 'تند، پرریسک و غافلگیرکننده', en: 'Wild, risky and surprising' },
  moves: 'e4 e5 Nf3 f5',
  intro: [
    { fa: 'در گامبی لتونی سیاه به‌جای دفاع آرام از پیادهٔ e5، با ...f5 به پیادهٔ سفید حمله می‌کند. این حرکت ضعف‌هایی در اطراف شاه سیاه می‌سازد و از نظر موضعی مشکوک است.', en: 'Instead of calmly defending the e5 pawn, Black counterattacks with ...f5. The move weakens the black king and is objectively dubious.' },
    { fa: 'ارزش اصلی آن غافلگیری است. بسیاری از بازیکنان سفید این خط را نمی‌شناسند و اگر دقیق بازی نکنند، ممکن است در حملهٔ سیاه گرفتار شوند.', en: 'Its main value is surprise. Many White players do not know the theory, and a careless reply can run into a sharp black attack.' },
    { fa: 'برای کسانی مناسب است که دنبال بازی تاکتیکی در بازی‌های سریع هستند و آمادهٔ تحمل موقعیت بدتر برای شانس حمله‌اند.', en: 'It suits players who want tactical games in fast time controls and accept a worse position in return for attacking chances.' }
  ],
  steps: [
    { moves: 'e4 e5 Nf3 f5', title: { fa: 'ضدحملهٔ ...f5', en: 'The ...f5 counterattack' }, text: { fa: 'پیادهٔ f5 به پیادهٔ e4 حمله می‌کند، ولی پیادهٔ e5 را بی‌دفاع می‌گذارد و قطر a7–g1 و h4–e1 را برای سفید باز می‌کند. سفید باید بداند چه جوابی بدهد.', en: 'The f5 pawn attacks e4 but leaves e5 undefended and opens the e8–h5 diagonal against the black king. White must pick the right reply.' }, arrows: ['f5e4:r', 'f3e5'], marks: ['e5:r', 'e8:y'] },
    { moves: 'e4 e5 Nf3 f5 Nxe5 Qf6', title: { fa: 'پاسخ اصلی: Nxe5 Qf6', en: 'Main reply: Nxe5 Qf6' }, text: { fa: 'سفید پیاده را می‌گیرد و سیاه با وزیر f6 هم به اسب e5 و هم به پیادهٔ e4 فشار می‌آورد. بازی سیاه فعال است، ولی یک پیاده کم دارد.', en: 'White takes the pawn and Black replies with the queen to f6, eyeing both the e5 knight and the e4 pawn. Black is active but a pawn down.' }, arrows: ['f6e5:r', 'f6e4:y'], marks: ['e5'] },
    { moves: 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6', title: { fa: 'ساختار پس از d4', en: 'The structure after d4' }, text: { fa: 'سفید مرکز را می‌گیرد و اسب را به c4 می‌برد. سیاه پیادهٔ e4 را می‌گیرد و وزیر را به g6 می‌برد تا به پیاده‌های سفید فشار بیاورد. سفید یک پیاده اضافه و مرکز بهتر دارد.', en: 'White builds a centre and relocates the knight to c4. Black takes on e4 and puts the queen on g6 to keep up the pressure. White has an extra pawn and the better centre.' }, arrows: ['g6g2:y', 'c4e3'], marks: ['e4', 'g2'] },
    { moves: 'e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5', title: { fa: 'خط فیل c4', en: 'The Bc4 line' }, text: { fa: 'سفید ابتدا فیل را بیرون می‌آورد. بعد از ...fxe4 و Nxe5 سیاه با وزیر g5 به e5 و g2 حمله می‌کند. این‌جا باید با دقت بین حمله به f7 و دفاع از g2 تعادل ساخت.', en: 'White develops the bishop first. After ...fxe4 and Nxe5, Black plays the queen to g5, hitting both e5 and g2. White must balance attacking f7 against defending g2.' }, arrows: ['g5e5:r', 'g5g2:r', 'c4f7:y'], marks: ['g2', 'f7'] },
    { moves: 'e4 e5 Nf3 f5 Nxe5 Nc6 Nxc6 dxc6', title: { fa: 'خط ...Nc6', en: 'The ...Nc6 line' }, text: { fa: 'اگر سیاه اسب را مبادله کند، یک پیاده اضافه برای سفید می‌ماند و مرکز سیاه ضعیف می‌شود. این خط برای سیاه از جواب‌های ایمن‌تر نیست.', en: 'If Black trades knights, White simply keeps the extra pawn and Black\'s structure is damaged. It is not a safe route for Black.' }, arrows: ['e5c6:r'], marks: ['c6'] }
  ],
  plans: {
    white: [
      { fa: 'پیادهٔ e5 را بگیرید، سپس با d4 مرکز بسازید و اسب را به خانهٔ امن c4 یا d3 ببرید.', en: 'Take on e5, build the centre with d4 and place the knight safely on c4 or d3.' },
      { fa: 'به قطر a2–g8 و ضعف f7 فشار بیاورید و شاه را با O-O به امنیت برسانید.', en: 'Use the f7 weakness and the a2–g8 diagonal, then castle your king to safety.' },
      { fa: 'مراقب خانهٔ g2 و کیش‌های وزیر روی h4 و h5 باشید و پیاده را هنگام تبادل تاکتیکی نگه دارید.', en: 'Watch g2 and queen checks on h4 and h5, and keep the extra pawn once tactics settle.' }
    ],
    black: [
      { fa: 'با ...Qf6 و ...d6 به خانهٔ e5 و پیاده‌های سفید فشار بیاورید و ستون f را باز نگه دارید.', en: 'Use ...Qf6 and ...d6 to pressure e5 and the white pawns, and keep the f-file open.' },
      { fa: 'فیل‌ها و اسب را سریع بیرون بیاورید و برای حمله به قلعهٔ سفید با ...Nf6 و ...Bc5 آماده شوید.', en: 'Develop quickly with ...Nf6 and ...Bc5, ready to attack the white king.' },
      { fa: 'برای پیاده‌ای که داده‌اید به تاکتیک و مهره‌های فعال تکیه کنید و از مبادلهٔ وزیر پرهیز کنید.', en: 'Compensate for the pawn with tactics and active pieces, and avoid early queen trades.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی با Qf6', en: 'Main line with ...Qf6' }, moves: 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6', text: { fa: 'سفید پیاده را نگه می‌دارد و سیاه با وزیر روی g6 بازی فعال می‌خواهد.', en: 'White keeps the pawn and Black looks for active play with the queen on g6.' } },
    { name: { fa: 'فیل c4 و Qg5', en: 'Bc4 with ...Qg5' }, moves: 'e4 e5 Nf3 f5 Bc4 fxe4 Nxe5 Qg5', text: { fa: 'تاکتیک‌های تند حول f7 و g2؛ هر دو طرف باید حساب‌شده بازی کنند.', en: 'Sharp tactics around f7 and g2, so both sides need to calculate.' } },
    { name: { fa: 'خط ...Nc6', en: '...Nc6 line' }, moves: 'e4 e5 Nf3 f5 Nxe5 Nc6 Nxc6 dxc6 d3', text: { fa: 'سفید پیادهٔ اضافه را نگه می‌دارد و بازی ساده‌ای دارد.', en: 'White keeps the extra pawn with a simple, comfortable game.' } },
    { name: { fa: 'پیشروی e5 با ...Nf6', en: '...Nf6 with e5 pushed' }, moves: 'e4 e5 Nf3 f5 exf5 e4 Qe2 Qe7 Nd4 Nf6', text: { fa: 'سفید می‌تواند با exf5 مستقیم پیاده را بگیرد؛ سیاه با ...e4 فضا می‌گیرد و به رشد سریع مهره‌ها تکیه می‌کند.', en: 'White can simply take with exf5. Black pushes ...e4 for space and relies on quick development.' } },
    { name: { fa: 'خط Nxe5 Qe7', en: '...Qe7 line' }, moves: 'e4 e5 Nf3 f5 Nxe5 Qe7 Qh5+ g6 Nxg6 Nf6', text: { fa: 'وزیر روی e7 اشتباه است: سفید با کیش وزیر و مبادلهٔ تاکتیکی پیاده‌ها را می‌گیرد.', en: 'The queen on e7 is a mistake: White uses the queen check and tactics to win material.' } }
  ],
  traps: [
    { name: { fa: 'دام Qe7', en: 'The ...Qe7 trap' }, moves: 'e4 e5 Nf3 f5 Nxe5 Qe7 Qh5+ g6 Nxg6 Nf6 Nxe7 Nxh5 Nxc8', text: { fa: 'سیاه وزیر را به e7 می‌برد، ولی با Qh5+ اسب g6 وارد می‌شود و پس از تبادل‌ها سفید چند پیاده جلو می‌افتد و شاه سیاه بی‌پناه می‌ماند.', en: 'Black puts the queen on e7, but Qh5+ and Nxg6 start a tactical sequence. White ends up with extra pawns and Black\'s king is exposed.' } }
  ],
  players: { fa: 'گامبی لتونی بیشتر در سطح باشگاهی و بازی‌های سریع دیده می‌شود و در شطرنج حرفه‌ای جدی کمیاب است.', en: 'The Latvian Gambit is mostly seen in club and fast games and is rare in serious professional chess.' },
  tips: [
    { fa: 'اگر سفید هستید، با Nxe5 پیاده را بگیرید و بعد مرکز بسازید؛ در دام‌های تند بیش از حد حمله نکنید.', en: 'As White, take on e5 and build the centre; do not overreach into tactical traps.' },
    { fa: 'اگر سیاه هستید، حرکت‌ها را دقیق حساب کنید؛ بازی بدون آمادگی در این گامبی به ضرر شماست.', en: 'As Black, calculate carefully; playing it without preparation can backfire.' },
    { fa: 'مراقب خانهٔ f7 و g2 باشید؛ بیشتر تاکتیک‌های این گامبی دور این خانه‌ها شکل می‌گیرد.', en: 'Keep an eye on f7 and g2, since most of the tactics revolve around them.' }
  ],
  sources: [
    { title: 'Latvian Gambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Latvian_Gambit' },
    { title: 'Latvian Gambit - Chess.com openings', url: 'https://www.chess.com/openings/Latvian-Gambit' },
    { title: 'Latvian Gambit - Lichess opening explorer', url: 'https://lichess.org/opening/Latvian_Gambit' }
  ]
});

LEARN.push({
  id: 'kings-gambit', group: 'open', level: 3,
  name: { fa: 'گامبی شاه', en: "King's Gambit" },
  tagline: { fa: 'سفید پیادهٔ f را فدا می‌کند تا مرکز را بگیرد و ستون f را برای حمله باز کند.', en: 'White offers the f-pawn to grab the centre and open the f-file for an attack.' },
  style: { fa: 'رمانتیک، تهاجمی و تاکتیکی', en: 'Romantic, aggressive and tactical' },
  moves: 'e4 e5 f4',
  intro: [
    { fa: 'گامبی شاه یکی از قدیمی‌ترین و معروف‌ترین گامبی‌هاست. سفید با f4 پیاده‌ای را پیشنهاد می‌دهد تا سیاه پیادهٔ e5 را ترک کند و سفید پیادهٔ d4 بگذارد.', en: "The King's Gambit is one of the oldest and best-known gambits. White offers the f-pawn so that Black's e-pawn is deflected and White can build a big centre." },
    { fa: 'اگر سیاه آن را بپذیرد، ضعف‌هایی در جناح شاه سفید پیدا می‌شود؛ اگر رد کند، سفید بازی فعال و مرکز پهناوری می‌گیرد. این گامبی در قرن نوزدهم بسیار رایج بود.', en: "If Black accepts, White's own king side is weakened; if Black declines, White gets active play. It was extremely popular in the 19th-century romantic era." },
    { fa: 'برای بازیکنانی مناسب است که تاکتیک و حمله را دوست دارند و به مطالعهٔ نظریه علاقه دارند.', en: 'It suits players who love tactics and attacking play and are willing to study theory.' }
  ],
  steps: [
    { moves: 'e4 e5 f4', title: { fa: 'پیشنهاد گامبی', en: 'The gambit offer' }, text: { fa: 'f4 به پیادهٔ e5 فشار می‌آورد. سفید می‌خواهد بعد از تبادل، با d4 مرکز را بگیرد و ستون f را برای رخ‌ها باز کند.', en: 'f4 attacks the e5 pawn. After a trade White wants d4 for a strong centre and the open f-file for the rook.' }, arrows: ['f4e5', 'f1f8:y'], marks: ['f4', 'e5'] },
    { moves: 'e4 e5 f4 exf4 Nf3', title: { fa: 'گامبی اسب شاه', en: "King's Knight Gambit" }, text: { fa: 'بعد از exf4 سفید اسب را به f3 می‌آورد تا از حملهٔ ...Qh4+ جلوگیری کند و به پیادهٔ g5 که سیاه می‌خواهد بزند هدف بدهد.', en: 'After ...exf4 White brings out the knight to stop ...Qh4+ and to prepare to hit the g5 pawn Black wants to play.' }, arrows: ['f3h4:r', 'f3g5:y'], marks: ['f4:r', 'h4'] },
    { moves: 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5', title: { fa: 'کیزریتسکی', en: 'Kieseritzky' }, text: { fa: 'سیاه پیاده را با g5 نگه می‌دارد، سفید با h4 به آن می‌تازد و اسب را به e5 می‌برد. یک موقعیت تاکتیکی تیز با پیاده‌های جلو رفتهٔ سیاه.', en: 'Black defends the pawn with g5, White attacks it with h4 and plants the knight on e5. A sharp tactical position with Black\'s pawns far advanced.' }, arrows: ['e5g4:r', 'h4g5:y'], marks: ['g4', 'e5'] },
    { moves: 'e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3', title: { fa: 'گامبی موتسیو', en: 'Muzio Gambit' }, text: { fa: 'سفید یک اسب فدا می‌کند تا فیل، وزیر و رخ همه به سمت شاه سیاه نشانه بروند. بسیار تهاجمی است و اشتباه کوچک مجازات می‌شود.', en: 'White sacrifices a knight so that the bishop, queen and rook all aim at the black king. Very aggressive and one small slip is punished.' }, arrows: ['c4f7:r', 'f3f7:r', 'f1f7:r'], marks: ['f7:r'] },
    { moves: 'e4 e5 f4 Bc5 Nf3 d6 c3', title: { fa: 'ردشدهٔ گامبی', en: "King's Gambit Declined" }, text: { fa: 'سیاه پیاده را قبول نمی‌کند و با فیل به قلب سفید کیش می‌خواهد. سفید با c3 و d4 مرکز می‌سازد و بازی متعادل و استراتژیک می‌شود.', en: 'Black refuses the pawn and develops the bishop actively. White plays c3 and d4 to build a centre in a more strategic game.' }, arrows: ['c5g1:r', 'c3d4'], marks: ['g1'] },
    { moves: 'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5', title: { fa: 'ضدگامبی فالکبیر', en: 'Falkbeer Countergambit' }, text: { fa: 'سیاه با ...d5 در برابر گامبی از پیاده فدایی می‌کند و بازی را باز می‌کند. سیاه رشد سریع مهره‌ها و فعالیت دارد؛ سفید پیادهٔ اضافه دارد ولی باید دقیق دفاع کند.', en: 'Black answers with ...d5 and opens the game at once. Black gets quick development and activity; White has an extra pawn but must defend accurately.' }, arrows: ['d5e4:y', 'c5f2:r'], marks: ['e4', 'd5'] }
  ],
  plans: {
    white: [
      { fa: 'با d4 و Nc3 یا c3 مرکز بسازید و فیل c4 را به قطر a2–g8 بیاورید.', en: 'Build a centre with d4 and c3 or Nc3, and put the bishop on c4 aiming at f7.' },
      { fa: 'پس از گرفتن پیاده، ستون f را برای رخ باز نگه دارید و به شاه سیاه حمله کنید.', en: 'Keep the f-file open for the rook and attack the black king.' },
      { fa: 'به امنیت شاه خود فکر کنید: قلعه رفتن زود یا ردشدن وزیر از قطر h4–e1 را فراموش نکنید.', en: 'Think about your own king safety: castle early and watch the h4–e1 diagonal.' }
    ],
    black: [
      { fa: 'اگر پیاده را قبول کردید، با ...g5 یا ...d5 آن را نگه دارید یا برگردانید تا مرکز را بگیرید.', en: 'If you accept, hold the pawn with ...g5 or return it with ...d5 to take the centre.' },
      { fa: 'با ...Nf6، ...Bc5 و ...d5 به‌سرعت مهره‌ها را بیرون بیاورید و از ضعف g1–a7 سود ببرید.', en: 'Develop quickly with ...Nf6, ...Bc5 and ...d5 and use the weakened white king side.' },
      { fa: 'اگر مواد اضافه دارید، قلعه بروید و مبادله کنید تا حملهٔ سفید فروکش کند.', en: 'If you are a pawn up, castle and trade pieces to calm the attack.' }
    ]
  },
  variations: [
    { name: { fa: 'گامبی شاه پذیرفته', en: "King's Gambit Accepted" }, moves: 'e4 e5 f4 exf4', text: { fa: 'سیاه پیاده را می‌گیرد و باید برای دفاع از آن آماده شود؛ سفید در برابر آن مرکز و رشد را می‌خواهد.', en: 'Black takes the pawn and must be ready to defend it; White wants the centre and development in return.' } },
    { name: { fa: 'گامبی اسب شاه', en: "King's Knight Gambit" }, moves: 'e4 e5 f4 exf4 Nf3 g5', text: { fa: 'خط اصلی؛ سیاه پیاده را با g5 نگه می‌دارد و بازی تیز می‌شود.', en: 'The main line: Black holds the pawn with g5 and the game becomes sharp.' } },
    { name: { fa: 'کیزریتسکی', en: 'Kieseritzky' }, moves: 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5', text: { fa: 'سفید به پیادهٔ g4 حمله می‌کند و بازی پر از تاکتیک است.', en: 'White hits the g4 pawn and the play is full of tactics.' } },
    { name: { fa: 'موتسیو', en: 'Muzio' }, moves: 'e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3', text: { fa: 'فدای اسب برای حمله‌ای قوی به شاه سیاه.', en: 'A knight sacrifice for a powerful attack on the black king.' } },
    { name: { fa: 'گامبی فیل', en: "Bishop's Gambit" }, moves: 'e4 e5 f4 exf4 Bc4', text: { fa: 'سفید به‌جای اسب، فیل را بیرون می‌آورد و به f7 فشار می‌آورد.', en: 'White develops the bishop first and pressures f7.' } },
    { name: { fa: 'سیاه با ...d5 در گامبی اسب شاه', en: 'Modern defence with ...d5' }, moves: 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6', text: { fa: 'سیاه ابتکار مرکز را می‌گیرد و پیاده را فعلاً نگه می‌دارد.', en: 'Black takes the central initiative and keeps the pawn for now.' } },
    { name: { fa: 'ردشده با ...Bc5', en: 'Declined with ...Bc5' }, moves: 'e4 e5 f4 Bc5 Nf3 d6 c3', text: { fa: 'سیاه پیاده را نمی‌گیرد و بازی آرام‌تر ولی همچنان سرشار از امکان است.', en: 'Black declines the pawn and the game is calmer but still rich.' } },
    { name: { fa: 'فالکبیر', en: 'Falkbeer Countergambit' }, moves: 'e4 e5 f4 d5 exd5 e4 d3 Nf6', text: { fa: 'ضدگامبی تیز؛ سیاه با فداکاری پیاده فعالیت می‌گیرد.', en: 'A sharp countergambit: Black gives a pawn for activity.' } }
  ],
  traps: [],
  players: { fa: 'گامبی شاه در دورهٔ رمانتیک بسیار محبوب بود. امروز در سطح بالا کمتر دیده می‌شود ولی هنوز سلاح غافلگیرکننده‌ای است.', en: 'The King\'s Gambit was very popular in the romantic era. It is rarer at the top level today but remains a surprise weapon.' },
  tips: [
    { fa: 'اگر سفید هستید، به پیشرفت سریع مهره‌ها و مرکز فکر کنید، نه به نگه‌داشتن پیاده.', en: 'As White, think about quick development and the centre, not about regaining the pawn.' },
    { fa: 'اگر سیاه هستید، پیاده را با دقت دفاع کنید یا با ...d5 آن را برای مرکز پس بدهید.', en: 'As Black, defend the pawn carefully or return it with ...d5 for the centre.' },
    { fa: 'نظریه را برای خط‌های تیز کیزریتسکی و موتسیو بخوانید؛ بدون آن به‌آسانی در تاکتیک گم می‌شوید.', en: 'Study the sharp Kieseritzky and Muzio lines; without theory it is easy to get lost in the tactics.' }
  ],
  sources: [
    { title: "King's Gambit - Wikipedia", url: 'https://en.wikipedia.org/wiki/King%27s_Gambit' },
    { title: "King's Gambit - Chess.com openings", url: 'https://www.chess.com/openings/Kings-Gambit' },
    { title: 'Falkbeer Countergambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Falkbeer_Countergambit' }
  ]
});

LEARN.push({
  id: 'vienna-game', group: 'open', level: 2,
  name: { fa: 'بازی وین', en: 'Vienna Game' },
  tagline: { fa: 'سفید اسب را به c3 می‌برد و گزینه‌های f4 یا Bc4 را باز می‌گذارد.', en: 'White develops the b1 knight first and keeps f4 and Bc4 options open.' },
  style: { fa: 'انعطاف‌پذیر، با امکان حملهٔ f4', en: 'Flexible, with a hidden f4 attack' },
  moves: 'e4 e5 Nc3',
  intro: [
    { fa: 'در بازی وین سفید اسب b1 را پیش از اسب g1 بیرون می‌آورد تا بتواند f4 بزند بدون این‌که سیاه آسان با ...Qh4+ جواب بدهد.', en: 'White develops the b1 knight before the g1 knight. This allows f4 later without the checks that plague the plain King\'s Gambit.' },
    { fa: 'بازی می‌تواند آرام و سالم باشد یا به گامبی وین با f4 برود که بازی تیز و تاکتیکی می‌سازد.', en: 'The game can stay quiet and solid or become a sharp gambit after f4.' },
    { fa: 'مناسب کسانی است که می‌خواهند از نظریهٔ سنگین روی لوپز دور بمانند ولی هنوز پتانسیل حمله بخواهند.', en: 'It suits players who want to avoid heavy Ruy Lopez theory but still keep attacking chances.' }
  ],
  steps: [
    { moves: 'e4 e5 Nc3', title: { fa: 'اسب c3', en: 'The c3 knight' }, text: { fa: 'اسب c3 مرکز را زیر نظر می‌گیرد و راه را برای f4 باز می‌کند. در عوض سفید فعلاً f3 را به اسب نمی‌دهد.', en: 'The c3 knight controls the centre and prepares f4. In return, f3 is not yet used by the other knight.' }, arrows: ['c3d5', 'c3e4', 'f2f4:y'], marks: ['d5', 'e4'] },
    { moves: 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7', title: { fa: 'گامبی وین', en: 'Vienna Gambit' }, text: { fa: 'سفید با f4 مرکز را می‌شکند و سیاه با ...d5 جواب می‌دهد. بعد از تبادل‌ها سیاه اسب فعال روی e4 دارد و سفید مرکز را می‌خواهد.', en: 'White strikes with f4 and Black replies ...d5. After the exchanges Black has an active knight on e4 and White wants the centre.' }, arrows: ['f4e5', 'd5e4:y'], marks: ['e4', 'e5'] },
    { moves: 'e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 Qe2 Ng8 Nf3', title: { fa: 'گامبی وین پذیرفته', en: 'Vienna Gambit Accepted' }, text: { fa: 'سیاه پیاده را می‌گیرد، سفید با e5 اسب را می‌راند و سیاه مجبور می‌شود عقب‌نشینی کند. سفید برای پیاده، رشد و فضا دارد.', en: 'Black takes the pawn; White drives the knight back with e5 and Black has to retreat. White has development and space for the pawn.' }, arrows: ['e5f6:r', 'e2e5'], marks: ['f6', 'g8'] },
    { moves: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3 Nc6 Nxe5 O-O', title: { fa: 'خط فیل c4', en: 'The Bc4 line' }, text: { fa: 'سفید با فیل و وزیر به f7 فشار می‌آورد. بعد از فدای پیاده سیاه با ...Nd6 و ...Be7 و قلعه به امنیت می‌رسد.', en: 'White uses bishop and queen to attack f7. After the pawn grab Black consolidates with ...Nd6, ...Be7 and castling.' }, arrows: ['b3f7:r', 'h5f7:r'], marks: ['f7:r'] },
    { moves: 'e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Na5 Nge2', title: { fa: 'خط آرام', en: 'The quiet approach' }, text: { fa: 'سفید با d3 و Nge2 بازی سالم و آرام می‌کند. سیاه فیل c4 را با ...Na5 هدف می‌گیرد و جفت فیل می‌خواهد.', en: 'White plays solidly with d3 and Nge2. Black challenges the c4 bishop with ...Na5 and aims for the bishop pair.' }, arrows: ['a5c4:r'], marks: ['c4'] }
  ],
  plans: {
    white: [
      { fa: 'اگر سیاه آرام بازی کند، f4 را در لحظهٔ مناسب بزنید و با Nf3 و d4 مرکز را بسازید.', en: 'Play f4 at the right moment and support it with Nf3 and d4.' },
      { fa: 'فیل را به c4 ببرید و به f7 فشار بیاورید؛ اگر لازم بود با Bb3 فیل را حفظ کنید.', en: 'Place the bishop on c4 to attack f7, and retreat to b3 if challenged.' },
      { fa: 'با g3 و Bg2 یا Qe2 بازی آرام‌تری انتخاب کنید که شبیه ساختارهای فیل‌شاه است.', en: 'Choose a calmer setup with g3 and Bg2 or Qe2.' }
    ],
    black: [
      { fa: 'با ...Nf6 و ...d5 مرکز را به چالش بکشید و پیاده را گرفتید به‌موقع پس بدهید.', en: 'Challenge the centre with ...Nf6 and ...d5, and return pawns at the right time.' },
      { fa: 'برای حملهٔ Bc4 آماده باشید: ...Bc5، ...O-O و ...d6 مهره‌ها را محکم می‌کنند.', en: 'Be ready for Bc4 with ...Bc5, ...O-O and ...d6 to consolidate.' },
      { fa: 'اگر سفید f4 بزند، پاسخ مرکزی ...d5 معمولاً بهتر از گرفتن پیاده روی f4 است.', en: 'If White plays f4, the central ...d5 reply is usually safer than grabbing on f4.' }
    ]
  },
  variations: [
    { name: { fa: 'گامبی وین', en: 'Vienna Gambit' }, moves: 'e4 e5 Nc3 Nf6 f4', text: { fa: 'f4 بلافاصله؛ بازی تند و تاکتیکی.', en: 'f4 at once; sharp and tactical.' } },
    { name: { fa: 'گامبی وین ...d5', en: 'Vienna Gambit ...d5' }, moves: 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5', text: { fa: 'خط اصلی؛ سیاه با اسب e4 فعال است.', en: 'Main line; Black is active with the knight on e4.' } },
    { name: { fa: 'گامبی وین پذیرفته', en: 'Vienna Gambit Accepted' }, moves: 'e4 e5 Nc3 Nf6 f4 exf4 e5 Qe7 Qe2 Ng8 Nf3', text: { fa: 'سیاه پیاده را می‌گیرد و باید با دقت دفاع کند.', en: 'Black takes the pawn and must defend with care.' } },
    { name: { fa: 'فیل c4', en: 'Bc4 line' }, moves: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Be7 Nf3 Nc6 Nxe5 O-O', text: { fa: 'سفید به f7 فشار می‌آورد؛ سیاه باید دقیق حرکت کند.', en: 'White pressures f7 and Black must be precise.' } },
    { name: { fa: 'خط ...Nc6', en: '...Nc6 line' }, moves: 'e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Na5 Nge2', text: { fa: 'سیاه با اسب به فیل حمله می‌کند.', en: 'Black challenges the bishop with the knight.' } },
    { name: { fa: 'خط ...Bc5', en: '...Bc5 line' }, moves: 'e4 e5 Nc3 Nf6 Bc4 Bc5 d3 d6 Nf3', text: { fa: 'ساختار متقارن و آرام.', en: 'A symmetrical, calm structure.' } }
  ],
  traps: [],
  players: { fa: 'بازی وین در تمام سطوح دیده می‌شود و گزینهٔ خوبی برای غافلگیر کردن حریفی است که روی لوپز را انتظار دارد.', en: 'The Vienna is seen at all levels and is a good way to surprise an opponent expecting a Ruy Lopez.' },
  tips: [
    { fa: 'اگر سیاه ...Nf6 بزند و شما f4 می‌خواهید، آمادهٔ تاکتیک باشید؛ مرکز را بشناسید.', en: 'If you plan f4 after ...Nf6, know the tactics and understand the centre.' },
    { fa: 'اگر سیاه هستید، با ...d5 مرکز را به چالش بکشید؛ این معمولاً امن‌ترین پاسخ است.', en: 'As Black, challenge the centre with ...d5; it is usually the safest reply.' },
    { fa: 'خانهٔ f7 را همیشه چک کنید؛ در بسیاری از خط‌های وین سفید بر آن تمرکز دارد.', en: 'Always check f7; White often targets it in Vienna lines.' }
  ],
  sources: [
    { title: 'Vienna Game - Wikipedia', url: 'https://en.wikipedia.org/wiki/Vienna_Game' },
    { title: 'Vienna Game - Chess.com openings', url: 'https://www.chess.com/openings/Vienna-Game' },
    { title: 'Vienna Gambit - Lichess opening explorer', url: 'https://lichess.org/opening/Vienna_Game' }
  ]
});

LEARN.push({
  id: 'bishops-opening', group: 'open', level: 1,
  name: { fa: 'بازی فیل شاه', en: "Bishop's Opening" },
  tagline: { fa: 'فیل به c4 می‌آید و بدون نظریهٔ سنگین به مرکز و f7 فشار می‌آورد.', en: 'The bishop heads to c4 to aim at f7 and the centre, with little heavy theory.' },
  style: { fa: 'ساده، انعطاف‌پذیر و سالم', en: 'Simple, flexible and sound' },
  moves: 'e4 e5 Bc4',
  intro: [
    { fa: 'در بازی فیل شاه سفید بلافاصله فیل را به قطر a2–g8 می‌آورد. هنوز تصمیم نگرفته اسب را کجا ببرد؛ می‌تواند f4، d3 یا Nf3 بازی کند.', en: 'White puts the bishop on the a2–g8 diagonal at once. The plan is still open: f4, d3 or Nf3 are all possible.' },
    { fa: 'این بازی اغلب به بازی‌های اسب شاه یا وین تبدیل می‌شود، ولی خط‌های مستقل هم دارد.', en: 'It often transposes into King\'s Knight or Vienna positions, but it also has its own lines.' },
    { fa: 'برای شروع‌کنندگان خوب است: اصول رشد و مرکز را آموزش می‌دهد.', en: 'It is good for beginners because it teaches basic development and centre control.' }
  ],
  steps: [
    { moves: 'e4 e5 Bc4', title: { fa: 'فیل فعال', en: 'The active bishop' }, text: { fa: 'فیل c4 به f7 اشاره می‌کند و راه را برای قلعه باز می‌گذارد. در این مرحله سیاه با ...Nf6 یا ...Bc5 جواب می‌دهد.', en: 'The bishop points at f7 and prepares castling. Black usually answers with ...Nf6 or ...Bc5.' }, arrows: ['c4f7:r'], marks: ['f7'] },
    { moves: 'e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3', title: { fa: 'خط برلین', en: 'Berlin Defence' }, text: { fa: 'سیاه با ...c6 و ...d5 مرکز را می‌گیرد. فیل سفید به b3 می‌رود تا از مبادله بگریزد.', en: 'Black takes the centre with ...c6 and ...d5. The white bishop retreats to b3 to avoid being traded.' }, arrows: ['c4b3', 'd5e4:y'], marks: ['d5'] },
    { moves: 'e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nc6 O-O Nxe4', title: { fa: 'گامبی اورسوف', en: 'Urusov Gambit' }, text: { fa: 'سفید پیاده را می‌دهد تا رشد و مرکز بگیرد. سیاه با ...Nxe4 پیاده را می‌گیرد و باید دقیق دفاع کند.', en: 'White gives a pawn for development and the centre. Black takes on e4 and must defend precisely.' }, arrows: ['f1e1', 'e4f2:r'], marks: ['e4', 'f2'] },
    { moves: 'e4 e5 Bc4 Bc5 Nf3 Nc6 O-O Nf6 d3 d6', title: { fa: 'ساختار آرام', en: 'Calm symmetry' }, text: { fa: 'هر دو طرف مهره‌ها را رشد می‌دهند و قلعه می‌روند. این ساختار شبیه جووکو پیانو است.', en: 'Both sides develop and castle. This resembles the Giuoco Piano.' }, arrows: ['c5f2:r', 'c4f7:r'], marks: ['f2', 'f7'] }
  ],
  plans: {
    white: [
      { fa: 'اسب را به f3 بیاورید، قلعه بروید و با d3 و c3 مرکز را آماده کنید.', en: 'Develop Nf3, castle and prepare the centre with d3 and c3.' },
      { fa: 'گاهی با f4 یا d4 مرکز را بشکنید تا ابتکار عمل را بگیرید.', en: 'Strike with f4 or d4 to take the initiative.' },
      { fa: 'فیل را از مبادلهٔ زودرس با ...d5 دور نگه دارید و به b3 یا e2 عقب ببرید.', en: 'Keep the bishop from early trades after ...d5 by retreating to b3 or e2.' }
    ],
    black: [
      { fa: 'با ...Nf6 و ...d5 یا ...c6 مرکز را به چالش بکشید.', en: 'Challenge the centre with ...Nf6 and ...d5 or ...c6.' },
      { fa: 'با ...Bc5 فعال شوید و ...Nc6 و ...d6 را برای دفاع از e5 آماده کنید.', en: 'Develop actively with ...Bc5, then ...Nc6 and ...d6 to hold e5.' },
      { fa: 'مراقب Qh5 و حملهٔ زودهنگام به f7 باشید.', en: 'Watch out for Qh5 and early attacks on f7.' }
    ]
  },
  variations: [
    { name: { fa: 'خط برلین', en: 'Berlin Defence' }, moves: 'e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3', text: { fa: 'سیاه با ...c6 و ...d5 به مرکز می‌رسد.', en: 'Black reaches the centre with ...c6 and ...d5.' } },
    { name: { fa: 'گامبی اورسوف', en: 'Urusov Gambit' }, moves: 'e4 e5 Bc4 Nf6 d4 exd4 Nf3 Nc6 O-O Nxe4', text: { fa: 'گامبی تند با رشد سریع برای سفید.', en: 'A sharp gambit with quick development for White.' } },
    { name: { fa: 'خط ...Bc5', en: '...Bc5 line' }, moves: 'e4 e5 Bc4 Bc5 Nf3 Nc6 O-O Nf6 d3 d6', text: { fa: 'ساختار متقارن و آرام.', en: 'A calm, symmetrical structure.' } },
    { name: { fa: 'خط ...Bc5 با c3', en: '...Bc5 with c3' }, moves: 'e4 e5 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', text: { fa: 'سفید مرکز را می‌سازد و سیاه با کیش جواب می‌دهد.', en: 'White builds a centre and Black replies with a check.' } },
    { name: { fa: 'خط ...Nc6', en: '...Nc6 line' }, moves: 'e4 e5 Bc4 Nc6 Nf3 Nf6 d3 Bc5', text: { fa: 'مشابه جووکو پیانو.', en: 'Similar to the Giuoco Piano.' } },
    { name: { fa: 'انتقال به وین', en: 'Transposition to Vienna' }, moves: 'e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5', text: { fa: 'ممکن است با Nc3 به خط‌های وین بروید.', en: 'Nc3 can lead into Vienna lines.' } }
  ],
  traps: [
    { name: { fa: 'مات سریع f7', en: 'Quick mate on f7' }, moves: 'e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7', text: { fa: 'اگر سیاه ...Nf6 بزند و از f7 دفاع نکند، وزیر با پشتیبانی فیل مات می‌کند.', en: 'If Black answers ...Nf6 without covering f7, the queen supported by the bishop gives mate.' } }
  ],
  players: { fa: 'بازی فیل شاه در همهٔ سطوح استفاده می‌شود و به‌خاطر سادگی برای آموزش مناسب است.', en: 'The Bishop\'s Opening is played at all levels and is simple enough to teach beginners.' },
  tips: [
    { fa: 'اسب‌ها را زود بیرون بیاورید و قلعه بروید؛ نیاز به حفظ نظریهٔ زیاد نیست.', en: 'Develop the knights early and castle; little memorised theory is needed.' },
    { fa: 'اگر سیاه هستید، مراقب f7 باشید و فیل را روی c5 فعال کنید.', en: 'As Black, guard f7 and activate the bishop on c5.' },
    { fa: 'پیش از f4 یا d4 دقت کنید که اسب‌ها و فیل‌ها آماده باشند.', en: 'Before f4 or d4, make sure the knights and bishops are ready.' }
  ],
  sources: [
    { title: "Bishop's Opening - Wikipedia", url: 'https://en.wikipedia.org/wiki/Bishop%27s_Opening' },
    { title: "Bishop's Opening - Chess.com openings", url: 'https://www.chess.com/openings/Bishops-Opening' },
    { title: 'Urusov Gambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Urusov_Gambit' }
  ]
});

LEARN.push({
  id: 'center-danish', group: 'open', level: 2,
  name: { fa: 'بازی مرکزی و گامبی دانمارکی', en: 'Center Game and Danish Gambit' },
  tagline: { fa: 'سفید با d4 فوراً مرکز را به چالش می‌کشد و گاهی برای رشد، پیاده فدا می‌کند.', en: 'White hits the centre with d4 straight away and may give pawns for quick development.' },
  style: { fa: 'تند و تاکتیکی', en: 'Sharp and tactical' },
  moves: 'e4 e5 d4 exd4 c3',
  intro: [
    { fa: 'در بازی مرکزی سفید با d4 پیادهٔ مرکزی سیاه را مبادله می‌کند. اگر سیاه بگیرد و سفید Qxd4 بزند، وزیر زود بیرون می‌آید و اسب سیاه با تمپو به آن حمله می‌کند.', en: 'In the Center Game White trades the centre pawn with d4. If Black takes and White recaptures Qxd4, the queen comes out early and gets chased by tempo moves.' },
    { fa: 'در گامبی دانمارکی سفید به‌جای آن با c3 دو پیاده فدا می‌کند تا فیل‌ها را به قطرهای بلند بفرستد و حمله‌ای قوی به شاه بسازد.', en: 'In the Danish Gambit White plays c3 and gives up one or two pawns to open lines for both bishops and attack the king.' },
    { fa: 'این دو بازی برای آنان که تاکتیک و ابتکار را به مواد ترجیح می‌دهند مناسب‌اند.', en: 'Both suit players who prefer tactics and initiative over material.' }
  ],
  steps: [
    { moves: 'e4 e5 d4 exd4 Qxd4 Nc6', title: { fa: 'بازی مرکزی', en: 'Center Game' }, text: { fa: 'وزیر روی d4 بیرون آمده و با ...Nc6 هدف حمله می‌شود. سفید باید دوباره وزیر را حرکت دهد و سیاه تمپو می‌گیرد.', en: 'The queen is out on d4 and gets hit by ...Nc6. White must move it again, giving Black tempi.' }, arrows: ['c6d4:r'], marks: ['d4:r'] },
    { moves: 'e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4', title: { fa: 'ادامه', en: 'Continuation' }, text: { fa: 'وزیر به e3 می‌رود. سیاه با ...Nf6 و ...Bb4 مهره‌ها را رشد می‌دهد و بازی برابر یا کمی بهتر دارد.', en: 'The queen retreats to e3. Black develops with ...Nf6 and ...Bb4 and is at least equal.' }, arrows: ['b4c3:y', 'f6e4:y'], marks: ['e3'] },
    { moves: 'e4 e5 d4 exd4 c3', title: { fa: 'گامبی دانمارکی', en: 'Danish Gambit' }, text: { fa: 'سفید با c3 پیاده‌ای پیشنهاد می‌دهد. اگر سیاه بگیرد، سفید با فیل‌ها و مهره‌ها بازی را باز می‌کند.', en: 'White offers a pawn with c3. If Black takes, White opens lines for bishops and pieces.' }, arrows: ['c3d4', 'f1c4:y'], marks: ['d4', 'c3'] },
    { moves: 'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2', title: { fa: 'دو پیاده برای حمله', en: 'Two pawns for the attack' }, text: { fa: 'بعد از دو فداکاری سفید فیل‌های قوی روی b2 و c4 دارد که به f7 و g7 اشاره می‌کنند. سیاه یک ماده اضافه دارد ولی باید دقت کند.', en: 'After two pawn sacrifices White has strong bishops on b2 and c4 aiming at f7 and g7. Black is up material but must be careful.' }, arrows: ['b2g7:r', 'c4f7:r'], marks: ['f7', 'g7'] },
    { moves: 'e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 Nf6', title: { fa: 'رد گامبی دانمارکی', en: 'Danish declined' }, text: { fa: 'سیاه با ...d5 مرکز را پس می‌گیرد و بازی را تقریباً برابر می‌کند. سفید با رشد سریع جبران می‌کند ولی مزیت ندارد.', en: 'Black strikes back with ...d5 and equalises more or less. White gets development but no real advantage.' }, arrows: ['d5d4:y', 'g4f3:y'], marks: ['d5'] }
  ],
  plans: {
    white: [
      { fa: 'در بازی مرکزی، وزیر را زود به e3 بیاورید و با Nc3 و Bd2 رشد کنید، سپس قلعه بزرگ بروید.', en: 'In the Center Game bring the queen to e3, develop with Nc3 and Bd2, and consider castling long.' },
      { fa: 'در دانمارکی، فیل‌ها را به c4 و b2 ببرید و به f7 و g7 فشار بیاورید.', en: 'In the Danish place the bishops on c4 and b2 and attack f7 and g7.' },
      { fa: 'هر لحظه به تاکتیک‌های وزیر و فیل روی قطرها فکر کنید.', en: 'Always look for queen and bishop tactics along the diagonals.' }
    ],
    black: [
      { fa: 'در بازی مرکزی با ...Nc6 و ...Nf6 تمپو بگیرید و سریع رشد کنید.', en: 'In the Center Game gain tempi with ...Nc6 and ...Nf6 and develop fast.' },
      { fa: 'در دانمارکی، اگر پیاده‌ها را گرفتید، با ...d5 و ...Nf6 پیاده‌ها را پس بدهید.', en: 'In the Danish, after taking pawns, return material with ...d5 and ...Nf6 where needed.' },
      { fa: 'با ...d5 یا ...Nf6 جلوی حمله به f7 را بگیرید و شاه را به امنیت ببرید.', en: 'Stop attacks on f7 with ...d5 or ...Nf6 and castle your king.' }
    ]
  },
  variations: [
    { name: { fa: 'بازی مرکزی پذیرفته', en: 'Center Game Accepted' }, moves: 'e4 e5 d4 exd4 Qxd4 Nc6 Qe3', text: { fa: 'خط اصلی؛ سفید وزیر را عقب می‌برد.', en: 'Main line; White retreats the queen.' } },
    { name: { fa: 'خط ...Nf6', en: '...Nf6 line' }, moves: 'e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4', text: { fa: 'سیاه سریع رشد می‌کند.', en: 'Black develops quickly.' } },
    { name: { fa: 'پولسن', en: 'Paulsen Attack' }, moves: 'e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8', text: { fa: 'سفید قلعه بزرگ می‌رود و سیاه ستون e را می‌گیرد.', en: 'White castles long and Black takes the e-file.' } },
    { name: { fa: 'گامبی دانمارکی', en: 'Danish Gambit' }, moves: 'e4 e5 d4 exd4 c3', text: { fa: 'سفید پیاده می‌دهد.', en: 'White offers a pawn.' } },
    { name: { fa: 'دانمارکی پذیرفته', en: 'Danish accepted' }, moves: 'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2', text: { fa: 'دو پیاده برای حمله.', en: 'Two pawns for the attack.' } },
    { name: { fa: 'دانمارکی با Nxc3', en: 'Danish with Nxc3' }, moves: 'e4 e5 d4 exd4 c3 dxc3 Nxc3 Nc6 Nf3 Bb4 Bc4 d6', text: { fa: 'سفید فقط یک پیاده می‌دهد و بازی ایمن‌تر است.', en: 'White gives just one pawn and the game is safer.' } },
    { name: { fa: 'دانمارکی با ...d5', en: 'Danish with ...d5' }, moves: 'e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 Nf6', text: { fa: 'رد گامبی با ...d5.', en: 'The gambit is declined with ...d5.' } }
  ],
  traps: [],
  players: { fa: 'این دو خط بیشتر در بازی‌های باشگاهی و سریع دیده می‌شوند و در سطح بالا نادرند.', en: 'These lines are mostly seen in club and fast games and are rare at high level.' },
  tips: [
    { fa: 'اگر سفید هستید، قبل از گامبی دانمارکی مطمئن شوید می‌توانید حمله را ادامه دهید.', en: 'As White, make sure you can follow up before playing the Danish Gambit.' },
    { fa: 'اگر سیاه هستید، به جای حرص مادی، رشد مهره‌ها را در نظر بگیرید و با ...d5 پیاده را پس بدهید.', en: 'As Black, think development rather than greed and return the pawn with ...d5.' },
    { fa: 'در بازی مرکزی از اینکه وزیر زود بیرون آمد نگران نباشید، فقط تمپو را حساب کنید.', en: 'In the Center Game, count tempi rather than worrying about the early queen.' }
  ],
  sources: [
    { title: 'Center Game - Wikipedia', url: 'https://en.wikipedia.org/wiki/Center_Game' },
    { title: 'Danish Gambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Danish_Gambit' },
    { title: 'Danish Gambit - Chess.com openings', url: 'https://www.chess.com/openings/Danish-Gambit' }
  ]
});

LEARN.push({
  id: 'rare-e4', group: 'open', level: 2,
  name: { fa: 'دفاع‌های نادر در برابر e4', en: 'Rare Defences to 1.e4' },
  tagline: { fa: 'اوئن، نیمتسوویچ و سنت جرج؛ سه پاسخ غیرمعمول که حریف را از نظریه بیرون می‌کشند.', en: "Owen's, Nimzowitsch and St. George: three offbeat replies that pull White out of theory." },
  style: { fa: 'غیرمعمول و غافلگیرکننده', en: 'Offbeat and surprising' },
  moves: 'e4 b6',
  intro: [
    { fa: 'این دفاع‌ها به‌جای ...e5 و ...c5 راه‌های غیرمعمول می‌روند. هدفشان سردرگم کردن حریف و ساختن بازی در ساختارهایی است که سفید کمتر دیده است.', en: 'These defences avoid the usual ...e5 and ...c5 and aim to confuse White with unfamiliar structures.' },
    { fa: 'دفاع اوئن (...b6) و سنت جرج (...a6) فیل‌ها را در جناح وزیر رشد می‌دهند؛ نیمتسوویچ (...Nc6) اسب را زود وارد بازی می‌کند.', en: "Owen's (...b6) and St. George (...a6) aim at queen-side bishop development; the Nimzowitsch (...Nc6) develops the knight at once." },
    { fa: 'این دفاع‌ها ریسک دارند؛ باید پیش از استفاده اصول هر کدام را بیاموزید.', en: 'They carry some risk, so learn the basic ideas of each before using them.' }
  ],
  steps: [
    { moves: 'e4 b6 d4 Bb7', title: { fa: 'دفاع اوئن', en: "Owen's Defence" }, text: { fa: 'فیل b7 به مرکز و پیاده e4 فشار می‌آورد. سیاه عمداً مرکز سفید را می‌پذیرد و بعداً با ...e6 و ...c5 به آن حمله می‌کند.', en: "The b7 bishop eyes e4. Black allows White's centre and plans to attack it later with ...e6 and ...c5." }, arrows: ['b7e4:y', 'e4e5'], marks: ['b7', 'e4'] },
    { moves: 'e4 b6 d4 Bb7 Bd3 Nf6 Qe2 e6 Nf3', title: { fa: 'ادامهٔ اوئن', en: "Owen's continuation" }, text: { fa: 'سفید با Bd3 و Qe2 از e4 دفاع می‌کند و رشد خود را کامل می‌کند. سیاه با ...c5 برای مبارزه آماده می‌شود.', en: 'White defends e4 with Bd3 and Qe2 and develops. Black prepares ...c5 to fight back.' }, arrows: ['e2e4', 'd3e4'], marks: ['e4'] },
    { moves: 'e4 Nc6 d4 d5 Nc3 dxe4 d5 Ne5 Qd4 Ng6', title: { fa: 'نیمتسوویچ', en: 'Nimzowitsch' }, text: { fa: 'سیاه اسب c6 را زود بیرون آورده و سفید با d5 اسب را می‌راند. اسب سیاه به e5 و سپس g6 می‌رود تا ایمن شود.', en: 'Black develops the knight early. After d5 the knight is driven out and escapes via e5 to g6.' }, arrows: ['c6e5:y', 'e5g6:y', 'd4e5:r'], marks: ['d5', 'e5'] },
    { moves: 'e4 Nc6 Nf3 e5', title: { fa: 'نیمتسوویچ: ...e5', en: 'Nimzowitsch: ...e5' }, text: { fa: 'سیاه به ساختار بازی باز بازمی‌گردد و بازی شبیه اسکاتلندی یا بازی اسب‌ها می‌شود.', en: 'Black returns to an open-game structure and the play resembles Scotch or Four Knights ideas.' }, arrows: ['e5d4:y'], marks: ['e5'] },
    { moves: 'e4 a6 d4 b5 Bd3 Bb7 Nf3 Nf6 Qe2 e6', title: { fa: 'دفاع سنت جرج', en: 'St. George Defence' }, text: { fa: 'سیاه با ...a6 و ...b5 جناح وزیر را باز می‌کند، فیل b7 را فعال می‌کند. مرکز سفید قوی ولی قابل حمله است.', en: "Black opens the queen side with ...a6 and ...b5 and activates the b7 bishop. White's centre is strong but can be challenged." }, arrows: ['b7e4:y', 'a6a5:y'], marks: ['b5', 'b7'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز بگیرید (d4 و Nf3 یا Nc3) و از حمله به e4 با Bd3 و Qe2 دفاع کنید.', en: 'Take the centre with d4 and Nf3 or Nc3 and guard e4 with Bd3 and Qe2.' },
      { fa: 'در اوئن و سنت جرج اگر سیاه ضعف ایجاد کرد، با پیشروی f4 یا e5 حمله کنید.', en: "Against Owen's and St. George, use f4 or e5 to attack if Black creates weaknesses." },
      { fa: 'در نیمتسوویچ از ...e5 نترسید؛ مهره‌ها را رشد دهید و با d4 مرکز را مستحکم کنید.', en: 'Against the Nimzowitsch, develop calmly and use d4 to take the centre.' }
    ],
    black: [
      { fa: 'مهره‌ها را در سایهٔ مرکز سفید رشد دهید و سپس با ...e6، ...c5 یا ...f5 حمله کنید.', en: 'Develop behind White\'s centre, then undermine it with ...e6, ...c5 or ...f5.' },
      { fa: 'فیل b7 را فعال نگه دارید و ضعف‌های سفید روی e4 را هدف بگیرید.', en: 'Keep the b7 bishop active and target e4.' },
      { fa: 'در نیمتسوویچ، به ...d5 یا ...e5 بروید تا بازی را به ساختار آشنا برگردانید.', en: 'In the Nimzowitsch, go for ...d5 or ...e5 to return to familiar structures.' }
    ]
  },
  variations: [
    { name: { fa: 'اوئن: خط اصلی', en: 'Owen: main line' }, moves: 'e4 b6 d4 Bb7 Bd3 Nf6 Qe2 e6 Nf3', text: { fa: 'سفید رشد سالم می‌کند و سیاه مرکز را هدف می‌گیرد.', en: 'White develops soundly while Black targets the centre.' } },
    { name: { fa: 'اوئن با Nc3', en: 'Owen with Nc3' }, moves: 'e4 b6 d4 Bb7 Nc3 e6 Nf3 Nf6', text: { fa: 'سفید ساده رشد می‌کند.', en: 'White develops simply.' } },
    { name: { fa: 'نیمتسوویچ: پیشروی', en: 'Nimzowitsch: Advance' }, moves: 'e4 Nc6 d4 d5 e5 Bf5', text: { fa: 'ساختار شبیه فرانسوی/کارو-کان.', en: 'A structure similar to the French or Caro-Kann.' } },
    { name: { fa: 'نیمتسوویچ: Nc3', en: 'Nimzowitsch: Nc3' }, moves: 'e4 Nc6 d4 d5 Nc3 dxe4 d5 Ne5 Qd4 Ng6', text: { fa: 'اسب سیاه به g6 می‌گریزد.', en: 'The black knight escapes to g6.' } },
    { name: { fa: 'نیمتسوویچ: Nf3', en: 'Nimzowitsch: Nf3' }, moves: 'e4 Nc6 Nf3 d6 d4 Nf6 Nc3 Bg4', text: { fa: 'بازی انعطاف‌پذیر با ...d6.', en: 'A flexible game with ...d6.' } },
    { name: { fa: 'نیمتسوویچ: ...e5', en: 'Nimzowitsch: ...e5' }, moves: 'e4 Nc6 Nf3 e5 Bc4 Nf6', text: { fa: 'بازگشت به ساختار بازی باز.', en: 'A return to open-game structure.' } },
    { name: { fa: 'سنت جرج: خط اصلی', en: 'St. George: main line' }, moves: 'e4 a6 d4 b5 Bd3 Bb7 Nf3 Nf6 Qe2 e6', text: { fa: 'سیاه با فیل b7 فعال است.', en: 'Black is active with the b7 bishop.' } },
    { name: { fa: 'سنت جرج با Nc3', en: 'St. George with Nc3' }, moves: 'e4 a6 d4 b5 Nf3 Bb7 Bd3 Nf6 Qe2 e6', text: { fa: 'سفید رشد معمولی را ادامه می‌دهد.', en: 'White continues with normal development.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع‌ها بیشتر در بازی‌های سریع و باشگاهی برای غافلگیری استفاده می‌شوند.', en: 'These defences are mostly used for surprise in club and fast games.' },
  tips: [
    { fa: 'اگر سیاه هستید، ساختارهای اصلی را بیاموزید و با ...e6 و ...c5 به مرکز حمله کنید.', en: 'As Black, learn the key structures and attack the centre with ...e6 and ...c5.' },
    { fa: 'اگر سفید هستید، مرکز خود را با رشد درست حفظ کنید و از حملهٔ زودهنگام بپرهیزید.', en: 'As White, keep your centre with solid development and avoid early overreach.' },
    { fa: 'فیل b7 را همیشه زیر نظر داشته باشید؛ قطر b7–g2 اهمیت دارد.', en: 'Always watch the b7 bishop; the b7–g2 diagonal matters.' }
  ],
  sources: [
    { title: "Owen's Defence - Wikipedia", url: 'https://en.wikipedia.org/wiki/Owen%27s_Defence' },
    { title: 'Nimzowitsch Defence - Wikipedia', url: 'https://en.wikipedia.org/wiki/Nimzowitsch_Defence' },
    { title: "St. George Defence - Wikipedia", url: 'https://en.wikipedia.org/wiki/St._George_Defence' }
  ]
});
