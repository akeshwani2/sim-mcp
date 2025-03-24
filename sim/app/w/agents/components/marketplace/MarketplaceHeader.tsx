"use client";

import React, { useState } from 'react';
import { Search } from 'lucide-react';

export const MarketplaceHeader = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="w-full space-y-4">
      <div className="max-w-2xl">
        <p className="text-sm text-gray-400 mb-4">
          Browse and connect to MCP servers to enhance your agent's capabilities. These servers provide various integrations and functionalities.
        </p>
      </div>
      
      <div className="relative w-full max-w-xl">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-gray-500" />
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full p-2 pl-10 text-sm border border-gray-800 rounded-md bg-zinc-900 focus:border-white/40 focus:outline-none transition-all"
            placeholder="Search for MCP servers"
          />
        </div>
      </div>
    </div>
  );
};