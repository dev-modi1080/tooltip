import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
}

const CodeBlock = ({ code, language = "tsx" }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between bg-slate-900 text-gray-100 px-4 py-2 text-xs font-mono border-b border-slate-800">
        <span className="uppercase text-gray-400 font-semibold">{language}</span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-gray-300 rounded transition-colors cursor-pointer"
        >
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-slate-950 p-4 overflow-x-auto text-sm font-mono text-indigo-300">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
