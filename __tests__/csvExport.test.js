/**
 * @jest-environment jsdom
 */
const { convertToCSV, downloadCSV } = require('../js/csvExport');

describe('convertToCSV', () => {
  it('converts a single-row dataset', () => {
    const data = [{ a: '1', b: '2' }];
    const csv = convertToCSV(data);
    expect(csv).toBe('a,b\n1,2');
  });

  it('converts a multi-row dataset', () => {
    const data = [
      { name: 'Alice', score: '90' },
      { name: 'Bob', score: '85' },
    ];
    const csv = convertToCSV(data);
    const lines = csv.split('\n');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe('name,score');
    expect(lines[1]).toBe('Alice,90');
    expect(lines[2]).toBe('Bob,85');
  });

  it('uses the keys of the first object as headers', () => {
    const data = [{ x: '1', y: '2', z: '3' }];
    const csv = convertToCSV(data);
    expect(csv.split('\n')[0]).toBe('x,y,z');
  });

  it('handles Chinese characters', () => {
    const data = [{ '指标': '专注度', '平均值': '80%' }];
    const csv = convertToCSV(data);
    expect(csv).toContain('指标,平均值');
    expect(csv).toContain('专注度,80%');
  });
});

describe('downloadCSV', () => {
  it('creates and clicks a download link', () => {
    const clickSpy = jest.fn();
    const createElementOriginal = document.createElement.bind(document);

    jest.spyOn(document, 'createElement').mockImplementation((tag) => {
      const el = createElementOriginal(tag);
      if (tag === 'a') {
        el.click = clickSpy;
      }
      return el;
    });

    global.URL.createObjectURL = jest.fn(() => 'blob:test');

    downloadCSV('a,b\n1,2', 'test.csv');

    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(URL.createObjectURL).toHaveBeenCalled();

    document.createElement.mockRestore();
  });
});
