import { createClient } from 'next-sanity'

import { apiVersion, dataset, isSanityConfigured, projectId, useCdn } from '../env'

const rawClient = isSanityConfigured
  ? createClient({
      apiVersion,
      dataset,
      projectId,
      useCdn,
    })
  : null

export const client = {
  async fetch<T = any>(query: string, params?: Record<string, any>): Promise<T> {
    if (!rawClient) {
      return {} as T
    }
    try {
      return await rawClient.fetch<T>(query, params ?? {})
    } catch (error) {
      console.warn('Sanity fetch failed, using static fallbacks:', error)
      return {} as T
    }
  },
}
