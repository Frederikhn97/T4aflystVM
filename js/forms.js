// Sørg for at koden først kører, når DOM'en er klar
document.addEventListener("DOMContentLoaded", function () {
  var navnInput = document.querySelector('input[name="navn"]');
  var emailInput = document.querySelector('input[name="email"]');
  var telefonInput = document.querySelector('input[name="telefon"]');
  var byInput = document.querySelector('input[name="by"]');

  function updateSummary() {
    document.getElementById("sum-navn").textContent = (navnInput.value || "").trim() || "-";

    document.getElementById("sum-email").textContent = (emailInput.value || "").trim() || "-";

    document.getElementById("sum-telefon").textContent = (telefonInput.value || "").trim() || "-";

    document.getElementById("sum-by").textContent = (byInput.value || "").trim() || "-";
  }

  // Lyt på input på alle felter
  [navnInput, emailInput, telefonInput, byInput].forEach(function (input) {
    input.addEventListener("input", updateSummary);
  });
});
