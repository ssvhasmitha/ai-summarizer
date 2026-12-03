
import { useState } from "react";
import { Sparkles, Copy, Trash2 } from "lucide-react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [length, setLength] = useState("medium");
  const [loading, setLoading] = useState(false);

  async function summarize() {
    if (!text.trim()) return alert("Please enter some text");

    setLoading(true);
    setSummary("");

    try {
      const response = await fetch("/.netlify/functions/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, length })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setSummary(data.summary);
    } catch (error) {
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <header>
        <div className="logo"><Sparkles /> AI Summarizer</div>
        <span>Powered by Gemini AI</span>
      </header>

      <section className="hero">
        <h1>Turn Long Text Into <span>Smart Summaries</span></h1>
        <p>Save time. Understand more. Summarize anything instantly.</p>
      </section>

      <section className="workspace">
        <div className="panel">
          <h3>Enter Your Text</h3>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Paste your article, notes or long text here..."
          />
          <div className="bottom">
            <span>{text.trim() ? text.trim().split(/\s+/).length : 0} words</span>
            <button className="clear" onClick={() => setText("")}>
              <Trash2 size={16}/> Clear
            </button>
          </div>
        </div>

        <div className="panel">
          <h3>Summary Length</h3>
          <select value={length} onChange={e => setLength(e.target.value)}>
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="detailed">Detailed</option>
          </select>
          <button className="generate" onClick={summarize} disabled={loading}>
            <Sparkles size={18}/> {loading ? "Generating..." : "Generate Summary"}
          </button>
          <h3 className="result-heading">AI Summary</h3>
          <div className="result">
            {summary || "Your AI-generated summary will appear here..."}
          </div>
          {summary && (
            <button className="copy" onClick={() => navigator.clipboard.writeText(summary)}>
              <Copy size={16}/> Copy Summary
            </button>
          )}
        </div>
      </section>
      <footer>AI Summarizer © 2026 | Built with Gemini AI</footer>
    </main>
  );
}
