
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownContentProps = {
  content: string | null | undefined;
  className?: string;
};

export default function MarkdownContent({
  content,
  className = "",
}: MarkdownContentProps) {
  if (!content?.trim()) {
    return null;
  }

  return (
    <div
      className={`min-w-0 break-words text-sm leading-7 text-slate-600 sm:text-base ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          // MAIN HEADINGS
          h1: ({ children }) => (
            <h2 className="mb-5 mt-10 border-b border-slate-200 pb-3 text-2xl font-extrabold leading-tight text-[#101A44] first:mt-0 sm:text-3xl">
              {children}
            </h2>
          ),

          h2: ({ children }) => (
            <h3 className="mb-4 mt-9 border-b border-slate-100 pb-3 text-xl font-extrabold leading-snug text-[#101A44] first:mt-0 sm:text-2xl">
              {children}
            </h3>
          ),

          h3: ({ children }) => (
            <h4 className="mb-3 mt-7 text-lg font-bold leading-snug text-[#542080] first:mt-0">
              {children}
            </h4>
          ),

          h4: ({ children }) => (
            <h5 className="mb-3 mt-5 text-base font-bold text-[#101A44] first:mt-0">
              {children}
            </h5>
          ),

          h5: ({ children }) => (
            <h6 className="mb-3 mt-5 text-sm font-bold text-[#101A44] first:mt-0">
              {children}
            </h6>
          ),

          h6: ({ children }) => (
            <h6 className="mb-3 mt-5 text-sm font-semibold text-[#542080] first:mt-0">
              {children}
            </h6>
          ),

          // PARAGRAPHS
          p: ({ children }) => (
            <p className="mb-4 leading-[1.85] last:mb-0">
              {children}
            </p>
          ),

          // BOLD TEXT
          strong: ({ children }) => (
            <strong className="font-bold text-[#101A44]">
              {children}
            </strong>
          ),

          // ITALIC TEXT
          em: ({ children }) => (
            <em className="italic">
              {children}
            </em>
          ),

          // UNORDERED LISTS
          ul: ({ children }) => (
            <ul className="mb-5 ml-5 list-disc space-y-2.5 pl-2 marker:text-[#542080] last:mb-0">
              {children}
            </ul>
          ),

          // NUMBERED LISTS
          ol: ({ children, start }) => (
            <ol
              start={start}
              className="mb-5 ml-5 list-decimal space-y-3 pl-2 marker:font-bold marker:text-[#542080] last:mb-0"
            >
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li className="pl-1 leading-7 [&>p]:mb-2 [&>ul]:mt-2 [&>ol]:mt-2">
              {children}
            </li>
          ),

          // RESPONSIVE TABLES
          table: ({ children }) => (
            <div className="my-6 max-w-full overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[320px] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead className="bg-[#101A44] text-white">
              {children}
            </thead>
          ),

          tbody: ({ children }) => (
            <tbody className="divide-y divide-slate-200">
              {children}
            </tbody>
          ),

          tr: ({ children }) => (
            <tr className="transition-colors even:bg-[#F8F9FE] hover:bg-[#F5F0FC]">
              {children}
            </tr>
          ),

          th: ({ children }) => (
            <th
              scope="col"
              className="border-r border-white/10 bg-[#101A44] px-4 py-3 text-left text-xs font-bold tracking-wide text-white last:border-r-0 sm:text-sm"
            >
              {children}
            </th>
          ),

          td: ({ children }) => (
            <td className="border-r border-slate-100 px-4 py-3 align-top leading-6 text-slate-700 last:border-r-0">
              {children}
            </td>
          ),

          // BLOCKQUOTES
          blockquote: ({ children }) => (
            <blockquote className="my-6 rounded-r-xl border-l-4 border-[#F5BE20] bg-[#F8F9FE] px-5 py-4 text-slate-700">
              {children}
            </blockquote>
          ),

          // HORIZONTAL DIVIDERS
          hr: () => (
            <hr className="my-8 border-0 border-t border-slate-200" />
          ),

          // LINKS
          a: ({ href, children }) => {
            const isExternal =
              href?.startsWith("https://") ||
              href?.startsWith("http://");

            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={
                  isExternal
                    ? "noopener noreferrer"
                    : undefined
                }
                className="font-semibold text-[#542080] underline decoration-[#542080]/30 underline-offset-4 transition-colors hover:text-[#092C80]"
              >
                {children}
              </a>
            );
          },

          // IMAGES
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt ?? ""}
              loading="lazy"
              decoding="async"
              className="my-6 h-auto max-w-full rounded-xl object-cover"
            />
          ),

          // INLINE CODE
          code: ({ children }) => (
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-[#542080]">
              {children}
            </code>
          ),

          // CODE BLOCKS
          pre: ({ children }) => (
            <pre className="my-5 overflow-x-auto rounded-xl bg-slate-100 p-4 text-sm">
              {children}
            </pre>
          ),

          // STRIKETHROUGH
          del: ({ children }) => (
            <del className="text-slate-500">
              {children}
            </del>
          ),
        }}
      >
        {content.trim()}
      </ReactMarkdown>
    </div>
  );
}
