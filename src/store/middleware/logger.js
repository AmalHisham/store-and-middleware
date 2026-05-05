/**
 * Custom logging middleware
 * Logs every dispatched action and the resulting state to the console.
 */
const logger = (store) => (next) => (action) => {
  console.group(`%c Action: ${action.type}`, 'color: #4CAF50; font-weight: bold;');
  console.log('%c Previous State:', 'color: #9E9E9E; font-weight: bold;', store.getState());
  console.log('%c Action Payload:', 'color: #03A9F4; font-weight: bold;', action);

  const result = next(action);

  console.log('%c Next State:    ', 'color: #4CAF50; font-weight: bold;', store.getState());
  console.groupEnd();

  return result;
};

export default logger;
