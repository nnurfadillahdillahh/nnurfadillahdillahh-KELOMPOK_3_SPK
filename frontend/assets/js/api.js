const API_BASE_URL = 'https://[nama-backend-anda].vercel.app'; 

async function requestRecommendation(weights) {
  const response = await fetch(`${API_BASE_URL}/rekomendasi/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bobot: weights }),
  });

  const result = await response.json();
  if (!response.ok) {
    const detail = result.detail;
    throw new Error(
      Array.isArray(detail) 
        ? detail.map(d => `${d.loc?.join('.')}: ${d.msg}`).join(', ')
        : (detail || 'Gagal menghitung rekomendasi')
    );
  }

  localStorage.setItem('nutrifish_recommendation', JSON.stringify(result));
  return result;
}

async function fetchIkanList() {
  const response = await fetch(`${API_BASE_URL}/ikan`);
  const result = await response.json();
  if (!response.ok) throw new Error('Gagal mengambil data ikan');
  return result;
}