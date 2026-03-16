"use strict";

const Country = function (title, capital, population, area) {
  this.title = title
    this.capital = capital
    this.population = population
    this.area = area
    this.showCountry = function showCountry() {
      return `Title:${this.title},Capital:${this.capital},Population:${this.population},Area:${this.area} км²`;
    };
};
const australia = new Country("Australia", "Canberra", 26000000, 7692024);
const sweden = new Country("Sweden", "Stockholm", 10500000, 450295);
const objectProperties = (obj) => {
  for (let key in obj) {
    if (typeof obj[key] !== "function") {
      console.log(`${key}:${obj[key]}`);
    }
  }
};

objectProperties(australia);
