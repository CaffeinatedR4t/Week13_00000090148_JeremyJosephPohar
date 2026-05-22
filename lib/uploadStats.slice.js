const { createSlice } = require('@reduxjs/toolkit');

const initialServiceStats = {
  success: 0,
  failed: 0,
};

const initialState = {
  storage: { ...initialServiceStats },
  database: { ...initialServiceStats },
  notification: { ...initialServiceStats },
};

const uploadStatsSlice = createSlice({
  name: 'uploadStats',
  initialState,
  reducers: {
    recordOperationResult: (state, action) => {
      const { service, status } = action.payload;

      if (!state[service] || state[service][status] === undefined) {
        return;
      }

      state[service][status] += 1;
    },
    resetUploadStats: () => initialState,
  },
});

const selectUploadStats = state => state.uploadStats;

module.exports = {
  recordOperationResult: uploadStatsSlice.actions.recordOperationResult,
  resetUploadStats: uploadStatsSlice.actions.resetUploadStats,
  selectUploadStats,
  uploadStatsReducer: uploadStatsSlice.reducer,
};
