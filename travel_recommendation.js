async function showRecommendations() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = ''; // Clear previous results
  
    try {
      const response = await fetch('./travel_recommendation_api.json');
      const jsonData = await response.json();

      console.log(jsonData);
  
      // Map user input keywords to JSON properties
    let dataArray;

    if (input === 'country' || input === 'countries') {
      dataArray = jsonData.countries;
    } else if (input === 'temple' || input === 'temples') {
      dataArray = jsonData.temples;
    } else if (input === 'beach' || input === 'beaches') {
      dataArray = jsonData.beaches;
    } else {
      resultsContainer.innerHTML = '<p>No recommendations found for this keyword.</p>';
      return;
    }

    // Filter or just show at least two recommendations (assuming arrays already filtered by category)
    const recommendations = dataArray.slice(0, 2);

    recommendations.forEach(place => {
      const placeDiv = document.createElement('div');
      placeDiv.classList.add('recommendation');

      placeDiv.innerHTML = `
        <h3>${place.name}</h3>
        <img src="${place.imageUrl}" alt="${place.name}" width="200" />
        <p>${place.description}</p>
      `;

      resultsContainer.appendChild(placeDiv);
    });

  } catch (error) {
    resultsContainer.innerHTML = '<p>Error fetching recommendations.</p>';
    console.error(error);
  }
}

document.getElementById('searchButton').addEventListener('click', showRecommendations);

function clear() {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = "";
    document.getElementById('searchInput').value = "";
}  

document.getElementById('resetButton').addEventListener('click', clear);