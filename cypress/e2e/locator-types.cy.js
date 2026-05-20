/// <reference types="Cypress" />

describe("Common Locator types", () => {
  it("List common locator types", () => {
    // ID Locator
    cy.get("#topPanel");

    //Class Locator
    cy.get(".caption");

    //Attribute Locator
    cy.get('[name="username"]');

    //Combining elements with attributes
    cy.get('input[name="username]');
  });
});
