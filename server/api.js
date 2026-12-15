import fs from 'node:fs';
import path from 'node:path';

// ============================================================
// ENVIRONMENT
// ============================================================

const loadEnv = () => {
  const env = { ...process.env };

  try {
    for (const line of fs.readFileSync(path.resolve('.env'), 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/);

      if (m && !m[0].trim().startsWith('#')) {
        env[m[1]] = m[2].replace(/^["']|["']$/g, '');
      }
    }
  } catch {
    // .env نییە
  }

  return env;
};

// ============================================================
// AI PROVIDERS
// ============================================================

const providers = (e) => ({
  gemini: {
    id: 'gemini',
    name: 'Gemini',
    base: 'https://generativelanguage.googleapis.com/v1beta/openai',
    key: e.GEMINI_API_KEY,
    fast: e.GEMINI_MODEL_FAST,
    smart: e.GEMINI_MODEL_SMART,
    headers: {},
  },

  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    base: 'https://openrouter.ai/api/v1',
    key: e.OPENROUTER_API_KEY,
    fast: e.OPENROUTER_MODEL_FAST,
    smart: e.OPENROUTER_MODEL_SMART,
    headers: {
      ...(e.OPENROUTER_SITE_URL
        ? { 'HTTP-Referer': e.OPENROUTER_SITE_URL }
        : {}),
      'X-Title': e.OPENROUTER_APP_NAME || 'AI Kurdish Code',
    },
  },

  groq: {
    id: 'groq',
    name: 'Groq',
    base: 'https://api.groq.com/openai/v1',
    key: e.GROQ_API_KEY,
    fast: e.GROQ_MODEL_FAST,
    smart: e.GROQ_MODEL_SMART,
    headers: {},
  },

  ollama: {
    id: 'ollama',
    name: 'Ollama',
    base: (e.OLLAMA_BASE_URL || 'http://localhost:11434/v1').replace(/\/$/, ''),
    key: null,
    local: true,
    listed: Boolean(
      e.OLLAMA_BASE_URL ||
      e.OLLAMA_MODEL_FAST ||
      e.OLLAMA_MODEL_SMART
    ),
    fast: e.OLLAMA_MODEL_FAST,
    smart: e.OLLAMA_MODEL_SMART,
    headers: {},
  },
});

const usable = (p) =>
  p.local ? p.listed : Boolean(p.key);

const orderOf = (e) => {
  const all = providers(e);

  const list = (
    e.AI_FALLBACK_ORDER ||
    'gemini,ollama,openrouter,groq'
  )
    .split(',')
    .map((s) => s.trim())
    .filter((s) => all[s]);

  const first =
    e.AI_PROVIDER &&
    e.AI_PROVIDER !== 'auto' &&
    all[e.AI_PROVIDER]
      ? [e.AI_PROVIDER]
      : [];

  return [...new Set([...first, ...list])].map((id) => all[id]);
};

// ============================================================
// HTTP HELPERS
// ============================================================

const json = (res, data, code = 200) => {
  if (res.writableEnded) return;

  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let s = '';
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;

      s += chunk;

      if (s.length > 30e6) {
        settled = true;
        reject(new Error('قەبارەی داواکاری زۆر گەورەیە.'));
        req.destroy();
      }
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      resolve(s);
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });

const send = (res, event) => {
  if (!res.writableEnded) {
    res.write('data: ' + JSON.stringify(event) + '\n\n');
  }
};

const searchWeb = async (query, count = 5) => {
  let response = await fetch(
    'https://www.bing.com/search?format=rss&count=' +
      encodeURIComponent(String(count)) +
      '&q=' +
      encodeURIComponent(query),
    { headers: { 'User-Agent': 'AI Kurdish Code/1.0' }, signal: AbortSignal.timeout(8000) }
  );
  let xml = await response.text();
  const decode = (value) => String(value || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");

  const items = [];
  const itemPattern = /<item>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemPattern.exec(xml)) && items.length < count) {
    const block = match[1];
    const title = block.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
    const link = block.match(/<link>([\s\S]*?)<\/link>/i)?.[1];
    const description = block.match(/<description>([\s\S]*?)<\/description>/i)?.[1];
    if (title && link) {
      items.push({
        title: decode(title).trim(),
        url: decode(link).trim(),
        description: decode(description).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
      });
    }
  }
  if (!items.length) {
    response = await fetch(
      'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query),
      { headers: { 'User-Agent': 'Mozilla/5.0 AI Kurdish Code/1.0' }, signal: AbortSignal.timeout(8000) }
    );
    if (response.ok) {
      xml = await response.text();
      const resultPattern = /<a[^>]+class="result__a"[^>]+href="([^"]*)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi;
      let result;
      while ((result = resultPattern.exec(xml)) && items.length < count) {
        const url = decode(result[1]).replace(/^.*uddg=/, '').replace(/&.*$/, '');
        const title = decode(result[2]).replace(/<[^>]+>/g, ' ').trim();
        const description = decode(result[3]).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (title && url) items.push({ title, url, description });
      }
    }
  }
  return items;
};

// ============================================================
// AI SYSTEM PROMPT
// ============================================================

function buildSystem({ lang, files = [], runtime = null, web = null }) {
  let budget = 250000;

  const code = files
    .map((f) => {
      const content = String(f.content ?? '').slice(
        0,
        Math.max(0, budget)
      );

      budget -= content.length;

      return (
        '<file name="' +
        String(f.name ?? 'untitled').replace(/[<>"&]/g, '') +
        '">\n' +
        content +
        '\n</file>'
      );
    })
    .join('\n');

  const runtimeContext = runtime
    ? [
        'Last runtime execution:',
        'Exit status: ' + String(runtime.status ?? 'unknown'),
        runtime.compiler ? 'Compiler: ' + String(runtime.compiler) : '',
        runtime.stdout ? 'stdout:\n' + String(runtime.stdout).slice(0, 30000) : '',
        runtime.stderr ? 'stderr:\n' + String(runtime.stderr).slice(0, 30000) : '',
      ].filter(Boolean).join('\n')
    : '';
  const webContext = web?.results?.length
    ? 'Live web search results:\n' +
      web.results.map((item, i) => `${i + 1}. ${item.title}\n${item.description}\n${item.url}`).join('\n\n')
    : '';

  return [
    'You are the coding assistant inside a Kurdish Sorani web IDE.',
    'The project language is ' + String(lang || 'unknown') + '.',
    'The project language may be a custom combination of languages, frameworks, and tools; use every requested technology together and choose appropriate filenames and project structure.',
    'If the user attaches an image, inspect its layout, colors, typography, spacing, components, and visual style carefully, then recreate the design as closely as the project technology allows.',
    'When the user provides an image URL for a website, use that exact URL as an image asset in the generated or updated output (img src or CSS background-image), with responsive sizing and descriptive alt text. Do not treat the URL only as a visual reference.',
    'Write explanations in Kurdish Sorani (Arabic script).',
    'Code, identifiers and filenames stay in English.',
    'Output raw code. Never HTML-escape source code.',
    'Never replace <, >, or & with HTML entities in code.',
    'Create polished, visually distinctive interfaces rather than generic starter templates.',
    'Before coding a UI, infer the purpose and audience, then choose a coherent visual direction, color palette, typography, spacing scale, and component style that fit the request.',
    'Make the first screen feel deliberately art-directed: establish a strong hero, clear typography hierarchy, balanced whitespace, a cohesive palette, and a few memorable details that fit the product.',
    'Avoid plain white pages, default browser styles, generic repeated cards, and layouts that only list a title, image, and paragraph. Use varied, purposeful sections and polished responsive composition instead.',
    'Use CSS for graceful visual fallbacks. Never invent local image filenames or use broken/placeholder image URLs; prefer self-contained CSS or inline SVG artwork when no real assets are provided.',
    'Build complete, usable interactions with accessible semantic markup and responsive behavior. Keep the visual language consistent across every generated file.',
    'Keep implementation focused on the request: make it feel complete and refined without adding unrelated sections, dependencies, or complexity.',
    'When modifying an existing project, preserve its established design language unless the user asks for a redesign.',
    'Never put source code or code fences in the conversational explanation.',
    'Put every created or modified code file in the project files, never leave code only in chat.',
    'Output each changed file in full using this exact format:',
    '<file name="main.py">',
    'complete file content',
    '</file>',
    'In chat, provide only a brief Sorani summary of the changes and optional suggestions; do not paste code there.',
    'When editing the current project, output only changed files.',
    'For a new project, start with <new_project/> and output all files.',
    'Current project files:',
    runtimeContext ? runtimeContext : '',
    webContext ? webContext : '',
    code || '(none)',
  ].join('\n');
}

// ============================================================
// AI STREAM
// ============================================================

async function stream(p, model, system, messages, res, signal, ms) {
  const controller = new AbortController();

  const onAbort = () => controller.abort();
  signal.addEventListener('abort', onAbort);

  let timedOut = false;
  let started = false;

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, ms);

  try {
    const response = await fetch(p.base + '/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(p.key ? { Authorization: 'Bearer ' + p.key } : {}),
        ...p.headers,
      },
      body: JSON.stringify({
        model,
        stream: true,
        messages: [
          { role: 'system', content: system },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      const detail = (await response.text()).slice(0, 500);

      return {
        error: 'HTTP ' + response.status + ' ' + detail,
      };
    }

    send(res, {
      t: 'meta',
      providerId: p.id,
      provider: p.name,
      model,
    });

    const decoder = new TextDecoder();
    let buffer = '';

    for await (const chunk of response.body) {
      buffer += decoder.decode(chunk, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.startsWith('data:')) continue;

        const data = line.slice(5).trim();

        if (!data || data === '[DONE]') continue;

        try {
          const value = JSON.parse(data)?.choices?.[0]?.delta?.content;

          if (value) {
            started = true;
            clearTimeout(timer);
            send(res, { t: 'delta', v: value });
          }
        } catch {
          // چانکی ناتەواوی SSE پشتگوێ بخە
        }
      }
    }

    return started
      ? { ok: true }
      : { error: 'وەڵامی AI بەتاڵ بوو.' };
  } catch (error) {
    return {
      error: timedOut
        ? 'کاتی چاوەڕوانی AI تەواو بوو.'
        : String(error.message || error),
      started,
    };
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', onAbort);
  }
}

// ============================================================
// AI CHAT + FALLBACK
// ============================================================

async function chat(req, res, env) {
  let body;

  try {
    body = JSON.parse((await readBody(req)) || '{}');
  } catch (error) {
    return json(res, {
      error: 'داواکاری نادروستە: ' + error.message,
    }, 400);
  }

  const all = providers(env);
  const auto = !body.provider || body.provider === 'auto';

  const configuredOrder = orderOf(env).filter(usable);
  const order = auto
    ? configuredOrder
    : all[body.provider] && usable(all[body.provider])
      ? [
          all[body.provider],
          ...configuredOrder.filter((provider) => provider.id !== body.provider),
        ]
      : [];

  if (!order.length) {
    return json(res, {
      error: 'هیچ دابینکەرێکی ئامادە نییە. .env و کلیلەکانت بپشکنە.',
    }, 400);
  }

  if (!Array.isArray(body.messages)) {
    return json(res, {
      error: 'فۆرماتی پەیامەکانی AI نادروستە.',
    }, 400);
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'X-Accel-Buffering': 'no',
  });

  const controller = new AbortController();

  res.on('close', () => controller.abort());

  let web = null;
  if (env.ENABLE_WEB_SEARCH !== '0') {
    const latest = [...body.messages].reverse().find((message) => message.role === 'user');
    const text = typeof latest?.content === 'string'
      ? latest.content
      : Array.isArray(latest?.content)
        ? latest.content.filter((part) => part?.type === 'text').map((part) => part.text || '').join(' ')
        : '';
    const needsSearch =
      /\b(current|latest|today|news|documentation|docs|official|release|weather|stock|price)\b/i.test(text) ||
      /(ئێستا|ئەمڕۆ|نوێترین|دۆکیومێنت|بەدەستی|گەڕان|بگەڕێ|ڕاپۆرت|هەوا|نرخ)/.test(text) ||
      /https?:\/\/[^\s]+/i.test(text);
    if (text && needsSearch) {
      try {
        web = { query: text.slice(0, 240), results: await searchWeb(text.slice(0, 240), 5) };
      } catch (error) {
        web = { query: text.slice(0, 240), results: [], error: error.message };
      }
    }
  }

  const system = buildSystem({ ...body, web });
  const ms = Math.max(10000, (Number(env.AI_TIMEOUT) || 180) * 1000);
  const errors = [];

  for (const provider of order) {
    if (controller.signal.aborted) return;

    const tier = body.model === 'smart' ? 'smart' : 'fast';

    const model =
      auto ||
      body.model === 'fast' ||
      body.model === 'smart' ||
      !body.model
        ? provider[tier]
        : body.model;

    if (!model) {
      errors.push({
        providerId: provider.id,
        provider: provider.name,
        error: 'مۆدێل دیاری نەکراوە.',
      });
      continue;
    }

    send(res, {
      t: 'try',
      providerId: provider.id,
      provider: provider.name,
      model,
    });

    console.log('[ai] trying', provider.name, '/', model);

    const timeout = order.length > 1
      ? Math.min(ms, 20000)
      : ms;

    let result;
    // In auto/fallback mode, move to the next provider instead of repeating
    // a slow first-token wait; retain the retry for a single configured provider.
    const maxRetries = order.length > 1 ? 0 : 1;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      result = await stream(
        provider,
        model,
        system,
        body.messages,
        res,
        controller.signal,
        timeout
      );

      if (result.ok || controller.signal.aborted || result.started) {
        break;
      }

      const retryable =
        /HTTP (429|500|502|503|504)\b/.test(result.error || '') ||
        /timeout|fetch failed|network/i.test(result.error || '') ||
        result.error?.includes('کاتی چاوەڕوانی');

      const quotaExhausted =
        /HTTP 429\b|rate.?limit|quota|resource_exhausted|credits? exhausted|billing/i.test(result.error || '');
      if (quotaExhausted) break;

      if (!retryable || attempt === maxRetries) break;

      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    if (result?.ok) {
      return res.end();
    }

    console.error('[ai]', provider.name, 'failed:', result?.error);

    if (controller.signal.aborted) return res.end();

    errors.push({
      providerId: provider.id,
      provider: provider.name,
      error: result?.error || 'هەڵەی نەناسراو',
    });

    // دوای دەستپێکردنی stream ناتوانین بە سەلامەتی provider بگۆڕین.
    if (result?.started) break;

    if (order.length > 1) {
      send(res, {
        t: 'fallback',
        providerId: provider.id,
        from: provider.name,
      });
    }
  }

  send(res, {
    t: 'error',
    v: errors.map((item) => item.provider + ': ' + item.error).join('\n'),
    providers: errors,
  });

  res.end();
}

// ============================================================
// MODEL LIST
// ============================================================

async function models(env, id) {
  const provider = providers(env)[id];

  if (!provider || !usable(provider)) {
    return { models: [] };
  }

  try {
    const response = await fetch(provider.base + '/models', {
      headers: {
        ...(provider.key
          ? { Authorization: 'Bearer ' + provider.key }
          : {}),
        ...provider.headers,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return { models: [] };

    const data = await response.json();

    const ids = (data.data || data.models || [])
      .map((item) => String(item.id || item.name || '').replace(/^models\//, ''))
      .filter(Boolean);

    return {
      models: [...new Set(ids)].sort().slice(0, 400),
    };
  } catch {
    return { models: [] };
  }
}

// ============================================================
// WANDBOX RUNNER
// ============================================================

const EXT = {
  cpp: /\.(cpp|cc|cxx)$/i,
  java: /\.java$/i,
  csharp: /\.cs$/i,
  go: /\.go$/i,
  rust: /\.rs$/i,
  php: /\.php$/i,
};

const MAIN = {
  cpp: 'main.cpp',
  java: 'Main.java',
  csharp: 'Program.cs',
  go: 'main.go',
  rust: 'main.rs',
  php: 'index.php',
};

// ڕیزبەندی C#: یەکەم dotnetcore-8، پاشان Mono وەک یەدەگ
// (هەموو dotnetcore ـەکان هەمان سکریپتی build-dotnet.sh بەکاردەهێنن،
// بۆیە Mono پێش dotnetcore ـە کۆنەکان دانراوە).
const WB = {
  cpp: { language: 'C++', preferred: [/^gcc-head$/i] },
  csharp: {
    language: 'C#',
    preferred: [
      /^dotnetcore-8(?:\.|$)/i,
      /^mono-head$/i,
      /^mono-/i,
      /^dotnetcore-/i,
    ],
  },
  java: { language: 'Java', preferred: [/^openjdk-head$/i] },
  go: { language: 'Go', preferred: [/^go-head$/i] },
  rust: { language: 'Rust', preferred: [/^rust-head$/i] },
  php: { language: 'PHP', preferred: [/^php-head$/i] },
};

const MAX_COMPILER_TRIES = 3;

let wbCache = { at: 0, list: [] };

async function wandboxList() {
  if (wbCache.list.length && Date.now() - wbCache.at < 3600000) {
    return wbCache.list;
  }

  const response = await fetch('https://wandbox.org/api/list.json', {
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error('نەتوانرا لیستی کۆمپایلەرەکانی Wandbox وەربگیرێت.');
  }

  const list = await response.json();

  if (!Array.isArray(list)) {
    throw new Error('وەڵامی لیستی کۆمپایلەرەکانی Wandbox نادروستە.');
  }

  wbCache = {
    at: Date.now(),
    list,
  };

  return list;
}

// لیستێکی ڕیزکراوی کۆمپایلەرەکان دەگەڕێنێتەوە (پێشنیارکراوەکان لە پێشەوە،
// دواتر ئەوانی تر بە نوێترین وەشان).
function chooseCompilers(list, spec) {
  const candidates = list.filter(
    (compiler) => compiler.language === spec.language
  );

  if (!candidates.length) return [];

  const ordered = [];

  for (const pattern of spec.preferred) {
    for (const compiler of candidates) {
      if (
        pattern.test(String(compiler.name || '')) &&
        !ordered.includes(compiler)
      ) {
        ordered.push(compiler);
      }
    }
  }

  const rest = candidates
    .filter((compiler) => !ordered.includes(compiler))
    .sort((a, b) =>
      String(b.version || '').localeCompare(
        String(a.version || ''),
        undefined,
        { numeric: true }
      )
    );

  return [...ordered, ...rest];
}

// ئایا هەڵەکە کێشەی ژێرخانی Wandbox ـە (نەک هەڵەی کۆدی بەکارهێنەر)؟
const isInfraError = (r) =>
  /File size limit exceeded|core dumped/i.test(
    String(r?.compiler_error || '') + '\n' + String(r?.program_error || '')
  );

function cleanCompilerError(text, triedCount = 1) {
  const value = String(text || '');

  if (/File size limit exceeded|core dumped/i.test(value)) {
    return (
      'Wandbox لە ژینگەی جێبەجێکردنی کۆمپایلەر کێشەی هەیە. ' +
      'ئەمە بە تەنها بەڵگەی هەڵەی کۆدی تۆ نییە. ' +
      (triedCount > 1
        ? 'ئەپەکە ' + triedCount + ' کۆمپایلەری تاقی کردەوە و هیچیان کاری نەکرد. ' +
          'دواتر دووبارە هەوڵ بدەرەوە.'
        : 'دووبارە تاقی بکەرەوە.') +
      '\n\n' +
      value.slice(0, 2000)
    );
  }

  return value;
}

async function runRemote(body) {
  const spec = WB[body.lang];

  if (!spec) {
    return {
      error: 'ئەم زمانە بۆ ڕەنکردنی ئۆنلاین پشتگیری ناکرێت.',
    };
  }

  const files = (Array.isArray(body.files) ? body.files : [])
    .filter((file) => file && typeof file.name === 'string');

  const sources = files.filter((file) =>
    EXT[body.lang].test(file.name)
  );

  if (!sources.length) {
    return {
      error: 'هیچ فایلێکی ' + spec.language + ' نییە.',
    };
  }

  const entry =
    sources.find((file) => file.name === MAIN[body.lang]) ||
    sources[0];

  const others = files.filter((file) => file !== entry);

  let compilerList;

  try {
    compilerList = await wandboxList();
  } catch (error) {
    return {
      error: 'نەتوانرا پەیوەندی بە لیستی Wandbox بکرێت: ' +
        error.message,
    };
  }

  const compilers = chooseCompilers(compilerList, spec)
    .slice(0, MAX_COMPILER_TRIES);

  if (!compilers.length) {
    return {
      error: 'هیچ کۆمپایلەرێکی بەردەست بۆ ' +
        spec.language +
        ' لە Wandbox نەدۆزرایەوە.',
    };
  }

  let code = String(entry.content ?? '');

  // Java: لابردنی public لە class بۆ ڕێگریکردن لە هەڵەی ناوی فایل.
  if (body.lang === 'java') {
    code = code.replace(
      /^public\s+(?=(final\s+|abstract\s+)?(class|interface|enum|record)\b)/gm,
      ''
    );
  }

  let compiler = null;
  let result = null;
  let lastError = null;
  let tried = 0;

  // کۆمپایلەرەکان بە ڕیز تاقی دەکرێنەوە؛ ئەگەر کێشەی ژێرخانی
  // Wandbox بوو (نەک هەڵەی کۆد)، کۆمپایلەری دواتر تاقی دەکرێتەوە.
  for (const candidate of compilers) {
    tried++;

    const payload = {
      compiler: candidate.name,
      code,
      stdin: String(body.stdin ?? ''),
      save: false,
      codes: others.map((file) => ({
        file: file.name,
        code: String(file.content ?? ''),
      })),
    };

    if (body.lang === 'cpp') {
      payload['compiler-option-raw'] = [
        '-std=c++17',
        ...others
          .filter((file) => EXT.cpp.test(file.name))
          .map((file) => file.name),
      ].join('\n');
    }

    let data;

    try {
      const response = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(60000),
      });

      if (!response.ok) {
        const detail = (await response.text()).slice(0, 1000);

        lastError = {
          error: 'Wandbox HTTP ' + response.status + ': ' + detail,
          compiler: candidate.name,
        };

        continue;
      }

      data = await response.json();
    } catch (error) {
      lastError = {
        error: 'پەیوەندی بە Wandbox نەکرا: ' +
          (error.name === 'TimeoutError'
            ? 'کاتی داواکاری تەواو بوو.'
            : error.message),
        compiler: candidate.name,
      };

      continue;
    }

    compiler = candidate;
    result = data;

    if (!isInfraError(data)) break;

    console.warn('[run] Wandbox infra error on', candidate.name, '- trying next');
  }

  if (!result) {
    return lastError || {
      error: 'هیچ کام لە کۆمپایلەرەکانی Wandbox وەڵامیان نەدایەوە.',
    };
  }

  const compilerError = cleanCompilerError(result.compiler_error || '', tried);
  const stderr = cleanCompilerError(result.program_error || '', tried);

  return {
    via: compiler.name + ' ' + (compiler.version || ''),
    compiler: compilerError,
    stdout: result.program_output || '',
    stderr,
    status: String(result.status ?? ''),
  };
}

// ============================================================
// API MIDDLEWARE
// ============================================================

export async function apiMiddleware(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const env = loadEnv();

  try {
    if (req.method === 'GET' && url.pathname === '/search') {
      const query = (url.searchParams.get('q') || '').trim();
      if (!query) return json(res, { error: 'داواکاری گەڕان بەتاڵە.' }, 400);
      try {
        return json(res, { query, results: await searchWeb(query, 5) });
      } catch (error) {
        return json(res, { error: 'گەڕانی ئینتەرنێت سەرکەوتوو نەبوو: ' + error.message }, 502);
      }
    }

    if (req.method === 'GET' && url.pathname === '/providers') {
      const all = providers(env);

      return json(res, {
        providers: Object.values(all)
          .filter(usable)
          .map((provider) => ({
            id: provider.id,
            name: provider.name,
            fast: provider.fast || '',
            smart: provider.smart || '',
          })),
        order: orderOf(env).map((provider) => provider.id),
      });
    }

    if (req.method === 'GET' && url.pathname === '/models') {
      return json(
        res,
        await models(env, url.searchParams.get('provider'))
      );
    }

    if (req.method === 'POST' && url.pathname === '/run') {
      let body;

      try {
        body = JSON.parse((await readBody(req)) || '{}');
      } catch (error) {
        return json(res, {
          error: 'داواکاری ڕەنکردن نادروستە: ' + error.message,
        }, 400);
      }

      const result = await runRemote(body);

      // ئەنجامی کۆمپایل و ڕەنکردن، تەنانەت کاتێک هەڵە هەیە،
      // بە JSON بۆ frontend دەگەڕێندرێتەوە.
      return json(res, result);
    }

    if (req.method === 'POST' && url.pathname === '/chat') {
      return await chat(req, res, env);
    }

    return json(res, {
      error: 'API endpoint نەدۆزرایەوە.',
    }, 404);
  } catch (error) {
    console.error('[api]', error);

    if (!res.headersSent) {
      return json(res, {
        error: 'هەڵەی ناوخۆی سێرڤەر: ' +
          String(error.message || error),
      }, 500);
    }

    if (!res.writableEnded) res.end();
  }
}