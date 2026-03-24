import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface LatexInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function LatexInput({ value, onChange }: LatexInputProps) {
  return (
    <div className="flex flex-col gap-2 h-full">
      <Label className="text-sm font-semibold text-zinc-300">
        📄 Paste Your LaTeX Resume
      </Label>
      <Textarea
        value={value}
        onChange={(e) => {
            console.log("Latex changed:", e.target.value.length);
            onChange(e.target.value);
          }}
        placeholder={`\\documentclass{article}\n\\begin{document}\n...\n\\end{document}`}
       className="h-[400px] overflow-y-auto font-mono text-sm bg-zinc-900 border-zinc-700 text-zinc-100 placeholder:text-zinc-600 resize-none focus:ring-1 focus:ring-blue-500"
      />
      <p className="text-xs text-zinc-500">
        Copy your full LaTeX code from Overleaf and paste it here.
      </p>
    </div>
  );
}