'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Sparkles,
  Grid3X3,
  List as ListIcon,
  Code
} from 'lucide-react';
import TemplateCard from '@/components/TemplateCard';
import { workflowTemplates, WorkflowTemplate } from '@/utils/workflowTemplates';
import { getDatabase } from '@/utils/database';
import { WorkflowSerializer } from '@/utils/workflowSerializer';

const TemplatesPage: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<WorkflowTemplate | null>(null);

  // Get unique categories
  const categories = ['all', ...Array.from(new Set(workflowTemplates.map(t => t.category)))];

  // Filter templates
  const filteredTemplates = workflowTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || template.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  // Helper function to generate unique project name with numbering
  const generateUniqueProjectName = (templateName: string, existingProjects: any[]): string => {
    // Find all projects that start with the template name
    const relatedProjects = existingProjects.filter(project => 
      project.name.startsWith(`${templateName} - `)
    );

    if (relatedProjects.length === 0) {
      // No existing projects from this template, start with 1
      return `${templateName} - 1`;
    }

    // Extract numbers from existing project names
    const numbers = relatedProjects.map(project => {
      const match = project.name.match(new RegExp(`^${templateName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} - (\\d+)$`));
      return match ? parseInt(match[1], 10) : 0;
    }).filter(num => num > 0);

    // Find the highest number and add 1
    const nextNumber = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
    
    return `${templateName} - ${nextNumber}`;
  };

  const handleSelectTemplate = async (template: WorkflowTemplate) => {
    try {
      setSelectedTemplate(template);
      setIsCreatingProject(true);

      if (typeof window === 'undefined') {
        console.error('Cannot create project on server side');
        return;
      }

      const db = getDatabase();
      
      // Get all existing projects to generate unique name
      const existingProjects = await db.getAllProjects();
      
      // Generate unique numbered name
      const uniqueName = generateUniqueProjectName(template.name, existingProjects);
      
      // Create a new project from the template
      const newProject = await db.createProject({
        name: uniqueName,
        description: template.description,
        createdAt: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        status: 'draft',
        templateId: template.id,
        isFromTemplate: true,
      });

      console.log('Project created from template:', newProject);

      // Deserialize the template workflow to get ReactFlow format
      const { nodes, edges } = WorkflowSerializer.deserialize(template.workflow);

      console.log('Deserialized workflow:', { 
        nodesCount: nodes.length, 
        edgesCount: edges.length,
        sampleNode: nodes[0],
        sampleEdge: edges[0]
      });

      // Save workflow with deserialized ReactFlow format
      await db.saveWorkflow(newProject.id, nodes, edges);

      console.log('Workflow saved from template - nodes and edges are in ReactFlow format');

      // Small delay to ensure data is persisted to localStorage
      await new Promise(resolve => setTimeout(resolve, 100));

      // Navigate to the workflow builder with the new project
      router.push(`/workflow/${newProject.id}`);
      
    } catch (error) {
      console.error('Error creating project from template:', error);
      alert('Failed to create project from template. Please try again.');
      setIsCreatingProject(false);
      setSelectedTemplate(null);
    }
  };

  const handleBackToHome = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToHome}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors duration-200 font-medium"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Projects</span>
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="Grid view"
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="List view"
                >
                  <ListIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Workflow Templates
              </h1>
              <p className="text-gray-600">Choose a pre-built template to start your project quickly</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/50 backdrop-blur-sm placeholder-gray-500 transition-all duration-200"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/50 backdrop-blur-sm text-gray-700 transition-all duration-200"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/50 backdrop-blur-sm text-gray-700 transition-all duration-200"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Template count */}
          <div className="mt-4 flex items-center space-x-2">
            <Code className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-gray-700">
              {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedDifficulty('all');
              }}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-4'
          } animate-in fade-in duration-500`}>
            {filteredTemplates.map((template, index) => (
              <div
                key={template.id}
                style={{ animationDelay: `${index * 50}ms` }}
                className="animate-in slide-in-from-bottom-4"
              >
                <TemplateCard
                  template={template}
                  onSelect={handleSelectTemplate}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Loading overlay */}
      {isCreatingProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center animate-spin">
                  <Code className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Creating your project...</h3>
              <p className="text-gray-600">
                Setting up <strong>{selectedTemplate?.name}</strong> template
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatesPage;
