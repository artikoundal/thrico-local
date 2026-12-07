import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session.valid || !session.email) {
    redirect('/admin/login');
  }

  return <AdminDashboard adminEmail={session.email} />;
}

