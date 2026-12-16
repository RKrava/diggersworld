import axios from 'axios'

import { environment } from '../config/environment'

export const httpClient = axios.create({
  baseURL: environment.apiBaseUrl,
  headers: {
    Accept: 'application/json'
  },
  timeout: 15_000
})
