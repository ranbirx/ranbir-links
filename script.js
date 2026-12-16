
const iconLibrary = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.5 3.8-6.5 3.8Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6a11.8 11.8 0 0 0 14-18.4ZM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.9.9-3.4-.2-.4A9 9 0 1 1 12 21Zm5-6.7c-.3-.2-1.7-.9-2-.9s-.5-.2-.7.2-.8.9-1 .9-.4 0-.7-.2a7.5 7.5 0 0 1-2.2-1.4 8 8 0 0 1-1.5-1.9c-.2-.4 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.6 1.1 3 1.3 3.2a10.8 10.8 0 0 0 4.2 3.7c.6.3 1.1.4 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4s-.3-.2-.6-.4Z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 2 2 10.2c-1.1.4-1.1 1.2-.2 1.5l5.1 1.6 1.9 6c.2.7.1 1 .8 1 .5 0 .8-.2 1.1-.5l2.5-2.4 5.2 3.8c1 .6 1.7.3 2-.9L23.8 3c.3-1.4-.5-2-1.8-1Zm-12 10.9 10-6.3c.5-.3.9-.1.5.3l-8.2 7.6-.3 3.4-2-5Z"/></svg>'
};

async function loadLinks() {
  const app = document.getElementById("app");

  try {
    const response = await fetch("links.json");
    if (!response.ok) throw new Error("Links load failed");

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
          .map(link => {
            const icon = link.iconType === "custom" && link.customIcon
              ? `<img src="${link.customIcon}" alt="">`
              : iconLibrary[link.icon] || "";

            return `
              <a class="link-btn"
                 href="${link.url}"
                 target="_blank"
                 rel="noopener noreferrer">
                <span class="link-icon">${icon}</span>
                <span>${link.name}</span>
              </a>
            `;
          }).join("")}
      </section>

      <footer>© ${new Date().getFullYear()} ${data.profile.name}</footer>
    `;
  } catch (error) {
    app.innerHTML = "<p>Website data load nahi ho paya.</p>";
  }
}

loadLinks();
