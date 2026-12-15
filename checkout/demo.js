const form = document.querySelector("#demo-order");
const quantity = document.querySelector("#demo-quantity");
const zone = document.querySelector("#demo-zone");
const confirmation = document.querySelector("#demo-confirmation");
const unitPrice = 70;
const deliveryFees = { inside: 80, outside: 160 };
const taka = amount => `৳${amount}`;

function updateSummary() {
  const subtotal = Number(quantity.value) * unitPrice;
  const delivery = deliveryFees[zone.value];
  const total = subtotal + delivery;
  document.querySelector("#demo-subtotal").textContent = taka(subtotal);
  document.querySelector("#demo-delivery").textContent = taka(delivery);
  document.querySelector("#demo-total").textContent = taka(total);
  return total;
}

quantity.addEventListener("change", updateSummary);
zone.addEventListener("change", updateSummary);

document.querySelector("#sample-details").addEventListener("click", () => {
  document.querySelector("#demo-name").value = "Sample Customer";
  document.querySelector("#demo-phone").value = "01700000000";
  document.querySelector("#demo-address").value = "Demo House, Sample Road";
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const reference = crypto.randomUUID().slice(0, 8).toUpperCase();
  document.querySelector("#demo-reference").textContent = `Demo reference: DEMO-${reference}`;
  document.querySelector("#confirmed-quantity").textContent = quantity.selectedOptions[0].textContent;
  document.querySelector("#confirmed-zone").textContent = zone.selectedOptions[0].textContent;
  document.querySelector("#confirmed-total").textContent = taka(updateSummary());
  form.reset();
  updateSummary();
  form.hidden = true;
  confirmation.hidden = false;
  document.querySelector("#confirmation-title").focus();
});

updateSummary();
form.hidden = false;
