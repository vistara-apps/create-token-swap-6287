import React from 'react';
import { TrendingUp } from 'lucide-react';

const TrendingSection = () => {
  // Mock trending topics
  const trendingTopics = [
    {
      id: 1,
      tag: 'Technology',
      posts: 1243
    },
    {
      id: 2,
      tag: 'Photography',
      posts: 982
    },
    {
      id: 3,
      tag: 'Travel',
      posts: 756
    },
    {
      id: 4,
      tag: 'Food',
      posts: 621
    },
    {
      id: 5,
      tag: 'Music',
      posts: 543
    }
  ];

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center space-x-2 mb-4">
        <TrendingUp className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-semibold text-white">Trending Topics</h3>
      </div>
      
      <div className="space-y-3">
        {trendingTopics.map(topic => (
          <a
            key={topic.id}
            href={`/explore/tags/${topic.tag.toLowerCase()}`}
            className="block hover:bg-gray-800 rounded-lg p-2 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-blue-400">#{topic.tag}</span>
                <p className="text-gray-400 text-sm">{topic.posts} posts</p>
              </div>
              <span className="text-gray-500 text-xs">#{topic.id}</span>
            </div>
          </a>
        ))}
      </div>
      
      <a
        href="/explore/trending"
        className="block text-center text-blue-400 hover:underline mt-4 text-sm"
      >
        Show more
      </a>
    </div>
  );
};

export default TrendingSection;

