export const WeatherCard = ({ temp, city }) => (
  <div>
    <h1>{city}</h1>
    <p role="temperature">{temp}°C</p >
  </div>
);