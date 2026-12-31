const tripPackages = [
  {
    destination: "goa",
    destinationName: "Goa",
    title: "Goa Beach Escape",
    duration: "5 days / 4 nights",
    summary:
      "Relax on sunny beaches, explore historic Goa, and enjoy the local food.",
    images: [
      { src: "./images/goa-beach-main.jpg", alt: "Palm-lined beach in Goa" },
      { src: "./images/goa-coast.jpg", alt: "Waves along the Goa coast" },
      { src: "./images/goa-sunset.jpg", alt: "Sunny beach in Goa" },
    ],
    itinerary: [
      "Day 1: Arrive in Goa and relax at the beach.",
      "Day 2: Visit North Goa beaches and Fort Aguada.",
      "Day 3: Explore Old Goa and Panjim.",
      "Day 4: Enjoy South Goa beaches and local food.",
      "Day 5: Have breakfast and depart.",
    ],
    transportOptions: ["Flight", "Train", "Bus"],
    transportNote:
      "Local transfers in Goa are included. Travel to Goa is not included in the package price.",
    price: "₹18,499",
    inclusions:
      "5 days / 4 nights · Stay, breakfast, and local transfers included.",
  },
  {
    destination: "manali",
    destinationName: "Manali",
    title: "Manali Mountain Trail",
    duration: "6 days / 5 nights",
    summary:
      "Explore mountain valleys, villages, and scenic Himalayan viewpoints.",
    images: [
      {
        src: "./images/manali-village.jpg",
        alt: "Himalayan mountains and prayer flags near Manali",
      },
      { src: "./images/manali.jpg", alt: "Snowy mountain trail near Manali" },
      {
        src: "./images/manali-river.jpg",
        alt: "River and Himalayan peaks near Manali",
      },
    ],
    itinerary: [
      "Day 1: Arrive in Manali and check in to your hotel.",
      "Day 2: Visit Hadimba Temple and explore Manali town.",
      "Day 3: Enjoy the mountain views at Solang Valley.",
      "Day 4: Visit Naggar village and its castle.",
      "Day 5: Relax or explore a nearby village.",
      "Day 6: Have breakfast and depart.",
    ],
    transportOptions: ["Flight", "Train", "Bus"],
    transportNote: "Travel to Manali is not included in the package price.",
    price: "₹21,999",
    inclusions:
      "6 days / 5 nights · Mountain stay, breakfast, and sightseeing.",
  },
  {
    destination: "varanasi",
    destinationName: "Varanasi",
    title: "Soulful Varanasi",
    duration: "4 days / 3 nights",
    summary:
      "Discover ancient ghats, peaceful river views, and the culture of Varanasi.",
    images: [
      { src: "./images/varanasi-ghats.jpg", alt: "Ghats in Varanasi" },
      { src: "./images/varanasi.jpg", alt: "Varanasi riverside" },
      {
        src: "./images/varanasi-aarti.jpg",
        alt: "Ganga Aarti ceremony in Varanasi",
      },
    ],
    itinerary: [
      "Day 1: Arrive in Varanasi and visit the evening aarti.",
      "Day 2: Take a morning boat ride and explore the old city.",
      "Day 3: Visit Sarnath and try local food.",
      "Day 4: Have breakfast and depart.",
    ],
    transportOptions: ["Flight", "Train", "Bus"],
    transportNote: "Travel to Varanasi is not included in the package price.",
    price: "₹14,750",
    inclusions:
      "4 days / 3 nights · Heritage hotel, breakfast, and guided tour.",
  },
  {
    destination: "singapore",
    destinationName: "Singapore",
    title: "Singapore City Discovery",
    duration: "5 days / 4 nights",
    summary:
      "Visit gardens, waterfront attractions, and lively neighborhoods in Singapore.",
    images: [
      { src: "./images/singapore.jpg", alt: "Singapore city skyline" },
      {
        src: "./images/singapore-gardens.jpg",
        alt: "Supertree Grove at Gardens by the Bay",
      },
      {
        src: "./images/singapore-flyer.jpg",
        alt: "Singapore Flyer observation wheel",
      },
    ],
    itinerary: [
      "Day 1: Arrive in Singapore and explore Marina Bay.",
      "Day 2: Visit Gardens by the Bay.",
      "Day 3: Spend the day at Sentosa Island.",
      "Day 4: Explore Chinatown and Little India.",
      "Day 5: Have breakfast and depart.",
    ],
    transportOptions: ["Flight"],
    transportNote:
      "International flights are not included in the package price.",
    price: "₹58,999",
    inclusions:
      "5 days / 4 nights · Central hotel, breakfast, city tour, and selected tickets.",
  },
  {
    destination: "kashmir",
    destinationName: "Kashmir",
    title: "Kashmir Valley Retreat",
    duration: "7 days / 6 nights",
    summary:
      "Enjoy peaceful lakes, flower-filled valleys, gardens, and mountain views.",
    images: [
      {
        src: "./images/kashmir-valley.jpg",
        alt: "Green Kashmir valley and hillside homes",
      },
      {
        src: "./images/kashmir-gulmarg.jpg",
        alt: "Snowy mountains and pine trees in Gulmarg",
      },
      {
        src: "./images/kashmir-shikara.jpg",
        alt: "Fruit seller on a shikara in Dal Lake",
        credit: {
          source:
            "https://commons.wikimedia.org/wiki/File:Mobile_fruit_seller_on_shikara_in_Dal_lake_%2C_Srinagar_%2CKashmir.jpg",
          license: "https://creativecommons.org/licenses/by/4.0/",
        },
      },
    ],
    itinerary: [
      "Day 1: Arrive in Srinagar and relax by Dal Lake.",
      "Day 2: Visit the Mughal gardens and enjoy a shikara ride.",
      "Day 3: Take a day trip to Gulmarg.",
      "Day 4: Travel to Pahalgam and explore the valley.",
      "Day 5: Enjoy a relaxed day in Pahalgam.",
      "Day 6: Return to Srinagar.",
      "Day 7: Have breakfast and depart.",
    ],
    transportOptions: ["Flight", "Train", "Bus"],
    transportNote: "Travel to Kashmir is not included in the package price.",
    price: "₹32,499",
    inclusions:
      "7 days / 6 nights · Scenic hotels, breakfast, shikara ride, and local transfers.",
  },
  {
    destination: "rajasthan",
    destinationName: "Rajasthan",
    title: "Royal Rajasthan",
    duration: "6 days / 5 nights",
    summary:
      "See royal forts, colorful markets, desert scenery, and local traditions.",
    images: [
      { src: "./images/rajasthan.jpg", alt: "Rajasthan palace" },
      { src: "./images/jaipur.jpg", alt: "Hawa Mahal in Jaipur" },
      {
        src: "./images/jaisalmer-fort.jpg",
        alt: "Jaisalmer Fort in Rajasthan",
      },
    ],
    itinerary: [
      "Day 1: Arrive in Jaipur and settle in.",
      "Day 2: Visit Amber Fort and Hawa Mahal.",
      "Day 3: Travel to Jodhpur and explore the blue city.",
      "Day 4: Visit Mehrangarh Fort and the local market.",
      "Day 5: Enjoy a desert camp experience.",
      "Day 6: Have breakfast and depart.",
    ],
    transportOptions: ["Flight", "Train", "Bus"],
    transportNote: "Travel to Rajasthan is not included in the package price.",
    price: "₹27,999",
    inclusions:
      "6 days / 5 nights · Heritage stays, breakfast, sightseeing, and desert camp.",
  },
];

const selectedDestination =
  new URLSearchParams(window.location.search).get("destination") || "goa";
const selectedPackage = tripPackages.find(function (tripPackage) {
  return tripPackage.destination === selectedDestination;
});

const tripContent = document.getElementById("tripContent");
const tripNotFound = document.getElementById("tripNotFound");

if (!selectedPackage) {
  tripContent.hidden = true;
  tripNotFound.hidden = false;
} else {
  document.title = selectedPackage.title + " - ChaloChale";
  document.getElementById("tripMeta").textContent =
    selectedPackage.destinationName + " · " + selectedPackage.duration;
  document.getElementById("tripTitle").textContent = selectedPackage.title;
  document.getElementById("tripSummary").textContent = selectedPackage.summary;
  document.getElementById("packagePrice").textContent = selectedPackage.price;
  document.getElementById("packageInclusions").textContent =
    selectedPackage.inclusions;
  document.getElementById("transportNote").textContent =
    selectedPackage.transportNote;

  const tripGallery = document.getElementById("tripGallery");
  const mainImage = document.createElement("img");
  mainImage.className = "trip-gallery-main";
  mainImage.src = selectedPackage.images[0].src;
  mainImage.alt = selectedPackage.images[0].alt;
  tripGallery.appendChild(mainImage);

  if (selectedPackage.images.length > 1) {
    const sideGallery = document.createElement("div");
    sideGallery.className = "trip-gallery-side";

    selectedPackage.images.slice(1).forEach(function (image) {
      const galleryImage = document.createElement("img");
      galleryImage.src = image.src;
      galleryImage.alt = image.alt;
      sideGallery.appendChild(galleryImage);
    });

    tripGallery.appendChild(sideGallery);
  } else {
    tripGallery.classList.add("trip-gallery-single");
  }

  const creditedImage = selectedPackage.images.find(function (image) {
    return image.credit;
  });
  if (creditedImage) {
    const photoCredit = document.getElementById("tripPhotoCredit");
    const sourceLink = document.createElement("a");
    sourceLink.href = creditedImage.credit.source;
    sourceLink.textContent = "Harvinder Chandigarh / Wikimedia Commons";
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";

    const licenseLink = document.createElement("a");
    licenseLink.href = creditedImage.credit.license;
    licenseLink.textContent = "CC BY 4.0";
    licenseLink.target = "_blank";
    licenseLink.rel = "noopener noreferrer";

    photoCredit.append(
      "Dal Lake photo by ",
      sourceLink,
      ", cropped, ",
      licenseLink,
      ".",
    );
    photoCredit.hidden = false;
  }

  const itineraryList = document.getElementById("tripItinerary");
  selectedPackage.itinerary.forEach(function (day) {
    const item = document.createElement("li");
    item.textContent = day;
    itineraryList.appendChild(item);
  });

  const transportOptions = document.getElementById("transportOptions");
  selectedPackage.transportOptions.forEach(function (option) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "transport";
    radio.value = option.toLowerCase();
    label.append(radio, " " + option);
    transportOptions.appendChild(label);
  });
}
