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
    const updated = await Ecosystem.findByIdAndUpdate(
      id,
      {
        tabId: String(tabId || '').trim() || slugifyTabId(String(tabLabel)),
        tabLabel: String(tabLabel).trim(),
        bgClass: String(bgClass || 'startups-bg').trim(),
        heading: String(heading).trim(),
        desc: String(desc).trim(),
        bestFor: cleanBestFor,
        targetPage: String(targetPage || 'built-for/d2c-brands').trim().replace(/^\/+/, ''),
        agentItems: cleanAgentItems,
        order: Number.isFinite(Number(order)) ? Number(order) : 0,
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: 'Ecosystem not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('PUT /api/ecosystems/[id] error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update ecosystem' },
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
    const deleted = await Ecosystem.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: 'Ecosystem not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Deleted' });
  } catch (error) {
    console.error('DELETE /api/ecosystems/[id] error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete ecosystem' },
      { status: 500 }
    );
  }
}

