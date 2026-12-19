const qrForm = document.querySelector("#qr-form");
const qrContent = document.querySelector("#qr-content");
const qrMessage = document.querySelector("#qr-message");
const qrOutput = document.querySelector("#qr-output");
const qrDownload = document.querySelector("#qr-download");
const qrCharacterCount = document.querySelector("#qr-character-count");
const maxQrBytes = 1000;

function updateQrCharacterCount() {
  const byteCount = new Blob([qrContent.value]).size;
  qrCharacterCount.textContent =
    `${qrContent.value.length.toLocaleString()} / 1,000 characters · ` +
    `${byteCount.toLocaleString()} / 1,000 bytes`;
}

qrContent.addEventListener("input", updateQrCharacterCount);
updateQrCharacterCount();

qrForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const content = qrContent.value.trim();
  qrOutput.replaceChildren();
  qrDownload.hidden = true;

  if (!content) {
    qrMessage.textContent = "Enter text or a URL to generate a QR code.";
    return;
  }

  const byteCount = new Blob([content]).size;
  if (byteCount > maxQrBytes) {
    qrMessage.textContent =
      "Text is too long. Keep it within 1,000 UTF-8 bytes.";
    return;
  }

  if (typeof QRCode === "undefined") {
    qrMessage.textContent =
      "QR code library could not be loaded. Check your internet connection and try again.";
    return;
  }

  qrMessage.textContent = "Generating QR code...";

  new QRCode(qrOutput, {
    text: content,
    width: 200,
    height: 200,
    correctLevel: QRCode.CorrectLevel.H,
  });

  window.setTimeout(() => {
    const qrCanvas = qrOutput.querySelector("canvas");
    const qrImage = qrOutput.querySelector("img");
    const imageUrl = qrCanvas
      ? qrCanvas.toDataURL("image/png")
      : qrImage
        ? qrImage.getAttribute("src") || ""
        : "";

    if (!imageUrl) {
      qrMessage.textContent = "Could not create the QR code. Please try again.";
      return;
    }

    qrDownload.href = imageUrl;
    qrDownload.hidden = false;
    qrMessage.textContent = "QR code generated.";
  }, 0);
});
