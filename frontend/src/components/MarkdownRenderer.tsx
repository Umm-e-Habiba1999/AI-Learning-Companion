import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ ...props }) => <h1 className="text-base font-semibold text-text-primary dark:text-zinc-200 mb-2 mt-3" {...props} />,
        h2: ({ ...props }) => <h2 className="text-base font-semibold text-text-primary dark:text-zinc-200 mb-2 mt-3" {...props} />,
        h3: ({ ...props }) => <h3 className="text-sm font-semibold text-text-primary dark:text-zinc-200 mb-1 mt-2" {...props} />,
        h4: ({ ...props }) => <h4 className="text-sm font-semibold text-text-primary dark:text-zinc-200 mb-1 mt-2" {...props} />,
        h5: ({ ...props }) => <h5 className="text-sm font-semibold text-text-primary dark:text-zinc-200 mb-1 mt-2" {...props} />,
        h6: ({ ...props }) => <h6 className="text-sm font-semibold text-text-primary dark:text-zinc-200 mb-1 mt-2" {...props} />,
        p: ({ ...props }) => <p className="text-sm text-text-primary dark:text-zinc-300 mb-2 last:mb-0" {...props} />,
        ul: ({ ...props }) => <ul className="list-disc list-inside space-y-1 mb-2 ml-0" {...props} />,
        ol: ({ ...props }) => <ol className="list-decimal list-inside space-y-1 mb-2 ml-0" {...props} />,
        li: ({ ...props }) => <li className="text-sm text-text-primary dark:text-zinc-300" {...props} />,
        code: ({ inline, ...props }: { inline?: boolean } & React.ComponentPropsWithoutRef<"code">) => {
          if (inline) {
            return (
              <code className="text-xs bg-surface-secondary text-text-primary dark:bg-zinc-700 dark:text-zinc-200 rounded px-1 py-0.5" {...props} />
            );
          }
          return (
            <code className="block text-xs bg-surface-secondary text-text-primary dark:bg-zinc-700 dark:text-zinc-200 rounded p-2 overflow-x-auto" {...props} />
          );
        },
        pre: ({ ...props }) => <pre className="bg-surface-secondary dark:bg-zinc-700 rounded p-2 overflow-x-auto mb-2" {...props} />,
        blockquote: ({ ...props }) => <blockquote className="border-l-2 border-border dark:border-zinc-600 pl-3 italic text-sm text-text-secondary dark:text-zinc-400 mb-2" {...props} />,
        table: ({ ...props }) => <table className="text-xs border-collapse w-full mb-2 overflow-x-auto" {...props} />,
        th: ({ ...props }) => <th className="border border-border dark:border-zinc-600 px-2 py-1 text-left" {...props} />,
        td: ({ ...props }) => <td className="border border-border dark:border-zinc-600 px-2 py-1" {...props} />,
        strong: ({ ...props }) => <strong className="font-semibold text-text-primary dark:text-zinc-200" {...props} />,
        em: ({ ...props }) => <em className="italic" {...props} />,
        a: ({ ...props }) => <a className="text-primary dark:text-primary/80 underline" {...props} />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
