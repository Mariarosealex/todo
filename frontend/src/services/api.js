import axios from 'axios';

axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;

// Add token to requests
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const API_BASE = "/api/todos";

export const getTodos = async () => {
  const res = await axios.get(API_BASE);
  return res.data;
};

export const createTodo = async ({ text, deadline }) => {
  const res = await axios.post(API_BASE, { 
    title: text,  // Backend expects 'title', frontend sends 'text'
    dueDate: deadline 
  });
  return res.data;
};

export const updateTodo = async (id, updates) => {
  // Map frontend fields to backend fields
  const backendUpdates = {};
  if (updates.text !== undefined) backendUpdates.title = updates.text;
  if (updates.completed !== undefined) backendUpdates.completed = updates.completed;
  
  const res = await axios.put(`${API_BASE}/${id}`, backendUpdates);
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await axios.delete(`${API_BASE}/${id}`);
  return res.data;
};
