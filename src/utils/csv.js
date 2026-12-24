// Satırları Excel'in Türkçe ayarla açabildiği CSV dosyası olarak indirir (UTF-8 BOM, ";" ayırıcı).
export function downloadCsv(fileName, rows) {
  const text = rows.map((row) => row.map(toCell).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff', text], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function toCell(value) {
  if (typeof value === 'number') return String(value).replace('.', ',');
  // =, +, -, @ ile başlayan metni Excel formül sanır; baştaki tırnak bunu engeller.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}
