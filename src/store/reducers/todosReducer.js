import { ADD_TODO, TOGGLE_TODO, DELETE_TODO } from '../actions/todosActions';

const initialState = { items: [] };

const todosReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TODO:
      return { ...state, items: [...state.items, action.payload] };
    case TOGGLE_TODO:
      return {
        ...state,
        items: state.items.map((todo) =>
          todo.id === action.payload ? { ...todo, done: !todo.done } : todo
        ),
      };
    case DELETE_TODO:
      return { ...state, items: state.items.filter((todo) => todo.id !== action.payload) };
    default:
      return state;
  }
};

export default todosReducer;
