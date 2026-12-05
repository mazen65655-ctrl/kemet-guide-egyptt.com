const loadDataBtn = document.getElementById('loadDataBtn');
const loadingEl = document.getElementById('loading');
const countryCard = document.getElementById('countryCard');

const flagImg = document.getElementById('flagImg');
const countryName = document.getElementById('countryName');
const capital = document.getElementById('capital');
const region = document.getElementById('region');
const population = document.getElementById('population');
const currency = document.getElementById('currency');

loadDataBtn.addEventListener('click', async () => {
    try {
        // Show loading state and disable button
        loadingEl.classList.remove('hidden');
        countryCard.classList.add('hidden');
        loadDataBtn.disabled = true;

        // Perform HTTP GET request using the Fetch API
        const response = await fetch('https://restcountries.com/v3.1/name/egypt');

        // Check if HTTP status code is successful (e.g., 200 OK)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Parse JSON response body
        const data = await response.json();
        const egypt = data[0];

        // Populate elements with fetched JSON data
        flagImg.src = egypt.flags.svg;
        flagImg.alt = `Flag of ${egypt.name.common}`;
        countryName.textContent = egypt.name.common;
        capital.textContent = egypt.capital ? egypt.capital[0] : 'N/A';
        region.textContent = `${egypt.region} (${egypt.subregion || ''})`;
        population.textContent = egypt.population.toLocaleString();
        
        // Extract currency details safely
        const currencyKey = Object.keys(egypt.currencies)[0];
        const curInfo = egypt.currencies[currencyKey];
        currency.textContent = `${curInfo.name} (${curInfo.symbol})`;

        // Hide loading and show populated card
        loadingEl.classList.add('hidden');
        countryCard.classList.remove('hidden');

     
    }
});