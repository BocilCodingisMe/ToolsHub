const textInput = document.querySelector("#text-input");
const wordCount = document.querySelector("#word-count");
const characterCount = document.querySelector("#character-count");
const characterNoSpacesCount = document.querySelector(
  "#character-no-spaces-count",
);
const lineCount = document.querySelector("#line-count");
const sentenceCount = document.querySelector("#sentence-count");
const paragraphCount = document.querySelector("#paragraph-count");
const readingTime = document.querySelector("#reading-time");

function updateCounts() {
  const text = textInput.value;
  const trimmedText = text.trim();
  const words = trimmedText ? trimmedText.split(/\s+/) : [];
  const sentenceMatches = trimmedText.match(/[.!?]+(?=["')\]]*(?:\s|$))/g) || [];
  const paragraphs = trimmedText
    ? trimmedText.split(/\r?\n(?:[ \t]*\r?\n)+/).filter((part) => part.trim())
    : [];
  const sentences = trimmedText
    ? Math.max(1, sentenceMatches.length)
    : 0;
  const minutesToRead = words.length ? Math.ceil(words.length / 200) : 0;

  wordCount.textContent = String(words.length);
  characterCount.textContent = String(text.length);
  characterNoSpacesCount.textContent = String(text.replace(/\s/g, "").length);
  lineCount.textContent = String(text ? text.split(/\r\n|\r|\n/).length : 0);
  sentenceCount.textContent = String(sentences);
  paragraphCount.textContent = String(paragraphs.length);
  readingTime.textContent = `${minutesToRead} min`;
}

textInput.addEventListener("input", updateCounts);
