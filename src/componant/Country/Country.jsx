import React, { useState } from 'react';
import './country.css'

const Country = ({country, handelVisitedCountris}) => {
    // console.log(country);
    const [Visited, setVisited] = useState(false)

     const visiteHandler = () => {
    //  system-1
    //  if(Visited){
    //    setVisited(false)
    //  }
    //  else{
    //     setVisited(true)
    // }

    // system-2
    // setVisited(Visited? false : true)

    // system-3
    setVisited(!Visited)
    handelVisitedCountris(country)
        
    }
    
    return (
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name : {country.name.common} </h3>
            <p>Population : {country.population.population} </p>
            <p>Area: {country.area.area} - {country.area.area > 300000 ? "Big Country" : "Small Country" }</p>
            <button onClick={visiteHandler}>{Visited ? 'Visited': 'Not Visited'}</button>
        </div>
    );
};

export default Country;