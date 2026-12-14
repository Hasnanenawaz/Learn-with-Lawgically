import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";

/**
 * Brand typography for MDX bodies. No typography plugin — every element is
 * mapped here so article copy reads like the rest of the site.
 */
const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-14 mb-4 font-serif text-3xl leading-tight tracking-tight text-navy first:mt-0"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-10 mb-3 font-serif text-2xl tracking-tight text-navy" {...props} />
  ),
  p: (props) => (
    <p className="mt-5 text-[17px] leading-[1.8] text-ink/80 first:mt-0" {...props} />
  ),
  a: (props) => (
    <a
      className="text-brass-deep underline decoration-brass/40 underline-offset-4 transition-colors hover:text-navy hover:decoration-navy/40"
      {...props}
    />
  ),
  ul: (props) => <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-brass" {...props} />,
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-5 marker:font-mono marker:text-xs marker:text-brass-deep" {...props} />
  ),
  li: (props) => (
    <li className="text-[17px] leading-[1.7] text-ink/80" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-8 border-l-2 border-brass pl-6 font-serif text-xl italic leading-relaxed text-navy/85"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-navy" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  hr: () => <hr className="my-12 border-navy/10" />,
  code: (props) => (
    <code
      className="rounded bg-paper-tint px-1.5 py-0.5 font-mono text-[0.85em] text-navy"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-8 overflow-x-auto rounded-2xl bg-navy-deep p-5 font-mono text-[13px] leading-6 text-paper/90"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-navy/20 py-3 pr-4 font-mono text-xs uppercase tracking-[0.16em] text-brass-deep"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-navy/10 py-3 pr-4 align-top text-ink/80" {...props} />
  ),
};

export async function MdxBody({ source }: { source: string }) {
  return (
    <div className="mx-auto max-w-3xl">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
