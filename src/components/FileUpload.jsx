import React, { useCallback } from 'react';
import Papa from 'papaparse';
import { Upload } from 'lucide-react';

const FileUpload = ({ onDataLoaded }) => {
    const handleFile = (file) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                onDataLoaded(results.data);
            },
            error: (error) => {
                console.error('Error parsing CSV:', error);
                alert('Error parsing CSV file');
            }
        });
    };

    const onDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    };

    const onDragOver = (e) => {
        e.preventDefault();
    };

    const onInputChange = (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
    };

    return (
        <div
            className="upload-container"
            onDrop={onDrop}
            onDragOver={onDragOver}
        >
            <input
                type="file"
                accept=".csv"
                onChange={onInputChange}
                id="file-upload"
                hidden
            />
            <label htmlFor="file-upload" className="upload-label">
                <Upload size={48} className="upload-icon" />
                <p>Click to upload or drag and drop CSV file</p>
                <span className="upload-hint">Supported format: timestamp, quantity, speed</span>
            </label>
        </div>
    );
};

export default FileUpload;
