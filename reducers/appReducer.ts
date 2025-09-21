import { createSlice, PayloadAction } from '@reduxjs/toolkit'
type ChatQueueStatusType = 'idle' | 'inqueue' | 'fulfilled'

interface IAppState {
  isLoading: boolean
  deviceId: string | null
  currency: string
  membershipId: number | null
  invitationCode: string | null
  chatQueueStatus: ChatQueueStatusType
}

const initialState: IAppState = {
  isLoading: false,
  deviceId: null,
  currency: 'GBP',
  membershipId: null,
  invitationCode: '',
  chatQueueStatus: 'idle',
}

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    showLoader: (state) => ({
      ...state,
      isLoading: true,
    }),
    hideLoader: (state) => ({
      ...state,
      isLoading: false,
    }),
    setDeviceId: (state, action: PayloadAction<string>) => ({
      ...state,
      deviceId: action.payload,
    }),
    setCurrency: (state, action: PayloadAction<string>) => ({
      ...state,
      currency: action.payload,
    }),
    setMembershipId: (state, action: PayloadAction<number>) => ({
      ...state,
      membershipId: action.payload,
    }),
    setInvitationCode: (state, action: PayloadAction<string>) => ({
      ...state,
      invitationCode: action.payload,
    }),
    setChatQueueStatus: (
      state,
      action: PayloadAction<ChatQueueStatusType>
    ) => ({
      ...state,
      chatQueueStatus: action.payload,
    }),
  },
})

// Action creators are generated for each case reducer function
export const {
  showLoader,
  hideLoader,
  setDeviceId,
  setCurrency,
  setMembershipId,
  setInvitationCode,
  setChatQueueStatus,
} = appSlice.actions

export default appSlice.reducer
