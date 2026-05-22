const test = require('node:test');
const assert = require('node:assert/strict');

const {
  uploadStatsReducer,
  recordOperationResult,
  selectUploadStats,
} = require('./uploadStats.slice');

test('records successful and failed operation counts per service', () => {
  let state = uploadStatsReducer(undefined, { type: '@@init' });

  state = uploadStatsReducer(
    state,
    recordOperationResult({ service: 'storage', status: 'success' })
  );
  state = uploadStatsReducer(
    state,
    recordOperationResult({ service: 'database', status: 'failed' })
  );
  state = uploadStatsReducer(
    state,
    recordOperationResult({ service: 'notification', status: 'success' })
  );

  assert.deepEqual(selectUploadStats({ uploadStats: state }), {
    storage: { success: 1, failed: 0 },
    database: { success: 0, failed: 1 },
    notification: { success: 1, failed: 0 },
  });
});
