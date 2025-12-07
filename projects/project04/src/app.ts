/**
 * MET CS601 - Assignment 4
 * Country Management System
 */

// Top level interface
interface ICountry {
    name: string;
    flagUrl: string;
    getInfo(element: HTMLElement): HTMLElement;
}

// HTML for displaying country flag next to each name
const flagHtml = (url: string): string => `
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

// Sub classes derived from interface
class RainyCountry implements ICountry {
    name: string;
    flagUrl: string;
    rainLevel: number;

    constructor(name: string, rainLevel: number, flagUrl: string) {
        this.name = name;
        this.rainLevel = rainLevel;
        this.flagUrl = flagUrl;
    }

    getInfo(element: HTMLElement): HTMLElement {
        element.innerHTML = `
            ${flagHtml(this.flagUrl)}
            ${this.name} has a rain level of ${this.rainLevel} inches.
        `;
        return element;
    }
}

class SnowyCountry implements ICountry {
    name: string;
    flagUrl: string;
    snowLevel: number;

    constructor(name: string, snowLevel: number, flagUrl: string) {
        this.name = name;
        this.snowLevel = snowLevel;
        this.flagUrl = flagUrl;
    }

    getInfo(element: HTMLElement): HTMLElement {
        element.innerHTML = `
            ${flagHtml(this.flagUrl)}
            ${this.name} has a snow level of ${this.snowLevel} inches.
        `;
        return element;
    }
}

class IslandCountry implements ICountry {
    name: string;
    flagUrl: string;
    landSize: number;

    constructor(name: string, landSize: number, flagUrl: string) {
        this.name = name;
        this.landSize = landSize;
        this.flagUrl = flagUrl;
    }

    getInfo(element: HTMLElement): HTMLElement {
        element.innerHTML = `
            ${flagHtml(this.flagUrl)}
            ${this.name} has a land size of ${this.landSize} square miles.
        `;
        return element;
    }
}

// List of countries, three of each kind, including URL to find flag
const countries: ICountry[] = [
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

const snowyCountriesList: SnowyCountry[] = [];

// Handle SnowyCountry filtering
function checkSnowCountry(country: ICountry): SnowyCountry | null {
    if ("snowLevel" in country) {
        return country as SnowyCountry;
    }
    return null;
}

for (const c of countries) {
    const result = checkSnowCountry(c);

    if (result !== null) {
        snowyCountriesList.push(result);
    }
}

// Render function to display everything according to requirements
function render() {
    const output = document.getElementById("output") as HTMLElement;

    // List all countries
    const allCountriesHeader = document.createElement("h2");
    allCountriesHeader.textContent = "All Countries";
    output.appendChild(allCountriesHeader);

    countries.forEach(country => {
        const p = document.createElement("p");
        country.getInfo(p);
        output.appendChild(p);
    });

    output.appendChild(document.createElement("br"));

    // Sort out snowy countries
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

    // Display total snowfall across all snowy countries
    const totalSnowP = document.createElement("p");
    totalSnowP.textContent = `Total snow level: ${totalSnow} inches.`;
    output.appendChild(totalSnowP);
}

render();