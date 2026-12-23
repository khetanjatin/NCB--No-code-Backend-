import React from 'react';
import { 
  Shield, 
  Database, 
  Code, 
  Globe, 
  Zap, 
  ArrowRight,
  Clock,
  CheckCircle
} from 'lucide-react';
import { WorkflowTemplate } from '@/utils/workflowTemplates';

const iconMap = {
  Shield,
  Database,
  Code,
  Globe,
  Zap
};

interface TemplateCardProps {
  template: WorkflowTemplate;
  onSelect: (template: WorkflowTemplate) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  const IconComponent = iconMap[template.icon as keyof typeof iconMap] || Code;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl border border-gray-200 transition-all duration-300 cursor-pointer hover:-translate-y-2 overflow-hidden">
      {/* Header with gradient */}
      <div className={`${template.color} p-6 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
        
        <div className="relative flex items-center justify-between mb-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-7 h-7 text-white" />
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(template.difficulty)} backdrop-blur-sm`}>
            {template.difficulty.charAt(0).toUpperCase() + template.difficulty.slice(1)}
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 relative">
          {template.name}
        </h3>
        <p className="text-white/90 text-sm leading-relaxed">
          {template.description}
        </p>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Stats */}
        <div className="flex items-center space-x-4 mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-1" />
            <span>{template.estimatedTime}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Code className="w-4 h-4 mr-1" />
            <span>{template.workflow.nodes.length} nodes</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Features:</h4>
          <ul className="space-y-1.5">
            {template.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
            {template.features.length > 3 && (
              <li className="text-sm text-gray-500 ml-6">
                +{template.features.length - 3} more features
              </li>
            )}
          </ul>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {template.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
            >
              {tag}
            </span>
          ))}
          {template.tags.length > 3 && (
            <span className="px-2.5 py-1 bg-gray-100 text-gray-500 rounded-lg text-xs">
              +{template.tags.length - 3}
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={() => onSelect(template)}
          className={`w-full flex items-center justify-center space-x-2 px-4 py-3 ${template.color} text-white rounded-xl hover:opacity-90 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold`}
        >
          <span>Use This Template</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Category badge */}
      <div className="absolute top-4 right-4">
        <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 shadow-sm">
          {template.category}
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
