import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import Perspective from '@/models/Perspective';
import { DEFAULT_PERSPECTIVES } from '@/data/defaultPerspectives';

export async function POST() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    const existingCount = await Perspective.countDocuments();
    if (existingCount > 0) {
      return NextResponse.json({
        success: true,
        seeded: false,
        message: `Collection already has ${existingCount} perspective(s).`,
      });
    }

    const inserted = await Perspective.insertMany(DEFAULT_PERSPECTIVES);
    return NextResponse.json(
      {
        success: true,
        seeded: true,
        count: inserted.length,
        data: inserted,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/perspectives/seed error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to seed perspectives' },
      { status: 500 }
    );
  }
}

