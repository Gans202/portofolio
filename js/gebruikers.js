const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://randomuser.me/api/?results=6")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        melding.textContent = "";

        for (const gebruiker of data.results) {
            const kaartje = sjabloon.content.cloneNode(true);
            const naam = gebruiker.name.first + " " + gebruiker.name.last;

            const foto = kaartje.querySelector('[data-veld="foto"]');
            foto.src = gebruiker.picture.large;
            foto.alt = "Foto van " + naam;

            kaartje.querySelector('[data-veld="naam"]').textContent = naam;
            kaartje.querySelector('[data-veld="land"]').textContent = gebruiker.location.country;

            const mail = kaartje.querySelector('[data-veld="mail"]');
            mail.href = "mailto:" + gebruiker.email;
            mail.textContent = gebruiker.email;

            lijst.append(kaartje);
        }
    })
    .catch(fout => {
        melding.textContent = "De gebruikers konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });