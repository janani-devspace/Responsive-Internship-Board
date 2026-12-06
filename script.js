
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const internshipList = document.getElementById("internshipList");
const noResults = document.getElementById("noResults");

function filterInternships() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedDomain = domainFilter.value;

    const cards = document.querySelectorAll(".card");

    let visibleCount = 0;

    cards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();
        const cardDomain = card.dataset.domain;

        const matchesSearch = cardText.includes(searchValue);

        const matchesDomain =
            selectedDomain === "all" ||
            cardDomain === selectedDomain;

        if (matchesSearch && matchesDomain) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    if (visibleCount === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }
}

// Search event
searchInput.addEventListener("input", filterInternships);

// Filter event
domainFilter.addEventListener("change", filterInternships);
