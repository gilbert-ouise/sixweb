/**
 * CSV conversion and download utilities.
 *
 * Extracted from test.html for testability.
 */

function convertToCSV(data) {
  const headers = Object.keys(data[0]);
  const rows = data.map(obj => headers.map(header => obj[header]));
  return [headers, ...rows].map(row => row.join(',')).join('\n');
}

function downloadCSV(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { convertToCSV, downloadCSV };
}
