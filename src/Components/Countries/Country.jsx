import { use, useState } from "react";
import CountryDetails from "../CountryDetails";
import './style.css'

const Country = ({countriesPromise}) => {
const countries=use(countriesPromise);
const countryData=countries.countries;

const [visitedCountries,setVisitedCountries]=useState([]);


const handleVisitedCountries=(ctry)=>{
    const newArray=[...visitedCountries,ctry];
    setVisitedCountries(newArray);
    console.log(ctry);
    console.log(newArray);



}



    return (
        <div >
            <h1>In The Countries : {countryData.length}</h1>
            <h3>
              Total Country Visited :   {visitedCountries.length}
            </h3>
            <ol className="arrange">

                {

                    visitedCountries.map(element=><li key={element.ccn3.ccn3}>{element.name.common}</li>)
                }
            </ol>
<div className="grid">

    
{
countryData.map(ctry=> <CountryDetails ctry={ctry} key={ctry.ccn3.ccn3}  
    handleVisitedCountries={handleVisitedCountries}

></CountryDetails>)

}
</div>

        </div>
       
    );
};

export default Country;