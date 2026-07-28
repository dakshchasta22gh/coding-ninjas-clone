import React, { useState } from 'react';
import { Send, Sparkles, MessageSquare, Cpu, Play, Terminal, HelpCircle } from 'lucide-react';

export default function NextGenLearning() {
  const [inputText, setInputText] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const codeSnippet = [
    'import java.util.List;',
    'public class Solution {',
    '    public static List<Integer> sumInRanges(int[] arr, int n, List<Long> queries) {',
    '        // Partition a set into subsets such that difference is minimized',
    '        // Easy | 26m average time | 78% success rate',
    '        ',
    '        // Contributed by Rohan',
    '        System.out.println("Processing subset bounds...");',
    '    }',
    '}'
  ];

  const handleActionClick = (action) => {
    setIsTyping(true);
    setAiResponse('');
    
    setTimeout(() => {
      setIsTyping(false);
      if (action === 'hint') {
        setAiResponse('💡 Hint: Consider calculating prefix sums to handle range query checks in O(1) time complexity.');
      } else if (action === 'improve') {
        setAiResponse('⚡ Improvement: Cache the ranges in a HashMap to prevent redundant array lookups, reducing queries latency.');
      } else if (action === 'summarize') {
        setAiResponse('📝 Summary: Partition the array elements into subsets such that the maximum range sum subset matches query bounds.');
      } else if (action === 'analyze') {
        setAiResponse('🔍 Analysis: Your loop runs in O(N*Q) time. You can optimize this to O(N + Q) using dynamic prefix caching.');
      }
    }, 800);
  };

  const handleSendQuery = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsTyping(true);
    setAiResponse('');
    const userQuery = inputText;
    setInputText('');

    setTimeout(() => {
      setIsTyping(false);
      setAiResponse(`🤖 Ninja AI: To answer your doubt "${userQuery}" - we recommend checking if your array indices exceed bounds. Try printing query elements inside a debugger window.`);
    }, 1000);
  };

  return (
    <section className="py-20 bg-[#020617] border-b border-slate-900 relative">
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-blue-500/5 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Step into the next generation of learning
          </h2>
        </div>

        {/* Interactive IDE Panel */}
        <div className="max-w-4xl mx-auto bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden shadow-2xl relative mb-16">
          {/* Editor Header tabs */}
          <div className="bg-slate-900 border-b border-slate-850/80 px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-500">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/40"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/40"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/40"></span>
              </div>
              <span className="text-slate-400 font-semibold border-l border-slate-800 pl-3">Solution.java</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span>Java (SE 18)</span>
            </div>
          </div>

          {/* IDE Content Screen */}
          <div className="p-5 font-mono text-xs sm:text-sm text-slate-300 text-left min-h-[300px] overflow-x-auto relative">
            
            {/* Background code listings */}
            <div className="space-y-1.5 opacity-40 select-none pointer-events-none">
              {codeSnippet.map((line, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-slate-700 select-none w-5 text-right">{idx + 1}</span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              ))}
            </div>

            {/* Ninja AI Interactive Window floating overlay */}
            <div className="absolute inset-x-4 sm:inset-x-auto sm:right-6 top-10 z-20 w-auto sm:w-[350px] bg-slate-900 border border-[#FF5C35]/30 p-5 rounded-xl shadow-2xl space-y-4">
              
              {/* Header card info */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#FF5C35]/15 text-[#FF5C35] flex items-center justify-center font-bold text-xs select-none">
                    AI
                  </div>
                  <h4 className="text-xs font-black text-white">Ninja AI Assistant</h4>
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Doubts Engine</span>
              </div>

              {/* prompt text */}
              <div className="space-y-1 text-left text-xs font-semibold text-slate-400">
                <p className="text-white text-[13px] font-bold">How can I help you during practice today?</p>
                <p className="text-[11px]">Select a quick suggestion or type your own question.</p>
              </div>

              {/* suggestion pills */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'hint', label: 'Give a Hint' },
                  { id: 'improve', label: 'Improve code' },
                  { id: 'summarize', label: 'Summarize problem' },
                  { id: 'analyze', label: 'Analyse code' }
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => handleActionClick(pill.id)}
                    className="py-1 px-2.5 bg-slate-950 border border-slate-850 hover:border-[#FF5C35]/40 text-slate-400 hover:text-white rounded-md text-[10px] font-bold transition-all"
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* doubts answer stream output container */}
              {(isTyping || aiResponse) && (
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-xs leading-normal font-semibold">
                  {isTyping ? (
                    <span className="text-[#FF5C35] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C35] animate-ping"></span>
                      Ninja AI is generating response...
                    </span>
                  ) : (
                    <p className="text-slate-300 font-medium whitespace-pre-wrap">{aiResponse}</p>
                  )}
                </div>
              )}

              {/* doubts input box */}
              <form onSubmit={handleSendQuery} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask your doubt..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#FF5C35]"
                />
                <button
                  type="submit"
                  className="w-8 h-8 bg-[#FF5C35] hover:bg-[#e04a24] text-white flex items-center justify-center rounded-lg transition-colors shrink-0"
                >
                  <Send className="w-3.5 h-3.5 fill-current" />
                </button>
              </form>

            </div>

          </div>
        </div>

        {/* Underneath: Support cards row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
          
          {/* Card 1 */}
          <div className="bg-slate-900/30 border border-slate-850 p-6 rounded-2xl hover:border-slate-800 transition-colors shadow-lg">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mb-4 border border-orange-500/20">
              <MessageSquare className="w-4.5 h-4.5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">Get instant Doubt Support</h4>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">
              24/7 support with our dedicated Teaching assistants queue and Ninja AI bot integration to resolve compiling bugs and logic queries.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/30 border border-slate-850 p-6 rounded-2xl hover:border-slate-800 transition-colors shadow-lg">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/20">
              <Cpu className="w-4.5 h-4.5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">Interview prep like a pro with AI</h4>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">
              Conduct practice interviews, get suggestions, refine your resume layouts, and improve response delivery with personalized feedback.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
