import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from 'recharts';
import { Zap } from 'lucide-react';

interface FeatureBlockProps { 
  title: string; 
  description: string; 
  align: 'left' | 'right'; 
  children?: React.ReactNode; 
}

const FeatureBlock = ({ 
  title, 
  description, 
  align, 
  children 
}: FeatureBlockProps) => {
  return (
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-24 items-center">
      {/* Text Content */}
      <div className={`${align === 'right' ? 'md:order-1' : 'md:order-2'}`}>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">{title}</h2>
        <p className="text-lg text-gray-500 leading-relaxed">{description}</p>
        <div className="mt-8 h-px w-full bg-gradient-to-r from-gray-200 to-transparent"></div>
      </div>

      {/* Visual Content */}
      <div className={`${align === 'right' ? 'md:order-2' : 'md:order-1'}`}>
        <div className="relative rounded-3xl glass-panel p-2 shadow-2xl border border-white/50 bg-gradient-to-br from-white/80 to-white/40 group hover:scale-[1.01] transition-transform duration-500">
           <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-3xl" />
           <div className="relative bg-white/50 rounded-2xl overflow-hidden min-h-[350px] flex items-center justify-center">
             {children}
           </div>
        </div>
      </div>
    </div>
  );
};

const SimulationCard = ({ 
  label, 
  value, 
  color, 
  path, 
  endY,
  delay 
}: { 
  label: string, 
  value: number, 
  color: string, 
  path: string, 
  endY: number,
  delay: number 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `$${Math.round(latest).toLocaleString()}`);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 1.5, ease: "easeOut", delay: delay });
      return controls.stop;
    }
  }, [isInView, value, delay]);

  return (
    <div ref={ref} className="relative w-full bg-white/60 backdrop-blur-md border border-white/80 rounded-xl px-5 py-3 shadow-sm group hover:border-indigo-200 transition-colors">
       <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
          <motion.span className="text-lg font-semibold text-gray-900 tracking-tight font-sans">
            {rounded}
          </motion.span>
       </div>
       
       <div className="relative h-12 w-full overflow-hidden">
         <svg className="w-full h-full overflow-visible" viewBox="0 0 300 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`grad-${label.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                 <stop offset="0%" stopColor={color} stopOpacity="0.1"/>
                 <stop offset="100%" stopColor={color} stopOpacity="0"/>
              </linearGradient>
            </defs>
            
            {/* Gradient Fill */}
            <motion.path 
               d={`${path} L 300 60 L 0 60 Z`}
               fill={`url(#grad-${label.replace(/\s/g, '')})`}
               stroke="none"
               initial={{ opacity: 0 }}
               animate={isInView ? { opacity: 1 } : {}}
               transition={{ duration: 1.5, delay: delay }}
            />

            {/* The Line */}
            <motion.path
               d={path}
               fill="none"
               stroke={color}
               strokeWidth="2.5"
               strokeLinecap="round"
               strokeLinejoin="round"
               initial={{ pathLength: 0, opacity: 0 }}
               animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
               transition={{ duration: 1.5, ease: "easeOut", delay: delay }}
            />
            
            {/* End Dot */}
            <motion.circle 
               cx="300"
               cy={endY} 
               r="3.5" 
               fill={color}
               stroke="white"
               strokeWidth="1.5"
               initial={{ scale: 0, opacity: 0 }}
               animate={isInView ? { scale: 1, opacity: 1 } : {}}
               transition={{ delay: delay + 1.2, duration: 0.3, type: "spring" }} 
            />
         </svg>
       </div>
    </div>
  )
}

const data = [
  { name: 'Jan', revenue: 4000, usage: 2400 },
  { name: 'Feb', revenue: 3000, usage: 1398 },
  { name: 'Mar', revenue: 5000, usage: 3800 },
  { name: 'Apr', revenue: 4780, usage: 3908 },
  { name: 'May', revenue: 7890, usage: 4800 },
  { name: 'Jun', revenue: 6390, usage: 3800 },
];

export const Features: React.FC = () => {
  return (
    <div className="flex flex-col gap-32">
      
      {/* Feature 1: Simulation Engine */}
      <FeatureBlock 
        title="Predictive Pricing Simulations" 
        description="Don't guess your margins. Perturb ingests your historical data to simulate thousands of pricing strategies, finding the sweet spot for agent utilization."
        align="left"
      >
        <div className="w-full h-full flex flex-col justify-center gap-4 p-6">
            {/* Card 1: Dimensional (Best) - Uses Main Theme #1059a2 */}
            <SimulationCard 
                label="Dimensional" 
                value={288000} 
                color="#1059a2" 
                path="M0 55 C 150 55, 200 40, 300 10" 
                endY={10}
                delay={0}
            />
            {/* Card 2: Hybrid - Uses a lighter blue */}
            <SimulationCard 
                label="Hybrid" 
                value={158000} 
                color="#60a5fa" 
                path="M0 55 C 120 55, 180 45, 300 30" 
                endY={30}
                delay={0.2}
            />
            {/* Card 3: Pay-as-you-go - Uses the dark color for low tier or gray */}
            <SimulationCard 
                label="Pay-as-you-go" 
                value={124000} 
                color="#94A3B8" 
                path="M0 55 C 100 55, 150 50, 300 45" 
                endY={45}
                delay={0.4}
            />
        </div>
      </FeatureBlock>

      {/* Feature 2: Historical Analytics */}
      <FeatureBlock 
        title="Deep Historical Inspection" 
        description="Understand exactly how your users consume agentic resources. Identify leakage and under-monetized features instantly."
        align="right"
      >
         <div className="w-full h-[300px] p-6 bg-white/40 rounded-xl">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-medium text-gray-600 uppercase">Token Consumption</h4>
                <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span className="text-xs text-gray-400">Revenue</span>
                </div>
            </div>
            <ResponsiveContainer width="100%" height="85%">
                <BarChart data={data}>
                    <XAxis dataKey="name" tick={{fontSize: 15, fill: '#9CA3AF'}} axisLine={false} tickLine={false} />
                    <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 4 ? '#1059a2' : '#e0f2fe'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
         </div>
      </FeatureBlock>

      {/* Feature 3: Dynamic Value Capture */}
      <FeatureBlock 
        title="Continuous Strategy Adjustment" 
        description="Markets change. Your pricing should too. Perturb continuously adjusts models based on real-time agent performance and user value realization."
        align="left"
      >
        <div className="w-full h-full min-h-[300px] relative flex items-center justify-center bg-gradient-to-br from-white/40 to-white/10 rounded-2xl overflow-hidden">
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 400 250" preserveAspectRatio="none">
                <defs>
                   <linearGradient id="optGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#1059a2" />
                      <stop offset="100%" stopColor="#292f36" />
                   </linearGradient>
                </defs>

                {/* Ghost Lines Group */}
                <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0, 0] }}
                    transition={{ duration: 6, times: [0.1, 0.2, 0.5, 0.6, 1], repeat: Infinity }}
                >
                    {/* Lower paths */}
                    <path d="M0 200 C 100 200, 200 210, 400 220" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                    <path d="M0 200 C 100 190, 200 180, 400 170" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                    <path d="M0 200 C 100 180, 200 150, 400 130" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                    
                    {/* Optimal Ghost Path (Highlighted) */}
                    <motion.path 
                        d="M0 200 C 100 150, 200 50, 400 20" 
                        fill="none" 
                        stroke="#1059a2" 
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: [0.5, 1, 1, 0.5] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    />
                </motion.g>

                {/* Main Line */}
                <motion.path
                    fill="none"
                    stroke="url(#optGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    // Start at "Base" (Current Performance)
                    d="M0 200 C 100 180, 200 150, 400 130" 
                    animate={{
                        d: [
                            "M0 200 C 100 180, 200 150, 400 130", // Base
                            "M0 200 C 100 180, 200 150, 400 130", // Wait for ghosts
                            "M0 200 C 100 150, 200 50, 400 20",   // Morph to Optimal
                            "M0 200 C 100 150, 200 50, 400 20",   // Hold
                            "M0 200 C 100 180, 200 150, 400 130"  // Return
                        ]
                    }}
                    transition={{
                        duration: 6,
                        times: [0, 0.25, 0.45, 0.8, 1],
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{ filter: "drop-shadow(0px 4px 10px rgba(16, 89, 162, 0.5))" }}
                />
            </svg>
            
            {/* Contextual Labels that fade in/out */}
            <motion.div
                className="absolute top-10 right-10 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-indigo-200 shadow-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 1, 1, 0, 0], y: [10, 0, 0, -10, -10] }}
                transition={{ duration: 6, times: [0.25, 0.35, 0.7, 0.8, 1], repeat: Infinity }}
            >
                <div className="flex items-center gap-2">
                    <Zap size={18} className="text-indigo-600 fill-indigo-600" />
                    <span className="text-xs font-semibold text-gray-800">New Optimal Strategy</span>
                </div>
                <div className="text-[10px] text-gray-500 font-mono mt-0.5">+24% Efficiency</div>
            </motion.div>
        </div>
      </FeatureBlock>

    </div>
  );
};