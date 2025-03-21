"use client";

import React, { useState, useEffect } from 'react';

type Category = {
  id: string;
  name: string;
};

const CATEGORIES: Category[] = [
  { id: 'popular', name: 'Popular' },
  { id: 'productivity', name: 'Productivity & Project Management' },
  { id: 'devtools', name: 'Developer Tools & DevOps' },

  // { id: 'scheduling', name: 'Scheduling & Booking' },
  { id: 'marketing', name: 'Marketing & Media' },
  { id:'collaboration', name: 'Collaboration & Communication' },
  { id: 'analytics', name: 'Analytics & Finance' },
];

type CategoriesProps = {
  onCategoryChange?: (categoryId: string) => void;
};

export const Categories: React.FC<CategoriesProps> = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState('popular');

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (onCategoryChange) {
      onCategoryChange(categoryId);
    }
  };

  // Track scroll position and update active category
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-category-section]');
      
      // Find the section that is currently most visible in the viewport
      let currentSection = '';
      let maxVisibility = 0;
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the section is visible in the viewport
        const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
        const visibilityRatio = visibleHeight / rect.height;
        
        if (visibilityRatio > maxVisibility && visibilityRatio > 0.2) {
          maxVisibility = visibilityRatio;
          currentSection = section.getAttribute('data-category-section') || '';
        }
      });
      
      if (currentSection && currentSection !== activeCategory) {
        setActiveCategory(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeCategory]);

  return (
    <div className="border border-white/20 rounded-lg p-4">
      <h2 className="text-xl tracking-tight mb-6 ">Categories</h2>
      <div className="space-y-4 ">
        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            className={`py-2 text-sm cursor-pointer transition-all duration-200 ${
              activeCategory === category.id
                ? 'text-white border-l-4 border-white pl-4 font-medium'
                : 'text-gray-500 hover:text-gray-300 pl-4'
            }`}
            onClick={() => handleCategoryClick(category.id)}
          >
            {category.name}
          </div>
        ))}
      </div>
    </div>
  );
};