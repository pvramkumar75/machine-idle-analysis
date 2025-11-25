import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList } from 'recharts';

const IdleChart = ({ data }) => {
    // Calculate dynamic width: at least 100% of container, or more if many items
    // Assume each bar needs at least 50px to show label clearly
    const minBarWidth = 60;
    const calculatedWidth = Math.max(data.length * minBarWidth, 800); // Minimum 800px or dynamic

    return (
        <div className="chart-container">
            <h3>Idle Time Duration Analysis</h3>
            <div style={{ width: '100%', overflowX: 'auto', overflowY: 'hidden' }}>
                <div style={{ width: `${calculatedWidth}px`, height: '400px' }}>
                    <BarChart
                        width={calculatedWidth}
                        height={400}
                        data={data}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="formattedStartTime" hide />
                        <YAxis label={{ value: 'Duration (min)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip
                            content={({ active, payload, label }) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                        <div className="custom-tooltip">
                                            <p className="label">{`Start: ${data.formattedStartTime}`}</p>
                                            <p className="label">{`End: ${data.formattedEndTime}`}</p>
                                            <p className="intro">{`Duration: ${data.duration} mins`}</p>
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        <Legend />
                        <Bar dataKey="duration" fill="#8884d8" name="Idle Duration (minutes)">
                            <LabelList dataKey="duration" position="top" />
                        </Bar>
                    </BarChart>
                </div>
            </div>
            <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                Scroll horizontally to see all data points
            </p>
        </div>
    );
};

export default IdleChart;
