export interface Conversation {
  id: number
  unread_count: number
  name: string
  created_at: string
  customer: number
  agents: { name: string; id: number }[]
  customer_phone?: string
  membership_name?: string
  last_read_message: number | null
  is_mentioned?: boolean | null
  mentioned_messages?: number[]
}

export interface ChatMessage {
  id?: number
  action_type?: 'add' | 'indicator' | 'edit' | 'delete'
  replying_to?: number | ChatMessage
  user_name?: string
  picture?: string
  file?: string
  pictures?: string[]
  files?: string[]
  text?: string
  created_at?: string
  user?: number
  chat: number
  isUnread?: boolean
  mentions?: { name: string; user: number; position_indexes: string[] }[]
  reactions_count?: number
  top_reacts?: string[]
  my_react?: string | null
}

export interface MessageReact {
  id: number
  name: string
  react: string
  message: number
}
