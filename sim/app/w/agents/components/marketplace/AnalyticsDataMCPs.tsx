'use client'

import React from 'react'
import { ChartNoAxesColumn, Star } from 'lucide-react'
import { ANALYTICS_DATA_MCPS } from './mcp-data'
import { MCPCard } from './MCPCard'

export const AnalyticsDataMCPs: React.FC = () => {
  return (
    <div id="analytics-data-section" className="bg-background rounded-sm p-1">
      <div className="flex items-center mb-2 gap-2">
        <div className="border border-white/40 rounded-lg p-2 bg-gray-900">
          <ChartNoAxesColumn className="w-5 h-5" />
        </div>
        <h2 className="text-lg font-medium tracking-tight text-white">Analytics & Finance</h2>
      </div>
      <p className="text-xs text-gray-400 mb-5 tracking-tight">
        Data analytics, business intelligence, and finance tools
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ANALYTICS_DATA_MCPS.map((mcp) => (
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
