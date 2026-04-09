# Weather Forecasting App

A modern, responsive weather application built with React and Vite. Get real-time weather information for any city or your current location using the OpenWeatherMap API.

## Features

- 🌤️ Real-time weather data
- 📍 Current location detection
- 🔍 Search by city name
- 📱 Responsive design
- ⚡ Fast and lightweight (built with Vite)
- 🎨 Clean, modern UI

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **OpenWeatherMap API** - Weather data provider
- **CSS** - Styling
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- OpenWeatherMap API key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/darshilnavadiya55-gif/Weather-Forecasting.git
   cd Weather-Forecasting
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your OpenWeatherMap API key:
   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── ErrorDisplay.jsx
│   ├── GrantLocation.jsx
│   ├── Loading.jsx
│   ├── SearchForm.jsx
│   └── WeatherDisplay.jsx
├── hooks/
│   └── useWeather.js
├── utils/
│   └── formatters.js
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## API Usage

This app uses the OpenWeatherMap API. Get your free API key at [OpenWeatherMap](https://openweathermap.org/api).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
