# Weather-CLI-Tool

🌤 A simple **command-line weather tool** built with Node.js that fetches the current weather for any city using the [Open-Meteo API](https://open-meteo.com/).

---

## Features

- Shows **temperature**, **feels like**, **wind speed**, and **weather condition**.
- Uses **emojis** to indicate weather (sunny, cloudy, rain, snow, etc.).
- Handles **city name variations** and ensures valid city selection.
- Works cross-platform (Linux, macOS, Windows with Node.js).

---

## Demo Output

```
🌤 Weather Report — Leipzig
───────────────────────────
📍 Location : Berlin
🕒 Updated : 02:15

Condition : Partly Cloudy
Temperature : 4°C (feels like 2°C)
Wind Speed : 4 km/h
```


---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ayushsunil676-lang/Weather-CLI-Tool.git
cd Weather-CLI-Tool
```

2. Install dependencies (if any, e.g.,```node-fetch```):
```
npm install
```

## Usage

Run the CLI with a city name:
```
node weather.js Berlin
```

## License
[MIT](LICENSE)
