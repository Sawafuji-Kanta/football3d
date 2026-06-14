/* Minimal interaction and missing-asset handling. */
document.addEventListener("DOMContentLoaded", () => {
  const markMissing = (media) => {
    const frame = media.closest(".media-frame");
    if (!frame || frame.classList.contains("is-missing")) return;
    media.remove();
    frame.classList.add("is-missing");
  };

  document.querySelectorAll(".media-frame img").forEach((image) => {
    image.addEventListener("error", () => markMissing(image));
    if (image.complete && image.naturalWidth === 0) markMissing(image);
  });

  document.querySelectorAll(".media-frame video").forEach((video) => {
    video.addEventListener("error", () => markMissing(video));
    video.querySelectorAll("source").forEach((source) => {
      source.addEventListener("error", () => markMissing(video));
    });
  });

  const copyButton = document.querySelector("#copy-bibtex");
  const bibtex = document.querySelector("#bibtex");

  copyButton?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(bibtex.textContent.trim());
      copyButton.textContent = "Copied";
      setTimeout(() => { copyButton.textContent = "Copy"; }, 1600);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bibtex);
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = "Selected";
    }
  });
});
