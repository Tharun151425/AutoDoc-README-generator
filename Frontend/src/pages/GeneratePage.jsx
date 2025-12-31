import React, { useState, useRef } from "react";
import {
  Eye,
  Edit3,
  Download,
  Copy,
  Check,
  Star,
  GitFork,
  Code,
  Users,
  Activity,
  X,
  RefreshCw,
} from "lucide-react";

const dummyReadme = `# Awesome Project

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

## 🚀 Overview

This is an innovative project that solves real-world problems with elegant solutions. Built with modern technologies and best practices.

## ✨ Features

- **Fast Performance**: Optimized for speed and efficiency
- **Modern UI**: Clean and intuitive user interface
- **Scalable**: Built to grow with your needs
- **Well Documented**: Comprehensive documentation included

## 📦 Installation

\`\`\`bash
npm install awesome-project
\`\`\`

## 🎯 Quick Start

\`\`\`javascript
import { AwesomeProject } from 'awesome-project';

const app = new AwesomeProject();
app.start();
\`\`\`

## 🛠️ Tech Stack

- React
- Node.js
- TypeScript
- Tailwind CSS

## 📊 Usage Examples

\`\`\`javascript
// Example 1: Basic usage
const result = app.process(data);

// Example 2: Advanced configuration
const result = app.process(data, {
  mode: 'advanced',
  options: { cache: true }
});
\`\`\`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.`;

const dummyAnalytics = {
  stars: 1247,
  forks: 342,
  contributors: 28,
  commits: 1563,
  languages: [
    {
      name: "JavaScript",
      percentage: 45,
      color: "from-yellow-400 to-orange-500",
    },
    { name: "TypeScript", percentage: 35, color: "from-blue-400 to-cyan-500" },
    { name: "CSS", percentage: 15, color: "from-pink-400 to-purple-500" },
    { name: "HTML", percentage: 5, color: "from-red-400 to-orange-500" },
  ],
  activity: [
    { month: "Jan", commits: 120 },
    { month: "Feb", commits: 145 },
    { month: "Mar", commits: 178 },
    { month: "Apr", commits: 156 },
    { month: "May", commits: 190 },
    { month: "Jun", commits: 167 },
  ],
};

export function GeneratePage({ darkMode }) {
  const [markdown, setMarkdown] = useState(dummyReadme);
  const [mode, setMode] = useState("preview");
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");
  const [highlightedText, setHighlightedText] = useState("");
  const [startIndex, setStartIndex] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [instruction, setInstruction] = useState("");
  const textareaRef = useRef(null);
  const lastMousePosition = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    lastMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleTextSelection = (e) => {
    const textarea = e.target;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start !== end) {
      const selectedText = textarea.value.substring(start, end);
      setHighlightedText(selectedText);
      setStartIndex(start);

      // Calculate popup position based on mouse position
      const container = textarea.parentElement;
      const containerRect = container.getBoundingClientRect();

      // Use event coordinates if available, otherwise use last known mouse position
      const mouseX = e.clientX || lastMousePosition.current.x;
      const mouseY = e.clientY || lastMousePosition.current.y;

      const top = mouseY - containerRect.top + 20;
      const left = Math.min(
        mouseX - containerRect.left,
        containerRect.width - 300
      );

      setPopupPosition({ top, left: Math.max(left, 10) });
      setShowPopup(true);
    } else {
      setHighlightedText("");
      setStartIndex(null);
    }
  };

  const handleCancel = () => {
    setShowPopup(false);
    setInstruction("");
    setHighlightedText("");
    setStartIndex(null);
  };

  const handleRegenerate = async () => {

    try {
      const response = await fetch("http://localhost:8080/edit-selection", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_readme: markdown,
          highlighted_text: highlightedText,
          start_index: startIndex > 0 ? startIndex-1 : startIndex,
          instruction: instruction,
        }),
      });

      const data = await response.json();

      if (response.ok && data.updated_readme) {
        setMarkdown(data.updated_readme);
      } else {
        console.error("Error from API:", data.error || "Unknown error");
      }
    } catch (error) {
      console.error("Failed to call API:", error);
    }

    setShowPopup(false);
    setInstruction("");
  };

  const renderMarkdown = (text) => {
    let html = text
      .replace(
        /^### (.*$)/gim,
        `<h3 class="text-xl font-bold mt-6 mb-3 ${
          darkMode ? "text-gray-200" : "text-gray-800"
        }">$1</h3>`
      )
      .replace(
        /^## (.*$)/gim,
        `<h2 class="text-2xl font-bold mt-8 mb-4 ${
          darkMode ? "text-gray-100" : "text-gray-900"
        }">$1</h2>`
      )
      .replace(
        /^# (.*$)/gim,
        `<h1 class="text-4xl font-bold mt-4 mb-6 ${
          darkMode ? "text-gray-100" : "text-gray-900"
        }">$1</h1>`
      )
      .replace(
        /\*\*(.*?)\*\*/g,
        `<strong class="font-semibold ${
          darkMode ? "text-cyan-400" : "text-gray-900"
        }">$1</strong>`
      )
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(
        /```(\w+)?\n([\s\S]*?)```/g,
        `<pre class="${
          darkMode ? "bg-gray-900 border border-cyan-500/20" : "bg-gray-900"
        } text-gray-100 p-4 rounded-lg overflow-x-auto my-4"><code>$2</code></pre>`
      )
      .replace(
        /`([^`]+)`/g,
        `<code class="${
          darkMode
            ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
            : "bg-gray-100 text-red-600"
        } px-2 py-1 rounded text-sm">$1</code>`
      )
      .replace(/^\- (.*$)/gim, '<li class="ml-4 mb-2">$1</li>')
      .replace(
        /!\[([^\]]*)\]\(([^)]+)\)/g,
        '<img src="$2" alt="$1" class="inline-block rounded" />'
      )
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        `<a href="$2" class="${
          darkMode
            ? "text-cyan-400 hover:text-cyan-300"
            : "text-blue-600 hover:underline"
        }">$1</a>`
      )
      .replace(
        /\n\n/g,
        `</p><p class="mb-4 ${
          darkMode ? "text-gray-300" : "text-gray-700"
        } leading-relaxed">`
      );

    return (
      '<div class="markdown-content">' +
      `<p class="mb-4 ${
        darkMode ? "text-gray-300" : "text-gray-700"
      } leading-relaxed">` +
      html +
      "</p>" +
      "</div>"
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
  };

  const handleGenerate = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setMarkdown(dummyReadme);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            className={`text-3xl font-bold mb-6 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Generate Your README
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="https://github.com/username/repository"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              className={`flex-1 px-4 py-3 rounded-lg outline-none transition-all ${
                darkMode
                  ? "bg-gray-900 border border-cyan-500/30 focus:border-cyan-500 text-white placeholder-gray-500"
                  : "bg-white border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              }`}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/30"
            >
              {isLoading ? (
                <span className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </span>
              ) : (
                "Generate README"
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  icon: Star,
                  label: "Stars",
                  value: dummyAnalytics.stars,
                  gradient: "from-yellow-400 to-orange-500",
                },
                {
                  icon: GitFork,
                  label: "Forks",
                  value: dummyAnalytics.forks,
                  gradient: "from-blue-400 to-cyan-500",
                },
                {
                  icon: Users,
                  label: "Contributors",
                  value: dummyAnalytics.contributors,
                  gradient: "from-green-400 to-emerald-500",
                },
                {
                  icon: Code,
                  label: "Commits",
                  value: dummyAnalytics.commits,
                  gradient: "from-purple-400 to-pink-500",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl transition-all transform hover:-translate-y-1 ${
                    darkMode
                      ? "bg-gray-900/50 border border-cyan-500/20 hover:border-cyan-500/50"
                      : "bg-white border border-gray-200"
                  } shadow-lg hover:shadow-2xl`}
                >
                  <div
                    className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${stat.gradient} mb-2`}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div
                    className={`text-2xl font-bold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {stat.value.toLocaleString()}
                  </div>
                  <div
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`rounded-xl overflow-hidden ${
                darkMode
                  ? "bg-gray-900/50 border border-cyan-500/20"
                  : "bg-white border border-gray-200"
              } shadow-2xl`}
            >
              <div
                className={`px-4 py-3 ${
                  darkMode
                    ? "bg-gray-800/50 border-b border-cyan-500/20"
                    : "bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setMode("edit")}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                        mode === "edit"
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                          : darkMode
                          ? "bg-gray-900 text-gray-300 hover:bg-gray-800 border border-cyan-500/20"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <Edit3 className="w-4 h-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      onClick={() => setMode("preview")}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                        mode === "preview"
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                          : darkMode
                          ? "bg-gray-900 text-gray-300 hover:bg-gray-800 border border-cyan-500/20"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">Preview</span>
                    </button>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleCopy}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        darkMode
                          ? "bg-gray-900 text-gray-300 hover:bg-gray-800 border border-cyan-500/20"
                          : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                      }`}
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span className="hidden sm:inline">
                        {copied ? "Copied!" : "Copy"}
                      </span>
                    </button>
                    <button
                      onClick={handleDownload}
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-colors shadow-lg shadow-cyan-500/30"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Download</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 min-h-[600px] max-h-[800px] overflow-y-auto relative">
                {mode === "edit" ? (
                  <>
                    <textarea
                      ref={textareaRef}
                      value={markdown}
                      onChange={(e) => setMarkdown(e.target.value)}
                      onSelect={handleTextSelection}
                      onMouseUp={handleTextSelection}
                      onMouseMove={handleMouseMove}
                      onKeyUp={handleTextSelection}
                      className={`w-full h-full min-h-[550px] font-mono text-sm outline-none resize-none ${
                        darkMode
                          ? "bg-transparent text-gray-300"
                          : "bg-transparent"
                      }`}
                      placeholder="Write your README in markdown..."
                    />

                    {/* Selection Popup */}
                    {showPopup && highlightedText && (
                      <div
                        className={`absolute z-50 p-4 rounded-lg shadow-2xl ${
                          darkMode
                            ? "bg-gray-800 border border-cyan-500/30"
                            : "bg-white border border-gray-300"
                        }`}
                        style={{
                          top: popupPosition.top,
                          left: Math.min(popupPosition.left, 250),
                          minWidth: "280px",
                          maxWidth: "350px",
                        }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span
                            className={`text-sm font-semibold ${
                              darkMode ? "text-gray-200" : "text-gray-700"
                            }`}
                          >
                            Edit Selection
                          </span>
                          <button
                            onClick={handleCancel}
                            className={`p-1 rounded hover:bg-gray-200 ${
                              darkMode ? "hover:bg-gray-700 text-gray-400" : ""
                            }`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <textarea
                          value={instruction}
                          onChange={(e) => setInstruction(e.target.value)}
                          placeholder="Enter your instruction (e.g., 'Make it more concise')"
                          className={`w-full p-3 rounded-lg text-sm outline-none resize-none mb-3 ${
                            darkMode
                              ? "bg-gray-900 border border-cyan-500/20 text-gray-300 placeholder-gray-500 focus:border-cyan-500"
                              : "bg-gray-50 border border-gray-200 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                          }`}
                          rows={3}
                        />

                        <div className="flex space-x-2">
                          <button
                            onClick={handleRegenerate}
                            disabled={!instruction.trim()}
                            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/30"
                          >
                            <RefreshCw className="w-4 h-4" />
                            <span>Regenerate</span>
                          </button>
                          <button
                            onClick={handleCancel}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                              darkMode
                                ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            }`}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div
                    className="prose prose-blue max-w-none"
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdown(markdown),
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div
              className={`rounded-xl p-6 ${
                darkMode
                  ? "bg-gray-900/50 border border-cyan-500/20"
                  : "bg-white border border-gray-200"
              } shadow-lg`}
            >
              <h3
                className={`text-lg font-bold mb-4 flex items-center ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                <Code className="w-5 h-5 mr-2 text-cyan-400" />
                Languages
              </h3>
              <div className="space-y-3">
                {dummyAnalytics.languages.map((lang, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1">
                      <span
                        className={`text-sm font-medium ${
                          darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {lang.name}
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          darkMode ? "text-cyan-400" : "text-blue-600"
                        }`}
                      >
                        {lang.percentage}%
                      </span>
                    </div>
                    <div
                      className={`h-2 rounded-full overflow-hidden ${
                        darkMode ? "bg-gray-700" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`h-full bg-gradient-to-r ${lang.color}`}
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`rounded-xl p-6 ${
                darkMode
                  ? "bg-gray-900/50 border border-cyan-500/20"
                  : "bg-white border border-gray-200"
              } shadow-lg`}
            >
              <h3
                className={`text-lg font-bold mb-4 flex items-center ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                <Activity className="w-5 h-5 mr-2 text-cyan-400" />
                Activity
              </h3>
              <div className="space-y-2">
                {dummyAnalytics.activity.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span
                      className={`text-sm ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {item.month}
                    </span>
                    <div
                      className={`h-6 rounded ${
                        darkMode ? "bg-gray-700" : "bg-gray-300"
                      }`}
                      style={{ width: "60px" }}
                    >
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded"
                        style={{ width: `${(item.commits / 200) * 100}%` }}
                      />
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        darkMode ? "text-cyan-400" : "text-blue-600"
                      }`}
                    >
                      {item.commits}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
