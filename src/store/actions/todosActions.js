// Action Types
export const ADD_TODO    = 'todos/ADD_TODO';
export const TOGGLE_TODO = 'todos/TOGGLE_TODO';
export const DELETE_TODO = 'todos/DELETE_TODO';

// Action Creators
export const addTodo    = (text) => ({ type: ADD_TODO,    payload: { id: Date.now(), text, done: false } });
export const toggleTodo = (id)   => ({ type: TOGGLE_TODO, payload: id });
export const deleteTodo = (id)   => ({ type: DELETE_TODO, payload: id });
