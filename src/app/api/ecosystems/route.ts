import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import Ecosystem from '@/models/Ecosystem';

function slugifyTabId(label: string) {
  const base = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `tab-${base || Date.now()}`;
}

export async function GET() {
  try {
    await connectDB();
    const items = await Ecosystem.find({})
      .sort({ order: 1, createdAt: 1 })
      .lean();

    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error('GET /api/ecosystems error:', error);
    const detail = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message: `Failed to load ecosystems: ${detail}` },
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
    const { tabId, tabLabel, bgClass, heading, desc, bestFor, targetPage, agentItems, order } = body;

    if (!tabLabel || !heading || !desc) {
      return NextResponse.json(
        { success: false, message: 'Tab label, heading, and description are required' },
        { status: 400 }
      );
    }

    const cleanBestFor = Array.isArray(bestFor)
      ? bestFor.map((s) => String(s || '').trim()).filter(Boolean)
      : [];

    const cleanAgentItems = Array.isArray(agentItems)
      ? agentItems
          .filter((a) => a && String(a.text || '').trim())
          .map((a) => ({
            text: String(a.text).trim(),
            icon: String(a.icon || '').trim(),
          }))
      : [];

    await connectDB();
    const created = await Ecosystem.create({
      tabId: String(tabId || '').trim() || slugifyTabId(String(tabLabel)),
      tabLabel: String(tabLabel).trim(),
      bgClass: String(bgClass || 'startups-bg').trim(),
      heading: String(heading).trim(),
      desc: String(desc).trim(),
      bestFor: cleanBestFor,
      targetPage: String(targetPage || 'built-for/d2c-brands').trim().replace(/^\/+/, ''),
      agentItems: cleanAgentItems,
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error('POST /api/ecosystems error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create ecosystem' },
      { status: 500 }
    );
  }
}

