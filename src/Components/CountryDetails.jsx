import { useState } from "react";


const CountryDetails = ({ctry}) => {

const [status,setStatus]=useState(false);
const [count,setCount]=useState(0);

const Visited=()=>{

    if(!status){
        const x=count+1;
        setCount(x);
    }
    else{
        const y=count-1;
        setCount(y);
    }
    setStatus(!status);
    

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