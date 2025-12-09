const db = require('../database');
const { v4: uuidv4 } = require('uuid');

// Listar todas as tarefas
const getAllTasks = (req, res) => {
  try {
    const tasks = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC').all();
    
    // Converter completed para boolean
    const formattedTasks = tasks.map(task => ({
      ...task,
      completed: Boolean(task.completed)
    }));
    
    res.json(formattedTasks);
  } catch (error) {
    console.error('Erro ao buscar tarefas:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Buscar uma tarefa por ID
const getTaskById = (req, res) => {
  try {
    const { id } = req.params;
    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    res.json({
      ...task,
      completed: Boolean(task.completed)
    });
  } catch (error) {
    console.error('Erro ao buscar tarefa:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Criar nova tarefa
const createTask = (req, res) => {
  try {
    const { title, description } = req.body;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'O título é obrigatório' });
    }
    
    const id = uuidv4();
    const now = new Date().toISOString();
    
    const stmt = db.prepare(`
      INSERT INTO tasks (id, title, description, completed, created_at, updated_at)
      VALUES (?, ?, ?, 0, ?, ?)
    `);
    
    stmt.run(id, title.trim(), description?.trim() || '', now, now);
    
    const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    
    res.status(201).json({
      ...newTask,
      completed: Boolean(newTask.completed)
    });
  } catch (error) {
    console.error('Erro ao criar tarefa:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Atualizar tarefa existente
const updateTask = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    
    const existingTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    
    if (!existingTask) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    const updatedTitle = title !== undefined ? title.trim() : existingTask.title;
    const updatedDescription = description !== undefined ? description.trim() : existingTask.description;
    const updatedCompleted = completed !== undefined ? (completed ? 1 : 0) : existingTask.completed;
    const now = new Date().toISOString();
    
    if (!updatedTitle || updatedTitle === '') {
      return res.status(400).json({ error: 'O título é obrigatório' });
    }
    
    const stmt = db.prepare(`
      UPDATE tasks 
      SET title = ?, description = ?, completed = ?, updated_at = ?
      WHERE id = ?
    `);
    
    stmt.run(updatedTitle, updatedDescription, updatedCompleted, now, id);
    
    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    
    res.json({
      ...updatedTask,
      completed: Boolean(updatedTask.completed)
    });
  } catch (error) {
    console.error('Erro ao atualizar tarefa:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

// Deletar tarefa
const deleteTask = (req, res) => {
  try {
    const { id } = req.params;
    
    const existingTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    
    if (!existingTask) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
    
    res.json({ message: 'Tarefa deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar tarefa:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};

