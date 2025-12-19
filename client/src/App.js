import React, { useState, useEffect } from 'react';
import EquipmentTable from './components/EquipmentTable';
import EquipmentForm from './components/EquipmentForm';
import { fetchEquipment, createEquipment, updateEquipment, deleteEquipment } from './api';
import './App.css';

function App() {
    const [equipment, setEquipment] = useState([]);
    const [view, setView] = useState('list'); // 'list', 'add', 'edit'
    const [editingItem, setEditingItem] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadEquipment();
    }, []);

    const loadEquipment = async () => {
        try {
            const data = await fetchEquipment();
            setEquipment(data);
            setError(null);
        } catch (err) {
            setError('Failed to load equipment. Is the backend server running?');
        }
    };

    const handleAddClick = () => {
        setView('add');
        setEditingItem(null);
    };

    const handleEditClick = (item) => {
        setEditingItem(item);
        setView('edit');
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await deleteEquipment(id);
                loadEquipment();
            } catch (err) {
                setError('Failed to delete equipment');
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (view === 'add') {
                await createEquipment(formData);
            } else {
                await updateEquipment(editingItem.id, formData);
            }
            loadEquipment();
            setView('list');
            setEditingItem(null);
        } catch (err) {
            setError('Failed to save equipment');
        }
    };

    const handleCancel = () => {
        setView('list');
        setEditingItem(null);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Equipment Tracker</h1>
            </header>

            <main className="app-content">
                {error && <div className="error-message">{error}</div>}

                {view === 'list' && (
                    <>
                        <div className="actions-bar">
                            <button onClick={handleAddClick} className="btn btn-primary">
                                + Add Equipment
                            </button>
                        </div>
                        <EquipmentTable
                            equipment={equipment}
                            onEdit={handleEditClick}
                            onDelete={handleDeleteClick}
                        />
                    </>
                )}

                {(view === 'add' || view === 'edit') && (
                    <EquipmentForm
                        onSubmit={handleFormSubmit}
                        onCancel={handleCancel}
                        initialData={editingItem}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
