const Todo = require('../src/todo');

let todo;
beforeEach(() => {
  todo = new Todo();
});

test('Добавление задачи', () => {
  const task = todo.addTask('Написать отчет по тестированию');
  expect(task.name).toBe('Написать отчет по тестированию');
  expect(todo.tasks.length).toBe(1);
});

test('Добавление пустой задачи должно выбросить ошибку', () => {
  expect(() => todo.addTask('')).toThrow('Invalid task');
});

test('Удаление задачи', () => {
  const task = todo.addTask('Написать отчет по Allure');
  const removed = todo.removeTask(task.id);
  expect(removed.id).toBe(task.id);
  expect(todo.tasks.length).toBe(0);
});

test('Удаление несуществующей задачи выбрасывает ошибку', () => {
  expect(() => todo.removeTask(123)).toThrow('Task not found');
});

test('Пометка задачи выполненной', () => {
  const task = todo.addTask('Сходить в магазин');
  const completed = todo.completeTask(task.id);
  expect(completed.done).toBe(true);
});

test('Пометка несуществующей задачи выбрасывает ошибку', () => {
  expect(() => todo.completeTask(999)).toThrow('Task not found');
});

test('Получение всех задач', () => {
  todo.addTask('Задача 1');
  todo.addTask('Задача 2');
  expect(todo.getTasks().length).toBe(2);
});

test('Фильтр выполненных задач', () => {
  const t1 = todo.addTask('Задача 1');
  const t2 = todo.addTask('Задача 2');
  todo.completeTask(t1.id);
  const doneTasks = todo.getTasks('done');
  expect(doneTasks.length).toBe(1);
  expect(doneTasks[0].id).toBe(t1.id);
});

test('Фильтр невыполненных задач', () => {
  const t1 = todo.addTask('Задача 1');
  const t2 = todo.addTask('Задача 2');
  todo.completeTask(t1.id);
  const pendingTasks = todo.getTasks('pending');
  expect(pendingTasks.length).toBe(1);
  expect(pendingTasks[0].id).toBe(t2.id);
});

// Функциональные тесты
test('Добавление + удаление задачи', () => {
  const task = todo.addTask('Подготовить отчет по Allure');
  todo.removeTask(task.id);
  expect(todo.tasks.length).toBe(0);
});

test('Добавление + выполнение задачи', () => {
  const task = todo.addTask('Реализовать юнит-тесты для Todo');
  todo.completeTask(task.id);
  expect(todo.tasks[0].done).toBe(true);
});