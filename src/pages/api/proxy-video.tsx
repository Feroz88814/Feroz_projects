// pages/api/proxy-video.ts

import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { videoUrl } = req.query
    if (!videoUrl || typeof videoUrl !== 'string') {
      return res.status(400).json({ error: 'Video URL is required' })
    }
    const response = await fetch(videoUrl)
    const videoDataArrayBuffer = await response.arrayBuffer()

    // If you need to convert to Buffer, you can use Buffer.from
    const videoDataBuffer = Buffer.from(videoDataArrayBuffer)

    res.setHeader('Content-Type', 'video/webm')
    res.status(200).send(videoDataBuffer)
  } catch (error) {
    console.error('Error fetching video:', error)
    res.status(500).end('Internal Server Error')
  }
}
