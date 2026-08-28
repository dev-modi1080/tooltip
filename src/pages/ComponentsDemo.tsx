import { useState } from "react";
import { Code } from "lucide-react";
import CodeBlock from "@/components/Personal/CodeBlock";

interface ComponentDemoProps {
  children?: React.ReactNode;
  code: string;
  showCode?: boolean;
}

const ComponentDemo = ({ children, code }: ComponentDemoProps) => {
  const [isCodeVisible, setIsCodeVisible] = useState(false);

  return (
    <div className="border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900 transition-colors">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Preview</span>
        <button
          onClick={() => setIsCodeVisible(!isCodeVisible)}
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 rounded-md border border-gray-200 dark:border-slate-700 transition-colors cursor-pointer"
        >
          <Code size={14} />
          {isCodeVisible ? "Hide Code" : "View Code"}
        </button>
      </div>

      <div className="py-12 px-6 flex items-center justify-center bg-gray-50/50 dark:bg-slate-900/50 min-h-[160px]">
        {children}
      </div>

      {isCodeVisible && (
        <div className="border-t border-gray-200 dark:border-slate-800">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  );
};

export default ComponentDemo;
