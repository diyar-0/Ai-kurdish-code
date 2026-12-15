
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  History,
  ArrowUp,
  Square,
  FileCode2,
  Sparkles,
  RotateCw,
  Clock3,
  Copy,
  Check,
  Plus,
  Calculator,
  UserRound,
  ListTodo,
  ImagePlus,
  Link2,
  X,
  Image as ImageIcon,
} from 'lucide-react';

import { suggestions } from '../../data/content';
import { isolateLtr } from '../../utils/bidi';
import LangBadge from '../LangBadge';
import ModelPicker from './ModelPicker';
import ProviderLimitModal from './ProviderLimitModal';
import { loadSel, saveSel } from '../../utils/aiSel';

const suggestionIcons = [Calculator, UserRound, ListTodo];

const MAX_IMAGES = 4;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

function CopyMessageButton({ text, disabled = false }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setError(false);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setError(true);
    }
  };

  return (
    <div className="mt-1 flex items-center gap-1.5">
      <button
        type="button"
        onClick={copy}
        disabled={disabled || !text}
        aria-label={copied ? 'کۆپی کرا' : 'کۆپیکردنی پەیام'}
        title={copied ? 'کۆپی کرا' : 'کۆپی'}
        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-subtle transition hover:bg-surface hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
      >
        {copied ? <Check size={13} className="text-leaf" /> : <Copy size={13} />}
        {copied ? 'کۆپی کرا' : 'کۆپی'}
      </button>
      {error && <span role="alert" className="text-[11px] text-rose-300">کۆپی نەکرا؛ ڕێگەی Clipboard پشکنە.</span>}
    </div>
  );
}

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function ImagePreview({ image, onRemove, disabled = false }) {
  return (
    <div className="group relative w-24 shrink-0">
      <img
        src={image.preview || image.dataUrl}
        alt={image.name || 'وێنە'}
        className="h-24 w-24 rounded-xl border border-line object-cover"
      />

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          aria-label="سڕینەوەی وێنە"
          title="سڕینەوەی وێنە"
          className="absolute -end-2 -top-2 grid size-7 place-items-center rounded-full border border-line bg-panel text-fg shadow-lg transition hover:bg-rose-500 hover:text-white disabled:opacity-50"
        >
          <X size={14} />
        </button>
      )}

      <div
        dir="ltr"
        className="mt-1 truncate text-[10px] text-muted"
        title={image.name}
      >
        {image.name}
      </div>
    </div>
  );
}

function AiMessage({
  children,
  meta,
  note,
  files,
  pending,
  error,
  hasText,
  duration,
  startedAt,
  now,
  onRetry,
  copyText,
}) {
  return (
    <div className="flex animate-rise gap-3">
      <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-xl bg-sun/10 text-sun ring-1 ring-sun/20">
        <Sparkles size={14} />
      </span>

      <div className="min-w-0 flex-1 pt-0.5">
        <div
          className={`whitespace-pre-wrap break-words text-sm leading-8 ${
            error ? 'text-rose-300' : 'text-fg/90'
          }`}
        >
          {children}

          {pending && hasText && (
            <span className="ms-1 inline-block h-4 w-0.5 translate-y-1 animate-pulse bg-sun" />
          )}
        </div>

        {files?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {files.map((n) => (
              <span
                key={n}
                dir="ltr"
                className="inline-flex items-center gap-1 rounded-lg bg-surface px-2 py-1 font-mono text-[11px] text-muted ring-1 ring-line"
              >
                <FileCode2 size={11} className="text-leaf" />
                {n}
              </span>
            ))}
          </div>
        )}

        {note && (
          <div className="mt-1.5 text-[11px] text-sun">{note}</div>
        )}

        {meta && (
          <div
            dir="ltr"
            className="mt-1.5 text-start text-[11px] text-subtle"
          >
            {pending && !hasText ? 'Connecting · ' : ''}
            {meta.provider} · {meta.model}
          </div>
        )}

        {(pending || duration != null) && (
          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-subtle" role={pending ? 'status' : undefined}>
            <Clock3 size={12} />
            {pending
              ? `کاتی دروستکردن: ${Math.max(0, Math.floor((now - startedAt) / 1000))} چرکە`
              : `کاتی دروستکردن: ${duration} چرکە`}
          </div>
        )}

        {error && onRetry && (
          <button type="button" onClick={onRetry} className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-2.5 py-1.5 text-xs text-muted transition hover:border-sun/50 hover:text-sun">
            <RotateCw size={13} /> دووبارە هەوڵبدە
          </button>
        )}
        {!pending && <CopyMessageButton text={copyText} />}
      </div>
    </div>
  );
}

export default function ChatPanel({
  chat,
  lang,
  typing,
  onSend,
  onStop,
  onToggleSidebar,
  onNewChat,
  onRetry,
  quotaPrompt,
  onRetryWith,
  onDismissQuota,
  syncStatus,
  syncError,
  className = '',
}) {
  const [input, setInput] = useState('');
  const [sel, setSel] = useState(loadSel);
  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageUrl, setShowImageUrl] = useState(false);

  const endRef = useRef(null);
  const boxRef = useRef(null);
  const fileRef = useRef(null);
  const imageUrlsRef = useRef(new Set());
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!typing) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [typing]);

  const pick = (value) => {
    setSel(value);
    saveSel(value);
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [chat.messages, typing, images]);

  // گەورەبوونەوەی textarea تا ٦ دێڕ
  useEffect(() => {
    const el = boxRef.current;

    if (!el) return;

    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 168) + 'px';
  }, [input]);

  // پاککردنەوەی Object URL ـەکان
  useEffect(() => {
    return () => {
      imageUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      imageUrlsRef.current.clear();
    };
  }, []);

  const canSend =
    !typing && (input.trim().length > 0 || images.length > 0);

  const openImagePicker = () => {
    if (typing) return;

    setImageError('');
    fileRef.current?.click();
  };

  const handleImageChange = async (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    // ڕێگە بە هەڵبژاردنەوەی هەمان فایل بدە
    event.target.value = '';

    if (!selectedFiles.length) return;

    setImageError('');

    const remaining = MAX_IMAGES - images.length;

    if (remaining <= 0) {
      setImageError(`زۆرترین ژمارەی وێنە ${MAX_IMAGES} دانەیە.`);
      return;
    }

    const accepted = [];
    const errors = [];

    for (const file of selectedFiles) {
      if (accepted.length >= remaining) {
        errors.push(`تەنها دەتوانیت ${MAX_IMAGES} وێنە زیاد بکەیت.`);
        break;
      }

      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        errors.push(`${file.name}: جۆری ئەم فایلە پشتگیری ناکرێت.`);
        continue;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        errors.push(`${file.name}: قەبارەی وێنە نابێت لە ٥ MB زیاتر بێت.`);
        continue;
      }

      accepted.push(file);
    }

    if (!accepted.length) {
      setImageError(errors.join('\n'));
      return;
    }

    try {
      const prepared = await Promise.all(
        accepted.map(
          (file) =>
            new Promise((resolve, reject) => {
              const reader = new FileReader();

              reader.onload = () => {
                if (typeof reader.result !== 'string') {
                  reject(new Error('نەتوانرا وێنە بخوێندرێتەوە.'));
                  return;
                }

                const preview = URL.createObjectURL(file);
                imageUrlsRef.current.add(preview);

                resolve({
                  id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                  name: file.name,
                  type: file.type,
                  size: file.size,
                  preview,
                  dataUrl: reader.result,
                });
              };

              reader.onerror = () => {
                reject(new Error(`نەتوانرا ${file.name} بخوێندرێتەوە.`));
              };

              reader.readAsDataURL(file);
            }),
        ),
      );

      setImages((current) =>
        [...current, ...prepared].slice(0, MAX_IMAGES),
      );

      if (errors.length) {
        setImageError(errors.join('\n'));
      }
    } catch (error) {
      setImageError(error.message || 'هەڵە لە خوێندنەوەی وێنە.');
    }
  };

  const removeImage = (id) => {
    setImages((current) => {
      const target = current.find((image) => image.id === id);

      if (target?.preview) {
        URL.revokeObjectURL(target.preview);
        imageUrlsRef.current.delete(target.preview);
      }

      return current.filter((image) => image.id !== id);
    });

    setImageError('');
  };

  const addImageUrl = () => {
    let url;
    try {
      url = new URL(imageUrl.trim());
      if (url.protocol !== 'https:') throw new Error('HTTPS');
      if (url.username || url.password || url.href.length > 4096) throw new Error('Invalid URL');
      if (/(?:^|\.)google\.[^/]+$/i.test(url.hostname)) {
        const imageUrlParam = url.searchParams.get('imgurl') || url.searchParams.get('mediaurl');
        if (!imageUrlParam) throw new Error('Google image result page is not a direct image URL');
        url = new URL(imageUrlParam);
      }
      if (url.protocol !== 'https:') throw new Error('HTTPS');
    } catch {
      setImageError('بەستەرەکە دروست نییە یان HTTPS نییە. لە Google Images «Copy image address» هەڵبژێرە و بەستەری ڕاستەوخۆ دابنێ.');
      return;
    }

    if (images.length >= MAX_IMAGES) {
      setImageError(`زۆرترین ژمارەی وێنە ${MAX_IMAGES} دانەیە.`);
      return;
    }

    const directUrl = url.href;
    setImages((current) => [
      ...current,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: url.pathname.split('/').pop() || url.hostname,
        type: 'image/url',
        size: 0,
        preview: directUrl,
        dataUrl: directUrl,
        sourceUrl: directUrl,
      },
    ]);
    setImageUrl('');
    setShowImageUrl(false);
    setImageError('');
  };

  const submit = (text = input) => {
    const message = text.trim();

    if (typing || (!message && images.length === 0)) return;

    // Data URL ـی وێنەکان بە onSend دەگوازرێنەوە.
    // dataUrl بۆ API ـی بینینی وێنە بەکاردێت.
    const outgoingImages = images.map((image) => ({
      name: image.name,
      type: image.type,
      size: image.size,
      dataUrl: image.dataUrl,
      sourceUrl: image.sourceUrl,
    }));

    // پاراستنی شێوازی کۆنی onSend، لەگەڵ زیادکردنی وێنە.
    onSend(message, sel, outgoingImages);

    setInput('');
    setImages([]);
    setImageError('');

    images.forEach((image) => {
      if (image.preview) {
        URL.revokeObjectURL(image.preview);
        imageUrlsRef.current.delete(image.preview);
      }
    });
  };

  return (
    <section
      className={`flex w-full min-w-0 flex-1 flex-col bg-panel xl:w-(--chat-w) xl:flex-none ${className}`}
    >
      <div className="bar">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="مێژووی چاتەکان"
          className="icon-btn -ms-1"
        >
          <History size={17} />
        </button>

        <span className="min-w-0 flex-1 truncate text-sm font-semibold">
          {chat.title}
        </span>

        <button
          type="button"
          onClick={onNewChat}
          aria-label="وەستاندنی داواکاری و کردنەوەی چاتی نوێ"
          title="چاتی نوێ"
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-xl px-2 text-xs text-muted transition hover:bg-raised hover:text-sun"
        >
          <Plus size={15} />
          <span className="hidden sm:inline">چاتی نوێ</span>
        </button>

        <span className="flex shrink-0 items-center gap-1.5 rounded-md bg-surface py-0.5 ps-1 pe-2 text-xs text-muted ring-1 ring-line">
          <LangBadge lang={lang} size={18} />
          <bdi dir="ltr">{lang.name}</bdi>
        </span>
      </div>
      {syncStatus !== 'local' && (
        <div className={`border-b border-line px-3 py-1.5 text-[11px] ${syncStatus === 'error' ? 'text-rose-300' : 'text-muted'}`} role={syncStatus === 'error' ? 'alert' : 'status'}>
          {syncError || (syncStatus === 'loading' ? 'چاتەکان بار دەکرێن…' : syncStatus === 'synced' ? 'چاتەکان لە cloud پاشەکەوت دەبن' : 'چاتەکان تەنها لەم ئامێرەدا پاشەکەوت دەبن')}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-5">
        {chat.messages.map((message, index) =>
          message.role === 'user' ? (
            <div key={message.id ?? index} className="flex justify-start">
              <div className="max-w-[92%] animate-rise rounded-2xl rounded-ss-md bg-raised px-4 py-2.5 ring-1 ring-line-strong/60">
                {message.text && (
                  <div className="whitespace-pre-wrap break-words text-sm leading-8">
                    {isolateLtr(message.text)}
                  </div>
                )}

                {message.images?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {message.images.map((image, imageIndex) => (
                      <div key={image.id ?? imageIndex} className="w-24">
                        <img
                          src={
                            image.dataUrl ||
                            image.preview ||
                            image.url
                          }
                          alt={image.name || 'وێنەی نێردراو'}
                          className="h-24 w-24 rounded-xl border border-line object-cover"
                        />
                        {image.name && (
                          <div
                            dir="ltr"
                            className="mt-1 truncate text-[10px] text-muted"
                          >
                            {image.name}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                <CopyMessageButton text={message.text || ''} />
              </div>
            </div>
          ) : (
            <AiMessage
              key={message.id ?? index}
              meta={message.meta}
              note={message.note}
              files={message.files}
              pending={message.pending}
              error={message.error}
              hasText={Boolean(message.text)}
              duration={message.duration}
              startedAt={message.startedAt}
              now={now}
              onRetry={message.error && index === chat.messages.length - 1 ? () => onRetry(sel) : null}
              copyText={[
                message.text || '',
                ...(message.fileContents || []).map((file) => `<file name="${file.name}">\n${file.content}\n</file>`),
              ].filter(Boolean).join('\n\n')}
            >
              {message.pending && !message.text ? (
                <span
                  className="flex h-8 items-center gap-1.5"
                  role="status"
                  aria-label="خەریکی نووسینە"
                >
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="size-1.5 animate-bounce rounded-full bg-sun/70"
                      style={{ animationDelay: dot * 0.15 + 's' }}
                    />
                  ))}
                </span>
              ) : (
                isolateLtr(message.text)
              )}
            </AiMessage>
          ),
        )}

        {chat.messages.length <= 1 && !typing && (
          <div className="mt-1 flex flex-col gap-2 ps-10">
            <span className="eyebrow">پێشنیار بۆ دەستپێکردن</span>

            {suggestions.map((suggestion, index) => {
              const Icon = suggestionIcons[index % suggestionIcons.length];

              return (
                <button
                  type="button"
                  key={suggestion}
                  onClick={() => submit(suggestion)}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-surface/60 px-3.5 py-2.5 text-start text-[13px] text-muted transition hover:border-line-strong hover:bg-surface hover:text-fg"
                >
                  <Icon
                    size={15}
                    className="shrink-0 text-subtle transition group-hover:text-sun"
                  />
                  <span className="flex-1">
                    {isolateLtr(suggestion)}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div ref={endRef} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="p-3 pt-1"
      >
        <div className="rounded-3xl border border-line-strong bg-surface/80 shadow-soft backdrop-blur transition focus-within:border-sun/50 focus-within:ring-4 focus-within:ring-sun/10">
          <div className="px-3 pt-3">
            <ModelPicker value={sel} onChange={pick} />
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={handleImageChange}
            className="hidden"
            aria-label="هەڵبژاردنی وێنە"
          />

          {images.length > 0 && (
            <div className="px-4 pt-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <ImageIcon size={14} className="text-leaf" />
                  {images.length} وێنە ئامادەیە
                </span>

                <span className="text-[10px] text-subtle">
                  {MAX_IMAGES - images.length} شوێن ماوە
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {images.map((image) => (
                  <ImagePreview
                    key={image.id}
                    image={image}
                    onRemove={() => removeImage(image.id)}
                    disabled={typing}
                  />
                ))}
              </div>
            </div>
          )}

          {imageError && (
            <div
              role="alert"
              className="mx-4 mt-3 whitespace-pre-wrap text-xs leading-6 text-rose-400"
            >
              {imageError}
            </div>
          )}

          {showImageUrl && (
            <div className="flex gap-2 px-4 pt-3">
              <input
                type="url"
                value={imageUrl}
                onChange={(event) => setImageUrl(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    addImageUrl();
                  }
                }}
                placeholder="بەستەری وێنەی Google دابنێ (https://...)"
                aria-label="بەستەری وێنە"
                className="min-w-0 flex-1 rounded-xl border border-line bg-panel px-3 py-2 text-xs outline-none focus:border-sun/60"
                dir="ltr"
              />
              <button type="button" onClick={addImageUrl} className="btn btn-outline h-9 px-3 text-xs">زیادکردن</button>
            </div>
          )}

          <textarea
            ref={boxRef}
            rows={1}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                submit();
              }
            }}
            aria-label="داواکاری"
            placeholder={
              images.length
                ? 'پرسیارێک دەربارەی وێنەکە بنووسە...'
                : 'داواکارییەکەت بنووسە...'
            }
            className="block max-h-42 w-full resize-none bg-transparent px-4 pb-1 pt-3.5 text-sm leading-7 outline-none placeholder:text-subtle"
          />

          <div className="flex items-center justify-between gap-2 px-3 pb-2.5 ps-4">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={openImagePicker}
                disabled={typing || images.length >= MAX_IMAGES}
                aria-label="زیادکردنی وێنە"
                title="زیادکردنی وێنە"
                className="grid size-8 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-raised hover:text-sun disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ImagePlus size={18} />
              </button>
              <button
                type="button"
                onClick={() => { setShowImageUrl((value) => !value); setImageError(''); }}
                disabled={typing || images.length >= MAX_IMAGES}
                aria-label="زیادکردنی وێنە بە بەستەر"
                title="زیادکردنی وێنە بە بەستەر"
                className="grid size-8 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-raised hover:text-sun disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Link2 size={17} />
              </button>

              <span className="hidden truncate text-[11px] text-subtle sm:block">
                Enter بۆ ناردن · Shift + Enter بۆ دێڕی نوێ
              </span>
            </div>

            {typing ? (
              <button
                type="button"
                onClick={onStop}
                aria-label="وەستاندن"
                className="ms-auto grid size-8 shrink-0 place-items-center rounded-xl bg-raised text-fg transition hover:bg-line-strong"
              >
                <Square size={12} fill="currentColor" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!canSend}
                aria-label="ناردن"
                className="ms-auto grid size-8 shrink-0 place-items-center rounded-xl bg-sun text-sun-ink transition hover:brightness-110 disabled:bg-raised disabled:text-subtle disabled:hover:brightness-100"
              >
                <ArrowUp size={17} strokeWidth={2.75} />
              </button>
            )}
          </div>
        </div>
      </form>
      {quotaPrompt && createPortal(
        <ProviderLimitModal
          currentProvider={quotaPrompt.provider}
          excludedProviders={quotaPrompt.exhaustedProviders}
          onClose={onDismissQuota}
          onSelect={(next) => {
            pick(next);
            onRetryWith(next);
          }}
        />,
        document.body
      )}
    </section>
  );
}
