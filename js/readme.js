async function loadReadme() {
  const container = document.getElementById("readme-container");

  try {
    const response = await fetch("https://raw.githubusercontent.com/HypeShot-27/CS601-Term-Project/main/README.md");
    if (!response.ok) throw new Error("Could not load README.md");

    const markdown = await response.text();
    container.textContent = markdown;
  } catch (error) {
    container.textContent = "Failed to load README.md";
    console.error(error);
  }
}

loadReadme();
