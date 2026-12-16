const DEFAULT_API_BASE_URL = 'https://diggersworldback-rkrava.vercel.app'

const withoutTrailingSlash = (value: string): string => value.replace(/\/+$/, '')

export const environment = Object.freeze({
  apiBaseUrl: withoutTrailingSlash(
    process.env.REACT_APP_API_BASE_URL || DEFAULT_API_BASE_URL
  )
})
