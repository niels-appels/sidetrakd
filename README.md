# SideTrakd - Gebruikershandleiding

## Inhoudsopgave

1. [Inleiding](#1-inleiding)
2. [Screenshot](#2-screenshot)
3. [Benodigdheden](#3-benodigdheden)
4. [De applicatie draaien](#4-de-applicatie-draaien)
5. [Overige commando's](#5-overige-commandos)
6. [Testgebruikers](#6-testgebruikers)

## 1. Inleiding

SideTrakd is een webapplicatie waarmee gamers overzicht kunnen houden over
games die zij nog willen spelen of al spelen. De applicatie is Engelstalig.

Je kunt games zoeken, filteren op genre en platform en details bekijken.
Na registratie en inloggen kun je games toevoegen aan je persoonlijke
backlog, hun speelstatus wijzigen en ze weer verwijderen. Gamegegevens komen
van RAWG; accounts en backloggegevens gebruiken de NOVI API.

## 2. Screenshot

![De startpagina van SideTrakd met uitgelichte games](./docs/screenshot.png)

## 3. Benodigdheden

- Node.js en npm. Gebruik bijvoorbeeld Node.js 22.13.0 of hoger binnen de
  22.x-versie. Controleer dit met `node --version` en `npm --version`.
- Een recente browser en internet voor het installeren van pakketten en het
  gebruik van de API's.
- Het aangeleverde project met het ingevulde `.env`-bestand. Je hoeft geen
  eigen API-key aan te vragen.

De applicatie gebruikt React, React Router, Axios, `jwt-decode`, Vite en
zelfgeschreven CSS.

## 4. De applicatie draaien

1. Pak de aangeleverde ZIP uit. Open een terminal in de projectmap: de map
   waarin `package.json` en `README.md` staan.
2. Controleer of het meegeleverde `.env`-bestand ook in deze map staat. Het
   bevat `VITE_NOVI_PROJECT_ID` voor het NOVI-project en `VITE_RAWG_API_KEY`
   voor RAWG. De benodigde waarden worden meegeleverd; zet deze niet in een
   openbare repository.
3. Installeer de pakketten:

   ```bash
   npm install
   ```

4. Start de applicatie:

   ```bash
   npm run dev
   ```

5. Open het adres dat Vite in de terminal toont, normaal
   `http://localhost:5173`. Gebruik voor de NOVI API bij voorkeur `localhost`
   en controleer de toegestane oorsprong als je een andere poort gebruikt.
6. Zoek een game via **Search** en open de detailpagina. Log in om een game
   aan de backlog toe te voegen. Op **Dashboard** kun je de status aanpassen
   of de game verwijderen.

Het afzonderlijk meegeleverde NOVI-configuratiebestand hoort bij het
NOVI-project van deze oplevering. De applicatie gebruikt het bestaande
project via het project-ID in `.env`; om dat project te gebruiken hoef je het
configuratiebestand niet eerst te importeren.

Wanneer RAWG tijdelijk niet bereikbaar is, kan de applicatie beperkte
voorbeeldgegevens tonen. Een melding geeft aan wanneer voorbeeldgegevens
worden gebruikt.

## 5. Overige commando's

| Commando | Wat doet het? |
| --- | --- |
| `npm run dev` | Start de ontwikkelserver. |
| `npm run build` | Maakt een productiebuild in de map `dist`. |
| `npm run preview` | Start een lokale preview van de productiebuild. Voer eerst `npm run build` uit. |

## 6. Testgebruikers

De inloggegevens van de testgebruiker staan in het meegeleverde `.env`-bestand
bij `TEST_USER_EMAIL` en `TEST_USER_PASSWORD`. Gebruik deze gegevens op de
pagina **Login**. Deze twee variabelen zijn bedoeld voor de beoordelaar en
worden niet door de applicatie gebruikt.

Je kunt ook via de applicatie een account registreren:

1. Kies **Register** in de navigatie.
2. Vul een e-mailadres en een wachtwoord van minimaal acht tekens in en kies
   **Create Account**.
3. Log op de inlogpagina in met de zojuist geregistreerde gegevens.
