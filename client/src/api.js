const API_URL = 'http://localhost:5000/api/equipment';

export const fetchEquipment = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch equipment');
    }
    return response.json();
};

export const createEquipment = async (equipment) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(equipment),
    });
    if (!response.ok) {
        throw new Error('Failed to create equipment');
    }
    return response.json();
};

export const updateEquipment = async (id, equipment) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(equipment),
    });
    if (!response.ok) {
        throw new Error('Failed to update equipment');
    }
    return response.json();
};

export const deleteEquipment = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error('Failed to delete equipment');
    }
    return response.json();
};
