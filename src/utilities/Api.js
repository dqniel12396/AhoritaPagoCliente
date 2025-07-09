export const apiFetch = async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');
  
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
        ...options.headers,
      },
    };
  
    const response = await fetch(`https://api.example.com${endpoint}`, config);
    const data = await response.json();
  
    if (!response.ok) throw new Error(data.message || 'Error en la petición');
    return data;
  };
  