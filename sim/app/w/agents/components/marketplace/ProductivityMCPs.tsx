"use client";

import React from 'react';
import { MCPCard } from './MCPCard';
import { PRODUCTIVITY_MCPS } from './mcp-data';
import { ChartNoAxesCombined } from 'lucide-react';

export const ProductivityMCPs = () => {
  return (
    <div id="productivity-section" className="bg-background rounded-sm p-1">
      <div className="flex items-center mb-2 gap-2">
      <div className="border border-white/40 rounded-lg p-2 bg-gray-900">

      <ChartNoAxesCombined className='w-5 h-5'/>
      </div>

        <h2 className="text-lg font-medium tracking-tight text-white">Productivity</h2>
      </div>
      <p className="text-xs text-gray-400 mb-5 tracking-tight">Tools to improve workflow and efficiency</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PRODUCTIVITY_MCPS.map((mcp) => (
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