import { house } from "./house.js";

function getProperty() {
  document.body.innerHTML = house
    .map(
      ({ image, location, price, size_meters, description, rooms }) => `
   <div class="property-card">
      <img src="${image}" alt="${location}" style="width:100%">
      <h2>${location}</h2>
      <p><strong>Price:</strong> $${price.toLocaleString()}</p>
      <p><strong>Size:</strong> ${size_meters} m²</p>
      <p>${description}</p>
      <p>${rooms.reduce((a, b) => {
        return a + b;
      })}</p>
    </div>
    `
    )
    .join("");
}
getProperty();
