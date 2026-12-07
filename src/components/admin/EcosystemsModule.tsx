'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Database,
  ExternalLink,
  ImagePlus,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { ECOSYSTEM_BG_OPTIONS } from '@/data/defaultEcosystems';

interface AgentItem {
  text: string;
  icon: string;
}

export interface EcosystemRecord {
  _id: string;
  tabId: string;
  tabLabel: string;
  bgClass: string;
  heading: string;
  desc: string;
  bestFor: string[];
  targetPage: string;
  agentItems: AgentItem[];
  order: number;
}

interface FormState {
  tabId: string;
  tabLabel: string;
  bgClass: string;
  heading: string;
  desc: string;
  bestForText: string;
  targetPage: string;
  order: number;
  agentItems: AgentItem[];
}

const EMPTY_FORM: FormState = {
  tabId: '',
  tabLabel: '',
  bgClass: 'startups-bg',
  heading: '',
  desc: '',
  bestForText: '',
  targetPage: 'built-for/d2c-brands',
  order: 0,
  agentItems: [{ text: '', icon: '' }],
};

function compressIconToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxDim = 256;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas not supported'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const webp = canvas.toDataURL('image/webp', 0.85);
        if (webp.startsWith('data:image/webp')) {
          resolve(webp);
          return;
        }
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function getBgPreview(bgClass: string) {
  return (
    ECOSYSTEM_BG_OPTIONS.find((opt) => opt.value === bgClass)?.preview ||
    ECOSYSTEM_BG_OPTIONS[0].preview
  );
}

interface EcosystemsModuleProps {
  onCountChange?: (count: number) => void;
}

export default function EcosystemsModule({ onCountChange }: EcosystemsModuleProps) {
  const [items, setItems] = useState<EcosystemRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ecosystems', { cache: 'no-store' });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setItems(json.data);
        onCountChange?.(json.data.length);
      } else {
        showNotice('error', json.message || 'Failed to load ecosystems');
      }
    } catch {
      showNotice('error', 'Could not reach server');
    } finally {
      setLoading(false);
    }
  }, [onCountChange]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      order: items.length,
      agentItems: [{ text: '', icon: '' }],
    });
    setModalOpen(true);
  };

  const openEditModal = (item: EcosystemRecord) => {
    setEditingId(item._id);
    setForm({
      tabId: item.tabId || '',
      tabLabel: item.tabLabel,
      bgClass: item.bgClass || 'startups-bg',
      heading: item.heading,
      desc: item.desc,
      bestForText: (item.bestFor || []).join(', '),
      targetPage: item.targetPage || 'built-for/d2c-brands',
      order: item.order ?? 0,
      agentItems:
        item.agentItems && item.agentItems.length > 0
          ? item.agentItems.map((a) => ({ text: a.text, icon: a.icon || '' }))
          : [{ text: '', icon: '' }],
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const bestFor = form.bestForText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        tabId: form.tabId,
        tabLabel: form.tabLabel,
        bgClass: form.bgClass,
        heading: form.heading,
        desc: form.desc,
        bestFor,
        targetPage: form.targetPage,
        order: Number(form.order) || 0,
        agentItems: form.agentItems.filter((a) => a.text.trim().length > 0),
      };

      const url = editingId ? `/api/ecosystems/${editingId}` : '/api/ecosystems';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        showNotice('error', json.message || 'Failed to save ecosystem');
        setSaving(false);
        return;
      }

      setModalOpen(false);
      showNotice(
        'success',
        editingId ? 'Ecosystem updated successfully!' : 'Ecosystem added successfully!'
      );
      await fetchItems();
    } catch {
      showNotice('error', 'Failed to save ecosystem');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: EcosystemRecord) => {
    if (!window.confirm(`Delete "${item.tabLabel}" permanently?`)) return;

    try {
      const res = await fetch(`/api/ecosystems/${item._id}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showNotice('error', json.message || 'Failed to delete');
        return;
      }
      showNotice('success', `"${item.tabLabel}" deleted`);
      await fetchItems();
    } catch {
      showNotice('error', 'Delete failed');
    }
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      const res = await fetch('/api/ecosystems/seed', { method: 'POST' });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showNotice('error', json.message || 'Failed to import defaults');
      } else if (json.seeded) {
        showNotice('success', `Imported ${json.count} default ecosystems into MongoDB!`);
        await fetchItems();
      } else {
        showNotice('error', json.message || 'Collection already has items');
      }
    } catch {
      showNotice('error', 'Seed request failed');
    } finally {
      setSeeding(false);
    }
  };

  const updateAgentItem = (index: number, field: 'text' | 'icon', value: string) => {
    setForm((prev) => ({
      ...prev,
      agentItems: prev.agentItems.map((a, i) => (i === index ? { ...a, [field]: value } : a)),
    }));
  };

  const handleIconUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showNotice('error', 'Please select a valid image file');
      e.target.value = '';
      return;
    }
    try {
      const dataUrl = await compressIconToDataUrl(file);
      updateAgentItem(index, 'icon', dataUrl);
    } catch {
      showNotice('error', 'Failed to process icon image');
    } finally {
      e.target.value = '';
    }
  };

  const addAgentRow = () => {
    setForm((prev) => ({
      ...prev,
      agentItems: [...prev.agentItems, { text: '', icon: '' }],
    }));
  };

  const removeAgentRow = (index: number) => {
    setForm((prev) => ({
      ...prev,
      agentItems: prev.agentItems.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      {/* Header + Actions */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
          marginBottom: '22px',
        }}
      >
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 4px' }}>
            Diverse Community Ecosystems
          </h1>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Manage tabs, descriptions, Best For tags, and right-side highlights on the homepage.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {items.length === 0 && !loading && (
            <button
              type="button"
              onClick={handleSeedDefaults}
              disabled={seeding}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#0f172a',
                fontSize: '14px',
                fontWeight: 600,
                cursor: seeding ? 'not-allowed' : 'pointer',
              }}
            >
              <Database size={16} />
              {seeding ? 'Importing...' : 'Import Default 6 Ecosystems'}
            </button>
          )}

          <button
            type="button"
            onClick={fetchItems}
            title="Refresh"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              color: '#334155',
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={16} />
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 18px',
              borderRadius: '10px',
              border: 'none',
              background: '#0f172a',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Plus size={16} />
            Add Ecosystem
          </button>
        </div>
      </div>

      {/* Notice Banner */}
      {notice && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            marginBottom: '20px',
            fontSize: '14px',
            fontWeight: 500,
            background: notice.type === 'success' ? '#ecfdf5' : '#fef2f2',
            border: `1px solid ${notice.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
            color: notice.type === 'success' ? '#065f46' : '#991b1b',
          }}
        >
          {notice.text}
        </div>
      )}

      {/* Stats Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '14px',
            padding: '16px 20px',
          }}
        >
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
            TOTAL TABS IN MONGODB
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, marginTop: '4px' }}>
            {loading ? '...' : items.length}
          </div>
        </div>

        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '14px',
            padding: '16px 20px',
          }}
        >
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
            LIVE SECTION SOURCE
          </div>
          <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '10px', color: '#0f172a' }}>
            {items.length > 0 ? 'MongoDB (Dynamic)' : 'Default Fallback (DB empty)'}
          </div>
        </div>
      </div>

      {/* Ecosystems Grid */}
      {loading ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            padding: '48px',
            textAlign: 'center',
            color: '#64748b',
          }}
        >
          Loading ecosystems from MongoDB...
        </div>
      ) : items.length === 0 ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px dashed #cbd5e1',
            padding: '52px 24px',
            textAlign: 'center',
          }}
        >
          <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 8px' }}>
            No ecosystems in MongoDB yet
          </h3>
          <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px' }}>
            Click &ldquo;Import Default 6 Ecosystems&rdquo; to load D2C Brands, Enterprise,
            Associations, Academia, Creators &amp; Community Builders into MongoDB.
          </p>
          <div style={{ display: 'inline-flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={handleSeedDefaults}
              disabled={seeding}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 18px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#0f172a',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Database size={16} />
              {seeding ? 'Importing...' : 'Import Default 6 Ecosystems'}
            </button>
            <button
              type="button"
              onClick={openCreateModal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 18px',
                borderRadius: '10px',
                border: 'none',
                background: '#0f172a',
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Plus size={16} />
              Add Ecosystem
            </button>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '18px',
          }}
        >
          {items.map((item) => (
            <div
              key={item._id}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Gradient Banner */}
              <div
                style={{
                  background: getBgPreview(item.bgClass),
                  padding: '16px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: 'rgba(15, 23, 42, 0.82)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '3px 9px',
                      borderRadius: '999px',
                      marginBottom: '6px',
                    }}
                  >
                    Tab #{item.order ?? 0}
                  </span>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>
                    {item.heading}
                  </div>
                </div>

                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    background: 'rgba(255, 255, 255, 0.85)',
                    color: '#0f172a',
                    padding: '4px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {item.tabLabel}
                </span>
              </div>

              <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#475569',
                    margin: '0 0 12px',
                    lineHeight: 1.5,
                  }}
                >
                  {item.desc}
                </p>

                {/* Best For chips */}
                {item.bestFor && item.bestFor.length > 0 && (
                  <div style={{ marginBottom: '12px' }}>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#64748b',
                        textTransform: 'uppercase',
                        marginBottom: '6px',
                      }}
                    >
                      Best For ({item.bestFor.length})
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {item.bestFor.slice(0, 6).map((tag, idx) => (
                        <span
                          key={`${tag}-${idx}`}
                          style={{
                            fontSize: '11px',
                            background: '#f1f5f9',
                            color: '#334155',
                            padding: '2px 8px',
                            borderRadius: '6px',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                      {item.bestFor.length > 6 && (
                        <span style={{ fontSize: '11px', color: '#64748b', padding: '2px 4px' }}>
                          +{item.bestFor.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Highlights preview */}
                {item.agentItems && item.agentItems.length > 0 && (
                  <div style={{ marginBottom: '14px' }}>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#64748b',
                        textTransform: 'uppercase',
                        marginBottom: '6px',
                      }}
                    >
                      Highlights ({item.agentItems.length})
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {item.agentItems.slice(0, 3).map((agent, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '12px',
                            color: '#334155',
                            background: '#f8fafc',
                            padding: '6px 8px',
                            borderRadius: '8px',
                            border: '1px solid #f1f5f9',
                          }}
                        >
                          {agent.icon && (
                            <img
                              src={agent.icon}
                              alt=""
                              style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                flexShrink: 0,
                              }}
                            />
                          )}
                          <span
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {agent.text}
                          </span>
                        </div>
                      ))}
                      {item.agentItems.length > 3 && (
                        <span style={{ fontSize: '11px', color: '#64748b' }}>
                          +{item.agentItems.length - 3} more highlights
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Footer Actions */}
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '12px',
                    borderTop: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <a
                    href={`/${(item.targetPage || '').replace(/^\/+/, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '12px',
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontWeight: 500,
                      maxWidth: '150px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <ExternalLink size={13} />/{(item.targetPage || '').replace(/^\/+/, '')}
                  </a>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 11px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        background: '#ffffff',
                        color: '#0f172a',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Pencil size={13} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 11px',
                        borderRadius: '8px',
                        border: '1px solid #fecaca',
                        background: '#fef2f2',
                        color: '#dc2626',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 60,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              width: '100%',
              maxWidth: '680px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '24px 26px',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px',
              }}
            >
              <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>
                {editingId ? 'Edit Ecosystem' : 'Add New Ecosystem'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                style={{
                  background: '#f1f5f9',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <div>
                  <label style={labelStyle}>Tab Pill Label *</label>
                  <input
                    required
                    value={form.tabLabel}
                    onChange={(e) => setForm({ ...form, tabLabel: e.target.value })}
                    placeholder="e.g. D2C Brands"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Card Heading *</label>
                  <input
                    required
                    value={form.heading}
                    onChange={(e) => setForm({ ...form, heading: e.target.value })}
                    placeholder="e.g. D2C Brands"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <div>
                  <label style={labelStyle}>Explore More Target Path</label>
                  <input
                    value={form.targetPage}
                    onChange={(e) => setForm({ ...form, targetPage: e.target.value })}
                    placeholder="e.g. built-for/d2c-brands"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Tab Order</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Card Theme Picker */}
              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Card Color Theme</label>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                    gap: '8px',
                  }}
                >
                  {ECOSYSTEM_BG_OPTIONS.map((opt) => {
                    const selected = form.bgClass === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setForm({ ...form, bgClass: opt.value })}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 10px',
                          borderRadius: '10px',
                          border: selected ? '2px solid #2563eb' : '1px solid #cbd5e1',
                          background: selected ? '#eff6ff' : '#ffffff',
                          color: '#0f172a',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '6px',
                            background: opt.preview,
                            border: '1px solid rgba(0,0,0,0.08)',
                            flexShrink: 0,
                          }}
                        />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.desc}
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
                  placeholder="Turn one-time buyers into a loyal community..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Best For (Comma Separated)</label>
                <input
                  value={form.bestForText}
                  onChange={(e) => setForm({ ...form, bestForText: e.target.value })}
                  placeholder="D2C Brands, Beauty, Fashion, Consumer, Lifestyle"
                  style={inputStyle}
                />
              </div>

              {/* Right-Side Highlights */}
              <div style={{ marginBottom: '20px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}
                >
                  <label style={{ ...labelStyle, marginBottom: 0 }}>
                    Right-Side Highlight Cards
                  </label>
                  <button
                    type="button"
                    onClick={addAgentRow}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#2563eb',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      padding: '2px 6px',
                    }}
                  >
                    + Add Highlight
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {form.agentItems.map((agent, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid #e2e8f0',
                        background: '#f8fafc',
                      }}
                    >
                      <label
                        title="Upload Icon"
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          border: '1px dashed #94a3b8',
                          background: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          overflow: 'hidden',
                          flexShrink: 0,
                          margin: 0,
                        }}
                      >
                        {agent.icon ? (
                          <img
                            src={agent.icon}
                            alt="Icon"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <ImagePlus size={18} color="#2563eb" />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleIconUpload(idx, e)}
                          style={{ display: 'none' }}
                        />
                      </label>

                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <input
                          value={agent.text}
                          onChange={(e) => updateAgentItem(idx, 'text', e.target.value)}
                          placeholder="e.g. Reduce Customer Acquisition Cost (CAC)"
                          style={inputStyle}
                        />
                      </div>

                      {form.agentItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeAgentRow(idx)}
                          aria-label="Remove highlight"
                          style={{
                            background: '#fef2f2',
                            border: '1px solid #fecaca',
                            color: '#dc2626',
                            borderRadius: '8px',
                            padding: '8px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexShrink: 0,
                          }}
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>
                  Tip: Click the left square icon box on any row to upload a custom avatar/icon image.
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#334155',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '10px',
                    border: 'none',
                    background: saving ? '#475569' : '#0f172a',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: saving ? 'not-allowed' : 'pointer',
                  }}
                >
                  {saving ? 'Saving...' : editingId ? 'Update Ecosystem' : 'Create Ecosystem'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '12px',
  fontWeight: 600,
  color: '#334155',
  marginBottom: '5px',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '9px 12px',
  borderRadius: '9px',
  border: '1px solid #cbd5e1',
  fontSize: '14px',
  color: '#0f172a',
  outline: 'none',
  boxSizing: 'border-box',
  background: '#ffffff',
};

