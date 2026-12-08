const fs = require('node:fs/promises');
const path = require('node:path');

const dataFile = path.resolve(process.env.DATA_FILE || path.join(__dirname, '../../data/tasks.json'));
let writeQueue = Promise.resolve();

async function ensureDataFile() {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, '[]\n', 'utf8');
  }
}

async function readAll() {
  await ensureDataFile();
  const content = await fs.readFile(dataFile, 'utf8');
  const tasks = JSON.parse(content);
  if (!Array.isArray(tasks)) throw new Error('data/tasks.json bir JSON dizisi olmalıdır.');
  return tasks;
}

function writeAll(tasks) {
  const operation = writeQueue.then(async () => {
    await ensureDataFile();
    const temporaryFile = `${dataFile}.tmp`;
    await fs.writeFile(temporaryFile, `${JSON.stringify(tasks, null, 2)}\n`, 'utf8');
    await fs.rename(temporaryFile, dataFile);
  });
  writeQueue = operation.catch(() => {});
  return operation;
}

module.exports = { readAll, writeAll };
