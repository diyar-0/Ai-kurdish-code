# AI Kurdish Code

```bash
npm install
cp .env.example .env   # کلیلەکان و ڕێکخستنەکان لێ دابنێ
npm run dev
```

- چاتی AI ڕاستەقینە: Gemini، OpenRouter، Groq، Ollama. دابینکەر و مۆدێل لە بەشی چات هەڵدەبژێردرێن؛ «Auto» بە ڕیزبەندی `AI_FALLBACK_ORDER` هەوڵ دەدات.
- AI هەموو فایلی پرۆژەکە دەخوێنێتەوە، دەرئەنجامی ڕەنکردن و هەڵەی کۆمپایلەکە وەردەگرێت، و دەتوانێت بۆ پرسیارە نوێ/دۆکیومێنتی ئینتەرنێت جۆرێنەوە بکات؛ `ENABLE_WEB_SEARCH=0` بۆ ناچالاککردن.
- کلیلەکانی دابینکەری AI تەنها لە سێرڤەر (`server/api.js`) دەمێننەوە؛ تەنها Supabase URL و publishable/anon key لە فرۆنتەند بەکاردێن.
- Python لەناو براوزەر ڕەن دەبێت (Pyodide)، یان بە ZIP لە کۆمپیوتەرەکەت.
- HTML/CSS، JavaScript و React ئەنجامی زیندوو پیشان دەدەن.
- لە چاتدا بە دوگمەی بەستەر دەتوانیت URL ـی ڕاستەوخۆی وێنە دابنێیت؛ وێنەکە بۆ AI دەنێردرێت و هەمان URL لە پڕۆژەی دروستکراودا بەکاردهێنرێت. لە Google Images، «Copy image address» هەڵبژێرە؛ بەستەری پەڕەی گەڕان بە تەنها وێنەی ڕاستەوخۆ نییە.
- لە هەڵبژاردنی زمان دەتوانیت پێکهاتەی تایبەت بنووسیت (وەک `HTML + Tailwind + PHP`)؛ HTML لە پێشبینین دەردەکەوێت و PHP لە ڕێگای Wandbox ڕادەکرێت و ئەنجامی HTML ـەکە پیشان دەدرێت.
- تیمی تاریک/ڕووناک، مێژووی چاتەکان (localStorage و، دوای چوونەژوورەوە، cloud)، داگرتنی ZIP.
- چوونەژوورەوە بە Google و GitHub و هاوکاتکردنی چاتەکان لە Supabase (دوای ڕێکخستن).

### ڕێکخستنی Google/GitHub و Supabase

1. لە Supabase پرۆژەیەک دروست بکە و لە Project Settings → API، `Project URL` و `anon`/publishable key بگرە.
2. ئەو دوو نرخە لە `.env` دابنێ: `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY`. ئەم کلیلە publishable ـە بۆ بەکارهێنانی براوزەرە؛ `service_role` مەخە ناو `.env` ـی Vite.
3. فایلەکەی [`supabase/migrations/202611020001_user_chats.sql`](./supabase/migrations/202611020001_user_chats.sql) لە Supabase SQL Editor جێبەجێ بکە. RLS وا ڕێکخراوە کە هەر بەکارهێنەر تەنها چاتەکانی خۆی ببینێت و دەستکاری بکات.
4. لە Supabase → Authentication → URL Configuration، `Site URL` و Redirect URL ـەکان دابنێ. بۆ تاقیکردنەوە `http://127.0.0.1:5173` زیاد بکە؛ کاتی بڵاوکردنەوە دۆمەینی ڕاستەقینەی خۆت زیاد بکە.
5. لە Authentication → Providers، Google و GitHub چالاک بکە و OAuth Client ID/Secret ـەکان دابنێ. بۆ هەردوو provider ـەکە، callback URL ـی Supabase کە داشبۆردەکە پیشانی دەدات لە لایەن Google/GitHub تۆمار بکە.
6. دوای دانانی `.env`، ڕاژەی Vite دووبارە دەست پێ بکە. لە ئەپەکە «چوونەژوورەوە» هەڵبژێرە؛ ئەگەر هەژمارێک نەبێت، OAuth بە خۆکار دروستی دەکات. چاتە ناوخۆییەکانی ئامێرەکە لە یەکەم چوونەژوورەوەدا بۆ ئەکاونتەکە هاوکات دەکرێن.

OAuth لە براوزەرەکانی `localhost` و دۆمەینی ڕێکخراوی بڵاوکراوەدا کار دەکات. لە host ـی production، هەمان `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY` و Redirect URL ـی host ـەکە دابنێ.
