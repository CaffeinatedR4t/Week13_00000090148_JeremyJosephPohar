function formatCoordinate(value) {
  return Number.isFinite(value) ? String(value) : 'Tidak tersedia';
}

function formatServiceCount(counts, service) {
  const serviceCounts = counts?.[service] || { success: 0, failed: 0 };

  return `${serviceCounts.success}/${serviceCounts.failed}`;
}

function buildUploadNotificationContent({ status, latitude, longitude, counts }) {
  const isSuccess = status === 'success';

  return {
    title: isSuccess ? 'Upload Berhasil' : 'Upload Gagal',
    body: `Data ${isSuccess ? 'berhasil' : 'gagal'} masuk ke database. Latitude: ${formatCoordinate(latitude)}, Longitude: ${formatCoordinate(longitude)}. Storage S/F: ${formatServiceCount(counts, 'storage')}, Database S/F: ${formatServiceCount(counts, 'database')}, Notifikasi S/F: ${formatServiceCount(counts, 'notification')}`,
  };
}

module.exports = { buildUploadNotificationContent };
