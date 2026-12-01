// Adds a "Copy" button under every crypto address. The page works without it.

for (const code of document.querySelectorAll("code.address")) {
  if (!navigator.clipboard) break;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "Copy";

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      button.textContent = "Copied";
    } catch {
      button.textContent = "Failed";
    }
    setTimeout(() => (button.textContent = "Copy"), 1500);
  });

  code.after(button);
}
