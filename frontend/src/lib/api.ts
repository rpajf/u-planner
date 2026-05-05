import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'

type StoredUser = {
  token?: string
  accessToken?: string
  refreshToken?: string
  tokenExpiresAt?: string | number
  expiresAt?: string | number
}

type TokenRefreshResponse = {
  token?: string
  accessToken?: string
  refreshToken?: string
  tokenExpiresAt?: string | number
  expiresAt?: string | number
  user?: StoredUser
}

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}

type RequestConfig = Omit<
  AxiosRequestConfig,
  'url' | 'method' | 'data' | 'params'
>

const AUTH_USER_KEY = 'user'
const LEGACY_TOKEN_KEY = 'token'
const TOKEN_REFRESH_WINDOW_MS = 60_000

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
})

let refreshPromise: Promise<string | null> | null = null

axiosInstance.interceptors.request.use(async (config) => {
  const token = await getTokenForRequest()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true

      const token = await forceRefreshToken()

      if (token) {
        originalRequest.headers.Authorization = `Bearer ${token}`
        return axiosInstance(originalRequest)
      }

      clearAuthAndRedirect()
    }

    return Promise.reject(getApiError(error))
  }
)

export const api = {
  get: <T = unknown>(
    url: string,
    params?: Record<string, unknown>,
    config?: RequestConfig
  ): Promise<T> => axiosInstance.get(url, { ...config, params }),

  post: <T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig
  ): Promise<T> => axiosInstance.post(url, data, config),

  put: <T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig
  ): Promise<T> => axiosInstance.put(url, data, config),

  patch: <T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig
  ): Promise<T> => axiosInstance.patch(url, data, config),

  delete: <T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: RequestConfig
  ): Promise<T> => axiosInstance.delete(url, { ...config, data }),
}

export { axiosInstance }

async function getTokenForRequest() {
  const user = getStoredUser()

  if (!user) {
    return localStorage.getItem(LEGACY_TOKEN_KEY)
  }

  if (shouldRefreshToken(user)) {
    const refreshedToken = await refreshTokenOnce()
    if (refreshedToken) return refreshedToken
  }

  return getAccessToken(user)
}

async function forceRefreshToken() {
  return refreshTokenOnce()
}

function refreshTokenOnce() {
  refreshPromise ??= refreshToken().finally(() => {
    refreshPromise = null
  })

  return refreshPromise
}

async function refreshToken() {
  const user = getStoredUser()

  if (!user?.refreshToken) return null

  try {
    const response = await axios.post<TokenRefreshResponse>(
      '/auth/refresh',
      { refreshToken: user.refreshToken },
      {
        baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
        headers: { 'Content-Type': 'application/json' },
      }
    )

    const nextUser = mergeUser(user, response.data)
    saveStoredUser(nextUser)

    return getAccessToken(nextUser)
  } catch {
    return null
  }
}

function getStoredUser() {
  const rawUser = localStorage.getItem(AUTH_USER_KEY)

  if (!rawUser) return null

  try {
    return JSON.parse(rawUser) as StoredUser
  } catch {
    localStorage.removeItem(AUTH_USER_KEY)
    return null
  }
}

function saveStoredUser(user: StoredUser) {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))

  const token = getAccessToken(user)
  if (token) localStorage.setItem(LEGACY_TOKEN_KEY, token)
}

function getAccessToken(user: StoredUser) {
  return user.accessToken ?? user.token ?? null
}

function shouldRefreshToken(user: StoredUser) {
  if (!user.refreshToken) return false

  const expiresAt = user.tokenExpiresAt ?? user.expiresAt
  if (!expiresAt) return false

  const expiresAtMs =
    typeof expiresAt === 'number' ? expiresAt : Date.parse(expiresAt)

  if (Number.isNaN(expiresAtMs)) return false

  return expiresAtMs - Date.now() <= TOKEN_REFRESH_WINDOW_MS
}

function mergeUser(user: StoredUser, response: TokenRefreshResponse): StoredUser {
  const nextUser = response.user ?? response

  return {
    ...user,
    ...nextUser,
    token: nextUser.token ?? nextUser.accessToken ?? user.token,
    accessToken: nextUser.accessToken ?? nextUser.token ?? user.accessToken,
    refreshToken: nextUser.refreshToken ?? user.refreshToken,
    tokenExpiresAt: nextUser.tokenExpiresAt ?? nextUser.expiresAt ?? user.tokenExpiresAt,
    expiresAt: nextUser.expiresAt ?? nextUser.tokenExpiresAt ?? user.expiresAt,
  }
}

function clearAuthAndRedirect() {
  localStorage.removeItem(AUTH_USER_KEY)
  localStorage.removeItem(LEGACY_TOKEN_KEY)

  if (window.location.pathname !== '/login') {
    window.location.assign('/login')
  }
}

function getApiError(error: AxiosError) {
  const data = error.response?.data

  if (data && typeof data === 'object' && 'message' in data) {
    const message = data.message
    if (typeof message === 'string') return new Error(message)
  }

  if (data && typeof data === 'object' && 'error' in data) {
    const message = data.error
    if (typeof message === 'string') return new Error(message)
  }

  return new Error(error.message || 'Unknown API error')
}
