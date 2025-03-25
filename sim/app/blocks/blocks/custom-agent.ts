import { UserCircle2 } from 'lucide-react'
import { BlockConfig, BlockIcon } from '../types'
import { ToolResponse } from '@/tools/types'

interface CustomAgentResponse extends ToolResponse {
  output: {
    content: string
    model: string
    tokens?: {
      prompt?: number
      completion?: number
      total?: number
    }
    toolCalls?: {
      list: Array<{
        name: string
        arguments: Record<string, any>
      }>
      count: number
    }
  }
}

// Helper function to get agents from localStorage
const getAgentsFromStorage = (): { id: string; name: string; serverIds: string[] }[] => {
  if (typeof window === 'undefined') return []
  
  try {
    const agentsJson = window.localStorage.getItem('sim-agents')
    if (!agentsJson) return []
    
    const agents = JSON.parse(agentsJson)
    return agents.map((agent: any) => ({
      id: agent.id,
      name: agent.name,
      serverIds: agent.serverIds || []
    }))
  } catch (error) {
    console.error('Error reading agents from localStorage:', error)
    return []
  }
}

export const CustomAgentBlock: BlockConfig<CustomAgentResponse> = {
  type: 'custom_agent',
  name: 'Custom Agent',
  description: 'Use your custom agent',
  longDescription:
    'Use a custom agent that you have created with access to specific MCP servers.',
  category: 'blocks',
  bgColor: '#7F2FFF',
  icon: UserCircle2 as unknown as BlockIcon,
  subBlocks: [
    {
      id: 'agentId',
      title: 'Agent',
      type: 'dropdown',
      layout: 'full',
      options: [{ label: 'Loading agents...', id: 'loading' }],
      // @ts-ignore - Add a custom property for dynamic loading
      optionsGetter: () => {
        const agents = getAgentsFromStorage()
        if (agents.length === 0) {
          return [{ id: 'none', label: 'No agents available' }]
        }
        return agents.map(agent => ({
          id: agent.id,
          label: agent.name
        }))
      },
    },
    {
      id: 'context',
      title: 'User Prompt',
      type: 'short-input',
      layout: 'full',
      placeholder: 'Enter context or user message...',
    },
  ],
  tools: {
    access: [
      'openai_chat',
      'anthropic_chat',
      'google_chat',
      'gmail_tool',
      'gmail_read',
      'gmail_search',
      'gmail_send',
      'gmail_thread',
      'gmail_draft',
      'gmail_label',
      'hackernews_tool',
      'calendar_tool',
      'slack_tool',
      'github_tool',
      'notion_tool'
    ],
    config: {
      tool: (params: Record<string, any>) => {
        if (!params.agentId) return 'openai_chat';
        
        // Find the agent's servers to determine which tools to enable
        const agents = getAgentsFromStorage();
        const agent = agents.find(a => a.id === params.agentId);
        
        if (agent?.serverIds.includes('gmail')) {
          // If the agent has Gmail access, provide Gmail-specific tools
          return params.context?.toLowerCase().includes('email') ? 'gmail_tool' : 'openai_chat';
        }
        
        // Default fallback
        return 'openai_chat';
      },
      params: (params: Record<string, any>) => {
        // Pass necessary parameters to the selected tool
        return {
          message: params.context,
          model: 'gpt-4-turbo'  // Use a capable model that can handle complex instructions
        };
      }
    },
  },
  inputs: {
    agentId: { type: 'string', required: true },
    context: { type: 'string', required: false },
  },
  outputs: {
    response: {
      type: {
        content: 'string',
        model: 'string',
        tokens: 'any',
        toolCalls: 'any',
      },
    },
  },
} 