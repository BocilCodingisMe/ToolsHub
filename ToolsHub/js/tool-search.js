const searchForm = document.querySelector("#tool-search");
const searchInput = document.querySelector("#search-input");
const toolCards = [...document.querySelectorAll("#tools-list .card")];
const searchStatus = document.querySelector("#search-status");
const clearSearchButton = document.querySelector("#clear-search");

function filterTools() {
  const hasQuery = searchInput.value.trim().length > 0;
  clearSearchButton.hidden = !hasQuery;
  const searchTerms = searchInput.value
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  let visibleCount = 0;

  for (const card of toolCards) {
    const searchableText = [...card.querySelectorAll("h2, p")]
      .map((element) => element.textContent)
      .join(" ")
      .toLocaleLowerCase();
    const matches = searchTerms.every((term) => searchableText.includes(term));

    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  if (searchTerms.length === 0) {
    searchStatus.hidden = true;
    searchStatus.textContent = "";
    return;
  }

  searchStatus.hidden = false;
  searchStatus.textContent =
    visibleCount === 0
      ? "No tools found. Try a different search."
      : `${visibleCount} ${visibleCount === 1 ? "tool" : "tools"} found.`;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterTools();
});

searchInput.addEventListener("input", filterTools);

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  filterTools();
  searchInput.focus();
});
