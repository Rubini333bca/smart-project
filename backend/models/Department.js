const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  dept_name: String
});

module.exports = mongoose.model('Department', departmentSchema);