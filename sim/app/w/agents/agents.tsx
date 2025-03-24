"use client";

import { CopilotActionHandler } from "./components/CopilotActionHandler";
import { MCPConfigForm } from "./components/MCPConfigForm";
// import { Sidebar } from "./components/Sidebar";
import { useState, useEffect } from "react";
import { CustomChatUI } from "./components/CustomChatUI";
import { StoreIcon } from "lucide-react";
import { MarketplacePopup } from "./components/MarketplacePopup";

export default function Agents() {
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [isConfigVisible, setIsConfigVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [showMarketplace, setShowMarketplace] = useState(false);

  // Force dark mode and prevent body scrolling
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  const handleNavigation = (page: string) => {
    if (page === "home") {
      setIsChatOpen(true);
    } else if (page === "docs") {
      setCurrentPage("docs");
      setIsConfigVisible(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-background text-white flex relative">
      {/* Client component that sets up the Copilot action handler */}
      <CopilotActionHandler />

      {/* Main content area - Now for chat, not configs */}
      <div className="flex-1 p-4 md:p-8 lg:pl-8 lg:pr-[32vw] flex flex-col overflow-hidden relative">
        {/* Chat UI takes the main area */}
        <div className="w-full h-full max-w-5xl mx-auto overflow-hidden">
          <CustomChatUI
            instructions="You are a professional assistant named Echo, providing expert guidance on MCP server configuration and management. Be concise and helpful."
            labels={{
              title: "",
              initial: "How can I help you today?",
              placeholder: "Ask Sim a question...",
            }}
          />
        </div>
      </div>

      {/* Marketplace floating button in bottom-right corner */}
      <button
        onClick={() => setShowMarketplace(true)}
        className="fixed bottom-4 right-4 z-50 p-3 bg-zinc-900 text-white rounded-full shadow-xl border border-white/30 hover:bg-zinc-800 transition-colors group hover:scale-105 transform duration-200"
        aria-label="Open Marketplace"
      >
        <StoreIcon className="h-5 w-5 group-hover:animate-pulse" />
        <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">+</span>
      </button>

      {/* Mobile chat toggle button - Now toggles config panel instead */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-4 left-4 z-50 p-3 bg-background text-white rounded-full shadow-lg lg:hidden border border-white/20 hover:bg-white/10 transition-colors"
        aria-label="Toggle config"
      >
        {isChatOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        )}
      </button>

      {/* Server config panel - Now on the right side with smaller width */}
      <div
        className={`fixed inset-0 lg:right-0 lg:left-auto lg:w-[30vw] bg-background border-l border-white/10 shadow-md transition-transform duration-300 overflow-hidden ${
          isChatOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        <MCPConfigForm />
      </div>

      {/* Marketplace popup */}
      <MarketplacePopup isOpen={showMarketplace} onClose={() => setShowMarketplace(false)} />
    </div>
  );
}
