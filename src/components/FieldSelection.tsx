import { useState, useEffect } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import * as Icons from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Field } from '../types/database';

interface FieldSelectionProps {
  onFieldSelect: (field: Field) => void;
  onBack: () => void;
}

export function FieldSelection({ onFieldSelect, onBack }: FieldSelectionProps) {
  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadFields();
  }, []);

  async function loadFields() {
    try {
      const { data, error } = await supabase
        .from('fields')
        .select('*')
        .order('name');

      if (error) throw error;
      setFields(data || []);
    } catch (error) {
      console.error('Error loading fields:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredFields = fields.filter(field =>
    field.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    field.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Choose Your Field
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Select a professional field to test your knowledge
          </p>
        </div>

        <input
          type="text"
          placeholder="Search fields..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full mb-8 px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none transition-colors text-gray-900 dark:text-white"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFields.map((field, index) => (
            <FieldCard
              key={field.id}
              field={field}
              onClick={() => onFieldSelect(field)}
              index={index}
            />
          ))}
        </div>

        {filteredFields.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No fields found matching your search
          </div>
        )}
      </div>
    </div>
  );
}

interface FieldCardProps {
  field: Field;
  onClick: () => void;
  index: number;
}

function FieldCard({ field, onClick, index }: FieldCardProps) {
  const IconComponent = (Icons as any)[field.icon_name] || Icons.HelpCircle;

  return (
    <button
      onClick={onClick}
      className="group relative bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-gray-100 dark:border-slate-700 text-left overflow-hidden"
      style={{
        animationDelay: `${index * 50}ms`,
        animation: 'fade-in 0.5s ease-out forwards'
      }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-30"
        style={{ backgroundColor: field.color }}
      ></div>

      <div className="relative">
        <div
          className="inline-flex p-4 rounded-2xl mb-4 shadow-md"
          style={{ backgroundColor: `${field.color}15` }}
        >
          <IconComponent
            className="w-8 h-8"
            style={{ color: field.color }}
            strokeWidth={2}
          />
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r"
          style={{
            backgroundImage: `linear-gradient(to right, ${field.color}, ${field.color}dd)`
          }}
        >
          {field.name}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {field.description}
        </p>
      </div>
    </button>
  );
}
