(() => {
  "use strict";
  const priceStart = 120;
  const monthlyPriceFactor = 0.85;
  const salesRate = 0.25;
  const form = document.getElementById("lead-calc");
  const field = document.getElementById("forecast-leads");
  const error = document.getElementById("forecast-error");
  const budgetOutput = document.getElementById("forecast-budget");
  const announcement = document.getElementById("forecast-announcement");
  const cards = [...document.querySelectorAll(".forecast-month")].map((card) =>
    ["leads", "cost", "sales"].map((kind) => card.querySelector("[data-" + kind + "]")));
  const numbers = new Intl.NumberFormat("ru-RU");
  const kopecks = new Intl.NumberFormat("ru-RU", {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const plurals = new Intl.PluralRules("ru-RU");
  const expression = (count, forms) => numbers.format(count) + " " + forms[plurals.select(count)];
  const leadForms = { one: "заявка", few: "заявки", many: "заявок", other: "заявки" };
  const saleForms = { one: "продажа", few: "продажи", many: "продаж", other: "продажи" };

  function update(announce = false) {
    const raw = field.value.replace(/\s/g, "");
    const first = Number(raw);
    const valid = /^\d+$/.test(raw) && first >= 1 && first <= 100000;
    field.setAttribute("aria-invalid", String(!valid));
    error.hidden = valid;
    error.textContent = valid ? "" : "Введите целое число заявок от 1 до 100 000.";
    if (!valid) {
      budgetOutput.textContent = "…";
      cards.flat().forEach((part) => { part.textContent = "…"; });
      announcement.textContent = "";
      return false;
    }
    const budget = Math.round(priceStart * first / 100) * 100;
    budgetOutput.textContent = numbers.format(Math.round(budget)) + " ₽";
    const results = cards.map(([leadsOut, priceOut, salesOut], index) => {
      const price = priceStart * monthlyPriceFactor ** index;
      const leads = budget / price;
      leadsOut.textContent = (index ? "≈" : "") + expression(Math.round(leads), leadForms);
      priceOut.textContent = (Number.isInteger(price) ? numbers : kopecks).format(price) + " ₽ за заявку";
      salesOut.textContent = "≈" + expression(Math.round(leads * salesRate), saleForms);
      return (index + 1) + " месяц: " + leadsOut.textContent + ", " + salesOut.textContent;
    });
    if (announce) announcement.textContent = "Бюджет " + budgetOutput.textContent + " в месяц. " + results.join(". ");
    return true;
  }
  field.addEventListener("input", () => update());
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (update(true)) field.blur();
    else field.focus();
  });
  update();
})();

