const mongoose = require('mongoose');
const Task = mongoose.model('Tasks');

// GET ALL TASKS
exports.list_all_tasks = async (req, res) => {
  try {
    const tasks = await Task.find({});
    res.json(tasks);
  } catch (err) {
    res.status(500).send(err);
  }
};

// CREATE A TASK
exports.create_a_task = async (req, res) => {
  try {
    const newTask = new Task(req.body);
    const task = await newTask.save();
    res.json(task);
  } catch (err) {
    res.status(500).send(err);
  }
};

// GET ONE TASK
exports.read_a_task = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    res.json(task);
  } catch (err) {
    res.status(500).send(err);
  }
};

// UPDATE A TASK
exports.update_a_task = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.taskId },
      req.body,
      { new: true }
    );
    res.json(task);
  } catch (err) {
    res.status(500).send(err);
  }
};

// DELETE A TASK
exports.delete_a_task = async (req, res) => {
  try {
    await Task.deleteOne({ _id: req.params.taskId });
    res.json({ message: 'Task successfully deleted' });
  } catch (err) {
    res.status(500).send(err);
  }
};
    