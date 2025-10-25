import { useEffect } from "react"


const WeatherAPI = () =>{

    const fetchAPI = async() =>{
        try{
            const response = await fetch('https://api.openweathermap.org/data/2.5/onecall?lat=17.3108&lon=78.48&units=metric&appid=5796abbde9106b7da4febfae8c44c232');
            const result = response.json();
            console.log(result);
        }catch(error){
            console.log("Error Data is not fetched")
        }
    }

    useEffect(() =>{
        fetchAPI()
    }, [])


    return(
        <div>
            <div>
                <h1>Weather </h1>
            </div>

        </div>
    )
}

export default WeatherAPI;