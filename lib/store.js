const { configureStore } = require('@reduxjs/toolkit');
const { rootReducer } = require('./rootReducer');

const store = configureStore({
  reducer: rootReducer,
});

module.exports = { store };
