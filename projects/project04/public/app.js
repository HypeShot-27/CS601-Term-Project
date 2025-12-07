"use strict";
/**
 * MET CS601 - Assignment 4
 * Country Management System
 */
const flagHtml = (url) => `
            <img
                src="${url}"
                width="30"
                style="
                    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
                    margin-right: 8px;
                    vertical-align: middle;
                "
            >
        `;
class RainyCountry {
    constructor(name, rainLevel, flagUrl) {
        this.name = name;
        this.rainLevel = rainLevel;
        this.flagUrl = flagUrl;
    }
    getInfo(element) {
        element.innerHTML = `
            ${flagHtml(this.flagUrl)}
            ${this.name} has a rain level of ${this.rainLevel} inches.
        `;
        return element;
    }
}
class SnowyCountry {
    constructor(name, snowLevel, flagUrl) {
        this.name = name;
        this.snowLevel = snowLevel;
        this.flagUrl = flagUrl;
    }
    getInfo(element) {
        element.innerHTML = `
            ${flagHtml(this.flagUrl)}
            ${this.name} has a snow level of ${this.snowLevel} inches.
        `;
        return element;
    }
}
class IslandCountry {
    constructor(name, landSize, flagUrl) {
        this.name = name;
        this.landSize = landSize;
        this.flagUrl = flagUrl;
    }
    getInfo(element) {
        element.innerHTML = `
            ${flagHtml(this.flagUrl)}
            ${this.name} has a land size of ${this.landSize} square miles.
        `;
        return element;
    }
}
const countries = [
    new RainyCountry("Colombia", 127, "https://flagcdn.com/co.svg"),
    new SnowyCountry("Canada", 144, "https://flagcdn.com/ca.svg"),
    new IslandCountry("Philippines", 115830, "https://flagcdn.com/ph.svg"),
    new RainyCountry("Indonesia", 106, "https://flagcdn.com/id.svg"),
    new SnowyCountry("Switzerland", 100, "https://flagcdn.com/ch.svg"),
    new IslandCountry("Madagascar", 226658, "https://flagcdn.com/mg.svg"),
    new RainyCountry("Singapore", 98, "https://flagcdn.com/sg.svg"),
    new SnowyCountry("Russia", 60, "https://flagcdn.com/ru.svg"),
    new IslandCountry("Saint Lucia", 238, "https://flagcdn.com/lc.svg"),
];
const snowyCountriesList = [];
function checkSnowCountry(country) {
    if ("snowLevel" in country) {
        return country;
    }
    return null;
}
for (const c of countries) {
    const result = checkSnowCountry(c);
    if (result !== null) {
        snowyCountriesList.push(result);
    }
}
function render() {
    const output = document.getElementById("output");
    const allCountriesHeader = document.createElement("h2");
    allCountriesHeader.textContent = "All Countries";
    output.appendChild(allCountriesHeader);
    countries.forEach(country => {
        const p = document.createElement("p");
        country.getInfo(p);
        output.appendChild(p);
    });
    output.appendChild(document.createElement("br"));
    const snowyHeader = document.createElement("h2");
    snowyHeader.textContent = "Snowy Countries";
    output.appendChild(snowyHeader);
    let totalSnow = 0;
    snowyCountriesList.forEach(country => {
        const p = document.createElement("p");
        country.getInfo(p);
        output.appendChild(p);
        totalSnow += country.snowLevel;
    });
    output.appendChild(document.createElement("br"));
    const totalSnowP = document.createElement("p");
    totalSnowP.textContent = `Total snow level: ${totalSnow} inches.`;
    output.appendChild(totalSnowP);
}
render();
