/*this will display current day 
*will display the end of day summary
*will handle the plant growth 
* will handle sleeping 
*/
const initialDay = 1;
export default function Day({currentDay, onEndOfDay}) {
    const [day, setDay] = useState(currentDay);
    const [isEndOfDay, setIsEndOfDay] = useState(false);
}
function handleEndOfDay() {
    setIsEndOfDay(true);
    onEndOfDay(day);
    setDay(day + 1);
    setIsEndOfDay(false);
}
