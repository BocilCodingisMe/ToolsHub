document.querySelectorAll(".legal-layout").forEach((layout) => {
  const resizer = layout.querySelector(".legal-resizer");

  if (!resizer) {
    return;
  }

  const minTocWidth = 160;
  const maxTocWidth = 360;
  const minArticleWidth = 320;
  let dragStartX = 0;
  let dragStartWidth = 0;
  let activePointerId = null;
  const isMobile = window.matchMedia("(max-width: 700px)");

  function getWidthLimits() {
    if (isMobile.matches) {
      return { min: minTocWidth, max: maxTocWidth };
    }

    const styles = getComputedStyle(layout);
    const columnGap = parseFloat(styles.columnGap) || 0;
    const availableWidth =
      layout.clientWidth -
      minArticleWidth -
      resizer.offsetWidth -
      columnGap * 2;

    return {
      min: minTocWidth,
      max: Math.max(minTocWidth, Math.min(maxTocWidth, availableWidth)),
    };
  }

  function setTocWidth(width) {
    const limits = getWidthLimits();
    const boundedWidth = Math.min(limits.max, Math.max(limits.min, width));

    layout.style.setProperty("--legal-toc-width", `${boundedWidth}px`);
    resizer.setAttribute("aria-valuemin", String(limits.min));
    resizer.setAttribute("aria-valuemax", String(limits.max));
    resizer.setAttribute("aria-valuenow", String(Math.round(boundedWidth)));
    resizer.setAttribute(
      "aria-valuetext",
      `${Math.round(boundedWidth)} pixels`,
    );

    return boundedWidth;
  }

  function getCurrentTocWidth() {
    const width = parseFloat(
      getComputedStyle(layout).getPropertyValue("--legal-toc-width"),
    );

    return Number.isFinite(width) ? width : 230;
  }

  setTocWidth(230);

  resizer.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || isMobile.matches) {
      return;
    }

    event.preventDefault();
    activePointerId = event.pointerId;
    dragStartX = event.clientX;
    dragStartWidth = getCurrentTocWidth();
    resizer.setPointerCapture(activePointerId);
  });

  resizer.addEventListener("pointermove", (event) => {
    if (event.pointerId === activePointerId) {
      setTocWidth(dragStartWidth + event.clientX - dragStartX);
    }
  });

  function stopDragging(event) {
    if (event.pointerId === activePointerId) {
      activePointerId = null;
    }
  }

  resizer.addEventListener("pointerup", stopDragging);
  resizer.addEventListener("pointercancel", stopDragging);
  resizer.addEventListener("lostpointercapture", stopDragging);

  resizer.addEventListener("keydown", (event) => {
    const limits = getWidthLimits();
    const currentWidth = getCurrentTocWidth();
    const step = event.shiftKey ? 40 : 16;

    if (event.key === "ArrowLeft") {
      setTocWidth(currentWidth - step);
    } else if (event.key === "ArrowRight") {
      setTocWidth(currentWidth + step);
    } else if (event.key === "Home") {
      setTocWidth(limits.min);
    } else if (event.key === "End") {
      setTocWidth(limits.max);
    } else {
      return;
    }

    event.preventDefault();
  });

  window.addEventListener("resize", () => {
    setTocWidth(getCurrentTocWidth());
  });
});
