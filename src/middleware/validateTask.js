const { priorities, statuses } = require('../services/taskService');

function validateTask({ partial = false } = {}) {
  return (req, res, next) => {
    const errors = [];
    const body = req.body || {};
    const required = ['title', 'description', 'priority', 'assignee'];

    for (const field of required) {
      if ((!partial || body[field] !== undefined) && (typeof body[field] !== 'string' || !body[field].trim())) {
        errors.push(`${field} boş olmayan bir metin olmalıdır.`);
      }
    }
    if (typeof body.title === 'string' && body.title.trim().length > 120) errors.push('title en fazla 120 karakter olabilir.');
    if (typeof body.description === 'string' && body.description.length > 2000) errors.push('description en fazla 2000 karakter olabilir.');
    if (typeof body.assignee === 'string' && body.assignee.trim().length > 120) errors.push('assignee en fazla 120 karakter olabilir.');
    if (body.priority !== undefined && !priorities.includes(body.priority)) errors.push(`priority şu değerlerden biri olmalıdır: ${priorities.join(', ')}.`);
    if (body.status !== undefined && !statuses.includes(body.status)) errors.push(`status şu değerlerden biri olmalıdır: ${statuses.join(', ')}.`);

    const allowed = new Set([...required, 'status']);
    for (const field of Object.keys(body)) if (!allowed.has(field)) errors.push(`${field} alanına izin verilmiyor.`);
    if (partial && Object.keys(body).length === 0) errors.push('Güncellenecek en az bir alan gönderilmelidir.');

    if (errors.length) return res.status(400).json({ error: 'Geçersiz istek.', details: errors });
    next();
  };
}

module.exports = validateTask;
