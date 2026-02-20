# About this project

In this project I implemented a image upload widget in React, with image compression, cancel and retry upload.

There are two main folders: [backend](./backend) and [frontend](./frontend). Each one has its own README file with instructions to run each project. You must run both projects to test the entire app.

I used Cloudflare R2 Storage, which has a generous free tier.

**Stack**

- Node.js
- Fastify (API routes)
- AWS SDK (to create presigned URLs)
- React
- Vite
- TailwindCSS
