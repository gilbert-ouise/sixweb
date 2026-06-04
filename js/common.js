/**
 * Shared utility functions for the Academic Warning System.
 */

// ---------------------------------------------------------------------------
// API helper
// ---------------------------------------------------------------------------

const API_BASE_URL = 'http://localhost:8080/api';

async function fetchAPI(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    };
    if (data) {
        options.body = JSON.stringify(data);
    }
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

// ---------------------------------------------------------------------------
// Statistics
// ---------------------------------------------------------------------------

function calculateStats(data) {
    return {
        avg: data.reduce((a, b) => a + b, 0) / data.length,
        max: Math.max(...data),
        min: Math.min(...data)
    };
}

function buildAnalysisStats(analysisData) {
    return {
        focus: calculateStats(analysisData.focus),
        fatigue: calculateStats(analysisData.fatigue),
        distraction: calculateStats(analysisData.distraction)
    };
}

// ---------------------------------------------------------------------------
// CSV export
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// Warning-level helpers
// ---------------------------------------------------------------------------

function getWarningLevelByScore(score) {
    if (score < 50) return '\u91cd\u5ea6\u9884\u8b66';
    if (score < 60) return '\u4e2d\u5ea6\u9884\u8b66';
    if (score < 65) return '\u8f7b\u5ea6\u9884\u8b66';
    return '\u6b63\u5e38';
}

function renderWarningLevelBadge(level) {
    if (level === '\u91cd\u5ea6\u9884\u8b66') return '<span class="badge bg-danger">\u91cd\u5ea6\u9884\u8b66</span>';
    if (level === '\u4e2d\u5ea6\u9884\u8b66') return '<span class="badge bg-warning text-dark">\u4e2d\u5ea6\u9884\u8b66</span>';
    if (level === '\u8f7b\u5ea6\u9884\u8b66') return '<span class="badge bg-info text-dark">\u8f7b\u5ea6\u9884\u8b66</span>';
    return '<span class="badge bg-success">\u6b63\u5e38</span>';
}

function getRowBgClass(level) {
    if (level === '\u91cd\u5ea6\u9884\u8b66') return 'table-danger';
    if (level === '\u4e2d\u5ea6\u9884\u8b66') return 'table-warning';
    if (level === '\u8f7b\u5ea6\u9884\u8b66') return 'table-info';
    if (level === '\u6b63\u5e38') return 'table-success';
    return '';
}

// ---------------------------------------------------------------------------
// Status badge helpers (classroom monitor & analysis results)
// ---------------------------------------------------------------------------

function getStatusBadge(value, type) {
    if (type === 'focus') {
        if (value >= 80) return '<span class="badge bg-success">\u4f18\u79c0</span>';
        if (value >= 60) return '<span class="badge bg-primary">\u826f\u597d</span>';
        if (value >= 40) return '<span class="badge bg-warning">\u4e00\u822c</span>';
        return '<span class="badge bg-danger">\u9700\u5173\u6ce8</span>';
    }
    // fatigue
    if (value <= 30) return '<span class="badge bg-success">\u6b63\u5e38</span>';
    if (value <= 50) return '<span class="badge bg-primary">\u8f7b\u5ea6</span>';
    if (value <= 70) return '<span class="badge bg-warning">\u4e2d\u5ea6</span>';
    return '<span class="badge bg-danger">\u91cd\u5ea6</span>';
}

function getDistractionBadge(value) {
    const level = Math.round(value);
    const labels = ['\u4e13\u6ce8', '\u8f7b\u5ea6\u5206\u5fc3', '\u4e2d\u5ea6\u5206\u5fc3', '\u91cd\u5ea6\u5206\u5fc3'];
    const colors = ['success', 'primary', 'warning', 'danger'];
    return `<span class="badge bg-${colors[level]}">${labels[level]}</span>`;
}
