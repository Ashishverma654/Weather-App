# 🌤️ SkyGlass: Minimalist Weather App

SkyGlass is a modern, responsive weather application built with vanilla web technologies. It provides real-time weather information with a premium, glassmorphism-inspired user interface.

![SkyGlass Preview](images/clear.jpg)

## 🚀 Features

- **Real-Time Data**: Fetches live weather conditions using the OpenWeatherMap API.
- **Location-Based Search**: Instantly find weather info for any city globally.
- **Glassmorphism Design**: A sleek, translucent UI with backdrop-blur effects for a premium feel.
- **Dynamic Imagery**: Automatically switches weather icons and backgrounds based on the current weather condition (Clear, Rain, Snow, Mist, etc.).
- **Comprehensive Details**: Displays temperature, weather description, humidity levels, and wind speed.
- **Robust Error Handling**: Gracefully handles invalid location entries with a custom 404 state and informative illustrations.
- **Fully Responsive**: Optimized for various screen sizes, ensuring a consistent experience across desktop and mobile.

## 🛠️ Tech Stack

- **Core**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **API**: [OpenWeatherMap API](https://openweathermap.org/api)
- **Icons**: [Boxicons](https://boxicons.com/)
- **Typography**: [Google Fonts (Poppins)](https://fonts.google.com/specimen/Poppins)

## 📐 Project Architecture

```text
weather-app/
├── images/            # Weather-specific assets and backgrounds
├── index.html         # Main application structure
├── style.css          # Design system and glassmorphism styling
├── script.js          # Fetch logic and DOM manipulation
└── README.md          # Project documentation
```

## 🧠 Technical Highlights

### 1. Glassmorphism UI
The app utilizes advanced CSS properties like `backdrop-filter: blur(30px)` and semi-transparent RGBA backgrounds to achieve its signature frosted-glass look.

### 2. Fetch API & Async Logic
The application logic is built on the modern Fetch API, handling asynchronous requests to OpenWeatherMap. It processes raw JSON data and maps it to specific UI components dynamically.

### 3. State Management
The UI transitions between different states (Initial, Result, Error) using CSS classes (`.active`) and dynamic height adjustments, providing a smooth user experience.

### 4. Optimized Search
Includes support for both button-click and "Enter" key press triggers for search, enhancing accessibility and ease of use.

## 🚦 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/skyglass-weather-app.git
   ```
2. **Obtain an API Key**:
   - Sign up at [OpenWeatherMap](https://home.openweathermap.org/users/sign_up).
   - Generate your API key in the dashboard.
3. **Configure the Script**:
   - Open `script.js`.
   - Replace the `APIKey` variable with your unique key.
4. **Run the App**:
   - Simply open `index.html` in any modern web browser.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Designed with ❤️ for a cleaner web experience.*
