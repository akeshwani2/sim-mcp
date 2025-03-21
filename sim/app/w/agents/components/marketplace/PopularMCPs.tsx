"use client";

import React from 'react';
import { MCPCard } from './MCPCard';
import { POPULAR_MCPS } from './mcp-data';
import { Star } from 'lucide-react';

export const PopularMCPs = () => {
  return (
    <div id="popular-section" className="bg-background rounded-sm p-1">
      <div className="flex items-center mb-2 gap-2">
      <div className="border border-white/40 rounded-lg p-2 bg-gray-900">

        <Star className='w-5 h-5'/>
        </div>
        <h2 className="text-lg font-medium tracking-tight text-white">Popular</h2>
      </div>
      <p className="text-xs text-gray-400 mb-5 tracking-tight">Most used tools and integrations</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {POPULAR_MCPS.map((mcp) => (
          <MCPCard
            key={mcp.id}
            id={mcp.id}
            name={mcp.name}
            icon={mcp.icon}
            description={mcp.description}
            link={mcp.link}
          />
        ))}
      </div>
    </div>
  );
}; 