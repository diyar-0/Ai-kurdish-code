import { useEffect, useRef, useState } from 'react';
import { getLang } from '../data/languages';
import { parseReply } from '../utils/parseReply';
import { loadSel } from '../utils/aiSel';

const KEY = 'akc-chats-v3';
const NEW_TITLE = 'چاتی نوێ';

const aiIntro = (lang) => ({ role: 'ai', text: 'سڵاو! پرۆژەیەکی ' + lang.name + ' دەست پێدەکەین. چیت دەوێت دروست بکەین؟' });

function makeChat(langId, prompt) {
  const lang = getLang(langId);
  const messages = [aiIntro(lang)];
  if (prompt) messages.push({ role: 'user', text: prompt });
  return {
    id: 'c' + Date.now() + Math.random().toString(36).slice(2, 6),
    lang: lang.id === 'custom' ? { id: 'custom', name: lang.name } : lang.id,
    title: prompt ? prompt.slice(0, 28) : NEW_TITLE,
    time: 'ئەمڕۆ',
    messages,
    files: [],
  };
}

function load(start, storageKey = KEY) {
  let data = null;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) data = JSON.parse(raw);
  } catch { /* localStorage بەردەست نییە */ }
  if (data?.chats) {
    // وەڵامی نیوەچڵ (ئەگەر لاپەڕە لەکاتی نووسیندا داخرابێت) کۆتایی پێدێت
    data.chats = data.chats.map((c) => ({ ...c, messages: c.messages.map((m) => (m.pending ? { ...m, pending: false } : m)) }));
  }
  if (!data?.chats?.length) {
    const chat = makeChat('html');
    data = { chats: [chat], activeId: chat.id };
  }
  if (start) {
    const chat = makeChat(start.lang, start.prompt);
    data = { chats: [chat, ...data.chats], activeId: chat.id };
  }
  return data;
}

const merge = (files, incoming) =>
  incoming.reduce(
    (acc, f) => (acc.some((x) => x.name === f.name) ? acc.map((x) => (x.name === f.name ? { ...x, content: f.content } : x)) : [...acc, { name: f.name, content: f.content }]),
    files
  );

export default function useChats(start) {
  const [state, setState] = useState(() => load(start));
  const [typing, setTyping] = useState(false);
  const [quotaPrompt, setQuotaPrompt] = useState(false);
  const [runtimeContext, setRuntimeContext] = useState(null);
  const [syncStatus] = useState('local');
  const [syncError, setSyncError] = useState('');
  const abortRef = useRef(null);
  const requestIdRef = useRef(0);
  const startedRef = useRef(false);
  const retryRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      setSyncError('نەتوانرا چاتەکان لە ئامێرەکەدا پاشەکەوت بکرێن: ' + error.message);
    }
  }, [state]);

  const active = state.chats.find((c) => c.id === state.activeId) ?? state.chats[0];
  const patch = (id, fn) => setState((s) => ({ ...s, chats: s.chats.map((c) => (c.id === id ? fn(c) : c)) }));

  // داواکاری ڕاستەقینە بۆ /api/chat؛ وەڵام وەک ستریم دێت و فایلەکان زیندوو نوێ دەبنەوە
  const generate = async (id, langId, history, files, sel, replaceLast = false, images = []) => {
    const lang = getLang(langId);
    const ctrl = new AbortController();
    const requestId = ++requestIdRef.current;
    const startedAt = Date.now();
    abortRef.current = ctrl;
    setTyping(true);
    patch(id, (c) => {
      const message = { role: 'ai', text: '', pending: true, startedAt };
      const messages = c.messages.slice();
      if (replaceLast && messages.at(-1)?.role === 'ai') messages[messages.length - 1] = message;
      else messages.push(message);
      return { ...c, messages };
    });

    let raw = '';
    let meta = null;
    let note = '';
    let providerErrors = [];
    let syncTimer = null;
    const sync = (pending, error) => {
      const { text, files: parsed, fresh } = parseReply(raw, {
        lang: lang.name,
        existingFiles: files,
      });
      patch(id, (c) => {
        const messages = c.messages.slice();
        messages[messages.length - 1] = {
          role: 'ai',
          text: error ?? text,
          meta,
          note,
          pending,
          error: Boolean(error),
          files: parsed.map((f) => f.name),
          fileContents: parsed,
          startedAt,
          duration: pending ? null : Math.floor((Date.now() - startedAt) / 1000),
        };
        // یەکەم وەڵام یان پرۆژەی نوێ: فایلە کۆنەکان دەسڕێنەوە؛ نەگەر نا تەنها فایلە گۆڕاوەکان نوێ دەبنەوە
        const replace = parsed.length > 0 && (fresh || !c.generated);
        return { ...c, generated: c.generated || parsed.length > 0, files: replace ? parsed.map((f) => ({ name: f.name, content: f.content })) : merge(c.files, parsed), messages };
      });
    };
    const flushSync = (pending, error) => {
      if (syncTimer !== null) {
        window.clearTimeout(syncTimer);
        syncTimer = null;
      }
      sync(pending, error);
    };
    const scheduleSync = () => {
      if (syncTimer !== null) return;
      syncTimer = window.setTimeout(() => {
        syncTimer = null;
        sync(true);
      }, 50);
    };

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          lang: lang.name,
          files,
          runtime: runtimeContext,
          provider: sel.provider,
          model: sel.model,
          messages: history.filter((m, index) =>
            (m.text || (index === history.length - 1 && images.length)) && !m.error
          ).slice(-12).map((m, index, list) => {
            const isLatestUser = m.role === 'user' && index === list.length - 1;
            if (isLatestUser && images.length) {
              const linkedImages = images.filter((image) => image.sourceUrl);
              const imageUseInstruction = linkedImages.length
                ? `\nUse the linked image(s) in the generated project output, not only as visual reference. Set img src/background-image to the exact URL(s): ${linkedImages.map((image) => image.sourceUrl).join(', ')}`
                : '';
              return {
                role: 'user',
                content: [
                  ...(m.text || imageUseInstruction
                    ? [{ type: 'text', text: (m.text || '') + imageUseInstruction }]
                    : []),
                  ...images.map((image) => ({
                    type: 'image_url',
                    image_url: { url: image.dataUrl },
                  })),
                ],
              };
            }
            return { role: m.role === 'ai' ? 'assistant' : 'user', content: m.text };
          }),
        }),
      });
      if (!res.ok || !res.body) {
        let msg = 'HTTP ' + res.status;
        try { msg = (await res.json()).error || msg; } catch { /* هیچ */ }
        throw new Error(msg);
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const parts = buf.split('\n\n');
        buf = parts.pop();
        for (const p of parts) {
          if (!p.startsWith('data: ')) continue;
          const ev = JSON.parse(p.slice(6));
          if (ev.t === 'try' || ev.t === 'meta') { meta = { providerId: ev.providerId, provider: ev.provider, model: ev.model }; if (ev.t === 'try') { sync(true); } }
          else if (ev.t === 'fallback') { note = ev.from + ' کاری نەکرد، دابینکەری دواتر…'; flushSync(true); }
          else if (ev.t === 'delta') { raw += ev.v; scheduleSync(); }
          else if (ev.t === 'error') {
            providerErrors = Array.isArray(ev.providers) ? ev.providers : [];
            throw new Error(ev.v);
          }
        }
      }
      flushSync(false);
      retryRef.current = null;
      setQuotaPrompt(false);
    } catch (e) {
      if (ctrl.signal.aborted) {
        // ئەگەر هیچ نەنووسرابوو، نامە بەتاڵەکە لادەبرێت
        if (raw) flushSync(false);
        else {
          if (syncTimer !== null) window.clearTimeout(syncTimer);
          syncTimer = null;
          patch(id, (c) => ({ ...c, messages: c.messages.slice(0, -1) }));
        }
      } else {
        flushSync(false, 'نەتوانرا وەڵام وەربگیرێت:\n' + e.message);
        retryRef.current = { id, langId, history, files, sel };
        const quotaProviders = providerErrors.filter((item) =>
          /429|rate.?limit|quota|resource_exhausted|credits? exhausted|billing/i.test(item.error || '')
        );
        if (quotaProviders.length || /429|rate.?limit|quota|resource_exhausted|credits? exhausted|billing/i.test(e.message)) {
          setQuotaPrompt({
            provider: meta?.providerId ?? (sel.provider === 'auto' ? null : sel.provider),
            exhaustedProviders: quotaProviders.map((item) => item.providerId),
          });
        }
      }
    } finally {
      if (syncTimer !== null) window.clearTimeout(syncTimer);
      if (requestId === requestIdRef.current) {
        abortRef.current = null;
        setTyping(false);
      }
    }
  };

  const retry = (sel) => {
    const previous = retryRef.current;
    if (!previous || typing) return;
    retryRef.current = { ...previous, sel };
    setQuotaPrompt(false);
    generate(previous.id, previous.langId, previous.history, previous.files, sel, true);
  };
  const dismissQuota = () => setQuotaPrompt(false);

  // ئەگەر لە لاپەڕەی سەرەکییەوە داواکارییەک هاتبێت، ڕاستەوخۆ دەنێردرێت
  useEffect(() => {
    if (startedRef.current || !start?.prompt) return;
    startedRef.current = true;
    const c = state.chats[0];
    generate(c.id, c.lang, c.messages, c.files, loadSel());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (id) => setState((s) => ({ ...s, activeId: id }));

  const newChat = (langId) => {
    const chat = makeChat(langId);
    setState((s) => ({ chats: [chat, ...s.chats], activeId: chat.id }));
  };

  const remove = (id) =>
    setState((s) => {
      const chats = s.chats.filter((c) => c.id !== id);
      if (!chats.length) {
        const chat = makeChat('html');
        return { chats: [chat], activeId: chat.id };
      }
      return { chats, activeId: s.activeId === id ? chats[0].id : s.activeId };
    });

  const sendMessage = (text, sel, images = []) => {
    if (typing) return;
    const c = active;
    const user = { role: 'user', text };
    retryRef.current = null;
    setQuotaPrompt(false);
    patch(c.id, (x) => ({ ...x, title: x.title === NEW_TITLE ? text.slice(0, 28) : x.title, messages: [...x.messages, user] }));
    generate(c.id, c.lang, [...c.messages, user], c.files, sel, false, images);
  };

  const stop = () => {
    requestIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setTyping(false);
  };

  const updateFile = (name, content) =>
    patch(active.id, (c) => ({ ...c, files: c.files.map((f) => (f.name === name ? { ...f, content } : f)) }));

  const addFile = (name) => {
    const n = name.trim();
    if (!n || /[\\/]/.test(n) || active.files.some((f) => f.name === n)) return false;
    patch(active.id, (c) => ({ ...c, files: [...c.files, { name: n, content: '' }] }));
    return true;
  };

  const removeFile = (name) =>
    patch(active.id, (c) => (c.files.length <= 1 ? c : { ...c, files: c.files.filter((f) => f.name !== name) }));

  return { chats: state.chats, active, typing, quotaPrompt, retry, dismissQuota, select, newChat, remove, sendMessage, stop, updateFile, addFile, removeFile, syncStatus, syncError, setRuntimeContext };
}
