console.log("Hello World!\n==========\n");

// Exercise 1 Section
console.log("EXERCISE 1:\n==========\n");

// Select the search button element
let searchButton = document.getElementById("submitSearch");

// Select the search input element
let searchInput = document.getElementById("searchWord");

// Select the image element
let gifImage = document.querySelector("#imageContainer img");

// Select the feedback paragraph element
let feedbackParagraph = document.querySelector("p");

// Exercise 2: Use the Fetch API

const url = "https://api.giphy.com/v1/gifs/translate";
const apiKey = "Q8y2Jo1scVdoE024fIOoiRskFho8L86V";

searchButton.addEventListener("click", () => {
    const search = searchInput.value;
    fetch(url+"?api_key="+apiKey+"&s="+search)
    // Exercise 3: Consume the API
        .then((response) => {
            return response.json();
        })
        .then((response) => {
            // Exercise 4: Update the DOM
            gifImage.src = response.data.images.original.url;
            // Reset the value of the search input element
            searchInput.value = "";
            // Reset the feedback p's text content
            feedbackParagraph.textContent = "";
        })
        .catch((error) => {
            console.error(error);
            feedbackParagraph.textContent = error.message;
        });
});
