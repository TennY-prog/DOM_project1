// ==============================
// SELECT ALL NECESSARY ELEMENTS
// ==============================

// Total price element
const totalPriceElement = document.querySelector(".total");

// Get all product cards
const cards = document.querySelectorAll(".card");

// ==============================
// FUNCTION TO UPDATE TOTAL PRICE
// ==============================
function updateTotal() {
  let total = 0;

  cards.forEach(card => {
    const unitPrice = parseInt(
      card.querySelector(".unit-price").innerText
    );
    const quantity = parseInt(
      card.querySelector(".quantity").innerText
    );

    total += unitPrice * quantity;
  });

  totalPriceElement.innerText = `${total} $`;
}

// ==============================
// LOOP THROUGH EACH CARD
// ==============================
cards.forEach(card => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const trashBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");
  const quantityElement = card.querySelector(".quantity");

  // ==============================
  // INCREASE QUANTITY
  // ==============================
  plusBtn.addEventListener("click", () => {
    quantityElement.innerText++;
    updateTotal();
  });

  // ==============================
  // DECREASE QUANTITY
  // ==============================
  minusBtn.addEventListener("click", () => {
    if (quantityElement.innerText > 0) {
      quantityElement.innerText--;
      updateTotal();
    }
  });

  // ==============================
  // DELETE PRODUCT
  // ==============================
  trashBtn.addEventListener("click", () => {
    card.closest(".card-body").remove();
    updateTotal();
  });

  // ==============================
  // LIKE PRODUCT (HEART TOGGLE)
  // ==============================
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("text-danger");
  });
});
