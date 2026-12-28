'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'
import { isSanityConfigured } from '../../../sanity/env'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6 text-center">
        <div className="max-w-md space-y-3">
          <h1 className="text-xl font-bold uppercase tracking-wider">Sanity Studio Not Configured</h1>
          <p className="text-sm text-slate-400">
            Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in your environment variables to access Sanity Studio.
          </p>
        </div>
      </div>
    )
  }

  return <NextStudio config={config} />
}
