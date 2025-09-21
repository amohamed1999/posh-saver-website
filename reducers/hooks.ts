import { useSelector, useStore } from 'react-redux'
import type { RootState, AppStore } from '.'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
// export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
// @ts-ignore
export const useAppStore = useStore.withTypes<AppStore>()
