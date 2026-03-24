"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface OutputPanelProps {
  output: string;
  loading: boolean;
}

export default function OutputPanel({ output, loading }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold text-zinc-300">
          ✨ Tailored LaTeX Output
        </Label>
        {output && (
          <Button
            onClick={handleCopy}
            variant="outline"
            size="sm"
            className="text-xs border-zinc-600 text-zinc-300 hover:bg-zinc-800"
          >
            {copied ? "✅ Copied!" : "📋 Copy LaTeX"}
          </Button>
        )}
      </div>

      <div className="h-[400px] rounded-md border border-zinc-700 bg-zinc-900 overflow-y-auto p-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-zinc-400">Tailoring your resume...</p>
          </div>
        ) : output ? (
          <pre className="text-sm text-zinc-100 font-mono whitespace-pre-wrap break-words">
            {output}
          </pre>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-zinc-600">
              Your tailored LaTeX will appear here...
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-zinc-500">
        Copy the output and paste it into Overleaf to generate your PDF.
      </p>
    </div>
  );
}