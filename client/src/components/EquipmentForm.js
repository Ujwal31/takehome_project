import React, { useState, useEffect } from 'react';

const EQUIPMENT_TYPES = ['Machine', 'Vessel', 'Tank', 'Mixer'];
const STATUS_OPTIONS = ['Active', 'Inactive', 'Under Maintenance'];

function EquipmentForm({ onSubmit, onCancel, initialData }) {
    const [formData, setFormData] = useState({
        name: '',
        type: 'Machine',
        status: 'Active',
        lastCleanedDate: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="form-container">
            <h2>{initialData ? 'Edit Equipment' : 'Add New Equipment'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                    />
                </div>

                <div className="form-group">
                    <label>Type:</label>
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="input-field"
                    >
                        {EQUIPMENT_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Status:</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="input-field"
                    >
                        {STATUS_OPTIONS.map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Last Cleaned Date:</label>
                    <input
                        type="date"
                        name="lastCleanedDate"
                        value={formData.lastCleanedDate || ''}
                        onChange={handleChange}
                        className="input-field"
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">Save</button>
                    <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default EquipmentForm;
