import Card from './Card';
import { format } from 'date-fns';

const ForecastRow = ({ forecast }) => {
    if (!forecast || !forecast.list) return null;

    // Filter for one reading per day (API returns every 3h)
    // We'll approximate by taking 12:00 PM readings
    const dailyForecast = forecast.list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5); // 5 days free api limit usually

    return (
        <div className="mt-6 flex flex-col gap-3">
            <h3 className="text-white/80 font-medium mb-1 pl-1">5-Day Forecast</h3>
            {dailyForecast.map((item, index) => {
                const date = new Date(item.dt * 1000);
                const day = format(date, 'EEEE');
                const temp = Math.round(item.main.temp);
                const description = item.weather[0].main;
                const icon = item.weather[0].icon;

                return (
                    <Card
                        key={item.dt}
                        className="flex items-center justify-between py-4 px-6"
                        delay={0.3 + (index * 0.1)}
                    >
                        <span className="w-24 font-medium">{day}</span>
                        <div className="flex items-center gap-2">
                            <img
                                src={`https://openweathermap.org/img/wn/${icon}.png`}
                                alt="icon"
                                className="w-8 h-8"
                            />
                            <span className="text-white/60 text-sm hidden sm:block">{description}</span>
                        </div>
                        <span className="font-bold text-lg">{temp}°</span>
                    </Card>
                );
            })}
        </div>
    );
};

export default ForecastRow;
