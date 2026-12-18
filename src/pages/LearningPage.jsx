import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronLeft, Clipboard, ClipboardCheck, Code2, Eye, Menu, Monitor, Maximize2, Minimize2, Pencil, RotateCcw, Search, Smartphone, Tablet, X } from 'lucide-react';
import previewStylesUrl from '../index.css?url';
import { COURSES, COURSE_CATEGORIES } from '../data/courses';
import { COURSE_LESSON_NOTES, HTML_FOUNDATION, getCourseExamples, getCourseLessonExample, getPreviewDocument } from '../data/courseContent';
import { highlight } from '../utils/highlight';
import Logo from '../components/Logo';

const COURSE_CODE_LANGUAGES = {
  html: 'html',
  css: 'css',
  javascript: 'js',
  python: 'py',
  react: 'jsx',
  tailwind: 'html',
  php: 'php',
  csharp: 'cs',
  typescript: 'ts',
  java: 'java',
  cpp: 'cpp',
  go: 'go',
  rust: 'rs',
  sql: 'sql',
  nodejs: 'js',
  vue: 'html',
  angular: 'ts',
  bootstrap: 'html',
  django: 'html',
  laravel: 'php',
  mongodb: 'js',
  git: 'sh',
  linux: 'sh',
  docker: 'dockerfile',
  kotlin: 'kt',
  swift: 'swift',
  c: 'c',
};

const getCourseLanguage = (courseId) => COURSE_CODE_LANGUAGES[courseId] ?? 'text';

const CSS_PREVIEW_MARKUP = `<nav class="menu"><strong>فێرگە</strong><a href="#">وانەکان</a><button>دەستپێبکە</button></nav>
<main class="cards"><article class="card"><h1>پێشبینینی CSS</h1><p>کۆدی CSS لەسەر ئەم ناوەڕۆکە جێبەجێ دەبێت.</p></article></main>`;

function makeJavaScriptPreview(code) {
  const safeCode = code.replace(/<\/script/gi, '<\\/script');
  return `<main style="font:14px/1.6 ui-monospace,monospace;color:#e2e8f0;background:#101418;padding:16px;border-radius:10px">
  <button id="show" type="button" style="padding:6px 12px">کلیک بکە</button>
  <p id="message"></p>
  <pre id="console-output" style="white-space:pre-wrap;margin:12px 0 0"></pre>
</main>
<script>
  const output = document.querySelector('#console-output');
  const format = (value) => typeof value === 'string' ? value : JSON.stringify(value);
  const write = (...values) => {
    if (output.textContent === 'هیچ دەرئەنجامێکی console نییە.') output.textContent = '';
    output.textContent += values.map(format).join(' ') + '\\n';
  };
  console.log = write;
  console.info = write;
  console.warn = (...values) => write('Warning:', ...values);
  console.error = (...values) => write('Error:', ...values);
  output.textContent = 'هیچ دەرئەنجامێکی console نییە.';
  try {
    ${safeCode}
  } catch (error) {
    output.textContent = 'Error: ' + error.message;
  }
</script>`;
}

function CourseCard({ course, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel p-5 text-start shadow-soft transition duration-200 hover:-translate-y-1 hover:border-line-strong hover:bg-surface focus-visible:outline-offset-4"
    >
      <span className="absolute inset-x-0 top-0 h-1 opacity-70 transition group-hover:opacity-100" style={{ backgroundColor: course.color }} />
      <span className="mb-5 flex items-center justify-between">
        <span
          dir="ltr"
          className="grid size-12 place-items-center rounded-2xl font-mono text-base font-bold transition group-hover:scale-105"
          style={{ backgroundColor: `${course.color}1f`, color: course.color, boxShadow: `inset 0 0 0 1px ${course.color}35` }}
        >
          {course.badge}
        </span>
        <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-subtle">{course.level}</span>
      </span>
      <span dir="ltr" className="mb-2 text-start text-xl font-bold text-fg">{course.name}</span>
      <span className="mb-6 text-sm leading-7 text-muted">{course.description}</span>
      <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-subtle">
        <span className="flex items-center gap-2"><BookOpen size={14} /> {course.topics.length} وانە <span className="text-line-strong">·</span> {course.category}</span>
        <span className="flex size-8 items-center justify-center rounded-full border border-line transition group-hover:border-transparent group-hover:bg-sun group-hover:text-sun-ink">
          <ChevronLeft size={16} className="transition group-hover:-translate-x-0.5" />
        </span>
      </span>
    </button>
  );
}

function CodeExample({ title, code, language = 'text', preview, previewCode = code, previewNote, previewHead = '', terminalOutput, terminalLabel = 'runtime', runnerUnavailable = false }) {
  const [editableCode, setEditableCode] = useState(code);
  const [copyState, setCopyState] = useState('idle');
  const [previewHeight, setPreviewHeight] = useState(256);
  const highlightRef = useRef(null);
  const previewFrameRef = useRef(null);
  const previewFrameId = useId();
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [previewExpanded, setPreviewExpanded] = useState(false);

  useEffect(() => {
    if (!previewExpanded) return;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setPreviewExpanded(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [previewExpanded]);

  useEffect(() => {
    const sizes = { desktop: 420, tablet: 620, mobile: 720 };
    setPreviewHeight(sizes[previewDevice] ?? 420);
  }, [previewDevice]);

  useEffect(() => {
    setEditableCode(code);
    setCopyState('idle');
  }, [code]);

  useEffect(() => {
    const handlePreviewResize = (event) => {
      if (event.source !== previewFrameRef.current?.contentWindow) return;
      if (event.data?.type !== 'akc-preview-size' || event.data.id !== previewFrameId) return;
      const minimumHeight = previewDevice === 'mobile' ? 720 : previewDevice === 'tablet' ? 620 : 420;
      const measuredHeight = Math.ceil(Number(event.data.height) || 0);
      const height = Math.max(minimumHeight, Math.min(1200, measuredHeight));
      setPreviewHeight((current) => current === height ? current : height);
    };

    window.addEventListener('message', handlePreviewResize);
    return () => window.removeEventListener('message', handlePreviewResize);
  }, [previewFrameId, previewDevice]);

  const isEdited = editableCode !== code;
  const hasPreview = Boolean(preview);
  const livePreview = typeof previewCode === 'function'
    ? previewCode(editableCode)
    : previewCode === code ? editableCode : previewCode;
  const livePreviewHead = typeof previewHead === 'function'
    ? previewHead(editableCode)
    : previewHead;
  const needsRuntimeNotice = runnerUnavailable || (isEdited && terminalOutput !== undefined);
  const showTerminalOutput = terminalOutput !== undefined && !isEdited;

  const copyCode = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyState('error');
      return;
    }
    try {
      await navigator.clipboard.writeText(editableCode);
      setCopyState('copied');
    } catch (error) {
      console.error('Unable to copy the code example.', error);
      setCopyState('error');
    }
  };

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-line bg-panel shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold"><Code2 size={16} className="text-leaf" /> {title}</span>
        {(hasPreview || showTerminalOutput || needsRuntimeNotice) && <span className="hidden items-center gap-1.5 text-xs text-subtle sm:flex"><Eye size={14} /> دەرئەنجام</span>}
      </div>
      <div className={`grid ${hasPreview || showTerminalOutput || needsRuntimeNotice ? 'lg:grid-cols-2' : ''}`}>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-code/70 px-4 py-2 text-[11px] text-subtle">
            <span className="flex min-w-0 items-center gap-2">
              <span className="size-2 shrink-0 rounded-full bg-[#4fc1ff]" />
              <span className="flex items-center gap-1"><Pencil size={11} /> کۆد ـ دەستکاری بکە</span>
              <span dir="ltr" className="truncate font-mono">{language}</span>
            </span>
            <span className="flex items-center gap-1">
              {isEdited && (
                <button type="button" onClick={() => setEditableCode(code)} className="icon-btn size-7" aria-label="گەڕاندنەوەی کۆدی سەرەتا" title="گەڕاندنەوەی کۆدی سەرەتا">
                  <RotateCcw size={14} />
                </button>
              )}
              <button type="button" onClick={copyCode} className="icon-btn size-7" aria-label="کۆپیکردنی کۆدی دەستکاریکراو" title={copyState === 'copied' ? 'کۆپی کرا' : 'کۆپی'}>
                {copyState === 'copied' ? <ClipboardCheck size={14} className="text-leaf" /> : <Clipboard size={14} />}
              </button>
            </span>
          </div>
          <div className="relative min-h-40 overflow-hidden bg-code">
            <pre ref={highlightRef} dir="ltr" aria-hidden="true" className="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre-wrap break-words p-5 text-left font-mono text-sm leading-7 text-fg [font-variant-ligatures:none] [tab-size:2]"><code>{highlight(editableCode, language)}{editableCode.endsWith('\n') ? ' ' : ''}</code></pre>
            <textarea
              dir="ltr"
              value={editableCode}
              onChange={(event) => setEditableCode(event.target.value)}
              onScroll={(event) => {
                if (highlightRef.current) highlightRef.current.scrollTop = event.currentTarget.scrollTop;
              }}
              onKeyDown={(event) => {
                if (event.key === 'Tab') {
                  event.preventDefault();
                  const textarea = event.currentTarget;
                  const { selectionStart, selectionEnd } = textarea;
                  const updated = editableCode.slice(0, selectionStart) + '  ' + editableCode.slice(selectionEnd);
                  setEditableCode(updated);
                  requestAnimationFrame(() => {
                    textarea.selectionStart = textarea.selectionEnd = selectionStart + 2;
                  });
                }
              }}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-label={`دەستکاریی کۆدی ${language}`}
              className="relative block h-64 min-h-40 max-h-[28rem] w-full resize-y overflow-auto whitespace-pre-wrap break-words border-0 bg-transparent p-5 text-left font-mono text-sm leading-7 text-transparent caret-sun outline-none selection:bg-sun/25 [font-variant-ligatures:none] [tab-size:2]"
            />
          </div>
        </div>
        {(hasPreview || showTerminalOutput || needsRuntimeNotice) && (
          <div className="min-w-0 border-t border-line lg:border-s lg:border-t-0">
            <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2 text-[11px] text-subtle">
              <span>{showTerminalOutput ? 'دەرئەنجامی ترمیناڵی نموونەیی' : hasPreview ? 'ئەنجامی کۆدەکە' : 'جێبەجێکردنی کۆد'}</span>
              {hasPreview && <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-leaf" /> زیندوو</span>}
            </div>
            {showTerminalOutput && (
              <div className="min-h-40 bg-[#101418] p-4 font-mono text-sm text-green-300" dir="ltr">
                <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-2 text-xs text-slate-400">
                  <span className="size-2 rounded-full bg-rose-400" />
                  <span className="size-2 rounded-full bg-amber-300" />
                  <span className="size-2 rounded-full bg-green-400" />
                  <span className="ml-2">Terminal · {terminalLabel}</span>
                </div>
                <pre className="whitespace-pre-wrap">{terminalOutput}</pre>
              </div>
            )}
            {needsRuntimeNotice && !showTerminalOutput && !hasPreview && (
              <div role="status" className="min-h-40 bg-surface p-5 text-sm leading-7 text-muted">
                جێبەجێکەری ڕاستەقینەی <span dir="ltr" className="font-mono text-fg">{terminalLabel}</span> لەم وێبگەیەدا دانەمەزراوە؛ بۆیە ئەم کۆدە جێبەجێ نەکراوە و دەرئەنجامی ساختە نیشان نادرێت.
              </div>
            )}
            {hasPreview && (
              <div className={previewExpanded ? 'fixed inset-3 z-[80] flex flex-col rounded-3xl border border-line-strong bg-[#0b1110] p-3 shadow-pop sm:inset-5' : 'p-3'}>
                {previewExpanded && (
                  <div className="absolute inset-0 -z-10 bg-black/70 backdrop-blur-md" onClick={() => setPreviewExpanded(false)} />
                )}
                <div className="mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1110] shadow-[0_18px_45px_-24px_rgba(0,0,0,.85)]">
                  <div className="flex h-12 shrink-0 items-center gap-2 border-b border-white/8 bg-[#111817] px-3" dir="ltr">
                    <span className="size-2.5 rounded-full bg-[#ff6b6b]/90" />
                    <span className="size-2.5 rounded-full bg-[#f4bd50]/90" />
                    <span className="size-2.5 rounded-full bg-[#74d9ae]/90" />
                    <div className="mx-auto flex items-center gap-1 rounded-xl border border-white/8 bg-black/20 p-1" dir="ltr">
                      {[
                        { id: 'desktop', label: 'کامپیوتەر', icon: Monitor },
                        { id: 'tablet', label: 'تابلێت', icon: Tablet },
                        { id: 'mobile', label: 'مۆبایل', icon: Smartphone },
                      ].map(({ id, label, icon: DeviceIcon }) => (
                        <button
                          type="button"
                          key={id}
                          onClick={() => setPreviewDevice(id)}
                          aria-label={label}
                          title={label}
                          className={`grid size-8 place-items-center rounded-lg transition ${previewDevice === id ? 'bg-sun text-sun-ink shadow-sm' : 'text-slate-400 hover:bg-white/8 hover:text-white'}`}
                        >
                          <DeviceIcon size={15} />
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewExpanded((expanded) => !expanded)}
                      aria-label={previewExpanded ? 'دەرچوون لە شاشەی تەواو' : 'گەورەکردنی preview'}
                      title={previewExpanded ? 'دەرچوون لە شاشەی تەواو' : 'گەورەکردن'}
                      className="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/8 hover:text-white"
                    >
                      {previewExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                    </button>
                  </div>
                  <div className="flex min-h-0 flex-1 items-start justify-center overflow-auto bg-[radial-gradient(circle_at_50%_0%,rgba(116,217,174,.10),transparent_36%),#090d0c] p-3 sm:p-5">
                    <iframe
                      title={`پیشاندانی ${title}`}
                      sandbox="allow-scripts"
                      referrerPolicy="no-referrer"
                      ref={previewFrameRef}
                      srcDoc={getPreviewDocument(livePreview, { stylesheetUrl: previewStylesUrl, headMarkup: livePreviewHead, frameId: previewFrameId })}
                      className="block shrink-0 rounded-xl border border-black/10 bg-white shadow-[0_20px_60px_-28px_rgba(0,0,0,.9)]"
                      style={{
                        width: previewDevice === 'desktop' ? '100%' : previewDevice === 'tablet' ? '768px' : '390px',
                        maxWidth: previewDevice === 'desktop' ? '100%' : 'calc(100% - 12px)',
                        height: previewExpanded ? 'calc(100vh - 140px)' : previewHeight,
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
            {isEdited && showTerminalOutput && (
              <p role="status" className="border-t border-line bg-surface p-4 text-sm leading-7 text-muted">
                ئەم دەرئەنجامە تەنها بۆ کۆدی سەرەتاییە؛ کۆدی دەستکاریکراو جێبەجێ نەکراوە چونکە runner ـی {terminalLabel} بەردەست نییە.
              </p>
            )}
          </div>
        )}
      </div>
      {copyState === 'error' && (
        <p role="status" className="border-t border-line bg-surface px-4 py-2 text-xs text-rose-400">
          کۆپی نەکرا؛ مۆڵەتی clipboard لە براوزەر پشکنە و دەقەکە بە دەست هەڵبژێرە.
        </p>
      )}
      {previewNote && (
        <div className="border-t border-line bg-surface px-4 py-3">
          <p className="text-sm leading-7 text-muted"><strong className="text-fg">تێبینی:</strong> {previewNote}</p>
        </div>
      )}
    </section>
  );
}

function ExampleBrowser({ examples, selectedIndex, onSelect, courseId, preview = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const example = examples[selectedIndex];
  const filteredExamples = examples
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => `${item.title} ${item.type ?? ''} ${item.description ?? ''}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const goTo = (index) => onSelect((index + examples.length) % examples.length);

  return (
    <div className="mt-7 grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="relative sticky top-20 z-20 h-fit max-h-[calc(100vh-6rem)] overflow-visible rounded-2xl border border-line bg-panel p-3">
        <div className="mb-1 flex items-center justify-between gap-2 lg:hidden">
          <span className="px-1 text-xs font-bold text-subtle">لیستی نموونەکان</span>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="example-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex min-w-0 items-center gap-2 rounded-xl border border-line-strong bg-surface px-3 py-2 text-sm"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
            <span className="truncate">{example.title}</span>
          </button>
        </div>
        <p className="hidden px-3 py-2 text-xs font-bold text-subtle lg:block">لیستی نموونەکان</p>
        <label className="mb-2 flex h-9 items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5">
          <Search size={14} className="shrink-0 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="گەڕان لە نموونەکان..."
            aria-label="گەڕان لە نموونەکان"
            className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-subtle"
          />
        </label>
        <div id="example-menu" role="tablist" aria-label="هەڵبژاردنی نموونە" className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-3 top-full z-40 mt-2 max-h-[60vh] flex-col gap-1 overflow-y-auto overscroll-contain rounded-xl border border-line bg-panel p-2 shadow-pop lg:static lg:z-auto lg:mt-0 lg:flex lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:border-0 lg:p-0 lg:shadow-none`}>
          {filteredExamples.map(({ item, index }) => (
            <button
              type="button"
              role="tab"
              id={`example-tab-${item.id ?? index}`}
              aria-selected={selectedIndex === index}
              aria-controls={`example-panel-${item.id ?? index}`}
              key={item.id ?? item.title}
              onClick={() => {
                onSelect(index);
                setMenuOpen(false);
              }}
              className={`w-full shrink-0 rounded-xl border px-3 py-2.5 text-start text-sm transition ${selectedIndex === index ? 'border-sun/60 bg-sun/10 font-semibold text-fg' : 'border-transparent text-muted hover:border-line hover:bg-surface hover:text-fg'}`}
            >
              <span className="block">{item.title}</span>
              {item.type && <span className="mt-1 block text-xs text-subtle">{item.type}</span>}
            </button>
          ))}
          {!filteredExamples.length && <p className="px-3 py-4 text-center text-xs text-muted">هیچ نموونەیەک نەدۆزرایەوە.</p>}
        </div>
      </aside>
      <article
        role="tabpanel"
        id={`example-panel-${example.id ?? selectedIndex}`}
        aria-labelledby={`example-tab-${example.id ?? selectedIndex}`}
        className="min-w-0 rounded-2xl border border-line bg-panel p-5 sm:p-7"
      >
        {example.type && <span className="eyebrow">{example.type}</span>}
        <h3 className="mt-1 font-display text-xl font-bold">{example.title}</h3>
        {example.description && <p className="mt-3 leading-8 text-muted">{example.description}</p>}
        <CodeExample
          title="کۆد و دەرئەنجام"
          code={example.code}
          language={example.language ?? getCourseLanguage(courseId)}
          preview={example.preview ?? (preview || courseId === 'javascript')}
          previewCode={courseId === 'javascript'
            ? (editedCode) => makeJavaScriptPreview(editedCode)
            : example.previewCode ?? example.code}
          previewHead={
            courseId === 'css'
              ? (editedCode) => `<style>${editedCode}</style>`
              : courseId === 'tailwind'
                ? '<script src="https://cdn.tailwindcss.com"></script>'
                : example.previewHead
          }
          previewNote={example.previewNote ?? example.note}
          terminalOutput={example.terminalOutput ?? example.output}
          terminalLabel={courseId}
          runnerUnavailable={!preview && example.output === undefined}
        />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <button type="button" onClick={() => goTo(selectedIndex - 1)} className="btn btn-outline">
            <ArrowRight size={16} /> نموونەی پێشوو
          </button>
          <span className="text-xs text-subtle">{selectedIndex + 1} لە {examples.length}</span>
          <button type="button" onClick={() => goTo(selectedIndex + 1)} className="btn btn-outline">
            نموونەی دواتر <ArrowLeft size={16} />
          </button>
        </div>
      </article>
    </div>
  );
}

export default function LearningPage({ onBack }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(COURSE_CATEGORIES[0]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [section, setSection] = useState('lessons');
  const [lessonMenuOpen, setLessonMenuOpen] = useState(false);
  const [exampleIndex, setExampleIndex] = useState(0);

  const filteredCourses = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return COURSES.filter((course) => {
      const matchesCategory = category === COURSE_CATEGORIES[0] || course.category === category;
      const matchesQuery = !term || `${course.name} ${course.description} ${course.category}`.toLocaleLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const openCourse = (course) => {
    setSelectedCourse(course);
    setLessonIndex(0);
    setExampleIndex(0);
    setSection('lessons');
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCourse = () => {
    setSelectedCourse(null);
    setQuery('');
  };

  const lessonTitle = selectedCourse?.topics[lessonIndex];
  const lessonNote = selectedCourse && COURSE_LESSON_NOTES[selectedCourse.id]?.[lessonIndex];
  const lessonExample = selectedCourse && getCourseLessonExample(selectedCourse.id, lessonIndex);
  const courseExamples = selectedCourse && getCourseExamples(selectedCourse.id);
  const isHtml = selectedCourse?.id === 'html';
  const isCss = selectedCourse?.id === 'css';
  const activeExampleIndex = courseExamples ? Math.min(exampleIndex, courseExamples.length - 1) : 0;

  return (
    <div className="min-h-screen bg-bg text-fg">
      <nav className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <button type="button" onClick={selectedCourse ? closeCourse : onBack} aria-label="گەڕانەوە" className="rounded-lg">
            <Logo />
          </button>
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <span className="hidden text-subtle sm:inline">فێرگەی کۆدنووسی</span>
            {selectedCourse && (
              <>
                <ChevronLeft size={14} className="text-subtle" />
                <span dir="ltr" className="font-semibold text-fg">{selectedCourse.name}</span>
              </>
            )}
          </div>
          {selectedCourse ? (
            <button type="button" onClick={closeCourse} className="btn btn-quiet h-9 px-2.5 text-xs sm:px-3 sm:text-sm">
              <ArrowRight size={15} /> <span className="hidden sm:inline">هەموو کۆرسەکان</span><span className="sm:hidden">گەڕانەوە</span>
            </button>
          ) : <span className="w-16 sm:w-28" />}
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        {selectedCourse ? (
          <>
            <section className="relative mb-6 overflow-hidden rounded-3xl border border-line bg-panel shadow-soft">
              <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-32 size-80 rounded-full blur-3xl" style={{ backgroundColor: `${selectedCourse.color}18` }} />
              <div className="relative grid gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-end">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-subtle">
                    <span>فێرگە</span><ChevronLeft size={13} /><span>{selectedCourse.category}</span><ChevronLeft size={13} /><span dir="ltr">{selectedCourse.name}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span
                      dir="ltr"
                      className="grid size-14 shrink-0 place-items-center rounded-2xl font-mono text-xl font-bold sm:size-16 sm:text-2xl"
                      style={{ backgroundColor: `${selectedCourse.color}20`, color: selectedCourse.color, boxShadow: `inset 0 0 0 1px ${selectedCourse.color}45` }}
                    >
                      {selectedCourse.badge}
                    </span>
                    <div className="min-w-0">
                      <span className="mb-1 inline-flex rounded-full border border-line bg-surface/80 px-2.5 py-1 text-[11px] text-muted">{selectedCourse.level}</span>
                      <h1 dir="ltr" className="text-start font-display text-2xl font-extrabold sm:text-3xl">{selectedCourse.name}</h1>
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{selectedCourse.description}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-bg/55 p-4">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="text-muted">پێشکەوتنی ڕێڕەو</span>
                    <span className="font-semibold text-fg">{lessonIndex + 1} / {selectedCourse.topics.length}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-raised" role="progressbar" aria-label="پێشکەوتنی وانەکان" aria-valuemin={0} aria-valuemax={selectedCourse.topics.length} aria-valuenow={lessonIndex + 1}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${((lessonIndex + 1) / selectedCourse.topics.length) * 100}%`, backgroundColor: selectedCourse.color }} />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-subtle">
                    <span className="flex items-center gap-1.5"><BookOpen size={14} /> {selectedCourse.topics.length} وانە</span>
                    <span className="flex items-center gap-1.5"><Code2 size={14} /> {courseExamples.length} نموونە</span>
                  </div>
                </div>
              </div>
            </section>

            <div role="tablist" aria-label="بەشەکانی کۆرس" className="mb-6 flex gap-2 overflow-x-auto rounded-2xl border border-line bg-panel p-1.5">
              <button
                role="tab"
                aria-selected={section === 'lessons'}
                type="button"
                onClick={() => setSection('lessons')}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${section === 'lessons' ? 'bg-sun text-sun-ink shadow-soft' : 'text-muted hover:bg-surface hover:text-fg'}`}
              >
                <BookOpen size={16} /> ڕێڕەوی وانەکان
              </button>
              <button
                role="tab"
                aria-selected={section === 'examples'}
                type="button"
                onClick={() => setSection('examples')}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${section === 'examples' ? 'bg-sun text-sun-ink shadow-soft' : 'text-muted hover:bg-surface hover:text-fg'}`}
              >
                <Code2 size={16} /> {isHtml ? 'پەڕستەی تاگ و نموونەکان' : 'کتێبخانەی نموونەکان'}
                <span className="rounded-full bg-bg/15 px-2 py-0.5 text-[11px]">{courseExamples.length}</span>
              </button>
            </div>

            {section === 'examples' ? (
              <ExampleBrowser
                examples={courseExamples}
                selectedIndex={activeExampleIndex}
                onSelect={setExampleIndex}
                courseId={selectedCourse.id}
                preview={isHtml || isCss || selectedCourse.id === 'tailwind'}
              />
            ) : (
              <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
                <aside className="relative sticky top-[4.5rem] z-30 h-fit max-h-none overflow-visible rounded-2xl border border-line bg-panel p-3 shadow-soft lg:top-20 lg:z-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
                  <div className="mb-3 flex items-center justify-between gap-2 px-1">
                    <span className="text-xs font-bold text-fg">ڕێڕەوی فێربوون</span>
                    <span className="rounded-full bg-surface px-2 py-1 text-[11px] text-subtle">{lessonIndex + 1} / {selectedCourse.topics.length}</span>
                  </div>
                  <div className="mb-3 h-1 overflow-hidden rounded-full bg-raised">
                    <div className="h-full rounded-full bg-leaf transition-all" style={{ width: `${((lessonIndex + 1) / selectedCourse.topics.length) * 100}%` }} />
                  </div>
                  <div className="mb-2 flex items-center justify-between lg:hidden">
                    <span className="px-1 text-[11px] text-subtle">وانەی ئێستا</span>
                    <button
                      type="button"
                      aria-expanded={lessonMenuOpen}
                      aria-controls="lesson-menu"
                      onClick={() => setLessonMenuOpen((open) => !open)}
                      className="flex min-w-0 items-center gap-2 rounded-xl border border-line-strong bg-surface px-3 py-2 text-xs"
                    >
                      {lessonMenuOpen ? <X size={16} /> : <Menu size={16} />}
                      <span className="truncate">{lessonIndex + 1}. {lessonTitle}</span>
                    </button>
                  </div>
                  <div id="lesson-menu" role="tablist" aria-label="هەڵبژاردنی وانە" className={`${lessonMenuOpen ? 'flex' : 'hidden'} absolute inset-x-3 top-full z-40 mt-2 max-h-[60vh] flex-col gap-1 overflow-y-auto overscroll-contain rounded-xl border border-line bg-panel p-2 shadow-pop lg:static lg:z-auto lg:mt-0 lg:flex lg:max-h-none lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none`}>
                    {selectedCourse.topics.map((topic, index) => (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={lessonIndex === index}
                        key={topic}
                        onClick={() => {
                          setLessonIndex(index);
                          setLessonMenuOpen(false);
                        }}
                        className={`flex w-full shrink-0 items-center gap-3 rounded-xl border px-3 py-3 text-start text-sm transition ${lessonIndex === index ? 'border-sun/30 bg-sun/10 font-semibold text-fg' : 'border-transparent text-muted hover:border-line hover:bg-surface hover:text-fg'}`}
                      >
                        <span className={`grid size-7 shrink-0 place-items-center rounded-lg text-[11px] ${index < lessonIndex ? 'bg-leaf/15 text-leaf' : lessonIndex === index ? 'bg-sun text-sun-ink' : 'bg-surface text-subtle'}`}>
                          {index < lessonIndex ? <Check size={14} /> : index + 1}
                        </span>
                        <span className="leading-6">{topic}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection('examples')}
                    className="mt-3 flex w-full items-center gap-2 rounded-xl border border-dashed border-line-strong px-3 py-3 text-start text-sm text-sun transition hover:border-sun/50 hover:bg-surface"
                  >
                    <Code2 size={15} /> بینینی هەموو نموونەکان
                  </button>
                </aside>

                <article className="min-w-0 rounded-3xl border border-line bg-panel p-5 shadow-soft sm:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted">{selectedCourse.category} <span dir="ltr">· {selectedCourse.name}</span></span>
                    <span className="text-xs text-subtle">وانەی {lessonIndex + 1} لە {selectedCourse.topics.length}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-relaxed sm:text-3xl">{lessonTitle}</h2>

                  {isHtml && lessonIndex === 0 && (
                    <>
                      <p className="mt-4 max-w-3xl leading-8 text-muted">{HTML_FOUNDATION.overview}</p>
                      <div className="mt-7 rounded-2xl border border-line-strong bg-surface p-5">
                        <h3 className="mb-3 font-bold">پێکهاتەی بنەڕەتیی پەڕەی HTML</h3>
                        <CodeExample
                          title="پێکهاتەی تەواوی HTML"
                          code={HTML_FOUNDATION.structure}
                          language="html"
                          preview
                        />
                      </div>
                      <section className="mt-7">
                        <h3 className="mb-3 font-bold">بنەما گرنگەکانی HTML</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {HTML_FOUNDATION.fundamentals.map(([title, description]) => (
                            <div key={title} className="rounded-xl border border-line bg-surface p-4">
                              <h4 className="font-semibold">{title}</h4>
                              <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    </>
                  )}
                  <p className="mt-4 max-w-3xl leading-8 text-muted">
                    {`${selectedCourse.description} ${lessonNote ?? `لەم وانەیەدا ${lessonTitle} بە نموونەی کۆد فێردەبیت.`}`}
                  </p>
                  {!(isHtml && lessonIndex === 0) && (
                    <CodeExample
                      title={lessonExample.title}
                      code={lessonExample.code}
                      language={getCourseLanguage(selectedCourse.id)}
                      preview={isHtml || isCss || selectedCourse.id === 'tailwind' || selectedCourse.id === 'javascript'}
                      previewCode={selectedCourse.id === 'javascript' ? (editedCode) => makeJavaScriptPreview(editedCode) : isCss ? CSS_PREVIEW_MARKUP : lessonExample.code}
                      previewHead={isCss ? (editedCode) => `<style>${editedCode}</style>` : ''}
                      terminalOutput={lessonExample.output}
                      terminalLabel={selectedCourse.id}
                      runnerUnavailable={!isHtml && !isCss && selectedCourse.id !== 'tailwind' && selectedCourse.id !== 'javascript' && lessonExample.output === undefined}
                    />
                  )}

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                    <button
                      type="button"
                      disabled={lessonIndex === 0}
                      onClick={() => setLessonIndex((index) => index - 1)}
                      className="btn btn-outline disabled:opacity-40"
                    >
                      <ArrowRight size={16} /> وانەی پێشوو
                    </button>
                    <span className="order-first w-full text-center text-xs text-subtle sm:order-none sm:w-auto">{lessonIndex + 1} / {selectedCourse.topics.length}</span>
                    <button
                      type="button"
                      disabled={lessonIndex === selectedCourse.topics.length - 1}
                      onClick={() => {
                        setLessonIndex((index) => index + 1);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="btn btn-outline disabled:opacity-40"
                    >
                      وانەی دواتر <ArrowLeft size={16} />
                    </button>
                  </div>
                </article>
              </div>
            )}
          </>
        ) : (
          <>
            <section className="relative mb-8 overflow-hidden rounded-3xl border border-line bg-panel shadow-soft">
              <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-24 size-72 rounded-full bg-leaf/10 blur-3xl" />
              <div className="relative flex flex-col gap-6 p-6 sm:p-9 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-xs text-muted">
                    <BookOpen size={14} className="text-leaf" /> فێربوون بە زمانی کوردی
                  </span>
                  <h1 className="mt-4 font-display text-2xl font-extrabold leading-[1.6] sm:text-3xl">فێرگەی تەکنەلۆژیا و پرۆگرامسازی</h1>
                  <p className="mt-2 leading-8 text-muted">ڕێگای فێربوونێک هەڵبژێرە؛ وانە، کۆدی نموونە و ئەنجامی پیشاندراو لە هەمان شوێندا ببینە.</p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:min-w-72">
                  <div className="rounded-2xl border border-line bg-bg/50 p-4">
                    <span className="block text-2xl font-bold text-fg">{COURSES.length}</span>
                    <span className="mt-1 block text-xs text-subtle">ڕێگای فێربوون</span>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg/50 p-4">
                    <span className="block text-2xl font-bold text-fg">٥</span>
                    <span className="mt-1 block text-xs text-subtle">وانە بۆ هەر کۆرس</span>
                  </div>
                </div>
              </div>
            </section>

            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">دەستپێکردنی ڕێگاکەت</span>
                <h2 className="mt-1 font-display text-xl font-bold">تەکنەلۆژیاکەت هەڵبژێرە</h2>
                <p className="mt-1 text-sm text-muted">زمان، فریم‌وۆرک یان ئامرازێک هەڵبژێرە بۆ دەستپێکردنی وانەکان.</p>
              </div>
              <label className="flex h-11 w-full items-center gap-2 rounded-xl border border-line-strong bg-panel px-3 focus-within:border-sun/60 md:max-w-xs">
                <Search size={17} className="shrink-0 text-subtle" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="بگەڕێ بۆ CSS، Python..."
                  aria-label="گەڕان بە ناوی تەکنەلۆژیا"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle"
                />
              </label>
            </div>

            <div role="tablist" aria-label="پۆلی تەکنەلۆژیاکان" className="mb-5 flex gap-2 overflow-x-auto pb-2">
              {COURSE_CATEGORIES.map((item) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={category === item}
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition ${category === item ? 'border-sun/50 bg-sun/10 font-semibold text-fg' : 'border-line-strong bg-panel text-muted hover:bg-surface hover:text-fg'}`}
                >
                  {item}
                  <span className="text-[11px] opacity-70">{item === COURSE_CATEGORIES[0] ? COURSES.length : COURSES.filter((course) => course.category === item).length}</span>
                </button>
              ))}
            </div>

            {filteredCourses.length ? (
              <>
                <div className="mb-3 flex items-center justify-between text-xs text-subtle">
                  <span>{filteredCourses.length} کۆرس</span>
                  <span>هەڵبژاردن بۆ بینینی وانە و نموونەکان</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredCourses.map((course) => <CourseCard key={course.id} course={course} onClick={() => openCourse(course)} />)}
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-line bg-panel px-5 py-12 text-center">
                <Search size={24} className="mx-auto text-subtle" />
                <p className="mt-3 font-semibold">هیچ وانەیەک نەدۆزرایەوە</p>
                <p className="mt-1 text-sm text-muted">ناوی تەکنەلۆژیاکە بگۆڕە یان پۆلێکی تر هەڵبژێرە.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
