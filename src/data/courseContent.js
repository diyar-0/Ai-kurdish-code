export const HTML_FOUNDATION = {
  overview: 'HTML (HyperText Markup Language) زمانی نیشانەگذارییە کە پێکهاتە و مانای ناوەڕۆکی وێبگە دیاری دەکات. HTML زمانێکی پرۆگرامسازی نییە؛ تاگەکان بەکاردێنێت بۆ ناساندنی سەردێڕ، دەق، وێنە، بەستەر، فۆرم و بەشەکانی پەڕە.',
  structure: `<!doctype html>
<html lang="ckb" dir="rtl">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>یەکەم پەڕە</title>
  </head>
  <body>
    <h1>سڵاو جیهان!</h1>
    <p>ئەمە یەکەم پەڕەی HTML ـمە.</p>
  </body>
</html>`,
  fundamentals: [
    ['تاگ', 'بە نیشانەی < و > دەست پێدەکات؛ زۆربەی تاگەکان تاگی کردنەوە و داخستنەوەیان هەیە، وەک <p>دەق</p>.'],
    ['ئەلیمانت', 'تاگی کردنەوە، ناوەڕۆک و تاگی داخستنەوە پێکەوە ئەلیمانتێک دروست دەکەن.'],
    ['Attribute', 'زانیاری زیادەیە بۆ تاگ؛ لە ناو تاگی کردنەوەدا دێت، وەک href لە <a href="...">.'],
    ['تاگی بێ داخستنەوە', 'هەندێک تاگ ناوەڕۆکیان نییە و تاگی داخستنەوەیان نییە؛ وەک <img>، <br> و <input>.'],
    ['نیشانەکردنی دروست', 'تاگەکان بە ڕیزێکی دروست دابخە؛ <strong><em>دەق</em></strong> دروستە، بەڵام تێکەڵکردنی تاگەکان هەڵەیە.'],
    ['Semantic HTML', 'تاگی مانادار وەک <header> و <main> بەکاربهێنە بۆ ئەوەی براوزەر، خوێنەری شاشە و گەڕان مانای بەشەکان تێبگەن.'],
    ['Accessibility', 'وێنەکان alt ـی ڕوون هەبێت، فۆرمەکان label ـیان هەبێت، و سەردێڕەکان بە ڕیز بەکاربهێنرێن.'],
  ],
  examples: [
    { title: 'پەڕەی سادە', description: 'سەردێڕ و پارەگراف دوو تاگی بنەڕەتین بۆ پیشاندانی ناوەڕۆکی نووسراو.', code: '<h1>فێرگەی کۆد</h1>\n<p>بەخێربێیت بۆ وانەی HTML.</p>' },
    { title: 'بەستەر و وێنە', description: 'تاگی a بە href بەستەر دروست دەکات؛ img وێنە لە ڕاستەوخۆی بەستەرێکی وێنە پیشان دەدات و alt واتای وێنە بۆ خوێنەری شاشە دەنووسێت.', code: '<a href="https://example.com">سەردانی وێبسایت</a>\n<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80" alt="وێنەی سروشت" style="width:100%;max-width:360px;border-radius:12px">' },
    { title: 'لیست', description: 'ul لیستی خاڵ‌دار دروست دەکات و هەر li دانەیەکی ناو لیستەکەیە.', code: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>' },
    { title: 'فۆرم', description: 'form کۆنتەینەری داتاگرتنە؛ label بە input ـەکە پەیوەستە و button دەتوانێت فۆرمەکە بنێرێت.', code: `<form class="demo-form">
  <h2>زانیاریی کەسی</h2>
  <label for="name">ناو<input id="name" name="name" placeholder="ناو بنووسە" required></label>
  <button type="button" onclick="document.querySelector('#form-result').textContent='داتا وەرگیرا'">ناردن</button>
</form>
<p id="form-result" role="status"></p>` },
  ],
};

const tag = (name, description) => ({ name, description });

export const HTML_TAG_GROUPS = [
  {
    name: 'پێکهاتەی پەڕە',
    tags: [
      tag('html', 'ڕەگی هەموو پەڕەی HTML ـە؛ lang زمان و dir ئاراستەی نووسین دیاری دەکەن.'),
      tag('head', 'زانیارییەکانی پەڕە بۆ براوزەر لەخۆدەگرێت، وەک title و meta.'),
      tag('title', 'ناوی پەڕەکەیە کە لە تابی براوزەر پیشان دەدرێت.'),
      tag('base', 'URL ـی بنەڕەتی بۆ هەموو بەستەر و سەرچاوە ناڕەهاکانی پەڕە دیاری دەکات؛ تەنها یەک جار و لە head بەکاریبهێنە.'),
      tag('body', 'هەموو ناوەڕۆکی بینراوی پەڕەکە لەخۆدەگرێت.'),
      tag('header', 'سەری پەڕە یان سەری بەشێک؛ زۆرجار ناونیشان و ناڤیگەیشن تێدایە.'),
      tag('nav', 'بەشی بەستەرەکانی گەڕان و ناڤیگەیشن.'),
      tag('main', 'ناوەڕۆکی سەرەکی و تایبەتی ئەو پەڕەیە؛ لە پەڕەیەکدا یەک main بەکاربهێنە.'),
      tag('section', 'بەشێکی بابەت‌دار کە زۆرجار سەردێڕێکی هەیە.'),
      tag('article', 'ناوەڕۆکێکی سەربەخۆ وەک بابەتی هەواڵ یان پۆست.'),
      tag('aside', 'ناوەڕۆکی لاوەکی وەک تێبینی یان بەستەری پەیوەندیدار.'),
      tag('footer', 'کۆتایی پەڕە یان بەش؛ زانیاریی خاوەن، پەیوەندی یان مافەکان.'),
      tag('address', 'زانیاریی پەیوەندیی نووسەر یان خاوەنی نزیکترین ناوەڕۆک.'),
      tag('h1', 'سەردێڕی سەرەکی؛ بۆ هەر پەڕەیەک بە شێوەیەکی مانادار بەکاریبهێنە.'),
      tag('h2', 'سەردێڕی ئاستی دوو؛ بۆ سەرەبابەتەکانی ناوەڕۆک.'),
      tag('h3', 'سەردێڕی ئاستی سێ بۆ ژێربەشەکان.'),
      tag('h4', 'سەردێڕی ئاستی چوار.'),
      tag('h5', 'سەردێڕی ئاستی پێنج.'),
      tag('h6', 'سەردێڕی ئاستی شەش؛ بچووکترین ئاستی سەردێڕ.'),
      tag('hgroup', 'سەردێڕێک و ژێرناونیشانێک وەک یەک گرووپی سەردێڕ دەناسێنێت.'),
      tag('search', 'بەشی ناوەڕۆکی پەیوەست بە گەڕان یان فلتەرکردن.'),
      tag('div', 'کۆنتەینەرێکی بێ مانای تایبەت؛ بۆ گرووپکردنی ناوەڕۆک و ستایل بەکاریبهێنە.'),
    ],
  },
  {
    name: 'دەق و نیشانەکردن',
    tags: [
      tag('p', 'پارەگرافێکی دەق.'),
      tag('br', 'هێڵێکی نوێ دروست دەکات؛ بۆ دابەشکردنی پارەگراف بەکاری مەهێنە.'),
      tag('hr', 'گۆڕانی بابەت یان هێڵی جیاکەرەوە پیشان دەدات.'),
      tag('strong', 'گرنگییەکی بەهێز بۆ دەق دەگەیەنێت.'),
      tag('em', 'جەختکردنەوەی وشە یان دەق پیشان دەدات.'),
      tag('b', 'بۆ ڕاکێشانی سەرنجە، بەبێ زیادکردنی گرنگیی مانایی.'),
      tag('i', 'دەقی جیاواز وەک زاراوە یان وشەی بیانی نیشان دەدات.'),
      tag('u', 'دەقی نیشان‌کراو یان ناوێکی تایبەت دیاری دەکات.'),
      tag('s', 'زانیارییەک نیشان دەدات کە چیتر دروست نییە یان پەیوەندیدار نییە.'),
      tag('small', 'تێبینی، یاسا یان دەقی لاوەکی بە قەبارەی بچووکتر.'),
      tag('mark', 'دەقی پەیوەندیدار یان گەڕان‌دۆزراو نیشان دەدات.'),
      tag('del', 'دەقی سڕاوە نیشان دەدات؛ دەتوانێت datetime هەبێت.'),
      tag('ins', 'دەقی زیادکراو نیشان دەدات.'),
      tag('sub', 'دەقی ژێرنووس، وەک H₂O.'),
      tag('sup', 'دەقی سەرنووس، وەک x².'),
      tag('abbr', 'کورتکراوەی وشەیەکە؛ title دەتوانێت واتاکەی بنووسێت.'),
      tag('dfn', 'زاراوەیەک کە لە ناو ئەو بابەتەدا پێناسە دەکرێت.'),
      tag('cite', 'ناوی سەرچاوە یان بەرهەمێکی هونەری.'),
      tag('q', 'بەشێکی کورت لە وتەیەکی وەرگیراو.'),
      tag('blockquote', 'بەشێکی درێژی وتەی وەرگیراو؛ cite دەتوانێت سەرچاوەکە دیاری بکات.'),
      tag('code', 'وشە یان بەشێکی کۆد پیشان دەدات.'),
      tag('pre', 'بۆشایی و هێڵ‌بەندیی نووسراو دەپارێزێت؛ زۆرجار لەگەڵ code بەکاردێت.'),
      tag('kbd', 'دوگمە یان کلیلی کیبۆرد نیشان دەدات.'),
      tag('samp', 'دەرئەنجامی نموونەیی پرۆگرامێک پیشان دەدات.'),
      tag('var', 'ناوی گۆڕاو لە زانست یان پرۆگرامسازی.'),
      tag('span', 'کۆنتەینەرێکی inline ـی بێ مانا بۆ پارچەیەکی دەق.'),
      tag('wbr', 'شوێنێکی ئارەزوومەندانە بۆ شکاندنی هێڵ لە وشەی درێژ.'),
      tag('bdi', 'ئاراستەی دەقی ناوەکە لە دەوروبەری خۆی جیا دەکات؛ بۆ دەقی تێکەڵی زمان بەسوودە.'),
      tag('bdo', 'بە dir ئاراستەی دەق بە زۆر دەگۆڕێت.'),
      tag('data', 'ناوەڕۆکی مرۆیی لەگەڵ نرخی ماشینی بە itemid پەیوەست دەکات.'),
      tag('time', 'کات یان بەروار بە datetime ـی خوێندراو بۆ کۆمپیوتەر دەناسێنێت.'),
      tag('ruby', 'ڕوونکردنەوەی خوێندنەوە بۆ نیشانەکانی ruby.'),
      tag('rt', 'خوێندنەوە یان ڕوونکردنەوەی نیشانەی ناو ruby.'),
      tag('rp', 'کەوانەی یارمەتیدەر بۆ براوزەرەکانی پشتگیریی ruby ناکەن.'),
    ],
  },
  {
    name: 'لیست و گرووپی ناوەڕۆک',
    tags: [
      tag('ul', 'لیستی خاڵ‌دار کە ڕیزبەندیی ژمارەیی گرنگ نییە.'),
      tag('ol', 'لیستی ژمارەدار کە ڕیزبەندیی دانەکان گرنگە.'),
      tag('li', 'دانەیەکی ناو ul، ol یان menu.'),
      tag('dl', 'لیستی زاراوە و پێناسە.'),
      tag('dt', 'زاراوە یان پرسیارێک لە لیستی پێناسە.'),
      tag('dd', 'پێناسە یان وەڵامی زاراوەی پێشووتر.'),
      tag('menu', 'لیستێکی دانەکان یان فەرمانەکان.'),
      tag('figure', 'ناوەڕۆکی سەربەخۆ وەک وێنە، شێوەکاری یان نموونەی کۆد.'),
      tag('figcaption', 'سەردێڕ یان ڕوونکردنەوەی figure.'),
      tag('details', 'زانیارییەکی داخراو/کراوە کە بەکارهێنەر دەتوانێت بیکاتەوە.'),
      tag('summary', 'سەردێڕی کلیک‌کراوی details.'),
      tag('dialog', 'دیالۆگی وەک مۆدال؛ بە showModal() دەتوانرێت بکرێتەوە.'),
    ],
  },
  {
    name: 'بەستەر و وێنە',
    tags: [
      tag('a', 'بەستەرێک دروست دەکات؛ بۆ شوێنی مەبەست href بەکاربهێنە.'),
      tag('img', 'وێنە پیشان دەدات؛ alt بۆ دەقی جێگرەوەی دەستڕاگەیشتن بنووسە.'),
      tag('picture', 'وێنەی جیاواز بەپێی قەبارە یان جۆری براوزەر هەڵدەبژێرێت.'),
      tag('map', 'ناوچە کلیک‌کراوەکانی وێنە بە area ناساندن دەکات.'),
      tag('area', 'ناوچەیەکی کلیک‌کراو لە وێنەی map دیاری دەکات.'),
    ],
  },
  {
    name: 'فۆرم و خانەکان',
    tags: [
      tag('form', 'فۆرمی ناردنی داتا؛ action شوێنی ناردن و method جۆری داواکاری دیاری دەکات.'),
      tag('label', 'ناوی خانەی فۆرم؛ for ـی بە id ـی خانەکە ببەستەوە.'),
      tag('input', 'خانەی تێکردن؛ type جۆری وەک text، email، checkbox یان date دیاری دەکات.'),
      tag('textarea', 'خانەی نووسینی دەقی چەند هێڵی.'),
      tag('button', 'دوگمە؛ type ـی button، submit یان reset دیاری بکە.'),
      tag('select', 'لیستی هەڵبژاردن.'),
      tag('option', 'هەڵبژاردەیەک لە select یان datalist.'),
      tag('optgroup', 'هەڵبژاردەکان لە select بە ناونیشان گرووپ دەکات.'),
      tag('datalist', 'پێشنیاری خۆکار بۆ input پێشکەش دەکات.'),
      tag('fieldset', 'خانە پەیوەندیدارەکانی فۆرم لە یەک گرووپ کۆدەکاتەوە.'),
      tag('legend', 'ناونیشانی گرووپی fieldset.'),
      tag('output', 'ئەنجامی حیساب یان کاری فۆرم پیشان دەدات.'),
      tag('progress', 'پێشکەوتنی کارێک پیشان دەدات.'),
      tag('meter', 'نرخێک لە ناو مەودای دیاریکراو وەک پێوانە پیشان دەدات.'),
    ],
  },
  {
    name: 'خشتە',
    tags: [
      tag('table', 'داتای ڕیزبەندکراو بە ڕیز و ستوون پیشان دەدات.'),
      tag('caption', 'ناونیشانی خشتە.'),
      tag('thead', 'ڕیزی سەردێڕەکانی خشتە.'),
      tag('tbody', 'ڕیزە سەرەکییەکانی خشتە.'),
      tag('tfoot', 'ڕیزی کۆتایی یان کۆی خشتە.'),
      tag('tr', 'ڕیزێکی خشتە.'),
      tag('th', 'خانەی سەردێڕ؛ scope بۆ پەیوەندیی ڕیز/ستوون بەکاربهێنە.'),
      tag('td', 'خانەی داتای خشتە.'),
      tag('colgroup', 'ستوونە پەیوەندیدارەکانی خشتە گرووپ دەکات.'),
      tag('col', 'تایبەتمەندیی ستوونێک یان زیاتر لە خشتە دیاری دەکات.'),
    ],
  },
  {
    name: 'وێنە و میدیا',
    tags: [
      tag('audio', 'فایلی دەنگ لە پەڕەدا دەخاتەڕوو؛ controls بۆ کۆنترۆڵی یاریگەر زیاد بکە.'),
      tag('video', 'ڤیدیۆ پیشان دەدات؛ controls و poster بۆ باشترکردنی بەکارهێنان بەکاربهێنە.'),
      tag('source', 'سەرچاوەی جێگرەوە بۆ audio، video یان picture دیاری دەکات.'),
      tag('track', 'ژێرنووس یان ڕێنمایی کات‌بەندی بۆ audio/video زیاد دەکات.'),
      tag('canvas', 'شوێنێکی وێنەکێشان بە JavaScript دروست دەکات.'),
      tag('svg', 'وێنەی ڤێکتەری بە شێوەی XML لە پەڕەدا دادەنێت.'),
      tag('iframe', 'پەڕەیەکی تر لەناو پەڕەکەدا پیشان دەدات؛ بۆ پاراستن sandbox بەکاربهێنە.'),
      tag('embed', 'سەرچاوەیەکی دەرەکی وەک PDF لە پەڕەدا دادەنێت.'),
      tag('object', 'سەرچاوەیەکی دەرەکی لەگەڵ ناوەڕۆکی جێگرەوە پیشان دەدات.'),
    ],
  },
  {
    name: 'زانیاری و سکریپت',
    tags: [
      tag('meta', 'زانیاریی پەڕە وەک charset، viewport و description دیاری دەکات.'),
      tag('link', 'پەیوەندیی سەرچاوەی دەرەکی، زۆرجار CSS یان favicon، دیاری دەکات.'),
      tag('style', 'کۆدی CSS ـی ناوخۆی پەڕە لەخۆدەگرێت.'),
      tag('script', 'کۆدی JavaScript یان بەستەرێکی فایلەکە لەخۆدەگرێت.'),
      tag('noscript', 'ناوەڕۆکێک پیشان دەدات ئەگەر JavaScript چالاک نەبێت.'),
      tag('template', 'ناوەڕۆکی HTML ـی نەشاراوە بۆ بەکارهێنانی دووبارە بە JavaScript.'),
      tag('slot', 'شوێنی دانانی ناوەڕۆک لە Web Component دیاری دەکات.'),
    ],
  },
];

const htmlCode = (name) => {
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const examples = {
    html: '<html lang="ckb" dir="rtl">ناوەڕۆکی پەڕە</html>',
    head: '<head>\n  <title>فێرگەی من</title>\n  <meta charset="UTF-8">\n</head>',
    title: '<title>فێرگەی کۆد</title>',
    base: '<base href="./"><a href="courses.html">وانەکان</a>',
    body: '<body>\n  <h1>سڵاو جیهان!</h1>\n</body>',
    header: '<header><h1>فێرگەی کۆد</h1></header>',
    nav: '<nav aria-label="ناڤیگەیشن">\n  <a href="/">سەرەتا</a>\n  <a href="/courses">وانەکان</a>\n</nav>',
    main: '<main><h1>وانەکانی HTML</h1><p>ناوەڕۆکی سەرەکی.</p></main>',
    section: '<section>\n  <h2>وانەی نوێ</h2>\n  <p>ناوەڕۆکی بەش.</p>\n</section>',
    article: '<article>\n  <h2>هەواڵی ئەمڕۆ</h2>\n  <p>ناوەڕۆکی بابەتێکی سەربەخۆ.</p>\n</article>',
    aside: '<aside><h2>بابەتە پەیوەندیدارەکان</h2><a href="#">وانەی تر</a></aside>',
    footer: '<footer><p>© 2026 فێرگەی کۆد</p></footer>',
    address: '<address>پەیوەندی: hello@example.com</address>',
    h1: '<h1>سەردێڕی سەرەکی</h1>',
    h2: '<h2>سەردێڕی ئاستی دوو</h2>',
    h3: '<h3>سەردێڕی ئاستی سێ</h3>',
    h4: '<h4>سەردێڕی ئاستی چوار</h4>',
    h5: '<h5>سەردێڕی ئاستی پێنج</h5>',
    h6: '<h6>سەردێڕی ئاستی شەش</h6>',
    hgroup: '<hgroup><h2>فێرگەی کۆد</h2><p>فێربوونی پرۆگرامسازی</p></hgroup>',
    search: '<search><form><input type="search" placeholder="گەڕان..."><button>گەڕان</button></form></search>',
    div: '<div class="card"><strong>کارتی وانە</strong><p>ئەمە کۆنتەینەرێکی div ـە.</p></div>',
    p: '<p>ئەمە پارەگرافێکی ئاساییە بۆ ڕوونکردنەوەی بابەتێک.</p>',
    br: 'هێڵی یەکەم<br>هێڵی دووەم',
    hr: 'بابەتی یەکەم<hr>بابەتی دووەم',
    strong: '<p>ئەمە <strong>زۆر گرنگە</strong> بۆ خوێنەر.</p>',
    em: '<p>ئەم وشەیە <em>جەختی</em> لەسەر دەکرێتەوە.</p>',
    b: '<p><b>وشەی سەرنجڕاکێش</b> بەبێ جەختی مانایی.</p>',
    i: '<p>وشەیەکی <i>بیانی</i> لەناو ڕستەکەدا.</p>',
    u: '<p><u>وشەی نیشان‌کراو</u> لەم ڕستەیەدا.</p>',
    s: '<p><s>نرخی کۆن: ٢٠٠٠٠ دینار</s> نرخی نوێ: ١٥٠٠٠ دینار</p>',
    small: '<p>ناوەڕۆکی سەرەکی <small>تێبینییەکی بچووک</small></p>',
    mark: '<p>بەشی <mark>گرنگ و دۆزراوە</mark> نیشان دراوە.</p>',
    del: '<p>نرخ: <del>٢٠٠٠٠</del> دینار</p>',
    ins: '<p>نرخ: <ins>١٥٠٠٠</ins> دینار</p>',
    sub: '<p>فۆرمۆلی ئاو: H<sub>2</sub>O</p>',
    sup: '<p>دووجای ٥: 5<sup>2</sup> = 25</p>',
    abbr: '<p><abbr title="HyperText Markup Language">HTML</abbr> بنەمای وێبە.</p>',
    dfn: '<p><dfn>HTML</dfn> زمانی نیشانەگذاریی پەڕەی وێبە.</p>',
    cite: '<p><cite>کتێبی فێربوونی وێب</cite> سەرچاوەی ئەم وتەیەیە.</p>',
    q: '<p>مامۆستا وتی: <q>هەر ڕۆژێک کەمێک فێربە.</q></p>',
    blockquote: '<blockquote><p>زانیاری بە نموونە باشتر فێردەبیت.</p></blockquote>',
    code: '<p>بۆ چاپکردن بنووسە <code>console.log("سڵاو")</code>.</p>',
    pre: '<pre><code>function greet() {\n  return "سڵاو";\n}</code></pre>',
    kbd: '<p>بۆ پاشەکەوتکردن <kbd>Ctrl</kbd> + <kbd>S</kbd> دابگرە.</p>',
    samp: '<p>دەرئەنجام: <samp>سەرکەوتوو بوو!</samp></p>',
    var: '<p>لە هاوکێشەی <var>a</var> + <var>b</var> = 10، نرخەکان گۆڕاون.</p>',
    span: '<p>ئەمە وشەیەکی <span style="color:#2563eb">ڕەنگ‌کراوە</span> لەناو پارەگراف.</p>',
    wbr: '<p>super<wbr>long<wbr>word ـ لە شاشەی بچووکدا لە شوێنی گونجاو دەشکێت.</p>',
    bdi: '<p>بەکارهێنەر: <bdi>Ali_عەلی</bdi></p>',
    bdo: '<p>ئەم دەقە: <bdo dir="rtl">لە ڕاستەوە بۆ چەپ</bdo></p>',
    data: '<ul><li><data value="101">کتێبی HTML</data></li><li><data value="102">کتێبی CSS</data></li></ul>',
    time: '<p>کۆبوونەوە: <time datetime="2026-11-02T10:00">٢ی تشرینی دووەمی ٢٠٢٦، ١٠:٠٠</time></p>',
    ruby: '<ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp></ruby>',
    rt: '<ruby>漢<rt>kan</rt></ruby>',
    rp: '<ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp></ruby>',
    ul: '<ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>',
    ol: '<ol><li>پڕۆژە دروست بکە</li><li>کۆد بنووسە</li><li>ئەنجام ببینە</li></ol>',
    li: '<ul><li>دانەیەک لە لیستی وانەکان</li></ul>',
    dl: '<dl><dt>HTML</dt><dd>زمانی نیشانەگذاریی وێب</dd></dl>',
    dt: '<dl><dt>CSS</dt><dd>زمانی دیزاینی وێب</dd></dl>',
    dd: '<dl><dt>JavaScript</dt><dd>زمانی زیادکردنی کارلێک</dd></dl>',
    menu: '<menu><li><button>پاشەکەوت</button></li><li><button>هاوبەشکردن</button></li></menu>',
    figure: '<figure><div style="padding:24px;background:#dbeafe;text-align:center">🖼️ وێنەی نموونە</div><figcaption>شێوەی ١: وێنەی وانە</figcaption></figure>',
    figcaption: '<figure><div style="padding:24px;background:#dbeafe;text-align:center">وێنەی نموونە</div><figcaption>شێوەی ١: ناساندنی وێنە</figcaption></figure>',
    details: '<details open><summary>HTML چییە؟</summary><p>زمانی پێکهاتەسازیی پەڕەی وێبە.</p></details>',
    summary: '<details open><summary>کلیک بکە بۆ زانیاری زیاتر</summary><p>ئەمە ناوەڕۆکی شاراوەی details ـە.</p></details>',
    dialog: '<dialog open style="position:static;margin:20px auto;padding:20px;border:1px solid #cbd5e1;border-radius:12px"><h3>پەیامی گرنگ</h3><p>ئەمە نموونەی دیالۆگە.</p><button>باشە</button></dialog>',
    a: '<a href="https://example.com">سەردانی وێبسایت</a>',
    img: '<img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 240 100%27%3E%3Crect width=%27240%27 height=%27100%27 fill=%27%23dbeafe%27/%3E%3Ctext x=%27120%27 y=%2757%27 text-anchor=%27middle%27 font-size=%2724%27 fill=%27%231e40af%27%3EHTML image%3C/text%3E%3C/svg%3E" alt="وێنەی نموونەی HTML">',
    picture: '<picture><source media="(min-width: 600px)" srcset="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80" alt="وێنەی responsive" style="width:100%;max-width:500px;border-radius:12px"></picture>',
    map: '<p>شوێنێک لە وێنەکە هەڵبژێرە:</p><img usemap="#demo-map" width="240" height="100" alt="نەخشەی نموونە" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%27100%27%3E%3Crect width=%27240%27 height=%27100%27 fill=%27%23dbeafe%27/%3E%3Ctext x=%27120%27 y=%2757%27 text-anchor=%27middle%27 font-size=%2724%27 fill=%27%231e40af%27%3Eclick map%3C/text%3E%3C/svg%3E"><map name="demo-map"><area shape="rect" coords="0,0,240,100" href="#map-demo" alt="ناوچەی هەڵبژێردراو"></map><p id="map-demo">ناوچەکە کلیک کرا.</p>',
    area: '<p>ناوچەی شین لە وێنەکە کلیک بکە:</p><img usemap="#demo-area" width="240" height="100" alt="ناوچەی کلیک‌کراو" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%27100%27%3E%3Crect width=%27240%27 height=%27100%27 fill=%27%23bfdbfe%27/%3E%3Ctext x=%27120%27 y=%2757%27 text-anchor=%27middle%27 font-size=%2720%27 fill=%27%231e40af%27%3Eکلیک لێرە%3C/text%3E%3C/svg%3E"><map name="demo-area"><area shape="rect" coords="0,0,240,100" href="#area-demo" alt="ناوچەی هەڵبژێردراو"></map><p id="area-demo">ناوچەکە هەڵبژێردرا.</p>',
    form: `<form class="demo-form"><h2>پەیوەندی</h2><label for="email">ئیمەیڵ<input id="email" type="email" placeholder="you@example.com" required></label><button type="button" onclick="document.querySelector('#form-result').textContent='فۆرم ئامادەیە'">ناردن</button></form><p id="form-result" role="status"></p>`,
    label: '<div class="demo-form"><label for="name">ناوت بنووسە:<input id="name" placeholder="ناو بنووسە"></label></div>',
    input: '<div class="demo-form"><label for="email">ئیمەیڵ<input id="email" type="email" placeholder="you@example.com" required></label></div>',
    textarea: '<div class="demo-form"><label for="message">پەیام<textarea id="message" rows="3" placeholder="پەیامەکەت بنووسە..."></textarea></label></div>',
    button: '<button type="button" onclick="this.textContent=\'کلیک کرا!\'">کلیک بکە</button>',
    select: '<label for="language">زمان هەڵبژێرە:</label> <select id="language"><option>HTML</option><option>CSS</option><option>JavaScript</option></select>',
    option: '<label>زمان: <select><option>HTML</option><option selected>CSS</option></select></label>',
    optgroup: '<label>زمان: <select><optgroup label="وێب"><option>HTML</option><option>CSS</option></optgroup><optgroup label="زمان"><option>Python</option></optgroup></select></label>',
    datalist: '<label for="course">وانە هەڵبژێرە:</label> <input id="course" list="courses"><datalist id="courses"><option value="HTML"><option value="CSS"><option value="JavaScript"></datalist>',
    fieldset: '<fieldset><legend>زانیاریی کەسی</legend><label>ناو <input placeholder="ناو"></label></fieldset>',
    legend: '<fieldset><legend>هەڵبژاردنی وانە</legend><label><input type="checkbox"> HTML</label></fieldset>',
    output: '<form oninput="result.value=Number(a.value)+Number(b.value)"><input name="a" type="number" value="2"> + <input name="b" type="number" value="3"> = <output name="result">5</output></form>',
    progress: '<label>پێشکەوتنی وانە:</label> <progress value="65" max="100">65%</progress> 65%',
    meter: '<label>ئاستی باتری:</label> <meter min="0" max="100" low="20" high="80" value="72">72%</meter> 72%',
    table: '<table><caption>وانەکان</caption><thead><tr><th>زمان</th><th>ئاست</th></tr></thead><tbody><tr><td>HTML</td><td>سەرەتایی</td></tr><tr><td>CSS</td><td>ناوەند</td></tr></tbody></table>',
    caption: '<table><caption>خشتەی وانەکان</caption><tr><th>ناو</th><th>ئاست</th></tr><tr><td>HTML</td><td>سەرەتایی</td></tr></table>',
    thead: '<table><thead><tr><th>وانە</th><th>ماوە</th></tr></thead><tbody><tr><td>HTML</td><td>٣ کاتژمێر</td></tr></tbody></table>',
    tbody: '<table><thead><tr><th>زمان</th><th>ئاست</th></tr></thead><tbody><tr><td>HTML</td><td>سەرەتایی</td></tr></tbody></table>',
    tfoot: '<table><tbody><tr><td>وانەکان</td><td>٥</td></tr></tbody><tfoot><tr><th>کۆ</th><th>٥ وانە</th></tr></tfoot></table>',
    tr: '<table><tr><th>زمان</th><td>HTML</td></tr><tr><th>ئاست</th><td>سەرەتایی</td></tr></table>',
    th: '<table><tr><th scope="col">زمان</th><th scope="col">ئاست</th></tr><tr><td>HTML</td><td>سەرەتایی</td></tr></table>',
    td: '<table><tr><th>زمان</th><th>ئاست</th></tr><tr><td>HTML</td><td>سەرەتایی</td></tr></table>',
    colgroup: '<table><colgroup><col style="background:#dbeafe"><col style="background:#fef3c7"></colgroup><tr><th>وانە</th><th>ئاست</th></tr><tr><td>HTML</td><td>سەرەتایی</td></tr></table>',
    col: '<table><colgroup><col style="background:#dbeafe"><col></colgroup><tr><th>ستوونی ڕەنگ‌کراو</th><th>ستوونی ئاسایی</th></tr><tr><td>بەڵێ</td><td>بەڵێ</td></tr></table>',
    audio: '<p>نموونەی کۆنترۆڵی دەنگ (بۆ یاری، سەرچاوەی فایل پێویستە):</p><audio controls aria-label="کۆنترۆڵی دەنگ"></audio>',
    video: '<p>نموونەی کۆنترۆڵی ڤیدیۆ (بۆ یاری، سەرچاوەی فایل پێویستە):</p><video controls width="320" aria-label="کۆنترۆڵی ڤیدیۆ"></video>',
    source: '<video controls width="320"><source src="lesson.mp4" type="video/mp4">براوزەر پشتگیریی ڤیدیۆ ناکات.</video>',
    track: '<video controls width="320"><source src="lesson.mp4" type="video/mp4"><track src="captions.vtt" kind="subtitles" srclang="ckb" label="کوردی" default></video>',
    canvas: '<canvas id="demo-canvas" width="320" height="110" style="border:1px solid #cbd5e1;border-radius:8px"></canvas><script>const c=document.getElementById("demo-canvas").getContext("2d");c.fillStyle="#2563eb";c.fillRect(20,20,120,65);c.fillStyle="#0f172a";c.font="18px sans-serif";c.fillText("وێنەی Canvas",155,58);</script>',
    svg: '<svg width="300" height="120" viewBox="0 0 300 120" role="img" aria-label="نموونەی SVG"><rect x="5" y="5" width="290" height="110" rx="16" fill="#dbeafe"/><circle cx="65" cy="60" r="32" fill="#2563eb"/><text x="115" y="68" font-size="22" fill="#1e3a8a">وێنەی SVG</text></svg>',
    iframe: '<iframe title="پەڕەی ناوخۆ" srcdoc="<h2 style=\'font-family:sans-serif;color:#2563eb\'>ئەم پەڕەیە لە iframe ـدایە</h2><p>ناوەڕۆکی سەربەخۆ</p>" style="width:100%;height:100px;border:1px solid #cbd5e1;border-radius:8px"></iframe>',
    embed: '<embed type="text/html" srcdoc="<p>ناوەڕۆکی embed</p>" style="width:100%;height:100px;border:1px solid #cbd5e1">',
    object: '<object type="text/html" data="about:blank" style="width:100%;height:80px">ئەگەر فایل بار نەبوو، ئەم دەقەیە پیشان دەدرێت.</object>',
    meta: '<meta name="description" content="پێناسەی پەڕە">',
    link: '<link rel="stylesheet" href="style.css">',
    base: '<base href="./"><a href="courses.html">بەستەر بۆ courses.html</a>',
    style: '<style>.tag-demo{color:#2563eb;font-weight:bold;padding:12px;background:#dbeafe;border-radius:8px}</style><p class="tag-demo">CSS لەناو تاگی style</p>',
    script: '<p id="script-result">پێش JavaScript</p><script>document.getElementById("script-result").textContent="JavaScript دەقی ئەم پەڕەیەی گۆڕی.";</script>',
    noscript: '<noscript>JavaScript لە براوزەر چالاک نییە.</noscript>',
    template: '<template id="course-template"><li>وانەی نوێ</li></template><ul id="course-list"></ul><script>document.getElementById("course-list").append(document.getElementById("course-template").content.cloneNode(true));</script>',
    slot: '<course-card><span slot="title">وانەی HTML</span><span>فێربوونی تاگەکان</span></course-card><script>customElements.define("course-card",class extends HTMLElement{connectedCallback(){const s=this.attachShadow({mode:"open"});s.innerHTML="<article style=\\"font:16px sans-serif;border:1px solid #cbd5e1;border-radius:12px;padding:16px\\"><h3><slot name=title></slot></h3><slot></slot></article>"}});</script>',
  };
  if (examples[name]) return examples[name];
  if (voidTags.has(name)) return `<${name}>`;
  return `<${name}>ناوەڕۆکی نموونە</${name}>`;
};

const NON_VISUAL_TAG_PREVIEWS = {
  html: { note: 'تاگی html ڕەگی پەڕەکەیە و پێکهاتەی body/head دەگرێتەوە؛ خۆی وەک بەشێکی بینراو دەرناکەوێت. ئەنجامی پەڕەکە لە body ـدا دەبینرێت.', preview: '<div class="demo-card"><span class="demo-kicker">پێکهاتەی پەڕە</span><h2>ناوەڕۆکی body</h2><p>هەموو ئەو شتانەی لێرە دەبینیت لەناو تاگی &lt;html&gt; دان.</p></div>' },
  head: { note: 'head بۆ زانیارییەکانی براوزەرە، نەک ناوەڕۆکی پەڕە؛ title و meta لەوێ دادەنرێن.', preview: '<div class="demo-card"><span class="demo-kicker">زانیاریی براوزەر</span><h2>ناوەڕۆکی head لە پەڕەکەدا نادیارە</h2><p>بۆ نموونە، title ناوی تاب و meta پێناسەی پەڕە ڕێکدەخەن.</p></div>' },
  title: { note: 'title ناوی تابی پەڕەکە دیاری دەکات؛ لە ناو body وەک سەردێڕ پیشان نادرێت.', head: '<title>فێرگەی کۆد — ناوی تاب</title>', preview: '<div class="demo-card"><span class="demo-kicker">ناوی تاب گۆڕا</span><h2>فێرگەی کۆد — ناوی تاب</h2><p>سەیری ناوی تابی iframe بکە؛ تاگی &lt;title&gt; لەوێ کاریگەری دەکات.</p></div>' },
  meta: { note: 'meta زانیاری بۆ براوزەر و گەڕانە؛ وەک description، charset یان viewport. خۆی دەقێکی بینراو نییە.', preview: '<div class="demo-card"><span class="demo-kicker">Meta description</span><h2>پێناسەی پەڕە</h2><p>ئەم زانیارییە لە source ـی پەڕەکەدایە و بۆ گەڕان/براوزەر بەکاردێت؛ وەک ناوەڕۆکی ئاسایی لە body نیشان نادرێت.</p></div>' },
  base: {
    note: 'base URL ـی بنەڕەتی بۆ بەستەر و سەرچاوەی پەڕە دیاری دەکات. لەم preview ـەدا بەستەرەکە ناڕەوەیە و بە کلیککردن دەرنەچێت.',
    preview: '<div class="demo-card"><span class="demo-kicker">نمونەی base</span><base href="./"><a href="lesson-1.html">بەستەری وانەی یەکەم</a><p dir="ltr">URL ـی بنەڕەتی: ./</p><p dir="ltr">URL ـی بەستەر: lesson-1.html</p></div>',
  },
  link: { note: 'link پەڕە بە فایلێکی دەرەکی وەک CSS یان favicon دەبەستێتەوە؛ خۆی ناوەڕۆک نیشان نادات، بەڵام ستایلی ئەم کارتە لە CSS ـەوە دێت.', head: '<style>.demo-card{border:3px solid #2563eb!important;background:#dbeafe!important}.demo-card h2{color:#1d4ed8!important}</style>', preview: '<div class="demo-card"><span class="demo-kicker">CSS پەیوەست کرا</span><h2>کاریگەریی link</h2><p>تاگی &lt;link rel="stylesheet"&gt; فایلێکی ستایل بە پەڕەوە دەبەستێتەوە.</p></div>' },
  source: { note: 'source خۆی پلەیەر نییە؛ فایلێکی گونجاو بۆ audio/video/picture دیاری دەکات. لێرە ناوی سەرچاوەکە لە نموونەی ڕوونکردنەوەدا دەبینیت.', preview: '<div class="demo-card"><span class="demo-kicker">سەرچاوەی میدیا</span><h2>lesson.mp4</h2><p>ئەلیمانتی وەک &lt;video&gt; سەرچاوەکە دەخوێنێتەوە؛ source خۆی وێنە یان دەنگێکی جیاواز نیشان نادات.</p></div>' },
  track: { note: 'track فایلێکی ژێرنووس/کات‌بەندی بۆ video یان audio دەناسێنێت؛ بە فایلێکی .vtt پێویستە و لە یاریگەردا دەردەکەوێت.', preview: '<div class="demo-card"><span class="demo-kicker">ژێرنووسی میدیا</span><h2>ژێرنووسی کوردی (ckb)</h2><p>track بە video/audio ـەوە دەبەسترێت؛ فایلەکەی .vtt دەقی ژێرنووس و کاتی دەرکەوتنی لەخۆدەگرێت.</p></div>' },
  col: { note: 'col بە تەنها دەرناکەوێت؛ ڕەنگ یان ستایلی ستوونێک لە خشتەی ناو colgroup ـدا دیاری دەکات.', preview: '<table class="demo-table"><colgroup><col style="background:#dbeafe"><col></colgroup><tr><th>ستوونی col ـی شین</th><th>ستوونی ئاسایی</th></tr><tr><td>HTML</td><td>CSS</td></tr></table>' },
  area: { note: 'area ناوچەیەکی کلیک‌کراو لە وێنەی map دروست دەکات؛ لەسەر وێنەکە کلیک بکە بۆ بینینی کاریگەرییەکە.', preview: '<p>ناوچەی شین لە وێنەکە کلیک بکە:</p><img usemap="#demo-area" width="240" height="100" alt="ناوچەی کلیک‌کراو" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%27100%27%3E%3Crect width=%27240%27 height=%27100%27 fill=%27%23bfdbfe%27/%3E%3Ctext x=%27120%27 y=%2757%27 text-anchor=%27middle%27 font-size=%2720%27 fill=%27%231e40af%27%3Eکلیک لێرە%3C/text%3E%3C/svg%3E"><map name="demo-area"><area shape="rect" coords="0,0,240,100" href="#area-demo" alt="ناوچەی هەڵبژێردراو"></map><p id="area-demo">ناوچەکە هەڵبژێردرا.</p>' },
  script: { note: 'script کۆدی JavaScript جێبەجێ دەکات؛ لەم نموونەیەدا دەقی سەرەوە لە «پێش» دەگۆڕێت بۆ «دوای».', preview: '<p id="script-result" class="demo-card">پێش جێبەجێکردنی JavaScript</p><script>document.getElementById("script-result").textContent="دوای جێبەجێکردنی JavaScript — دەقەکە گۆڕا.";</script>' },
  noscript: { note: 'noscript تەنها کاتێک ناوەڕۆک پیشان دەدات کە JavaScript لە براوزەر ناچالاک بێت؛ چونکە preview سکریپت چالاکە، لێرە پەیامی ئەو دۆخە دەبینیت.', preview: '<div class="demo-card"><span class="demo-kicker">دۆخی noscript</span><h2>ئەگەر JavaScript ناچالاک بێت...</h2><p>ناوەڕۆکی ناو &lt;noscript&gt; لە جیاتی JavaScript پیشان دەدرێت.</p></div>' },
  template: { note: 'template تا کاتی بەکارهێنانی JavaScript شاراوەیە؛ سکریپتی نموونەکە پێکهاتەکە دەهێنێتە ناو لیستەکە.', preview: '<div class="demo-card"><span class="demo-kicker">پێشنیاری template</span><ul id="template-result"></ul></div><template id="course-template"><li>وانەی نوێ لە template</li></template><script>document.getElementById("template-result").append(document.getElementById("course-template").content.cloneNode(true));</script>' },
  slot: { note: 'slot شوێنی ناوەڕۆکی دەرەکی لە Web Component ـدا دیاری دەکات؛ کارت لە نموونەکەدا ناوەڕۆکی پێدراوی وەرگرتووە.', preview: '<course-card><span slot="title">وانەی HTML</span><span>فێربوونی تاگەکان</span></course-card><script>customElements.define("course-card",class extends HTMLElement{connectedCallback(){const s=this.attachShadow({mode:"open"});s.innerHTML="<article style=\\"font:16px sans-serif;border:1px solid #cbd5e1;border-radius:12px;padding:16px\\"><h3><slot name=title></slot></h3><slot></slot></article>"}});</script>' },
  style: { note: 'style ستایلی CSS بۆ ئەلیمانتەکانی پەڕە دروست دەکات؛ ڕەنگ و پشتەوەی دەقی نموونەکە بەو کۆدە گۆڕاوە.', preview: '<style>.tag-style-demo{color:#2563eb;font-weight:bold;padding:12px;background:#dbeafe;border-radius:8px}</style><p class="tag-style-demo">ئەم دەقە بە CSS ـی style گۆڕاوە.</p>' },
};

const HTML_TAG_PREVIEW_NOTES = {
  audio: 'audio یاریگەری دەنگ و کۆنترۆڵەکانی پیشان دەدات؛ بۆ گوێگرتن URL ـی فایل لە source/src پێویستە.',
  video: 'video یاریگەری ڤیدیۆ پیشان دەدات؛ بۆ یاری، URL ـی فایل لە source/src پێویستە.',
  source: 'source سەرچاوەی فایل دیاری دەکات؛ بۆ بینینی میدیا فایلێکی بەردەست پێویستە.',
  track: 'track ژێرنووس پەیوەست دەکات؛ بۆ بینینی ژێرنووس فایلێکی .vtt پێویستە.',
  img: 'img وێنەکە پیشان دەدات؛ alt دەقی جێگرەوەیە بۆ دەستڕاگەیشتن و کاتی نەهاتنی وێنە.',
  picture: 'picture لەسەر بنەمای قەبارەی شاشە سەرچاوەی وێنە هەڵدەبژێرێت؛ img وێنەی بنەڕەتییە.',
  iframe: 'iframe پەڕەی ناوخۆ لە چوارچێوەیەکی جیاواز پیشان دەدات؛ لە نموونەکەدا پەڕەی srcdoc بە شێوەی سەربەخۆ دەبینیت.',
  canvas: 'canvas شوێنی وێنەکێشانە؛ JavaScript شێوە و نووسینەکانی لەسەر کێشاوە.',
  svg: 'svg وێنەی ڤێکتەرییە؛ دەتوانیت شێوەکانی بێ لەدەستدانی کوالێتی گەورە و بچووک بکەیت.',
  embed: 'embed ناوەڕۆکی دەرەکی لە پەڕەدا دادەنێت؛ جۆری فایل و پشتگیریی براوزەر کاریگەری لە پیشاندان دەکەن.',
  object: 'object فایلێکی دەرەکی پیشان دەدات؛ ئەگەر سەرچاوە نەهات، دەقی ناو تاگ وەک جێگرەوە دەردەکەوێت.',
};

export function getHtmlTagPresentation(item) {
  const special = NON_VISUAL_TAG_PREVIEWS[item.name];
  const preview = special?.preview ?? `<div class="demo-card"><span class="demo-kicker">ئەنجامی &lt;${item.name}&gt;</span>${htmlCode(item.name)}</div>`;
  const head = special?.head ?? '';
  const note = special?.note ?? HTML_TAG_PREVIEW_NOTES[item.name] ?? `ئەمە ئەنجامی ڕاستەوخۆی تاگی &lt;${item.name}&gt; ـە. پێناسەکەی بخوێنەوە و گۆڕانکاری لە کۆدەکەدا بکە تا کاریگەرییەکە ببینیت.`;
  return { preview, head, note };
}

export const HTML_TAGS = HTML_TAG_GROUPS.flatMap((group) =>
  group.tags.map((item) => ({
    ...item,
    category: group.name,
    example: htmlCode(item.name),
    ...getHtmlTagPresentation(item),
  })),
);

export const COURSE_LESSON_NOTES = {
  html: [
    'HTML پێکهاتە و مانای ناوەڕۆکی وێبگە دیاری دەکات. لە DOCTYPE، ئەلیمانتی html، زانیاریی head و ناوەڕۆکی body دەست پێبکە.',
    'سەردێڕەکان بە ڕیز لە h1 تا h6 و پارەگراف بە p بنووسە؛ strong و em بۆ جەختکردنەوەی مانادار بەکاربهێنە.',
    'بەستەر بە a و href دروست دەبێت. وێنە بە img زیاد بکە و بۆ دەستڕاگەیشتن هەمیشە alt ـی گونجاو دابنێ.',
    'ul و ol لیست دروست دەکەن و li دانەکانیانە. خشتە بۆ داتای ڕیزبەندکراو بە table، tr، th و td بەکاربهێنە.',
    'فۆرم بە form و خانەکان بە label، input، select و textarea دروست دەکرێن. label بە for و id بە خانەکە ببەستەوە.',
  ],
  css: [
    'CSS شێوە و ڕیزبەندیی ئەلیمانتەکانی HTML دیاری دەکات. rule ـێک لە selector و declaration ـەکانی property/value پێکدێت.',
    'ڕەنگ بە color و background-color و قەبارەی نووسین بە font-size و font-family بگۆڕە؛ پێوانەی rem بۆ گەشەی بەردەوام بەکاربهێنە.',
    'Box Model لە ناوەڕۆک، padding، border و margin پێکدێت. box-sizing: border-box حیسابی قەبارە ئاسانتر دەکات.',
    'Flexbox بۆ ڕیزکردنی ئەلیمانتەکان بە ئاراستەیەک بەکاربهێنە؛ display:flex، gap، justify-content و align-items گرنگترینەکانن.',
    'CSS Grid بۆ تۆڕی دووڕەهەندی بەکاربهێنە. Media query و پێوانەی نەرم دیزاینەکەت بۆ مۆبایل و شاشەی گەورە دەگونجێنن.',
  ],
  javascript: [
    'JavaScript جوڵە و کارلێک زیاد دەکات بە وێب. کۆدەکە لە script یان فایلی .js دەنووسرێت و براوزەر جێبەجێی دەکات.',
    'const بۆ بەستەری نەگۆڕاو و let بۆ نرخێکی گۆڕاو بەکاربهێنە؛ string، number، boolean، array و object جۆرە بنەڕەتییەکانن.',
    'if/else بڕیار دەدات و for/while دووبارەکردنەوە دەکەن. مەرجی ڕوون و === بۆ بەراوردی بەبێ گۆڕینی جۆر بەکاربهێنە.',
    'Function کۆدێکی دووبارە بەکارهێنراوە؛ پارامەتەر و return بەکاربهێنە. Arrow function شێوازێکی کورتترە.',
    'DOM پەڕەکە دەخوێنێتەوە و دەستکاری دەکات. querySelector ئەلیمانت دەدۆزێتەوە و addEventListener وەڵامی کلیک یان ڕووداو دەداتەوە.',
  ],
  python: [
    'Python زمانێکی خوێندراو و گشتییە. بۆشاییی سەرەتای هێڵەکان بۆ دیاریکردنی بلۆکی کۆد بەکاردێت.',
    'گۆڕاو بە دانانی نرخ دروست دەبێت؛ str، int، float و bool جۆرە سەرەکییەکانن و print دەرئەنجام پیشان دەدات.',
    'List ڕیزێکی گۆڕاوە و dict بە کلیلی ناودار داتا دەگرێت. index بۆ دەستگەیشتن و for بۆ گەڕان بە دانەکان بەکاربهێنە.',
    'if/elif/else مەرج جێبەجێ دەکەن؛ for و while کۆد دووبارە دەکەنەوە. range بۆ دروستکردنی مەودای ژمارە بەکاردێت.',
    'def فەنکشن دروست دەکات، پارامەتەر و return بۆ وەرگرتن و گەڕاندنەوەی داتا بەکاربهێنە؛ import مۆدیول زیاد دەکات.',
  ],
  react: [
    'React کتێبخانەی دروستکردنی ڕووکاری وێبە. پەڕە بە کۆمپۆنێنتی بچووک و دووبارە بەکارهێنراو دابەش دەکات.',
    'JSX ڕێگای نووسینی پێکهاتەی HTML-هاوشێوە لە JavaScript ـە؛ className و کەوانەی {} بۆ دانانی داتا بەکاربهێنە.',
    'Props داتای دایک‌کۆمپۆنێنت بۆ منداڵ دەگوازێتەوە؛ props ـەکان لە کۆمپۆنێنتی وەرگرەوە دەخوێندرێنەوە.',
    'useState نرخێک لەناو کۆمپۆنێنتدا هەڵدەگرێت؛ setter بەکاربهێنە بۆ نوێکردنەوە تا React پەڕەکە دووبارە ڕەندەر بکات.',
    'فۆرمەکان بە onChange و state بەڕێوەببە؛ useEffect بۆ کاری لاوەکی وەک پەیوەندیی داتا بەکاربهێنە.',
  ],
  tailwind: [
    'Tailwind CSS فریم‌وۆرکێکی utility-first ـە؛ کلاسەکان وەک p-4، text-lg و rounded بە ڕاستەوخۆ لە HTML دەنووسرێن.',
    'هەر کلاسێک یەک تایبەتمەندی دەگۆڕێت: flex ڕیز دەکات، gap-4 بۆشایی دەدات و items-center دانەکان ناوەند دەکات.',
    'ڕەنگ، قەبارە و قۆناغی گۆڕینی شێوە بە کلاسەکان دیاری بکە: bg-blue-600، text-white، hover:bg-blue-700.',
    'پێشگری responsive وەک sm: و md: کلاسەکان لە قەبارەی شاشەی دیاریکراودا چالاک دەکات؛ md:grid-cols-2 دوو ستوون دروست دەکات.',
    'پێشگری hover: و focus: بۆ کارلێک و dark: بۆ تیمی تاریک بەکاربهێنە؛ پێشگرەکان لەگەڵ یەکدا کۆدەکرێنەوە.',
  ],
  php: [
    'PHP زمانی سێرڤەرە؛ کۆدەکە لە نێوان <?php و ?> دەنووسرێت و پێش گەڕاندنەوەی HTML لە سێرڤەر جێبەجێ دەبێت.',
    'گۆڕاو بە $ دەست پێدەکات. echo بۆ ناردنی ناوەڕۆک و جۆرەکانی string، integer، float و boolean بەکاربهێنە.',
    'array چەند نرخێک لەخۆدەگرێت؛ foreach بۆ گەڕان بە دانەکانی و if/else بۆ بڕیاردان بەکاربهێنە.',
    'function بە function پێناسە دەکرێت؛ پارامەتەر و return هەڵسوکەوتی دووبارە بەکارهێنراو دروست دەکەن.',
    'داتای فۆرم لە $_GET یان $_POST وەردەگیرێت. پێش بەکارهێنانەوە داتا بسەلمێنە و بۆ داتابەیس prepared statement بەکاربهێنە.',
  ],
  csharp: [
    'C# زمانێکی جۆر-پارێز و شێوە-بەرنامەییە لە .NET؛ جۆری داتا و ڕێکخستنی کۆد لە سەرەتادا دیاری دەکرێن.',
    'int، double، string و bool جۆری بنەڕەتیی گۆڕاون؛ Console.WriteLine بۆ چاپ و Console.ReadLine بۆ وەرگرتنی دەق.',
    'if/else بۆ بڕیار و for/foreach بۆ دووبارەکردنەوە بەکاربهێنە؛ لە foreach بەسەر کۆمەڵە داتاکاندا دەگەڕێیت.',
    'Method کۆدی ناودار و دووبارە بەکارهێنراوە؛ جۆری گەڕاوە، ناو و پارامەتەرەکان لە پێناسەکەدا دیاری دەکرێن.',
    'Class نەخشەی دروستکردنی object ـە؛ List<T> بۆ کۆمەڵەی گۆڕاو و constructor بۆ دانانی داتای سەرەتایی بەکاردێت.',
  ],
  typescript: [
    'TypeScript JavaScript ـە بە type ـی ئیختیاری؛ compiler جۆرە هەڵەکان پێش جێبەجێکردن دەدۆزێتەوە.',
    'string، number، boolean و any جۆرەکانن؛ type ـی گۆڕاو و دەرئەنجامی فەنکشن بە : دیاری بکە.',
    'interface و type پێکهاتەی object دیاری دەکەن؛ property ـی ئیختیاری بە ? نیشان دەدرێت.',
    'جۆری پارامەتەر و گەڕاو بۆ function بنووسە؛ union type ڕێگە بە چەند جۆری پێناسەکراو دەدات.',
    'class و generic بۆ پێکهاتەی دووبارە بەکارهێنراو بەکاربهێنە؛ generic جۆری داتا دەپارێزێت بەبێ پابەندبوون بە یەک جۆر.',
  ],
  java: [
    'Java زمانی جۆر-پارێز و شێوە-بەرنامەییە؛ کۆدەکە لە class ـدا دەنووسرێت و JVM جێبەجێی دەکات.',
    'int، double، boolean و String جۆری باون؛ گۆڕاو پێش بەکارهێنان پێویستی بە دیاریکردنی جۆر هەیە.',
    'if/else بۆ مەرج و for/while بۆ دووبارەکردنەوە بەکاربهێنە؛ break و continue ڕەوتی loop دەگۆڕن.',
    'Method کردارێک پێناسە دەکات؛ return type، ناو و parameters دەستنیشان دەکەن چ داتایەک دەچێتە ناو و دەرەوە.',
    'Class پێکهاتەی field و method ـە؛ object نموونەیەکی class ـە و constructor داتای سەرەتایی دیاری دەکات.',
  ],
  cpp: [
    'C++ زمانی پڕۆگرامسازیی خێرا و گشتییە؛ هێدەرەکان لە #include و دەستپێکی جێبەجێکردن لە main ـەوەیە.',
    'int، double، char و string بۆ جۆری داتا بەکاربهێنە؛ cin داتا وەردەگرێت و cout دەرئەنجام چاپ دەکات.',
    'if/else مەرج جێبەجێ دەکەن و for/while loop دروست دەکەن؛ هەمیشە خاڵەکۆتاییی ; لەبیر مەکە.',
    'Function کۆد بە ناو و ئەرک دابەش دەکات؛ parameters داتا دەگرن و return دەرئەنجام دەگەڕێنێتەوە.',
    'Array قەبارەی جێگیرە و vector قەبارەی گۆڕاوە؛ هەڵبژاردنیان بەپێی پێویستی داتا بکە.',
  ],
  go: [
    'Go زمانی کامپایل‌کراو و سادەیە؛ پەکەجی main و فەنکشنی main خاڵی دەستپێکی پرۆگرامن.',
    'var یان := گۆڕاو دروست دەکەن؛ جۆرەکان زۆرجار بە خۆکار دیاری دەکرێن و fmt بۆ چاپ بەکاردێت.',
    'if و for بۆ بڕیار و دووبارەکردنەوە بەکاربهێنە؛ Go لە جیاتی loop ـی جیاواز تەنها for بەکاردێنێت.',
    'Function دەتوانێت چەند دەرئەنجام بگەڕێنێتەوە؛ جۆری داتا لە پێناسەی پارامەتەر و دەرئەنجامدا دێت.',
    'struct داتای پەیوەندیدار کۆدەکاتەوە؛ method فەنکشنێکە کە receiver ـێکی struct ـی هەیە.',
  ],
  rust: [
    'Rust زمانی کامپایل‌کراوە کە memory safety بە ownership دەپارێزێت؛ main خاڵی دەستپێکی پرۆگرامە.',
    'let گۆڕاو دروست دەکات و بە بنەڕەت نەگۆڕاوە؛ mut بۆ گۆڕینی نرخ، let type ـەکان زۆرجار infer دەکات.',
    'Ownership خاوەندارێتی داتا دیاری دەکات؛ borrow بە & داتا بەبێ وەرگرتنی خاوەندارێتی دەخوێنێتەوە.',
    'fn فەنکشن پێناسە دەکات؛ if بڕیار دەدات و for بەسەر iterator ـدا دەگەڕێت.',
    'struct داتای تایبەت پێکدەهێنێت و enum چەند دۆخێکی جیاواز پێناسە دەکات؛ match بۆ جیاکردنەوەی دۆخەکان بەکاردێت.',
  ],
  sql: [
    'SQL زمانی پرسیارکردن لە داتابەیسی پەیوەندیدارە؛ داتا لە خشتەی ڕیز و ستوون ڕێکدەخرێت.',
    'SELECT ستوونەکان و FROM خشتە دیاری دەکات؛ WHERE بۆ مەرج و ORDER BY بۆ ڕیزکردنی ئەنجامەکانە.',
    'INSERT داتا زیاد دەکات، UPDATE داتا دەگۆڕێت و DELETE داتا دەسڕێتەوە؛ لە UPDATE/DELETE بەبێ WHERE ئاگاداربە.',
    'JOIN داتای چەند خشتە بە کلیلە پەیوەندیدارەکان یەکدەخات؛ INNER JOIN و LEFT JOIN دوو جۆری باون.',
    'PRIMARY KEY هەر ڕیزێک جیاواز دەکات و FOREIGN KEY پەیوەندیی نێوان خشتەکان دەپارێزێت.',
  ],
  nodejs: [
    'Node.js ڕێگە بە جێبەجێکردنی JavaScript لە سێرڤەر دەدات؛ npm پەکێج و وابەستەکان بەڕێوەدەبات.',
    'ES Modules بە import/export پەکەج دابەش دەکەن؛ هەر مۆدیول دەتوانێت ئەرکێکی دیاریکراو هەبێت.',
    'fs بۆ کارکردن لەگەڵ فایل و process بۆ زانیاریی پڕۆسە بەکاربهێنە؛ شێوازی async بۆ I/O باشترە.',
    'HTTP server داواکاری و وەڵام بەڕێوەدەبات؛ status code و header ـەکان بۆ ڕوونکردنەوەی دۆخی وەڵام گرنگن.',
    'API بە route داواکاری وەردەگرێت و JSON دەگەڕێنێتەوە؛ Express ڕێکخستنی route و middleware ئاسان دەکات.',
  ],
  vue: [
    'Vue فریم‌وۆرکێکی progressive بۆ ڕووکاری وێبە؛ کۆمپۆنێنت پێکهاتەی HTML، CSS و JavaScript ـە.',
    'Template ڕووکاری پەڕەیە؛ directive ـەکانی v-if، v-for و v-bind ناوەڕۆک و attribute بەڕێوەدەبەن.',
    'داتا بە ref یان data ڕێکدەخرێت؛ event ـەکان بە v-on یان @click و دەستکارییان بە method دەکرێت.',
    'کۆمپۆنێنت دەتوانێت props وەربگرێت و event بۆ باوان بنێرێت؛ ئەمە یارمەتی دووبارە بەکارهێنان دەدات.',
    'Composition API کۆدی پەیوەندیدار لە setup ـدا ڕێکدەخات؛ ref و computed لەکتێبخانەی Vue دێن.',
  ],
  angular: [
    'Angular فریم‌وۆرکێکی تەواوی TypeScript ـە بۆ دروستکردنی ئەپی گەورە؛ CLI پڕۆژە و کۆمپۆنێنت دروست دەکات.',
    'Component لە class و template پێکدێت؛ selector شوێنی بەکارهێنانی کۆمپۆنێنت دیاری دەکات.',
    'Data binding داتا لە TypeScript بۆ template دەگوازێتەوە؛ event binding کردارەکانی بەکارهێنەر دەگرێتەوە.',
    'Service لۆجیکی هاوبەش دەگرێتەوە؛ dependency injection service بە شێوەی پێکهاتەیی بە کۆمپۆنێنت دەدات.',
    'Router گەڕان لەنێوان پەڕەکاندا بەڕێوەدەبات؛ route ـەکان path و component ـی هەر شوێنێک دیاری دەکەن.',
  ],
  bootstrap: [
    'Bootstrap کتێبخانەی CSS ـە کە grid و کۆمپۆنێنتی ئامادەی هەیە؛ class ـەکان بە HTML زیاد دەکرێن.',
    'container و row و col بنەمای grid ـن؛ گۆڕینی col بەپێی breakpoint دیزاین responsive دروست دەکات.',
    'utility class ـەکانی text، color و spacing شێوە بە خێرایی دەگۆڕن؛ جۆری نووسین و contrast بپارێزە.',
    'button، card و alert کۆمپۆنێنتی ئامادەن؛ class ـی گونجاو لە دۆکیومێنتی Bootstrap هەڵبژێرە.',
    'navbar و modal کۆمپۆنێنتی پێکهاتەیی‌ن؛ بۆ کارلێکێکی JavaScript پێویستە فایلەکانی Bootstrap چالاک بن.',
  ],
  django: [
    'Django فریم‌وۆرکی Python ـە کە پێکهاتەی Model-View-Template، ئەدمین و پاراستنی بنەڕەتی پێشکەش دەکات.',
    'URL بە view دەبەسترێتەوە؛ view داواکاری وەردەگرێت و response یان template دەگەڕێنێتەوە.',
    'Template HTML ـە کە داتای view لەناودا پیشان دەدات؛ template tag و filter بۆ پێکهاتە و گۆڕینی داتا بەکاردێن.',
    'Model شێوەی داتابەیس دیاری دەکات؛ migration گۆڕانکاریی model دەگوازێتەوە بۆ داتابەیس.',
    'Form داتا و validation بەڕێوەدەبات؛ admin پەڕەی بەڕێوەبردنی داتا بە خۆکار دروست دەکات.',
  ],
  laravel: [
    'Laravel فریم‌وۆرکی PHP ـە کە routing، ORM، template و migration لە یەک شوێن کۆدەکاتەوە.',
    'Route داواکاریی URL بە action دەبەستێتەوە؛ controller بۆ ڕێکخستنی لۆجیکی route بەکاربهێنە.',
    'Blade template ـی Laravel ـە؛ layout و component بۆ دووبارە بەکارهێنانی پێکهاتەی وێب بەسوودن.',
    'Migration مێژووی گۆڕانکاریی خشتەکانە و Eloquent ORM داتابەیس بە model ـەوە پەیوەست دەکات.',
    'Form request بە validation داتا دەپشکنێت؛ CSRF token و escape ـکردنی output لە پاراستنی فۆرم گرنگن.',
  ],
  mongodb: [
    'MongoDB داتابەیسی document ـە؛ داتا بە شێوەی BSON لە collection ـدا هەڵدەگیرێت، نەک خشتەی جێگیر.',
    'Database لە collection و collection لە document پێکدێت؛ document ـەکان دەتوانن پێکهاتەی جیاوازیان هەبێت.',
    'insertOne داتا زیاد دەکات و find بە فلتەر بەدوای document دەگەڕێت؛ ObjectId ناسنامەیەکی تایبەتە.',
    'updateOne بە $set خانەیەک دەگۆڕێت و deleteOne داتا دەسڕێتەوە؛ فلتەرێکی ورد دابنێ.',
    'Aggregation لە pipeline ـی stage ـەکاندا داتا فلتەر و کۆدەکاتەوە؛ $match و $group لە پێکهاتە باوەکانن.',
  ],
  git: [
    'Git سیستەمی بەڕێوەبردنی وەشانی کۆدە؛ repository مێژووی گۆڕانکارییەکان لەخۆدەگرێت.',
    'git add گۆڕانکاری بۆ stage دەبات و git commit خاڵێکی مێژوویی دروست دەکات؛ پەیامی commit ڕوون بنووسە.',
    'Branch بۆ گەشەپێدانی سەربەخۆی feature ـە؛ merge گۆڕانکاریی branch ـەکان یەکدەخاتەوە.',
    'remote repository وەک GitHub ـە؛ push گۆڕانکاری دەنێرێت و pull گۆڕانکاریی نوێ وەردەگرێت.',
    'Conflict کاتێک ڕوودەدات هەردوو branch هەمان هێڵیان گۆڕیوە؛ بە دەستی چارەسەری بکە و دووبارە commit بکە.',
  ],
  linux: [
    'Terminal ڕێگای فەرمان نووسین بۆ کارکردن لەگەڵ سیستەمی فایل و ئامرازەکانی Linux ـە.',
    'pwd شوێنی ئێستا و ls ناوەڕۆکی پۆل دەبینێت؛ cd شوێن دەگۆڕێت و mkdir پۆل دروست دەکات.',
    'Permission ـەکانی r/w/x دیاری دەکەن کێ دەتوانێت فایل بخوێنێتەوە، بینووسێت یان جێبەجێی بکات.',
    'ps و top پڕۆسەکان دەبینن؛ package manager وەک apt بۆ دامەزراندن و نوێکردنەوەی پەکێج بەکاردێت.',
    'Shell script کۆمەڵە فەرمانێک لە فایلدا کۆدەکاتەوە؛ #!/bin/bash و permission ـی execute بنەمای جێبەجێکردنن.',
  ],
  docker: [
    'Docker ئەپ و وابەستەکانی لە container ـدا جیاواز دەکات؛ image نەخشەی container ـە.',
    'docker build image دروست دەکات و docker run container جێبەجێ دەکات؛ container لە ژینگەی جیاواز کار دەکات.',
    'Dockerfile هەنگاوەکانی دروستکردنی image دیاری دەکات؛ base image، COPY و CMD لە فەرمانە سەرەکییەکانن.',
    'Volume داتای دەرەکی دەپارێزێت و network پەیوەندیی نێوان container ـەکان ڕێکدەخات.',
    'Compose چەند خزمەتگوزارییەک لە YAML پێکەوە دەهێنێت؛ docker compose up بۆ دەستپێکردنی stack ـەکەیە.',
  ],
  kotlin: [
    'Kotlin زمانێکی concise و type-safe ـە کە لە Android و JVM بەکاردێت؛ main خاڵی دەستپێکی پرۆگرامە.',
    'val بۆ نرخێکی نەگۆڕ و var بۆ گۆڕاو بەکاردێت؛ null safety ڕێگری لە null ـی نەخوازراو دەکات.',
    'fun فەنکشن دروست دەکات؛ پارامەتەر و return type دیاری بکە و default argument بۆ نرخە بنەڕەتییەکان دابنێ.',
    'class و data class داتا و کردار ڕێکدەخەن؛ data class بۆ object ـی داتا-تەنها سوودمەندە.',
    'List و Map کۆمەڵەی داتا هەڵدەگرن؛ lambda و higher-order function بۆ فلتەر و گۆڕینی دانەکان بەکاربهێنە.',
  ],
  swift: [
    'Swift زمانی type-safe ـە بۆ پڕۆژەکانی Apple؛ زۆرجار لەگەڵ SwiftUI یان UIKit بۆ ئەپی iOS بەکاردێت.',
    'let constant ـە و var گۆڕاوە؛ Optional بە ? نیشان دەدرێت و پێویستە بە شێوەی پارێزراو لێی دەرهێنرێت.',
    'func فەنکشن دروست دەکات؛ parameter label و return type خوێندنەوە و بەکارهێنانی ڕوونتر دەکەن.',
    'Array ڕیز و Dictionary کۆمەڵەی key/value ـە؛ Set بۆ دانەی دووبارە نەبوو بەکاردێت.',
    'struct و class پێکهاتەی تایبەت دروست دەکەن؛ struct بۆ value type و class بۆ reference type ـە.',
  ],
  c: [
    'C زمانی low-level ـی خێرایە؛ compiler کۆدەکە دەگۆڕێت بۆ فایلێکی جێبەجێکراو و main دەستپێکی پرۆگرامە.',
    'int، char و float جۆری داتان؛ printf دەرئەنجام و scanf داتا وەردەگرێت.',
    'if/else مەرج و for/while دووبارەکردنەوە بەڕێوەدەبەن؛ scope و سنووری loop بە وردی پشکنین بکە.',
    'Function کۆد دابەش دەکات؛ prototype جۆری گەڕاوە و پارامەتەر پێش بەکارهێنان ڕادەگەیەنێت.',
    'Array دانەی هەمان جۆر لە شوێنی بیرگەی بەردەوامدا هەڵدەگرێت؛ pointer ناونیشانی بیرگەی نرخێک دەگرێت.',
  ],
};

export const COURSE_LESSON_EXAMPLES = {
  html: [
    { title: 'پەڕەی بنەڕەتی', code: '<!doctype html>\n<html lang="ckb" dir="rtl">\n  <head><meta charset="UTF-8"><title>پەڕەی من</title></head>\n  <body><h1>سڵاو جیهان!</h1></body>\n</html>' },
    { title: 'سەردێڕ و دەق', code: '<h1>ناونیشانی سەرەکی</h1>\n<h2>بابەتێک</h2>\n<p>ئەمە پارەگرافێکی نموونەییە.</p>\n<strong>دەقی گرنگ</strong>' },
    { title: 'بەستەر و وێنە', code: '<a href="https://example.com">سەردانی وێبسایت</a>\n<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80" alt="وێنەی سروشت" style="width:100%;max-width:360px;border-radius:12px">' },
    { title: 'لیست و خشتە', code: '<ul><li>HTML</li><li>CSS</li></ul>\n<table><tr><th>زمان</th><th>ئاست</th></tr><tr><td>HTML</td><td>سەرەتایی</td></tr></table>' },
    { title: 'فۆرم', code: `<form class="demo-form">
  <h2>پەیوەندی</h2>
  <label for="email">ئیمەیڵ</label>
  <input id="email" name="email" type="email" required>
  <button type="button" onclick="document.querySelector('#form-result').textContent='ئیمەیڵ وەرگیرا'">ناردن</button>
</form>
<p id="form-result" role="status"></p>` },
  ],
  css: [
    { title: 'Selector و ڕەنگ', code: 'h1 {\n  color: #2563eb;\n  text-align: center;\n}' },
    { title: 'فۆنت و پشتەوە', code: 'body {\n  font-family: system-ui, sans-serif;\n  background-color: #f8fafc;\n  color: #0f172a;\n}' },
    { title: 'Box Model', code: '.card {\n  width: 280px;\n  padding: 20px;\n  border: 1px solid #cbd5e1;\n  margin: 16px;\n  box-sizing: border-box;\n}' },
    { title: 'Flexbox', code: '.menu {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}' },
    { title: 'Grid و Responsive', code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}' },
  ],
  javascript: [
    { title: 'گۆڕاو و دەرئەنجام', code: "const name = 'Diyar';\nconsole.log(`Hello, ${name}!`);" },
    { title: 'جۆرەکانی داتا', code: "const title = 'وانە';\nconst count = 3;\nconst isOpen = true;\nconst topics = ['HTML', 'CSS'];" },
    { title: 'مەرج و لووپ', code: "const scores = [80, 95, 72];\nfor (const score of scores) {\n  if (score >= 80) console.log('سەرکەوتوو');\n}" },
    { title: 'فەنکشن', code: "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(4, 6));" },
    { title: 'DOM و ڕووداو', code: "const button = document.querySelector('#show');\nbutton.addEventListener('click', () => {\n  document.querySelector('#message').textContent = 'سڵاو!';\n});" },
  ],
  python: [
    { title: 'یەکەم پرۆگرام', code: "def greet(name):\n    print(f'سڵاو {name}!')\n\n\ngreet('جیهان')" },
    { title: 'گۆڕاو و جۆری داتا', code: "name = 'Diyar'\nage = 20\nis_learning = True\nprint(type(name), type(age))" },
    { title: 'List و Dictionary', code: "student = {'name': 'Diyar', 'score': 95}\ntopics = ['HTML', 'CSS']\nprint(student['name'], topics[0])" },
    { title: 'مەرج و لووپ', code: "for score in [70, 90, 85]:\n    if score >= 80:\n        print('سەرکەوتوو:', score)" },
    { title: 'Function و Module', code: "from math import sqrt\n\ndef square_root(number):\n    return sqrt(number)\n\nprint(square_root(81))" },
  ],
  react: [
    { title: 'کۆمپۆنێنتی React', code: "export default function App() {\n  return <h1>سڵاو React!</h1>;\n}" },
    { title: 'JSX', code: "function Course() {\n  const title = 'فێربوونی React';\n  return <article><h2>{title}</h2><p>وانەی سەرەتایی</p></article>;\n}" },
    { title: 'Props', code: "function Greeting({ name }) {\n  return <p>سڵاو {name}!</p>;\n}\n\n<Greeting name=\"Diyar\" />" },
    { title: 'State', code: "import { useState } from 'react';\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}" },
    { title: 'فۆرم و Event', code: "import { useState } from 'react';\n\nfunction NameForm() {\n  const [name, setName] = useState('');\n  return <input value={name} onChange={(event) => setName(event.target.value)} />;\n}" },
  ],
  tailwind: [
    { title: 'Utility Class ـەکان', type: 'کلاسەکان', description: 'کلاسەکان بۆ margin، padding و قەبارەی دەق لە HTML ڕاستەوخۆ بەکاربهێنە.', code: '<section class="m-4 rounded-xl p-6">\n  <h2 class="text-xl font-bold">وانەی نوێ</h2>\n</section>' },
    { title: 'ڕیزکردن بە Flex', type: 'Flexbox', description: 'Flexbox بۆ ڕیزکردنی ناوەڕۆک و دانانی بۆشایی لەنێوان ئەلیمانتەکان بەکاربهێنە.', code: '<nav class="flex items-center justify-between gap-4">\n  <a class="font-bold">لۆگۆ</a>\n  <button class="rounded-lg px-4 py-2">چوونەژوورەوە</button>\n</nav>' },
    { title: 'ڕەنگ و پێوانە', type: 'ڕەنگ', description: 'کلاسەکانی ڕەنگ و پێوانە بەکاردێن بۆ دروستکردنی contrast و بۆشایی.', code: '<article class="rounded-2xl bg-indigo-50 p-6 text-slate-900">\n  <h2 class="text-2xl font-bold text-indigo-700">سڵاو!</h2>\n  <p class="mt-2 text-slate-600">فێربوون بە هەنگاو.</p>\n</article>' },
    { title: 'Responsive Design', type: 'Responsive', description: 'پێشگری sm و md دەڵێن کەلاسەکە لە کام قەبارەی شاشەدا چالاک بێت.', code: '<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">\n  <article class="rounded-xl bg-white p-5 shadow">کارت ١</article>\n  <article class="rounded-xl bg-white p-5 shadow">کارت ٢</article>\n  <article class="rounded-xl bg-white p-5 shadow">کارت ٣</article>\n</div>' },
    { title: 'Hover و Dark Mode', type: 'Interaction', description: 'پێشگری hover: و dark: شێوەی ئەلیمانت لە کاتی کارلێک و تیمی تاریک دەگۆڕن.', code: '<button class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 dark:bg-blue-400 dark:text-slate-950">\n  کلیک بکە\n</button>' },
  ],
  php: [
    { title: 'یەکەم PHP', code: "<?php\n$name = 'جیهان';\necho \"سڵاو $name!\";" },
    { title: 'گۆڕاو و دەرهێنان', code: "<?php\n$title = 'فێرگە';\n$lessonCount = 5;\necho $title . ': ' . $lessonCount;" },
    { title: 'مەرج و Loop', code: "<?php\n$scores = [70, 90, 85];\nforeach ($scores as $score) {\n    if ($score >= 80) echo \"سەرکەوتوو: $score\\n\";\n}" },
    { title: 'Function و Array', code: "<?php\nfunction total(array $scores): int {\n    return array_sum($scores);\n}\necho total([10, 20, 30]);" },
    { title: 'وەرگرتنی داتای فۆرم', code: "<?php\n$name = trim($_POST['name'] ?? '');\nif ($name !== '') {\n    echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');\n}" },
  ],
  csharp: [
    { title: 'یەکەم پرۆگرام', code: "using System;\n\nConsole.WriteLine(\"سڵاو C#!\");", output: 'سڵاو C#!' },
    { title: 'جۆری داتا', code: "string name = \"Diyar\";\nint lessons = 5;\nbool isReady = true;\nConsole.WriteLine($\"{name}: {lessons}\");", output: 'Diyar: 5' },
    { title: 'مەرج و Loop', code: "int[] scores = { 70, 90, 85 };\nforeach (int score in scores)\n{\n    if (score >= 80) Console.WriteLine(score);\n}", output: '90\n85' },
    { title: 'Method', code: "static int Add(int a, int b)\n{\n    return a + b;\n}\n\nConsole.WriteLine(Add(4, 6));", output: '10' },
    { title: 'Class و List', code: "using System;\nusing System.Collections.Generic;\n\nclass Program {\n  static void Main() {\n    var courses = new List<Course> { new Course() };\n    Console.WriteLine(courses[0].Name);\n  }\n}\n\nclass Course { public string Name { get; set; } = \"HTML\"; }", output: 'HTML' },
  ],
  typescript: [
    { title: 'دەستپێک بە TypeScript', code: "const courseName: string = 'TypeScript';\nconst lessonCount: number = 5;\nconsole.log(courseName, lessonCount);" },
    { title: 'جۆری بنەڕەتی', code: "let title: string = 'وانە';\nlet completed: boolean = false;\nlet score: number | null = null;" },
    { title: 'Interface و Type', code: "interface Student {\n  name: string;\n  score?: number;\n}\nconst student: Student = { name: 'Diyar' };" },
    { title: 'Function و Type', code: "function add(a: number, b: number): number {\n  return a + b;\n}\nconst result = add(4, 6);" },
    { title: 'Class و Generic', code: "class Box<T> {\n  constructor(public value: T) {}\n}\nconst scoreBox = new Box<number>(95);" },
  ],
  java: [
    { title: 'یەکەم Java', code: "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"سڵاو Java!\");\n  }\n}" },
    { title: 'گۆڕاو و داتا', code: "String name = \"Diyar\";\nint lessons = 5;\nboolean active = true;\nSystem.out.println(name + \": \" + lessons);" },
    { title: 'مەرج و Loop', code: "int[] scores = {70, 90, 85};\nfor (int score : scores) {\n  if (score >= 80) System.out.println(score);\n}" },
    { title: 'Method', code: "static int add(int a, int b) {\n  return a + b;\n}\n// add(4, 6) returns 10" },
    { title: 'Class و Object', code: "class Course {\n  String name;\n  Course(String name) { this.name = name; }\n}\nCourse course = new Course(\"Java\");" },
  ],
  cpp: [
    { title: 'یەکەم C++', code: "#include <iostream>\nint main() {\n  std::cout << \"سڵاو C++!\";\n  return 0;\n}" },
    { title: 'داتا و Input/Output', code: "#include <iostream>\n#include <string>\nstd::string name = \"Diyar\";\nint lessons = 5;\nstd::cout << name << \": \" << lessons;" },
    { title: 'مەرج و Loop', code: "int scores[] = {70, 90, 85};\nfor (int score : scores) {\n  if (score >= 80) std::cout << score << '\\n';\n}" },
    { title: 'Function', code: "int add(int a, int b) {\n  return a + b;\n}\n// add(4, 6) returns 10" },
    { title: 'Array و Vector', code: "#include <vector>\nstd::vector<std::string> topics = {\"HTML\", \"CSS\"};\ntopics.push_back(\"C++\");\nfor (const auto& topic : topics) std::cout << topic << '\\n';" },
  ],
  go: [
    { title: 'یەکەم Go', code: "package main\nimport \"fmt\"\nfunc main() {\n  fmt.Println(\"سڵاو Go!\")\n}" },
    { title: 'گۆڕاو و داتا', code: "name := \"Diyar\"\nlessons := 5\nactive := true\nfmt.Println(name, lessons, active)" },
    { title: 'مەرج و Loop', code: "for _, score := range []int{70, 90, 85} {\n  if score >= 80 {\n    fmt.Println(score)\n  }\n}" },
    { title: 'Function', code: "func add(a int, b int) int {\n  return a + b\n}\n// add(4, 6) returns 10" },
    { title: 'Struct و Method', code: "type Course struct { Name string }\nfunc (c Course) Label() string { return \"Course: \" + c.Name }\ncourse := Course{Name: \"Go\"}\nfmt.Println(course.Label())" },
  ],
  rust: [
    { title: 'یەکەم Rust', code: "fn main() {\n    println!(\"سڵاو Rust!\");\n}" },
    { title: 'گۆڕاو و جۆرەکان', code: "let name: &str = \"Diyar\";\nlet lessons: i32 = 5;\nlet is_ready: bool = true;\nprintln!(\"{name}: {lessons} ({is_ready})\");" },
    { title: 'Ownership و Borrow', code: "fn print_name(name: &String) {\n    println!(\"{name}\");\n}\nlet name = String::from(\"Rust\");\nprint_name(&name);" },
    { title: 'Function و Control Flow', code: "fn passed(score: i32) -> bool {\n    if score >= 80 { true } else { false }\n}\nfor score in [70, 90, 85] { println!(\"{}\", passed(score)); }" },
    { title: 'Struct و Enum', code: "struct Course { name: String }\nenum Level { Beginner, Advanced }\nlet course = Course { name: String::from(\"Rust\") };\nlet level = Level::Beginner;" },
  ],
  sql: [
    { title: 'Table و داتا', code: "CREATE TABLE courses (\n  id INTEGER PRIMARY KEY,\n  name VARCHAR(80) NOT NULL,\n  level VARCHAR(20)\n);" },
    { title: 'SELECT و WHERE', code: "SELECT name, level\nFROM courses\nWHERE level = 'beginner'\nORDER BY name;" },
    { title: 'INSERT و UPDATE', code: "INSERT INTO courses (id, name, level) VALUES (1, 'HTML', 'beginner');\nUPDATE courses SET level = 'intermediate' WHERE id = 1;" },
    { title: 'JOIN', code: "SELECT students.name, courses.name AS course\nFROM students\nJOIN enrollments ON enrollments.student_id = students.id\nJOIN courses ON courses.id = enrollments.course_id;" },
    { title: 'Relationship', code: "CREATE TABLE enrollments (\n  student_id INTEGER REFERENCES students(id),\n  course_id INTEGER REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);" },
  ],
  nodejs: [
    { title: 'دەستپێک بە Node.js', code: "const message = 'سڵاو Node.js!';\nconsole.log(message);\nconsole.log(process.version);" },
    { title: 'Modules', code: "import { readFile } from 'node:fs/promises';\nconst text = await readFile('README.md', 'utf8');\nconsole.log(text.slice(0, 40));" },
    { title: 'فایل و پڕۆسە', code: "import { writeFile } from 'node:fs/promises';\nawait writeFile('notes.txt', 'وانەی نوێ');\nconsole.log('فایل نووسرا');" },
    { title: 'HTTP Server', code: "import { createServer } from 'node:http';\ncreateServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('سڵاو!');\n}).listen(3000);" },
    { title: 'API Route', code: "app.get('/api/courses', (req, res) => {\n  res.json([{ id: 1, name: 'HTML' }]);\n});" },
  ],
  vue: [
    { title: 'دەستپێک بە Vue', code: "<script setup>\nconst message = 'سڵاو Vue!';\n</script>\n<template><h1>{{ message }}</h1></template>" },
    { title: 'Template و Directive', code: "<template>\n  <p v-if=\"isReady\">ئامادەیە</p>\n  <ul><li v-for=\"item in items\" :key=\"item\">{{ item }}</li></ul>\n</template>" },
    { title: 'Data و Event', code: "<script setup>\nimport { ref } from 'vue';\nconst count = ref(0);\n</script>\n<template><button @click=\"count++\">{{ count }}</button></template>" },
    { title: 'Component و Props', code: "<script setup>\ndefineProps({ title: String });\n</script>\n<template><h2>{{ title }}</h2></template>" },
    { title: 'Composition API', code: "<script setup>\nimport { computed, ref } from 'vue';\nconst count = ref(2);\nconst doubled = computed(() => count.value * 2);\n</script>" },
  ],
  angular: [
    { title: 'دەستپێک بە Angular', code: "import { Component } from '@angular/core';\n@Component({ selector: 'app-root', template: '<h1>سڵاو Angular!</h1>' })\nexport class AppComponent {}" },
    { title: 'Component و Template', code: "@Component({\n  selector: 'app-course',\n  template: '<h2>{{ title }}</h2>'\n})\nexport class CourseComponent { title = 'HTML'; }" },
    { title: 'Data Binding', code: "<input [(ngModel)]=\"name\" placeholder=\"ناو\" />\n<p>سڵاو {{ name }}!</p>\n<button (click)=\"name = ''\">پاککردنەوە</button>" },
    { title: 'Service', code: "@Injectable({ providedIn: 'root' })\nexport class CourseService {\n  getCourses() { return ['HTML', 'CSS']; }\n}" },
    { title: 'Routing', code: "const routes: Routes = [\n  { path: '', component: HomeComponent },\n  { path: 'courses', component: CoursesComponent }\n];" },
  ],
  bootstrap: [
    { title: 'دەستپێک بە Bootstrap', code: '<button class="btn btn-primary">دەستپێبکە</button>\n<div class="alert alert-success mt-3">سەرکەوتوو بوو!</div>' },
    { title: 'Grid System', code: '<div class="container"><div class="row g-3">\n  <div class="col-12 col-md-6">ستوونی یەکەم</div>\n  <div class="col-12 col-md-6">ستوونی دووەم</div>\n</div></div>' },
    { title: 'ڕەنگ و نووسین', code: '<h2 class="text-primary fw-bold">ناونیشانی وانە</h2>\n<p class="text-secondary">ڕوونکردنەوەی بابەت</p>\n<span class="badge text-bg-success">نوێ</span>' },
    { title: 'Button و Card', code: '<div class="card" style="max-width: 20rem">\n  <div class="card-body"><h5 class="card-title">HTML</h5>\n  <p class="card-text">دەستپێک بە وێب</p><a class="btn btn-primary">بخوێنەوە</a></div>\n</div>' },
    { title: 'Navbar و Modal', code: '<nav class="navbar navbar-expand-lg bg-body-tertiary">\n  <div class="container"><a class="navbar-brand" href="#">فێرگە</a>\n  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">مێنیو</button></div>\n</nav>' },
  ],
  django: [
    { title: 'دەستپێک بە Django', code: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse('سڵاو Django!')" },
    { title: 'URL و View', code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [path('courses/', views.course_list, name='courses')]" },
    { title: 'Template', code: '<h1>{{ course.title }}</h1>\n<ul>{% for lesson in lessons %}\n  <li>{{ lesson.title }}</li>\n{% endfor %}</ul>' },
    { title: 'Model و Database', code: "from django.db import models\n\nclass Course(models.Model):\n    title = models.CharField(max_length=100)\n    created_at = models.DateTimeField(auto_now_add=True)" },
    { title: 'Form و Admin', code: "from django import forms\nfrom .models import Course\n\nclass CourseForm(forms.ModelForm):\n    class Meta:\n        model = Course\n        fields = ['title']" },
  ],
  laravel: [
    { title: 'دەستپێک بە Laravel', code: "Route::get('/', function () {\n    return 'سڵاو Laravel!';\n});" },
    { title: 'Route و Controller', code: "Route::get('/courses', [CourseController::class, 'index']);\n\npublic function index() {\n    return view('courses.index');\n}" },
    { title: 'Blade Template', code: "<h1>{{ $course->title }}</h1>\n@foreach ($lessons as $lesson)\n  <p>{{ $lesson->title }}</p>\n@endforeach" },
    { title: 'Migration و Model', code: "Schema::create('courses', function (Blueprint $table) {\n    $table->id();\n    $table->string('title');\n    $table->timestamps();\n});" },
    { title: 'Form Validation', code: "$validated = $request->validate([\n    'title' => ['required', 'string', 'max:100'],\n]);\nCourse::create($validated);" },
  ],
  mongodb: [
    { title: 'Database و Collection', code: "use('learning');\ndb.createCollection('courses');\nshow collections;" },
    { title: 'Insert و Find', code: "db.courses.insertOne({ title: 'HTML', level: 'beginner' });\ndb.courses.find({ level: 'beginner' });" },
    { title: 'Filter و Sort', code: "db.courses.find({ level: 'beginner' }, { title: 1 })\n  .sort({ title: 1 })\n  .limit(10);" },
    { title: 'Update و Delete', code: "db.courses.updateOne({ title: 'HTML' }, { $set: { level: 'intro' } });\ndb.courses.deleteOne({ title: 'Old course' });" },
    { title: 'Aggregation', code: "db.enrollments.aggregate([\n  { $group: { _id: '$courseId', students: { $sum: 1 } } },\n  { $sort: { students: -1 } }\n]);" },
  ],
  git: [
    { title: 'Repository', code: "git init\ngit status\ngit add README.md\ngit commit -m \"دەستپێکی پرۆژە\"" },
    { title: 'Commit', code: "git add src/\ngit diff --cached\ngit commit -m \"زیادکردنی وانەی HTML\"" },
    { title: 'Branch و Merge', code: "git switch -c feature/course-list\n# گۆڕانکارییەکان بکە\n git switch main\ngit merge feature/course-list" },
    { title: 'Remote و GitHub', code: "git remote add origin https://github.com/user/project.git\ngit push -u origin main\ngit pull --rebase origin main" },
    { title: 'چارەسەری Conflict', code: "git status\n# conflict ـەکە لە فایلەکان چارەسەر بکە\ngit add src/\ngit commit -m \"چارەسەرکردنی conflict\"" },
  ],
  linux: [
    { title: 'Terminal', code: "pwd\nwhoami\nuname -a" },
    { title: 'فەرمانەکانی فایل', code: "mkdir -p project/src\ncd project\ntouch README.md\nls -la" },
    { title: 'Permission', code: "chmod 644 README.md\nchmod +x deploy.sh\nls -l deploy.sh" },
    { title: 'پڕۆسە و پەکێج', code: "ps aux | head\n# لە Ubuntu/Debian\nsudo apt update\nsudo apt install git" },
    { title: 'Shell Script', code: "#!/usr/bin/env bash\nset -e\nprintf 'سڵاو %s\\n' \"${USER}\"\nmkdir -p build" },
  ],
  docker: [
    { title: 'دەستپێک بە Docker', code: "docker --version\ndocker run hello-world\ndocker ps -a" },
    { title: 'Image و Container', code: "docker pull nginx:alpine\ndocker run -d --name web -p 8080:80 nginx:alpine\ndocker logs web" },
    { title: 'Dockerfile', code: "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nCMD [\"npm\", \"start\"]" },
    { title: 'Volume و Network', code: "docker volume create app-data\ndocker network create app-net\ndocker run -d --name db --network app-net -v app-data:/data mongo" },
    { title: 'Docker Compose', code: "services:\n  web:\n    build: .\n    ports: [\"3000:3000\"]\n  db:\n    image: mongo:7\n    volumes: [\"db-data:/data/db\"]\nvolumes:\n  db-data:" },
  ],
  kotlin: [
    { title: 'دەستپێک بە Kotlin', code: "fun main() {\n    println(\"سڵاو Kotlin!\")\n}" },
    { title: 'گۆڕاو و Null Safety', code: "val name: String = \"Diyar\"\nvar score: Int? = null\nscore = 95\nprintln(\"$name: ${score ?: 0}\")" },
    { title: 'Function', code: "fun add(a: Int, b: Int): Int = a + b\nfun greet(name: String = \"جیهان\") = \"سڵاو $name!\"\nprintln(add(4, 6))" },
    { title: 'Class و Data Class', code: "data class Course(val name: String, val lessons: Int)\nval course = Course(\"Kotlin\", 5)\nprintln(course.name)" },
    { title: 'Collection و Lambda', code: "val scores = listOf(70, 90, 85)\nval passed = scores.filter { it >= 80 }\nprintln(passed)" },
  ],
  swift: [
    { title: 'دەستپێک بە Swift', code: "let greeting = \"سڵاو Swift!\"\nprint(greeting)" },
    { title: 'گۆڕاو و Optional', code: "let name = \"Diyar\"\nvar score: Int? = nil\nscore = 95\nprint(\"\\(name): \\(score ?? 0)\")" },
    { title: 'Function', code: "func add(_ a: Int, _ b: Int) -> Int {\n    a + b\n}\nprint(add(4, 6))" },
    { title: 'Array و Dictionary', code: "var topics = [\"HTML\", \"CSS\"]\ntopics.append(\"Swift\")\nlet course = [\"name\": \"Swift\", \"lessons\": \"5\"]\nprint(topics, course)" },
    { title: 'Struct و Class', code: "struct Course {\n    let name: String\n    var lessons: Int\n}\nlet course = Course(name: \"Swift\", lessons: 5)" },
  ],
  c: [
    { title: 'دەستپێک بە C', code: "#include <stdio.h>\nint main(void) {\n    printf(\"Hello, C!\\n\");\n    return 0;\n}" },
    { title: 'گۆڕاو و printf', code: "#include <stdio.h>\nint main(void) {\n    int lessons = 5;\n    printf(\"وانەکان: %d\\n\", lessons);\n    return 0;\n}" },
    { title: 'مەرج و Loop', code: "int scores[] = {70, 90, 85};\nfor (int i = 0; i < 3; i++) {\n    if (scores[i] >= 80) printf(\"%d\\\\n\", scores[i]);\n}" },
    { title: 'Function', code: "int add(int a, int b) {\n    return a + b;\n}\n// add(4, 6) returns 10" },
    { title: 'Array و Pointer', code: "int score = 95;\nint *score_ptr = &score;\nprintf(\"%d\\\\n\", *score_ptr);" },
  ],
};

export function getCourseLessonExample(courseId, lessonIndex) {
  const examples = COURSE_LESSON_EXAMPLES[courseId];
  if (!examples || !examples[lessonIndex]) {
    throw new Error(`Missing lesson example for course "${courseId}" at index ${lessonIndex}.`);
  }
  return examples[lessonIndex];
}

export const TAILWIND_EXAMPLES = [
  {
    id: 'navbar', title: 'ناڤبارێکی سادە', type: 'ناڤبار',
    description: 'لۆگۆ، بەستەرەکان و دوگمەی چوونەژوورەوە لە Flexbox ڕیز دەکات.',
    code: `<nav class="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
  <a href="#" class="text-xl font-bold text-cyan-400">DevLearn</a>
  <div class="hidden gap-6 md:flex">
    <a href="#" class="hover:text-cyan-300">سەرەتا</a>
    <a href="#" class="hover:text-cyan-300">وانەکان</a>
    <a href="#" class="hover:text-cyan-300">پەیوەندی</a>
  </div>
  <button class="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950">چوونەژوورەوە</button>
</nav>`,
  },
  {
    id: 'sidebar', title: 'ناڤیگەیشنی لایەن', type: 'ناڤبار',
    description: 'مێنیوی لایەن بۆ داشبۆرد؛ لە شاشەی بچووکدا بەشەکە دەشاردرێتەوە.',
    code: `<div class="flex min-h-64 bg-slate-100">
  <aside class="hidden w-56 shrink-0 bg-slate-900 p-5 text-white sm:block">
    <p class="mb-6 text-lg font-bold text-cyan-300">داشبۆرد</p>
    <nav class="space-y-2">
      <a class="block rounded-lg bg-slate-800 px-3 py-2" href="#">پوختە</a>
      <a class="block rounded-lg px-3 py-2 hover:bg-slate-800" href="#">وانەکان</a>
      <a class="block rounded-lg px-3 py-2 hover:bg-slate-800" href="#">ڕێکخستن</a>
    </nav>
  </aside>
  <main class="p-6"><h2 class="text-2xl font-bold text-slate-800">بەخێربێیت!</h2><p class="mt-2 text-slate-600">ناوەڕۆکی داشبۆرد لێرەیە.</p></main>
</div>`,
  },
  {
    id: 'slider', title: 'سلایدەر / Carousel', type: 'سلایدەر',
    description: 'نموونەی سلایدەر بە دوگمەی پێشوو و دواتر؛ جاڤاسکریپتی ناو preview کار دەکات.',
    code: `<div class="mx-auto max-w-xl rounded-2xl bg-slate-900 p-8 text-center text-white">
  <p class="text-sm text-cyan-300">وانەی <span id="number">1</span> / 3</p>
  <h2 id="slide-title" class="my-8 text-3xl font-bold">فێربوونی HTML</h2>
  <div class="flex justify-between">
    <button onclick="move(-1)" class="rounded-lg bg-slate-700 px-4 py-2">پێشوو</button>
    <button onclick="move(1)" class="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950">دواتر</button>
  </div>
</div>
<script>
  const slides = ['فێربوونی HTML', 'دیزاینی CSS', 'JavaScript فێربە'];
  let current = 0;
  function move(direction) {
    current = (current + direction + slides.length) % slides.length;
    document.getElementById('slide-title').textContent = slides[current];
    document.getElementById('number').textContent = current + 1;
  }
</script>`,
  },
  {
    id: 'modal', title: 'مۆدال', type: 'مۆدال',
    description: 'مۆدالێک بە دوگمە دەکرێتەوە و دەتوانرێت دابخرێت.',
    code: `<div class="flex justify-center p-10">
  <button onclick="document.getElementById('modal').classList.remove('hidden')" class="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white">کردنەوەی مۆدال</button>
</div>
<div id="modal" class="fixed inset-0 hidden flex items-center justify-center bg-slate-950/60 p-4" onclick="if(event.target===this)this.classList.add('hidden')">
  <section class="w-full max-w-sm rounded-2xl bg-white p-6 text-slate-800 shadow-2xl">
    <h2 class="text-xl font-bold">سڵاو!</h2>
    <p class="my-3 text-slate-600">ئەمە نموونەی مۆدالێکی سادەیە.</p>
    <button onclick="document.getElementById('modal').classList.add('hidden')" class="rounded-lg bg-slate-900 px-4 py-2 text-white">داخستن</button>
  </section>
</div>`,
  },
  {
    id: 'table', title: 'خشتەی داتا', type: 'خشتە',
    description: 'خشتەی responsive بە سەردێڕ و ڕەنگی جیاوازی ڕیزەکان.',
    code: `<div class="overflow-x-auto rounded-xl border border-slate-200">
  <table class="w-full text-right text-sm">
    <thead class="bg-slate-900 text-white"><tr><th class="p-3">ناو</th><th class="p-3">تەکنەلۆژیا</th><th class="p-3">ئاست</th></tr></thead>
    <tbody class="divide-y divide-slate-200">
      <tr class="bg-white"><td class="p-3">ئاوات</td><td class="p-3">HTML</td><td class="p-3 text-emerald-700">سەرەتایی</td></tr>
      <tr class="bg-slate-50"><td class="p-3">هێمن</td><td class="p-3">Tailwind</td><td class="p-3 text-blue-700">ناوەند</td></tr>
      <tr class="bg-white"><td class="p-3">ژیار</td><td class="p-3">React</td><td class="p-3 text-purple-700">پێشکەوتوو</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    id: 'cards', title: 'کارتی وانە', type: 'کارت',
    description: 'کارتەکانی وانە بە CSS Grid و هۆڤەر دیزاین بکە.',
    code: `<div class="grid gap-4 sm:grid-cols-2">
  <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <span class="rounded-lg bg-orange-100 px-2 py-1 text-xs font-bold text-orange-700">HTML</span>
    <h2 class="mt-4 text-xl font-bold text-slate-900">بنەماکانی وێب</h2>
    <p class="mt-2 leading-7 text-slate-600">پێکهاتەی پەڕە بە تاگە سەرەکییەکان دروست بکە.</p>
    <button class="mt-4 font-semibold text-blue-700">خوێندنەوەی وانە ←</button>
  </article>
  <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <span class="rounded-lg bg-cyan-100 px-2 py-1 text-xs font-bold text-cyan-700">Tailwind</span>
    <h2 class="mt-4 text-xl font-bold text-slate-900">دیزاینی خێرا</h2>
    <p class="mt-2 leading-7 text-slate-600">بە utility class ـەکان دیزاینی جوان و responsive دروست بکە.</p>
    <button class="mt-4 font-semibold text-blue-700">خوێندنەوەی وانە ←</button>
  </article>
</div>`,
  },
  {
    id: 'form', title: 'فۆرمی چوونەژوورەوە', type: 'فۆرم',
    description: 'فۆرمێکی سادە بە خانەی ئیمەیڵ، وشەی نهێنی و دوگمە.',
    code: `<form class="mx-auto max-w-sm space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
  <h2 class="text-2xl font-bold text-slate-900">چوونەژوورەوە</h2>
  <label class="block text-sm font-medium text-slate-700">ئیمەیڵ
    <input type="email" placeholder="you@example.com" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
  </label>
  <label class="block text-sm font-medium text-slate-700">وشەی نهێنی
    <input type="password" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
  </label>
  <button class="w-full rounded-lg bg-blue-600 py-2.5 font-bold text-white hover:bg-blue-700">چوونەژوورەوە</button>
</form>`,
  },
];

export const HTML_COMPONENT_EXAMPLES = [
  {
    id: 'html-navbar', title: 'ناڤبار', type: 'پێکهاتە',
    description: 'ناڤیگەیشنێکی semantic بە nav و بەستەرەکان؛ بەستەرەکان لە پەڕەی نموونەدا کار دەکەن.',
    code: `<nav aria-label="ناڤیگەیشن" style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 18px;background:#0f172a;color:white;border-radius:12px">
  <a href="#home" style="color:#67e8f9;font-weight:700;text-decoration:none">فێرگە</a>
  <div style="display:flex;gap:14px">
    <a href="#lessons" style="color:white">وانەکان</a>
    <a href="#about" style="color:white">دەربارە</a>
  </div>
  <button type="button">چوونەژوورەوە</button>
</nav>`,
  },
  {
    id: 'html-modal', title: 'مۆدال و دوگمە', type: 'کارلێک',
    description: 'دوگمەکە dialog دەکاتەوە؛ دوگمەی ناو مۆدال یان کلیک لە دەرەوە دای دەخاتەوە.',
    code: `<button type="button" onclick="document.querySelector('#lesson-dialog').showModal()">کردنەوەی مۆدال</button>
<dialog id="lesson-dialog" style="max-width:360px;border:0;border-radius:16px;padding:24px;box-shadow:0 20px 60px #0f172a55">
  <h2>وانەی نوێ</h2>
  <p>ئەمە مۆدالێکە کە بە تاگی dialog دروست کراوە.</p>
  <button type="button" onclick="document.querySelector('#lesson-dialog').close()">داخستن</button>
</dialog>
<script>
  const dialog = document.querySelector('#lesson-dialog');
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
</script>`,
  },
  {
    id: 'html-table', title: 'خشتەی زانیاری', type: 'داتا',
    description: 'thead و tbody ڕێکخستنی مانادار بۆ خشتەی داتا دروست دەکەن.',
    code: `<table>
  <caption>ئاستی فێرخوازان</caption>
  <thead><tr><th scope="col">ناو</th><th scope="col">وانە</th><th scope="col">ئاست</th></tr></thead>
  <tbody>
    <tr><th scope="row">ئاوات</th><td>HTML</td><td>سەرەتایی</td></tr>
    <tr><th scope="row">هێمن</th><td>CSS</td><td>ناوەند</td></tr>
  </tbody>
</table>`,
  },
  {
    id: 'html-buttons', title: 'دوگمە و ڕووداو', type: 'کارلێک',
    description: 'کلیک لە دوگمە بکە بۆ گۆڕینی دەق؛ button بە type=button فۆرم نانێرێت.',
    code: `<p id="button-message">ئامادەی کلیکە.</p>
<button type="button" onclick="document.querySelector('#button-message').textContent='دوگمەکە کاریکرد!'">
  کلیک بکە
</button>`,
  },
  {
    id: 'html-form', title: 'فۆرم و پشتڕاستکردنەوە', type: 'فۆرم',
    description: 'فۆرم بە label و input، داتاکە ناوخۆیی نیشان دەدات و پەڕەکە نوێ ناکاتەوە.',
    code: `<form id="course-form" class="demo-form">
  <h2>ناوی خویندکار</h2>
  <label for="student-name">ناوت
    <input id="student-name" name="name" required placeholder="ناو بنووسە">
  </label>
  <button id="save-student" type="button">پاشەکەوت</button>
</form>
<p id="form-message" role="status"></p>
<script>
      document.querySelector('#save-student').addEventListener('click', () => {
        const nameInput = document.querySelector('#student-name');
        if (!nameInput.reportValidity()) return;
        document.querySelector('#form-message').textContent = 'بەخێربێیت، ' + nameInput.value + '!';
  });
</script>`,
  },
  {
    id: 'html-cards', title: 'کارت و Grid', type: 'دیزاین',
    description: 'CSS Grid کارتەکان بە شێوەیەکی responsive ڕیز دەکات و کۆدەکە تەنها HTML و CSS ـە.',
    code: `<style>
  .course-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; }
  .course-card { padding:16px; border:1px solid #cbd5e1; border-radius:12px; background:#f8fafc; }
</style>
<div class="course-grid">
  <article class="course-card"><h2>HTML</h2><p>پێکهاتەی پەڕە</p><button>وانەکان</button></article>
  <article class="course-card"><h2>CSS</h2><p>دیزاینی پەڕە</p><button>وانەکان</button></article>
  <article class="course-card"><h2>JavaScript</h2><p>کارلێکی وێب</p><button>وانەکان</button></article>
</div>`,
  },
  {
    id: 'html-accordion', title: 'Accordion', type: 'پێکهاتە',
    description: 'details و summary بەبێ JavaScript ناوەڕۆکی شاراوە دەکەنەوە و دادەخەن.',
    code: `<details>
  <summary>HTML بۆ چی بەکاردێت؟</summary>
  <p>بۆ پێکهاتە و مانای ناوەڕۆکی پەڕەی وێب.</p>
</details>
<details>
  <summary>CSS چی دەکات؟</summary>
  <p>ڕەنگ و شێوەی ئەلیمانتەکانی پەڕە دیاری دەکات.</p>
</details>`,
  },
  {
    id: 'html-slider', title: 'سلایدەر بە دوگمە', type: 'کارلێک',
    description: 'دوگمەکانی پێشوو و دواتر دەق و ژمارەی سلاید دەگۆڕن.',
    code: `<section style="max-width:420px;padding:20px;border-radius:14px;background:#eff6ff;text-align:center">
  <p>سلایدی <span id="slide-index">1</span> لە 3</p>
  <h2 id="slide-title">فێربوونی HTML</h2>
  <button type="button" onclick="moveSlide(-1)">پێشوو</button>
  <button type="button" onclick="moveSlide(1)">دواتر</button>
</section>
<script>
  const slides = ['فێربوونی HTML', 'دیزاینی CSS', 'کارلێکی JavaScript'];
  let currentSlide = 0;
  function moveSlide(direction) {
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    document.querySelector('#slide-title').textContent = slides[currentSlide];
    document.querySelector('#slide-index').textContent = currentSlide + 1;
  }
</script>`,
  },
];

const CSS_COMPONENT_EXAMPLES = [
  {
    id: 'css-navbar', title: 'دیزاینی ناڤبار', type: 'ناڤبار',
    description: 'کۆدی CSS لە کۆنتەینەرێکی ناڤباردا جێبەجێ دەکرێت؛ پێشبینینەکە هەمان selector ـەکان بەکاردەهێنێت.',
    code: '.demo-nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 14px 18px;\n  background: #0f172a;\n  color: white;\n  border-radius: 12px;\n}\n.demo-nav a { color: #67e8f9; }',
    previewCode: '<nav class="demo-nav"><strong>فێرگە</strong><a href="#">وانەکان</a><button>دەستپێبکە</button></nav>',
  },
  {
    id: 'css-modal', title: 'ڕووکاری مۆدال', type: 'مۆدال',
    description: 'شێوازی دەرکەوتنی ناوەڕۆکی dialog بە CSS ڕێکدەخرێت.',
    code: 'dialog {\n  max-width: 360px;\n  border: 0;\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: 0 20px 60px #0f172a55;\n}\ndialog::backdrop { background: #0f172a88; }',
    previewCode: '<dialog open><h2>پەیامی گرنگ</h2><p>ئەمە پێشبینینی ڕووکاری مۆدالە.</p><button>باشە</button></dialog>',
  },
  {
    id: 'css-table', title: 'ڕووکاری خشتە', type: 'خشتە',
    description: 'ڕیز و ستوونەکانی خشتە بە selector و pseudo-class ڕەنگ دەکرێن.',
    code: 'table { width: 100%; border-collapse: collapse; text-align: right; }\nth, td { padding: 10px; border-bottom: 1px solid #cbd5e1; }\nth { background: #dbeafe; }\ntbody tr:nth-child(even) { background: #f8fafc; }',
    previewCode: '<table><thead><tr><th>وانە</th><th>ئاست</th></tr></thead><tbody><tr><td>HTML</td><td>سەرەتایی</td></tr><tr><td>CSS</td><td>ناوەند</td></tr></tbody></table>',
  },
];

export function getCourseExamples(courseId) {
  if (courseId === 'html') {
    return [
      ...HTML_TAGS.map((item) => ({
        id: `tag-${item.name}`,
        title: `<${item.name}>`,
        type: item.category,
        description: item.description,
        code: item.example,
        previewCode: item.example,
        previewHead: item.head,
        previewNote: item.note,
        preview: true,
      })),
      ...HTML_FOUNDATION.examples.map((example, index) => ({
        ...example,
        id: `html-extra-${index}`,
        type: 'نموونەی زیادە',
        previewCode: example.code,
        preview: true,
      })),
      ...HTML_COMPONENT_EXAMPLES.map((example) => ({ ...example, previewCode: example.code, preview: true })),
    ];
  }

  if (courseId === 'tailwind') return TAILWIND_EXAMPLES;

  const lessons = COURSE_LESSON_EXAMPLES[courseId];
  if (!lessons) throw new Error(`Missing examples for course "${courseId}".`);

  if (courseId === 'css') {
    return [
      ...lessons.map((example, index) => ({
        ...example,
        id: `css-lesson-${index}`,
        type: 'وانەی CSS',
        preview: true,
        previewHead: `<style>${example.code}</style>`,
        previewCode: '<main class="demo-card"><h1>پێشبینینی CSS</h1><p>کۆدی CSS ـی سەرەوە لەسەر ئەم ناوەڕۆکە جێبەجێ دەبێت.</p><button>دوگمە</button></main>',
      })),
      ...CSS_COMPONENT_EXAMPLES.map((example) => ({ ...example, preview: true })),
    ];
  }

  return lessons;
}

export function getPreviewDocument(code, { direction = 'rtl', stylesheetUrl = '', headMarkup = '', frameId = '' } = {}) {
  const stylesheet = stylesheetUrl ? `<link rel="stylesheet" href="${stylesheetUrl}">` : '';
  const resizeScript = frameId ? `<script>
  (() => {
    const id = ${JSON.stringify(frameId)};
    const reportSize = () => {
      const body = document.body;
      const height = Math.max(body.scrollHeight, body.getBoundingClientRect().height);
      parent.postMessage({ type: 'akc-preview-size', id, height }, '*');
    };
    const observer = new ResizeObserver(reportSize);
    observer.observe(document.documentElement);
    observer.observe(document.body);
    new MutationObserver(reportSize).observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
    addEventListener('load', reportSize);
    reportSize();
  })();
  </script>` : '';
  const modernPreviewStyle = `<style>body{background:linear-gradient(135deg,#eef5f1 0%,#f8fafc 55%,#edf4ff 100%)!important;background-image:radial-gradient(circle at 85% 12%,rgba(243,193,95,.16),transparent 28%),radial-gradient(circle at 12% 88%,rgba(116,217,174,.18),transparent 32%),linear-gradient(135deg,#eef5f1 0%,#f8fafc 55%,#edf4ff 100%)!important;color:#17211d!important}.demo-card{border-color:#dce7e2!important;border-radius:18px!important;background:rgba(255,255,255,.92)!important;box-shadow:0 16px 35px -22px rgba(15,23,42,.28)!important}.demo-card h1,.demo-card h2,.demo-card h3{color:#1e3a32!important}table,.demo-table{overflow:hidden;border-radius:14px;background:rgba(255,255,255,.9)}th{background:#e9f4ef!important;color:#1e3a32!important}</style>`;
  return `<!doctype html><html lang="ckb" dir="${direction}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${stylesheet}${headMarkup}<style>body{margin:0!important;padding:24px!important;box-sizing:border-box;background:#fff!important;color:#0f172a!important;font:16px/1.7 system-ui,sans-serif!important}body:before{display:none!important}h1,h2,h3,h4,h5,h6{font-weight:bolder;margin-block:0.67em}h1{font-size:2em}h2{font-size:1.5em}h3{font-size:1.17em}h4{font-size:1em}h5{font-size:0.83em}h6{font-size:0.67em}img,video,iframe,canvas,svg{max-width:100%}button{cursor:pointer}.demo-card{box-sizing:border-box;margin:0;padding:20px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a}.demo-card h1,.demo-card h2,.demo-card h3{margin:8px 0;color:#1d4ed8}.demo-card p{margin:8px 0}.demo-kicker{display:inline-block;margin-bottom:8px;padding:3px 9px;border-radius:999px;background:#dbeafe;color:#1e40af;font-size:12px;font-weight:700}table,.demo-table{width:100%;border-collapse:collapse;text-align:right}th,td{border:1px solid #cbd5e1;padding:8px}.demo-form{box-sizing:border-box;width:100%;max-width:520px;margin:0 auto!important;padding:20px!important;border:1px solid #dbe3ee!important;border-radius:16px!important;background:#f8fafc!important;box-shadow:0 12px 30px rgba(15,23,42,.08)!important}.demo-form h2{margin:0 0 14px!important;color:#1e293b!important;font-size:20px!important}.demo-form label{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:7px!important;margin:0 0 12px!important;color:#334155!important;font-size:14px!important;font-weight:700!important}input,select,textarea{box-sizing:border-box;width:100%;margin:0!important;padding:10px 12px!important;border:1px solid #cbd5e1!important;border-radius:9px!important;background:#fff!important;color:#0f172a!important;font:14px/1.6 system-ui,sans-serif!important;outline:none!important}input:focus,select:focus,textarea:focus{border-color:#2563eb!important;box-shadow:0 0 0 3px rgba(37,99,235,.12)!important}button{margin:0!important;padding:9px 16px!important;border:1px solid #2563eb!important;border-radius:9px!important;background:#2563eb!important;color:#fff!important;font:700 14px/1.4 system-ui,sans-serif!important}.demo-form button{width:100%!important}blockquote{margin:10px 0;padding:10px 16px;border-inline-start:4px solid #2563eb;background:#eff6ff}figure{margin:0}figcaption{margin-top:8px;color:#475569;font-size:14px}</style>${modernPreviewStyle}</head><body>${code}</body>${resizeScript}</html>`;
}
