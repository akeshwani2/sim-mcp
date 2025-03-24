"use client";

import React, { useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import Link from 'next/link';

export interface MCPProps {
  id: string;
  name: string;
  icon: string;
  description: string;
  link: string;
}

export const MCPCard: React.FC<MCPProps> = ({
  id,
  name,
  icon,
  description,
  link,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="relative bg-zinc-900/50 border border-zinc-800 rounded-lg overflow-hidden hover:border-purple-500/30 transition-all hover:shadow-md hover:scale-105 transform duration-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-4 cursor-pointer h-full flex flex-col">
        <div className="flex items-center mb-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative w-8 h-8 bg-white/5 rounded-md flex items-center justify-center border border-zinc-700">
              <img
                src={icon}
                alt={`${name} icon`}
                className="rounded-sm object-contain w-5 h-5"
              />
            </div>
            <h3 className="text-sm font-medium text-white">{name}</h3>
          </div>
        </div>
        
        <p className="text-xs text-gray-400 mb-4 line-clamp-2 flex-1">{description}</p>
        
        <div className="flex justify-between items-center mt-auto">
          <Link 
            href={link}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-white bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-md transition-colors border border-zinc-700"
          >
            <Plus size={14} className="mr-1" /> Add Server
          </Link>
          
          <Link 
            href={link}
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-white transition-colors"
          >
            <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};