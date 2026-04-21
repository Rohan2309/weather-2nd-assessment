import { WeatherData } from "../types";
type Props={data:WeatherData;unit:"metric"|"imperial"}
export default function WeatherCard({data,unit}:Props){
return <div className="mt-6 rounded-3xl p-6 bg-white/10 border border-white/20 shadow-2xl">
<h2 className="text-2xl font-bold">{data.name}</h2>
<p className="text-6xl font-black mt-3">{Math.round(data.main.temp)}°{unit==="metric"?"C":"F"}</p>
<p className="mt-2 text-lg capitalize">{data.weather[0].description}</p>
<p className="mt-3">Humidity: {data.main.humidity}%</p>
</div>}
