class Todo {
  constructor() {
    this.tasks = [];
  }

  addTask(task) {
    if (!task || typeof task !== 'string') throw new Error('Invalid task');
    const newTask = { id: Date.now(), name: task, done: false };
    this.tasks.push(newTask);
    return newTask;
  }

  removeTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Task not found');
    return this.tasks.splice(index, 1)[0];
  }

  completeTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    task.done = true;
    return task;
  }

  getTasks(filter = 'all') {
    if (filter === 'done') return this.tasks.filter(t => t.done);
    if (filter === 'pending') return this.tasks.filter(t => !t.done);
    return this.tasks;
  }
}

module.exports = Todo;