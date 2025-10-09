import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: { 
    projectId: 'a7fohfxb', // ← your actual projectId
    dataset: 'production',  // ← your actual dataset
  },
  deployment: {
    appId: 'cq9veya38yniwln8jnjn9rvp'
    }
})
