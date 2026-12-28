// learn-C.js : Sicilian family
const _S = {
  wiki: { title: 'Sicilian Defence - Wikipedia', url: 'https://en.wikipedia.org/wiki/Sicilian_Defence' },
  lichess: { title: 'Lichess opening explorer', url: 'https://lichess.org/opening' },
  cg: { title: 'Chess.com openings: Sicilian Defense', url: 'https://www.chess.com/openings/Sicilian-Defense' }
};

LEARN.push({
  id: 'sicilian', group: 'sicilian', level: 3,
  name: { fa: 'دفاع سیسیلی', en: 'Sicilian Defense' },
  tagline: { fa: 'سیاه با ...c5 مرکز را نامتقارن می‌کند و برای برد بازی می‌کند، نه فقط برابری.', en: 'Black answers 1.e4 with ...c5, creating an unbalanced fight where both sides play to win.' },
  style: { fa: 'تیز، نامتقارن و پرتئوری', en: 'Sharp, asymmetrical and theory-heavy' },
  moves: 'e4 c5',
  intro: [
    { fa: 'سیاه به‌جای ...e5 با پیادهٔ c به خانهٔ d4 فشار می‌آورد. سفید معمولاً با d4 پیادهٔ مرکزی را مبادله می‌کند و در نتیجه سیاه یک پیادهٔ c کمتر و سفید یک پیادهٔ d کمتر دارد.', en: 'Instead of mirroring with ...e5, Black attacks the d4 square with the c-pawn. White usually trades his d-pawn for the black c-pawn, so the structures stop being symmetrical.' },
    { fa: 'این ساختار نامتقارن به سفید فضا و پیشرفت سریع‌تر می‌دهد، ولی سیاه ستون c نیمه‌باز و یک پیادهٔ مرکزی سالم‌تر در برابر پیادهٔ از دست رفتهٔ سفید دارد. به همین دلیل برای هر دو طرف شانس برد زیاد است.', en: 'White gets space and quicker development; Black gets a half-open c-file and a healthy centre pawn against a trade. That is why both sides have real winning chances.' },
    { fa: 'خانوادهٔ سیسیلی چند شاخهٔ بزرگ دارد: ناژدورف، اژدها، شوینینگن، کان، تایمانوف و سوشنیکف. بازیکن تازه‌کار بهتر است یکی را انتخاب کند و عمیق یاد بگیرد.', en: 'The family has many branches: Najdorf, Dragon, Scheveningen, Kan, Taimanov and Sveshnikov. A newcomer should pick one and learn it in depth.' }
  ],
  steps: [
    { moves: 'e4 c5', title: { fa: 'حرکت اول سیاه', en: 'Black\'s first move' }, text: { fa: 'پیادهٔ c5 روی خانهٔ d4 فشار می‌آورد و مرکز را متقارن نمی‌کند. سیاه بعداً می‌تواند با ...d5 یا ...e5 مرکز را بگیرد.', en: 'The c5 pawn eyes the d4 square without copying White. Later Black can strike the centre with ...d5 or ...e5.' }, arrows: ['c5d4', 'e4e5:y'], marks: ['d4'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', title: { fa: 'سیسیلی باز', en: 'The Open Sicilian' }, text: { fa: 'سفید با Nf3 و d4 مرکز را باز می‌کند. بعد از Nxd4 اسب سفید در مرکز فعال است و سیاه باید مواظب فشار روی e4 باشد. از اینجا شاخه‌های بزرگ شروع می‌شود.', en: 'White plays Nf3 and d4 to open the centre. After Nxd4 the knight is active in the middle and Black must watch the e4 pawn. The big branches start from here.' }, arrows: ['d4e6:y', 'c3d5', 'f6e4:r'], marks: ['d4'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6', title: { fa: 'شوینینگن', en: 'Scheveningen' }, text: { fa: 'سیاه پیاده‌های e6 و d6 را می‌چیند. این ساختار محکم است، اما فضای سیاه کم می‌شود و سفید اغلب با حملهٔ پیاده روی جناح شاه جواب می‌دهد.', en: 'Black builds the small centre with pawns on e6 and d6. It is solid but a bit cramped, and White often replies with a pawn storm on the kingside.' }, arrows: ['e6d5:y', 'd6d5:y'], marks: ['e6', 'd6'] },
    { moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6', title: { fa: 'تایمانوف', en: 'Taimanov' }, text: { fa: 'سیاه ابتدا e6 و بعد اسب c6 را بازی می‌کند و d6 را عقب می‌اندازد. این ترتیب انعطاف‌پذیر است و گاهی ...Qc7 و ...a6 می‌آید.', en: 'Black plays ...e6 and ...Nc6 while keeping the d-pawn flexible. The setup often continues with ...Qc7 and ...a6.' }, arrows: ['c6d4', 'd4c6:y'], marks: ['c6', 'e6'] },
    { moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6', title: { fa: 'اژدهای تسریع‌شده', en: 'Accelerated Dragon' }, text: { fa: 'سیاه بدون ...d6 فیل شاه را به g7 می‌برد. اگر سفید با c4 «مهار مارچزی» بسازد، سیاه کنترل d4 را از دست می‌دهد ولی بازی محکم می‌ماند.', en: 'Black fianchettoes without playing ...d6 first. If White builds the Maroczy Bind with c4, Black gets less space but stays solid.' }, arrows: ['g7b2', 'c4d5:y'], marks: ['g6', 'g7'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز را با Nxd4 باز کنید و مهره‌ها را سریع بیرون بیاورید، سپس بر جناح شاه با f3/f4، g4 یا h4 حمله کنید.', en: 'Open the centre with Nxd4, develop fast, then attack on the kingside with f3/f4, g4 or h4.' },
      { fa: 'در خطوط ساکت‌تر با c4 مهار مارچزی بسازید و فضای بیشتری بگیرید.', en: 'In quieter lines, set up a Maroczy Bind with c4 and keep extra space.' },
      { fa: 'اسب d4 را نگه دارید؛ سیاه را مجبور کنید برای مبادلهٔ آن امتیاز بدهد.', en: 'Keep the strong knight on d4 and make Black pay to challenge it.' }
    ],
    black: [
      { fa: 'از ستون نیمه‌باز c استفاده کنید: رخ‌ها را روی c بگذارید و روی c2 یا c3 فشار بیاورید.', en: 'Use the half-open c-file: put a rook there and pressure c2 or c3.' },
      { fa: 'برای برابری، پیشروی ...d5 یا ...b5 را آماده کنید؛ این ضربه‌ها مرکز سفید را می‌شکنند.', en: 'Prepare the freeing breaks ...d5 or ...b5 to crack White\'s centre.' },
      { fa: 'اگر حملهٔ سفید قوی است، با مبادلهٔ مهره‌ها و ضدحملهٔ جناح وزیر جواب دهید.', en: 'When White attacks, trade pieces and counter on the queenside.' }
    ]
  },
  variations: [
    { name: { fa: 'شوینینگن', en: 'Scheveningen' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6', text: { fa: 'ساختار پیادهٔ d6-e6 محکم است. سفید اغلب با g4 یا Be3 و f4 دنبال حمله است.', en: 'The d6-e6 pawn chain is sturdy. White often goes for g4, or Be3 with f4, to attack.' } },
    { name: { fa: 'خط کلاسیک', en: 'Classical' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6', text: { fa: 'اسب b8 زود به c6 می‌رود و به اسب d4 فشار می‌آورد. بازی معمولاً با Bg5 یا Be2 ادامه می‌یابد.', en: 'The b8 knight goes straight to c6 and pressures the d4 knight. White often follows with Bg5 or Be2.' } },
    { name: { fa: 'تایمانوف', en: 'Taimanov' }, moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6', text: { fa: 'سیاه e6 و Nc6 را بازی می‌کند و تصمیم دربارهٔ d6 را عقب می‌اندازد. ساختار انعطاف‌پذیر ولی گاهی سفید پیاده‌ای در c یا b را هدف می‌گیرد.', en: 'Black plays ...e6 and ...Nc6 and delays a decision on d6. The setup is flexible, though White may aim at the queenside pawns.' } },
    { name: { fa: 'کان', en: 'Kan' }, moves: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6', text: { fa: 'حرکت ...a6 جلوی Nb5 و Bb5 را می‌گیرد و جناح وزیر را انعطاف‌پذیر می‌کند. سیاه هنوز تصمیم نگرفته اسب را به c6 یا f6 ببرد.', en: 'The move ...a6 stops Nb5 and Bb5 ideas and gives Black queenside flexibility. Black has not yet decided on ...Nc6 or ...Nf6.' } },
    { name: { fa: 'اژدهای تسریع‌شده', en: 'Accelerated Dragon' }, moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6', text: { fa: 'سیاه فیانکتو را بدون ...d6 بازی می‌کند. سفید می‌تواند با c4 مهار مارچزی بگیرد.', en: 'Black fianchettoes without ...d6. White can answer with c4 for the Maroczy Bind.' } },
    { name: { fa: 'اژدهای فوق‌تسریع', en: 'Hyperaccelerated Dragon' }, moves: 'e4 c5 Nf3 g6', text: { fa: 'سیاه همان ساختار را با ترتیب سریع‌تر می‌خواهد. سفید می‌تواند با c3 و d4 مرکز بزرگ بسازد.', en: 'Black reaches the Dragon setup even faster. White may answer with c3 and d4 to build a broad centre.' } },
    { name: { fa: 'سیسیلی کهن', en: 'Old Sicilian (2...Nc6)' }, moves: 'e4 c5 Nf3 Nc6', text: { fa: 'اسب c6 جلوی d4 را می‌گیرد و راه‌های ...e5 یا ...g6 باز می‌ماند. سفید می‌تواند d4، Bb5 یا Nc3 بازی کند.', en: 'The knight on c6 supports d4 control and keeps ...e5 or ...g6 available. White can choose d4, Bb5 or Nc3.' } },
    { name: { fa: 'خط فرانسوی', en: 'French Variation (2...e6)' }, moves: 'e4 c5 Nf3 e6', text: { fa: 'سیاه e6 را بازی می‌کند و بعد از d4 به شاخه‌های کان، تایمانوف یا شوینینگن می‌رود.', en: 'Black plays ...e6 and after d4 can reach the Kan, Taimanov or Scheveningen.' } },
    { name: { fa: 'خط مدرن d6', en: 'Modern (2...d6)' }, moves: 'e4 c5 Nf3 d6', text: { fa: 'خط اصلی‌ترین ترتیب برای ناژدورف، اژدها و شوینینگن است. سفید بیشتر d4 را ادامه می‌دهد.', en: 'This is the most common route to the Najdorf, Dragon and Scheveningen. White usually continues with d4.' } }
  ],
  traps: [],
  players: { fa: 'سیسیلی از پرطرفدارترین پاسخ‌ها به 1.e4 در همهٔ سطوح است. خطوط مختلف آن در شطرنج حرفه‌ای هم پرکاربرد است.', en: 'The Sicilian is one of the most popular replies to 1.e4 at every level, and its various branches are common in top-level chess too.' },
  tips: [
    { fa: 'همیشه ببینید پیادهٔ d4 مبادله شده است؛ تمام نقشه‌ها از همین نامتقارنی می‌آیند.', en: 'Remember the d-pawn trade creates the imbalance; all plans come from it.' },
    { fa: 'اگر تازه‌کار هستید یک خط محکم مثل کان یا کلاسیک را دقیق یاد بگیرید.', en: 'As a beginner, learn one sturdy line such as the Kan or Classical in detail.' },
    { fa: 'همیشه به ضربهٔ e4-e5 یا حملهٔ مستقیم به شاه توجه کنید؛ بی‌دقتی در سیسیلی سریع تنبیه می‌شود.', en: 'Watch for e4-e5 and direct king attacks; inaccuracies are punished quickly in the Sicilian.' }
  ],
  sources: [_S.wiki, _S.lichess, _S.cg]
});

LEARN.push({
  id: 'najdorf', group: 'sicilian', level: 3,
  name: { fa: 'ناژدورف', en: 'Najdorf Variation' },
  tagline: { fa: 'حرکت ...a6 انعطاف‌پذیرترین و مبارزه‌جوترین خط سیسیلی است.', en: 'The move ...a6 makes this the most flexible and combative Sicilian line.' },
  style: { fa: 'تیز، دقیق و پرتئوری', en: 'Sharp, precise and theory-heavy' },
  moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
  intro: [
    { fa: 'پیادهٔ a6 خانهٔ b5 را از اسب و فیل سفید می‌گیرد و راه ...b5 را باز می‌کند. سیاه هنوز ساختار مرکز را مشخص نکرده و می‌تواند به ...e5 یا ...e6 برود.', en: 'The a6 pawn takes b5 away from White\'s pieces and prepares ...b5. Black has not committed to a centre yet and can go for ...e5 or ...e6.' },
    { fa: 'سفید گزینه‌های زیادی دارد: Be3 (حمله انگلیسی)، Bg5، Be2، Bc4 و f4. هر کدام نقشهٔ متفاوتی می‌دهد.', en: 'White has many choices: Be3 (English Attack), Bg5, Be2, Bc4 and f4. Each gives a different game.' },
    { fa: 'این خط برای بازیکنانی است که تئوری زیاد را دوست دارند و بازی نامتقارن و ضدحمله را می‌پسندند.', en: 'It suits players who enjoy a lot of theory and like unbalanced, counterattacking play.' }
  ],
  steps: [
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6', title: { fa: 'حرکت ...a6', en: 'The move ...a6' }, text: { fa: 'پیاده خانهٔ b5 را کنترل می‌کند و جا برای ...b5 باز می‌کند. سیاه می‌خواهد فضای جناح وزیر بگیرد و مرکز را بعداً تعیین کند.', en: 'The pawn controls b5 and prepares ...b5. Black wants queenside space and will fix the centre later.' }, arrows: ['a6b5', 'd4b5:r'], marks: ['b5:r'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7', title: { fa: 'حملهٔ انگلیسی', en: 'English Attack' }, text: { fa: 'سفید با Be3، f3 و Qd2 جناح شاه را آماده می‌کند و بعد O-O-O و g4 می‌آید. سیاه با ...e5 و ...Be6 مرکز را می‌گیرد و ...b5 را حاضر می‌کند.', en: 'White uses Be3, f3 and Qd2, then castles long and pushes g4. Black takes the centre with ...e5 and ...Be6 and prepares ...b5.' }, arrows: ['e3b6:y', 'g2g4:y', 'a6b5'], marks: ['d5'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7', title: { fa: 'خط Bg5', en: '6.Bg5 main line' }, text: { fa: 'فیل g5 اسب f6 را تهدید می‌کند و سفید با f4 و Qf3 به حمله می‌رود. سیاه با ...Be7، ...Qc7 و ...Nbd7 حمله را تحمل و ضدحمله می‌کند.', en: 'The g5 bishop pressures the f6 knight and White follows with f4 and Qf3. Black answers with ...Be7, ...Qc7 and ...Nbd7, aiming to survive and counter.' }, arrows: ['g5f6', 'f4f5:y', 'e6e5:y'], marks: ['f6'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3', title: { fa: 'پیادهٔ مسموم', en: 'Poisoned Pawn' }, text: { fa: 'سیاه پیادهٔ b2 را می‌خورد و وزیرش را به خطر می‌اندازد. سفید در عوض پیشرفت و حمله دارد. این خط پر از محاسبهٔ دقیق است.', en: 'Black grabs the b2 pawn at the risk of its queen. In return White gets development and an attack. The line demands exact calculation.' }, arrows: ['b6b2:r', 'b1b7:y', 'd2b2:y'], marks: ['b2:r'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O', title: { fa: 'خط Be2 (اوپوچنسکی)', en: 'Opocensky (6.Be2)' }, text: { fa: 'سفید آرام بازی می‌کند. بعد از ...e5 خانهٔ d5 برای سیاه ضعیف می‌شود و سفید روی آن اسب می‌گذارد.', en: 'White plays calmly. After ...e5 the d5 square is a hole in Black\'s camp, which White can use for a knight.' }, arrows: ['c3d5', 'b3d2:y'], marks: ['d5'] }
  ],
  plans: {
    white: [
      { fa: 'در حملهٔ انگلیسی Be3، f3، Qd2، O-O-O و بعد g4 با h4 برای حمله به جناح شاه.', en: 'In the English Attack play Be3, f3, Qd2, O-O-O, then g4 and h4 to attack the king.' },
      { fa: 'در خط Be2 با کنترل d5 بازی را آرام نگه دارید و ضعف d5 را هدف کنید.', en: 'In the 6.Be2 line, keep control of d5 and target the weak square.' },
      { fa: 'اگر سیاه ...b5 بازی کرد، به ضربه‌هایی مثل a4 یا e5 و فداکاری روی b5 فکر کنید.', en: 'If Black plays ...b5, look at a4, e5 and sacrifices on b5.' }
    ],
    black: [
      { fa: 'پیشروی ...b5 و بعد ...Bb7 برای فشار روی جناح وزیر.', en: 'Push ...b5 and place the bishop on b7 for queenside pressure.' },
      { fa: 'ضربهٔ ...d5 در لحظهٔ مناسب خط‌ها را باز می‌کند و برابری می‌دهد.', en: 'The break ...d5 at the right moment opens lines and equalises.' },
      { fa: 'با ...Qc7 و ...Nbd7 آماده شوید و رخ را روی c نگه دارید.', en: 'Prepare with ...Qc7 and ...Nbd7 and keep a rook on the c-file.' }
    ]
  },
  variations: [
    { name: { fa: 'حمله انگلیسی', en: 'English Attack' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3', text: { fa: 'سفید Be3 و بعد f3 و Qd2 بازی می‌کند و قلعهٔ بلند می‌رود.', en: 'White plays Be3, then f3 and Qd2, and castles long.' } },
    { name: { fa: 'پیاده مسموم', en: 'Poisoned Pawn' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Qb6', text: { fa: 'سیاه با ...Qb6 به پیادهٔ b2 چشم دوخته است. سفید معمولاً با Qd2 جواب می‌دهد.', en: 'Black\'s ...Qb6 eyes the b2 pawn. White usually answers with Qd2.' } },
    { name: { fa: 'خط Bg5 با ...Be7', en: '6.Bg5 with ...Be7' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7', text: { fa: 'سیاه در این خط طرف محتاط‌تر را می‌گیرد و سفید با g4 ادامه می‌دهد.', en: 'Black takes the more cautious road, while White presses on with g4.' } },
    { name: { fa: 'اوپوچنسکی', en: 'Opocensky (Be2)' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O', text: { fa: 'خط آرام با ساختار ...e5 که روی ضعف d5 تمرکز دارد.', en: 'A calm line with a ...e5 structure where d5 is the key square.' } },
    { name: { fa: 'فیشر-سوزین (Bc4)', en: 'Fischer-Sozin (Bc4)' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3 b5 O-O Be7', text: { fa: 'فیل c4 به f7 فشار می‌آورد. سیاه با ...e6 و ...b5 پاسخ می‌دهد.', en: 'The bishop on c4 pressures f7. Black answers with ...e6 and ...b5.' } },
    { name: { fa: 'خط f4', en: '6.f4' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f4 e5 Nf3 Qc7 a4 Nbd7', text: { fa: 'سفید بدون Be3 حمله می‌کند. بعد از ...e5 مرکز مسئله‌ساز است و سفید با a4 جلوی ...b5 را می‌گیرد.', en: 'White strikes at once with f4. After ...e5 the centre is tense, and a4 discourages ...b5.' } },
    { name: { fa: 'خط h3 و g4', en: '6.h3 and g4' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3 e6 g4 Nc6', text: { fa: 'سفید حمله با پیاده را زود آغاز می‌کند و منتظر نمی‌ماند.', en: 'White starts the pawn storm early without waiting for pieces.' } }
  ],
  traps: [],
  players: { fa: 'ناژدورف یکی از پرطرفدارترین دفاع‌ها در بازی‌های سطح بالا است و از قدیمی‌ترین‌ها به عنوان نبرد برای برد شناخته می‌شود.', en: 'The Najdorf has long been a favourite choice in top-level chess for players who want to fight for a win with Black.' },
  tips: [
    { fa: 'ابتدا یک خط انتخاب کنید (مثلاً ...e5 یا ...e6) و ایده‌های اصلی آن را یاد بگیرید، نه ده‌ها حرکت را.', en: 'Choose one setup (say ...e5 or ...e6) and learn its ideas, not dozens of moves.' },
    { fa: 'در Bg5، حواستان به وزیر باشد؛ پیادهٔ مسموم را بدون محاسبه نخورید.', en: 'Against 6.Bg5, do not grab the b2 pawn without careful calculation.' },
    { fa: 'پیش از هر ...b5 بررسی کنید فدای e5 یا Nd5 در کار نیست.', en: 'Before every ...b5, check that there is no e5 or Nd5 tactic.' }
  ],
  sources: [{ title: 'Sicilian Defence, Najdorf Variation - Wikipedia', url: 'https://en.wikipedia.org/wiki/Sicilian_Defence,_Najdorf_Variation' }, _S.wiki, _S.lichess]
});

LEARN.push({
  id: 'dragon', group: 'sicilian', level: 3,
  name: { fa: 'اژدها', en: 'Dragon Variation' },
  tagline: { fa: 'فیل سیاه از g7 مثل دم اژدها تا b2 می‌تابد.', en: 'Black\'s bishop on g7 stares down the long diagonal like a dragon\'s breath.' },
  style: { fa: 'هجومی و نظری', en: 'Aggressive and heavily theoretical' },
  moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6',
  intro: [
    { fa: 'سیاه فیانکتو می‌کند و فیل g7 قطر بلند a1-h8 را در دست می‌گیرد. پیاده‌های سیاه شبیه یک اژدها هستند و سیاه با رخ‌های روی ستون c فشار می‌آورد.', en: 'Black fianchettoes and the g7 bishop controls the long diagonal. The pawn shape suggests a dragon, and Black adds pressure with rooks on the c-file.' },
    { fa: 'مهم‌ترین پاسخ سفید حملهٔ یوگسلاو است: Be3، f3، Qd2، O-O-O و حمله با h4. هر دو طرف قلعهٔ مخالف می‌روند و بازی به مسابقهٔ حمله تبدیل می‌شود.', en: 'The critical reply is the Yugoslav Attack: Be3, f3, Qd2, O-O-O and h4. The kings castle on opposite wings and it becomes a race.' },
    { fa: 'برای بازیکنان تهاجمی مناسب است، ولی تئوری زیادی دارد و بی‌دقتی گران تمام می‌شود.', en: 'It suits aggressive players, but the theory is heavy and one slip is costly.' }
  ],
  steps: [
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6', title: { fa: 'ساختار اژدها', en: 'The Dragon setup' }, text: { fa: 'سیاه g6 بازی کرده و فیل را به g7 می‌برد. فیل در حمله به b2 و مرکز سفید کمک می‌کند.', en: 'Black has played ...g6 and will place the bishop on g7. It supports play against b2 and White\'s centre.' }, arrows: ['f8g7', 'g7b2:y'], marks: ['g6', 'g7'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6', title: { fa: 'حملهٔ یوگسلاو', en: 'Yugoslav Attack' }, text: { fa: 'سفید جناح شاه را با Be3، f3 و Qd2 آماده می‌کند و قلعهٔ بلند می‌رود. سیاه Nc6 بازی می‌کند تا به d4 فشار بیاورد.', en: 'White sets up with Be3, f3 and Qd2 and will castle long. Black plays ...Nc6 to put pressure on d4.' }, arrows: ['e3h6:y', 'c6d4', 'g7d4:y'], marks: ['d4'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5 h4 h5 Bg5 Rc5', title: { fa: 'خط اصلی نبرد قلعه‌های مخالف', en: 'Opposite-castling main line' }, text: { fa: 'سفید با Bb3 و h4 به شاه سیاه حمله می‌کند و سیاه رخ را به c5 می‌برد و روی c3 و b3 ضدحمله می‌سازد. دقت در محاسبه نتیجه را معلوم می‌کند.', en: 'White attacks with Bb3 and h4; Black counters on the c-file and on the white king. Exact calculation decides it.' }, arrows: ['h4h5', 'e5c4:y', 'c5c3:r'], marks: ['c3', 'b3'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5', title: { fa: 'ضربهٔ ...d5', en: 'The ...d5 break' }, text: { fa: 'سیاه بلافاصله ...d5 را بازی می‌کند تا فیل g7 آزاد شود و مرکز باز شود. سفید باید دقیق جواب دهد.', en: 'Black plays ...d5 at once to free the g7 bishop and open the centre. White has to reply precisely.' }, arrows: ['d6d5', 'g7d4:y'], marks: ['d5'] },
    { moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Nb3 Be6', title: { fa: 'خط کلاسیک Be2', en: 'Classical 6.Be2' }, text: { fa: 'سفید ساده بازی می‌کند و قلعهٔ کوتاه می‌رود. بازی کم‌خطرتر است و سیاه با ...Be6 یا ...a5 برنامه‌اش را می‌چیند.', en: 'White keeps it simple and castles short. The game is calmer and Black plans ...Be6 or ...a5.' }, arrows: ['e6b3:y', 'g7b2:y'] }
  ],
  plans: {
    white: [
      { fa: 'Be3، f3، Qd2، O-O-O و بعد h4-h5 برای باز کردن ستون h.', en: 'Play Be3, f3, Qd2, O-O-O and then h4-h5 to open the h-file.' },
      { fa: 'فیل را روی b3 یا c4 بگذارید و فشار روی f7 ایجاد کنید.', en: 'Place the bishop on b3 or c4 for pressure on f7.' },
      { fa: 'با Nd5 یا مبادلهٔ فیل g7 قدرت قطر سیاه را کم کنید.', en: 'Reduce the g7 bishop with Nd5 or a trade.' }
    ],
    black: [
      { fa: 'روی ستون c فشار بیاورید: ...Rc8، ...Rc5 و ...Nxd4.', en: 'Pressure the c-file: ...Rc8, ...Rc5 and ...Nxd4.' },
      { fa: 'ضربهٔ ...d5 یا ...b5 به‌موقع بازی را آزاد می‌کند.', en: 'Well-timed ...d5 or ...b5 frees the position.' },
      { fa: 'دقت کنید فیل g7 بسته نشود؛ آن مهره قلب بازی است.', en: 'Keep the g7 bishop open; it is the heart of the setup.' }
    ]
  },
  variations: [
    { name: { fa: 'حمله یوگسلاو', en: 'Yugoslav Attack' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6', text: { fa: 'خط اصلی با قلعه‌های مخالف. سفید و سیاه هر دو حمله می‌کنند.', en: 'The main line with opposite-side castling; both players attack.' } },
    { name: { fa: 'یوگسلاو با Bc4', en: 'Yugoslav with Bc4' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5', text: { fa: 'سفید فیل را به b3 می‌برد و بعد با h4 حمله می‌کند؛ سیاه اسب را به e5 می‌آورد.', en: 'White brings the bishop to b3 and follows with h4; Black plants a knight on e5.' } },
    { name: { fa: 'ضربهٔ ...d5 (سولتیس)', en: 'Soltis ...d5' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5', text: { fa: 'سیاه بلافاصله مرکز را باز می‌کند و به ضربهٔ ...d5 تکیه می‌کند.', en: 'Black opens the centre immediately with ...d5.' } },
    { name: { fa: 'کلاسیک Be2', en: 'Classical (Be2)' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Nb3 Be6', text: { fa: 'خطی آرام‌تر که در آن قلعه‌ها هم‌طرف هستند.', en: 'A calmer line where both kings castle short.' } },
    { name: { fa: 'فیانکتو g3', en: 'Fianchetto (g3)' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 g3 Bg7 Bg2 Nc6 Nde2 O-O', text: { fa: 'سفید هم فیل را روی g2 می‌گذارد و بازی را کند می‌کند.', en: 'White fianchettoes too and slows the game down.' } },
    { name: { fa: 'خط f4 (لونفیش)', en: 'Levenfish (f4)' }, moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Nc6 Nxc6 bxc6 e5 Nd7', text: { fa: 'سفید به‌جای حملهٔ آرام، ضربهٔ e5 را زود آماده می‌کند.', en: 'White prepares the e5 break early rather than building slowly.' } }
  ],
  traps: [],
  players: { fa: 'اژدها یکی از شناخته‌شده‌ترین خطوط سیسیلی است و برای بازیکنان هجومی جذاب است.', en: 'The Dragon is one of the best-known Sicilian lines and appeals to attacking players.' },
  tips: [
    { fa: 'قبل از قلعه‌روی بررسی کنید که فداکاری Bxh6 یا h4-h5 خطرناک نیست.', en: 'Before castling, check for Bxh6 and h4-h5 ideas.' },
    { fa: 'رخ‌ها را زود روی ستون c بگذارید؛ اگر ضدحملهٔ سیاه دیر شود، سفید برنده می‌شود.', en: 'Get rooks on the c-file early; a slow counterattack loses the race.' },
    { fa: 'نبرد قلعه‌های مخالف سرعت می‌خواهد؛ هر حرکت باید تهدید داشته باشد.', en: 'Opposite-castling battles require speed; each move should carry a threat.' }
  ],
  sources: [{ title: 'Sicilian Dragon - Wikipedia', url: 'https://en.wikipedia.org/wiki/Sicilian_Defence,_Dragon_Variation' }, _S.wiki, _S.cg]
});

LEARN.push({
  id: 'sveshnikov', group: 'sicilian', level: 3,
  name: { fa: 'سوشنیکف', en: 'Sveshnikov Variation' },
  tagline: { fa: 'سیاه با ...e5 یک خانهٔ d5 ضعیف می‌پذیرد تا بازی فعال بگیرد.', en: 'Black accepts a weak d5 square for active piece play after ...e5.' },
  style: { fa: 'پویا و پرتئوری', en: 'Dynamic and theory-rich' },
  moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5',
  intro: [
    { fa: 'سیاه به‌جای ...d6 زود ...e5 بازی می‌کند و به اسب d4 ضربه می‌زند. سفید اسب را به b5 می‌برد و تهدید d6 و Nd5 را دارد.', en: 'Black plays ...e5 early and kicks the d4 knight. White jumps to b5, eyeing d6 and Nd5.' },
    { fa: 'سیاه خانهٔ d5 را به سفید می‌دهد اما در برابر آن فیل‌ها و ...b5 فعال دارد. ساختار پیاده با پیادهٔ d6 معمولاً پایدار است.', en: 'Black concedes d5, but gets active bishops and the ...b5 break in return. The pawn on d6 keeps the structure steady.' },
    { fa: 'این خط برای کسانی که ساختار روشن و بازی مهره‌ای می‌خواهند مناسب است.', en: 'It suits players who like a clear structure and piece play.' }
  ],
  steps: [
    { moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5', title: { fa: 'ضربه به اسب', en: 'Kicking the knight' }, text: { fa: 'پیادهٔ e5 اسب d4 را عقب می‌راند، ولی خانهٔ d5 ضعیف می‌شود. سفید سه گزینه دارد، اما Ndb5 مهم‌ترین است.', en: 'The e5 pawn kicks the d4 knight, but d5 becomes a hole. White has several options, but Ndb5 is the critical one.' }, arrows: ['e5d4:r', 'd4b5:y'], marks: ['d5:r'] },
    { moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5', title: { fa: 'خط اصلی', en: 'Main line' }, text: { fa: 'سفید Bg5 را بازی می‌کند و اسب را به a3 می‌برد. سیاه با ...a6 و ...b5 اسب را بیرون می‌راند و مرکز را قوی نگه می‌دارد.', en: 'White plays Bg5 and sends the knight to a3. Black kicks it away with ...a6 and ...b5 and holds the centre.' }, arrows: ['b5a3:y', 'b5b4', 'g5f6'], marks: ['d5'] },
    { moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5', title: { fa: 'ساختار پیاده', en: 'The structure' }, text: { fa: 'سفید اسب را روی d5 قرار می‌دهد و سیاه فیل را به g5 می‌برد تا فشار را کم کند. سفید به ضعف d5 تکیه دارد و سیاه روی بازی جناح وزیر.', en: 'White parks a knight on d5, while Black\'s bishop goes to g5 to ease the pressure. White relies on the d5 outpost; Black on queenside play.' }, arrows: ['c2e3', 'g5c1:y', 'b5b4'], marks: ['d5'] },
    { moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Ne7 c4 Ng6', title: { fa: 'خط Nd5', en: '7.Nd5 line' }, text: { fa: 'سفید زود اسب را مبادله می‌کند و پیادهٔ d5 فضا می‌گیرد. سیاه اسب را به g6 می‌برد و برای ...Bd7 آماده می‌شود.', en: 'White trades knights and the d5 pawn gains space. Black reroutes to g6 and plans ...Bd7.' }, arrows: ['e7g6', 'c4c5:y'], marks: ['d5'] }
  ],
  plans: {
    white: [
      { fa: 'اسب روی d5 را نگه دارید و ساختار سیاه را در جناح شاه ضعیف کنید.', en: 'Keep the outpost on d5 and fix Black\'s structure.' },
      { fa: 'با c3 و a4 جلوی ...b5 را بگیرید و جناح وزیر را باز کنید.', en: 'Use c3 and a4 to challenge ...b5 and open the queenside.' },
      { fa: 'با مبادلهٔ فیل خانهٔ سیاه خانه‌های d5 و f5 را قوی‌تر کنید.', en: 'Trade the dark-squared bishops to strengthen d5 and f5.' }
    ],
    black: [
      { fa: 'پیاده‌های b5-b4 را به جلو ببرید تا اسب سفید را دور کنید.', en: 'Advance ...b5-b4 to push White\'s pieces away.' },
      { fa: 'ضربهٔ ...f5 بعد از آماده‌سازی بازی را آزاد می‌کند.', en: 'The break ...f5 after preparation frees the game.' },
      { fa: 'فیل‌های سیاه را فعال نگه دارید؛ ...Bg5 و ...Be6 کلید بازی‌اند.', en: 'Keep the bishops active; ...Bg5 and ...Be6 are key.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی Bg5', en: 'Main line 7.Bg5' }, moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7', text: { fa: 'خط اصلی: سیاه ...b5 را بازی می‌کند و سفید Nd5 جواب می‌دهد.', en: 'The main line: Black plays ...b5 and White answers with Nd5.' } },
    { name: { fa: 'تعویض و مبادله', en: 'Bxf6 gxf6' }, moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5', text: { fa: 'سفید با Bxf6 ساختار سیاه را خراب می‌کند و سیاه با ...f5 جواب می‌دهد.', en: 'White uses Bxf6 to damage the structure, and Black replies with ...f5.' } },
    { name: { fa: 'خط Bg5', en: '7.Bg5' }, moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7', text: { fa: 'خط اصلی: سفید با Bg5 فشار می‌آورد، اسب به a3 می‌رود و بعد Nd5 در خانه ضعیف d5 می‌نشیند.', en: 'The main line: White pins with Bg5, reroutes the knight to a3 and then settles on the weak d5 square.' } },
    { name: { fa: 'خط Nd5', en: '7.Nd5' }, moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Nd5 Nxd5 exd5 Ne7 c4 Ng6', text: { fa: 'خطی ساده‌تر که با مبادلهٔ اسب‌ها بازی را باز می‌کند.', en: 'A simpler line that opens the game with a knight trade.' } },
    { name: { fa: 'خط بعد از Nxd5', en: 'Qa5 idea' }, moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Nd5 Be7 Bxf6 Bxf6 c3 O-O Nc2 Bg5 a4 bxa4 Rxa4 a5', text: { fa: 'سفید با a4 به جناح وزیر ضربه می‌زند و سیاه با ...a5 ساختار را ثابت می‌کند.', en: 'White hits the queenside with a4 and Black fixes the structure with ...a5.' } }
  ],
  traps: [],
  players: { fa: 'این خط به نام یک استاد روس نامگذاری شده و امروز در سطوح مختلف دیده می‌شود.', en: 'The line is named after a Russian master and is seen at many levels today.' },
  tips: [
    { fa: 'روی خانهٔ d5 تمرکز کنید؛ هر دو طرف دربارهٔ آن می‌جنگند.', en: 'Focus on d5; both sides fight about it.' },
    { fa: 'پیش از ...b5 مطمئن شوید که c4 یا a4 مشکلی ندارند.', en: 'Before ...b5, check c4 and a4 issues.' },
    { fa: 'فیل خانه‌تاریک را مبادله نکنید مگر دلیلی داشته باشید.', en: 'Do not trade the dark bishop without a reason.' }
  ],
  sources: [{ title: 'Sicilian Defence, Sveshnikov Variation - Wikipedia', url: 'https://en.wikipedia.org/wiki/Sicilian_Defence,_Sveshnikov_Variation' }, _S.wiki, _S.lichess]
});

LEARN.push({
  id: 'sicilian-anti', group: 'sicilian', level: 2,
  name: { fa: 'ضد سیسیلی (آلاپین، روسولیمو، مسکو، بسته، گرندپری)', en: 'Anti-Sicilians (Alapin, Rossolimo, Moscow, Closed, Grand Prix)' },
  tagline: { fa: 'سفید به جای تئوری سنگین، با ساختارهای ساده‌تر و آماده‌تر بازی می‌کند.', en: 'White sidesteps heavy theory and steers into simpler, more manageable structures.' },
  style: { fa: 'کم‌تئوری و موضعی', en: 'Lighter on theory and positional' },
  moves: 'e4 c5 c3',
  intro: [
    { fa: 'در ضد سیسیلی سفید از سیسیلی باز (d4 و Nxd4) دوری می‌کند. هدف این است که سیاه را از مسیرهای تئوریک خارج کند.', en: 'White avoids the Open Sicilian (d4 and Nxd4) and steers Black away from well-known theory.' },
    { fa: 'آلاپین با c3 مرکز بزرگ می‌سازد، روسولیمو و مسکو با Bb5 فشار می‌آورند، بسته و گرندپری روی جناح شاه تمرکز می‌کنند.', en: 'The Alapin builds a big centre with c3, Rossolimo and Moscow use Bb5, and the Closed and Grand Prix aim at the kingside.' },
    { fa: 'این خطوط برای باشگاهی‌ها مناسب‌اند چون ایده‌ها روشن هستند و تئوری کمتر است.', en: 'These lines suit club players because the ideas are clear and the theory is lighter.' }
  ],
  steps: [
    { moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6', title: { fa: 'آلاپین', en: 'Alapin' }, text: { fa: 'با c3 سفید پشتیبانی d4 را آماده می‌کند. اگر سیاه ...d5 بازی کند، مرکز باز می‌شود و سفید به رشد سریع نیاز دارد.', en: 'White prepares d4 with c3. If Black plays ...d5 the centre opens and White needs fast development.' }, arrows: ['c3d4:y', 'd1d4'], marks: ['d4'] },
    { moves: 'e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7', title: { fa: 'روسولیمو', en: 'Rossolimo' }, text: { fa: 'فیل b5 اسب c6 را زیر فشار می‌گذارد. اگر Bxc6 بیاید، ساختار سیاه تغییر می‌کند و سفید معمولاً پیاده‌های دوبل c را هدف می‌گیرد.', en: 'The b5 bishop pressures the c6 knight. After Bxc6, Black\'s structure changes and White often aims at the doubled c-pawns.' }, arrows: ['b5c6:r', 'c6d5:y'], marks: ['c6:r'] },
    { moves: 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3 Nf6', title: { fa: 'مسکو', en: 'Moscow' }, text: { fa: 'کیش b5 فیل سیاه را مجبور به مبادله می‌کند. سفید با c4 یک مهار مارچزی می‌گیرد و بازی آرام می‌شود.', en: 'The check on b5 forces a bishop trade, and White sets up a Maroczy-style bind with c4 for a calm game.' }, arrows: ['b5d7', 'c4d5:y'], marks: ['d5'] },
    { moves: 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3', title: { fa: 'سیسیلی بسته', en: 'Closed Sicilian' }, text: { fa: 'سفید فیانکتو می‌کند و d3، Be3 و f4 را آماده می‌کند. هدف حملهٔ آرام ولی قوی روی جناح شاه است.', en: 'White fianchettoes and prepares d3, Be3 and f4 for a slow but strong kingside attack.' }, arrows: ['g2b7:y', 'e3h6'], marks: ['f4'] },
    { moves: 'e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6 f5', title: { fa: 'حملهٔ گرندپری', en: 'Grand Prix Attack' }, text: { fa: 'سفید زود پیاده f4 و Nf3 را بازی می‌کند و ضربهٔ f5 را برای حملهٔ شاه آماده می‌کند. حمله سریع است و سیاه باید مواظب باشد.', en: 'White quickly plays f4 and Nf3 and prepares f5 for a kingside attack. It is fast, so Black must be careful.' }, arrows: ['f4f5', 'c4f7:r'], marks: ['f7'] }
  ],
  plans: {
    white: [
      { fa: 'در آلاپین پیاده‌ها را c3 و d4 بسازید و با Nf3 و Bd3 رشد کنید.', en: 'In the Alapin build c3 and d4 and develop with Nf3 and Bd3.' },
      { fa: 'در روسولیمو و مسکو مبادلهٔ فیل را بازی کنید و روی ضعف‌های c-پیاده فشار بیاورید.', en: 'In the Rossolimo and Moscow trade the bishop and target the c-pawn structure.' },
      { fa: 'در سیسیلی بسته و گرندپری روی جناح شاه با f4 و f5 حمله کنید.', en: 'In the Closed and Grand Prix attack with f4 and f5 on the kingside.' }
    ],
    black: [
      { fa: 'در آلاپین ...d5 یا ...Nf6 بازی کنید و مرکز را بشکنید.', en: 'Against the Alapin strike with ...d5 or ...Nf6.' },
      { fa: 'در روسولیمو با ...g6 و ...Bg7 و ...d6 جور شوید.', en: 'Against the Rossolimo, set up with ...g6, ...Bg7 and ...d6.' },
      { fa: 'در سیسیلی بسته با ...e6 و ...Nge7 و ضربهٔ ...d5 یا ...f5 جواب دهید.', en: 'Against the Closed, use ...e6, ...Nge7 and the breaks ...d5 or ...f5.' }
    ]
  },
  variations: [
    { name: { fa: 'آلاپین: ...d5', en: 'Alapin: 2...d5' }, moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6', text: { fa: 'سیاه مرکز را مستقیم باز می‌کند. سفید با d4 و رشد سریع جواب می‌دهد.', en: 'Black opens the centre directly. White replies with d4 and quick development.' } },
    { name: { fa: 'آلاپین: ...Nf6', en: 'Alapin: 2...Nf6' }, moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6', text: { fa: 'سیاه به پیاده e5 ضربه می‌زند و بعد روی d4 فشار می‌آورد.', en: 'Black hits e5, then pressures d4.' } },
    { name: { fa: 'آلاپین: ...e6', en: 'Alapin: 2...e6' }, moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6', text: { fa: 'سیاه ساختار فرانسوی می‌گیرد و روی d4 فشار می‌آورد.', en: 'Black reaches a French-like structure with pressure on d4.' } },
    { name: { fa: 'روسولیمو: ...g6', en: 'Rossolimo: 3...g6' }, moves: 'e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 h3 Bg7', text: { fa: 'خط اصلی: ساختار پیادهٔ سیاه به‌هم می‌ریزد ولی دو فیل فعال دارد.', en: 'Main line: Black\'s pawns are damaged but Black keeps active pieces.' } },
    { name: { fa: 'روسولیمو: ...e6', en: 'Rossolimo: 3...e6' }, moves: 'e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6 Bf1 d5', text: { fa: 'سفید قلعه می‌رود و فیل را عقب می‌کشد؛ سیاه ...d5 را بازی می‌کند.', en: 'White castles and retreats the bishop, and Black strikes with ...d5.' } },
    { name: { fa: 'مسکو', en: 'Moscow' }, moves: 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3 Nf6', text: { fa: 'سفید فیل را مبادله می‌کند و مهار مارچزی می‌سازد.', en: 'White trades bishops and builds a Maroczy-type bind.' } },
    { name: { fa: 'مسکو: ...Nd7', en: 'Moscow: 3...Nd7' }, moves: 'e4 c5 Nf3 d6 Bb5+ Nd7 d4 cxd4 Qxd4 a6 Bxd7+ Bxd7', text: { fa: 'سیاه با اسب جواب می‌دهد؛ سفید مرکز را باز می‌کند.', en: 'Black blocks with the knight, and White opens the centre.' } },
    { name: { fa: 'سیسیلی بسته', en: 'Closed Sicilian' }, moves: 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3', text: { fa: 'سفید به جای باز کردن مرکز، روی جناح شاه فشار می‌آورد.', en: 'White builds pressure on the kingside instead of opening the centre.' } },
    { name: { fa: 'حمله گرندپری', en: 'Grand Prix Attack' }, moves: 'e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6 f5', text: { fa: 'حملهٔ سریع با پیادهٔ f و فیل روی c4.', en: 'A fast attack with the f-pawn and a bishop on c4.' } }
  ],
  traps: [],
  players: { fa: 'این خطوط در سطح باشگاهی بسیار محبوب‌اند چون نیاز به تئوری کمتری دارند.', en: 'These lines are popular at club level because they need less theory.' },
  tips: [
    { fa: 'یک ضد سیسیلی انتخاب کنید و عمیق بروید؛ پراکنده‌کاری ضرر دارد.', en: 'Pick one anti-Sicilian and learn it deeply.' },
    { fa: 'در روسولیمو آماده باشید پیاده‌های دوبل سیاه را هدف بگیرید.', en: 'In the Rossolimo, aim at Black\'s doubled pawns.' },
    { fa: 'در گرندپری از ضدضربهٔ ...d5 غافل نشوید.', en: 'In the Grand Prix, do not forget the ...d5 counter.' }
  ],
  sources: [{ title: 'Sicilian Defence, Alapin Variation - Wikipedia', url: 'https://en.wikipedia.org/wiki/Sicilian_Defence,_Alapin_Variation' }, _S.wiki, _S.cg]
});

LEARN.push({
  id: 'smith-morra-wing', group: 'sicilian', level: 2,
  name: { fa: 'گامبی اسمیت-مورا و گامبی بال', en: 'Smith-Morra Gambit and Wing Gambit' },
  tagline: { fa: 'سفید یک پیاده فدا می‌کند تا پیشرفت سریع و حمله بگیرد.', en: 'White gives up a pawn for rapid development and attacking chances.' },
  style: { fa: 'گامبی، حمله‌ای و تاکتیکی', en: 'Gambit-based, attacking and tactical' },
  moves: 'e4 c5 d4 cxd4 c3',
  intro: [
    { fa: 'در گامبی اسمیت-مورا سفید بعد از d4 پیادهٔ c3 را فدا می‌کند. اگر سیاه آن را بخورد، سفید با فیل‌ها، اسب‌ها و ستون‌های باز فشار می‌آورد.', en: 'In the Smith-Morra White offers the c-pawn after d4. If Black takes, White gets open lines, quick development and pressure.' },
    { fa: 'گامبی بال با b4 شروع می‌شود و پیادهٔ جناح وزیر را فدا می‌کند تا مرکز e4-d4 بزرگ بسازد.', en: 'The Wing Gambit starts with b4, sacrificing a wing pawn to build a big e4-d4 centre.' },
    { fa: 'هر دو برای بازیکنانی هستند که حمله می‌خواهند و تئوری سیسیلی را دور می‌زنند.', en: 'Both suit players who want to attack and avoid mainstream Sicilian theory.' }
  ],
  steps: [
    { moves: 'e4 c5 d4 cxd4 c3', title: { fa: 'پیشنهاد گامبی', en: 'The gambit offer' }, text: { fa: 'سفید پس از d4 و ...cxd4 با c3 پیاده‌ای را پیشنهاد می‌دهد. اگر سیاه بگیرد، سفید با Nxc3 مرکز را باز می‌کند.', en: 'After d4 and ...cxd4, White offers a pawn with c3. If Black takes, White recaptures with Nxc3 and gets open lines.' }, arrows: ['c3d4:y', 'b1c3', 'f1c4:y'], marks: ['c3'] },
    { moves: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1', title: { fa: 'گامبی پذیرفته شده', en: 'Gambit Accepted' }, text: { fa: 'سفید فیل c4، قلعه، Qe2 و Rd1 را آماده می‌کند و روی خانه‌های سفید و ستون d فشار می‌آورد. سیاه باید کاملاً مرتب مهره‌ها را رشد دهد.', en: 'White develops Bc4, castles, and sets up Qe2 and Rd1 to pressure the d-file and light squares. Black must develop neatly.' }, arrows: ['c4f7:y', 'd1d6', 'e2e5'], marks: ['d6'] },
    { moves: 'e4 c5 d4 cxd4 c3 Nf6 e5 Nd5 Nf3 e6 cxd4 d6', title: { fa: 'گامبی رد شده با ...Nf6', en: 'Declined with 3...Nf6' }, text: { fa: 'سیاه به جای خوردن، بازی را به ساختار دیگری می‌برد. سفید بعد از cxd4 مرکز خوبی دارد.', en: 'Black declines and heads for a different structure; after cxd4 White has a strong centre.' }, arrows: ['e5d6:y', 'd5b4'], marks: ['e5'] },
    { moves: 'e4 c5 b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 Bb2 Nc6', title: { fa: 'گامبی بال', en: 'Wing Gambit' }, text: { fa: 'سفید پیادهٔ b را فدا می‌کند تا با a3 فشار بر ستون a و مرکز بگیرد. سیاه با ...d5 مرکز را به چالش می‌کشد.', en: 'White sacrifices the b-pawn to gain tempo on the a-file and in the centre. Black challenges with ...d5.' }, arrows: ['b2e5:y', 'a3b4'], marks: ['b4'] }
  ],
  plans: {
    white: [
      { fa: 'مهره‌ها را سریع رشد دهید: Nc3، Nf3، Bc4 و قلعه‌روی.', en: 'Develop fast: Nc3, Nf3, Bc4 and castle.' },
      { fa: 'رخ‌ها را روی d و e بگذارید و فشار روی ضعف‌های سیاه بیاورید.', en: 'Put rooks on d and e and press on Black\'s weak squares.' },
      { fa: 'اگر سیاه محتاط بازی کند، فداکاری روی e6 یا f7 را آماده کنید.', en: 'If Black plays slowly, look for sacrifices on e6 or f7.' }
    ],
    black: [
      { fa: 'پیاده را ببرید و برگردانید؛ با ...d6 و ...e6 مهره‌ها را محکم کنید.', en: 'Take the pawn, then consolidate with ...d6 and ...e6.' },
      { fa: 'فیل خانه‌سفید را سالم بیرون بیاورید و برای قلعه‌روی سریع آماده شوید.', en: 'Develop the light bishop safely and castle fast.' },
      { fa: 'مرکز را با مبادلهٔ مهره‌های سفید کم‌خطر کنید.', en: 'Trade White\'s active pieces to reduce the pressure.' }
    ]
  },
  variations: [
    { name: { fa: 'اسمیت-مورا پذیرفته', en: 'Smith-Morra Accepted' }, moves: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1', text: { fa: 'سفید برای پیاده رشد سریع و فشار روی d6 دارد.', en: 'White gets quick development and pressure on d6 for the pawn.' } },
    { name: { fa: 'اسمیت-مورا با ...a6', en: 'Accepted with ...a6' }, moves: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nge7 Qe2 Ng6 Rd1 Be7', text: { fa: 'سیاه به جای ...d6 ...e6 بازی می‌کند و جلوی Bb5 را می‌گیرد.', en: 'Black plays ...e6 and ...a6 first, avoiding Bb5 ideas.' } },
    { name: { fa: 'ردشده با ...Nf6', en: 'Declined: 3...Nf6' }, moves: 'e4 c5 d4 cxd4 c3 Nf6 e5 Nd5 Nf3 e6 cxd4 d6', text: { fa: 'سیاه پیاده را نمی‌گیرد و اسب را به d5 می‌برد.', en: 'Black declines and plants the knight on d5.' } },
    { name: { fa: 'ردشده با ...d5', en: 'Declined: 3...d5' }, moves: 'e4 c5 d4 cxd4 c3 d5 exd5 Qxd5 cxd4 Nf6 Nf3 e6', text: { fa: 'سیاه به‌جای گرفتن پیاده مرکز را باز می‌کند.', en: 'Black opens the centre instead of taking the pawn.' } },
    { name: { fa: 'گامبی بال', en: 'Wing Gambit' }, moves: 'e4 c5 b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 Bb2 Nc6', text: { fa: 'سفید b4 را فدا می‌کند و سیاه با ...d5 جواب می‌دهد.', en: 'White sacrifices on b4 and Black answers with ...d5.' } },
    { name: { fa: 'گامبی بال با ...e6', en: 'Wing Gambit with ...e6' }, moves: 'e4 c5 b4 cxb4 a3 e6 axb4 Bxb4 c3 Be7 d4 d5', text: { fa: 'سفید مرکز می‌سازد و سیاه محتاط‌تر بازی می‌کند.', en: 'White builds a centre and Black plays more cautiously.' } },
    { name: { fa: 'گامبی بال: ...bxa3', en: 'Wing Gambit: 3...bxa3' }, moves: 'e4 c5 b4 cxb4 a3 bxa3 Nxa3 d6 Bb2 Nf6', text: { fa: 'سیاه پیاده دوم را هم می‌گیرد و سفید با رشد پاسخ می‌دهد.', en: 'Black takes the second pawn too, and White answers with development.' } }
  ],
  traps: [],
  players: { fa: 'اسمیت-مورا در سطح باشگاهی محبوب است چون سفید با تئوری کم حمله دارد.', en: 'The Smith-Morra is popular at club level because White gets an attack with limited theory.' },
  tips: [
    { fa: 'اگر در گامبی بازی می‌کنید، ایده‌ها را بفهمید نه حرکات را؛ پیاده را گران فروخته‌اید.', en: 'Learn the ideas, not just moves; you are paying a pawn and must get value.' },
    { fa: 'سیاه: به جای خوردن حرکات بی‌دقت، اول رشد دهید و قلعه بروید.', en: 'As Black, develop and castle before grabbing anything else.' },
    { fa: 'همیشه بررسی کنید که ضربهٔ e5 و d5 چه می‌کند.', en: 'Always check the e5 and d5 breaks before moving.' }
  ],
  sources: [{ title: 'Smith-Morra Gambit - Wikipedia', url: 'https://en.wikipedia.org/wiki/Smith%E2%80%93Morra_Gambit' }, _S.wiki, _S.lichess]
});
