// learn-H.js : flank openings
(function () {
const T = (fa, en) => ({ fa, en });

LEARN.push({
  id: 'english', group: 'flank', level: 2,
  name: T('افتتاحیه انگلیسی', 'English Opening'),
  tagline: T('با 1.c4 سفید خانهٔ d5 را کنترل می‌کند و مرکز را از کنار می‌سنجد.', 'With 1.c4 White eyes the d5 square and influences the centre from the flank.'),
  style: T('موضعی و انعطاف‌پذیر', 'Positional and flexible'),
  moves: 'c4',
  intro: [
    T('در افتتاحیهٔ انگلیسی سفید به‌جای پیادهٔ e یا d، پیادهٔ c را می‌برد. این پیاده روی خانهٔ d5 فشار می‌آورد و بعداً می‌توان با اسب c3، فیانکتو و حرکت d3 یا e4 ساختار دلخواه را ساخت.', 'In the English White advances the c-pawn instead of the e- or d-pawn. It pressures d5, and White can later choose a set-up with Nc3, a fianchetto, and d3 or e4.'),
    T('خیلی از خط‌ها شبیه یک دفاع سیسیلی با رنگ‌های برعکس هستند: سفید یک حرکت جلوتر است و سیاه باید تصمیم بگیرد که با ...e5، ...c5 یا ...Nf6 جواب دهد.', 'Many lines look like a Sicilian with colours reversed: White is a tempo up, and Black must decide between ...e5, ...c5 and ...Nf6.'),
    T('برای بازیکنی مناسب است که بازی موضعی و جابه‌جایی انتقالی (ترنسپوز) را دوست دارد و نمی‌خواهد دنبال نظریهٔ سنگین برود.', 'It suits players who like positional play and flexible transpositions and do not want to memorise heavy theory.')
  ],
  steps: [
    { moves: 'c4', title: T('حرکت c4', 'The move c4'), text: T('پیادهٔ c خانهٔ d5 را کنترل می‌کند بدون آنکه مرکز را فوراً مشخص کند. سفید می‌تواند بعداً به ساختارهای e4، d4 یا فیانکتو برود.', 'The c-pawn controls d5 without fixing the centre yet. White can later head for e4, d4 or a fianchetto set-up.'), arrows: ['c4d5'], marks: ['d5'] },
    { moves: 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2', title: T('سیسیلی معکوس', 'Reversed Sicilian'), text: T('بعد از ...e5 سفید اسب‌ها را بیرون می‌آورد و با g3 فیل را به g2 می‌برد. پس از مبادله روی d5 فیل g2 روی قطر بلند فشار می‌آورد و اسب d5 باید مراقب باشد.', 'After ...e5 White develops the knights and fianchettoes with g3. After the exchange on d5 the g2 bishop pressures the long diagonal and the d5 knight must be handled with care.'), arrows: ['g2d5', 'c3d5'], marks: ['d5:r'] },
    { moves: 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7', title: T('خط متقارن', 'Symmetrical set-up'), text: T('هر دو طرف فیل را فیانکتو می‌کنند. بازی آرام است و مبارزه بر سر خانهٔ d5 و d4 و حرکت‌های b4 و ...b5 است.', 'Both sides fianchetto. The play is calm, with the fight revolving around d5 and d4 and the breaks b4 and ...b5.'), arrows: ['g2c6', 'g7c3:y'] },
    { moves: 'c4 Nf6 Nc3 g6 e4 d6 d4 Bg7', title: T('خط هندی', 'Anglo-Indian'), text: T('سفید با e4 و d4 مرکز بزرگی می‌سازد و سیاه مثل دفاع شاه‌هندی آن را هدف می‌گیرد. اینجا بازی به شاه‌هندی منتقل شده است.', 'White builds a big centre with e4 and d4 and Black will attack it as in a King\'s Indian. The game has transposed into that structure.'), arrows: ['e4e5:y', 'g7d4:r'], marks: ['d4', 'e4'] },
    { moves: 'c4 e6 Nf3 d5 g3 Nf6 Bg2 Be7 O-O O-O', title: T('فیانکتوی کاتالان‌مانند', 'Catalan-style set-up'), text: T('با g3 و Bg2 فیل سفید روی قطر بلند فشار می‌آورد. سیاه با ...d5 و ...e6 مرکز محکمی دارد، پس سفید باید صبر کند و با d4 یا b3 ادامه دهد.', 'With g3 and Bg2 the white bishop presses on the long diagonal. Black has a solid centre with ...d5 and ...e6, so White continues patiently with d4 or b3.'), arrows: ['g2a8', 'c4d5'] }
  ],
  plans: {
    white: [
      T('کنترل d5 با c4 و اسب c3 و سپس فشار با فیل g2.', 'Control d5 with c4 and Nc3, then add pressure with the g2 bishop.'),
      T('در سیسیلی معکوس با پیشروی b4 یا a3 و b4 فضا روی جناح وزیر بگیرید.', 'In the reversed Sicilian gain queenside space with a3 and b4.'),
      T('در صورت امکان e4 یا d4 را بزنید تا مرکز بزرگ بسازید.', 'When possible break with e4 or d4 to claim a big centre.')
    ],
    black: [
      T('با ...e5 یا ...c5 مرکز را بگیرید و خانهٔ d4 را زیر نظر داشته باشید.', 'Take space with ...e5 or ...c5 and keep an eye on d4.'),
      T('در برابر فیانکتو با ...d5 مرکز را محکم کنید و بعد ...c5 یا ...e5 را بزنید.', 'Against a fianchetto, establish ...d5 and later play ...c5 or ...e5.'),
      T('مراقب خانهٔ d5 باشید: مهره‌ای که آنجا برود ممکن است هدف فیل g2 شود.', 'Watch the d5 square: a piece placed there may become a target for the g2 bishop.')
    ]
  },
  variations: [
    { name: T('سیسیلی معکوس', 'Reversed Sicilian'), moves: 'c4 e5', text: T('سیاه با پیاده e5 مرکز را می‌گیرد. سفید در واقع سیسیلی با یک حرکت اضافه دارد.', 'Black takes the centre with ...e5. White effectively has a Sicilian with an extra tempo.') },
    { name: T('چهار اسب', 'Four Knights'), moves: 'c4 e5 Nc3 Nf6 Nf3 Nc6', text: T('هر چهار اسب بیرون آمده‌اند. سفید معمولاً با g3 یا e3 ادامه می‌دهد و بازی به ساختارهای موضعی می‌رود.', 'All four knights are out. White usually continues with g3 or e3 and the game becomes positional.') },
    { name: T('متقارن', 'Symmetrical'), moves: 'c4 c5', text: T('سیاه با همان حرکت جواب می‌دهد. بازی دوطرفه است و معمولاً با فیانکتو ادامه می‌یابد.', 'Black copies White. The play is balanced and usually continues with fianchettoes.') },
    { name: T('خط هندی', 'Anglo-Indian'), moves: 'c4 Nf6', text: T('سیاه اسب را به f6 می‌برد و انتخاب را به تعویق می‌اندازد. اغلب به دفاع‌های هندی یا ساختارهای 1.d4 منتقل می‌شود.', 'Black develops the knight and delays the decision. This often transposes to Indian defences or d4 structures.') },
    { name: T('خط فرانسوی (آژینکور)', 'Agincourt'), moves: 'c4 e6', text: T('سیاه آماده می‌شود ...d5 بزند. سفید می‌تواند با Nf3 و g3 به ساختار کاتالان‌مانند برود.', 'Black prepares ...d5. White can go for a Catalan-like set-up with Nf3 and g3.') },
    { name: T('خط کارو-کان', 'Caro-Kann Defensive'), moves: 'c4 c6', text: T('سیاه ...d5 را با پشتیبانی c6 آماده می‌کند. سفید با Nf3 و e3 یا g3 بازی را ادامه می‌دهد.', 'Black prepares ...d5 with the c6 pawn as support. White can continue with Nf3 and e3 or g3.') }
  ],
  traps: [],
  players: T('این افتتاحیه به‌خاطر ریشهٔ تاریخی‌اش (بازی‌های هوارد استونتون و شطرنج‌بازان انگلیسی قرن نوزدهم) «انگلیسی» نام گرفته است.', 'The opening is called English after nineteenth-century English players, notably Howard Staunton, who used it.'),
  tips: [
    T('منتظر انتقال بین ساختارها باشید؛ ترتیب حرکت‌ها اهمیت دارد.', 'Be ready for transpositions; move order matters here.'),
    T('خانهٔ d5 را همیشه زیر نظر داشته باشید.', 'Always keep an eye on the d5 square.'),
    T('اگر نظریه نمی‌خواهید، ساختار فیانکتو با g3 و Bg2 را یاد بگیرید.', 'If you want little theory, learn the g3 and Bg2 set-up first.')
  ],
  sources: [
    { title: 'English Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/English_Opening' },
    { title: 'Howard Staunton - Wikipedia', url: 'https://en.wikipedia.org/wiki/Howard_Staunton' },
    { title: 'Chess opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Chess_opening' }
  ]
});

LEARN.push({
  id: 'reti', group: 'flank', level: 2,
  name: T('افتتاحیه رتی و حمله شاه هندی', 'Réti, King\'s Indian Attack and Zukertort'),
  tagline: T('اسب f3 اول، سپس مرکز را از دور و با پیاده‌های کناری می‌گیرند.', '1.Nf3 first, then the centre is fought for from a distance.'),
  style: T('هایپرمدرن و منعطف', 'Hypermodern and flexible'),
  moves: 'Nf3 d5 c4',
  intro: [
    T('با 1.Nf3 سفید هنوز به هیچ ساختاری متعهد نیست. افتتاحیهٔ زوکرتورت نامی عمومی برای این حرکت است و بسته به پاسخ سیاه می‌تواند به رتی، حملهٔ شاه هندی یا بازی‌های d4 تبدیل شود.', 'After 1.Nf3 White has not yet committed. The Zukertort Opening is the general name, and depending on Black it can become a Réti, a King\'s Indian Attack or a d4 game.'),
    T('در افتتاحیهٔ رتی (Nf3 d5 c4) سفید با c4 به d5 فشار می‌آورد. در حملهٔ شاه هندی با g3 و Bg2 و d3 و e4 ساختاری شبیه دفاع شاه هندی را با رنگ برعکس می‌سازد.', 'In the Réti (Nf3 d5 c4) White hits d5 with c4. In the King\'s Indian Attack White uses g3, Bg2, d3 and e4, a King\'s Indian set-up with colours reversed.'),
    T('این سیستم‌ها برای بازیکنی مناسب‌اند که طرح‌های روشن و ساختار قابل‌اعتماد می‌خواهد و می‌خواهد با تئوری کمتر بازی کند.', 'These systems suit players who want clear plans and a reliable structure with less theory.')
  ],
  steps: [
    { moves: 'Nf3', title: T('اسب f3', 'Knight to f3'), text: T('اسب خانهٔ e5 و d4 را کنترل می‌کند و آمادهٔ قلعه‌رفتن سریع است. هنوز مشخص نیست پیاده‌های مرکزی چطور حرکت می‌کنند.', 'The knight controls e5 and d4 and prepares quick castling. It is still open how the central pawns will move.'), arrows: ['f3e5', 'f3d4'] },
    { moves: 'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3', title: T('رتی کلاسیک', 'Classical Réti'), text: T('سفید روی d5 با c4 فشار می‌آورد و فیل را به g2 می‌برد. سیاه با ...e6 و ...Nf6 محکم است و سفید با b3 فیل را به قطر بلند می‌آورد.', 'White presses on d5 with c4 and fianchettoes the bishop. Black is solid with ...e6 and ...Nf6, and White follows with b3 to prepare Bb2.'), arrows: ['c4d5', 'g2d5'], marks: ['d5'] },
    { moves: 'Nf3 d5 c4 d4 b4', title: T('پیشروی با d4', 'Advance with ...d4'), text: T('اگر سیاه ...d4 بزند، سفید با b4 به جناح وزیر فضا می‌گیرد و پیاده‌ای را حمایت می‌کند.', 'If Black plays ...d4, White gains queenside space with b4 and fights for the pawn structure.'), arrows: ['b4b5:y'], marks: ['d4:r'] },
    { moves: 'Nf3 d5 g3 Nf6 Bg2 c5 O-O Nc6 d3 g6 Nbd2 Bg7 e4 O-O', title: T('حمله شاه هندی', 'King\'s Indian Attack'), text: T('سفید یک ساختار ثابت می‌سازد: g3، Bg2، O-O، d3، Nbd2 و e4. بعد از e4 سفید می‌تواند پیاده‌های جناح شاه را پیش ببرد.', 'White builds a standard set-up: g3, Bg2, O-O, d3, Nbd2 and e4. After e4 he can advance on the kingside.'), arrows: ['e4e5:y', 'g2b7'], marks: ['e4', 'd3'] },
    { moves: 'Nf3 Nf6 c4 g6 Nc3 Bg7 e4 d6', title: T('رتی: خط هندی', 'Réti: Anglo-Indian'), text: T('اگر سیاه با اسب جواب دهد، بازی به ساختارهای شاه هندی منتقل می‌شود و سفید می‌تواند با e4 مرکز بزرگی بسازد.', 'If Black replies with a knight move the game becomes King\'s Indian-like, and White can claim a big centre with e4.'), arrows: ['e4e5:y'] }
  ],
  plans: {
    white: [
      T('فشار روی d5 با c4 و فیانکتو؛ بعد b3 و Bb2 در خط‌های رتی.', 'Pressure d5 with c4 and a fianchetto; then b3 and Bb2 in Réti lines.'),
      T('در حملهٔ شاه هندی با g3، Bg2، O-O، d3 و e4 آماده شوید و سپس با e5 یا h4 حمله کنید.', 'In the King\'s Indian Attack set up with g3, Bg2, O-O, d3 and e4, then play e5 or advance on the kingside.'),
      T('قبل از تعیین ساختار منتظر بمانید و ببینید سیاه چه می‌کند.', 'Wait to see what Black does before fixing the structure.')
    ],
    black: [
      T('مرکز با ...d5 و ...e6 یا ...c6 بگیرید و آرام بازی کنید.', 'Take the centre with ...d5 and ...e6 or ...c6 and play solidly.'),
      T('علیه c4 با ...dxc4 یا ...d4 بازی را شکل دهید.', 'Against c4, decide between ...dxc4 and ...d4.'),
      T('جناح وزیر را با ...c5 باز کنید و برای ...Nc6 آماده شوید.', 'Open the queenside with ...c5 and develop ...Nc6.')
    ]
  },
  variations: [
    { name: T('زوکرتورت', 'Zukertort Opening'), moves: 'Nf3', text: T('حرکت عمومی که به ساختارهای مختلف می‌رسد.', 'The general move that can lead to many structures.') },
    { name: T('رتی', 'Réti Opening'), moves: 'Nf3 d5 c4', text: T('سفید با c4 به خانهٔ d5 فشار می‌آورد.', 'White attacks d5 with c4.') },
    { name: T('حمله شاه هندی', 'King\'s Indian Attack'), moves: 'Nf3 d5 g3', text: T('سفید به‌جای c4 فیانکتو و ساختار شاه هندی معکوس می‌سازد.', 'White prefers a fianchetto and a reversed King\'s Indian instead of c4.') },
    { name: T('رتی: خط هندی', 'Réti: Anglo-Indian'), moves: 'Nf3 Nf6 c4', text: T('سیاه با اسب جواب داده و سفید با c4 به خطوط انگلیسی یا هندی می‌رود.', 'Black answers with a knight and White transposes to English or Indian lines with c4.') },
    { name: T('پذیرش گامبی', 'Accepted'), moves: 'Nf3 d5 c4 dxc4 e3', text: T('سیاه پیاده c4 را می‌گیرد. سفید با e3 قصد دارد آن را پس بگیرد و مرکز بسازد.', 'Black takes on c4. White plans to regain it with e3 and a quick centre.') },
    { name: T('انتقال به d4', 'Transposition to d4'), moves: 'Nf3 d5 d4 Nf6', text: T('هر دو طرف به بازی d4 می‌رسند و بازی معمولاً به ساختارهای کوله یا لندن می‌رود.', 'Both sides reach a d4 game, which often leads to Colle or London structures.') }
  ],
  traps: [],
  players: T('نام «رتی» از ریچارد رتی گرفته شده که از طرفداران سبک هایپرمدرن بود. «زوکرتورت» از یوهانس زوکرتورت است.', 'The name Réti comes from Richard Réti, a champion of hypermodern ideas. Zukertort comes from Johannes Zukertort.'),
  tips: [
    T('قبل از انتخاب ساختار، ببینید سیاه چه می‌کند.', 'Choose the structure only after seeing Black\'s setup.'),
    T('در حملهٔ شاه هندی صبر کنید و e4 را در زمان مناسب بزنید.', 'In the King\'s Indian Attack be patient and play e4 at the right time.'),
    T('همیشه به انتقال به d4 فکر کنید.', 'Always consider transposition to d4 games.')
  ],
  sources: [
    { title: 'Réti Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/R%C3%A9ti_Opening' },
    { title: 'King\'s Indian Attack - Wikipedia', url: 'https://en.wikipedia.org/wiki/King%27s_Indian_Attack' },
    { title: 'Zukertort Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Zukertort_Opening' }
  ]
});

LEARN.push({
  id: 'birds', group: 'flank', level: 2,
  name: T('افتتاحیه برد', 'Bird\'s Opening'),
  tagline: T('1.f4: کنترل خانهٔ e5 و حمله در جناح شاه.', '1.f4: control e5 and aim at the kingside.'),
  style: T('تهاجمی و غیرمتعارف', 'Aggressive and offbeat'),
  moves: 'f4',
  intro: [
    T('پیادهٔ f به f4 می‌رود تا خانهٔ e5 را کنترل کند. این حرکت شبیه دفاع هلندی است اما سفید یک حرکت جلوتر است.', 'The f-pawn advances to f4 to grip e5. It resembles the Dutch Defence with White a move ahead.'),
    T('اشکال آن ضعیف شدن قطر a7-g1 و شاه است. به همین دلیل بازی دقیق می‌خواهد.', 'The drawback is a weakened king and the e1-h4 diagonal, so care is needed.'),
    T('برای بازیکنانی خوب است که ساختار ثابت و حمله به شاه را دوست دارند.', 'It suits players who like a fixed structure and kingside play.')
  ],
  steps: [
    { moves: 'f4', title: T('حرکت f4', 'The move f4'), text: T('f4 خانهٔ e5 را کنترل می‌کند و راه را برای حمله باز می‌کند، اما قطر شاه کمی باز می‌شود.', 'f4 controls e5 and prepares kingside play, but it also loosens the king\'s diagonal.'), arrows: ['f4e5'], marks: ['e5'] },
    { moves: 'f4 d5 Nf3 Nf6 e3 g6 Be2 Bg7 O-O O-O d3 c5 Qe1', title: T('هلندی معکوس', 'Reversed Dutch'), text: T('سفید قلعه می‌رود، پیاده d3 می‌گذارد و وزیر را به e1 می‌برد تا به جناح شاه برسد.', 'White castles, plays d3 and brings the queen to e1 to aim at the kingside.'), arrows: ['e1h4', 'f4f5:y'] },
    { moves: 'f4 d5 Nf3 Nf6 b3 g6 Bb2 Bg7 e3 O-O', title: T('خط b3', 'The b3 line'), text: T('فیل در b2 به قطر بلند فشار می‌آورد و مقابل فیانکتوی سیاه قرار می‌گیرد.', 'The bishop on b2 aims along the long diagonal against Black\'s fianchetto.'), arrows: ['b2f6:y'] },
    { moves: 'f4 e5 fxe5 d6 exd6 Bxd6', title: T('گامبی فروم', 'From\'s Gambit'), text: T('سیاه پیاده‌ای را فدا می‌کند و فیل را فعال می‌کند. سفید باید با دقت از آن دفاع کند.', 'Black sacrifices a pawn and activates the bishop. White must defend carefully.'), arrows: ['d6h2:r', 'd8h4:r'], marks: ['h2:r'] },
    { moves: 'f4 Nf6 Nf3 g6 b3 Bg7 Bb2 O-O e3 d6', title: T('خط هندی', 'Indian set-up'), text: T('سیاه فیانکتو می‌کند و سفید با b3 و Bb2 و e3 ساختار منظمی می‌گیرد.', 'Black fianchettoes and White builds an orderly set-up with b3, Bb2 and e3.'), arrows: ['b2g7'] }
  ],
  plans: {
    white: [
      T('کنترل e5 با f4 و Nf3 و سپس e3 و Be2.', 'Control e5 with f4 and Nf3, followed by e3 and Be2.'),
      T('وزیر را به e1 برده و در جناح شاه فشار بیاورید.', 'Bring the queen to e1 and pressure the kingside.'),
      T('قطر شاه را با g3 یا h3 محکم کنید.', 'Safeguard the king diagonal with g3 or h3.')
    ],
    black: [
      T('با ...d5 و ...Nf6 مرکز را محکم کنید.', 'Strengthen the centre with ...d5 and ...Nf6.'),
      T('از ضعف قطر شاه با ...e5 و ...Bg4 استفاده کنید.', 'Exploit the weakened king with ...e5 and ...Bg4.'),
      T('گامبی فروم را فقط با آمادگی بازی کنید.', 'Play From\'s Gambit only with preparation.')
    ]
  },
  variations: [
    { name: T('بازی برد', 'Bird\'s Opening'), moves: 'f4', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('هلندی معکوس', 'Reversed Dutch'), moves: 'f4 d5 Nf3 Nf6', text: T('سیاه مرکز می‌گیرد و بازی شبیه دفاع هلندی می‌شود.', 'Black takes the centre and play resembles a Dutch Defence.') },
    { name: T('گامبی فروم', 'From\'s Gambit'), moves: 'f4 e5 fxe5 d6', text: T('سیاه پیاده را فدا می‌کند و برای ...Bxd6 آماده می‌شود.', 'Black sacrifices a pawn and prepares ...Bxd6.') },
    { name: T('ادامهٔ فروم', 'From continuation'), moves: 'f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5', text: T('سیاه با ...g5 حمله به سفید را آغاز می‌کند.', 'Black starts an attack on the white king with ...g5.') },
    { name: T('هندی', 'Indian set-up'), moves: 'f4 Nf6 Nf3 g6', text: T('سیاه فیانکتو می‌کند و بازی منعطف است.', 'Black fianchettoes and the play stays flexible.') },
    { name: T('سیسیلی‌وار', 'Sicilian-style'), moves: 'f4 c5 Nf3 Nc6', text: T('سیاه با ...c5 به مرکز فشار می‌آورد.', 'Black pressures the centre with ...c5.') }
  ],
  traps: [],
  players: T('نام آن از هنری برد، شطرنج‌باز انگلیسی قرن نوزدهم، گرفته شده است.', 'It is named after Henry Bird, a nineteenth-century English player.'),
  tips: [
    T('قطر e1-h4 را زیر نظر داشته باشید.', 'Watch the e1-h4 diagonal.'),
    T('پیاده e3 و فیل e2 سیستم امنی است.', 'e3 and Be2 form a safe set-up.'),
    T('در برابر گامبی فروم قبل از بازی آماده شوید.', 'Prepare in advance for From\'s Gambit.')
  ],
  sources: [
    { title: 'Bird\'s Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Bird%27s_Opening' },
    { title: 'Henry Bird - Wikipedia', url: 'https://en.wikipedia.org/wiki/Henry_Bird' },
    { title: 'Dutch Defence - Wikipedia', url: 'https://en.wikipedia.org/wiki/Dutch_Defence' }
  ]
});

LEARN.push({
  id: 'larsen', group: 'flank', level: 1,
  name: T('حمله نیمتسو-لارسن', 'Nimzo-Larsen Attack'),
  tagline: T('1.b3: فیل b2 روی قطر بلند فشار می‌آورد.', '1.b3: the b2 bishop eyes the long diagonal.'),
  style: T('موضعی و کم‌نظریه', 'Positional and low on theory'),
  moves: 'b3',
  intro: [
    T('سفید با b3 فیل را آزاد می‌کند تا از b2 روی خانه‌های e5 و g7 فشار بیاورد. بازی آرام است و اغلب تئوری کمی دارد.', 'White plays b3 to free the bishop for b2 where it eyes e5 and g7. The play is calm and the theory is light.'),
    T('سیاه می‌تواند با ...e5 یا ...d5 مرکز را بگیرد؛ سفید با Bb2، e3 و Nf3 ادامه می‌دهد.', 'Black can take the centre with ...e5 or ...d5; White follows with Bb2, e3 and Nf3.'),
    T('برای کسانی که ساختار ثابت می‌خواهند مناسب است.', 'It suits players who like a fixed, low-theory set-up.')
  ],
  steps: [
    { moves: 'b3', title: T('حرکت b3', 'The move b3'), text: T('پیادهٔ b راه فیل را باز می‌کند. هنوز مرکز با پیاده‌ها گرفته نشده است.', 'The b-pawn move opens the road for the bishop. The centre has not yet been claimed with pawns.'), arrows: ['c1b2'] },
    { moves: 'b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6 f4 Qh4+ g3 Qe7', title: T('بازی روی e5', 'Pressure on e5'), text: T('وقتی سیاه e5 را بازی می‌کند، فیل b2 آن را هدف می‌گیرد و با Bb5 فشار بیشتر می‌شود. سفید پیاده f4 را اضافه می‌کند اما باید به کیش وزیر دقت کند.', 'When Black plays ...e5 the b2 bishop attacks it, and Bb5 adds pressure. White may add f4, but must be careful about queen checks.'), arrows: ['b2e5', 'b5c6'], marks: ['e5:r'] },
    { moves: 'b3 d5 Bb2 Nf6 e3 e6 Nf3 Be7 Be2 O-O', title: T('بازی بدون سیسیلی', 'Solid centre'), text: T('سیاه مرکز محکم می‌گیرد. سفید با Nf3 و Be2 مراقب خانهٔ e5 است و بعداً با c4 جناح وزیر را باز می‌کند.', 'Black holds a solid centre. White watches e5 with Nf3 and Be2 and later opens the queenside with c4.'), arrows: ['b2f6', 'f3e5'] },
    { moves: 'b3 c5 Bb2 Nc6 e3', title: T('خط متقارن', 'Symmetrical'), text: T('سیاه با ...c5 مرکز را به چالش می‌کشد. سفید بازی متوازن با ساختار منعطف دارد.', 'Black challenges with ...c5. White has a balanced position with a flexible structure.'), arrows: ['b2g7:y'] },
    { moves: 'b3 Nf6 Bb2 g6 e3 Bg7', title: T('خط هندی', 'Indian set-up'), text: T('سیاه فیانکتو می‌کند و هر دو فیل در قطر بلند مقابل هم قرار می‌گیرند.', 'Black fianchettoes, and both bishops face each other on the long diagonal.'), arrows: ['b2g7', 'g7b2:b'] }
  ],
  plans: {
    white: [
      T('Bb2 و e3 و Nf3 را بازی کنید و منتظر ضعف‌های سیاه باشید.', 'Play Bb2, e3 and Nf3 and wait for Black\'s weaknesses.'),
      T('در جناح وزیر با c4 و Nc3 فضا بگیرید.', 'Gain queenside space with c4 and Nc3.'),
      T('مراقب باشید پیاده e5 یا d5 سیاه را به‌موقع بگیرید.', 'Challenge the e5 or d5 pawn at the right moment.')
    ],
    black: [
      T('با ...e5 و ...d5 مرکز را اشغال کنید.', 'Occupy the centre with ...e5 and ...d5.'),
      T('خانهٔ g7 و e5 را از فشار فیل حفظ کنید.', 'Cover e5 and g7 against the bishop.'),
      T('در جناح وزیر با ...c5 مقابله کنید.', 'Counter on the queenside with ...c5.')
    ]
  },
  variations: [
    { name: T('نیمتسو-لارسن', 'Nimzo-Larsen'), moves: 'b3', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('پاسخ ...e5', '...e5'), moves: 'b3 e5 Bb2 Nc6 e3', text: T('سیاه مرکز را می‌گیرد و سفید فیل را روی قطر نگه می‌دارد.', 'Black takes the centre and White keeps the bishop on the diagonal.') },
    { name: T('پاسخ ...d5', '...d5'), moves: 'b3 d5 Bb2 Nf6 e3 e6', text: T('سیاه ساختار محکم می‌گیرد و بازی آرام است.', 'Black takes a solid structure and play is calm.') },
    { name: T('پاسخ ...c5', '...c5'), moves: 'b3 c5 Bb2 Nc6 e3', text: T('ساختار متقارن با فیل‌ها در قطر.', 'A symmetrical structure with bishops on the diagonal.') },
    { name: T('پاسخ ...Nf6', '...Nf6'), moves: 'b3 Nf6 Bb2 g6 e3 Bg7', text: T('فیانکتو سیاه و فشار بر قطر.', 'Black fianchettoes and the diagonals are contested.') }
  ],
  traps: [],
  players: T('نام آن از آرون نیمتسوویچ و بنت لارسن گرفته شده که این سیستم را به کار بردند.', 'It is named after Aron Nimzowitsch and Bent Larsen, who both played the system.'),
  tips: [
    T('قبل از کشیدن c4، وضعیت مرکز را بررسی کنید.', 'Check the centre before committing with c4.'),
    T('فیل b2 را با پیاده c3 یا d3 مسدود نکنید.', 'Do not block the b2 bishop with c3 or d3.'),
    T('اگر سیاه ...e5 بزند، با Bb5 فشار بیاورید.', 'If Black plays ...e5, increase pressure with Bb5.')
  ],
  sources: [
    { title: 'Nimzo-Larsen Attack - Wikipedia', url: 'https://en.wikipedia.org/wiki/Nimzo-Larsen_Attack' },
    { title: 'Bent Larsen - Wikipedia', url: 'https://en.wikipedia.org/wiki/Bent_Larsen' },
    { title: 'Aron Nimzowitsch - Wikipedia', url: 'https://en.wikipedia.org/wiki/Aron_Nimzowitsch' }
  ]
});

LEARN.push({
  id: 'polish', group: 'flank', level: 2,
  name: T('افتتاحیه لهستانی', 'Polish Opening'),
  tagline: T('1.b4: فضا در جناح وزیر و فیل روی قطر بلند.', '1.b4: queenside space and a bishop on the long diagonal.'),
  style: T('غیرمتعارف و تهاجمی', 'Unorthodox and active'),
  moves: 'b4',
  intro: [
    T('b4 فضا می‌گیرد و فیل b2 را برای فشار روی e5 آماده می‌کند. پیاده b4 نیاز به حمایت دارد.', 'b4 gains space and prepares Bb2 against e5. The pawn on b4 needs support.'),
    T('سیاه می‌تواند با ...e5 و ...d5 مرکز را بگیرد.', 'Black can take the centre with ...e5 and ...d5.'),
    T('برای بازیکنانی که غافلگیری می‌خواهند.', 'It suits players who want surprise.')
  ],
  steps: [
    { moves: 'b4', title: T('حرکت b4', 'The move b4'), text: T('پیاده b4 فضا می‌گیرد و فیل b2 آماده می‌شود.', 'The pawn gains space and the b2 bishop is prepared.'), arrows: ['c1b2:y'] },
    { moves: 'b4 e5 Bb2 Bxb4 Bxe5 Nf6', title: T('خوردن b4', 'Taking b4'), text: T('سیاه پیاده را می‌گیرد، سفید e5 را می‌گیرد و حرکت‌ها سریع می‌شود.', 'Black takes the b4 pawn, White takes e5, and play is dynamic.'), arrows: ['b2e5', 'e5f6:y'], marks: ['b4:r'] },
    { moves: 'b4 d5 Bb2 Nf6 e3 e6 a3', title: T('حمایت b4', 'Supporting b4'), text: T('با a3 پیاده b4 محافظت می‌شود و سفید می‌تواند جناح وزیر را پیش ببرد.', 'a3 secures the b4 pawn and White can push on the queenside.'), arrows: ['a3b4'] },
    { moves: 'b4 e5 Bb2 f6 e4', title: T('پاسخ ...f6', '...f6'), text: T('سیاه e5 را حفظ می‌کند. سفید با e4 مرکز می‌گیرد.', 'Black keeps e5, and White takes the centre with e4.'), arrows: ['e4e5:y'] },
    { moves: 'b4 c6 Bb2 a5 b5', title: T('خط ...c6', '...c6 line'), text: T('سیاه با ...a5 پیاده b4 را هدف می‌گیرد. سفید با b5 فضا می‌گیرد.', 'Black attacks the b4 pawn with ...a5. White gains space with b5.'), arrows: ['b5c6:r'] }
  ],
  plans: {
    white: [
      T('Bb2 و e3 بازی کنید و پیاده b4 را حمایت کنید.', 'Play Bb2 and e3 and support the b4 pawn.'),
      T('با فشار روی e5 و g7 حمله کنید.', 'Target e5 and g7.'),
      T('در جناح وزیر با a3 و c4 فضا بگیرید.', 'Gain queenside space with a3 and c4.')
    ],
    black: [
      T('با ...e5 و ...d5 مرکز را بگیرید.', 'Take the centre with ...e5 and ...d5.'),
      T('پیاده b4 را با ...a5 یا ...Bxb4 هدف بگیرید.', 'Target the b4 pawn with ...a5 or ...Bxb4.'),
      T('فیل b2 را با پیاده‌های خود محدود کنید.', 'Limit the b2 bishop with your pawns.')
    ]
  },
  variations: [
    { name: T('پایه', 'Main'), moves: 'b4', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('پاسخ ...e5', '...e5'), moves: 'b4 e5 Bb2 Bxb4 Bxe5 Nf6', text: T('سیاه پیاده را می‌گیرد و سفید e5 را.', 'Black takes a pawn and so does White.') },
    { name: T('پاسخ ...d5', '...d5'), moves: 'b4 d5 Bb2 Nf6 e3 e6 a3', text: T('ساختار محکم برای سیاه.', 'A solid structure for Black.') },
    { name: T('پاسخ ...f6', '...f6'), moves: 'b4 e5 Bb2 f6 e4', text: T('سیاه e5 را حمایت می‌کند.', 'Black supports e5.') },
    { name: T('پاسخ ...c6', '...c6'), moves: 'b4 c6 Bb2 a5 b5', text: T('سیاه با ...a5 b4 را هدف می‌گیرد.', 'Black targets b4 with ...a5.') }
  ],
  traps: [],
  players: T('این افتتاحیه گاهی «اورانگوتان» یا «سوکولسکی» نیز نامیده می‌شود.', 'The opening is also known as the Orangutan or Sokolsky.'),
  tips: [
    T('پیاده b4 را بدون حمایت رها نکنید.', 'Do not leave the b4 pawn unsupported.'),
    T('فیل b2 را فعال نگه دارید.', 'Keep the b2 bishop active.'),
    T('از گرفتن پیاده با ...Bxb4 آگاه باشید.', 'Be aware of ...Bxb4 grabs.')
  ],
  sources: [
    { title: 'Polish Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Polish_Opening' },
    { title: 'Chess opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Chess_opening' },
    { title: 'Nimzo-Larsen Attack - Wikipedia', url: 'https://en.wikipedia.org/wiki/Nimzo-Larsen_Attack' }
  ]
});

LEARN.push({
  id: 'grob', group: 'flank', level: 1,
  name: T('افتتاحیه گروب', 'Grob Opening'),
  tagline: T('1.g4: فیانکتو تند و حمله به مرکز.', '1.g4: a sharp flank pawn move aiming at the long diagonal.'),
  style: T('جسورانه و غیرمتعارف', 'Daring and offbeat'),
  moves: 'g4',
  intro: [
    T('g4 فضا در جناح شاه می‌گیرد و فیل g2 را آماده می‌کند. این حرکت پیاده را معرض خطر می‌کند.', 'g4 gains kingside space and prepares Bg2. It exposes the pawn to attack.'),
    T('سیاه می‌تواند با ...d5 و ...Bxg4 پیاده را بگیرد.', 'Black can play ...d5 and capture with ...Bxg4.'),
    T('غیرمتعارف است و بیشتر برای غافلگیری استفاده می‌شود.', 'It is offbeat and used mostly for surprise.')
  ],
  steps: [
    { moves: 'g4', title: T('حرکت g4', 'The move g4'), text: T('پیاده g4 فضا می‌گیرد اما شاه را کمی ضعیف می‌کند.', 'The pawn gains space but weakens the king slightly.'), arrows: ['g4g5:y'] },
    { moves: 'g4 d5 Bg2 Bxg4 c4 c6 cxd5 cxd5 Qb3', title: T('پیاده خورده', 'Pawn taken'), text: T('اگر سیاه پیاده را بگیرد، سفید با c4 و Qb3 به b7 و d5 فشار می‌آورد.', 'If Black takes the pawn, White uses c4 and Qb3 to hit b7 and d5.'), arrows: ['b3b7', 'b3d5', 'g2d5'], marks: ['b7:r', 'd5:r'] },
    { moves: 'g4 d5 Bg2 c6 h3 e5 d3', title: T('ساختار محکم', 'Solid reply'), text: T('سیاه ...c6 و ...e5 می‌بندد. سفید با h3 از g4 دفاع می‌کند.', 'Black plays ...c6 and ...e5. White defends g4 with h3.'), arrows: ['h2h3', 'g2d5:y'] },
    { moves: 'g4 d5 Bg2 Nc6 d3 e5', title: T('پاسخ ...Nc6', '...Nc6'), text: T('سیاه فیل را فشار می‌آورد و در مرکز بازی می‌کند.', 'Black develops and holds the centre.'), arrows: ['c6d4:y'] },
    { moves: 'g4 e5 Bg2 d5 d3', title: T('پاسخ ...e5', '...e5'), text: T('سیاه مرکز می‌گیرد و سفید با d3 ساختار محکم می‌کند.', 'Black takes the centre and White supports with d3.'), arrows: ['d3e4:y'] }
  ],
  plans: {
    white: [
      T('با Bg2 قطر بلند را باز کنید.', 'Open the long diagonal with Bg2.'),
      T('با c4 و Qb3 به مرکز و جناح وزیر فشار بیاورید.', 'Use c4 and Qb3 against the centre and queenside.'),
      T('در صورت لزوم با h3 g4 را حمایت کنید.', 'Support g4 with h3 if necessary.')
    ],
    black: [
      T('پیاده را فقط در صورتی بگیرید که بتوانید فیل را بیرون بیاورید.', 'Take the pawn only if you can develop safely.'),
      T('در مرکز با ...d5 و ...e5 برتری بگیرید.', 'Claim the centre with ...d5 and ...e5.'),
      T('فیل g2 را با ...c6 یا ...e5 محدود کنید.', 'Block the g2 bishop with ...c6 or ...e5.')
    ]
  },
  variations: [
    { name: T('گروب', 'Grob'), moves: 'g4', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('...d5 و Bxg4', '...d5 and Bxg4'), moves: 'g4 d5 Bg2 Bxg4 c4', text: T('سفید برای پیاده فشار می‌آورد.', 'White gets pressure for the pawn.') },
    { name: T('پاسخ ...c6', '...c6'), moves: 'g4 d5 Bg2 c6 h3', text: T('سیاه آرام است.', 'Black plays solidly.') },
    { name: T('پاسخ ...Nc6', '...Nc6'), moves: 'g4 d5 Bg2 Nc6', text: T('سیاه به d4 فشار می‌آورد.', 'Black eyes d4.') },
    { name: T('پاسخ ...e5', '...e5'), moves: 'g4 e5 Bg2 d5 d3', text: T('مرکز برای سیاه.', 'Centre for Black.') }
  ],
  traps: [],
  players: T('نام آن از هنری گروب سوئیسی گرفته شده است.', 'It is named after the Swiss player Henri Grob.'),
  tips: [
    T('فیل g2 قوی‌ترین مهره شماست.', 'The g2 bishop is your key piece.'),
    T('به ضعف‌های شاه خود توجه کنید.', 'Watch your own king.'),
    T('در مقابل ...Bxg4 با c4 بازی کنید.', 'Meet ...Bxg4 with c4.')
  ],
  sources: [
    { title: 'Grob\'s Attack - Wikipedia', url: 'https://en.wikipedia.org/wiki/Grob%27s_Attack' },
    { title: 'Chess opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Chess_opening' },
    { title: 'Fianchetto - Wikipedia', url: 'https://en.wikipedia.org/wiki/Fianchetto' }
  ]
});

LEARN.push({
  id: 'rare-flank', group: 'flank', level: 1,
  name: T('کناری‌های کم‌دیده (دانست، فیانکتوی شاه، ون‌تکروئیس)', 'Rare flank openings (Dunst, King\'s Fianchetto, Van\'t Kruijs)'),
  tagline: T('Nc3، g3 و e3 سه روش آرام برای شروع بازی هستند.', 'Nc3, g3 and e3 are three quiet ways to start the game.'),
  style: T('منعطف و آرام', 'Flexible and quiet'),
  moves: 'Nc3',
  intro: [
    T('این سه حرکت کم‌دیده هستند و بیشتر برای انتقال به ساختارهای دیگر استفاده می‌شوند.', 'These three are rarely seen and are mostly used to transpose into other structures.'),
    T('هر کدام ایدهٔ ساده دارد: Nc3 اسب را فعال می‌کند، g3 فیل را فیانکتو می‌کند و e3 فیل را آزاد می‌کند.', 'Each has a simple idea: Nc3 develops, g3 fianchettoes the bishop and e3 frees the bishop.'),
    T('برای بازیکنی که نمی‌خواهد نظریه حفظ کند.', 'They suit players who do not want to memorise theory.')
  ],
  steps: [
    { moves: 'Nc3', title: T('افتتاحیه دانست', 'Dunst Opening'), text: T('اسب c3 مرکز را کنترل می‌کند اما پیادهٔ c را مسدود می‌کند.', 'The knight controls the centre but blocks the c-pawn.'), arrows: ['c3d5', 'c3e4'] },
    { moves: 'Nc3 d5 e4 d4 Nce2 e5', title: T('پاسخ ...d5 e4', '...d5 e4'), text: T('سیاه با ...d4 اسب را به عقب می‌راند و مرکز می‌گیرد.', 'Black kicks the knight with ...d4 and takes the centre.'), arrows: ['d4c3:r'] },
    { moves: 'g3 d5 Bg2 e5 d3 Nf6 Nf3 Nc6 O-O Be7', title: T('فیانکتوی شاه', 'King\'s Fianchetto'), text: T('فیل به g2 می‌رود و سفید با d3 و Nf3 بازی می‌کند.', 'The bishop goes to g2 and White plays d3 and Nf3.'), arrows: ['g2d5', 'g2b7:y'] },
    { moves: 'e3 e5 c4 d6 Nc3 Nf6 a3', title: T('ون‌تکروئیس', 'Van\'t Kruijs Opening'), text: T('e3 فیل f1 را آزاد می‌کند و سفید با c4 و Nc3 بازی منعطف دارد.', 'e3 frees the f1 bishop and White continues flexibly with c4 and Nc3.'), arrows: ['f1a6:y'] },
    { moves: 'e3 d5 d4 Nf6 Nf3 e6', title: T('انتقال به d4', 'Transposition to d4'), text: T('بازی ممکن است به ساختار d4 منتقل شود.', 'The game may transpose to a d4 structure.'), arrows: ['d4d5:y'] }
  ],
  plans: {
    white: [
      T('پیاده‌های مرکزی را آماده کنید و ساختار را بر اساس سیاه انتخاب کنید.', 'Prepare central pawns and choose the structure according to Black.'),
      T('در فیانکتو، Bg2، d3 و O-O را بازی کنید.', 'In the fianchetto play Bg2, d3 and O-O.'),
      T('در Nc3 مراقب ...d5 و ...d4 باشید.', 'With Nc3 watch for ...d5 and ...d4.')
    ],
    black: [
      T('مرکز را با ...d5 و ...e5 بگیرید.', 'Take the centre with ...d5 and ...e5.'),
      T('در برابر فیانکتو فضا بگیرید.', 'Gain space against the fianchetto.'),
      T('با ...c5 جناح وزیر را باز کنید.', 'Open the queenside with ...c5.')
    ]
  },
  variations: [
    { name: T('دانست', 'Dunst Opening'), moves: 'Nc3', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('دانست: ...d5', 'Dunst: ...d5'), moves: 'Nc3 d5 e4 d4 Nce2 e5', text: T('سیاه مرکز می‌گیرد.', 'Black takes the centre.') },
    { name: T('فیانکتوی شاه', 'King\'s Fianchetto'), moves: 'g3', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('فیانکتو: ...d5', 'Fianchetto: ...d5'), moves: 'g3 d5 Bg2 e5 d3 Nf6', text: T('سیاه مرکز می‌گیرد.', 'Black takes the centre.') },
    { name: T('ون‌تکروئیس', 'Van\'t Kruijs'), moves: 'e3', text: T('حرکت پایه.', 'The basic move.') },
    { name: T('ون‌تکروئیس: ...e5', 'Van\'t Kruijs: ...e5'), moves: 'e3 e5 c4 d6 Nc3 Nf6', text: T('سیاه مرکز می‌گیرد.', 'Black takes the centre.') }
  ],
  traps: [],
  players: T('دانست از تئودور دانست و ون‌تکروئیس از مارتین ون‌تکروئیس نام گرفته شده‌اند.', 'Dunst and Van\'t Kruijs are named after Theodore Dunst and Maarten van \'t Kruijs.'),
  tips: [
    T('ساختار ثابت را انتخاب کنید.', 'Choose a fixed structure.'),
    T('منتظر انتقال‌ها باشید.', 'Be ready for transpositions.'),
    T('مرکز را فراموش نکنید.', 'Do not forget the centre.')
  ],
  sources: [
    { title: 'Dunst Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Dunst_Opening' },
    { title: 'King\'s Fianchetto Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/King%27s_Fianchetto_Opening' },
    { title: 'Van\'t Kruijs Opening - Wikipedia', url: 'https://en.wikipedia.org/wiki/Van%27t_Kruijs_Opening' }
  ]
});
})();
