import { useCallback, useState } from 'react'

export type RequestError = {
  message: string
  cause?: unknown
}

type UseRequestOptions<TData> = {
  onSuccess?: (data: TData) => void
  onError?: (error: RequestError) => void
  mapError?: (error: unknown) => RequestError
}

type UseRequestResult<TData> = {
  data: TData | null
  loading: boolean
  error: RequestError | null
  reset: () => void
}

export function useRequest<TArgs extends unknown[], TData>(
  requestFn: (...args: TArgs) => Promise<TData>,
  options?: UseRequestOptions<TData>
): [(...args: TArgs) => Promise<TData>, UseRequestResult<TData>] {
  const [data, setData] = useState<TData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<RequestError | null>(null)

  const onSuccess = options?.onSuccess
  const onError = options?.onError
  const mapError = options?.mapError

  const reset = useCallback(() => {
    setError(null)
  }, [])

  const handler = useCallback(
    async (...args: TArgs): Promise<TData> => {
      setLoading(true)
      setError(null)

      try {
        const result = await requestFn(...args)
        setData(result)
        onSuccess?.(result)
        return result
      } catch (err) {
        const normalizedError = mapError
          ? mapError(err)
          : normalizeRequestError(err)

        setError(normalizedError)
        onError?.(normalizedError)
        throw Object.assign(new Error(normalizedError.message), {
          cause: normalizedError.cause,
        })
      } finally {
        setLoading(false)
      }
    },
    [requestFn, onSuccess, onError, mapError]
  )

  return [handler, { data, loading, error, reset }]
}

function normalizeRequestError(error: unknown): RequestError {
  if (error instanceof Error) {
    return { message: error.message, cause: error }
  }

  if (isObject(error)) {
    if (typeof error.message === 'string') {
      return { message: error.message, cause: error }
    }

    if (typeof error.mensagem === 'string') {
      return { message: error.mensagem, cause: error }
    }
  }

  return { message: 'Error ao processar a requisicao', cause: error }
}

function isObject(
  value: unknown
): value is { message?: unknown; mensagem?: unknown } {
  return typeof value === 'object' && value !== null
}
