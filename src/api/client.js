// API adresi .env.local içindeki VITE_API_URL'den gelir.
// Sondaki "/" silinir; silinmezse adres "http://localhost:5050//api/..." olur ve backend 404 döner.
export const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5050'
).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Backend hata yanıtı ProblemDetails biçimindedir: title, detail ve (400'de) errors alanları.
async function readError(response) {
  try {
    const problem = await response.json();
    if (problem.errors) return Object.values(problem.errors).flat().join(' ');
    return problem.detail || problem.title || '';
  } catch {
    return '';
  }
}

async function request(path, options) {
  let response;
  try {
    response = await fetch(API_URL + path, options);
  } catch {
    throw new ApiError(
      `API'ye ulaşılamadı (${API_URL}). Backend çalışıyor mu?`,
      0
    );
  }

  if (!response.ok) {
    const message = await readError(response);
    throw new ApiError(
      message || `İstek başarısız oldu (HTTP ${response.status}).`,
      response.status
    );
  }

  return response.status === 204 ? null : response.json();
}

// Aynı anda aynı adrese giden GET istekleri tek bir ağ isteğinde birleştirilir.
// Örneğin geliştirme modundaki StrictMode, effect'leri iki kez çalıştırır;
// bu birleştirme olmasa Network sekmesinde her istek iki kez görünürdü.
const pendingGets = new Map();

export function apiGet(path) {
  if (pendingGets.has(path)) return pendingGets.get(path);

  const promise = request(path).finally(() => pendingGets.delete(path));
  pendingGets.set(path, promise);
  return promise;
}

export function apiSend(method, path, body) {
  return request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    // DELETE gövdesiz gider: JSON.stringify(undefined) yine undefined'dır.
    body: JSON.stringify(body)
  });
}
