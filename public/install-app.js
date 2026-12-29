(() => {
  const install = () => {
    let button = document.getElementById("install-app-button");
    if (!button) {
      button = document.createElement("button");
      button.id = "install-app-button";
      button.type = "button";
      button.textContent = "Install App";
      button.setAttribute("aria-label", "Install PAN-CIVIL app");
      button.style.cssText = "position:fixed;right:16px;bottom:18px;z-index:9999;border:0;border-radius:999px;padding:13px 18px;background:#c4e66b;color:#173b2b;font:800 13px Manrope,Arial,sans-serif;box-shadow:0 5px 22px #0003;cursor:pointer";
      document.body.appendChild(button);
    }
    let promptEvent = null;
    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      promptEvent = event;
      button.hidden = false;
    });
    button.addEventListener("click", async () => {
      if (promptEvent) {
        promptEvent.prompt();
        await promptEvent.userChoice;
        promptEvent = null;
      } else {
        const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
        alert(ios
          ? "To install PAN-CIVIL, tap Share in Safari, then choose Add to Home Screen."
          : "Open your browser menu (⋮) and choose Install app or Add to Home screen.");
      }
    });
    window.addEventListener("appinstalled", () => { button.textContent = "App Installed"; });
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(error => console.error("PAN-CIVIL offline setup failed:", error)));
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();
