# Weather-CLI-Tool

![Node.js](https://img.shields.io/badge/Node.js-20.20.1-green)
![License](https://img.shields.io/badge/license-MIT-green)
![CLI](https://img.shields.io/badge/CLI-Command%20Line-blue)
![Open-Meteo API](https://img.shields.io/badge/Open--Meteo-API-lightgrey)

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
🌤 Weather Report — Berlin
───────────────────────────
📍 Location : Berlin
🕒 Updated : 02:15

Condition : Partly Cloudy
Temperature : 4°C (feels like 2°C)
Wind Speed : 4 km/h
```


---
## Dependencies

Node.js 20+ – required to run the CLI (includes built-in fetch for API requests).

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ayushsunil676-lang/Weather-CLI-Tool.git
cd Weather-CLI-Tool
```

## Usage

Run the CLI with a city name:
```
node weather.js <Enter your desired city here>
```

## License
[MIT](LICENSE)
