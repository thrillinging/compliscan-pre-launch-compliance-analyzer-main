import { ApiResponse } from "../../shared/types"
/**
 * 通用 API 请求封装函数
 */
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { 
    headers: { 'Content-Type': 'application/json' }, 
    ...init 
  })
  const json = (await res.json()) as ApiResponse<T>
  if (!res.ok || !json.success || json.data === undefined) {
    throw new Error(json.error || '请求失败，请稍后重试')
  }
  return json.data
}