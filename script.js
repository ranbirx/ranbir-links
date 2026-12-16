
async function loadLinks() {
  const app = document.getElementById("app");

  try {
    const response = await fetch("links.json");

    if (!response.ok) {
      throw new Error("Links load failed");
    }

    const data = await response.json();

    app.innerHTML = `
      <section class="profile">
        <img src="${data.profile.photo}" alt="Profile Photo">
        <h1>${data.profile.name}</h1>
        <p>${data.profile.bio}</p>
      </section>

      <section class="links">
        ${data.links
          .filter(link => link.active)
          .sort((a, b) => a.order - b.order)
          .map(link => `
            <a class="link-btn"
               href="${link.url}"
               target="_blank"
               rel="noopener noreferrer">
              ${link.icon ? `<img src="${link.icon}" alt="">` : ""}
              <span>${link.name}</span>
            </a>
          `).join("")}
      </section>

      <footer>© ${new Date().getFullYear()} ${data.profile.name}</footer>
    `;

  } catch (error) {
    app.innerHTML = "<p>Website data load nahi ho paya.</p>";
  }
}

loadLinks();

