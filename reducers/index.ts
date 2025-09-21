import { Store, configureStore } from '@reduxjs/toolkit'
import api from '../apis'
// import rtkQueryErrorLogger from "apis/middlewares/errorMiddleware";
import appReducer from './appReducer'
import authReducer from './authReducer'

export const makeStore: () => Store = () => {
  return configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
      auth: authReducer,
      app: appReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(api.middleware),
    // .concat(rtkQueryErrorLogger),
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['getState']
export default makeStore
