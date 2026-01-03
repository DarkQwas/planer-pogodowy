export async function fetchCurrentWeather(lat, lng) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("API error: " + res.status);
  }

  const data = await res.json();

  return {
    temperature: data.current_weather.temperature,
    code: data.current_weather.weathercode
  };
}