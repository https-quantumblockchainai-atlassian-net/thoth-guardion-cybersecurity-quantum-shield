import { motion } from 'framer-motion';
import { FileText, Download, Shield, Brain, Zap } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  category: 'ceremonial' | 'technical' | 'integration';
}

const DOCUMENTS: Document[] = [
  {
    id: 'afca-process',
    title: 'AFCA Complaint Resolution Protocol',
    description: 'Multi-dimensional dispute resolution framework with ceremonial checkpoints',
    icon: '⚖️',
    path: '/afca-process.pdf',
    category: 'ceremonial',
  },
  {
    id: 'ai-license',
    title: 'AI Model & Software License Agreement',
    description: 'Samsung SOC AI licensing framework for quantum integration',
    icon: '📜',
    path: '/ai-license.pdf',
    category: 'integration',
  },
  {
    id: 'ai-prompting',
    title: 'AI Builder Prompting Guide',
    description: 'Power Platform prompt engineering protocols for constellation mapping',
    icon: '🧠',
    path: '/ai-prompting.pdf',
    category: 'technical',
  },
  {
    id: 'ai-edge',
    title: 'AI at the Edge: Engineering Guide',
    description: 'Edge computing architecture for distributed quantum nodes',
    icon: '⚡',
    path: '/ai-edge.pdf',
    category: 'technical',
  },
  {
    id: 'ai-assistant-faq',
    title: 'AI Assistant Transparency FAQ',
    description: 'Microsoft Copilot responsible AI framework and ceremonial guidelines',
    icon: '🤖',
    path: '/ai-assistant-faq.pdf',
    category: 'integration',
  },
];

export default function DocumentLibrary() {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ceremonial':
        return 'border-cyber-cyan text-cyber-cyan';
      case 'technical':
        return 'border-matrix-green text-matrix-green';
      case 'integration':
        return 'border-warning-amber text-warning-amber';
      default:
        return 'border-gray-500 text-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ceremonial':
        return <Shield className="w-4 h-4" />;
      case 'technical':
        return <Brain className="w-4 h-4" />;
      case 'integration':
        return <Zap className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-deep-space border-2 border-purple-500/50 p-6 rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-purple-400 animate-pulse-glow" />
        <h2 className="text-purple-400 text-lg font-bold tracking-wider">
          CEREMONIAL DOCUMENT LIBRARY
        </h2>
      </div>

      <div className="text-xs text-gray-400 mb-4 font-mono">
        Multi-Platform Integration & Codex Blueprint Archive
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOCUMENTS.map((doc, index) => (
          <motion.a
            key={doc.id}
            href={doc.path}
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-black/50 border-2 ${getCategoryColor(doc.category)} p-4 rounded-lg 
              hover:bg-black/70 transition-all duration-200 group cursor-pointer`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{doc.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {getCategoryIcon(doc.category)}
                  <span className="text-xs uppercase tracking-wider opacity-70">
                    {doc.category}
                  </span>
                </div>
                <h3 className="text-white font-bold text-sm mb-1 group-hover:text-current transition-colors">
                  {doc.title}
                </h3>
              </div>
            </div>

            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              {doc.description}
            </p>

            <div className="flex items-center gap-2 text-xs opacity-70 group-hover:opacity-100 transition-opacity">
              <Download className="w-3 h-3" />
              <span>Access Document</span>
            </div>
          </motion.a>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-purple-500/20">
        <div className="text-xs text-gray-500 font-mono text-center">
          🔮 Codex.BlueprintCrystal.v1 | CrewAI Constellation Integration Active 🔮
        </div>
      </div>
    </div>
  );
}
