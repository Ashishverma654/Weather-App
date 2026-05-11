const container = document.querySelector('.container');
const search = document.querySelector('.search-box button');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-details');
const error404 = document.querySelector('.not-found');

const fetchWeather = () => {
    const APIKey = 'b955f171359595b56065bee1610516e2';
    const city = document.querySelector('.search-box input').value;

    if (city === '') return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`)
        .then(response => response.json())
        .then(json => {
            if (json.cod === '404') {
                container.style.height = '420px';
                weatherBox.style.display = 'none';
                weatherDetails.style.display = 'none';
                error404.style.display = 'block';
                error404.classList.add('active');
                return;
            }

            error404.classList.remove('active');
            error404.style.display = 'none';

            const image = document.querySelector('.weather-box img');
            const temperature = document.querySelector('.weather-box .temperature');
            const description = document.querySelector('.weather-box .description');
            const humidity = document.querySelector('.weather-details .humidity span');
            const wind = document.querySelector('.weather-details .wind span');

            switch (json.weather[0].main) {
                case 'Clear':
                    image.src = 'images/clear.jpg';
                    break;
                case 'Rain':
                    image.src = 'images/rain.jpg';
                    break;
                case 'Snow':
                    image.src = 'images/snow.webp';
                    break;
                case 'Clouds':
                    image.src = 'images/clouds.jpg';
                    break;
                case 'Mist':
                    image.src = 'images/mist.jpg';
                    break;
                case 'Haze':
                    image.src = 'images/haze.jpg';
                    break;
                default:
                    image.src = 'images/Cloud.webp';
            }

            temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
            description.innerHTML = `${json.weather[0].description}`;
            humidity.innerHTML = `${json.main.humidity}%`;
            wind.innerHTML = `${parseInt(json.wind.speed)}Km/h`;

            weatherBox.style.display = 'block';
            weatherDetails.style.display = 'flex';
            weatherBox.classList.add('active');
            weatherDetails.classList.add('active');
            container.style.height = '560px';
        });
};

search.addEventListener('click', fetchWeather);

document.querySelector('.search-box input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeather();
    }
});