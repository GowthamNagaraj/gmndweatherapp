"use client";
import { useEffect, useState } from "react";
import 'aos/dist/aos.css';
import AOS from 'aos';

export default function Home() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

   useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  async function handleSearcg() {
    if(!city) return alert("Please enter a city name");
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY || 'd7f1dfc32cb7ad56bdbc6fe2c717904b'}`)
      console.log("Response:", res);
      
      if(!res.ok){
        if(res.status === 404) {
          alert("City not found");
          setCity("");
          setWeatherData(null)
          return;
        } else {
          alert("An error occurred while fetching the weather data");
          setCity("");
          setWeatherData(null)
          return;
        }
      }

      const data = await res.json();
      console.log("Data:", data);
      setWeatherData(data);
      setCity("");

    } catch (error) {
      
    }
  }
  return (
    <div className="min-w-screen min-h-screen bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
      <div className="bg-white w-[450px] h-[600px] rounded-2xl p-6 text-black" data-aos="fade-up">
        <h1 className="text-center text-3xl font-bold text-sky-400" data-aos="fade-left">Weather App {`${new Date().getDate()}:${new Date().getMonth() + 1}:${new Date().getFullYear()}`}</h1>
        <div className="flex justify-center mt-4 gap-2" data-aos="fade-right">
          <input type="text" placeholder="Enter city..." value={city} onChange={(e)=>setCity(e.target.value)} className="border-2 border-sky-500 w-full rounded-md p-2" data-aos="fade-left"/>
          <button type="button" onClick={handleSearcg} className="cursor-pointer bg-gradient-to-br from-sky-200 to-sky-400 p-2 rounded-md text-sky-700 font-bold hover:bg-gradient-to-br hover:from-sky-400 hover:to-sky-200" data-aos="fade-right">Search</button>
        </div>

        
          {
            weatherData && (
              <div className="bg-white p-4 rounded-md shadow-md grid-cols-2 mt-6 grid gap-4">
                <h2 className="text-2xl font-bold border-2 border-sky-400 text-center p-4 text-sky-700" data-aos="fade-left">{weatherData.name}</h2>
                <p className="text-lg border-2 border-sky-400 text-center p-4 text-sky-700" data-aos="fade-right">Temperature: {weatherData.main.temp}°C</p>
                <p className="text-lg border-2 border-sky-400 text-center p-4 text-sky-700" data-aos="fade-left">Weather: {weatherData.weather[0].description}</p>
                <p className="text-lg border-2 border-sky-400 text-center p-4 text-sky-700" data-aos="fade-right">Humidity: {weatherData.main.humidity}%</p>
                <p className="text-lg border-2 border-sky-400 text-center p-4 text-sky-700" data-aos="fade-down">Wind Speed: {weatherData.wind.speed} m/s</p>
              </div>
            )
          }
          {!weatherData && (
          <div className="mt-6 text-center">
            <p className="text-lg text-shadow-lg text-shadow-sky-200 text-sky-700" data-aos="zoom-in">Enter a city to get the weather information.</p>
          </div>
        )}
      </div>
    </div>
  );
}
