import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export interface HttpRequestConfig {
  url: string
  method: HttpMethod
  headers?: Record<string, string>
  params?: Record<string, unknown>
  data?: unknown
  baseURL?: string
  timeout?: number
}

export interface HttpResponse<T> {
  data: T
  status: number
  statusText: string
  headers: Record<string, string>
}

export type RequestInterceptor = (
  config: HttpRequestConfig
) => HttpRequestConfig | Promise<HttpRequestConfig>

export type ResponseInterceptor = (
  response: HttpResponse<unknown>
) => HttpResponse<unknown> | Promise<HttpResponse<unknown>>

export type ErrorHandler = (error: unknown) => void | Promise<void>

export interface HttpClient {
  get<T>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>
  post<T, D = unknown>(
    url: string,
    data?: D,
    config?: Partial<HttpRequestConfig>
  ): Promise<HttpResponse<T>>
  put<T, D = unknown>(
    url: string,
    data?: D,
    config?: Partial<HttpRequestConfig>
  ): Promise<HttpResponse<T>>
  delete<T>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>>
  patch<T, D = unknown>(
    url: string,
    data?: D,
    config?: Partial<HttpRequestConfig>
  ): Promise<HttpResponse<T>>
  request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>>
}

export class AxiosHttpClient implements HttpClient {
  private instance: AxiosInstance
  private errorHandler: ErrorHandler

  constructor(config?: Partial<HttpRequestConfig>, errorHandler?: ErrorHandler) {
    this.instance = axios.create({
      baseURL: config?.baseURL,
      timeout: config?.timeout,
      headers: config?.headers,
    })

    // 기본 error handler 등록
    this.errorHandler =
      errorHandler ||
      ((error: unknown) => {
        // 기본 에러 처리 로직
        console.error('HTTP Error:', error)
      })

    // 요청 인터셉터 등록
    this.instance.interceptors.request.use(
      (config) => {
        // 요청 전 처리 로직 (e.g. 인증 토큰 추가)
        return config
      },
      async (error) => {
        return Promise.reject(error)
      }
    )

    // 에러 인터셉터 등록
    this.instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        await this.errorHandler(error)
        return Promise.reject(error)
      }
    )
  }

  private convertAxiosResponse<T>(axiosResponse: AxiosResponse<T>): HttpResponse<T> {
    return {
      data: axiosResponse.data,
      status: axiosResponse.status,
      statusText: axiosResponse.statusText,
      headers: axiosResponse.headers as Record<string, string>,
    }
  }

  private convertToAxiosConfig(config: Partial<HttpRequestConfig>): AxiosRequestConfig {
    return {
      url: config.url,
      method: config.method,
      headers: config.headers,
      params: config.params,
      data: config.data,
      baseURL: config.baseURL,
      timeout: config.timeout,
    }
  }

  async get<T>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    return this.request<T>({
      url,
      method: 'GET',
      ...config,
    })
  }

  async post<T, D = unknown>(
    url: string,
    data?: D,
    config?: Partial<HttpRequestConfig>
  ): Promise<HttpResponse<T>> {
    return this.request<T>({
      url,
      method: 'POST',
      data,
      ...config,
    })
  }

  async put<T, D = unknown>(
    url: string,
    data?: D,
    config?: Partial<HttpRequestConfig>
  ): Promise<HttpResponse<T>> {
    return this.request<T>({
      url,
      method: 'PUT',
      data,
      ...config,
    })
  }

  async delete<T>(url: string, config?: Partial<HttpRequestConfig>): Promise<HttpResponse<T>> {
    return this.request<T>({
      url,
      method: 'DELETE',
      ...config,
    })
  }

  async patch<T, D = unknown>(
    url: string,
    data?: D,
    config?: Partial<HttpRequestConfig>
  ): Promise<HttpResponse<T>> {
    return this.request<T>({
      url,
      method: 'PATCH',
      data,
      ...config,
    })
  }

  async request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
    const axiosConfig = this.convertToAxiosConfig(config)
    const response = await this.instance.request<T>(axiosConfig)
    return this.convertAxiosResponse(response)
  }
}

export const httpClient = new AxiosHttpClient({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://frontend.assignment.getliner.com',
})
