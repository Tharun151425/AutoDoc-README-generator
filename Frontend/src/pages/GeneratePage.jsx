import React, { useState } from "react";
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
  Workflow,
  ChevronRight,
  Sparkles,
  FileText,
  GitBranch,
  Box,
  Loader2,
  Terminal,
  ChevronDown,
  Apple,
  Monitor,
  X,
} from "lucide-react";
import { FlowchartModal } from "../components/ui/FlowchartModal";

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

const dummyFlowcharts = [
  {
    id: 1,
    name: "Project Architecture",
    description: "High-level system architecture overview",
    icon: Box,
    code: `flowchart TB
    subgraph Client["🖥️ Client Layer"]
        A[React Frontend]
        B[Redux Store]
    end
    
    subgraph Server["⚙️ Server Layer"]
        C[Express API]
        D[Auth Middleware]
        E[Controllers]
    end
    
    subgraph Data["💾 Data Layer"]
        F[(PostgreSQL)]
        G[(Redis Cache)]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    E --> G`,
  },
  {
    id: 2,
    name: "Authentication Flow",
    description: "User authentication and authorization process",
    icon: GitBranch,
    code: `flowchart LR
    A[User] --> B{Login Page}
    B -->|Enter Credentials| C[Validate Input]
    C -->|Valid| D[API Request]
    C -->|Invalid| B
    D --> E{Auth Server}
    E -->|Success| F[Generate JWT]
    E -->|Failure| G[Error Response]
    F --> H[Store Token]
    H --> I[Redirect to Dashboard]
    G --> B`,
  },
  {
    id: 3,
    name: "Data Pipeline",
    description: "ETL process for data transformation",
    icon: Workflow,
    code: `flowchart TD
    A[📥 Data Source] --> B[Extract]
    B --> C{Validate}
    C -->|Valid| D[Transform]
    C -->|Invalid| E[Log Error]
    E --> F[Retry Queue]
    F --> B
    D --> G[Clean Data]
    G --> H[Normalize]
    H --> I[Load]
    I --> J[(Data Warehouse)]`,
  },
  {
    id: 4,
    name: "CI/CD Pipeline",
    description: "Continuous integration and deployment workflow",
    icon: GitBranch,
    code: `flowchart LR
    A[Git Push] --> B[GitHub Actions]
    B --> C[Install Dependencies]
    C --> D[Run Linter]
    D --> E[Run Tests]
    E -->|Pass| F[Build]
    E -->|Fail| G[❌ Notify Team]
    F --> H[Deploy to Staging]
    H --> I{Manual Review}
    I -->|Approve| J[Deploy to Production]
    I -->|Reject| K[🔄 Back to Dev]`,
  },
];

export function GeneratePage({ darkMode }) {
  const [markdown, setMarkdown] = useState(dummyReadme);
  const [mode, setMode] = useState("preview");
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");
  const [selectedFlowchart, setSelectedFlowchart] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("readme");
  const [flowcharts, setFlowcharts] = useState(dummyFlowcharts);
  const [showInstructions, setShowInstructions] = useState(false);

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
    URL.revokeObjectURL(url);
  };

  const handleGenerate = async () => {
    if (!repoUrl.trim()) {
      alert("Please enter a repository URL");
      return;
    }

    setIsLoading(true);

    try {
      // Call backend API to extract repo features
      const response = await fetch("http://localhost:8080/api/extract-repo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          repo_url: repoUrl,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Successfully extracted repo features
        console.log("Extraction successful:", result);

        // TODO: Process the result.data and update the markdown
        // For now, keep using dummy data until LLM integration
        setMarkdown(dummyReadme);
        setFlowcharts(dummyFlowcharts);

        // You can access the extracted data like this:
        // result.data.tech_stack
        // result.data.file_summaries
        // result.data.installation_steps
        // result.data.contributors
        // etc.

        alert(
          `Repository extracted successfully! Data saved to: ${result.output_file}`
        );
      } else {
        console.error("Extraction failed:", result.error);
        alert(
          `Failed to extract repository: ${result.error || "Unknown error"}`
        );
      }
    } catch (error) {
      console.error("Error calling backend:", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const openFlowchartModal = (flowchart) => {
    setSelectedFlowchart(flowchart);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1
                className={`text-3xl font-bold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                README Generator
              </h1>
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Generate comprehensive documentation for your repository
              </p>
            </div>
          </div>

          {/* URL Input Section */}
          <div
            className={`p-6 rounded-2xl ${
              darkMode
                ? "bg-gradient-to-br from-gray-900 to-gray-800 border border-cyan-500/20"
                : "bg-gradient-to-br from-gray-50 to-white border border-gray-200"
            } shadow-xl`}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <GitFork
                    className={`w-5 h-5 ${
                      darkMode ? "text-gray-500" : "text-gray-400"
                    }`}
                  />
                </div>
                <input
                  type="text"
                  placeholder="https://github.com/username/repository"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className={`w-full pl-12 pr-4 py-4 rounded-xl outline-none transition-all text-lg ${
                    darkMode
                      ? "bg-gray-800 border-2 border-cyan-500/30 focus:border-cyan-500 text-white placeholder-gray-500"
                      : "bg-white border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  }`}
                />
              </div>
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-cyan-600 hover:to-blue-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-cyan-500/30 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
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
              className={`p-5 rounded-xl transition-all transform hover:-translate-y-1 cursor-default ${
                darkMode
                  ? "bg-gray-900/70 border border-cyan-500/20 hover:border-cyan-500/50"
                  : "bg-white border border-gray-200 hover:shadow-lg"
              }`}
            >
              <div
                className={`inline-flex p-2.5 rounded-lg bg-gradient-to-br ${stat.gradient} mb-3`}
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

        {/* Section Toggle */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setActiveSection("readme")}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              activeSection === "readme"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                : darkMode
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-cyan-500/20"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>README</span>
          </button>
          <button
            onClick={() => setActiveSection("flowcharts")}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              activeSection === "flowcharts"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                : darkMode
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-cyan-500/20"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            <Workflow className="w-5 h-5" />
            <span>Flowcharts</span>
            {flowcharts.length > 0 && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  activeSection === "flowcharts"
                    ? "bg-white/20 text-white"
                    : darkMode
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {flowcharts.length}
              </span>
            )}
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {activeSection === "readme" ? (
              /* README Editor/Preview */
              <div
                className={`rounded-2xl overflow-hidden ${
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

                <div className="p-6 min-h-[600px] max-h-[800px] overflow-y-auto">
                  {mode === "edit" ? (
                    <textarea
                      value={markdown}
                      onChange={(e) => setMarkdown(e.target.value)}
                      className={`w-full h-full min-h-[550px] font-mono text-sm outline-none resize-none ${
                        darkMode
                          ? "bg-transparent text-gray-300"
                          : "bg-transparent"
                      }`}
                      placeholder="Write your README in markdown..."
                    />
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
            ) : (
              /* Flowcharts Grid */
              <div
                className={`rounded-2xl overflow-hidden ${
                  darkMode
                    ? "bg-gray-900/50 border border-cyan-500/20"
                    : "bg-white border border-gray-200"
                } shadow-2xl`}
              >
                <div
                  className={`px-6 py-4 ${
                    darkMode
                      ? "bg-gray-800/50 border-b border-cyan-500/20"
                      : "bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Workflow
                        className={`w-5 h-5 ${
                          darkMode ? "text-cyan-400" : "text-blue-600"
                        }`}
                      />
                      <h3
                        className={`font-bold ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        Generated Flowcharts
                      </h3>
                    </div>
                    <span
                      className={`text-sm ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {flowcharts.length} diagrams
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {flowcharts.length === 0 ? (
                    <div className="text-center py-16">
                      <Workflow
                        className={`w-16 h-16 mx-auto mb-4 ${
                          darkMode ? "text-gray-600" : "text-gray-300"
                        }`}
                      />
                      <h4
                        className={`text-lg font-semibold mb-2 ${
                          darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        No flowcharts yet
                      </h4>
                      <p
                        className={`text-sm ${
                          darkMode ? "text-gray-500" : "text-gray-500"
                        }`}
                      >
                        Generate a README to see flowcharts here
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {flowcharts.map((flowchart) => {
                        const IconComponent = flowchart.icon;
                        return (
                          <button
                            key={flowchart.id}
                            onClick={() => openFlowchartModal(flowchart)}
                            className={`group p-5 rounded-xl text-left transition-all transform hover:-translate-y-1 ${
                              darkMode
                                ? "bg-gray-800/50 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-gray-800"
                                : "bg-gray-50 border border-gray-200 hover:border-blue-300 hover:bg-white hover:shadow-lg"
                            }`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div
                                className={`p-2.5 rounded-lg transition-colors ${
                                  darkMode
                                    ? "bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:from-cyan-500/30 group-hover:to-blue-500/30"
                                    : "bg-gradient-to-br from-cyan-100 to-blue-100 group-hover:from-cyan-200 group-hover:to-blue-200"
                                }`}
                              >
                                <IconComponent
                                  className={`w-5 h-5 ${
                                    darkMode ? "text-cyan-400" : "text-cyan-600"
                                  }`}
                                />
                              </div>
                              <ChevronRight
                                className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                                  darkMode
                                    ? "text-gray-500 group-hover:text-cyan-400"
                                    : "text-gray-400 group-hover:text-blue-600"
                                }`}
                              />
                            </div>
                            <h4
                              className={`font-semibold mb-1 ${
                                darkMode ? "text-white" : "text-gray-900"
                              }`}
                            >
                              {flowchart.name}
                            </h4>
                            <p
                              className={`text-sm line-clamp-2 ${
                                darkMode ? "text-gray-400" : "text-gray-600"
                              }`}
                            >
                              {flowchart.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Languages Card */}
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
              <div className="space-y-4">
                {dummyAnalytics.languages.map((lang, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1.5">
                      <span
                        className={`text-sm font-medium ${
                          darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {lang.name}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          darkMode ? "text-cyan-400" : "text-blue-600"
                        }`}
                      >
                        {lang.percentage}%
                      </span>
                    </div>
                    <div
                      className={`h-2.5 rounded-full overflow-hidden ${
                        darkMode ? "bg-gray-700" : "bg-gray-200"
                      }`}
                    >
                      <div
                        className={`h-full bg-gradient-to-r ${lang.color} rounded-full transition-all duration-500`}
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Card */}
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
                Recent Activity
              </h3>
              <div className="space-y-3">
                {dummyAnalytics.activity.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <span
                      className={`text-sm w-8 ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {item.month}
                    </span>
                    <div className="flex-1">
                      <div
                        className={`h-7 rounded-lg overflow-hidden ${
                          darkMode ? "bg-gray-700" : "bg-gray-200"
                        }`}
                      >
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg transition-all duration-500 flex items-center justify-end pr-2"
                          style={{ width: `${(item.commits / 200) * 100}%` }}
                        >
                          <span className="text-xs font-bold text-white">
                            {item.commits}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Card */}
            <div
              className={`rounded-xl p-6 ${
                darkMode
                  ? "bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20"
                  : "bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200"
              } shadow-lg`}
            >
              <h3
                className={`text-lg font-bold mb-4 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button
                  onClick={handleDownload}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    darkMode
                      ? "bg-gray-800 hover:bg-gray-700 text-gray-300"
                      : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200"
                  }`}
                >
                  <Download className="w-5 h-5 text-cyan-500" />
                  <span>Download README</span>
                </button>
                <button
                  onClick={handleCopy}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    darkMode
                      ? "bg-gray-800 hover:bg-gray-700 text-gray-300"
                      : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200"
                  }`}
                >
                  <Copy className="w-5 h-5 text-cyan-500" />
                  <span>Copy to Clipboard</span>
                </button>
                <button
                  onClick={() => setShowInstructions(true)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    darkMode
                      ? "bg-gray-800 hover:bg-gray-700 text-gray-300"
                      : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200"
                  }`}
                >
                  <Terminal className="w-5 h-5 text-cyan-500" />
                  <span>Push to GitHub</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flowchart Modal */}
      <FlowchartModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        flowchart={selectedFlowchart}
        darkMode={darkMode}
      />

      {/* Instructions Modal */}
      <InstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
        darkMode={darkMode}
        onDownload={handleDownload}
      />
    </div>
  );
}

// Instructions Modal Component
function InstructionsModal({ isOpen, onClose, darkMode, onDownload }) {
  const [selectedOS, setSelectedOS] = useState("mac");
  const [copiedCommand, setCopiedCommand] = useState(null);

  if (!isOpen) return null;

  const osOptions = [
    { id: "mac", name: "macOS", icon: Apple },
    { id: "windows", name: "Windows", icon: Monitor },
    { id: "linux", name: "Linux", icon: Terminal },
  ];

  const instructions = {
    mac: [
      {
        step: 1,
        title: "Download or copy the README",
        description: "First, download the README.md file or copy its contents",
        command: null,
        action: "download",
      },
      {
        step: 2,
        title: "Navigate to your repository",
        description: "Open Terminal and navigate to your local repository",
        command: "cd /path/to/your/repository",
      },
      {
        step: 3,
        title: "Move the README file",
        description:
          "If downloaded, move it to your repo. Or create and paste:",
        command:
          "mv ~/Downloads/README.md ./README.md\n# Or create new file:\nnano README.md",
      },
      {
        step: 4,
        title: "Stage the changes",
        description: "Add the README file to git staging",
        command: "git add README.md",
      },
      {
        step: 5,
        title: "Commit the changes",
        description: "Create a commit with a descriptive message",
        command: 'git commit -m "docs: Add/Update README.md"',
      },
      {
        step: 6,
        title: "Push to GitHub",
        description: "Push your changes to the remote repository",
        command:
          "git push origin main\n# Or if your branch is 'master':\ngit push origin master",
      },
    ],
    windows: [
      {
        step: 1,
        title: "Download or copy the README",
        description: "First, download the README.md file or copy its contents",
        command: null,
        action: "download",
      },
      {
        step: 2,
        title: "Navigate to your repository",
        description:
          "Open PowerShell or Command Prompt and navigate to your repo",
        command: "cd C:\\path\\to\\your\\repository",
      },
      {
        step: 3,
        title: "Move the README file",
        description: "If downloaded, move it to your repo:",
        command:
          "move %USERPROFILE%\\Downloads\\README.md .\\README.md\n# Or in PowerShell:\nMove-Item ~\\Downloads\\README.md .\\README.md",
      },
      {
        step: 4,
        title: "Stage the changes",
        description: "Add the README file to git staging",
        command: "git add README.md",
      },
      {
        step: 5,
        title: "Commit the changes",
        description: "Create a commit with a descriptive message",
        command: 'git commit -m "docs: Add/Update README.md"',
      },
      {
        step: 6,
        title: "Push to GitHub",
        description: "Push your changes to the remote repository",
        command:
          "git push origin main\n# Or if your branch is 'master':\ngit push origin master",
      },
    ],
    linux: [
      {
        step: 1,
        title: "Download or copy the README",
        description: "First, download the README.md file or copy its contents",
        command: null,
        action: "download",
      },
      {
        step: 2,
        title: "Navigate to your repository",
        description: "Open terminal and navigate to your local repository",
        command: "cd /path/to/your/repository",
      },
      {
        step: 3,
        title: "Move the README file",
        description:
          "If downloaded, move it to your repo. Or create and paste:",
        command:
          "mv ~/Downloads/README.md ./README.md\n# Or create new file:\nvim README.md",
      },
      {
        step: 4,
        title: "Stage the changes",
        description: "Add the README file to git staging",
        command: "git add README.md",
      },
      {
        step: 5,
        title: "Commit the changes",
        description: "Create a commit with a descriptive message",
        command: 'git commit -m "docs: Add/Update README.md"',
      },
      {
        step: 6,
        title: "Push to GitHub",
        description: "Push your changes to the remote repository",
        command:
          "git push origin main\n# Or if your branch is 'master':\ngit push origin master",
      },
    ],
  };

  const copyCommand = (command, step) => {
    navigator.clipboard.writeText(
      command.replace(/\n#.*$/gm, "").split("\n")[0]
    );
    setCopiedCommand(step);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-2xl max-h-[85vh] mx-4 ${
          darkMode
            ? "bg-gray-900 border border-cyan-500/30"
            : "bg-white border border-gray-200"
        } rounded-2xl shadow-2xl flex flex-col overflow-hidden`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between px-6 py-4 border-b ${
            darkMode
              ? "border-cyan-500/20 bg-gray-800/50"
              : "border-gray-200 bg-gray-50"
          }`}
        >
          <div className="flex items-center space-x-3">
            <div
              className={`p-2 rounded-lg ${
                darkMode
                  ? "bg-gradient-to-br from-cyan-500/20 to-blue-500/20"
                  : "bg-gradient-to-br from-cyan-100 to-blue-100"
              }`}
            >
              <GitBranch
                className={`w-5 h-5 ${
                  darkMode ? "text-cyan-400" : "text-cyan-600"
                }`}
              />
            </div>
            <div>
              <h3
                className={`text-lg font-bold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Push README to GitHub
              </h3>
              <p
                className={`text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Follow these steps to add the README to your repository
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              darkMode
                ? "hover:bg-gray-700 text-gray-400 hover:text-white"
                : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* OS Selection */}
        <div
          className={`px-6 py-3 border-b ${
            darkMode ? "border-cyan-500/20" : "border-gray-200"
          }`}
        >
          <div className="flex space-x-2">
            {osOptions.map((os) => {
              const IconComponent = os.icon;
              return (
                <button
                  key={os.id}
                  onClick={() => setSelectedOS(os.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    selectedOS === os.id
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30"
                      : darkMode
                      ? "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-cyan-500/20"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{os.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Instructions */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {instructions[selectedOS].map((instruction) => (
              <div
                key={instruction.step}
                className={`p-4 rounded-xl ${
                  darkMode
                    ? "bg-gray-800/50 border border-cyan-500/10"
                    : "bg-gray-50 border border-gray-200"
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      darkMode
                        ? "bg-cyan-500/20 text-cyan-400"
                        : "bg-cyan-100 text-cyan-600"
                    }`}
                  >
                    {instruction.step}
                  </div>
                  <div className="flex-1">
                    <h4
                      className={`font-semibold mb-1 ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {instruction.title}
                    </h4>
                    <p
                      className={`text-sm mb-3 ${
                        darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {instruction.description}
                    </p>
                    {instruction.action === "download" ? (
                      <button
                        onClick={onDownload}
                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-colors text-sm"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download README.md</span>
                      </button>
                    ) : instruction.command ? (
                      <div
                        className={`relative group rounded-lg overflow-hidden ${
                          darkMode ? "bg-gray-950" : "bg-gray-900"
                        }`}
                      >
                        <pre className="p-3 text-sm text-gray-300 overflow-x-auto">
                          <code>{instruction.command}</code>
                        </pre>
                        <button
                          onClick={() =>
                            copyCommand(instruction.command, instruction.step)
                          }
                          className={`absolute top-2 right-2 p-1.5 rounded-md transition-all ${
                            copiedCommand === instruction.step
                              ? "bg-green-500/20 text-green-400"
                              : "bg-gray-700 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          {copiedCommand === instruction.step ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pro Tips */}
          <div
            className={`mt-6 p-4 rounded-xl ${
              darkMode
                ? "bg-yellow-500/10 border border-yellow-500/20"
                : "bg-yellow-50 border border-yellow-200"
            }`}
          >
            <h4
              className={`font-semibold mb-2 flex items-center ${
                darkMode ? "text-yellow-400" : "text-yellow-700"
              }`}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Pro Tips
            </h4>
            <ul
              className={`text-sm space-y-1 ${
                darkMode ? "text-yellow-300/80" : "text-yellow-800"
              }`}
            >
              <li>• Make sure you have Git installed and configured</li>
              <li>• Ensure you have push access to the repository</li>
              <li>
                • Use{" "}
                <code
                  className={`px-1 rounded ${
                    darkMode ? "bg-yellow-500/20" : "bg-yellow-200"
                  }`}
                >
                  git status
                </code>{" "}
                to check your changes before committing
              </li>
              <li>• If README.md already exists, this will overwrite it</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
