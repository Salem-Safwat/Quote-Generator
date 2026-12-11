var quoteText = document.getElementById("quoteText");
var quoteAuthor = document.getElementById("quoteAuthor");
var newBtn = document.getElementById("newBtn");
var copyBtn = document.getElementById("copyBtn");

async function displayQuote() {
    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";
    newBtn.disabled = true;
    try {
        var response = await fetch("https://dummyjson.com/quotes/random");
        var data = await response.json();
        quoteText.textContent = data.quote;
        quoteAuthor.textContent = "- " + data.author;
    } catch (error) {
        quoteText.textContent = "Could not load quote. Check your connection.";
        quoteAuthor.textContent = "";
    } finally {
        newBtn.disabled = false;
    }
}
function copyQuote() {
    var text = `"${quoteText.textContent}" ${quoteAuthor.textContent}`;
    navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
        copyBtn.textContent = "Copy";
    }, 2000);
}
newBtn.addEventListener("click", displayQuote);
copyBtn.addEventListener("click", copyQuote);
displayQuote();