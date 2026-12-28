// learn-D.js : semi-open defences (French, Caro-Kann, Scandinavian, Alekhine, Pirc, Modern)
const W = (t, u) => ({ title: t, url: u });
const S_FR = W('French Defence - Wikipedia', 'https://en.wikipedia.org/wiki/French_Defence');
const S_CK = W('Caro-Kann Defence - Wikipedia', 'https://en.wikipedia.org/wiki/Caro%E2%80%93Kann_Defence');
const S_CKB = W('Chess Opening Theory: 1...c6 - Wikibooks', 'https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._e4/1...c6');
const S_SC = W('Scandinavian Defense - Wikipedia', 'https://en.wikipedia.org/wiki/Scandinavian_Defense');
const S_SCB = W('Chess Opening Theory: 1...d5 - Wikibooks', 'https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._e4/1...d5');
const S_AL = W("Alekhine's Defence - Wikipedia", 'https://en.wikipedia.org/wiki/Alekhine%27s_Defence');
const S_PI = W('Pirc Defence - Wikipedia', 'https://en.wikipedia.org/wiki/Pirc_Defence');
const S_PIB = W('Chess Opening Theory: 1...d6 - Wikibooks', 'https://en.wikibooks.org/wiki/Chess_Opening_Theory/1._e4/1...d6');
const S_MO = W('Modern Defense - Wikipedia', 'https://en.wikipedia.org/wiki/Modern_Defense');

LEARN.push({
  id: 'french', group: 'semi', level: 2,
  name: { fa: 'دفاع فرانسوی', en: 'French Defense' },
  tagline: { fa: 'سیاه با e6 و d5 یک زنجیرهٔ پیاده‌ای محکم می‌سازد و بعد به مرکز سفید ضربه می‌زند.', en: 'Black builds a sturdy pawn chain with e6 and d5, then hits back at the white centre.' },
  style: { fa: 'محکم و موضعی', en: 'Solid and strategic' },
  moves: 'e4 e6 d4 d5',
  intro: [
    { fa: 'سیاه با ...e6 و ...d5 مرکز را با پیاده‌ها مهار می‌کند. هزینهٔ این کار فیل خانه‌سفید c8 است که پشت زنجیرهٔ پیاده گیر می‌کند و باید دیرتر وارد بازی شود.', en: 'Black answers with ...e6 and ...d5 and challenges the centre with pawns. The price is the light-squared bishop on c8, which sits behind its own pawn chain and comes out late.' },
    { fa: 'بازی معمولاً حول ضربهٔ ...c5 علیه پیادهٔ d4 سفید می‌چرخد. سفید اغلب فضا یا خط‌های باز را به دست می‌آورد و سیاه ساختار محکم و ضدحمله‌های مرکزی.', en: 'Most games revolve around the break ...c5 against White\'s d4 pawn. White tends to gain space or open lines, while Black gets a robust structure and central counterplay.' },
    { fa: 'این دفاع برای بازیکنانی مناسب است که ساختار پیاده و نقشهٔ بلندمدت را به حملهٔ سریع ترجیح می‌دهند.', en: 'It suits players who prefer pawn structure and long-term plans over quick tactics.' }
  ],
  steps: [
    { moves: 'e4 e6 d4 d5', title: { fa: 'خط عادی', en: 'The basic position' },
      text: { fa: 'هر دو طرف مرکز را گرفته‌اند. پیادهٔ d5 به e4 فشار می‌آورد و سفید باید تصمیم بگیرد که آن را حفظ کند، تعویض کند یا جلو ببرد.', en: 'Both sides hold the centre. The d5 pawn presses on e4 and White must decide whether to defend it, exchange it, or push it forward.' },
      arrows: ['d5e4:r', 'd4d5:b'], marks: ['c8:y', 'e4', 'd4'] },
    { moves: 'e4 e6 d4 d5 e5 c5', title: { fa: 'پیشروی', en: 'Advance Variation' },
      text: { fa: 'سفید با e5 فضا می‌گیرد و پیادهٔ سیاه e6 را قفل می‌کند. سیاه بلافاصله با ...c5 به d4 حمله می‌کند؛ بعداً ...Qb6 و ...Nc6 فشار را زیاد می‌کنند.', en: 'White grabs space with e5 and locks in the e6 pawn. Black immediately attacks d4 with ...c5; later ...Qb6 and ...Nc6 add pressure.' },
      arrows: ['c5d4:r', 'e5f6:b'], marks: ['d4:r', 'c8:y'] },
    { moves: 'e4 e6 d4 d5 Nc3 Bb4', title: { fa: 'وینآور', en: 'Winawer Variation' },
      text: { fa: 'فیل b4 اسب c3 را که از e4 دفاع می‌کند به بند می‌کشد. بازی تیز می‌شود: سفید معمولاً با e5 جلو می‌رود و سیاه با ...c5 و گرفتن اسب، ساختار پیادهٔ سفید را خراب می‌کند.', en: 'The bishop on b4 pins the c3 knight, the guard of e4. Play gets sharp: White usually pushes e5 and Black, with ...c5 and by capturing the knight, damages White\'s pawn structure.' },
      arrows: ['b4c3:r', 'e1e4:y'], marks: ['c3:r', 'e4'] },
    { moves: 'e4 e6 d4 d5 Nd2 c5', title: { fa: 'تاراش', en: 'Tarrasch Variation' },
      text: { fa: 'اسب به d2 می‌رود تا پیاده‌ها دوبل نشوند و پیادهٔ c برای حمایت از d4 آزاد بماند. سیاه با ...c5 فوراً مرکز را به چالش می‌کشد.', en: 'The knight goes to d2, so the c-pawn stays free to support d4 and there is no pin. Black challenges the centre at once with ...c5.' },
      arrows: ['b1d2', 'c5d4:r'], marks: ['d4'] },
    { moves: 'e4 e6 d4 d5 exd5 exd5', title: { fa: 'تعویض', en: 'Exchange Variation' },
      text: { fa: 'ساختار متقارن می‌شود و بازی آرام است. سفید برای برنده شدن باید طرح‌هایی مثل c4 یا حمله به شاه پیدا کند؛ در غیر این صورت نتیجه اغلب تساوی است.', en: 'The structure becomes symmetrical and quiet. White needs a plan such as c4 or a kingside attack to play for a win; otherwise a draw is the usual result.' },
      arrows: ['d1d5:b'], marks: ['d5', 'd4'] },
    { moves: 'e4 e6 d4 d5 Nc3 Nf6 Bg5', title: { fa: 'کلاسیک', en: 'Classical Variation' },
      text: { fa: 'سیاه اسب را به f6 می‌آورد تا e4 را تحت فشار بگذارد. سفید با Bg5 اسب را به بند می‌کشد یا با e5 آن را می‌راند؛ هر دو ساختارهای قابل‌شناسی دارند.', en: 'Black develops the knight to f6 to pressure e4. White can pin it with Bg5 or kick it with e5; both lead to well-known structures.' },
      arrows: ['g5f6:r', 'f6e4:b'], marks: ['f6', 'e4'] }
  ],
  plans: {
    white: [
      { fa: 'با e5 فضا بگیرید و پیاده‌های d4 و c3 را محکم نگه دارید (در خط پیشروی با Nf3 و Bd3).', en: 'Gain space with e5 and keep d4 firmly supported by c3 and pieces (in the Advance, with Nf3 and Bd3).' },
      { fa: 'روی ضعف‌های خانه‌سیاه سیاه، مثل f6 و g7، فشار بیاورید و در صورت امکان f4 را آماده کنید.', en: 'Target the dark squares in Black\'s camp, such as f6 and g7, and prepare f4 when it fits.' },
      { fa: 'اگر سیاه بازی ...c5 و ...f6 را دیر انجام دهد، با ضربهٔ مرکزی c4 یا f4 خط‌ها را باز کنید.', en: 'If Black is slow with ...c5 and ...f6, open lines with a central break such as c4 or f4.' },
      { fa: 'در خط‌های تاراش و کلاسیک، اسب را به f3 بیاورید و پیاده‌های مرکزی را بدون عجله حفظ کنید.', en: 'In the Tarrasch and Classical, bring the knight to f3 and keep the central pawns without hurrying to release tension.' }
    ],
    black: [
      { fa: 'ضربهٔ ...c5 مهم‌ترین طرح است؛ با آن پیادهٔ d4 را زیر فشار بگذارید.', en: 'The break ...c5 is the main plan; use it to put the d4 pawn under pressure.' },
      { fa: 'فیل c8 را فعال کنید: یا با ...b6 و ...Ba6، یا با ...Bd7 و ...Bb5 در ساختارهای مناسب، یا با ...f6 برای باز کردن بازی.', en: 'Activate the c8 bishop: with ...b6 and ...Ba6, or ...Bd7 and ...Bb5 in suitable structures, or by opening the game with ...f6.' },
      { fa: 'در خط پیشروی با ...Qb6 و ...Nc6 روی d4 و b2 فشار بیاورید.', en: 'In the Advance, add pressure on d4 and b2 with ...Qb6 and ...Nc6.' },
      { fa: 'اگر سفید اسب e4 یا d5 را بگیرد، با تعویض‌ها از فضای تنگ خلاص شوید.', en: 'Use exchanges to relieve your cramped position whenever White offers them.' }
    ]
  },
  variations: [
    { name: { fa: 'خط عادی', en: 'Normal' }, moves: 'e4 e6 d4 d5', text: { fa: 'نقطهٔ شروع همهٔ خط‌ها. سفید بین Nc3، Nd2، e5 و exd5 انتخاب می‌کند.', en: 'The starting point of every line. White chooses between Nc3, Nd2, e5 and exd5.' } },
    { name: { fa: 'پیشروی', en: 'Advance' }, moves: 'e4 e6 d4 d5 e5', text: { fa: 'سفید فضا می‌گیرد و سیاه با ...c5 به پایهٔ زنجیر ضربه می‌زند. بازی استراتژیک و پر از طرح‌های روشن است.', en: 'White takes space and Black hits the base of the chain with ...c5. A strategic fight with clear plans for both sides.' } },
    { name: { fa: 'تعویض', en: 'Exchange' }, moves: 'e4 e6 d4 d5 exd5 exd5', text: { fa: 'ساختار متقارن و کم‌ریسک. سفید با c4 می‌تواند برای برد تلاش کند.', en: 'A symmetrical, low-risk structure. White can try c4 to create winning chances.' } },
    { name: { fa: 'تاراش', en: 'Tarrasch' }, moves: 'e4 e6 d4 d5 Nd2', text: { fa: 'از پین وینآور پرهیز می‌کند. سیاه معمولاً با ...c5 یا ...Nf6 جواب می‌دهد.', en: 'Avoids the Winawer pin. Black usually replies with ...c5 or ...Nf6.' } },
    { name: { fa: 'کلاسیک', en: 'Classical' }, moves: 'e4 e6 d4 d5 Nc3 Nf6', text: { fa: 'سیاه اسب را توسعه می‌دهد. سفید بین e5 (استینیتز) و Bg5 انتخاب می‌کند.', en: 'Black develops the knight. White chooses between e5 (Steinitz) and Bg5.' } },
    { name: { fa: 'وینآور', en: 'Winawer' }, moves: 'e4 e6 d4 d5 Nc3 Bb4', text: { fa: 'پین روی c3. سفید معمولاً e5 می‌زند و بازی تیز و ناهمگون می‌شود.', en: 'The pin on c3. White usually plays e5 and the game turns sharp and unbalanced.' } },
    { name: { fa: 'وینآور: پیادهٔ مسموم', en: 'Winawer: Poisoned Pawn' }, moves: 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 cxd4', text: { fa: 'سفید با Qg4 به g7 حمله می‌کند و سیاه پیاده‌ای می‌گیرد. بازی بسیار تیز و پر تئوری است.', en: 'White attacks g7 with Qg4 while Black grabs a pawn on d4. Extremely sharp and theory-heavy.' } },
    { name: { fa: 'روبینشتاین', en: 'Rubinstein' }, moves: 'e4 e6 d4 d5 Nc3 dxe4', text: { fa: 'سیاه مرکز را باز می‌کند و ساختاری امن می‌گیرد. تئوری هنوز برتری کمی برای سفید می‌بیند.', en: 'Black opens the centre for a safe structure. Theory still gives White a slight edge.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع از قدیمی‌ترین دفاع‌های شناخته‌شده در برابر e4 است و نام آن از یک مسابقهٔ مکاتبه‌ای قدیمی به آن رسیده است. امروز در همهٔ سطوح بازی می‌شود.', en: 'It is one of the best-known replies to 1.e4 and is played at every level, from club games to top events.' },
  tips: [
    { fa: 'قبل از هر چیز طرح ...c5 را یاد بگیرید؛ بیشتر بازی سیاه به آن وابسته است.', en: 'Learn the ...c5 break first; most of Black\'s play depends on it.' },
    { fa: 'فیل c8 را فراموش نکنید و برای آن مسیر فعال پیدا کنید.', en: 'Do not forget the c8 bishop; always look for a route to activate it.' },
    { fa: 'سفید با رنگ‌ها آشنا باشد: در خط پیشروی f4 و Nf3 را مرتب کنید و در خط تعویض بدون هدف بازی نکنید.', en: 'As White, know your set-ups: in the Advance, arrange Nf3, c3 and Bd3; in the Exchange, do not drift without a plan.' }
  ],
  sources: [S_FR, S_CK, S_SC]
});

LEARN.push({
  id: 'caro-kann', group: 'semi', level: 1,
  name: { fa: 'دفاع کارو-کان', en: 'Caro-Kann Defense' },
  tagline: { fa: 'بدون گیر افتادن فیل c8، ساختاری سالم و محکم برای سیاه.', en: 'A rock-solid structure where Black\'s light-squared bishop stays free.' },
  style: { fa: 'سالم و محتاط', en: 'Solid and safe' },
  moves: 'e4 c6 d4 d5',
  intro: [
    { fa: 'سیاه با ...c6 خانه را برای ...d5 آماده می‌کند. برخلاف دفاع فرانسوی، فیل c8 پشت پیاده‌ها گیر نمی‌کند و می‌تواند پیش از ...e6 به بیرون زنجیر برود.', en: 'Black prepares ...d5 with ...c6. Unlike the French, the c8 bishop is not locked behind the pawns and can leave the chain before ...e6.' },
    { fa: 'بهای این ایمنی کمی از دست دادن زمان و فضاست: اسب سیاه نمی‌تواند به c6 برود. در عوض ساختار سیاه کم‌نقص می‌ماند.', en: 'The price of that safety is a little time and space: the black knight cannot use c6. In return, Black\'s structure stays healthy.' },
    { fa: 'برای بازیکنانی که بازی روشن و کم‌ریسک می‌خواهند و از اینکه در دام تاکتیکی بیفتند می‌ترسند انتخاب خوبی است.', en: 'A good choice for players who want clear, low-risk positions and fear early tactical accidents.' }
  ],
  steps: [
    { moves: 'e4 c6 d4 d5', title: { fa: 'مرکز با پیاده', en: 'Pawns in the centre' },
      text: { fa: 'سیاه با ...c6 و ...d5 به e4 ضربه می‌زند. پیاده‌ای که d5 را حمایت می‌کند c6 است و فیل c8 هنوز آزاد است.', en: 'Black strikes at e4 with ...c6 and ...d5. The c6 pawn supports d5 and the c8 bishop is still free.' },
      arrows: ['d5e4:r', 'c8f5'], marks: ['c8:y'] },
    { moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5', title: { fa: 'کلاسیک', en: 'Classical Variation' },
      text: { fa: 'پس از تعویض در e4، فیل سیاه قبل از ...e6 به f5 می‌آید. بعد سیاه با ...e6 و ...Nd7 و ...Ngf6 توسعه می‌دهد و با ...c5 بازی می‌کند.', en: 'After the exchange on e4, Black\'s bishop jumps to f5 before ...e6. Black then develops with ...e6, ...Nd7 and ...Ngf6, and may break with ...c5.' },
      arrows: ['c8f5', 'e4g3:b'], marks: ['f5'] },
    { moves: 'e4 c6 d4 d5 e5 Bf5', title: { fa: 'پیشروی', en: 'Advance Variation' },
      text: { fa: 'سفید فضا می‌گیرد، اما سیاه فیل را پیش از بسته شدن زنجیر بیرون می‌آورد. بعد ...e6 و ...c5 به پایهٔ مرکز ضربه می‌زنند.', en: 'White gains space, but Black brings the bishop out before the chain closes. ...e6 and ...c5 then hit the base of the centre.' },
      arrows: ['c8f5', 'c6c5:b'], marks: ['e5:r'] },
    { moves: 'e4 c6 d4 d5 exd5 cxd5', title: { fa: 'تعویض', en: 'Exchange Variation' },
      text: { fa: 'ساختاری متقارن و موضعی. سفید می‌تواند با Bd3 و Nge2 و بازی اقلیت یا با c4 پیش برود.', en: 'A symmetrical, positional structure. White can play Bd3 and Nge2 or the Panov idea c4.' },
      arrows: ['d5c4:y'], marks: ['d5', 'd4'] },
    { moves: 'e4 c6 d4 d5 exd5 cxd5 c4 Nf6', title: { fa: 'حملهٔ پانوف', en: 'Panov Attack' },
      text: { fa: 'سفید با c4 به پیادهٔ d5 فشار می‌آورد. اغلب پیادهٔ ایزولهٔ d4 به وجود می‌آید: سفید مهره‌های فعال و امکان حمله دارد و سیاه هدف‌های ثابت.', en: 'White hits d5 with c4. An isolated d-pawn often appears: White gets active pieces and attacking chances, Black gets a fixed target.' },
      arrows: ['c4d5:r', 'f6d5:b'], marks: ['d5:r'] },
    { moves: 'e4 c6 Nf3 d5 Nc3', title: { fa: 'دو اسب', en: 'Two Knights' },
      text: { fa: 'سفید به‌جای d4 اسب‌ها را توسعه می‌دهد. سیاه معمولاً با ...Bg4 یا ...dxe4 و ...Bf5 بازی را می‌گیرد.', en: 'White develops the knights instead of playing d4 at once. Black normally replies with ...Bg4, or ...dxe4 and ...Bf5.' },
      arrows: ['c8g4', 'd5e4:r'], marks: ['c3', 'f3'] }
  ],
  plans: {
    white: [
      { fa: 'در خط پیشروی از اسب‌ها و c3 و Be3 به‌گونه‌ای استفاده کنید که f4 و Nf3 پشتیبان زنجیر باشند.', en: 'In the Advance, support the chain with c3, Nf3 and Be3, and think about the break f4 when it is safe.' },
      { fa: 'در خط تعویض، با Bd3 و Nge2 یا Nf3 و بازی اقلیت (b4-b5) فشار بدهید.', en: 'In the Exchange, build pressure with Bd3, Nge2 or Nf3 and a minority attack (b4-b5).' },
      { fa: 'در پانوف، پیادهٔ d4 را با فعالیت مهره‌ها جبران کنید و به حملهٔ شاه فکر کنید.', en: 'In the Panov, compensate for the isolated d-pawn with active pieces and look for a kingside attack.' },
      { fa: 'در خط کلاسیک، با Ng3 و Nf3 و تعویض فیل‌ها برتری فضایی کوچک را حفظ کنید.', en: 'In the Classical, keep a small space edge with Ng3, Nf3 and timely bishop trades.' }
    ],
    black: [
      { fa: 'فیل c8 را قبل از ...e6 بیرون بیاورید؛ این ایدهٔ اصلی دفاع است.', en: 'Bring the c8 bishop out before ...e6; this is the core idea of the defence.' },
      { fa: 'ضربهٔ ...c5 برای مقابله با مرکز سفید همیشه مهم است.', en: 'The break ...c5 is the key lever against White\'s centre.' },
      { fa: 'با ...e6، ...Nd7 و ...Ngf6 توسعه‌ای ساده و بدون ضعف بسازید.', en: 'Develop simply and without weaknesses with ...e6, ...Nd7 and ...Ngf6.' },
      { fa: 'اگر سفید پیادهٔ ایزوله بگیرد، آن را مسدود کنید و تعویض‌ها را بخواهید.', en: 'If White gets an isolated pawn, blockade it and welcome exchanges.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی', en: 'Main Line' }, moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4', text: { fa: 'پس از تعویض در e4 اسب سفید به مرکز می‌رسد و سیاه باید توسعهٔ مهره‌ها را آغاز کند.', en: 'After the exchange on e4 the white knight lands in the centre and Black must develop actively.' } },
    { name: { fa: 'کلاسیک', en: 'Classical' }, moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5', text: { fa: 'متداول‌ترین ادامه: فیل f5 و سپس ...e6 و ...Nd7. ساختار محکم و برنامه‌ریزی شده.', en: 'The most common line: bishop to f5, then ...e6 and ...Nd7. A sturdy, well-mapped structure.' } },
    { name: { fa: 'اشتاینیتس', en: 'Steinitz (4...Nd7)' }, moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7', text: { fa: 'سیاه با تعویض اسب‌ها بازی را آسان می‌کند. سفید اغلب با Ng5 یا Nf3 ادامه می‌دهد.', en: 'Black eases development by trading knights. White often continues with Ng5 or Nf3.' } },
    { name: { fa: 'پیشروی', en: 'Advance' }, moves: 'e4 c6 d4 d5 e5', text: { fa: 'سفید فضا می‌گیرد؛ سیاه با ...Bf5 یا ...c5 پاسخ می‌دهد.', en: 'White takes space; Black replies with ...Bf5 or the sharper ...c5.' } },
    { name: { fa: 'تعویض', en: 'Exchange' }, moves: 'e4 c6 d4 d5 exd5 cxd5', text: { fa: 'ساختاری شبیه کارلسباد؛ بازی استراتژیک با کمی برتری برای سفید.', en: 'A Carlsbad-like structure: strategic play with a slight edge for White.' } },
    { name: { fa: 'حملهٔ پانوف', en: 'Panov Attack' }, moves: 'e4 c6 d4 d5 exd5 cxd5 c4', text: { fa: 'سفید به‌دنبال توسعهٔ سریع و پیادهٔ ایزولهٔ d است؛ بازی تیزتر از تعویض آرام.', en: 'White aims for quick development and an isolated d-pawn; sharper than the quiet Exchange.' } },
    { name: { fa: 'دو اسب', en: 'Two Knights' }, moves: 'e4 c6 Nf3 d5 Nc3', text: { fa: 'سفید مرکز را با اسب‌ها آرام می‌گیرد و پیاده d4 را عقب می‌اندازد.', en: 'White develops calmly and delays d4.' } }
  ],
  traps: [
    { name: { fa: 'مات اسب خفه‌شده', en: 'Smothered mate' }, moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#', text: { fa: 'در خط اشتاینیتس اگر سیاه با ...Ngf6 اسب e4 را بگیرد، Nd6 کیش مات است. باید ...e6 یا ...Ndf6 بزنید.', en: 'In the Steinitz line, 5.Qe2 Ngf6?? walks into Nd6 mate. Black must respond with moves like ...e6 or ...Ngf6 only after fixing e4.' } }
  ],
  players: { fa: 'این دفاع در بازی‌های جدی همه‌سطوح دیده می‌شود و به‌خاطر سلامتش مشهور است.', en: 'It appears at all levels of serious play and has a reputation for soundness.' },
  tips: [
    { fa: 'پیش از ...e6 فیل c8 را بیرون بیاورید.', en: 'Bring the c8 bishop out before playing ...e6.' },
    { fa: 'تاکتیک ساده‌ای مثل Qe2 و Nd6# را به خاطر بسپارید.', en: 'Remember the simple pattern Qe2 and Nd6# in the Steinitz line.' },
    { fa: 'ساختار ایزوله و کارلسباد را مطالعه کنید؛ بخش بزرگی از بازی‌ها به آن‌ها می‌رسد.', en: 'Study isolated-pawn and Carlsbad-type structures; many games lead there.' }
  ],
  sources: [S_CK, S_CKB, S_FR]
});

LEARN.push({
  id: 'scandinavian', group: 'semi', level: 1,
  name: { fa: 'دفاع اسکاندیناوی', en: 'Scandinavian Defense' },
  tagline: { fa: 'سیاه همان حرکت دوم مرکز را به چالش می‌کشد و وزیر را زود به میدان می‌آورد.', en: 'Black challenges e4 on move one and brings the queen out early.' },
  style: { fa: 'مستقیم و ساده', en: 'Direct and easy to learn' },
  moves: 'e4 d5 exd5 Qxd5',
  intro: [
    { fa: 'سیاه با ...d5 فوراً به e4 حمله می‌کند. پس از exd5 پیاده را با وزیر پس می‌گیرد یا با اسب. بازی ساده و با طرح روشن است.', en: 'Black strikes at e4 at once with ...d5. After exd5 Black takes back with the queen or the knight. The play is simple and the plans are clear.' },
    { fa: 'عیب اصلی این است که وزیر سیاه زود بیرون می‌آید و سفید می‌تواند با توسعهٔ مهره‌ها به آن ضربه بزند، یعنی زمان از دست می‌رود.', en: 'The main drawback is that Black\'s queen comes out early and White can gain time by developing with threats.' },
    { fa: 'برای کسی که می‌خواهد با کمترین تئوری یک دفاع کاربردی داشته باشد، انتخاب خوبی است.', en: 'A good pick for anyone who wants a practical defence with little theory to memorise.' }
  ],
  steps: [
    { moves: 'e4 d5 exd5 Qxd5', title: { fa: 'خط اصلی', en: 'Main Line' },
      text: { fa: 'سیاه پیاده را با وزیر پس می‌گیرد. وزیر در مرکز فعال است، اما سفید با Nc3 به آن حمله می‌کند.', en: 'Black recaptures with the queen. It is active in the centre, but White will gain a tempo with Nc3.' },
      arrows: ['d5d8:b', 'b1c3:r'], marks: ['d5'] },
    { moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5', title: { fa: 'وزیر به a5', en: 'The queen goes to a5' },
      text: { fa: 'متداول‌ترین عقب‌نشینی. وزیر از a5 روی اسب c3 فشار دارد و سیاه پس از آن با ...c6، ...Nf6 و ...Bf5 به‌سرعت توسعه می‌دهد.', en: 'The most common retreat. From a5 the queen eyes c3 and Black follows with ...c6, ...Nf6 and ...Bf5 for quick development.' },
      arrows: ['d5a5:b', 'a5c3:r'], marks: ['a5'] },
    { moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Nf3 Nf6 Bc4 Bf5 Bd2 e6', title: { fa: 'ساختار شبیه کارو-کان', en: 'A Caro-Kann-like structure' },
      text: { fa: 'فیل c8 بیرون زنجیر آمده و پیاده‌ها روی c6 و e6 ساختار محکمی می‌سازند. سفید فضا و مرکز دارد و سیاه بازی مطمئن.', en: 'The c8 bishop is outside the pawn chain, and pawns on c6 and e6 form a solid structure. White has the centre and space; Black has a safe game.' },
      arrows: ['c4f7:y'], marks: ['c6', 'e6'] },
    { moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6', title: { fa: 'وزیر به d6', en: 'Qd6 (Pytel)' },
      text: { fa: 'وزیر به d6 می‌رود تا بیشتر در مرکز بماند و پس از ...Nf6 و ...c6 توسعه یابد. در سال‌های اخیر محبوب شده است.', en: 'The queen retreats to d6 to stay central, then Black develops with ...Nf6 and ...c6. It has grown in popularity in recent decades.' },
      arrows: ['d5d6:b'], marks: ['d6'] },
    { moves: 'e4 d5 exd5 Nf6', title: { fa: 'اسکاندیناوی مدرن', en: 'Modern Scandinavian' },
      text: { fa: 'سیاه پیاده را بلافاصله پس نمی‌گیرد و با ...Nf6 توسعه می‌دهد تا از به‌هدررفتن زمان وزیر جلوگیری کند. بعد از d4 معمولاً ...Nxd5 یا ...Bg4 می‌آید.', en: 'Black does not recapture straight away and develops ...Nf6, avoiding a queen tempo loss. After d4 Black plays ...Nxd5 or sometimes ...Bg4.' },
      arrows: ['f6d5:b', 'd5d6:y'], marks: ['d5'] }
  ],
  plans: {
    white: [
      { fa: 'سریع با Nc3، d4 و Nf3 توسعه دهید و از حمله به وزیر استفاده کنید.', en: 'Develop fast with Nc3, d4 and Nf3 and use every chance to hit the queen.' },
      { fa: 'در خط مدرن می‌توانید با g3 و Bg2 فشار روی b7 را امتحان کنید.', en: 'Against the modern line you can try g3 and Bg2 to pressure the b7 pawn.' },
      { fa: 'از گرفتن پیادهٔ بی‌دلیل مانند dxc6 پرهیز کنید؛ نتیجه‌اش توسعهٔ سریع سیاه است.', en: 'Avoid greedy captures like dxc6; Black simply gets fast development in return.' }
    ],
    black: [
      { fa: 'وزیر را فقط یک یا دو بار حرکت دهید و سپس سریع Nf6 و Bf5 بازی کنید.', en: 'Move the queen as little as possible, then get Nf6 and Bf5 out quickly.' },
      { fa: 'ساختاری شبیه کارو-کان با ...c6 و ...e6 بسازید.', en: 'Aim for a Caro-Kann-like set-up with ...c6 and ...e6.' },
      { fa: 'فیل c8 را قبل از ...e6 بیرون بیاورید.', en: 'Bring the c8 bishop out before ...e6.' },
      { fa: 'در خط مدرن، پیاده را با اسب پس بگیرید و وزیر را پنهان نگه دارید.', en: 'In the modern line recapture with the knight and keep the queen safe from tempo gains.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی', en: 'Main Line' }, moves: 'e4 d5 exd5 Qxd5', text: { fa: 'سیاه پیاده را با وزیر پس می‌گیرد و سفید با Nc3 اسب را فعال می‌کند.', en: 'Black recaptures with the queen and White gains time with Nc3.' } },
    { name: { fa: 'ملکه به a5', en: 'Qa5' }, moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5', text: { fa: 'ادامهٔ استاندارد؛ سیاه با ...c6 و ...Nf6 سالم می‌ماند.', en: 'The standard line; Black stays healthy with ...c6 and ...Nf6.' } },
    { name: { fa: 'ملکه به d6', en: 'Qd6' }, moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6', text: { fa: 'ادامهٔ کمی مدرن‌تر که وزیر را در مرکز نگه می‌دارد.', en: 'A more modern retreat that keeps the queen central.' } },
    { name: { fa: 'ملکه به d8', en: 'Qd8 (Valencian)' }, moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8', text: { fa: 'قابل‌قبول ولی کمی منفعل؛ سیاه زمان از دست داده است.', en: 'Playable but somewhat passive; Black has lost time.' } },
    { name: { fa: 'اسکاندیناوی مدرن', en: 'Modern' }, moves: 'e4 d5 exd5 Nf6', text: { fa: 'سیاه پیاده را به تأخیر می‌اندازد و بعد با ...Nxd5 آن را پس می‌گیرد.', en: 'Black delays recapturing and takes back with ...Nxd5 afterwards.' } },
    { name: { fa: 'پرتغالی', en: 'Portuguese' }, moves: 'e4 d5 exd5 Nf6 d4 Bg4', text: { fa: 'تیز و پرتحرک؛ سیاه فیل را فوراً توسعه می‌دهد.', en: 'Sharp and lively; Black develops the bishop immediately.' } },
    { name: { fa: 'گامبی اسکاندیناوی', en: 'Scandinavian Gambit' }, moves: 'e4 d5 exd5 Nf6 c4 c6', text: { fa: 'سیاه پیاده را فدا می‌کند تا در برابر c4 پیاده‌ها را تعویض و فعالیت بگیرد.', en: 'Black gambits a pawn to gain activity against White\'s c4.' } }
  ],
  traps: [
    { name: { fa: 'خطای ...Qe5+', en: '3...Qe5+ mistake' }, moves: 'e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2', text: { fa: 'وزیر به e5 می‌رود، اما پس از Be2 سفید توسعه و حمله‌های بیشتری به‌دست می‌آورد و وزیر سیاه هدف است.', en: 'Black checks with the queen, but after Be2 White gains a big development lead and the queen is a target.' } }
  ],
  players: { fa: 'از قدیمی‌ترین دفاع‌های ثبت‌شده است و به خاطر سادگی برای ورودی‌ها محبوب است.', en: 'One of the oldest recorded defences and popular because it is simple to learn.' },
  tips: [
    { fa: 'به یاد داشته باشید: وزیر زود بیرون می‌آید، پس توسعه سریع حیاتی است.', en: 'Remember the queen comes out early, so fast development is vital.' },
    { fa: 'از حرکت‌های وزیر اضافی بپرهیزید.', en: 'Avoid extra queen moves.' },
    { fa: 'برای هر خط یک ساختار مشخص را یاد بگیرید، نه ده‌ها حرکت را.', en: 'Learn one clear structure per line instead of dozens of moves.' }
  ],
  sources: [S_SC, S_SCB, S_CK]
});

LEARN.push({
  id: 'alekhine', group: 'semi', level: 2,
  name: { fa: 'دفاع آلخین', en: "Alekhine's Defense" },
  tagline: { fa: 'اسب به f6 را می‌فرستد تا سفید را وادار به راندن آن و ساختن یک مرکز بزرگ کند که بعد هدف حمله می‌شود.', en: 'Black provokes White to build a big centre, then attacks it.' },
  style: { fa: 'خوداستیلی و ضدحمله‌ای', en: 'Provocative and counter-attacking' },
  moves: 'e4 Nf6 e5 Nd5',
  intro: [
    { fa: 'سیاه با ...Nf6 به پیادهٔ e4 حمله می‌کند. وقتی سفید با e5 اسب را می‌راند، سیاه اسب را به d5 می‌برد و اجازه می‌دهد سفید مرکز بزرگی بسازد.', en: 'Black attacks e4 with ...Nf6. When White drives the knight away with e5, it goes to d5 and Black lets White build a large centre.' },
    { fa: 'ایده این است که پیاده‌های جلو رفتهٔ سفید پایدار نمی‌ماند و هدف حمله می‌شوند، به‌خصوص d4.', en: 'The idea is that the advanced white pawns can become overextended and turn into targets, especially d4.' },
    { fa: 'این دفاع برای بازیکنانی که ضدحمله و موقعیت‌های نابرابر دوست دارند مناسب است.', en: 'It suits players who enjoy counter-attacking, unbalanced positions.' }
  ],
  steps: [
    { moves: 'e4 Nf6 e5 Nd5', title: { fa: 'اسب به d5', en: 'Knight to d5' },
      text: { fa: 'سفید پیاده‌اش را جلو برده و اسب سیاه در مرکز است. سفید می‌تواند با c4 اسب را براند و فضای بیشتری بگیرد.', en: 'White has pushed the pawn and the black knight sits in the centre. White can kick it again with c4 and gain more space.' },
      arrows: ['f6d5', 'c2c4:r'], marks: ['e5:r'] },
    { moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3', title: { fa: 'خط مدرن', en: 'Modern Variation' },
      text: { fa: 'متداول‌ترین ادامه. سفید با Nf3 از e5 دفاع می‌کند و سیاه با ...Bg4، ...g6 یا ...c6 به مرکز ضربه می‌زند.', en: 'The most common line. White defends e5 with Nf3 while Black hits the centre with ...Bg4, ...g6 or ...c6.' },
      arrows: ['d6e5:r', 'c8g4:b'], marks: ['e5'] },
    { moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4', title: { fa: 'حملهٔ چهار پیاده', en: 'Four Pawns Attack' },
      text: { fa: 'سفید چهار پیاده در مرکز و جناح دارد: e5، d4، c4 و f4. این بزرگ‌ترین مرکز ممکن است و سیاه باید سریع به آن ضربه بزند.', en: 'White has four pawns forward: e5, d4, c4 and f4. This is the biggest centre possible, and Black must hit it fast.' },
      arrows: ['d6e5:r', 'c7c5:b'], marks: ['e5', 'd4', 'c4', 'f4'] },
    { moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 exd6', title: { fa: 'تعویض', en: 'Exchange Variation' },
      text: { fa: 'سفید مرکز را ساده می‌کند. سیاه با ...exd6 ساختاری سالم می‌گیرد و با ...cxd6 می‌تواند به d4 و c4 فشار بیاورد.', en: 'White simplifies the centre. Black recaptures with ...exd6 for a solid structure or ...cxd6 to pressure d4 and c4.' },
      arrows: ['b6c4:r'], marks: ['d6'] },
    { moves: 'e4 Nf6 e5 Nd5 c4 Nb6 c5 Nd5', title: { fa: 'حملهٔ دو پیاده', en: 'Two Pawns Attack' },
      text: { fa: 'سفید با c5 فضا می‌گیرد و پیاده‌ای را می‌راند. اما خانهٔ d5 برای اسب سیاه آزاد می‌شود و ضعف‌های d5 ایجاد می‌شود.', en: 'White gains space with c5 and attacks the knight. But the d5 square is free again for the black knight and White\'s pawns become targets.' },
      arrows: ['b6d5', 'c5b6:y'], marks: ['d5'] },
    { moves: 'e4 Nf6 Nc3 d5 e5 Nfd7', title: { fa: 'خط دو اسب', en: 'Two Knights' },
      text: { fa: 'سفید با Nc3 توسعه می‌دهد و سیاه می‌تواند ...Nxc3 را هم انجام دهد. در بعضی ادامه‌ها سفید پیاده‌های دوبل را برای توسعه می‌پذیرد.', en: 'White develops with Nc3 and Black may later trade on c3. In some lines White accepts doubled pawns for development.' },
      arrows: ['f6d7'], marks: ['c3'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز را با d4 و c4 یا Nf3 و Be2 با دقت حفظ کنید.', en: 'Keep the centre intact with d4, c4 or Nf3 and Be2.' },
      { fa: 'از سرعت توسعه استفاده کنید؛ در خط چهار پیاده همه‌چیز به سرعت بستگی دارد.', en: 'Use your lead in space and development; in the Four Pawns, speed is everything.' },
      { fa: 'اگر سیاه ...dxe5 بزند، آمادهٔ باز کردن خط‌ها باشید.', en: 'If Black plays ...dxe5, be ready to open lines.' }
    ],
    black: [
      { fa: 'به پیادهٔ d4 فشار بیاورید: ...c5، ...Nc6 و ...Bg4 در خط‌های مدرن.', en: 'Pressure d4 with ...c5, ...Nc6 and ...Bg4 in the modern lines.' },
      { fa: 'فیل سیاه را با ...g6 و ...Bg7 یا ...Bg4 فعال کنید.', en: 'Activate the bishops, with ...g6 and ...Bg7 or ...Bg4.' },
      { fa: 'از زیاده‌روی سفید برای حمله به پیاده‌های مرکزی بهره ببرید.', en: 'Exploit White\'s over-extension by attacking the pawn centre.' },
      { fa: 'مواظب باشید با اسب‌های زیادی حرکت نکنید و ضعف ایجاد نکنید.', en: 'Do not waste too many tempi with the same knight.' }
    ]
  },
  variations: [
    { name: { fa: 'خط مدرن', en: 'Modern' }, moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3', text: { fa: 'خط اصلی. سیاه بین ...Bg4، ...g6، ...dxe5 و ...c6 انتخاب می‌کند.', en: 'The main line. Black chooses between ...Bg4, ...g6, ...dxe5 and ...c6.' } },
    { name: { fa: 'مدرن: ...Bg4', en: 'Modern: 4...Bg4' }, moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4', text: { fa: 'فیل با پین اسب f3 فشار می‌آورد و سفید با Be2 جواب می‌دهد.', en: 'The bishop pins the f3 knight; White often answers with Be2.' } },
    { name: { fa: 'مدرن: ...c6', en: 'Modern: 4...c6' }, moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 c6', text: { fa: 'یک ادامه‌ی محکم که مرکز سفید را پایدار نگه می‌دارد.', en: 'A solid setup that keeps White\'s centre in check.' } },
    { name: { fa: 'حملهٔ چهار پیاده', en: 'Four Pawns Attack' }, moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4', text: { fa: 'تیز‌ترین ادامه برای سفید؛ سیاه باید سریع ضدحمله کند.', en: 'White\'s most ambitious try; Black must counter-attack quickly.' } },
    { name: { fa: 'تعویض', en: 'Exchange' }, moves: 'e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6', text: { fa: 'سیاه با exd6 یا cxd6 باز می‌گیرد.', en: 'Black recaptures with exd6 or cxd6.' } },
    { name: { fa: 'بالوگ', en: 'Balogh' }, moves: 'e4 Nf6 e5 Nd5 d4 d6 Bc4', text: { fa: 'فیل سفید به f7 اشاره می‌کند. سیاه باید ...Nb6 را بلافاصله زد.', en: 'The white bishop eyes f7. Black should react at once with ...Nb6.' } },
    { name: { fa: 'حملهٔ دو پیاده', en: 'Two Pawns Attack' }, moves: 'e4 Nf6 e5 Nd5 c4 Nb6 c5', text: { fa: 'سفید فضا می‌گیرد و اسب سیاه به d5 برمی‌گردد.', en: 'White gains space, and Black\'s knight returns to d5.' } },
    { name: { fa: 'دو اسب', en: 'Two Knights' }, moves: 'e4 Nf6 e5 Nd5 Nc3', text: { fa: 'سفید با Nc3 به اسب d5 فشار می‌آورد.', en: 'White uses Nc3 to pressure the knight on d5.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع به نام یکی از قهرمانان جهان مشهور شده و امروزه کمتر دیده می‌شود، اما همچنان سلاحی غیرمنتظره است.', en: 'It is named after a world champion and is rarer today, but remains a surprising weapon.' },
  tips: [
    { fa: 'سفید می‌تواند از زیاده‌روی سیاه جلوگیری کند؛ با دقت و بدون شتاب جلو بروید.', en: 'As Black, stay patient; do not rush your counterplay.' },
    { fa: 'خط‌های تیز را مثل چهار پیاده به خوبی بشناسید.', en: 'Know the sharp lines like the Four Pawns well.' },
    { fa: 'اسب را بی‌دلیل چند بار حرکت ندهید.', en: 'Do not move the same knight again and again without reason.' }
  ],
  sources: [S_AL, S_PI, S_MO]
});

LEARN.push({
  id: 'pirc', group: 'semi', level: 2,
  name: { fa: 'دفاع پیرچ', en: 'Pirc Defense' },
  tagline: { fa: 'سیاه به سفید اجازه می‌دهد مرکز را بگیرد و بعد با فیل فیانکتو آن را از کناره‌ها تهدید می‌کند.', en: 'Black lets White take the centre, then attacks it from the flanks with a fianchettoed bishop.' },
  style: { fa: 'انعطاف‌پذیر و ضدحمله‌ای', en: 'Flexible and counter-attacking' },
  moves: 'e4 d6 d4 Nf6 Nc3 g6',
  intro: [
    { fa: 'در این دفاع سیاه پیاده‌های مرکزی را اجازه می‌دهد و با ...g6 و ...Bg7 به مرکز فشار می‌آورد. بعداً با ...c5 یا ...e5 ضربه می‌زند.', en: 'Black allows White the pawn centre and presses on it with ...g6 and ...Bg7, striking later with ...c5 or ...e5.' },
    { fa: 'این دفاع انعطاف‌پذیر است و به ساختارهای هندی شاه و اژدها شباهت دارد. بعضی منتقدان آن را کمی منفعل می‌دانند.', en: 'The set-up is flexible and resembles the King\'s Indian and Dragon structures. Some critics call it a little passive.' },
    { fa: 'برای بازیکنانی مناسب است که ضدحمله را به برتری فضایی ترجیح می‌دهند.', en: 'It fits players who prefer counter-attack over space.' }
  ],
  steps: [
    { moves: 'e4 d6 d4 Nf6 Nc3 g6', title: { fa: 'ساختار پایه', en: 'The basic set-up' },
      text: { fa: 'سفید سه پیادهٔ مرکزی و فضا دارد. سیاه با g6 و Bg7 آماده می‌شود تا به d4 و e5 ضربه بزند.', en: 'White has the centre and space. Black prepares ...Bg7 and later ...c5 or ...e5 against it.' },
      arrows: ['f8g7'], marks: ['g7', 'e4', 'd4'] },
    { moves: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3', title: { fa: 'حملهٔ اتریشی', en: 'Austrian Attack' },
      text: { fa: 'ambitious‌ترین انتخاب: f4 مرکز را تقویت می‌کند و e5 را تهدید می‌کند. سیاه معمولاً قلعه می‌رود و با ...c5 جواب می‌دهد.', en: 'White\'s most ambitious choice: f4 strengthens the centre and threatens e5. Black usually castles and strikes back with ...c5.' },
      arrows: ['f4f5:r', 'e4e5:y'], marks: ['e5', 'f4'] },
    { moves: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O', title: { fa: 'سیستم کلاسیک', en: 'Classical System' },
      text: { fa: 'ساختاری جمع‌وجور و ایمن. اغلب شبیه اژدهای سیسیلی می‌شود، اما سیاه بعداً با ...c5 یا ...Nc6 بازی می‌کند.', en: 'A compact, safe set-up. It can resemble a Sicilian Dragon structure; Black later plays ...c5 or ...Nc6.' },
      arrows: ['e2e3:b'], marks: ['e4'] },
    { moves: 'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2', title: { fa: 'حملهٔ ۱۵۰', en: '150 Attack' },
      text: { fa: 'سفید Be3 و Qd2 را برای حمله با h4-h5 آماده می‌کند. سادگی مهره‌ها آن را برای سفید محبوب کرده است.', en: 'White prepares Be3, Qd2 and a kingside attack with h4-h5. Its simplicity makes it easy for White.' },
      arrows: ['d2h6:r'], marks: ['h6'] },
    { moves: 'e4 d6 d4 Nf6 Nc3 g6 Bg5', title: { fa: 'بایرن', en: 'Byrne Variation' },
      text: { fa: 'فیل به g5 می‌رود تا اسب f6 را تحت فشار بگیرد.', en: 'The bishop goes to g5 to pressure the f6 knight.' },
      arrows: ['g5f6:r'], marks: ['f6'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز را حفظ کنید و در صورت امکان e5 بزنید.', en: 'Hold the centre and push e5 when it is safe.' },
      { fa: 'در حملهٔ اتریشی، با Nf3 و Bd3 پیش بروید و آمادهٔ e5 باشید.', en: 'In the Austrian, develop Nf3 and Bd3 and be ready to play e5.' },
      { fa: 'در سیستم ۱۵۰ با Qd2 و h4 به شاه حمله کنید.', en: 'In the 150 Attack, go after the king with Qd2 and h4.' }
    ],
    black: [
      { fa: 'فیانکتو شاه را کامل کنید و قلعه بروید.', en: 'Complete the kingside fianchetto and castle.' },
      { fa: 'با ...c5 یا ...e5 مرکز سفید را به چالش بکشید.', en: 'Challenge White\'s centre with ...c5 or ...e5.' },
      { fa: 'برای پیشروی e5 سفید آماده باشید و اسب را به g4 یا d7 ببرید.', en: 'Be ready for e5 and have squares like g4 or d7 for the knight.' },
      { fa: 'از فیل g7 برای فشار بر d4 و b2 استفاده کنید.', en: 'Use the g7 bishop to pressure d4 and b2.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی', en: 'Main set-up' }, moves: 'e4 d6 d4 Nf6 Nc3 g6', text: { fa: 'ساختار پایه که سفید در آن یکی از سیستم‌های زیر را انتخاب می‌کند.', en: 'The base set-up from which White picks a system.' } },
    { name: { fa: 'حملهٔ اتریشی', en: 'Austrian Attack' }, moves: 'e4 d6 d4 Nf6 Nc3 g6 f4', text: { fa: 'سفید جاه‌طلبانه مرکز می‌گیرد و می‌خواهد e5 بزند.', en: 'White takes the centre ambitiously and aims for e5.' } },
    { name: { fa: 'حملهٔ اتریشی: خط تیز', en: 'Austrian: sharp line' }, moves: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 Bb5+ Bd7 e5 Ng4 e6', text: { fa: 'بازی تند و پرتاکتیک است و می‌تواند به تساوی با کیش دائم برسد.', en: 'Very sharp tactical play that can end in perpetual check.' } },
    { name: { fa: 'سیستم کلاسیک', en: 'Classical' }, moves: 'e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O', text: { fa: 'سفید ساختاری ایمن و پایدار می‌سازد.', en: 'White builds a safe and stable set-up.' } },
    { name: { fa: 'حملهٔ ۱۵۰', en: '150 Attack' }, moves: 'e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2', text: { fa: 'برنامهٔ ساده و موثر برای حمله به شاه.', en: 'A simple and effective plan for a kingside attack.' } },
    { name: { fa: 'بایرن', en: 'Byrne' }, moves: 'e4 d6 d4 Nf6 Nc3 g6 Bg5', text: { fa: 'فشار روی f6 قبل از اینکه سیاه بتواند راحت توسعه دهد.', en: 'Pressure on f6 before Black can develop comfortably.' } },
    { name: { fa: 'خولموف', en: 'Kholmov' }, moves: 'e4 d6 d4 Nf6 Nc3 g6 Bc4', text: { fa: 'فیل به f7 اشاره می‌کند و بازی تیزتر می‌شود.', en: 'The bishop eyes f7 and the play gets sharper.' } },
    { name: { fa: 'چک/پریبیل', en: 'Czech (...c6)' }, moves: 'e4 d6 d4 Nf6 Nc3 c6', text: { fa: 'سیاه ...c6 را به جای ...g6 می‌زند و اغلب به همان ساختارها منتقل می‌شود.', en: 'Black plays ...c6 first; the game often transposes back into Pirc-type structures.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع نام یک استاد اسلوونیایی را دارد و برخی اساتید سطح بالا آن را برای ضدحمله به کار برده‌اند.', en: 'The defence is named after a Slovenian master and has served as a counter-attacking weapon.' },
  tips: [
    { fa: 'اسب و فیل را متناسب با ساختار سفید توسعه دهید.', en: 'Develop pieces in line with White\'s structure.' },
    { fa: 'ضربهٔ ...c5 یا ...e5 را در لحظهٔ مناسب بزنید.', en: 'Time your ...c5 or ...e5 break carefully.' },
    { fa: 'خط اتریشی را خوب مطالعه کنید زیرا تیز است.', en: 'Study the Austrian well because it is sharp.' }
  ],
  sources: [S_PI, S_PIB, S_MO]
});

LEARN.push({
  id: 'modern', group: 'semi', level: 2,
  name: { fa: 'دفاع مدرن', en: 'Modern Defense' },
  tagline: { fa: 'سیاه فیل را فیانکتو می‌کند و بعداً تصمیم می‌گیرد اسب‌ها را کجا ببرد.', en: 'Black fianchettoes first and decides on the rest of the set-up later.' },
  style: { fa: 'انعطاف‌پذیر و غیرمعمول', en: 'Flexible and unconventional' },
  moves: 'e4 g6 d4 Bg7',
  intro: [
    { fa: 'سیاه به سفید اجازه می‌دهد مرکز را بسازد و با فیل g7 از دور به آن فشار می‌آورد. سیاه هنوز تعهدی برای اسب g8 ندارد.', en: 'Black lets White occupy the centre and pressures it from a distance with the g7 bishop. The g8 knight is not yet committed.' },
    { fa: 'این انعطاف‌پذیری می‌تواند به پیرچ، سیسیلی یا ساختارهای هندی شاه منتقل شود.', en: 'The flexibility allows transpositions into the Pirc, Sicilian or King\'s Indian structures.' },
    { fa: 'برای بازیکنانی که از تئوری سنگین فرار می‌کنند و بازی غیرمنتظره می‌خواهند مناسب است.', en: 'Good for players who want less theory and a surprising game.' }
  ],
  steps: [
    { moves: 'e4 g6 d4 Bg7', title: { fa: 'فیانکتو', en: 'The fianchetto' },
      text: { fa: 'فیل g7 از سمت دور روی d4 و b2 فشار دارد. سیاه هنوز اسب را توسعه نداده است.', en: 'The g7 bishop looks along the long diagonal at d4 and b2. Black has not yet developed the knight.' },
      arrows: ['g7d4:r', 'g7b2:y'], marks: ['g7'] },
    { moves: 'e4 g6 d4 Bg7 Nc3 d6 f4 c6 Nf3 Bg4', title: { fa: 'خط اصلی با f4', en: 'Main line with f4' },
      text: { fa: 'سفید مرکز بزرگ سه‌پیاده‌ای می‌سازد و سیاه با ...c6 و ...Bg4 آن را زیر فشار می‌گذارد.', en: 'White builds a broad centre and Black pressures it with ...c6 and ...Bg4.' },
      arrows: ['c8g4:b', 'c6d5:y'], marks: ['f4', 'e4', 'd4'] },
    { moves: 'e4 g6 d4 Nf6 e5 Nh5', title: { fa: 'دفاع نروژی', en: 'Norwegian Defence' },
      text: { fa: 'پس از e5 اسب به h5 می‌رود تا جای خود را در جناح پیدا کند. بازی گامبی‌گونه و تیز است.', en: 'After e5 the knight reroutes to h5. A sharp, gambit-like line.' },
      arrows: ['f6h5'], marks: ['h5'] },
    { moves: 'e4 g6 Bc4 Bg7 Qf3', title: { fa: 'ام‌بی', en: "Monkey's Bum" },
      text: { fa: 'سفید به f7 حمله می‌کند و خطر مات ساده را به وجود می‌آورد. پیاده‌ای را دست‌کم موقتا فدا می‌کند.', en: 'White targets f7 and creates simple mate threats, sacrificing the d4 pawn temporarily.' },
      arrows: ['c4f7:r', 'f3f7:r'], marks: ['f7:r'] },
    { moves: 'e4 g6 d4 Bg7 c4 d6 Nc3', title: { fa: 'سیستم آورباخ', en: 'Averbakh System' },
      text: { fa: 'سفید با c4 و Nc3 مرکز را فضا‌دار می‌کند و بازی به هندی شاه شبیه می‌شود.', en: 'White expands with c4 and Nc3, and the game resembles a King\'s Indian.' },
      arrows: ['c4c5:y'], marks: ['c4'] }
  ],
  plans: {
    white: [
      { fa: 'مرکز را بسازید و برای هجوم ...c5 یا ...e5 آماده باشید.', en: 'Build the centre and prepare for ...c5 or ...e5.' },
      { fa: 'با f4 و Nf3 یا Be3 و Qd2 فضا بگیرید.', en: 'Gain space with f4 and Nf3 or Be3 and Qd2.' },
      { fa: 'اگر سیاه دیر توسعه دهد، با Bc4 و Qf3 به f7 فشار بیاورید.', en: 'If Black is slow, pressure f7 with Bc4 and Qf3.' }
    ],
    black: [
      { fa: 'با ...d6، ...Nf6 و قلعه رفتن ساختاری محکم بسازید.', en: 'Build a solid set-up with ...d6, ...Nf6 and castling.' },
      { fa: 'روی مرکز ضربه بزنید: ...c5 یا ...e5.', en: 'Strike at the centre with ...c5 or ...e5.' },
      { fa: 'از فیل g7 استفاده کنید و d4 را زیر فشار بگیرید.', en: 'Use the g7 bishop and pressure d4.' },
      { fa: 'مراقب f7 باشید.', en: 'Watch out for f7.' }
    ]
  },
  variations: [
    { name: { fa: 'خط اصلی', en: 'Main line' }, moves: 'e4 g6 d4 Bg7 Nc3 d6 f4 c6 Nf3 Bg4', text: { fa: 'پیرچ‌مانند؛ سیاه ...Nf6 را دیر می‌زند.', en: 'Pirc-like; Black delays ...Nf6.' } },
    { name: { fa: 'دفاع نروژی', en: 'Norwegian' }, moves: 'e4 g6 d4 Nf6 e5 Nh5', text: { fa: 'اسب به h5 می‌رود تا جناح را فعال کند.', en: 'The knight goes to h5 to activate the flank.' } },
    { name: { fa: 'ام‌بی', en: "Monkey's Bum" }, moves: 'e4 g6 Bc4 Bg7 Qf3', text: { fa: 'تلاش سفید برای مات سریع در f7.', en: 'White tries for a quick attack on f7.' } },
    { name: { fa: 'آورباخ', en: 'Averbakh' }, moves: 'e4 g6 d4 Bg7 c4 d6 Nc3', text: { fa: 'شبیه هندی شاه.', en: 'Resembles a King\'s Indian.' } },
    { name: { fa: 'حمله به فیل', en: 'Bishop Attack' }, moves: 'e4 g6 d4 Bg7 Bc4', text: { fa: 'فیل سفید فوراً به f7 اشاره می‌کند.', en: 'The bishop eyes f7 immediately.' } },
    { name: { fa: 'حمله سه پیاده', en: 'Three Pawns Attack' }, moves: 'e4 g6 d4 Bg7 f4', text: { fa: 'سفید مرکز بزرگ می‌سازد.', en: 'White builds a very broad centre.' } }
  ],
  traps: [],
  players: { fa: 'این دفاع بخشی از خانوادهٔ سیاه‌های فیانکتو است و در همهٔ سطوح بازی می‌شود.', en: 'It belongs to the family of fianchetto defences and is played at all levels.' },
  tips: [
    { fa: 'ترتیب حرکت را دقیق بدانید.', en: 'Know your move orders.' },
    { fa: 'مراقب Bc4 و Qf3 باشید.', en: 'Watch out for Bc4 and Qf3.' },
    { fa: 'برای ضربهٔ مرکزی آماده باشید.', en: 'Be ready for a central strike.' }
  ],
  sources: [S_MO, S_PI, S_PIB]
});
