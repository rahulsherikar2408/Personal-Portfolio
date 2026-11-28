import {
  FileText,
  Kanban,
  Film,
  Video,
  ShoppingBag,
  MapPin,
  Sparkles,
  CheckCircle2,
  Star,
} from 'lucide-react';

/**
 * Clean, bespoke UI preview thumbnails for each project.
 * Maintains consistent 16:10 aspect ratio and crisp vector rendering across themes.
 */
export function ProjectPreview({ type }) {
  if (type === 'documind') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-indigo-950 to-zinc-950 p-4 text-zinc-100">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5 font-mono text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            DocuMind RAG
          </span>
          <span className="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] text-indigo-200">
            Gemini Vision OCR
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2.5 my-2">
          <div className="col-span-2 rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-medium text-zinc-300">
              <FileText className="h-3 w-3 text-indigo-400" />
              <span>Report.pdf</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-white/15" />
              <div className="h-1.5 w-4/5 rounded bg-white/10" />
              <div className="h-1.5 w-full rounded bg-indigo-400/35" />
              <div className="h-1.5 w-3/4 rounded bg-white/10" />
            </div>
          </div>
          <div className="col-span-3 flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="space-y-1.5">
              <div className="rounded bg-indigo-500/20 px-2 py-1 text-[10px] text-indigo-100">
                Summarize key architecture findings
              </div>
              <div className="rounded bg-white/5 px-2 py-1 text-[10px] text-zinc-300">
                Vector search matched 4 chunks <span className="font-mono text-indigo-300">[p.3]</span>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between text-[9px] font-mono text-emerald-300">
              <span>768-d Embeddings</span>
              <span>Page Cited</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'taskflow') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-900 via-slate-900 to-zinc-950 p-4 text-zinc-100">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-sky-300">
            <Kanban className="h-3.5 w-3.5" />
            TaskFlow Workspace
          </span>
          <span className="rounded bg-sky-500/20 px-2 py-0.5 font-mono text-[10px] text-sky-200">
            MEAN Stack
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          {[
            { title: 'To Do', color: 'bg-zinc-400', items: ['Auth API', 'Filters'] },
            { title: 'Active', color: 'bg-sky-400', items: ['Kanban UI', 'Charts'] },
            { title: 'Done', color: 'bg-emerald-400', items: ['CRUD API'] },
          ].map((col) => (
            <div key={col.title} className="rounded-lg border border-white/10 bg-white/5 p-2">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium text-zinc-300">
                <span className={`h-1.5 w-1.5 rounded-full ${col.color}`} />
                <span>{col.title}</span>
              </div>
              <div className="space-y-1.5">
                {col.items.map((item) => (
                  <div
                    key={item}
                    className="rounded border border-white/10 bg-zinc-900/80 px-1.5 py-1 text-[9px] text-zinc-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'watchlist') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-950 via-neutral-900 to-rose-950/70 p-4 text-zinc-100">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-rose-300">
            <Film className="h-3.5 w-3.5" />
            Movie Watchlist
          </span>
          <span className="rounded bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] text-rose-200">
            TMDB + Redux
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          {['Trending', 'Top Rated', 'Saved'].map((label) => (
            <div
              key={label}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2 h-20"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-zinc-300">
                  {label}
                </span>
                <Star className="h-3 w-3 text-amber-400" />
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-4/5 rounded bg-white/20" />
                <div className="h-1 w-1/2 rounded bg-rose-400/50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'pingup') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-950 via-violet-950/80 to-zinc-950 p-4 text-zinc-100">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-violet-300">
            <Video className="h-3.5 w-3.5" />
            PingUp Real-Time
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            WebRTC · Socket.IO
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2.5 my-2">
          <div className="col-span-2 flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2.5 h-20">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-zinc-200">HD Call Live</span>
            </div>
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="h-2 w-2 rounded-full bg-rose-400" />
            </div>
          </div>
          <div className="col-span-3 flex flex-col justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 p-2.5 h-20">
            <div className="w-4/5 rounded bg-white/10 px-2 py-1 text-[9px] text-zinc-200">
              Hey! Ready for code review?
            </div>
            <div className="ml-auto w-3/4 rounded bg-violet-500/30 px-2 py-1 text-[9px] text-violet-100">
              Joining WebRTC room now
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'shopkartz') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-950 via-emerald-950/60 to-slate-950 p-4 text-zinc-100">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-emerald-300">
            <ShoppingBag className="h-3.5 w-3.5" />
            ShopKartz Commerce
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
            Firebase · Razorpay
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="col-span-2 rounded-lg border border-white/10 bg-white/5 p-2.5 h-20 flex flex-col justify-between">
            <div className="flex justify-between items-center text-[10px] text-zinc-300">
              <span>Catalog Filter</span>
              <span className="font-mono text-emerald-300">Redux Cart</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-6 rounded bg-white/10" />
              <div className="h-6 rounded bg-white/10" />
            </div>
          </div>
          <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 p-2 h-20 flex flex-col justify-between">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-mono text-[9px] text-emerald-200">Admin &amp; Pay</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-950 via-amber-950/50 to-zinc-950 p-4 text-zinc-100">
      <div className="flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-mono text-amber-300">
          <MapPin className="h-3.5 w-3.5" />
          Hotel Recommender
        </span>
        <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] text-amber-200">
          Scikit-learn · NLP
        </span>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/5 p-3 my-2 space-y-2">
        <div className="flex items-center justify-between text-[10px] text-zinc-300">
          <span>LocationIQ Geocoding Match</span>
          <span className="font-mono text-amber-300">Top Ranked</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-amber-400/30" />
          <div className="h-2 w-4/5 rounded bg-white/15" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
        </div>
      </div>
    </div>
  );
}
