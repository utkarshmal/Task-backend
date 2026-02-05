const Task = require("../models/Task");


exports.createTask = async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    user: req.user.id,
  });
  res.status(201).json(task);
};


exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
};


exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;

  
  const task = await Task.findOneAndUpdate(
    { _id: id, user: req.user.id },
    { title },
    { new: true }
  );

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};


exports.deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id, 
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task deleted" });
};
