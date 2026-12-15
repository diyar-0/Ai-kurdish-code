import { Plus, Trash2 } from 'lucide-react';
import { getLang } from '../../data/languages';
import LangBadge from '../LangBadge';

export default function Sidebar({ chats, activeId, onSelect, onNew, onRemove, onClose }) {
  return (
    <>
      <div onClick={onClose} aria-hidden="true" className="fixed inset-0 z-30 animate-fade bg-black/60 2xl:hidden" />
      <aside className="fixed inset-y-2 start-2 z-40 flex w-72 max-w-[calc(100vw-1rem)] animate-pop flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-pop 2xl:static 2xl:z-auto 2xl:w-64 2xl:max-w-none 2xl:shrink-0 2xl:animate-none 2xl:shadow-none">
        <div className="p-3">
          <button onClick={() => { onNew(); onClose?.(); }} className="btn btn-outline w-full">
            <Plus size={16} className="text-sun" /> چاتی نوێ
          </button>
        </div>
        <div className="eyebrow px-4 pb-2 pt-1">مێژووی چاتەکان</div>
        <div className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-3">
          {chats.map((c) => {
            const on = c.id === activeId;
            return (
              <div key={c.id} className={`group relative flex items-center rounded-xl transition ${on ? 'bg-raised' : 'hover:bg-surface'}`}>
                {on && <span className="absolute inset-y-2.5 start-0 w-0.5 rounded-full bg-sun" />}
                <button onClick={() => { onSelect(c.id); onClose?.(); }} className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5 text-start">
                  <LangBadge lang={getLang(c.lang)} size={26} />
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-sm ${on ? 'font-semibold' : 'font-medium text-fg/85'}`}>{c.title}</span>
                    <span className="block text-xs text-subtle">{c.time}</span>
                  </span>
                </button>
                <button
                  onClick={() => { if (window.confirm('ئەم چاتە بسڕدرێتەوە؟')) onRemove(c.id); }}
                  aria-label="سڕینەوەی چات"
                  className="icon-btn me-1.5 size-7 hover:text-red-400 focus-visible:opacity-100 max-2xl:opacity-100 2xl:opacity-0 2xl:group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
}
