// pages/api/upload-report.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Ensure the reports directory exists
    const reportsDir = './public/reports';
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    const form = formidable({
      uploadDir: reportsDir,
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB
      filename: (name, ext) => {
        return `report-${Date.now()}-${Math.random().toString(36).substring(7)}${ext}`;
      }
    });

    // Parse the form - only get files, ignore fields
    const [, files] = await form.parse(req);
    
    const file = files.report?.[0];
    if (!file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // File is already saved with the new name by formidable
    const fileName = path.basename(file.filepath);
    
    // Return the public URL
    const reportUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/reports/${fileName}`;
    
    res.status(200).json({ 
      success: true, 
      reportUrl 
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}