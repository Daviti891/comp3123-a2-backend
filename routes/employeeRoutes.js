const express = require('express');
const mongoose = require('mongoose');
const Employee = require('../models/Employee');

const router = express.Router();

// SEARCH (must come before /:id)
router.get('/search', async (req, res) => {
  try {
    const { department, position, name } = req.query;
    const filter = {};
    if (department) filter.department = new RegExp(department, 'i');
    if (position) filter.position = new RegExp(position, 'i');
    if (name) {
      filter.$or = [
        { first_name: new RegExp(name, 'i') },
        { last_name: new RegExp(name, 'i') },
      ];
    }
    res.status(200).json(await Employee.find(filter));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    res.status(200).json(await Employee.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: 'Invalid employee id' });
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(emp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE
router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Employee.create(req.body));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: 'Invalid employee id' });
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(emp);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: 'Invalid employee id' });
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
