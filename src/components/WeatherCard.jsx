function WeatherCard({ data }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-80 text-center">
      <h2 className="text-2xl font-semibold mb-2">
        {data.name}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
        className="mx-auto"
      />

      <p className="text-xl mb-2">
        {data.main.temp} °C
      </p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Wind Speed: {data.wind.speed} km/h</p>
    </div>
  );
}

<button
  onClick={() => window.location.reload()}
  className="mt-4 bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
>
  Refresh
</button>

export default WeatherCard;
