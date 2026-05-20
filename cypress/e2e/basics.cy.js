/// <reference types="Cypress" />

describe("Basic Tests", () => {
  beforeEach("Visit this website", () => {
    // cy.visit("https://parabank.parasoft.com/");
    cy.visit("/");
  });
  afterEach("Indicate test completion", () => {
    cy.log("THe test is finished");
  });

  it("Visit the website - Our first test", () => {
    cy.get(".logo").should("be.visible");
    cy.get(".caption").should("have.text", "Experience the difference");
  });

  it("Select by test example", () => {
    cy.get("a").contains("Admin Page").click();

    // cy.contains("Admin Page").click();
  });

  it("Type demonstration", () => {
    cy.get('[name = "username"]').type("Username Test");
    cy.get('[name = "password"]').type("Password Sample");
  });
});
