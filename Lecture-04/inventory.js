function AddToCart(num) {
    // Dynamically retrieve product details using item ID
    const pname = document.querySelector(`#product${num}`).textContent.trim();
    const priceText = document.querySelector(`#prod${num}price`).textContent.trim();
    
    const cartTableBody = document.querySelector("#Cart tbody") || document.querySelector("#Cart");

    // Create a new table row
    const tr = document.createElement('tr');

    // Product Name cell
    const tdName = document.createElement('td');
    tdName.textContent = pname;

    // Price cell
    const tdPrice = document.createElement('td');
    tdPrice.textContent = priceText;

    // Remove button cell
    const tdRemove = document.createElement('td');
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn-remove';
    removeBtn.innerHTML = '&#10005;'; // Cross icon (✕)
    removeBtn.onclick = function () {
        tr.remove();
    };

    tdRemove.appendChild(removeBtn);

    // Append cells to row
    tr.appendChild(tdName);
    tr.appendChild(tdPrice);
    tr.appendChild(tdRemove);

    // Append row to cart
    cartTableBody.appendChild(tr);
}