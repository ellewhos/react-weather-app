import React, { useState, useEffect } from 'react';
import { Search, MapPin, Wind, Droplets, Zap, Sunrise, Sunset, Thermometer } from 'lucide-react';

const API_KEY = process.env.REACT_APP_API_KEY || "63ae9530ba4f0b2fc7fbe5c0a43c816c"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState('Beijing');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 获取天气数据的核心函数
  const fetchWeatherData = async (searchCity) => {
    setLoading(true);
    setError('');
    try {
      // 1. 获取当前天气数据
      const weatherRes = await fetch(`${BASE_URL}/weather?q=${searchCity}&appid=${API_KEY}&units=metric&lang=zh_cn`);
      if (!weatherRes.ok) throw new Error('未找到该城市，请检查英文名称是否正确');
      const weatherData = await weatherRes.json();

      // 2. 获取5天预报数据
      const forecastRes = await fetch(`${BASE_URL}/forecast?q=${searchCity}&appid=${API_KEY}&units=metric&lang=zh_cn`);
      const forecastData = await forecastRes.json();

      setWeather(weatherData);
      // 过滤预报数据：只保留每天中午12点的记录
      const dailyForecast = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));
      setForecast(dailyForecast);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载北京的天气
  useEffect(() => {
    fetchWeatherData(city);
  }, []);

  // 动态背景样式（根据天气变化）
  const getBackgroundClass = () => {
    // 多层级空值保护：确保weather存在、weather.weather存在且是数组、且有第0项
    if (!weather || !weather.weather || !Array.isArray(weather.weather) || weather.weather.length === 0) {
      return 'from-blue-600/20 via-slate-900 to-purple-900/20';
    }
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes('cloud')) return 'from-gray-600/20 via-slate-900 to-blue-700/20'; // 多云
    if (main.includes('rain')) return 'from-indigo-700/20 via-slate-900 to-blue-800/20'; // 下雨
    if (main.includes('snow')) return 'from-blue-100/20 via-slate-900 to-blue-300/20'; // 下雪
    if (main.includes('clear')) return 'from-orange-600/20 via-slate-900 to-yellow-500/20'; // 晴天
    return 'from-blue-500/20 via-slate-900 to-cyan-400/20'; // 默认
  };

  // 搜索表单提交逻辑
  const handleSearch = (e) => {
    e.preventDefault();
    const inputCity = e.target.elements.city.value.trim();
    if (inputCity) fetchWeatherData(inputCity);
  };

  return (
    // 整合后的外层样式
    <div className={`min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans text-white`}>
      {/* 装饰背景 + 动态渐变 */}
      <div className={`fixed inset-0 bg-gradient-to-br ${getBackgroundClass()} pointer-events-none transition-colors duration-1000`}></div>

      <div className="w-full max-w-4xl relative z-10">
        {/* 搜索栏（整合后的样式） */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              name="city"
              type="text" 
              placeholder="输入城市英文名 (如: London)..."
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 ring-blue-500/50 transition-all placeholder:text-white/50"
            />
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-bold transition-colors shadow-lg shadow-blue-900/20">
            搜索
          </button>
        </form>

        {/* 加载/错误提示 */}
        {loading && <p className="text-center mt-10 text-slate-400 animate-pulse">正在更新气象数据...</p>}
        {error && <div className="text-center text-red-200 bg-red-500/20 p-4 rounded-xl mb-4">{error}</div>}

        {/* 天气数据展示（整合后的布局+样式） */}
        {weather && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 左侧：当前天气（整合后的样式） */}
            <div className="md:col-span-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <MapPin size={18} />
                    <span className="font-bold tracking-wider uppercase text-sm">{weather.name}, {weather.sys.country}</span>
                  </div>
                  <h1 className="text-8xl font-black mt-2 tracking-tighter">
                    {Math.round(weather.main.temp)}°
                  </h1>
                  <p className="text-xl text-slate-300 mt-2 capitalize">{weather.weather[0].description}</p>
                </div>
                <img 
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
                  alt="weather icon"
                  className="w-32 h-32"
                />
              </div>

              {/* 核心指标详情（新增体感温度、整合样式） */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="text-center">
                  <Droplets className="mx-auto mb-2 text-blue-400" size={20} />
                  <p className="text-xs text-slate-400 uppercase font-bold">湿度</p>
                  <p className="font-bold">{weather.main.humidity}%</p>
                </div>
                <div className="text-center border-x border-white/10">
                  <Wind className="mx-auto mb-2 text-blue-400" size={20} />
                  <p className="text-xs text-slate-400 uppercase font-bold">风速</p>
                  <p className="font-bold">{weather.wind.speed} m/s</p>
                </div>
                <div className="text-center">
                  <Thermometer className="mx-auto mb-2 text-blue-400" size={20} />
                  <p className="text-xs text-slate-400 uppercase font-bold">体感</p>
                  <p className="font-bold">{Math.round(weather.main.feels_like)}°</p>
                </div>
              </div>
            </div>

            {/* 右侧：日出日落 + 5天预报（整合后的样式） */}
            <div className="space-y-6">
              {/* 日出日落模块（新增） */}
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sunrise className="text-orange-400" size={20} />
                    <span className="text-sm">日出</span>
                  </div>
                  <span className="font-bold">{new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sunset className="text-purple-400" size={20} />
                    <span className="text-sm">日落</span>
                  </div>
                  <span className="font-bold">{new Date(weather.sys.sunset * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              </div>

              {/* 5天预报（整合后的样式） */}
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">5日预报</h3>
                <div className="space-y-4">
                  {forecast.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm w-12">{new Date(item.dt * 1000).toLocaleDateString('zh', {weekday: 'short'})}</span>
                      <img 
                        src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} 
                        alt="天气图标" 
                        className="w-8 h-8"
                      />
                      <span className="font-bold text-right">{Math.round(item.main.temp)}°</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 高温预警（保留原有功能，适配新样式） */}
        {weather && weather.main.temp > 35 && (
          <div className="mt-6 bg-red-500/40 border border-red-500/50 p-4 rounded-2xl flex items-center gap-3 animate-bounce">
            <Zap className="text-yellow-300" />
            <p className="font-bold">极端天气预警：当前气温过高，请注意防暑降温！</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;