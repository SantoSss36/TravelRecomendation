async function showRecommendations() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultsContainer = document.getElementById("results");
    resultsContainer.innerHTML = "";

    try {
        const response = await fetch('travel_recommendation_api.json');
        const data = await response.json();

        const filtered = data.filter(place => 
            place.keywords.some(keyword => keyword.toLowerCase() === input)
        );

        if (filtered.length === 0) {
            resultsContainer.innerHTML = '<p>No recommendations found.</p>';
            return;
    }

    filtered.slice(0, 2).forEach(place => {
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

document.getElementById('searchBtn').addEventListener('click', showRecommendations);