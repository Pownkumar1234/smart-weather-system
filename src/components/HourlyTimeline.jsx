import Card from './Card';
import { format } from 'date-fns';

const HourlyTimeline = ({ forecast }) => {
    if (!forecast || !forecast.list) return null;

    // Take first 8 items (approx 24h as API returns 3h steps)
    const next24h = forecast.list.slice(0, 8);

    return (
        <div className="mt-8">
            <h3 className="text-white/80 font-medium mb-4 pl-1">Hourly Forecast</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x noscroll">
                {next24h.map((item, index) => {
                    const date = new Date(item.dt * 1000);
                    const time = format(date, 'h a');
                    const temp = Math.round(item.main.temp);
                    const icon = item.weather[0].icon;

                    return (
                        <Card
                            key={item.dt}
                            className="flex-shrink-0 flex flex-col items-center min-w-[80px] snap-start"
                            delay={index * 0.05}
                        >
                            <span className="text-sm text-white/70">{time}</span>
                            <img
                                src={`https://openweathermap.org/img/wn/${icon}.png`}
                                alt="weather"
                                className="w-8 h-8 my-2"
                            />
                            <span className="font-bold">{temp}°</span>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default HourlyTimeline;
