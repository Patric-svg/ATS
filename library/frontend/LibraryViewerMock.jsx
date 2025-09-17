// LibraryViewer with mock data
import React, { useState } from 'react';
import { mockLibraryFiles } from './mockLibraryData';

function LibraryViewerMock() {
  const [filters, setFilters] = useState({ keyword: '', tag: '', file_type: '', date_from: '', date_to: '' });
  const [files, setFiles] = useState(mockLibraryFiles);

  const handleChange = e => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = e => {
    e.preventDefault();
    let filtered = mockLibraryFiles.filter(file => {
      return (
        (!filters.keyword || file.title.toLowerCase().includes(filters.keyword.toLowerCase()) || (file.extracted_text && file.extracted_text.toLowerCase().includes(filters.keyword.toLowerCase()))) &&
        (!filters.tag || file.tags.includes(filters.tag)) &&
        (!filters.file_type || file.type === filters.file_type) &&
        (!filters.date_from || new Date(file.date) >= new Date(filters.date_from)) &&
        (!filters.date_to || new Date(file.date) <= new Date(filters.date_to))
      );
    });
    setFiles(filtered);
  };

  return (
    <div>
      <h2>Library (Mock Data)</h2>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input name="keyword" placeholder="Keyword" value={filters.keyword} onChange={handleChange} />
        <input name="tag" placeholder="Tag" value={filters.tag} onChange={handleChange} />
        <select name="file_type" value={filters.file_type} onChange={handleChange}>
          <option value="">All Types</option>
          <option value="pdf">PDF</option>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
        <input name="date_from" type="date" value={filters.date_from} onChange={handleChange} />
        <input name="date_to" type="date" value={filters.date_to} onChange={handleChange} />
        <button type="submit">Search</button>
      </form>
      <div style={{ marginTop: 16 }}>
        {files.map(file => (
          <div key={file.id} style={{ border: '1px solid #ccc', marginBottom: 8, padding: 8, borderRadius: 4 }}>
            <img src={file.thumbnail_url} alt="thumb" style={{ width: 60, height: 60, objectFit: 'cover', marginRight: 8 }} />
            <strong>{file.title}</strong> <span>({file.type})</span><br />
            <span>Tags: {file.tags.join(', ')}</span><br />
            <span>Author: {file.author} | Date: {new Date(file.date).toLocaleDateString()}</span>
          </div>
        ))}
        {files.length === 0 && <div>No files found.</div>}
      </div>
    </div>
  );
}

export default LibraryViewerMock;
