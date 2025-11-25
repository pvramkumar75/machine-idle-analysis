import React, { useState, useMemo } from 'react';
import FileUpload from './FileUpload';
import IdleChart from './IdleChart';
import IdleTable from './IdleTable';
import { analyzeData } from '../utils/analyzeData';
import { ArrowUpDown, ArrowDown, ArrowUp } from 'lucide-react';

const Dashboard = () => {
    const [idleEvents, setIdleEvents] = useState(null);
    const [sortConfig, setSortConfig] = useState({ key: 'startTime', direction: 'asc' });
    const [limit, setLimit] = useState('all');
    const [maxDuration, setMaxDuration] = useState('');

    const handleDataLoaded = (data) => {
        const analysis = analyzeData(data);
        setIdleEvents(analysis);
    };

    const processedData = useMemo(() => {
        if (!idleEvents) return [];

        let filtered = [...idleEvents];

        // Filter by Max Duration
        if (maxDuration !== '' && !isNaN(maxDuration)) {
            filtered = filtered.filter(event => event.duration <= parseFloat(maxDuration));
        }

        let sorted = [...filtered];

        // Sorting
        sorted.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });

        // Filtering/Limiting (Top 10 applies AFTER filtering by duration)
        if (limit === 'top10') {
            return [...filtered].sort((a, b) => b.duration - a.duration).slice(0, 10);
        }

        return sorted;
    }, [idleEvents, sortConfig, limit, maxDuration]);

    const handleSort = (key) => {
        setSortConfig(current => ({
            key,
            direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
        }));
        setLimit('all');
    };

    return (
        <div className="dashboard">
            <header className="app-header">
                <h1>Machine Idle Time Analysis</h1>
            </header>

            {!idleEvents ? (
                <div className="upload-section">
                    <FileUpload onDataLoaded={handleDataLoaded} />
                </div>
            ) : (
                <div className="analysis-section">
                    <div className="controls">
                        <button onClick={() => setIdleEvents(null)} className="btn-secondary">Upload New File</button>

                        <div className="filter-controls" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <label htmlFor="max-duration" style={{ fontWeight: 500, color: '#64748b' }}>Max Duration (min):</label>
                            <input
                                id="max-duration"
                                type="number"
                                min="0"
                                value={maxDuration}
                                onChange={(e) => setMaxDuration(e.target.value)}
                                placeholder="e.g. 5"
                                style={{
                                    padding: '0.5rem',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '0.375rem',
                                    width: '100px'
                                }}
                            />
                        </div>

                        <div className="sort-controls">
                            <span>Sort by:</span>
                            <button
                                className={`btn-sort ${sortConfig.key === 'startTime' ? 'active' : ''}`}
                                onClick={() => handleSort('startTime')}
                            >
                                Start Time {sortConfig.key === 'startTime' && (sortConfig.direction === 'asc' ? <ArrowUp size={16} /> : <ArrowDown size={16} />)}
                            </button>
                            <button
                                className={`btn-sort ${sortConfig.key === 'duration' ? 'active' : ''}`}
                                onClick={() => handleSort('duration')}
                            >
                                Duration {sortConfig.key === 'duration' && (sortConfig.direction === 'asc' ? <ArrowUp size={16} /> : <ArrowDown size={16} />)}
                            </button>
                            <button
                                className={`btn-sort ${limit === 'top10' ? 'active' : ''}`}
                                onClick={() => setLimit(limit === 'top10' ? 'all' : 'top10')}
                            >
                                Top 10 Longest
                            </button>
                        </div>
                    </div>

                    <div className="visuals">
                        <IdleChart data={processedData} />
                        <IdleTable data={processedData} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
