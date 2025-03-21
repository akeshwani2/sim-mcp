"use client";

import { useState, useRef, useEffect } from "react";
import { useCopilotChat, UseCopilotChatOptions } from "@copilotkit/react-core";
import { Role, TextMessage } from "@copilotkit/runtime-client-gql";
import { ArrowUp, StopCircle, RefreshCw } from "lucide-react";
import { Markdown } from "@copilotkit/react-ui";
import { ToolCallRenderer } from "./ToolCallRenderer";
// Import the tools registry
import { tools } from "@/app/tools";


// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ChatMessage = any;

interface CustomChatUIProps {
  instructions: string;
  labels?: {
    title: string;
    initial: string;
    placeholder: string;
  };
}

// Helper function to convert tool names to display-friendly format
const getDisplayName = (name: string): string => {
  if (!name) return "Unknown Tool";
  
  // Map specific tool names to friendly display names
  const nameMap: Record<string, string> = {
    'GMAIL_FETCH_EMAILS': 'Using Gmail Tool',
    'GMAIL_CHECK_ACTIVE_CONNECTION': 'Checking Gmail Connection',
    'GMAIL_GET_REQUIRED_PARAMETERS': 'Getting Gmail Setup',
    'GMAIL_INITIATE_CONNECTION': 'Initiating Gmail Auth',
    // Add more mappings as needed
  };
  
  return nameMap[name] || name
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export function CustomChatUI({
  instructions,
  labels = {
    title: "Echo",
    initial: "Need any help?",
    placeholder: "Ask a question...",
  },
}: CustomChatUIProps) {
  const {
    visibleMessages,
    appendMessage,
    setMessages,
    deleteMessage,
    reloadMessages,
    stopGeneration,
    isLoading,
  } = useCopilotChat({
    systemPrompt: instructions,
  } as UseCopilotChatOptions);

  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleMessages]);

  // Initialize tools on component mount
// Initialize tools on component mount
// Initialize tools on component mount
useEffect(() => {
  // This will force the agent to be aware of all available tools
  const availableTools = Object.keys(tools);
  console.log("Initializing available tools:", availableTools);
  
  // Send an initial system message that lists available tools
  if (availableTools.length > 0) {
    const toolNames = availableTools.map(id => tools[id].name).join(", ");
    
    // Create a system message to inform the agent about available tools
    const systemMessage = new TextMessage({
      content: `Available tools initialized: ${toolNames}. You can use these tools to help the user.`,
      role: Role.System,
      id: "tool-initialization",
    });
    
    // Add the hidden property after creation to bypass type checking
    (systemMessage as any).metadata = { hidden: true };
    
    // Add the system message to make the agent aware of tools
    appendMessage(systemMessage);
  }
}, [appendMessage]);

  const sendMessage = () => {
    if (inputValue.trim() && !isLoading) {
      appendMessage(
        new TextMessage({ content: inputValue.trim(), role: Role.User })
      );
      setInputValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!e.shiftKey) {
        sendMessage();
      }
    }
  };

  const autoResizeTextarea = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
  };

  // Render different types of messages
  const renderMessage = (message: ChatMessage) => {
    // Skip rendering for empty messages or certain message types
    if (!message || message.__typename === "AgentStateMessage") {
      return null;
    }

    // Check if message is a user message
    if (message.role === Role.User) {
      return <div className="whitespace-pre-wrap">{message.content}</div>;
    }

    // Check if it's a tool call message
    const isToolCall = 
      message.__typename === "ActionExecutionMessage" || 
      (typeof message.id === 'string' && message.id.includes('call_')) ||
      message.__typename === "ResultMessage" || 
      (typeof message.id === 'string' && message.id.includes('result_')) ||
      message.toolCalls || 
      (message.name && message.args && message.status);

    if (isToolCall) {
      if (message.__typename === "ActionExecutionMessage" || 
          (typeof message.id === 'string' && message.id.includes('call_'))) {
        return (
          <ToolCallRenderer
            name={getDisplayName(message.name) || "Unknown Tool"}
            args={message.arguments || {}}
            status="running"
            result={null}
          />
        );
      }

      if (message.__typename === "ResultMessage" || 
          (typeof message.id === 'string' && message.id.includes('result_'))) {
        return (
          <ToolCallRenderer
            name={getDisplayName(message.actionName) || "Unknown Tool"}
            args={message.args || {}}
            status={message.result && message.result.error ? "error" : "success"}
            result={message.result || {}}
          />
        );
      }
      
      if (message.toolCalls && message.toolCalls.length > 0) {
        return (
          <div className="space-y-2">
            {message.toolCalls.map((toolCall: any, index: number) => (
              <ToolCallRenderer
                key={index}
                name={getDisplayName(toolCall.name) || "Unknown Tool"}
                args={toolCall.args || {}}
                status={toolCall.status || "unknown"}
                result={toolCall.result}
              />
            ))}
          </div>
        );
      }
      
      if (message.name && message.args && message.status) {
        return (
          <ToolCallRenderer
            name={getDisplayName(message.name)}
            args={message.args}
            status={message.status}
            result={message.result}
          />
        );
      }
    }

    // Default for assistant text messages
    return message.content ? <Markdown content={message.content} /> : null;
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-background">
      {/* Header */}
      <div className="flex items-center justify-between  px-4 py-3 dark:border-zinc-800">
        <h2 className="text-base font-medium text-zinc-800 dark:text-zinc-200">{labels.title}</h2>
        <button
          onClick={reloadMessages}
          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          aria-label="Reload conversation"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {visibleMessages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">{labels.initial}</p>
          </div>
        ) : (
          // In the Messages section where you map through visibleMessages
          <div className="space-y-4">
            {visibleMessages
            // Filter out hidden messages
            .filter((message: ChatMessage) => {
              return !message.metadata?.hidden && 
                     message.id !== "tool-initialization" && 
                     !(message.content && message.content.includes("Available tools initialized:"));
            })
            .map((message) => {
            const msg = message as ChatMessage;
              const isToolCall = 
                msg.__typename === "ActionExecutionMessage" || 
                (typeof msg.id === 'string' && msg.id.includes('call_')) ||
                msg.__typename === "ResultMessage" || 
                (typeof msg.id === 'string' && msg.id.includes('result_')) ||
                msg.toolCalls || 
                (msg.name && msg.args && msg.status);
              
              if (isToolCall && msg.role !== Role.User) {
                return (
                  <div key={msg.id} className="w-full">
                    {renderMessage(msg)}
                  </div>
                );
              }
              
              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === Role.User ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 ${
                      msg.role === Role.User
                        ? "bg-blue-50 text-zinc-800 dark:bg-blue-900/30 dark:text-zinc-200"
                        : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    }`}
                  >
                    {renderMessage(msg)}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-lg bg-zinc-100 px-4 py-3 dark:bg-zinc-800">
                  <div className="flex items-center space-x-1">
                    <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400 dark:bg-zinc-500"></div>
                    <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400 dark:bg-zinc-500" style={{ animationDelay: "0.2s" }}></div>
                    <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400 dark:bg-zinc-500" style={{ animationDelay: "0.4s" }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className=" bg-white px-4 dark:border-zinc-800 dark:bg-background">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2"
        >
          <textarea
            ref={inputRef}
            value={inputValue}
            onChange={autoResizeTextarea}
            onKeyDown={handleKeyDown}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain');
              const sanitizedText = text.replace(/[\r\n]+/g, ' ');
              const newValue = inputValue.substring(0, e.currentTarget.selectionStart) + 
                              sanitizedText + 
                              inputValue.substring(e.currentTarget.selectionEnd);
              setInputValue(newValue);
            }}
            placeholder={labels.placeholder}
            className="flex-1 resize-none overflow-x-auto rounded-md border border-zinc-200 bg-background px-3 py-2 text-sm text-zinc-800 outline-none focus:border-blue-500 focus:ring-0.5 focus:ring-white dark:border-zinc-700 dark:bg-background dark:text-zinc-200 dark:focus:border-white/50 dark:focus:ring-white"
            style={{
              height: "40px",
              minHeight: "40px",
              maxHeight: "40px",
              whiteSpace: "nowrap",
              overflowY: "hidden",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            disabled={isLoading}
          />
          {isLoading ? (
            <button
              type="button"
              onClick={stopGeneration}
              className="flex h-10 w-10 items-center justify-center rounded-md bg-red-50 text-red-600 transition-colors hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
              aria-label="Stop generation"
            >
              <StopCircle className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100 disabled:opacity-50 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50"
              aria-label="Send message"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default CustomChatUI;
