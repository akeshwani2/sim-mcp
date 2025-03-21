'use client'

import React from 'react'
import { Wrench } from 'lucide-react'
import { DEVELOPER_TOOLS_MCPS } from './mcp-data'
import { MCPCard } from './MCPCard'

export const DeveloperToolsMCPs: React.FC = () => {
  return (
    <div id="developer-tools-section" className="bg-background rounded-sm p-1">
      <div className="flex items-center mb-2 gap-2">
      <div className="border border-white/40 rounded-lg p-2 bg-gray-900">
          <Wrench className="w-5 h-5" />
        </div>

        <h2 className="text-lg font-medium tracking-tight text-white">Developer Tools & DevOps</h2>
      </div>
      <p className="text-xs text-gray-400 mb-5 tracking-tight">
        Developer and DevOps tools and integrations
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
  )
}
