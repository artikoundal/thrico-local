import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import Ecosystem from '@/models/Ecosystem';
import { DEFAULT_ECOSYSTEMS } from '@/data/defaultEcosystems';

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
    const existingCount = await Ecosystem.countDocuments();
    if (existingCount > 0) {
      return NextResponse.json({
        success: true,
        seeded: false,
        message: `Collection already has ${existingCount} ecosystem(s).`,
      });
    }

    const inserted = await Ecosystem.insertMany(DEFAULT_ECOSYSTEMS);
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
    console.error('POST /api/ecosystems/seed error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to seed ecosystems' },
      { status: 500 }
    );
  }
}

