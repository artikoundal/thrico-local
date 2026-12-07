import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import Perspective from '@/models/Perspective';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { firstName, fullName, role, desc, img, video, tags, order } = body;

    if (!firstName || !fullName || !role || !desc || !img || !video) {
      return NextResponse.json(
        { success: false, message: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await Perspective.findByIdAndUpdate(
      id,
      {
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
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: 'Perspective not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('PUT /api/perspectives/[id] error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update perspective' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    await connectDB();
    const deleted = await Perspective.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: 'Perspective not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Deleted' });
  } catch (error) {
    console.error('DELETE /api/perspectives/[id] error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete perspective' },
      { status: 500 }
    );
  }
}

