import React, { use, useState } from 'react';
import Country from '../country/country';
import './countries.css'

const Countris = ({countrisPromise}) => {

    const [visitedCountris, setVisutedCountris] = useState([])

     const handelVisitedCountris = (country) =>{
        console.log('handel Visited Countris clicked', country);
        const newVisitedCountris = [...visitedCountris, country]
        setVisutedCountris(newVisitedCountris)
     }


    const countrisData = use(countrisPromise)
    const countries = countrisData.countries
    console.log(countries);
    
    
    return (
        <div >
            <h1>In The Country : {countries.length}</h1>
            <h3>Total Country Visited: {visitedCountris.length} </h3>
            <ol>
                {
                    visitedCountris.map(country => <li key={country.cca3.cca3} >{country.name.common}</li>)
                }
            </ol>
            <div className='countries'>
                {
                countries.map(country => <Country key={country.cca3.cca3} country={country}
                handelVisitedCountris = {handelVisitedCountris}></Country>)
                }
            </div>
        </div>
    );
};

export default Countris;