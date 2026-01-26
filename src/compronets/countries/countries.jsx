import React, { use } from 'react';

const Countries = ({countriesPromise}) => {
    const countriesData =use(countriesPromise);
    const countries = countriesData.Countries;
    console.log(countries)
    return (
        <div>
            <h1>In the countries: {countries.length}</h1>
        </div>
    );
};

export default Countries;