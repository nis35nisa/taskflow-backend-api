const { randomUUID } = require('node:crypto');
const store = require('./taskStore');
const HttpError = require('../utils/HttpError');

const priorities = ['low', 'medium', 'high'];
const statuses = ['pending', 'in-progress', 'completed'];

async function list(filters = {}) {
  let tasks = await store.readAll();
  if (filters.status) tasks = tasks.filter((task) => task.status === filters.status);
  if (filters.priority) tasks = tasks.filter((task) => task.priority === filters.priority);
  if (filters.assignee) tasks = tasks.filter((task) => task.assignee.toLowerCase() === filters.assignee.toLowerCase());
  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase();
    tasks = tasks.filter((task) => `${task.title} ${task.description}`.toLowerCase().includes(keyword));
  }

  const allowedSortFields = ['createdAt', 'updatedAt', 'title', 'priority', 'status'];
  const sortBy = allowedSortFields.includes(filters.sortBy) ? filters.sortBy : 'createdAt';
  const direction = filters.order === 'asc' ? 1 : -1;
  tasks.sort((a, b) => String(a[sortBy]).localeCompare(String(b[sortBy])) * direction);

  const page = Math.max(1, Number.parseInt(filters.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(filters.limit, 10) || 20));
  const total = tasks.length;
  tasks = tasks.slice((page - 1) * limit, page * limit);
  return { data: tasks, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
}

async function getById(id) {
  const task = (await store.readAll()).find((item) => item.id === id);
  if (!task) throw new HttpError(404, 'Görev bulunamadı.');
  return task;
}

async function create(input) {
  const tasks = await store.readAll();
  const now = new Date().toISOString();
  const task = {
    id: randomUUID(),
    title: input.title.trim(),
    description: input.description.trim(),
    priority: input.priority,
    assignee: input.assignee.trim(),
    status: input.status || 'pending',
    createdAt: now,
    updatedAt: now
  };
  tasks.push(task);
  await store.writeAll(tasks);
  return task;
}

async function update(id, input) {
  const tasks = await store.readAll();
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) throw new HttpError(404, 'Görev bulunamadı.');
  const current = tasks[index];
  tasks[index] = {
    ...current,
    ...(input.title !== undefined && { title: input.title.trim() }),
    ...(input.description !== undefined && { description: input.description.trim() }),
    ...(input.priority !== undefined && { priority: input.priority }),
    ...(input.assignee !== undefined && { assignee: input.assignee.trim() }),
    ...(input.status !== undefined && { status: input.status }),
    updatedAt: new Date().toISOString()
  };
  await store.writeAll(tasks);
  return tasks[index];
}

async function remove(id) {
  const tasks = await store.readAll();
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) throw new HttpError(404, 'Görev bulunamadı.');
  const [deleted] = tasks.splice(index, 1);
  await store.writeAll(tasks);
  return deleted;
}

module.exports = { list, getById, create, update, remove, priorities, statuses };
