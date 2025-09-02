import React from 'react';
import { Clock, TrendingUp, Image } from 'lucide-react';

const FeedFilters = ({ activeFilter, onFilterChange }) => {
  const filters = [
    {
      id: 'latest',
      label: 'Latest',
      icon: <Clock className="w-4 h-4" />
    },
    {
      id: 'popular',
      label: 'Popular',
      icon: <TrendingUp className="w-4 h-4" />
    },
    {
      id: 'media',
      label: 'Media',
      icon: <Image className="w-4 h-4" />
    }
  ];

  return (
    <div className="glass-effect rounded-lg p-1 flex">
      {filters.map(filter => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors flex items-center justify-center space-x-2 ${
            activeFilter === filter.id
              ? 'bg-white text-gray-900'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          {filter.icon}
          <span>{filter.label}</span>
        </button>
      ))}
    </div>
  );
};

export default FeedFilters;

