"use client";

import { useState, useCallback } from "react";
import LatexInput from "@/components/LatexInput";
import JDInput from "@/components/JDInput";
import OutputPanel from "@/components/OutputPanel";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [latex, setLatex] = useState("");
  const [jd, setJd] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLatexChange = useCallback((value: string) => {
    console.log("latex changed:", value);
    setLatex(value);
  }, []);

  const handleJDChange = useCallback((value: string) => {
    setJd(value);
  }, []);

  const handleTailor = async () => {
    if (!latex.trim() || !jd.trim()) {
      setError("Please provide both your LaTeX resume and the Job Description.");
      console.log("latex length:", latex.length, "jd length:", jd.length, "isReady:", isReady);
      return;
    }

    setLoading(true);
    setError("");
    setOutput("");

    try {
      const res = await fetch("/api/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latex, jd }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setOutput(data.tailoredLatex);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isReady = latex.trim().length > 0 && jd.trim().length > 0;

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
     
     
     
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-white">🎯 Resume Tailor</h1>
        <p className="text-zinc-400 mt-1 text-sm">
          Paste your LaTeX resume and a job description — get a tailored resume instantly.
        </p>
      </div>

      {/* Two Input Panels */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <LatexInput value={latex} onChange={handleLatexChange} />
        <JDInput value={jd} onChange={handleJDChange} />
      </div>

      {/* Error */}
      {error && (
        <div className="max-w-7xl mx-auto mb-4">
          <p className="text-sm text-red-400 bg-red-950 border border-red-800 rounded-md px-4 py-2">
            {error}
          </p>
        </div>
      )}

      {/* Tailor Button */}
      <div className="max-w-7xl mx-auto mb-6 flex justify-center">
        <Button
          onClick={handleTailor}
          disabled={loading || !isReady}
          className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 text-base font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Tailoring..." : "✨ Tailor My Resume"}
        </Button>
      </div>

      {/* Output Panel */}
      <div className="max-w-7xl mx-auto">
        <OutputPanel output={output} loading={loading} />
      </div>
    </main>
  );
}