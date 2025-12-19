import React from 'react';

function EquipmentTable({ equipment, onEdit, onDelete }) {
    return (
        <div className="table-container">
            <table className="equipment-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Last Cleaned</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {equipment.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="no-data">No equipment found</td>
                        </tr>
                    ) : (
                        equipment.map(item => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.type}</td>
                                <td>
                                    <span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td>{item.lastCleanedDate || 'N/A'}</td>
                                <td>
                                    <button onClick={() => onEdit(item)} className="btn btn-small btn-edit">Edit</button>
                                    <button onClick={() => onDelete(item.id)} className="btn btn-small btn-delete">Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default EquipmentTable;
