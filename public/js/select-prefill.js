(() => {
  const select = document.getElementById("service-select");
  if (!select) return;

  const applySelection = (value) => {
    if (!value) return;

    const exact = Array.from(select.options).find((option) => option.value === value);
    if (exact) {
      select.value = exact.value;
      return;
    }

    const lower = value.toLowerCase();
    const match = Array.from(select.options).find((option) =>
      option.value.toLowerCase().includes(lower)
    );
    if (match) {
      select.value = match.value;
    }
  };

  const querySelection = new URLSearchParams(window.location.search).get("select");
  if (querySelection) {
    applySelection(querySelection);
  }

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[data-select]") : null;
    if (!link) return;
    applySelection(link.getAttribute("data-select"));
  });
})();
