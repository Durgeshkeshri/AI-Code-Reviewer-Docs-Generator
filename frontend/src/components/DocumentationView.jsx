import React, { useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-markdown';

const DocumentationView = ({ result }) => {
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState('rendered');

  if (!result) return null;

  const { documentation, docType, language } = result;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(documentation).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const downloadFile = () => {
    const blob = new Blob([documentation], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = docType === 'readme' ? 'README.md' : `commented_code.${getFileExtension(language)}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getFileExtension = (lang) => {
    const extensions = {
      javascript: 'js',
      python: 'py',
      java: 'java',
    };
    return extensions[lang] || 'txt';
  };

  const renderMarkdown = (markdown) => {
    const lines = markdown.split('\n');
    const rendered = [];
    let inCodeBlock = false;
    let codeBlockContent = '';
    let codeBlockLang = '';

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith('```')) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeBlockLang = line.substring(3).trim() || 'text';
          codeBlockContent = '';
        } else {
          inCodeBlock = false;
          rendered.push(
            <pre key={index} className="bg-slate-900 rounded-lg p-4 overflow-x-auto my-4">
              <code className={`language-${codeBlockLang} text-sm`}>
                {codeBlockContent}
              </code>
            </pre>
          );
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent += line + '\n';
        return;
      }

      // Headers
      if (line.startsWith('# ')) {
        rendered.push(
          <h1 key={index} className="text-3xl font-bold text-white mt-6 mb-4">
            {line.substring(2)}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        rendered.push(
          <h2 key={index} className="text-2xl font-bold text-white mt-5 mb-3">
            {line.substring(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        rendered.push(
          <h3 key={index} className="text-xl font-semibold text-white mt-4 mb-2">
            {line.substring(4)}
          </h3>
        );
      } else if (line.startsWith('#### ')) {
        rendered.push(
          <h4 key={index} className="text-lg font-semibold text-slate-200 mt-3 mb-2">
            {line.substring(5)}
          </h4>
        );
      }
      // Bullet lists
      else if (line.trim().startsWith('- ')) {
        rendered.push(
          <li key={index} className="text-slate-300 ml-6 my-1 list-disc">
            {line.trim().substring(2)}
          </li>
        );
      }
      // Numbered lists
      else if (/^\d+\.\s/.test(line.trim())) {
        rendered.push(
          <li key={index} className="text-slate-300 ml-6 my-1 list-decimal">
            {line.trim().replace(/^\d+\.\s/, '')}
          </li>
        );
      }
      // Inline code
      else if (line.includes('`')) {
        const parts = line.split('`');
        const formatted = parts.map((part, i) => 
          i % 2 === 0 ? (
            <span key={i}>{part}</span>
          ) : (
            <code key={i} className="bg-slate-800 text-primary-400 px-2 py-0.5 rounded text-sm font-mono">
              {part}
            </code>
          )
        );
        rendered.push(
          <p key={index} className="text-slate-300 my-2 leading-relaxed">
            {formatted}
          </p>
        );
      }
      // Bold text
      else if (line.includes('**')) {
        const parts = line.split('**');
        const formatted = parts.map((part, i) => 
          i % 2 === 0 ? (
            <span key={i}>{part}</span>
          ) : (
            <strong key={i} className="font-semibold text-white">{part}</strong>
          )
        );
        rendered.push(
          <p key={index} className="text-slate-300 my-2 leading-relaxed">
            {formatted}
          </p>
        );
      }
      // Blockquotes
      else if (line.startsWith('> ')) {
        rendered.push(
          <blockquote key={index} className="border-l-4 border-primary-500 pl-4 my-3 text-slate-400 italic">
            {line.substring(2)}
          </blockquote>
        );
      }
      // Horizontal rule
      else if (line.trim() === '---' || line.trim() === '***') {
        rendered.push(
          <hr key={index} className="border-slate-700 my-6" />
        );
      }
      // Empty line
      else if (line.trim() === '') {
        rendered.push(<div key={index} className="h-2"></div>);
      }
      // Regular paragraph
      else {
        rendered.push(
          <p key={index} className="text-slate-300 my-2 leading-relaxed">
            {line}
          </p>
        );
      }
    });

    return rendered;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-linear-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {docType === 'readme' ? '📄 README Documentation' : '💬 Commented Code'}
            </h2>
            <p className="text-slate-400 text-sm">
              {docType === 'readme' 
                ? 'Comprehensive project documentation generated by AI' 
                : 'Your code with detailed inline comments'}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {docType === 'readme' && (
              <div className="flex bg-slate-800 rounded-lg p-1">
                <button
                  onClick={() => setActiveView('rendered')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeView === 'rendered'
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Rendered
                </button>
                <button
                  onClick={() => setActiveView('markdown')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeView === 'markdown'
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Markdown
                </button>
              </div>
            )}

            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors text-sm flex items-center space-x-2"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              onClick={downloadFile}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm flex items-center space-x-2 shadow-lg hover:shadow-glow"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>

      {/* Documentation Content */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
        {docType === 'readme' && activeView === 'rendered' ? (
          // Rendered Markdown View
          <div className="p-8 prose prose-invert prose-slate max-w-none">
            {renderMarkdown(documentation)}
          </div>
        ) : (
          // Raw Code/Markdown View
          <div className="relative">
            <div className="absolute top-4 right-4 flex items-center space-x-2 z-10">
              <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded">
                {docType === 'readme' ? 'Markdown' : language.toUpperCase()}
              </span>
            </div>
            <pre className="p-6 overflow-x-auto">
              <code className={`language-${docType === 'readme' ? 'markdown' : language} text-sm`}>
                {documentation}
              </code>
            </pre>
          </div>
        )}
      </div>

      {/* Metadata */}
      {result.generatedAt && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Generation Details</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-slate-500">Type</span>
              <p className="text-slate-300 font-medium capitalize">
                {docType === 'readme' ? 'README.md' : 'Inline Comments'}
              </p>
            </div>
            <div>
              <span className="text-slate-500">Language</span>
              <p className="text-slate-300 font-medium capitalize">{language}</p>
            </div>
            <div>
              <span className="text-slate-500">Lines</span>
              <p className="text-slate-300 font-medium">{result.lines || documentation.split('\n').length}</p>
            </div>
            <div>
              <span className="text-slate-500">Generated At</span>
              <p className="text-slate-300 font-medium">
                {new Date(result.generatedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="text-blue-400 font-semibold mb-2">Tip</h4>
            <p className="text-blue-300 text-sm leading-relaxed">
              {docType === 'readme' 
                ? 'You can copy this README.md file directly to your project repository. It includes all essential sections like features, usage, installation, and API documentation.'
                : 'Use the commented code in your project to help other developers understand your implementation. The comments explain complex logic and important considerations.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentationView;