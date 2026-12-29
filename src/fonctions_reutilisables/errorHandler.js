function errorThrower(data)
{
    if(data.status === 404)
        throw new Error("Cannot find the city");
    if(!data.ok)
        throw new Error("Weather report server error");
    
}

export default errorThrower;