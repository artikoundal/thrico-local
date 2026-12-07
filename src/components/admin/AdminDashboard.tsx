'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import TeamModule from './TeamModule';
import EcosystemsModule from './EcosystemsModule';
import './admin-dashboard.css';

type ModuleKey = 'dashboard' | 'team' | 'ecosystems';

interface SidebarModule {
  key: ModuleKey;
  label: string;
  section: 'main' | 'modules';
  description: string;
  liveHref?: string;
  Icon: React.ComponentType<{ size?: number }>;
}

const SIDEBAR_MODULES: SidebarModule[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    section: 'main',
    description: 'Overview of your Thrico Admin modules and live content.',
    Icon: LayoutDashboard,
  },
  {
    key: 'team',
    label: 'Team',
    section: 'modules',
    description: 'Manage Team & Perspectives cards shown on the homepage.',
    liveHref: '/#perspectives-section',
    Icon: Users,
  },
  {
    key: 'ecosystems',
    label: 'Ecosystems',
    section: 'modules',
    description: 'Manage Diverse Community Ecosystems tabs & highlights on the homepage.',
    liveHref: '/#diverse-ecosystems',
    Icon: Layers,
  },
];

export default function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [activeModule, setActiveModule] = useState<ModuleKey>('team');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [teamCount, setTeamCount] = useState<number | null>(null);
  const [ecosystemsCount, setEcosystemsCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/perspectives', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.success && Array.isArray(json.data)) {
          setTeamCount(json.data.length);
        }
      })
      .catch(() => {});

    fetch('/api/ecosystems', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.success && Array.isArray(json.data)) {
          setEcosystemsCount(json.data.length);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const selectModule = (key: ModuleKey) => {
    setActiveModule(key);
    setMobileMenuOpen(false);
  };

  const currentModule =
    SIDEBAR_MODULES.find((m) => m.key === activeModule) || SIDEBAR_MODULES[0];

  const mainNavItems = SIDEBAR_MODULES.filter((m) => m.section === 'main');
  const moduleNavItems = SIDEBAR_MODULES.filter((m) => m.section === 'modules');

  const emailInitial = adminEmail?.trim()?.[0] || 'A';

  return (
    <div className="admin-shell">
      {/* Mobile Backdrop */}
      <div
        className={`admin-mobile-backdrop${mobileMenuOpen ? ' open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      />

      {/* Left Sidebar */}
      <aside
        className={`admin-sidebar${sidebarCollapsed ? ' collapsed' : ''}${
          mobileMenuOpen ? ' mobile-open' : ''
        }`}
      >
        <div className="admin-sidebar-header">
          <div className="admin-brand">
            <div className="admin-brand-icon">
              <ShieldCheck size={20} />
            </div>
            {!sidebarCollapsed && (
              <div className="admin-brand-text">
                <div className="admin-brand-title">Thrico Admin</div>
                <div className="admin-brand-sub">Content Portal</div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="admin-collapse-btn"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          {mobileMenuOpen && (
            <button
              type="button"
              className="admin-mobile-menu-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation"
              style={{
                background: '#1e293b',
                borderColor: '#334155',
                color: '#ffffff',
                width: '30px',
                height: '30px',
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <nav className="admin-sidebar-nav" aria-label="Admin Modules">
          {/* Main */}
          <div>
            {!sidebarCollapsed && <div className="admin-nav-group-label">Overview</div>}
            <div className="admin-nav-list">
              {mainNavItems.map((item) => {
                const Icon = item.Icon;
                const isActive = activeModule === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => selectModule(item.key)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`admin-nav-item${isActive ? ' active' : ''}`}
                  >
                    <Icon size={18} />
                    {!sidebarCollapsed && (
                      <span className="admin-nav-item-label">{item.label}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Modules */}
          <div>
            {!sidebarCollapsed && <div className="admin-nav-group-label">Modules</div>}
            <div className="admin-nav-list">
              {moduleNavItems.map((item) => {
                const Icon = item.Icon;
                const isActive = activeModule === item.key;
                const badgeCount =
                  item.key === 'team'
                    ? teamCount
                    : item.key === 'ecosystems'
                      ? ecosystemsCount
                      : null;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => selectModule(item.key)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`admin-nav-item${isActive ? ' active' : ''}`}
                  >
                    <Icon size={18} />
                    {!sidebarCollapsed && (
                      <>
                        <span className="admin-nav-item-label">{item.label}</span>
                        {badgeCount !== null && (
                          <span className="admin-nav-badge">{badgeCount}</span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="admin-sidebar-footer">
          <div className="admin-user-pill" title={adminEmail}>
            <div className="admin-user-avatar">{emailInitial}</div>
            {!sidebarCollapsed && <div className="admin-user-email">{adminEmail}</div>}
          </div>

          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
            title={sidebarCollapsed ? 'Logout' : undefined}
          >
            <LogOut size={15} />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Right Workspace */}
      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>

            <div className="admin-breadcrumb">
              <span>Admin</span>
              <span>/</span>
              <span className="admin-breadcrumb-current">{currentModule.label}</span>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <a
              href={currentModule.liveHref || '/#perspectives-section'}
              target="_blank"
              rel="noreferrer"
              className="admin-live-link"
            >
              <ExternalLink size={14} />
              View Live Section
            </a>
          </div>
        </header>

        <main className="admin-main">
          {activeModule === 'dashboard' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 4px' }}>
                  Welcome back
                </h1>
                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                  Select a module from the sidebar to manage dynamic website content.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '16px',
                }}
              >
                <button
                  type="button"
                  onClick={() => selectModule('team')}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: '#eff6ff',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Users size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: '#f1f5f9',
                        color: '#0f172a',
                      }}
                    >
                      {teamCount !== null ? `${teamCount} cards` : '...'}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>
                      Team &amp; Perspectives
                    </div>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                      Add, edit, reorder, or remove cards shown in the homepage Perspectives
                      section.
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#2563eb',
                      marginTop: 'auto',
                    }}
                  >
                    Open Team Module
                    <ArrowRight size={14} />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => selectModule('ecosystems')}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: '#fef3c7',
                        color: '#d97706',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Layers size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: '#f1f5f9',
                        color: '#0f172a',
                      }}
                    >
                      {ecosystemsCount !== null ? `${ecosystemsCount} tabs` : '...'}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>
                      Community Ecosystems
                    </div>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                      Manage ecosystem tabs, descriptions, Best For tags, and highlights on the
                      homepage.
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#2563eb',
                      marginTop: 'auto',
                    }}
                  >
                    Open Ecosystems Module
                    <ArrowRight size={14} />
                  </div>
                </button>
              </div>
            </div>
          )}

          {activeModule === 'team' && <TeamModule onCountChange={setTeamCount} />}
          {activeModule === 'ecosystems' && (
            <EcosystemsModule onCountChange={setEcosystemsCount} />
          )}
        </main>
      </div>
    </div>
  );
}
