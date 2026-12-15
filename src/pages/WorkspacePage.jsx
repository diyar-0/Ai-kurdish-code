import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Code2, Eye } from 'lucide-react';
import useChats from '../hooks/useChats';
import { getLang } from '../data/languages';
import { downloadZip } from '../utils/downloadZip';
import WorkspaceHeader from '../components/workspace/WorkspaceHeader';
import Sidebar from '../components/workspace/Sidebar';
import ChatPanel from '../components/workspace/ChatPanel';
import Resizer from '../components/workspace/Resizer';
import CodeEditor from '../components/workspace/CodeEditor';
import PreviewPanel from '../components/workspace/PreviewPanel';
import LanguageModal from '../components/LanguageModal';

const TABS = [
  { id: 'chat', label: 'چات', Icon: MessageSquare },
  { id: 'code', label: 'کۆد', Icon: Code2 },
  { id: 'preview', label: 'ئەنجام', Icon: Eye },
];

// لە شاشەی گەورە (xl) هەموو بەشەکان پێکەوە دەبینرێن؛ لە شاشەی بچووک تەنها یەک بەش بە تابەکان
const show = (tab, id) => (tab === id ? 'flex' : 'hidden') + ' xl:flex';

const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));
const MIN_EDITOR = 380;

// key={chat.id} وا دەکات هەر چاتێک فایلی کراوە و ئەنجامی تایبەتی خۆی هەبێت
function Project({ chat, lang, typing, quotaPrompt, syncStatus, syncError, onRetry, onRetryWith, onDismissQuota, onSend, onStop, onNewChat, onUpdateFile, onAddFile, onRemoveFile, onToggleSidebar, onRuntimeResult }) {
  const [activeName, setActiveName] = useState(chat.files[0]?.name);
  const [fullscreen, setFullscreen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [tab, setTab] = useState('chat');
  const [widths, setWidths] = useState({ chat: 360, preview: 440 });
  const bench = useRef(null);

  // ئەگەر فایلی کراوە سڕایەوە، بگەڕێتەوە سەر یەکەم فایل
  const current = chat.files.some((f) => f.name === activeName) ? activeName : chat.files[0]?.name;

  // دوگمەی «ڕەن»ی هێدەر ئەنجامەکە نوێ دەکاتەوە و لە شاشەی بچووک دەچێتە تابی ئەنجام
  useEffect(() => {
    const run = () => { setReloadKey((k) => k + 1); setTab('preview'); };
    window.addEventListener('akc-run', run);
    return () => window.removeEventListener('akc-run', run);
  }, []);

  // پانی پانێڵەکان: چات لە ڕاستە، ئەنجام لە چەپ، ئیدیتۆر لە ناوەڕاست
  const total = () => bench.current?.getBoundingClientRect().width ?? 1200;
  const setChat = (w) => setWidths((s) => ({ ...s, chat: clamp(w, 300, Math.min(560, total() - s.preview - MIN_EDITOR)) }));
  const setPreview = (w) => setWidths((s) => ({ ...s, preview: clamp(w, 320, Math.min(800, total() - s.chat - MIN_EDITOR)) }));

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2">
      <div role="tablist" aria-label="بەشەکان" className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-panel/80 p-1 backdrop-blur-xl xl:hidden">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition ${tab === id ? 'bg-raised text-fg shadow-sm ring-1 ring-line-strong' : 'text-muted hover:text-fg'}`}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      <div
        ref={bench}
        style={{ '--chat-w': widths.chat + 'px', '--preview-w': widths.preview + 'px' }}
        className="flex min-h-0 flex-1 animate-rise overflow-hidden rounded-3xl border border-line bg-panel/80 shadow-soft backdrop-blur-xl"
      >
        <ChatPanel
          className={show(tab, 'chat')}
          chat={chat}
          lang={lang}
          typing={typing}
          quotaPrompt={quotaPrompt}
          onRetry={onRetry}
          onRetryWith={onRetryWith}
          onDismissQuota={onDismissQuota}
          syncStatus={syncStatus}
          syncError={syncError}
          onSend={onSend}
          onStop={onStop}
          onNewChat={onNewChat}
          onToggleSidebar={onToggleSidebar}
        />
        <Resizer
          label="پانی چات"
          onDrag={(x) => setChat(bench.current.getBoundingClientRect().right - x)}
          onStep={(d) => setChat(widths.chat - d)}
        />
        <CodeEditor
          className={show(tab, 'code')}
          lang={lang}
          files={chat.files}
          activeName={current}
          onSelect={setActiveName}
          onChange={onUpdateFile}
          onAdd={onAddFile}
          onRemove={onRemoveFile}
        />
        <Resizer
          label="پانی ئەنجام"
          onDrag={(x) => setPreview(x - bench.current.getBoundingClientRect().left)}
          onStep={(d) => setPreview(widths.preview + d)}
        />
        <PreviewPanel
          className={show(tab, 'preview')}
          lang={lang}
          files={chat.files}
          onRuntimeResult={onRuntimeResult}
          reloadKey={reloadKey}
          onReload={() => setReloadKey((k) => k + 1)}
          fullscreen={fullscreen}
          onToggleFullscreen={() => setFullscreen((v) => !v)}
        />
      </div>
    </div>
  );
}

const isWide = () => typeof window !== 'undefined' && window.innerWidth >= 1536;

export default function WorkspacePage({ start, onBack }) {
  const { chats, active, typing, quotaPrompt, retry, dismissQuota, select, newChat, remove, sendMessage, stop, updateFile, addFile, removeFile, syncStatus, syncError, setRuntimeContext } = useChats(start);
  const [showSidebar, setShowSidebar] = useState(isWide);
  const [pickLang, setPickLang] = useState(false);
  const lang = getLang(active.lang);

  // لە شاشەی بچووک مێژوو وەک پەنجەرەی لاتەنیشت دەکرێتەوە و دوای هەڵبژاردن دادەخرێت
  const closeSidebar = () => { if (!isWide()) setShowSidebar(false); };
  const startNewChat = () => {
    if (typing) stop();
    setPickLang(true);
  };

  return (
    <div className="flex h-dvh flex-col bg-bg text-fg">
      <WorkspaceHeader
        lang={lang}
        title={active.title}
        canRun={Boolean(lang.preview || lang.runtime)}
        canDownload={active.files.length > 0}
        onBack={onBack}
        onZip={() => downloadZip(active.files, 'kurdish-code-' + lang.id)}
        onRun={() => window.dispatchEvent(new Event('akc-run'))}
      />
      <div className="flex min-h-0 flex-1 gap-2 px-2 pb-2 sm:px-3 sm:pb-3">
        {showSidebar && (
          <Sidebar chats={chats} activeId={active.id} onSelect={select} onNew={startNewChat} onRemove={remove} onClose={closeSidebar} />
        )}
        <Project
          key={active.id}
          chat={active}
          lang={lang}
          typing={typing}
          onSend={sendMessage}
          onRetry={retry}
          onRetryWith={retry}
          quotaPrompt={quotaPrompt}
          onDismissQuota={dismissQuota}
          syncStatus={syncStatus}
          syncError={syncError}
          onStop={stop}
          onNewChat={startNewChat}
          onUpdateFile={updateFile}
          onAddFile={addFile}
          onRemoveFile={removeFile}
          onToggleSidebar={() => setShowSidebar((v) => !v)}
          onRuntimeResult={setRuntimeContext}
        />
      </div>
      {pickLang && (
        <LanguageModal onClose={() => setPickLang(false)} onSelect={(id) => { newChat(id); setPickLang(false); }} />
      )}
    </div>
  );
}
