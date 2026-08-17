import { use } from "react";
import CountryDetails from "../CountryDetails";
import './style.css'

const Country = ({countriesPromise}) => {
const countries=use(countriesPromise);
const countryData=countries.countries;
console.log(countries);

    return (
        <div className="grid">

{
countryData.map(ctry=> <CountryDetails ctry={ctry} key={ctry.ccn3.ccn3}></CountryDetails>)

}

        </div>
       
    );
};

export default Country;