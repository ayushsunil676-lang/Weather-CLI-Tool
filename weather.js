const city = process.argv[2];

if (!city) {
  console.log("Please provide a city name.");
  process.exit(1);
}

//Map Open-Meteo weather codes to description and day/night emojis

function getWeatherIcon(code) {
  if (code === 0) return "☀️ Clear";
  if ([1,2,3].includes(code)) return "🌤 Partly Cloudy";
  if ([45,48].includes(code)) return "🌫 Fog";
  if ([51,53,55].includes(code)) return "🌦 Drizzle";
  if ([61,63,65].includes(code)) return "🌧 Rain";
  if ([71,73,75].includes(code)) return "❄️ Snow";
  if ([80,81,82].includes(code)) return "🌧 Rain Showers";
  if ([95,96,99].includes(code)) return "⛈ Thunderstorm";
  return "🌈 Unknown";
}

async function getCoordinates() {
  try {
    //Fetch coordinates
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
    const geoResp = await fetch(geoUrl);
    const geoData = await geoResp.json();

    if (!geoData.results || geoData.results.length === 0) {
      console.log("City not found.");
      return;
    }

const location = geoData.results.find(r =>
  r.feature_code?.startsWith("PPL") &&
  r.population && r.population > 0
);

if (!location) {
  console.log("No valid city found. Please enter a real city name.");
  return;
}

    //Fetch weather data including apparent temperature and sunrise/sunset

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&hourly=apparent_temperature&daily=sunrise,sunset&timezone=auto`;
    const weatherResp = await fetch(weatherUrl);
    const weatherData = await weatherResp.json();

    const current = weatherData.current_weather;
    const temperature = Math.round(current.temperature);
    const windspeed = Math.round(current.windspeed);
    const weathercode = current.weathercode;

    //Determine "feels like"

    const currentHour = new Date(current.time).getHours();
    const hourlyTime = weatherData.hourly.time;
    const hourlyFeels = weatherData.hourly.apparent_temperature;
    const index = hourlyTime.findIndex(t => new Date(t).getHours() === currentHour);
    const feelsLike = index !== -1 ? Math.round(hourlyFeels[index]) : temperature;

    //Determine if it’s day or night
    const sunrise = new Date(weatherData.daily.sunrise[0]).getHours();
    const sunset = new Date(weatherData.daily.sunset[0]).getHours();
    const isDay = currentHour >= sunrise && currentHour < sunset;

    //Get icon and text
    const iconText = getWeatherIcon(weathercode, isDay);
    const [emoji, ...textParts] = iconText.split(" ");
    const text = textParts.join(" ");

    // Final formatted output
       console.log(`${emoji}  Weather Report — ${location.name}`);
    console.log("───────────────────────────");
    console.log(`📍 Location  : ${location.name}`);
    console.log(`🕒 Updated   : ${current.time.slice(11,16)}`);
    console.log("");
    console.log(`Condition   : ${text}`);
    console.log(`Temperature : ${temperature}°C (feels like ${feelsLike}°C)`);
    console.log(`Wind Speed  : ${windspeed} km/h`);

  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}

getCoordinates();