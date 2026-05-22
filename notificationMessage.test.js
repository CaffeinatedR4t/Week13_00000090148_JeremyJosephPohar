const test = require('node:test');
const assert = require('node:assert/strict');

const { buildUploadNotificationContent } = require('./lib/notificationMessage');

const counts = {
  storage: { success: 1, failed: 0 },
  database: { success: 1, failed: 0 },
  notification: { success: 0, failed: 0 },
};

test('builds a success notification with latitude, longitude, and operation counts', () => {
  const content = buildUploadNotificationContent({
    status: 'success',
    latitude: -6.2567,
    longitude: 106.6186,
    counts,
  });

  assert.deepEqual(content, {
    title: 'Upload Berhasil',
    body: 'Data berhasil masuk ke database. Latitude: -6.2567, Longitude: 106.6186. Storage S/F: 1/0, Database S/F: 1/0, Notifikasi S/F: 0/0',
  });
});

test('builds a failure notification with latitude, longitude, and operation counts', () => {
  const content = buildUploadNotificationContent({
    status: 'failure',
    latitude: -6.2567,
    longitude: 106.6186,
    counts: {
      storage: { success: 0, failed: 1 },
      database: { success: 0, failed: 0 },
      notification: { success: 0, failed: 0 },
    },
  });

  assert.deepEqual(content, {
    title: 'Upload Gagal',
    body: 'Data gagal masuk ke database. Latitude: -6.2567, Longitude: 106.6186. Storage S/F: 0/1, Database S/F: 0/0, Notifikasi S/F: 0/0',
  });
});
