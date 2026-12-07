'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Database,
  ImagePlus,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { getYouTubeVideoId } from '@/utils/videoUrl';

interface TagItem {
  icon: string;
  text: string;
}

export interface PerspectiveRecord {
  _id: string;
  firstName: string;
  fullName: string;
  role: string;
  desc: string;
  img: string;
  video: string;
  tags: TagItem[];
  order: number;
}

interface FormState {
  firstName: string;
  fullName: string;
  role: string;
  desc: string;
  img: string;
  video: string;
  order: number;
  tags: TagItem[];
}

const EMPTY_FORM: FormState = {
  firstName: '',
  fullName: '',
  role: '',
  desc: '',
  img: '',
  video: '',
  order: 0,
  tags: [{ icon: '✨', text: '' }],
};

const MAX_IMAGE_DIM = 900;

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_IMAGE_DIM || height > MAX_IMAGE_DIM) {
          if (width >= height) {
            height = Math.round((height * MAX_IMAGE_DIM) / width);
            width = MAX_IMAGE_DIM;
          } else {
            width = Math.round((width * MAX_IMAGE_DIM) / height);
            height = MAX_IMAGE_DIM;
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

        // Prefer WebP (supports transparency & tiny size), fallback to PNG/JPEG
        const webpUrl = canvas.toDataURL('image/webp', 0.85);
        if (webpUrl.startsWith('data:image/webp')) {
          resolve(webpUrl);
          return;
        }
        const fallbackType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(fallbackType, 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

interface TeamModuleProps {
  onCountChange?: (count: number) => void;
}

export default function TeamModule({ onCountChange }: TeamModuleProps) {
  const [items, setItems] = useState<PerspectiveRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
      const res = await fetch('/api/perspectives', { cache: 'no-store' });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setItems(json.data);
        onCountChange?.(json.data.length);
      } else {
        showNotice('error', json.message || 'Failed to load team perspectives');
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
    setShowUrlInput(false);
    setForm({
      ...EMPTY_FORM,
      order: items.length,
      tags: [{ icon: '✨', text: '' }],
    });
    setModalOpen(true);
  };

  const openEditModal = (item: PerspectiveRecord) => {
    setEditingId(item._id);
    setShowUrlInput(false);
    setForm({
      firstName: item.firstName,
      fullName: item.fullName,
      role: item.role,
      desc: item.desc,
      img: item.img,
      video: item.video,
      order: item.order ?? 0,
      tags:
        item.tags && item.tags.length > 0
          ? item.tags.map((t) => ({ icon: t.icon || '✨', text: t.text }))
          : [{ icon: '✨', text: '' }],
    });
    setModalOpen(true);
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showNotice('error', 'Please select a valid image file (PNG, JPG, WEBP)');
      e.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showNotice('error', 'Image is too large (max 10 MB)');
      e.target.value = '';
      return;
    }

    setUploadingImage(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setForm((prev) => ({ ...prev, img: dataUrl }));
    } catch {
      showNotice('error', 'Could not process the selected image');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.img.trim()) {
      showNotice('error', 'Please upload a portrait image first');
      return;
    }
    setSaving(true);

    try {
      const payload = {
        ...form,
        order: Number(form.order) || 0,
        tags: form.tags.filter((t) => t.text.trim().length > 0),
      };

      const url = editingId ? `/api/perspectives/${editingId}` : '/api/perspectives';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        showNotice('error', json.message || 'Failed to save');
        setSaving(false);
        return;
      }

      setModalOpen(false);
      showNotice(
        'success',
        editingId ? 'Team member updated successfully!' : 'Team member added successfully!'
      );
      await fetchItems();
    } catch {
      showNotice('error', 'Failed to save team member');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: PerspectiveRecord) => {
    if (!window.confirm(`Delete "${item.fullName}" permanently?`)) return;

    try {
      const res = await fetch(`/api/perspectives/${item._id}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showNotice('error', json.message || 'Failed to delete');
        return;
      }
      showNotice('success', `"${item.fullName}" deleted`);
      await fetchItems();
    } catch {
      showNotice('error', 'Delete failed');
    }
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      const res = await fetch('/api/perspectives/seed', { method: 'POST' });
      const json = await res.json();
      if (!res.ok || !json.success) {
        showNotice('error', json.message || 'Failed to import defaults');
      } else if (json.seeded) {
        showNotice('success', `Imported ${json.count} default cards into MongoDB!`);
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

  const updateTag = (index: number, field: 'icon' | 'text', value: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.map((t, i) => (i === index ? { ...t, [field]: value } : t)),
    }));
  };

  const addTagRow = () => {
    setForm((prev) => ({
      ...prev,
      tags: [...prev.tags, { icon: '✨', text: '' }],
    }));
  };

  const removeTagRow = (index: number) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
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
            Team &amp; Perspectives
          </h1>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Add, edit, reorder, or remove cards shown in the homepage Perspectives section.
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
              {seeding ? 'Importing...' : 'Import Default 6 Cards'}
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
            Add Member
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
            TOTAL IN MONGODB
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

      {/* Cards List */}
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
          Loading team cards from MongoDB...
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
            No team cards in MongoDB yet
          </h3>
          <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px' }}>
            Click &ldquo;Import Default 6 Cards&rdquo; to load the existing cards into MongoDB, or
            add a brand new one.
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
              {seeding ? 'Importing...' : 'Import Default 6 Cards'}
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
              Add Member
            </button>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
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
              <div
                style={{
                  position: 'relative',
                  height: '210px',
                  background: 'linear-gradient(135deg, #e0f2fe 0%, #f1f5f9 100%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={item.img}
                  alt={item.fullName}
                  style={{
                    height: '100%',
                    width: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    color: '#ffffff',
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '4px 9px',
                    borderRadius: '999px',
                  }}
                >
                  Order #{item.order ?? 0}
                </span>
              </div>

              <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '2px' }}>
                  {item.fullName}
                </div>
                <div style={{ fontSize: '13px', color: '#475569', marginBottom: '8px' }}>
                  {item.role}
                </div>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#64748b',
                    margin: '0 0 12px',
                    lineHeight: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {item.desc}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {item.tags.map((t, i) => (
                      <span
                        key={`${t.text}-${i}`}
                        style={{
                          fontSize: '12px',
                          background: '#f1f5f9',
                          color: '#334155',
                          padding: '3px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        {t.icon} {t.text}
                      </span>
                    ))}
                  </div>
                )}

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
                    href={item.video}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '12px',
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                  >
                    <Video size={14} />
                    Preview Video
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
              maxWidth: '620px',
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
                {editingId ? 'Edit Team Member' : 'Add New Team Member'}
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
                  <label style={labelStyle}>First Name (Tooltip / Nav) *</label>
                  <input
                    required
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    placeholder="e.g. Additi"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g. Additi Upadhyay"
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
                  <label style={labelStyle}>Role / Designation *</label>
                  <input
                    required
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Founder, Noveum.AI"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Display Order</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                  }}
                >
                  <label style={{ ...labelStyle, marginBottom: 0 }}>Portrait Image *</label>
                  <button
                    type="button"
                    onClick={() => setShowUrlInput((prev) => !prev)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#2563eb',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {showUrlInput ? 'Hide URL input' : 'Or paste image URL'}
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  style={{ display: 'none' }}
                />

                {form.img ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '12px',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      background: '#f8fafc',
                    }}
                  >
                    <img
                      src={form.img}
                      alt="Preview"
                      style={{
                        height: '84px',
                        width: '84px',
                        borderRadius: '10px',
                        border: '1px solid #cbd5e1',
                        objectFit: 'contain',
                        background: '#ffffff',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
                        {form.img.startsWith('data:image/')
                          ? 'Uploaded image ready'
                          : 'Image loaded from URL'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                        PNG, JPG, or WEBP (auto-optimized)
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploadingImage}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#0f172a',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <Upload size={13} />
                          {uploadingImage ? 'Processing...' : 'Change Image'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, img: '' }))}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '6px 10px',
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
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImage}
                    style={{
                      width: '100%',
                      padding: '22px 16px',
                      borderRadius: '12px',
                      border: '1.5px dashed #94a3b8',
                      background: '#f8fafc',
                      color: '#334155',
                      cursor: uploadingImage ? 'wait' : 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <ImagePlus size={24} color="#2563eb" />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>
                      {uploadingImage ? 'Optimizing image...' : 'Click to Upload Portrait Image'}
                    </span>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>
                      PNG, JPG, WEBP — automatically resized &amp; saved
                    </span>
                  </button>
                )}

                {showUrlInput && (
                  <div style={{ marginTop: '8px' }}>
                    <input
                      type="url"
                      value={form.img.startsWith('data:image/') ? '' : form.img}
                      onChange={(e) => setForm({ ...form, img: e.target.value })}
                      placeholder="https://..."
                      style={inputStyle}
                    />
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Video URL (YouTube / Shorts / MP4) *</label>
                <input
                  required
                  type="url"
                  value={form.video}
                  onChange={(e) => setForm({ ...form, video: e.target.value })}
                  placeholder="https://www.youtube.com/shorts/... or https://.../video.mp4"
                  style={inputStyle}
                />
                {getYouTubeVideoId(form.video) && (
                  <div
                    style={{
                      marginTop: '6px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#047857',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      padding: '3px 9px',
                      borderRadius: '999px',
                    }}
                  >
                    <CheckCircle2 size={13} />
                    YouTube / Shorts link detected — will embed automatically
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={labelStyle}>Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.desc}
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
                  placeholder="Short bio and community perspective..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              {/* Tags */}
              <div style={{ marginBottom: '20px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '6px',
                  }}
                >
                  <label style={{ ...labelStyle, marginBottom: 0 }}>Tags (Optional)</label>
                  <button
                    type="button"
                    onClick={addTagRow}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#2563eb',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    + Add Tag
                  </button>
                </div>

                {form.tags.map((tag, idx) => (
                  <div
                    key={idx}
                    style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}
                  >
                    <input
                      value={tag.icon}
                      onChange={(e) => updateTag(idx, 'icon', e.target.value)}
                      placeholder="Emoji"
                      style={{ ...inputStyle, width: '68px', textAlign: 'center' }}
                    />
                    <input
                      value={tag.text}
                      onChange={(e) => updateTag(idx, 'text', e.target.value)}
                      placeholder="Tag label (e.g. Founder)"
                      style={{ ...inputStyle, flex: 1 }}
                    />
                    {form.tags.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTagRow(idx)}
                        style={{
                          background: '#fef2f2',
                          border: '1px solid #fecaca',
                          color: '#dc2626',
                          borderRadius: '8px',
                          padding: '8px',
                          cursor: 'pointer',
                          display: 'flex',
                        }}
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                ))}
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
                  {saving ? 'Saving...' : editingId ? 'Update Member' : 'Create Member'}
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
};

