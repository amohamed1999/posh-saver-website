import api from '..'
import infintyPaginationMergeHandler from '../../utils/infintyPaginationMergeHandler'
import { ChatMessage, Conversation, MessageReact } from '../types/chat'
import { PaginatedResponse } from '../types/general'

export const chatApi = api.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.query<
      PaginatedResponse<Conversation>,
      { page: number }
    >({
      query: (params) => ({
        url: '/chat/?page_size=10',
        params: { ...params },
      }),
      serializeQueryArgs: ({
        endpointName,
        queryArgs,
      }: {
        endpointName: string
        queryArgs: any
      }) => {
        let result = endpointName

        Object.keys(queryArgs || {}).forEach((key) => {
          if (key === 'page' || key === 'socket') return
          result = `${result}-(${key}=${queryArgs[key]})`
        })

        return result
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page
      },
      merge: infintyPaginationMergeHandler,
    }),

    // this endpoint initialized from customers side only until now
    initConversation: build.mutation<{ id: number }, void>({
      query: () => ({
        url: '/chat/',
        method: 'POST',
      }),
    }),

    sendMessage: build.mutation<void, FormData>({
      query: (body) => ({
        url: '/chat/send_message/',
        method: 'POST',
        body,
      }),
    }),

    getConversationMessages: build.query<
      PaginatedResponse<ChatMessage>,
      { id: number | null; page: number }
    >({
      query: (params) => ({
        url: `/chat/${params.id}/chat_messages/?page_size=200`,
        params: { page: params.page },
      }),
      serializeQueryArgs: ({
        endpointName,
        queryArgs,
      }: {
        endpointName: string
        queryArgs: any
      }) => {
        let result = endpointName

        Object.keys(queryArgs || {}).forEach((key) => {
          if (key === 'page') return
          result = `${result}-(${key}=${queryArgs[key]})`
        })

        return result
      },
      forceRefetch({ currentArg, previousArg }) {
        return (
          currentArg?.page !== previousArg?.page ||
          currentArg?.id !== previousArg?.id
        )
      },
      merge: infintyPaginationMergeHandler,
    }),
    getReacts: build.query<MessageReact[], number>({
      query: (messageID) => ({
        url: '/message-react/',
        params: { message: messageID },
      }),
    }),
    toggleReact: build.mutation<void, { react: string; message: number }>({
      query: (body) => ({
        url: '/message-react/',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const {
  useLazyGetConversationsQuery,
  useToggleReactMutation,
  useLazyGetReactsQuery,
  useGetConversationsQuery,
  useInitConversationMutation,
  useSendMessageMutation,
  useGetConversationMessagesQuery,
  useLazyGetConversationMessagesQuery,
} = chatApi
