/// <reference types="Cypress" />

describe("Open a new accout", () => {
  beforeEach("Visit base website", () => {
    // cy.visit("https://parabank.parasoft.com/");
    cy.visit("/");
  });

  it.only("Create a new account", () => {
    //First Login
    cy.get('[name="username"]').type("cypress");
    cy.get('[name="password"]').type("cypress");
    cy.get('[value="Log In"]').click();
    cy.get('[id="leftPanel"]').find("b").contains("Welcome");
    cy.get('[id="leftPanel"]').find("p").contains("Cypress Cypress");
    // cy.get(".title").should("have.text", "Accounts Overview");

    //Open a new account
    cy.get('[id="leftPanel"]').find("li").contains("Open New Account").click();
    // cy.get(".title").should("have.text", "open New Account");
    cy.get("#type").select("SAVINGS");
    cy.get("#fromAccountId").select("26220");
    cy.get('[value="Open New Account"]').click();
    // cy.get(".title").should("have.text", "Account Opened!");
    cy.get('[id="openAccountResult"]')
      .find("p")
      .contains("Congratulations, your account is now open.");
  });
});
