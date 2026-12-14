export function PromptConsole() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-5 font-mono text-[13px]">
      <div aria-hidden="true" className="mb-4 flex gap-1.5">
        <span className="size-2.5 rounded-full bg-paper/20" />
        <span className="size-2.5 rounded-full bg-paper/20" />
        <span className="size-2.5 rounded-full bg-brass" />
      </div>

      <p className="leading-7 text-paper/75">
        <span className="mr-3 text-brass">&gt;</span>
        review clause 14.2 (indemnity)
      </p>
      <p className="leading-7 text-paper/75">
        <span className="mr-3 text-brass">&middot;</span>
        flag: uncapped liability
      </p>
      <p className="leading-7 text-paper/75">
        <span className="mr-3 text-brass">&middot;</span>
        check: human review required
      </p>
      <p className="leading-7 text-paper/75">
        <span className="mr-3 text-brass">&gt;</span>
        <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-brass-light" />
      </p>

      <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-paper/50">
        Illustration only
      </p>
    </div>
  );
}
