import React from 'react';
import { Star, Clock, Users, ExternalLink, Brain, Shield } from 'lucide-react';

interface TrainingCardProps {
  training: {
    name: string;
    title: string;
    description: string;
    features: string[];
    price: string;
    duration: string;
    rating: number;
    website: string;
    highlight: string;
  };
  type: 'ai' | 'cyber';
  delay: number;
}

const TrainingCard: React.FC<TrainingCardProps> = ({ training, type, delay }) => {
  const colorScheme = type === 'ai' 
    ? {
        primary: 'blue',
        secondary: 'purple',
        icon: Brain,
        gradient: 'from-blue-600/10 to-purple-600/10',
        border: 'border-blue-500/20',
        highlight: 'bg-blue-500',
        button: 'from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500'
      }
    : {
        primary: 'emerald',
        secondary: 'teal',
        icon: Shield,
        gradient: 'from-emerald-600/10 to-teal-600/10',
        border: 'border-emerald-500/20',
        highlight: 'bg-emerald-500',
        button: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500'
      };

  const Icon = colorScheme.icon;

  return (
    <div 
      className={`group relative bg-gradient-to-br ${colorScheme.gradient} backdrop-blur-sm border ${colorScheme.border} rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition-all duration-500 animate-fade-in`}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Highlight Badge */}
      <div className={`absolute -top-3 left-6 ${colorScheme.highlight} text-white text-xs font-bold px-3 py-1 rounded-full`}>
        {training.highlight}
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 bg-gradient-to-br from-${colorScheme.primary}-600/20 to-${colorScheme.secondary}-600/20 rounded-lg`}>
            <Icon className={`h-6 w-6 text-${colorScheme.primary}-400`} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">{training.name}</h3>
            <p className={`text-sm text-${colorScheme.primary}-300`}>{training.title}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-medium text-yellow-400">{training.rating}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-6">
        {training.description}
      </p>

      {/* Features */}
      <div className="flex flex-wrap gap-2 mb-6">
        {training.features.map((feature, index) => (
          <span 
            key={index}
            className={`text-xs bg-${colorScheme.primary}-600/20 text-${colorScheme.primary}-300 px-3 py-1 rounded-full border border-${colorScheme.primary}-500/30`}
          >
            {feature}
          </span>
        ))}
      </div>

      {/* Info Row */}
      <div className="flex justify-between items-center mb-6 text-sm">
        <div className="flex items-center space-x-2 text-gray-400">
          <Clock className="h-4 w-4" />
          <span>{training.duration}</span>
        </div>
        <div className={`font-bold text-${colorScheme.primary}-400`}>
          {training.price}
        </div>
      </div>

      {/* CTA Button */}
<a 
  href={training.website} 
  target="_blank" 
  rel="noopener noreferrer"
  className={`w-full bg-gradient-to-r ${colorScheme.button} text-white py-3 rounded-xl font-semibold transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center space-x-2`}
>
  <span>Learn More</span>
  <ExternalLink className="h-4 w-4" />
</a>




      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default TrainingCard;