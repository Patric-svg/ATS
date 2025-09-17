// 📂 Library (PDFs, Images, Videos)
import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

const fileIcons = {
  pdf: '📄',
  image: '🖼️',
  video: '🎬',
};

export default function Library() {
  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState('');
  const [preview, setPreview] = useState(null);

  const handleUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    const type = file.type.includes('pdf') ? 'pdf' : file.type.includes('image') ? 'image' : file.type.includes('video') ? 'video' : 'other';
    setFiles([
      ...files,
      {
        id: Date.now(),
        title: file.name,
        type,
        tags: [],
        url: URL.createObjectURL(file),
      },
    ]);
  };

  const filtered = files.filter(f =>
    (!search || f.title.toLowerCase().includes(search.toLowerCase()) || (f.tags && f.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))))
  );

  return (
    <div>
      <h2>📂 Library</h2>
      <input type="file" onChange={handleUpload} style={{ marginBottom: 12 }} />
      <input
        type="text"
        placeholder="Search by name or tag"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginLeft: 8, marginBottom: 12 }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {filtered.map(file => (
          <div key={file.id} style={{ border: '1px solid #ccc', borderRadius: 6, padding: 8, width: 140, textAlign: 'center', background: '#f9f9f9' }}>
            <div style={{ fontSize: 32 }}>{fileIcons[file.type] || '📁'}</div>
            <div style={{ fontWeight: 500, fontSize: 14 }}>{file.title}</div>
            <Button size="sm" variant="outline-primary" style={{ marginTop: 6 }} onClick={() => setPreview(file)}>
              Preview
            </Button>
          </div>
        ))}
        {filtered.length === 0 && <div>No files found.</div>}
      </div>
      <Modal show={!!preview} onHide={() => setPreview(null)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Preview: {preview?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {preview?.type === 'pdf' && (
            <iframe src={preview.url} title="PDF Preview" width="100%" height="500px" />
          )}
          {preview?.type === 'image' && (
            <img src={preview.url} alt={preview.title} style={{ maxWidth: '100%', maxHeight: 500 }} />
          )}
          {preview?.type === 'video' && (
            <video src={preview.url} controls style={{ maxWidth: '100%', maxHeight: 500 }} />
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
