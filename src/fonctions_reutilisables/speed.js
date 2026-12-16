function speedConverter(speed)
{
    const secondsInHour = 3.6;
    return Math.round(speed * secondsInHour);
}

export default speedConverter;