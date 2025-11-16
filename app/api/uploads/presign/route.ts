import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth'
import { getPresignedUrl } from '@/lib/supabase'

/**
 * POST /api/uploads/presign - Get presigned URL for file upload
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    const { fileName, fileType, bucket = 'uploads' } = body

    if (!fileName || !fileType) {
      return NextResponse.json(
        { error: 'fileName and fileType required' },
        { status: 400 }
      )
    }

    // Validate bucket
    const allowedBuckets = ['uploads', 'resumes', 'audio']
    if (!allowedBuckets.includes(bucket)) {
      return NextResponse.json(
        { error: 'Invalid bucket' },
        { status: 400 }
      )
    }

    const { url, path } = await getPresignedUrl(bucket, fileName, fileType)

    return NextResponse.json({
      uploadUrl: url,
      path,
      bucket,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

