export const loggerMiddleware = (store) => (next) => (action) => {
  console.group(`[Redux Action] ${action.type}`);
  console.log("Payload:", action.payload);
  console.log("Стан ДО:", store.getState());
  const result = next(action);
  console.log("Стан ПІСЛЯ:", store.getState());
  console.groupEnd();
  return result;
};
