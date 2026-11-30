(function () {
  const form = document.getElementById("inquiry-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  function payload(fd) {
    return [
      "Journals Garden inquiry",
      "Name: " + (fd.get("name") || ""),
      "Organization: " + (fd.get("organization") || ""),
      "Email: " + (fd.get("email") || ""),
      "Phone: " + (fd.get("phone") || ""),
      "Journal: " + (fd.get("journal") || ""),
      "Quantity: " + (fd.get("quantity") || ""),
      "Logo link: " + (fd.get("logo_url") || ""),
      "Message:",
      fd.get("message") || ""
    ].join("\n");
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const id = (window.JOURNALS_GARDEN_FORMSPREE_ID || "").trim();
    status.textContent = "Sending…";
    if (id) {
      try {
        const res = await fetch("https://formspree.io/f/" + id, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: fd
        });
        if (res.ok) {
          status.textContent = "Thank you. We’ll reply with a proof plan and a place to send your logo if you haven’t already.";
          form.reset();
          return;
        }
        throw new Error("Formspree error");
      } catch (err) {
        status.textContent = "The inbox isn’t reachable right now, so your message is ready to copy below.";
      }
    }
    const text = payload(fd);
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "The inquiry inbox is still being connected, so your message was copied to the clipboard. Keep it, and we’ll follow up as soon as the form can deliver on its own.";
    } catch (err) {
      status.textContent = "Please keep a copy of what you entered. The inquiry inbox is being connected and will be able to receive these messages shortly.";
    }
  });
})();


(function () {
  const media = window.JG_MEDIA || {};
  document.querySelectorAll("img[src], a[href]").forEach(function (el) {
    const key = el.getAttribute("src") || el.getAttribute("href");
    if (media[key]) {
      if (el.hasAttribute("src")) el.setAttribute("src", media[key]);
      else el.setAttribute("href", media[key]);
    }
  });
})();
