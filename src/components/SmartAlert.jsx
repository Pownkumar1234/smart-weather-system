import Card from './Card';
import { MdInfoOutline } from 'react-icons/md';

const SmartAlert = ({ weather }) => {
    if (!weather) return null;

    const { description } = weather.weather[0];
    const { temp } = weather.main;
    const { speed } = weather.wind;

    let alertText = "Enjoy your day!";
    let isAlert = false;

    if (description.includes("rain")) {
        alertText = "Carry an umbrella ☔ before leaving work!";
        isAlert = true;
    } else if (temp > 30) {
        alertText = "It's scorching hot! 🥵 Stay hydrated.";
        isAlert = true;
    } else if (temp < 10) {
        alertText = "It's freezing! 🥶 Don't forget your gloves.";
        isAlert = true;
    } else if (speed > 15) {
        alertText = "It's pretty windy 🍃 today. Watch your hat!";
        isAlert = true;
    }

    // If no specific alert, maybe don't show or show a nice message
    if (!isAlert) return (
        <Card className="mt-8 text-center opacity-80" delay={0.5}>
            <p>"The weather is beautiful today. Have a great one!"</p>
        </Card>
    );

    return (
        <Card className="mt-8 bg-red-500/20 border-red-200/30" delay={0.5}>
            <div className="flex items-start gap-3">
                <MdInfoOutline className="text-2xl text-red-200 mt-1" />
                <div>
                    <h4 className="font-bold text-red-100">Smart Alert</h4>
                    <p className="text-white/90">{alertText}</p>
                </div>
            </div>
        </Card>
    );
};

export default SmartAlert;
