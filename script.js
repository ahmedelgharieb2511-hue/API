let countryinput = document.getElementById("countryinput");
let result = document.getElementById("result");
let fetchButton = document.getElementById("fetchButton");
  

fetchButton.addEventListener("click", fetchCountryData);




function fetchCountryData() {
    let countryName = countryinput.value.trim();
    if (countryName === "") {
        showError("Please enter a country name.");
        return;
    }
    result.innerHTML = "<p>Loading...</p>";

    //get API

    fetch(`https://restcountries.com/v3.1/name/${countryName}`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Country not found");
        }
        return response.json();
    })
    .then(data => {
        // Handle the API response
        console.log(data);
    })
    .catch(error => {
        showError(error.message);
    });


    function displayCountryData(country) {
        let countryInfo = `
            <h2>${country.name.common}</h2>
            <p>Capital: ${country.capital ? country.capital[0] : "N/A"}</p>
            <p>Region: ${country.region}</p>
            <p>Population: ${country.population.toLocaleString()}</p>
            <img src="${country.flags.png}" alt="Flag of ${country.name.common}" width="100">
        `;
        result.innerHTML = countryInfo;
    }
}

function showError(message) {
  result.innerHTML = `<p style="color: red;">${message}</p>`;
}

