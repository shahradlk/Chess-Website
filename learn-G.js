// learn-G.js : Benoni family, Benko, Budapest, Old Indian, Trompowsky, Torre
LEARN.push({
  id: 'benoni', group: 'indian', level: 3,
  name: { fa: 'دفاع بنونی', en: 'Benoni Defense' },
  tagline: { fa: 'سیاه عدم تقارن را می‌پذیرد و با حملهٔ متقابل در جناح وزیر به جنگ مرکز سفید می‌رود.', en: 'Black accepts an unbalanced structure and counterattacks the white centre from the queenside.' },
  style: { fa: 'تیز و نامتقارن', en: 'Sharp and asymmetrical' },
  moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6',
  intro: [
    { fa: 'پس از d5 سفید فضای زیادی در مرکز می‌گیرد. سیاه با ...e6 و ...exd5 ساختاری می‌سازد که در آن سفید اکثریت پیاده در مرکز و سیاه اکثریت پیاده در جناح وزیر دارد.', en: 'After d5 White grabs a lot of central space. Black answers with ...e6 and ...exd5 and gets a structure where White has the central pawn majority and Black has the queenside majority.' },
    { fa: 'سیاه به فیل g7 در قطر بلند، اسب‌های فعال و حملهٔ متقابل با ...b5 تکیه می‌کند. سفید اگر بتواند با e5 در مرکز پیشروی کند، برتری می‌گیرد.', en: 'Black relies on the bishop on g7 along the long diagonal, active knights and the ...b5 break. If White manages to push e4-e5 at the right moment, White gets a strong initiative.' },
    { fa: 'این دفاع برای بازیکنان تهاجمی و آماده برای نظریهٔ سنگین مناسب است. اشتباه کوچک در آن زود تنبیه می‌شود.', en: 'It suits aggressive players who accept heavy theory. Small inaccuracies are punished quickly in this opening.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 c5 d5',
      title: { fa: 'پیاده به d5', en: 'The pawn goes to d5' },
      text: { fa: 'سفید به‌جای مبادله در مرکز، با d5 فضا می‌گیرد. اکنون پیادهٔ c5 سیاه به پیادهٔ d5 فشار می‌آورد و ساختار نامتقارن می‌شود.', en: 'Instead of exchanging in the centre, White gains space with d5. Black\'s c5 pawn now challenges the d5 pawn and the structure becomes unbalanced.' },
      arrows: ['c5d4:r'], marks: ['d5'] },
    { moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6',
      title: { fa: 'ساختار بنونی مدرن', en: 'The Modern Benoni structure' },
      text: { fa: 'سفید پیادهٔ d5 و اکثریت مرکزی دارد؛ سیاه اکثریت در جناح وزیر. پیادهٔ d6 از خانهٔ e5 محافظت می‌کند و ...b5 بعداً مطرح می‌شود.', en: 'White has the d5 pawn and the central majority while Black has the queenside majority. The d6 pawn covers e5 and the ...b5 break comes later.' },
      arrows: ['b7b5:b', 'e2e4:y'], marks: ['d5', 'd6:r'] },
    { moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O',
      title: { fa: 'ادامهٔ اصلی', en: 'The main line' },
      text: { fa: 'سفید مرکز e4 و d5 را ساخته و آمادهٔ پیشروی در مرکز است. فیل g7 سیاه روی قطر بلند به پیادهٔ b2 فشار می‌آورد و سیاه با ...Re8 و ...Nbd7 ادامه می‌دهد.', en: 'White has built the e4 and d5 pawns and is ready to push in the centre. Black\'s bishop on g7 eyes the long diagonal, and Black follows with ...Re8 and ...Nbd7.' },
      arrows: ['g7b2:b', 'e4e5:y'], marks: ['e5:r'] },
    { moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 h3 O-O Bd3 b5',
      title: { fa: 'ضربهٔ ...b5', en: 'The ...b5 break' },
      text: { fa: 'حملهٔ متقابل اصلی سیاه ...b5 است. اگر سفید پیاده را بگیرد، ستون b و فیل g7 برای سیاه فعال می‌شوند.', en: 'Black\'s main counterplay is the ...b5 break. If White takes the pawn, the b-file and the g7 bishop become active for Black.' },
      arrows: ['b7b5:b', 'd3b5:r'], marks: ['b5'] },
    { moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+',
      title: { fa: 'حملهٔ تایمانوف', en: 'The Taimanov Attack' },
      text: { fa: 'سفید با f4 و کیش Bb5+ مرکز را به‌سرعت پیش می‌برد تا e5 را بگیرد. سیاه باید دقیق از خود دفاع کند.', en: 'White uses f4 and the check Bb5+ to prepare a quick e5 push. Black must defend with great care.' },
      arrows: ['f2f4', 'b5e8:y', 'e4e5:r'], marks: ['e5:r'] }
  ],
  plans: {
    white: [
      { fa: 'پیشروی e4-e5 در لحظهٔ مناسب تا مرکز را باز کنید و حمله را آغاز کنید.', en: 'Push e4-e5 at the right moment to open the centre and start an attack.' },
      { fa: 'جلوی ...b5 را بگیرید، مثلاً با a4 و فیل یا اسب فعال روی خانه‌های جناح وزیر.', en: 'Hold back the ...b5 break, for example with a4 and active pieces covering the queenside squares.' },
      { fa: 'فیل g7 را با ساختار پیاده و مهره‌های خوب‌چیده خنثی کنید، به‌ویژه خانهٔ b2 و e5.', en: 'Neutralise the g7 bishop with a solid pawn setup and well-placed pieces, especially around b2 and e5.' },
      { fa: 'گاهی با g3 و فیانکتو یا با f4 به شکل متفاوتی بازی کنید تا سیاه را از نقشهٔ آشنا دور کنید.', en: 'Sometimes choose a different setup, such as g3 with a fianchetto or f4, to take Black out of known theory.' }
    ],
    black: [
      { fa: 'ضربهٔ ...b5 را بزنید تا ستون‌های b و a باز شوند و مهره‌ها فعال شوند.', en: 'Play the ...b5 break to open the a- and b-files and activate your pieces.' },
      { fa: 'اسب را به c5 یا e5 برسانید؛ این خانه‌ها پایگاه خوبی هستند.', en: 'Bring a knight to c5 or e5. These are good outposts for it.' },
      { fa: 'فیل g7 را روی قطر بلند نگه دارید و رخ‌ها را به e8 و b8 ببرید.', en: 'Keep the bishop on the long diagonal and place the rooks on e8 and b8.' },
      { fa: 'اجازه ندهید e5 به‌راحتی انجام شود؛ مراقب پیشروی سفید در مرکز باشید.', en: 'Do not allow e5 easily. Watch the white central advance at all times.' }
    ]
  },
  variations: [
    { name: { fa: 'دفاع بنونی', en: 'Benoni Defense' }, moves: 'd4 Nf6 c4 c5 d5', text: { fa: 'نقطهٔ شروع خانواده: سفید با d5 پیشروی می‌کند و سیاه باید تصمیم بگیرد که با ...e6، ...b5 یا ...e5 جواب بدهد.', en: 'The starting point of the family: White advances with d5, and Black chooses between ...e6, ...b5 or ...e5.' } },
    { name: { fa: 'بنونی مدرن', en: 'Modern Benoni' }, moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6', text: { fa: 'ساختار اصلی: سفید مرکز دارد و سیاه اکثریت جناح وزیر. بیشتر نظریهٔ بنونی از اینجا ادامه می‌یابد.', en: 'The main structure: White has the centre and Black has the queenside majority. Most Benoni theory grows from here.' } },
    { name: { fa: 'ادامهٔ اصلی با Nf3 و Be2', en: 'Main line with Nf3 and Be2' }, moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O', text: { fa: 'سفید رشد طبیعی مهره‌ها را انجام می‌دهد و قلعه می‌رود؛ سیاه با ...Re8 و ...Nbd7 آماده می‌شود.', en: 'White develops naturally and castles, and Black prepares with ...Re8 and ...Nbd7.' } },
    { name: { fa: 'حملهٔ تایمانوف', en: 'Taimanov Attack' }, moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Bb5+', text: { fa: 'خط تهاجمی سفید با f4 و کیش از b5 که آمادهٔ e5 است.', en: 'White\'s aggressive setup with f4 and a check on b5, preparing e5.' } },
    { name: { fa: 'ساختار با فیانکتوی سفید', en: 'White fianchetto setup' }, moves: 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 Nf3 g6 g3 Bg7 Bg2 O-O', text: { fa: 'سفید با g3 و Bg2 ساختاری آرام‌تر انتخاب می‌کند و پیشروی سریع e4 را به تعویق می‌اندازد.', en: 'White chooses the calmer g3 and Bg2 setup and delays the e4 advance.' } },
    { name: { fa: 'بنونی چکی', en: 'Czech Benoni' }, moves: 'd4 Nf6 c4 c5 d5 e5', text: { fa: 'سیاه با ...e5 مرکز را قفل می‌کند. ساختار بسته‌تر می‌شود و بازی در جناح‌ها اتفاق می‌افتد.', en: 'Black locks the centre with ...e5. The structure becomes closed and play moves to the wings.' } },
    { name: { fa: 'بنونی کهن', en: 'Old Benoni' }, moves: 'd4 c5 d5 d6 Nc3 g6 e4 Bg7', text: { fa: 'سیاه همان ساختار را با ترتیب دیگری می‌سازد و هنوز اسب را به f6 نبرده است. بخش جداگانه‌ای دارد.', en: 'Black reaches a similar structure by another move order and has not yet played Nf6. It has its own lesson card.' } }
  ],
  traps: [],
  players: { fa: 'بنونی مدرن به عنوان دفاعی تهاجمی و پرنظریه شناخته می‌شود و بازیکنان دوست‌دار موقعیت‌های نامتقارن آن را انتخاب می‌کنند.', en: 'The Modern Benoni is known as an aggressive, theory-heavy defence, chosen by players who like unbalanced positions.' },
  tips: [
    { fa: 'پیش از بازی کردن بنونی، ایده‌های e5 و ...b5 را خوب بشناسید؛ همه‌چیز دور آن‌ها می‌گردد.', en: 'Before playing the Benoni, learn the ideas of e5 and ...b5 well. Everything revolves around them.' },
    { fa: 'اگر با سفید بازی می‌کنید، نقشهٔ آرام با Nf3 و Be2 را اول یاد بگیرید و بعد خط‌های تیزتر را.', en: 'With White, learn the calm Nf3 and Be2 plan first, then the sharper lines.' },
    { fa: 'به خانهٔ e5 و قطر بلند همیشه توجه کنید؛ بیشتر تاکتیک‌ها آنجا رخ می‌دهد.', en: 'Always keep an eye on the e5 square and the long diagonal. Most tactics happen there.' }
  ],
  sources: [
    { title: 'Benoni Defense - 365Chess', url: 'https://365chess.com/chess-openings/Benoni-Defense' },
    { title: 'Benoni openings - ChessBase', url: 'https://shop.chessbase.com/en/openings/benoni' },
    { title: 'Modern Benoni - Wikipedia', url: 'https://en.wikipedia.org/wiki/Modern_Benoni' }
  ]
});

LEARN.push({
  id: 'old-benoni', group: 'indian', level: 2,
  name: { fa: 'دفاع بنونی کهن', en: 'Old Benoni' },
  tagline: { fa: 'سیاه با ...c5 در برابر d4 سریع به مرکز ضربه می‌زند و ساختار بنونی را می‌سازد.', en: 'Black hits the centre at once with ...c5 and aims for a Benoni-type structure.' },
  style: { fa: 'انعطاف‌پذیر و مقابله‌ای', en: 'Flexible and counter-punching' },
  moves: 'd4 c5 d5',
  intro: [
    { fa: 'پس از 1.d4 c5 سفید با d5 فضا می‌گیرد. این بازی شبیه بنونی است اما سیاه هنوز اسب خود را به f6 نبرده و گزینه‌های بیشتری دارد.', en: 'After 1.d4 c5 White gains space with d5. It resembles the Benoni, but Black has not yet played Nf6 and keeps more options.' },
    { fa: 'سیاه می‌تواند با ...d6 و ...g6 ساختاری شبیه بنونی بسازد یا با ...e5 مرکز را قفل کند.', en: 'Black can set up with ...d6 and ...g6 for a Benoni-like game or lock the centre with ...e5.' }
  ],
  steps: [
    { moves: 'd4 c5',
      title: { fa: 'پیاده به c5', en: 'The c-pawn moves' },
      text: { fa: 'سیاه از همان ابتدا به مرکز سفید ضربه می‌زند. سفید می‌تواند dxc5 بزند یا با d5 فضا بگیرد.', en: 'Black challenges the white centre immediately. White can take on c5 or gain space with d5.' },
      arrows: ['c5d4:r'], marks: ['c5'] },
    { moves: 'd4 c5 d5',
      title: { fa: 'فضا در مرکز', en: 'Space in the centre' },
      text: { fa: 'پیادهٔ d5 فضا می‌دهد و سیاه باید نقش جدیدی برای پیاده‌های c و d خود بیابد.', en: 'The d5 pawn gives White space, and Black has to find a new role for the c- and d-pawns.' },
      arrows: ['c5c4:b'], marks: ['d5'] },
    { moves: 'd4 c5 d5 d6 Nc3 g6 e4 Bg7',
      title: { fa: 'ساختار فیانکتو', en: 'Fianchetto structure' },
      text: { fa: 'سیاه فیل را روی قطر بلند می‌گذارد و سفید مرکز e4-d5 را دارد. بازی به بنونی مدرن شباهت زیادی دارد.', en: 'Black puts the bishop on the long diagonal, White has the e4-d5 centre, and the game closely resembles the Modern Benoni.' },
      arrows: ['g7b2:b', 'e4e5:y'], marks: ['e5'] },
    { moves: 'd4 c5 d5 e5',
      title: { fa: 'قفل کردن مرکز', en: 'Locking the centre' },
      text: { fa: 'با ...e5 سیاه مرکز را می‌بندد. بازی در جناح‌ها دنبال می‌شود و فیل‌ها اهمیت زیادی پیدا می‌کنند.', en: 'With ...e5 Black closes the centre. The play moves to the wings and the bishops become important.' },
      arrows: ['e7e5:b'], marks: ['d5', 'e5'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز e4 و d5 بسازید و فضای بیشتر بگیرید.', en: 'Build an e4 and d5 centre and keep your space advantage.' },
      { fa: 'اسب‌ها را به c3 و f3 بیاورید و فیل را روی قطر مناسب بگذارید.', en: 'Develop the knights to c3 and f3 and place the bishops on good diagonals.' },
      { fa: 'اگر سیاه ...e5 بزند، با پیاده‌های جناح وزیر یا g4 به دنبال بازی باشید.', en: 'If Black locks with ...e5, look for play with queenside pawns or g4.' }
    ],
    black: [
      { fa: 'با ...d6، ...g6 و ...Bg7 فیل را روی قطر بلند فعال کنید.', en: 'Use ...d6, ...g6 and ...Bg7 to activate the bishop on the long diagonal.' },
      { fa: 'ضربهٔ ...b5 یا ...f5 را برای حملهٔ متقابل آماده کنید.', en: 'Prepare the ...b5 or ...f5 break for counterplay.' },
      { fa: 'به خانهٔ e5 مراقب باشید و اجازه ندهید سفید آزادانه پیشروی کند.', en: 'Watch the e5 square and do not let White advance freely.' }
    ]
  },
  variations: [
    { name: { fa: 'دفاع بنونی کهن', en: 'Old Benoni' }, moves: 'd4 c5', text: { fa: 'سیاه بی‌درنگ با ...c5 به مرکز فشار می‌آورد.', en: 'Black strikes the centre at once with ...c5.' } },
    { name: { fa: 'ادامه با d5', en: 'White plays d5' }, moves: 'd4 c5 d5', text: { fa: 'ادامهٔ اصلی. سفید فضا می‌گیرد و ساختاری شبیه بنونی پدید می‌آید.', en: 'The main reply. White gains space and a Benoni-like structure appears.' } },
    { name: { fa: 'ساختار شبیه بنونی', en: 'Benoni-style setup' }, moves: 'd4 c5 d5 d6 Nc3 g6 e4 Bg7', text: { fa: 'سیاه فیل را فیانکتو می‌کند و سفید مرکز می‌گیرد.', en: 'Black fianchettoes the bishop and White takes the centre.' } },
    { name: { fa: 'قفل مرکز با e5', en: 'Locked centre with ...e5' }, moves: 'd4 c5 d5 e5', text: { fa: 'سیاه مرکز را می‌بندد و بازی استراتژیک می‌شود.', en: 'Black closes the centre and the game turns strategic.' } },
    { name: { fa: 'تبادل با dxc5', en: 'Taking on c5' }, moves: 'd4 c5 dxc5 e6', text: { fa: 'سفید پیاده می‌گیرد، سیاه با رشد سریع جبران می‌کند. سفید باید مراقب باشد پیاده را نگه ندارد و عقب بماند.', en: 'White takes a pawn and Black aims for quick development in return. White must not fall behind in development.' } }
  ],
  traps: [],
  players: { fa: 'این خط معمولاً در سطح باشگاهی دیده می‌شود و اغلب به ساختار بنونی منتقل می‌شود.', en: 'This line mostly appears at club level and often transposes into Benoni-type structures.' },
  tips: [
    { fa: 'بنونی کهن را با بنونی مدرن مقایسه کنید؛ ایده‌ها بسیار شبیه‌اند.', en: 'Compare the Old Benoni with the Modern Benoni. The ideas are very similar.' },
    { fa: 'فیل g7 را سریع فعال کنید.', en: 'Activate the g7 bishop quickly.' },
    { fa: 'اگر سفید dxc5 زد، رشد سریع مهم‌تر از پس‌گرفتن فوری پیاده است.', en: 'If White takes on c5, quick development matters more than winning the pawn back immediately.' }
  ],
  sources: [
    { title: 'Benoni Defense - 365Chess', url: 'https://365chess.com/chess-openings/Benoni-Defense' },
    { title: 'Benoni openings - ChessBase', url: 'https://shop.chessbase.com/en/openings/benoni' },
    { title: 'Modern Benoni - Wikipedia', url: 'https://en.wikipedia.org/wiki/Modern_Benoni' }
  ]
});

LEARN.push({
  id: 'benko', group: 'indian', level: 2,
  name: { fa: 'گامبی بنکو', en: 'Benko Gambit' },
  tagline: { fa: 'سیاه یک پیاده فدا می‌کند تا ستون‌های a و b را باز کند و روی جناح وزیر فشار بیاورد.', en: 'Black sacrifices a pawn to open the a- and b-files and press on the queenside.' },
  style: { fa: 'گامبی و موضعی', en: 'Gambit with long-term pressure' },
  moves: 'd4 Nf6 c4 c5 d5 b5',
  intro: [
    { fa: 'پس از d5 سیاه با ...b5 پیاده‌ای فدا می‌کند. در عوض ستون‌های نیمه‌باز a و b را به‌دست می‌آورد و فیل g7 روی قطر بلند فعال می‌شود.', en: 'After d5 Black offers a pawn with ...b5. In return Black gets half-open a- and b-files, and the bishop on g7 becomes strong on the long diagonal.' },
    { fa: 'سیاه نیازی به حملهٔ سریع ندارد؛ فشار طولانی‌مدت جبران پیاده است و حتی در پایان بازی هم دوام دارد.', en: 'Black does not need a quick attack. The long-term pressure is the compensation and it lasts even into the endgame.' },
    { fa: 'برای بازیکنانی مناسب است که از فشار موضعی لذت می‌برند و از دادن پیاده نمی‌ترسند.', en: 'It suits players who enjoy positional pressure and are not afraid of giving a pawn.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 c5 d5 b5',
      title: { fa: 'پیشنهاد گامبی', en: 'The gambit offer' },
      text: { fa: 'پیادهٔ b5 به c4 حمله می‌کند. اگر سفید آن را بگیرد، سیاه ستون b را باز می‌کند.', en: 'The b5 pawn attacks c4. If White captures it, Black opens the b-file.' },
      arrows: ['b5c4:r'], marks: ['b5'] },
    { moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6',
      title: { fa: 'ستون‌های باز', en: 'Open files' },
      text: { fa: 'پس از ...a6 و بازکردن ستون‌ها، فیل a6 به خانهٔ f1 فشار می‌آورد تا از قلعه‌رفتن جلوگیری کند. دو ستون برای رخ‌های سیاه آماده است.', en: 'After ...a6 and the exchange on a6, the bishop eyes the f1 square and stops White from castling comfortably. Two half-open files await Black\'s rooks.' },
      arrows: ['a6f1:r', 'a8a2:b', 'b8b2:b'], marks: ['a6', 'f1'] },
    { moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6',
      title: { fa: 'شاه سفید در مرکز', en: 'The white king stays in the centre' },
      text: { fa: 'سیاه فیل را با فیل سفید معاوضه می‌کند و شاه سفید دیگر نمی‌تواند قلعه برود. با ...g6 و ...Bg7 سیاه فشار را کامل می‌کند.', en: 'Black exchanges bishops and the white king loses the right to castle. With ...g6 and ...Bg7 Black completes the pressure.' },
      arrows: ['f8g7:b', 'f1g2:y'], marks: ['f1'] },
    { moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3 Bg7 Kg2 O-O Nf3',
      title: { fa: 'ساختار نهایی', en: 'The typical setup' },
      text: { fa: 'سفید شاه را با g3 و Kg2 در امان می‌برد اما زمان از دست داده است. سیاه رخ‌ها را به b8 و a8 می‌آورد و فشار را ادامه می‌دهد.', en: 'White tucks the king away with g3 and Kg2, but has lost time. Black brings the rooks to the open files and keeps pushing.' },
      arrows: ['f8a8', 'b8b2:b'], marks: ['b2:r', 'a2:r'] },
    { moves: 'd4 Nf6 c4 c5 d5 b5 Nf3 g6 g3 Bg7 Bg2 O-O O-O',
      title: { fa: 'رد گامبی', en: 'Declining the gambit' },
      text: { fa: 'سفید با Nf3 و فیانکتو پیاده را نمی‌گیرد. سیاه معمولاً با ...bxc4 یا ...a6 جواب می‌دهد و قطر بلند را دارد.', en: 'White declines with Nf3 and a fianchetto. Black usually replies with ...bxc4 or ...a6 and keeps the long diagonal.' },
      arrows: ['g7b2:b', 'b5c4:r'], marks: ['c4'] }
  ],
  plans: {
    white: [
      { fa: 'پیاده را نگه دارید و شاه را با Kg2 و g3 در امان ببرید.', en: 'Keep the extra pawn and shelter the king with g3 and Kg2.' },
      { fa: 'خانهٔ b5 و ستون b را با مهره‌ها کنترل کنید.', en: 'Control the b-file and the b5 square with your pieces.' },
      { fa: 'مرکز e4 بسازید تا فشار روی قطر بلند کم شود.', en: 'Build an e4 centre to blunt the pressure on the long diagonal.' }
    ],
    black: [
      { fa: 'رخ‌ها را روی ستون‌های a و b بگذارید.', en: 'Put the rooks on the a- and b-files.' },
      { fa: 'فیل‌ها را به a6 و g7 برسانید و از قلعه‌رفتن سفید جلوگیری کنید.', en: 'Place the bishops on a6 and g7 and keep White from castling.' },
      { fa: 'بعد از معاوضه‌ها ادامهٔ فشار در پایان بازی هم برای سیاه کافی است.', en: 'Keep up the pressure after exchanges. It continues into the endgame.' }
    ]
  },
  variations: [
    { name: { fa: 'گامبی بنکو', en: 'Benko Gambit' }, moves: 'd4 Nf6 c4 c5 d5 b5', text: { fa: 'پیشنهاد پیاده با ...b5.', en: 'The pawn offer with ...b5.' } },
    { name: { fa: 'پذیرفته‌شده', en: 'Accepted' }, moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6', text: { fa: 'سفید پیاده می‌گیرد؛ سیاه با فیل a6 فشار می‌آورد.', en: 'White takes the pawn and Black puts pressure with the bishop on a6.' } },
    { name: { fa: 'خط اصلی با Nc3 و e4', en: 'Main line with Nc3 and e4' }, moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6', text: { fa: 'سفید مرکز می‌سازد ولی شاهش دیگر قلعه نمی‌رود.', en: 'White builds a centre but can no longer castle.' } },
    { name: { fa: 'ساختار با فیانکتو', en: 'Fianchetto setup' }, moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3 Bg7 Kg2 O-O Nf3', text: { fa: 'سفید شاه را به g2 می‌برد و سیاه فشار طولانی‌مدت دارد.', en: 'White puts the king on g2 and Black keeps long-term pressure.' } },
    { name: { fa: 'رد گامبی با Nf3', en: 'Declined with Nf3' }, moves: 'd4 Nf6 c4 c5 d5 b5 Nf3 g6 g3 Bg7 Bg2 O-O O-O', text: { fa: 'سفید پیاده را نمی‌گیرد و فیانکتو می‌کند.', en: 'White does not take the pawn and fianchettoes instead.' } }
  ],
  traps: [],
  players: { fa: 'این گامبی به نام پال بنکو شناخته می‌شود.', en: 'The gambit is named after Pal Benko.' },
  tips: [
    { fa: 'بعد از معاوضهٔ فیل f1 سفید دیگر قلعه نمی‌رود؛ همین مزیت اصلی شماست.', en: 'After the bishop trade on f1 White cannot castle. That is your main asset.' },
    { fa: 'عجله نکنید؛ فشار روی ستون‌ها کم‌کم نتیجه می‌دهد.', en: 'Do not rush. The pressure on the files pays off slowly.' },
    { fa: 'با سفید، پیاده را برگردانید فقط اگر به‌دست‌آوردن بازی ساده برایتان ارزش دارد.', en: 'With White, give back the pawn only if it brings a simple, safe position.' }
  ],
  sources: [
    { title: 'Benko Gambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Benko_Gambit' },
    { title: 'Chess Openings: Benko Gambit - Chess.com', url: 'https://www.chess.com/article/view/chess-openings-benko-gambit' },
    { title: 'Benko Gambit Handbook - Chessmood', url: 'https://chessmood.com/openings/benko-gambit' }
  ]
});

LEARN.push({
  id: 'budapest', group: 'indian', level: 2,
  name: { fa: 'گامبی بوداپست', en: 'Budapest Gambit' },
  tagline: { fa: 'سیاه با ...e5 پیاده‌ای فدا می‌کند تا با اسب g4 زود حمله کند.', en: 'Black sacrifices a pawn with ...e5 to strike early with the knight on g4.' },
  style: { fa: 'تهاجمی و تیز', en: 'Aggressive and sharp' },
  moves: 'd4 Nf6 c4 e5',
  intro: [
    { fa: 'پس از d4 Nf6 c4 سیاه ناگهان e5 می‌زند. اگر سفید پیاده را بگیرد، اسب f6 به g4 می‌رود و پیادهٔ e5 را پس می‌گیرد.', en: 'After d4 Nf6 c4 Black suddenly plays ...e5. If White takes the pawn, the knight jumps to g4 and wins it back.' },
    { fa: 'سیاه مهره‌ها را سریع رشد می‌دهد و تاکتیک‌های نیمه‌پنهان دارد. سفید اگر دقیق بازی کند با فیل f4 یا اسب f3 مزیت کوچکی دارد.', en: 'Black develops quickly and has hidden tactics. Accurate play with Bf4 or Nf3 gives White a small edge.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 e5',
      title: { fa: 'پیشنهاد گامبی', en: 'The gambit offer' },
      text: { fa: 'پیادهٔ e5 به d4 حمله می‌کند. سفید می‌تواند با dxe5 آن را بگیرد.', en: 'The e5 pawn challenges d4. White can capture with dxe5.' },
      arrows: ['e5d4:r'], marks: ['e5'] },
    { moves: 'd4 Nf6 c4 e5 dxe5 Ng4',
      title: { fa: 'اسب به g4', en: 'The knight goes to g4' },
      text: { fa: 'اسب به پیادهٔ e5 حمله می‌کند. پس از آن سیاه می‌تواند با ...Nc6 یا ...Bb4+ مهره‌ها را رشد دهد.', en: 'The knight attacks the e5 pawn. Black can then develop with ...Nc6 or ...Bb4+.' },
      arrows: ['g4e5:r'], marks: ['e5'] },
    { moves: 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2',
      title: { fa: 'ادامهٔ فیل f4', en: 'The Bf4 line' },
      text: { fa: 'سفید با Bf4 از پیاده محافظت می‌کند. سیاه با فشار روی مهره‌ها و مهرهٔ b4 بازی فعالی دارد.', en: 'White protects with Bf4. Black has active play through the pin on d2 and pressure on the e5 pawn.' },
      arrows: ['f4e5', 'b4d2:r'], marks: ['e5'] },
    { moves: 'd4 Nf6 c4 e5 dxe5 Ng4 Nf3 Nc6 Bf4 Bb4+ Nbd2 Qe7',
      title: { fa: 'ادامه با Nf3', en: 'The Nf3 line' },
      text: { fa: 'سفید با اسب اضافی از پیاده محافظت می‌کند. سیاه با مهره‌ها فشار آورده و می‌خواهد e5 را پس بگیرد.', en: 'White supports the pawn with the extra knight. Black develops quickly and wants to win e5 back.' },
      arrows: ['f3d4', 'e7e5:b'], marks: ['e5'] },
    { moves: 'd4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5 f4 Nec6',
      title: { fa: 'ادامه با e4', en: 'The e4 line' },
      text: { fa: 'سفید مرکز را با e4 نگه می‌دارد و پس از f4 اسب سیاه را عقب می‌راند. ساختار سفید سنگین ولی پرخطر است.', en: 'White keeps a big centre with e4 and drives the knight back with f4. White\'s centre is imposing but needs care.' },
      arrows: ['f2f4', 'e5c6:b'], marks: ['e4', 'f4'] }
  ],
  plans: {
    white: [
      { fa: 'پیاده را نگه دارید و رشد را کامل کنید؛ با Bf4 و Nf3 معمولاً ایمن است.', en: 'Keep the pawn and finish development. Bf4 with Nf3 is usually safe.' },
      { fa: 'مراقب تاکتیک‌های ...Bb4+ باشید.', en: 'Watch out for tactics with ...Bb4+.' },
      { fa: 'اگر سیاه جبران نگرفت، در پایان بازی پیاده اضافه مزیت می‌دهد.', en: 'If Black has no compensation, the extra pawn matters in the endgame.' }
    ],
    black: [
      { fa: 'پیاده را با اسب g4 و اسب c6 بگیرید.', en: 'Win the pawn back with the g4 and c6 knights.' },
      { fa: 'فیل را با کیش به b4 بیاورید و رشد سریع داشته باشید.', en: 'Bring the bishop out with a check on b4 and develop quickly.' },
      { fa: 'پس از بازپس‌گیری پیاده، بازی برابر و مرکز را دنبال کنید.', en: 'After winning the pawn back, play for an equal centre.' }
    ]
  },
  variations: [
    { name: { fa: 'گامبی بوداپست', en: 'Budapest Gambit' }, moves: 'd4 Nf6 c4 e5', text: { fa: 'پیشنهاد پیادهٔ ...e5.', en: 'The ...e5 pawn offer.' } },
    { name: { fa: 'ادامهٔ اصلی با Ng4', en: 'Main line with ...Ng4' }, moves: 'd4 Nf6 c4 e5 dxe5 Ng4', text: { fa: 'اسب به g4 می‌رود و به e5 حمله می‌کند.', en: 'The knight goes to g4 and attacks e5.' } },
    { name: { fa: 'خط فیل f4', en: 'Bf4 line' }, moves: 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2', text: { fa: 'خط اصلی؛ سیاه پیاده را پس می‌گیرد و بازی تقریباً برابر است.', en: 'A main line where Black regains the pawn and play is roughly balanced.' } },
    { name: { fa: 'خط Nf3', en: 'Nf3 line' }, moves: 'd4 Nf6 c4 e5 dxe5 Ng4 Nf3 Nc6 Bf4 Bb4+ Nbd2 Qe7', text: { fa: 'سفید با اسب از پیاده دفاع می‌کند.', en: 'White supports the pawn with the knight.' } },
    { name: { fa: 'خط e4', en: 'e4 line' }, moves: 'd4 Nf6 c4 e5 dxe5 Ng4 e4 Nxe5 f4 Nec6', text: { fa: 'سفید مرکز بزرگی می‌سازد و اسب را عقب می‌راند.', en: 'White builds a big centre and drives the knight back.' } }
  ],
  traps: [
    { name: { fa: 'تله کینینگر', en: 'Kieninger Trap' }, moves: 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4 Nd3#', text: { fa: 'اگر سفید به‌جای e3 با a3 فیل را بگیرد، سیاه با اسب‌ها مات می‌کند: Nd3 مات است.', en: 'If White plays a3 instead of e3 and takes the bishop, Black delivers mate with the knight: Nd3 is checkmate.' } }
  ],
  players: { fa: 'این گامبی در سطح باشگاهی محبوب است زیرا تله‌های زیادی دارد و برای سیاه ساده‌تر از دفاع‌های اصلی در برابر d4 است.', en: 'It is popular at club level because it has many traps and is simpler for Black than the main defences to d4.' },
  tips: [
    { fa: 'تله‌های ...Bb4+ و ...Nd3 را حفظ کنید؛ آن‌ها بسیار رایج‌اند.', en: 'Learn the ...Bb4+ and ...Nd3 tricks. They come up often.' },
    { fa: 'با سفید از طمع دوری کنید و رشد را فراموش نکنید.', en: 'With White, do not be greedy and do not neglect development.' },
    { fa: 'پس از بازپس‌گیری پیاده، بازی ساده و مرکز را دنبال کنید.', en: 'After regaining the pawn, play simple chess and fight for the centre.' }
  ],
  sources: [
    { title: 'Budapest Gambit - Chess.com', url: 'https://www.chess.com/openings/Budapest-Gambit' },
    { title: 'Budapest Gambit - 365Chess', url: 'https://www.365chess.com/chess-openings/Budapest-Gambit' },
    { title: 'Budapest Gambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Budapest_Gambit' }
  ]
});

LEARN.push({
  id: 'old-indian', group: 'indian', level: 1,
  name: { fa: 'دفاع هندی کهن', en: 'Old Indian Defense' },
  tagline: { fa: 'ساختاری محکم با پیاده‌های d6 و e5 که برای سفید نمی‌شود به‌سادگی شکستش.', en: 'A solid setup with pawns on d6 and e5 that is hard to break down.' },
  style: { fa: 'محکم و موضعی', en: 'Solid and positional' },
  moves: 'd4 Nf6 c4 d6',
  intro: [
    { fa: 'سیاه به‌جای گرفتن مرکز با پیاده، آن را با d6 و e5 نگه می‌دارد. ساختار سالم و ساده است و برای بازیکنان تازه‌کار قابل‌فهم.', en: 'Instead of fighting for the centre at once, Black holds it with ...d6 and ...e5. The structure is healthy and simple, so it is easy to understand.' },
    { fa: 'فیل c8 پس از ...Nbd7 و ...e5 کمی محدود می‌شود، اما مهره‌ها بعداً فعال می‌شوند.', en: 'The c8 bishop is somewhat blocked after ...Nbd7 and ...e5, but it becomes active later.' }
  ],
  steps: [
    { moves: 'd4 Nf6 c4 d6',
      title: { fa: 'شروع دفاع', en: 'Starting the defence' },
      text: { fa: 'سیاه با ...d6 جلوی e5 سفید را می‌گیرد و ساختار آرامی را آماده می‌کند.', en: 'Black plays ...d6 to stop e5 and prepares a calm structure.' },
      arrows: ['d6e5:b'], marks: ['d6'] },
    { moves: 'd4 Nf6 c4 d6 Nc3 Nbd7 e4 e5',
      title: { fa: 'گرفتن مرکز', en: 'Challenging the centre' },
      text: { fa: 'پس از Nc3 و e4 سفید مرکز را دارد، اما سیاه با ...e5 به مرکز ضربه می‌زند. اسب d7 از پیادهٔ e5 محافظت می‌کند.', en: 'After Nc3 and e4 White has the centre, but Black strikes with ...e5. The d7 knight defends the e5 pawn.' },
      arrows: ['e7e5:b', 'd7e5'], marks: ['e5'] },
    { moves: 'd4 Nf6 c4 d6 Nc3 Nbd7 e4 e5 Nf3 Be7 Be2 c6 O-O O-O',
      title: { fa: 'ساختار اصلی', en: 'The typical setup' },
      text: { fa: 'هر دو طرف رشد کرده‌اند. سیاه ساختار محکمی دارد و بعداً با ...Qc7 و ...Re8 بازی می‌کند.', en: 'Both sides have developed. Black has a sturdy structure and plays ...Qc7 and ...Re8 later.' },
      arrows: ['c6d5:b', 'e7f6'], marks: ['e5', 'd6'] },
    { moves: 'd4 Nf6 c4 d6 Nc3 e5 dxe5 dxe5 Qxd8+ Kxd8',
      title: { fa: 'تبادل وزیرها', en: 'The queen exchange' },
      text: { fa: 'سفید با معاوضهٔ وزیرها بازی را ساده می‌کند. شاه سیاه در مرکز می‌ماند، اما موقعیت او سالم است.', en: 'White simplifies by trading queens. Black\'s king stays in the centre, but the position is sound.' },
      arrows: ['d1d8:r'], marks: ['d8'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز e4 و پیشروی در مرکز یا جناح وزیر را دنبال کنید.', en: 'Build an e4 centre and look for play in the centre or on the queenside.' },
      { fa: 'اسب‌ها و فیل‌ها را سریع رشد دهید و قلعه بروید.', en: 'Develop knights and bishops quickly and castle.' },
      { fa: 'اگر بازی خنثی بود، با d5 یا dxe5 ساختار را تغییر دهید.', en: 'If needed, change the structure with d5 or dxe5.' }
    ],
    black: [
      { fa: 'پیاده‌های d6 و e5 را محکم نگه دارید و رشد مهره‌ها را کامل کنید.', en: 'Keep the d6 and e5 pawns solid and finish development.' },
      { fa: 'فیل c8 را بعداً با ...c6 و ...Qc7 یا از طریق b7 فعال کنید.', en: 'Activate the c8 bishop later, for instance via ...c6 and ...Qc7.' },
      { fa: 'اگر فرصتی شد، با ...exd4 یا ...c6 مرکز را باز کنید.', en: 'When the moment arrives, open the centre with ...exd4 or ...c6.' }
    ]
  },
  variations: [
    { name: { fa: 'دفاع هندی کهن', en: 'Old Indian Defense' }, moves: 'd4 Nf6 c4 d6', text: { fa: 'شروع دفاع با ...d6.', en: 'The defence begins with ...d6.' } },
    { name: { fa: 'خط اصلی با Nbd7', en: 'Main line with ...Nbd7' }, moves: 'd4 Nf6 c4 d6 Nc3 Nbd7 e4 e5 Nf3 Be7 Be2 c6 O-O O-O', text: { fa: 'ساختار کلاسیک و محکم برای سیاه.', en: 'The classic, solid setup for Black.' } },
    { name: { fa: 'تبادل وزیرها', en: 'Queens off' }, moves: 'd4 Nf6 c4 d6 Nc3 e5 dxe5 dxe5 Qxd8+ Kxd8', text: { fa: 'سفید بازی را ساده می‌کند؛ سیاه می‌تواند شاه را با ...Ke8 یا ...Nbd7 امن کند.', en: 'White simplifies the position and Black can secure the king with ...Ke8 or ...Nbd7.' } },
    { name: { fa: 'ارتباط با هندی شاه', en: 'Transposition to the King\'s Indian' }, moves: 'd4 Nf6 c4 d6 Nc3 g6 e4 Bg7', text: { fa: 'اگر سیاه ...g6 بزند، به دفاع هندی شاه منتقل می‌شود.', en: 'If Black plays ...g6, the game transposes to the King\'s Indian.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع ساده است و برای کسانی که ساختار محکم را دوست دارند مناسب است.', en: 'It is a simple defence that suits players who like a solid structure.' },
  tips: [
    { fa: 'ابتدا مرکز را با d6 و e5 محکم کنید.', en: 'First make the centre solid with ...d6 and ...e5.' },
    { fa: 'فیل c8 را فراموش نکنید؛ برای فعال کردنش برنامه بریزید.', en: 'Do not forget the c8 bishop. Plan how to bring it out.' },
    { fa: 'اگر سفید وزیرها را معاوضه کرد، آرام باشید؛ بازی هنوز برابر است.', en: 'If White trades queens, stay calm. The game is still balanced.' }
  ],
  sources: [
    { title: 'Old Indian Defense - Chess.com', url: 'https://www.chess.com/openings/Old-Indian-Defense' },
    { title: 'Opening Cheat Sheet - Chess.com', url: 'https://www.chess.com/blog/whiteravenx/opening-cheat-sheet' },
    { title: 'Old Indian Defense - Wikipedia', url: 'https://en.wikipedia.org/wiki/Old_Indian_Defense' }
  ]
});

LEARN.push({
  id: 'trompowsky', group: 'd4other', level: 1,
  name: { fa: 'حمله ترومپوفسکی', en: 'Trompowsky Attack' },
  tagline: { fa: 'فیل سفید زود به g5 می‌رود تا نظریهٔ سنگین را دور بزند.', en: 'White brings out the bishop to g5 early and sidesteps heavy theory.' },
  style: { fa: 'ساده و غیرمنتظره', en: 'Simple and surprising' },
  moves: 'd4 Nf6 Bg5',
  intro: [
    { fa: 'فیل خانهٔ تاریک سفید پیش از پیاده‌های c و e بیرون می‌آید و به اسب f6 فشار می‌آورد.', en: 'White\'s dark-squared bishop comes out before the c- and e-pawns and pressures the f6 knight.' },
    { fa: 'اگر سیاه اسب را به e4 ببرد، فیل می‌تواند عقب بنشیند؛ اگر نه، ممکن است سفید با Bxf6 ساختار سیاه را خراب کند.', en: 'If the knight goes to e4, the bishop can retreat. If not, White may play Bxf6 and damage Black\'s pawn structure.' },
    { fa: 'این گشایش به نام اوکتاویو ترومپوفسکی نام‌گذاری شده است و یادگیری آن ساده است.', en: 'The opening is named after Octavio Trompowsky and is easy to learn.' }
  ],
  steps: [
    { moves: 'd4 Nf6 Bg5',
      title: { fa: 'فیل به g5', en: 'The bishop to g5' },
      text: { fa: 'فیل به اسب f6 حمله می‌کند و فکر سفید ساده است: اگر اسب بماند، Bxf6 ساختار را خراب می‌کند.', en: 'The bishop pins the f6 knight against the queen\'s side. If the knight stays, Bxf6 can damage the structure.' },
      arrows: ['g5f6:r'], marks: ['f6'] },
    { moves: 'd4 Nf6 Bg5 Ne4 Bf4',
      title: { fa: 'خط Bf4', en: 'The Bf4 line' },
      text: { fa: 'سفید فیل را به f4 می‌آورد و کنترل مرکز را حفظ می‌کند. سپس f3 اسب را عقب می‌راند.', en: 'White retreats to f4 and keeps central control. Next, f3 drives the knight away.' },
      arrows: ['f2f3', 'e4f6:b'], marks: ['e4:r'] },
    { moves: 'd4 Nf6 Bg5 Ne4 Bh4 g5 Bg3 h5 h3',
      title: { fa: 'خط Bh4', en: 'The Bh4 line' },
      text: { fa: 'فیل به h4 می‌رود تا از جفت فیل نگذرد. سیاه می‌تواند با ...g5 حمله کند اما ضعف می‌سازد.', en: 'The bishop retreats to h4. Black can play ...g5 but this creates weaknesses.' },
      arrows: ['g5g3:r', 'h5h4:b'], marks: ['g5'] },
    { moves: 'd4 Nf6 Bg5 d5 Bxf6 exf6 e3 Be6',
      title: { fa: 'تبادل با Bxf6', en: 'The Bxf6 exchange' },
      text: { fa: 'سیاه با ...d5 جواب می‌دهد و پس از Bxf6 با exf6 ساختار پیاده‌اش تغییر می‌کند. سفید فیل را معاوضه کرده و بازی ساده شده است.', en: 'Black answers with ...d5 and after Bxf6 retakes with exf6, which changes the pawn structure. White has traded the bishop and kept things simple.' },
      arrows: ['g5f6:r'], marks: ['f6:r'] },
    { moves: 'd4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3',
      title: { fa: 'خط با e6', en: 'The ...e6 line' },
      text: { fa: 'سیاه با ...e6 آرام بازی می‌کند. پس از e4 و ...h6 سفید با Bxf6 جفت فیل را رها کرده اما مرکز را گرفته است.', en: 'Black plays calmly with ...e6. After e4 and ...h6 White gives up the bishop pair but holds a strong centre.' },
      arrows: ['c3d5', 'e4e5:y'], marks: ['e4'] }
  ],
  plans: {
    white: [
      { fa: 'با f3 و e4 مرکز را بگیرید و اسب سیاه را عقب برانید.', en: 'Take the centre with f3 and e4, driving the black knight back.' },
      { fa: 'اگر سیاه اسب را حفظ کرد، با Bxf6 ساختار پیاده را بشکنید.', en: 'If Black keeps the knight, play Bxf6 to damage the pawn structure.' },
      { fa: 'مراقب خانهٔ b2 و حملهٔ ...Qa5+ باشید.', en: 'Watch the b2 square and ideas like ...Qa5+.' }
    ],
    black: [
      { fa: 'با ...Ne4 مرکز را بگیرید و سفید را وادار به تصمیم کنید.', en: 'Play ...Ne4 to take the centre and make White decide.' },
      { fa: 'اگر Bxf6 آمد، با پیاده خودتان را بگیرید و جفت فیل را حفظ کنید.', en: 'If Bxf6 comes, retake with the pawn and aim to keep the bishop pair.' },
      { fa: 'با ...d5 و ...c5 مرکز را به چالش بکشید.', en: 'Challenge the centre with ...d5 and ...c5.' }
    ]
  },
  variations: [
    { name: { fa: 'حمله ترومپوفسکی', en: 'Trompowsky Attack' }, moves: 'd4 Nf6 Bg5', text: { fa: 'سفید فیل را زود فعال می‌کند.', en: 'White develops the bishop early.' } },
    { name: { fa: 'خط Bf4', en: 'Bf4 line' }, moves: 'd4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 d5 Qb6 Qd2', text: { fa: 'سفید پس از کیش‌ها فضای مرکز را می‌گیرد.', en: 'White gains central space after the checks.' } },
    { name: { fa: 'خط Bh4', en: 'Bh4 line' }, moves: 'd4 Nf6 Bg5 Ne4 Bh4 g5 Bg3 h5 h3 Nxg3 fxg3', text: { fa: 'سیاه به فیل حمله می‌کند و سفید با پیادهٔ f شاخه را باز می‌کند.', en: 'Black attacks the bishop and White recaptures with the f-pawn, opening the f-file.' } },
    { name: { fa: 'با ...d5 و Bxf6', en: '...d5 and Bxf6' }, moves: 'd4 Nf6 Bg5 d5 Bxf6 exf6 e3 Be6', text: { fa: 'ساختار پیاده سیاه تغییر می‌کند و فیل خانه‌روشن فعال می‌شود.', en: 'Black\'s pawn structure changes and the light-squared bishop becomes active.' } },
    { name: { fa: 'با ...c5', en: 'With ...c5' }, moves: 'd4 Nf6 Bg5 c5 Bxf6 gxf6 d5 Qb6 Nc3', text: { fa: 'سفید ساختار پیاده سیاه را ضعیف می‌کند.', en: 'White weakens Black\'s pawn structure.' } },
    { name: { fa: 'با ...e6', en: 'With ...e6' }, moves: 'd4 Nf6 Bg5 e6 e4 h6 Bxf6 Qxf6 Nc3', text: { fa: 'سفید مرکز را می‌گیرد و جفت فیل را معاوضه می‌کند.', en: 'White takes the centre and trades the bishop for the knight.' } }
  ],
  traps: [],
  players: { fa: 'نام این حمله از اوکتاویو ترومپوفسکی گرفته شده است.', en: 'The attack is named after Octavio Trompowsky.' },
  tips: [
    { fa: 'اگر ...Ne4 آمد، از فیل خود مراقب باشید و برای آن راه عقب‌نشینی داشته باشید.', en: 'If ...Ne4 appears, take care of your bishop and have a retreat ready.' },
    { fa: 'تله‌های ...Qa5+ را در ذهن داشته باشید.', en: 'Keep the ...Qa5+ ideas in mind.' },
    { fa: 'اگر می‌خواهید ساده بازی کنید، با Bxf6 بازی را ساده کنید.', en: 'If you want a simple game, trade with Bxf6.' }
  ],
  sources: [
    { title: 'Trompowsky Attack - Chess.com', url: 'https://www.chess.com/openings/trompowsky-attack' },
    { title: 'Chess Opening Theory: 1.d4 Nf6 2.Bg5 - Wikibooks', url: 'https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._d4/1...Nf6/2._Bg5' },
    { title: 'The Trompowsky Attack - Chess.com', url: 'https://www.chess.com/article/view/the-trompowsky-attack' }
  ]
});

LEARN.push({
  id: 'torre', group: 'd4other', level: 1,
  name: { fa: 'حمله تورر', en: 'Torre Attack' },
  tagline: { fa: 'سیستمی ساده با Nf3 و Bg5 که برای آموختن ساده است.', en: 'A simple system with Nf3 and Bg5 that is easy to learn.' },
  style: { fa: 'سیستماتیک و آرام', en: 'Systematic and calm' },
  moves: 'd4 Nf6 Nf3 e6 Bg5',
  intro: [
    { fa: 'سفید به‌جای نظریهٔ سنگین، چینش ثابتی دارد: Nf3، Bg5، e3 و Nbd2. این چینش برای بسیاری از پاسخ‌های سیاه کار می‌کند.', en: 'Instead of heavy theory, White uses a fixed setup: Nf3, Bg5, e3 and Nbd2. It works against many Black replies.' },
    { fa: 'فیل g5 به اسب f6 فشار می‌آورد و می‌تواند فیل f6 را معاوضه کند یا از ساختار سیاه بهره بگیرد.', en: 'The bishop on g5 pressures the f6 knight and can trade it or exploit Black\'s structure.' }
  ],
  steps: [
    { moves: 'd4 Nf6 Nf3 e6 Bg5',
      title: { fa: 'چینش ثابت', en: 'The setup' },
      text: { fa: 'سفید با Nf3 و Bg5 شروع می‌کند. فیل از بیرون پیاده‌ها به اسب f6 فشار می‌آورد.', en: 'White begins with Nf3 and Bg5. The bishop sits outside the pawn chain and pressures the f6 knight.' },
      arrows: ['g5f6:r'], marks: ['f6'] },
    { moves: 'd4 Nf6 Nf3 e6 Bg5 h6 Bh4 d5 e3 Be7 Nbd2 O-O c3 Nbd7 Bd3 c5',
      title: { fa: 'ادامهٔ استاندارد', en: 'The standard continuation' },
      text: { fa: 'سفید با e3، Nbd2، c3 و Bd3 چینش خود را کامل می‌کند. سیاه با ...c5 به مرکز ضربه می‌زند.', en: 'White completes the setup with e3, Nbd2, c3 and Bd3. Black strikes the centre with ...c5.' },
      arrows: ['d3h7:y', 'c7c5:b'], marks: ['d4'] },
    { moves: 'd4 Nf6 Nf3 e6 Bg5 c5 e3 cxd4 exd4 Be7 Nbd2 d5 c3 Nc6 Bd3 O-O',
      title: { fa: 'خط با ...c5', en: 'The ...c5 line' },
      text: { fa: 'سیاه مرکز را باز می‌کند. سفید با پیادهٔ d4 و اسب d2 بازی محکمی می‌سازد.', en: 'Black opens the centre. White builds solidly with the d4 pawn and the d2 knight.' },
      arrows: ['d3h7:y'], marks: ['d4'] },
    { moves: 'd4 Nf6 Nf3 e6 Bg5 Be7 e3 O-O Bd3 d5 Nbd2 Nbd7 c3 c5 O-O',
      title: { fa: 'خط با ...Be7', en: 'The ...Be7 line' },
      text: { fa: 'سیاه رشد ساده می‌کند و سفید قلعه می‌رود. مرکز ثابت و بازی آرام است.', en: 'Black develops simply and White castles. The centre is stable and the play is calm.' },
      arrows: ['f1d3', 'e1g1'], marks: ['c5'] },
    { moves: 'd4 Nf6 Nf3 e6 Bg5 Ne4 Bf4 d5 e3',
      title: { fa: 'خط ...Ne4', en: 'The ...Ne4 line' },
      text: { fa: 'اگر سیاه اسب را به e4 ببرد، سفید با Bf4 فیل را در بازی نگه می‌دارد و پیاده را به e3 می‌برد.', en: 'If Black jumps with ...Ne4, White keeps the bishop active with Bf4 and plays e3.' },
      arrows: ['f4c7:y'], marks: ['e4:r'] }
  ],
  plans: {
    white: [
      { fa: 'e3، Nbd2، c3 و Bd3 را بازی کنید و قلعه بروید.', en: 'Play e3, Nbd2, c3 and Bd3, then castle.' },
      { fa: 'برای پیشروی e4 آماده شوید.', en: 'Prepare the e4 advance.' },
      { fa: 'اگر سیاه ...h6 بزند، فیل را به h4 یا مبادله ببرید.', en: 'If Black plays ...h6, retreat to h4 or trade.' }
    ],
    black: [
      { fa: 'با ...d5 و ...c5 مرکز را به چالش بکشید.', en: 'Challenge the centre with ...d5 and ...c5.' },
      { fa: 'اسب را به d7 ببرید و فیل را از طریق b6 فعال کنید.', en: 'Place the knight on d7 and activate the bishop later.' },
      { fa: 'فرصت‌های ...Ne4 و ...Qb6 را بررسی کنید.', en: 'Look for chances with ...Ne4 and ...Qb6.' }
    ]
  },
  variations: [
    { name: { fa: 'حمله تورر', en: 'Torre Attack' }, moves: 'd4 Nf6 Nf3 e6 Bg5', text: { fa: 'چینش آغازین تورر.', en: 'The starting Torre setup.' } },
    { name: { fa: 'خط با h6', en: 'With ...h6' }, moves: 'd4 Nf6 Nf3 e6 Bg5 h6 Bh4 d5 e3 Be7 Nbd2 O-O c3 Nbd7 Bd3 c5', text: { fa: 'سیاه فیل را می‌پرساند و سفید چینش خود را می‌سازد.', en: 'Black asks the bishop a question and White builds the usual setup.' } },
    { name: { fa: 'خط با c5', en: 'With ...c5' }, moves: 'd4 Nf6 Nf3 e6 Bg5 c5 e3 cxd4 exd4 Be7 Nbd2 d5 c3 Nc6 Bd3 O-O', text: { fa: 'ساختار با پیادهٔ d4 ایزوله نیست و بازی سالم است.', en: 'White keeps a healthy structure with the d4 pawn.' } },
    { name: { fa: 'خط با Be7', en: 'With ...Be7' }, moves: 'd4 Nf6 Nf3 e6 Bg5 Be7 e3 O-O Bd3 d5 Nbd2 Nbd7 c3 c5 O-O', text: { fa: 'خط آرام و کلاسیک.', en: 'A calm, classic line.' } },
    { name: { fa: 'خط با Ne4', en: 'With ...Ne4' }, moves: 'd4 Nf6 Nf3 e6 Bg5 Ne4 Bf4 d5 e3', text: { fa: 'سفید فیل را روی f4 فعال نگه می‌دارد.', en: 'White keeps the bishop active on f4.' } }
  ],
  traps: [],
  players: { fa: 'این حمله به نام ساوی‌یلی تورر نام‌گذاری شده است.', en: 'The attack is named after Carlos Torre.' },
  tips: [
    { fa: 'چینش e3، Nbd2، c3 و Bd3 را حفظ کنید؛ تقریباً همیشه کار می‌کند.', en: 'Memorise the e3, Nbd2, c3, Bd3 setup. It works almost every time.' },
    { fa: 'مراقب خانهٔ e4 و تاکتیک‌های ...Ne4 باشید.', en: 'Watch the e4 square and ...Ne4 tactics.' },
    { fa: 'اگر سیاه ...Qb6 زد، به پیادهٔ b2 توجه کنید.', en: 'If Black plays ...Qb6, pay attention to the b2 pawn.' }
  ],
  sources: [
    { title: 'Torre Attack - Wikipedia', url: 'https://en.wikipedia.org/wiki/Torre_Attack' },
    { title: 'Queen\'s Pawn Opening: Torre Attack - Chess.com', url: 'https://www.chess.com/openings/Queens-Pawn-Opening-Torre-Attack' },
    { title: 'Learn the Trompowsky and Torre Attacks - Chess.com', url: 'https://www.chess.com/lessons/learn-the-trompowsky-and-torre-attacks' }
  ]
});
