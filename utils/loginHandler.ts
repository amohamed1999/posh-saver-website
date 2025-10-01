import api from '../apis'
import { makeStore } from './../reducers'
import { login } from './../reducers/authReducer'

export default function loginHandler({
  token = '',
  refreshToken = '',
  withoutResetCache = false,
} = {}) {
  if (token) localStorage.setItem('token', token)
  if (refreshToken) localStorage.setItem('refreshToken', refreshToken)
  if (!withoutResetCache) makeStore().dispatch(api.util.resetApiState())
  makeStore().dispatch(login(token))
}
