document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("readme-container");

  try {
    const response = await fetch("README.md");
    if (!response.ok) throw new Error("README.md not found");

    const markdown = await response.text();

    const converter = new showdown.Converter();
    const html = converter.makeHtml(markdown);

    container.innerHTML = html;
  } catch (error) {
    container.innerHTML = "Could not load README.md.";
    console.error(error);
  }
});
