import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import Perspective from '@/models/Perspective';

export async function GET() {
  try {
    await connectDB();
    const items = await Perspective.find({})
      .sort({ order: 1, createdAt: 1 })
      .lean();

    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error('GET /api/perspectives error:', error);
    const detail = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message: `Failed to load perspectives: ${detail}` },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { firstName, fullName, role, desc, img, video, tags, order } = body;

    if (!firstName || !fullName || !role || !desc || !img || !video) {
      return NextResponse.json(
        { success: false, message: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await Perspective.create({
      firstName: String(firstName).trim(),
      fullName: String(fullName).trim(),
      role: String(role).trim(),
      desc: String(desc).trim(),
      img: String(img).trim(),
      video: String(video).trim(),
      tags: Array.isArray(tags)
        ? tags
            .filter((t) => t && String(t.text || '').trim())
            .map((t) => ({
              icon: String(t.icon || '✨').trim(),
              text: String(t.text).trim(),
            }))
        : [],
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return NextResponse.json(
      { success: true, data: created },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/perspectives error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create perspective' },
      { status: 500 }
    );
  }
}

