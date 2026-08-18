import { useState } from "react";


const CountryDetails = ({ctry,handleVisitedCountries}) => {

const [status,setStatus]=useState(false);

const Visited=()=>{


    setStatus(!status);
    handleVisitedCountries(ctry);
    

}


    return (
        <div className="design">
<img src={ctry.flags.flags.png} alt={ctry.flags.flags.alt} />
            <h1>name: {ctry.name.common}</h1>
            <p >Population: {ctry.population.population} </p>

            <button onClick={Visited}>
                {
                    status? "Visited" : "not VIsited"                }
            </button>
        </div>
    );
};

export default CountryDetails;