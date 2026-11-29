const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

const paywalls = ["nytimes.com", "wsj.com", "bloomberg.com", "medium.com", "forbes.com", "wired.com"];

function isVrijArtikel(artikel) {
  if (!artikel.url) {
    return false;
  }
  for (const site of paywalls) {
    if (artikel.url.includes(site)) {
      return false;
    }
  }
  return true;
}

fetch("https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=15")
  .then(response => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then(data => {
    const artikels = data.hits.filter(isVrijArtikel).slice(0, 5);

    if (artikels.length === 0) {
      melding.textContent = "Er zijn momenteel geen artikels beschikbaar.";
      return;
    }

    melding.textContent = "";

    for (const artikel of artikels) {
      const kaartje = sjabloon.content.cloneNode(true);

      const link = kaartje.querySelector('[data-veld="link"]');
      link.href = artikel.url;
      link.textContent = artikel.title;

      kaartje.querySelector('[data-veld="auteur"]').textContent = artikel.author;
      kaartje.querySelector('[data-veld="datum"]').textContent = artikel.created_at.slice(0, 10);

      lijst.append(kaartje);
    }
  })
  .catch(fout => {
    melding.textContent = "Het nieuws kon niet worden geladen. Probeer het later opnieuw.";
    console.error("Fout bij het ophalen: " + fout);
  });