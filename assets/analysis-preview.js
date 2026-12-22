(() => {
  const screen = document.querySelector(".analysis-preview-screen");
  const trigger = document.querySelector(".analysis-preview-button");
  const dialog = document.querySelector("#analysis-dialog");
  if (!screen || !trigger || !dialog) return;
  const frame = dialog.querySelector(".analysis-dialog-frame");
  const close = dialog.querySelector(".analysis-dialog-close");
  const resize = () => {
    screen.style.setProperty("--report-scale", String(screen.clientWidth / 1050));
  };
  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(screen);
  else window.addEventListener("resize", resize);
  trigger.addEventListener("click", event => {
    if (typeof dialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!frame.hasAttribute("src")) frame.src = frame.dataset.src;
    dialog.showModal();
    document.documentElement.classList.add("analysis-dialog-open");
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("analysis-dialog-open");
    trigger.focus({preventScroll:true});
  });
  frame.addEventListener("load", () => {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      doc.addEventListener("keydown", event => {
        if (event.key === "Escape" && dialog.open) dialog.close();
      });
      // Keep public competitor links in a separate tab instead of replacing the report.
      doc.querySelectorAll('a[href^="https://"]').forEach(link => {
        link.target = "_blank";
        link.rel = "noopener";
      });
    } catch (error) { /* A cross-origin link cannot be inspected. */ }
  });
})();
