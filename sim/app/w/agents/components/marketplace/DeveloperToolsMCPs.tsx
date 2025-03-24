"use client";

import React from 'react';
import { MCPCard } from './MCPCard';
import { DEVELOPER_TOOLS_MCPS } from './mcp-data';

export const DeveloperToolsMCPs = () => {
  return (
    <div className="bg-black/80 rounded-md">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEVELOPER_TOOLS_MCPS.map((mcp) => (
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
