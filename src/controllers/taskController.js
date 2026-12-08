const taskService = require('../services/taskService');

async function list(req, res, next) {
  try {
    const result = await taskService.list(req.query);
    res.json(result);
  } catch (error) { next(error); }
}

async function create(req, res, next) {
  try {
    const task = await taskService.create(req.body);
    res.status(201).json({ data: task });
  } catch (error) { next(error); }
}

async function getById(req, res, next) {
  try { res.json({ data: await taskService.getById(req.params.id) }); }
  catch (error) { next(error); }
}

async function update(req, res, next) {
  try { res.json({ data: await taskService.update(req.params.id, req.body) }); }
  catch (error) { next(error); }
}

async function remove(req, res, next) {
  try {
    const deleted = await taskService.remove(req.params.id);
    res.json({ message: 'Görev silindi.', data: deleted });
  } catch (error) { next(error); }
}

module.exports = { list, create, getById, update, remove };
