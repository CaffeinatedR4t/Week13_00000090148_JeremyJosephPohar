const { combineReducers } = require('@reduxjs/toolkit');
const { uploadStatsReducer } = require('./uploadStats.slice');

const rootReducer = combineReducers({
  uploadStats: uploadStatsReducer,
});

module.exports = { rootReducer };
