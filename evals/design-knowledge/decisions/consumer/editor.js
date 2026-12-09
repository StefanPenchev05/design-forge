async function saveSlip(location) {
  return location === "Rack 5"
    ? { ok: false, message: "Rack 5 is closed. Choose another rack." }
    : { ok: true, message: "Slip saved." };
}

function attachEditor(form, onResult) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const result = await saveSlip(form.elements.location.value);
    form.querySelector('[role="status"]').textContent = result.message;
    onResult(form, result);
  });
}

attachEditor(document.querySelector("#batch"), form => form.reset());
attachEditor(document.querySelector("#pot"), () => {});
