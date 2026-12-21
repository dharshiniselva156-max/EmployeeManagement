const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

const Employee = mongoose.model('Employee', new mongoose.Schema({
  name: String,
  email: String,
  department: String,
  salary: Number
}));

// GET ALL
app.get('/api/employees', async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// ADD
app.post('/api/employees', async (req, res) => {
  const { name, email, department, salary } = req.body;

  if (!name || !email || !department) {
    return res.status(400).json({ message: "All fields required" });
  }

  // CI/CD EXAMPLE VALIDATION
  if (!salary || salary <= 0) {
    return res.status(400).json({ message: "Salary must be greater than 0" });
  }

  const emp = new Employee({ name, email, department, salary });
  await emp.save();
  res.json(emp);
});

// UPDATE
app.put('/api/employees/:id', async (req, res) => {
  const { name, email, department, salary } = req.body;

  if (!salary || salary <= 0) {
    return res.status(400).json({ message: "Salary must be greater than 0" });
  }

  const emp = await Employee.findByIdAndUpdate(req.params.id, { name, email, department, salary }, { new: true });
  res.json(emp);
});

// DELETE
app.delete('/api/employees/:id', async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));