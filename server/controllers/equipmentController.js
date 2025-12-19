const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'equipment.json');

// Helper to read data
const readData = () => {
    const jsonData = fs.readFileSync(dataPath);
    return JSON.parse(jsonData);
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

exports.getAllEquipment = (req, res) => {
    try {
        const equipment = readData();
        res.json(equipment);
    } catch (error) {
        res.status(500).json({ message: 'Error reading data' });
    }
};

exports.createEquipment = (req, res) => {
    try {
        const { name, type, status, lastCleanedDate } = req.body;

        // Basic validation
        if (!name || !type || !status) {
            return res.status(400).json({ message: 'Name, type, and status are required' });
        }

        const equipment = readData();
        const newId = Date.now().toString(); // Simple ID generation

        const newItem = {
            id: newId,
            name,
            type,
            status,
            lastCleanedDate: lastCleanedDate || null
        };

        equipment.push(newItem);
        writeData(equipment);

        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: 'Error saving data' });
    }
};

exports.updateEquipment = (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, status, lastCleanedDate } = req.body;

        const equipment = readData();
        const index = equipment.findIndex(item => item.id === id);

        if (index === -1) {
            return res.status(404).json({ message: 'Equipment not found' });
        }

        // Update fields
        const updatedItem = {
            ...equipment[index],
            name: name || equipment[index].name,
            type: type || equipment[index].type,
            status: status || equipment[index].status,
            lastCleanedDate: lastCleanedDate !== undefined ? lastCleanedDate : equipment[index].lastCleanedDate
        };

        equipment[index] = updatedItem;
        writeData(equipment);

        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: 'Error updating data' });
    }
};

exports.deleteEquipment = (req, res) => {
    try {
        const { id } = req.params;
        let equipment = readData();

        const initialLength = equipment.length;
        equipment = equipment.filter(item => item.id !== id);

        if (equipment.length === initialLength) {
            return res.status(404).json({ message: 'Equipment not found' });
        }

        writeData(equipment);
        res.json({ message: 'Equipment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting data' });
    }
};
