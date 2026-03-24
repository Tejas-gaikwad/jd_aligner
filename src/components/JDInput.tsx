"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface JDInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function JDInput({ value, onChange }: JDInputProps) {
  const [url, setUrl] = useState("");
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"text" | "url">("text");

  const handleFetch = async () => {
    if (!url) return;
    setFetching(true);
    setError("");

    try {
      const res = await fetch("/api/fetch-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        onChange(data.jd);
        setMode("text");
      }
    } catch {
      setError("Failed to fetch. Please paste the JD manually.");
    } finally {
      setFetching(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 h-full">
      <Label className="text-sm font-semibold text-zinc-300">
        💼 Job Description
      </Label>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode("text")}
          className={`text-xs px-3 py-1 rounded-full border transition-all ${
            mode === "text"
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-zinc-600 text-zinc-400 hover:border-zinc-400"
          }`}
        >
          Paste Text
        </button>
        <button
          onClick={() => setMode("url")}
          className={`text-xs px-3 py-1 rounded-full border transition-all ${
            mode === "url"
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-zinc-600 text-zinc-400 hover:border-zinc-400"
          }`}
        >
          Fetch from URL
        </button>
      </div>

      {/* URL Mode */}
      {mode === "url" && (
        <div className="flex gap-2">
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://linkedin.com/jobs/..."
            className="bg-zinc-900 border-zinc-700 text-zinc-100 placeholder:text-zinc-600 text-sm"
          />
          <Button
            onClick={handleFetch}
            disabled={fetching || !url}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm shrink-0"
          >
            {fetching ? "Fetching..." : "Fetch"}
          </Button>
        </div>
      )}

      {error && <p className="text-xs text-red-400">{error}</p>}

      {/* Text Area */}
      <Textarea
        value={value}
        onChange={(e) => {
            console.log("JD changed:", e.target.value.length);
            onChange(e.target.value);
          }}
        placeholder="Paste the job description here..."
       className="h-[400px] overflow-y-auto text-sm bg-zinc-900 border-zinc-700 text-zinc-100 placeholder:text-zinc-600 resize-none focus:ring-1 focus:ring-blue-500"
      />
      <p className="text-xs text-zinc-500">
        Paste the JD directly or fetch it from a job posting URL.
      </p>
    </div>
  );
}