import React from 'react';
import { Check, Copy } from 'lucide-react';

export const Integration: React.FC = () => {
  return (
    <section className="relative py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-semibold tracking-tight text-gray-900 mb-4">Integrate with your LLM Stack.</h2>
        <p className="text-xl text-gray-500">Works with LangChain, AutoGPT, and custom agent frameworks.</p>
      </div>

      <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-[#1E1E1E] border border-gray-800">
        {/* Code Window Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#252526] border-b border-gray-800">
            <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
            </div>
            <div className="text-xs text-gray-400 font-mono">agent_setup.py</div>
            <div className="text-gray-500 hover:text-gray-300 cursor-pointer">
                <Copy size={18} />
            </div>
        </div>

        {/* Code Content */}
        <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm leading-relaxed text-gray-300">
{`# Install Perturb SDK
# pip install perturb-python

import os
from perturb import PerturbClient, PricingModel

# Initialize the Simulation Engine
client = PerturbClient(
    api_key=os.getenv("PERTURB_LIVE_KEY"),
    environment="production"
)

# Wrap your agent executor
@client.monitor(strategy=PricingModel.DYNAMIC_TOKEN_USAGE)
async def run_agent_task(prompt: str):
    response = await langchain_agent.run(prompt)
    return response

# Perturb automatically optimizes margin per call`}
            </pre>
        </div>
        
        {/* Decoration Overlay */}
        <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
            <div className="w-32 h-32 bg-indigo-500 rounded-full blur-[60px]"></div>
        </div>
      </div>
      
      {/* Logos */}
      <div className="flex justify-center gap-8 mt-12 opacity-60">
        <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Compatible with</span>
        <span className="font-semibold text-gray-600">LangChain</span>
        <span className="font-semibold text-gray-600">LlamaIndex</span>
        <span className="font-semibold text-gray-600">OpenAI</span>
      </div>
    </section>
  );
};