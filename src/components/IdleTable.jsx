import React from 'react';

const IdleTable = ({ data }) => {
    return (
        <div className="table-container">
            <h3>Idle Time Details</h3>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Start Time</th>
                            <th>End Time</th>
                            <th>Duration (mins)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((event) => (
                            <tr key={event.id}>
                                <td>{event.formattedStartTime}</td>
                                <td>{event.formattedEndTime}</td>
                                <td>{event.duration}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default IdleTable;
