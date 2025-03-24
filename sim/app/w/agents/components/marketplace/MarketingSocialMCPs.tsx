"use client";

import React from 'react';
import { MCPCard } from './MCPCard';
import { MARKETING_SOCIAL_MCPS } from './mcp-data';

export const MarketingSocialMCPs = () => {
  return (
    <div className="bg-black/80 rounded-md">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MARKETING_SOCIAL_MCPS.map((mcp) => (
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