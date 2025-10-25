
import ReactDOM from 'react-dom/client'
import WeatherAPI from './components/WeatherAPI';

const App = () =>{
    return(
        <>
        <div>
            <h1>Hello World!!!!!!!</h1>
            <WeatherAPI/>
        </div>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)