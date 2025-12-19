const express = require('express');
const router = express.Router();
const equipmentController = require('../controllers/equipmentController');

// GET all equipment
router.get('/', equipmentController.getAllEquipment);

// POST new equipment
router.post('/', equipmentController.createEquipment);

// PUT update equipment
router.put('/:id', equipmentController.updateEquipment);

// DELETE equipment
router.delete('/:id', equipmentController.deleteEquipment);

module.exports = router;
