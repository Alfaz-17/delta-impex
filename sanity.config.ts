import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { apiVersion, dataset, projectId } from './sanity/env'
import { schema } from './sanity/schema'

export default defineConfig({
  basePath: '/studio',
  projectId: projectId || 'placeholder',
  dataset,
  schema,
  plugins: [
    structureTool(),
  ],
})
