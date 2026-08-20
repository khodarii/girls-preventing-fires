// functions/weather.js
exports.handler = async function(event, context) {
  const API_KEY = process.env.OPENWEATHER_API_KEY;
  
  if (!API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'API Key no configurada' })
    };
  }

  // Lee los parámetros (puede ser ciudad O coordenadas)
  const ciudad = event.queryStringParameters.ciudad;
  const lat = event.queryStringParameters.lat;
  const lon = event.queryStringParameters.lon;
  
  let url;
  if (lat && lon) {
    // Si vienen coordenadas, úsalas
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`;
  } else {
    // Si no, usa la ciudad (o default)
    const ciudadNombre = ciudad || 'Mexico City';
    url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudadNombre)}&appid=${API_KEY}&units=metric&lang=es`;
  }
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.cod !== 200) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: data.message || 'Error en OpenWeather' })
      };
    }
    
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};