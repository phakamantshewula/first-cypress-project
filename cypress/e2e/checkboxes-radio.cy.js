/// <reference types="Cypress" />

describe("Select check box and radio button", () => {
  it("Radio button", () => {
    // cy.visit("https://parabank.parasoft.com");
    cy.visit("/");
    cy.get(".leftmenu").contains("Admin Page").click();
    cy.get('[value="restxml"]').check();
  });

  it("Check boxes", { browser: "firefox" }, () => {
    //example of local config
    cy.visit("https://mdbootstrap.com/docs/standard/forms/checkbox");
    cy.get('[id="flexCheckDefault"]')
      .check({ force: true })
      .should("be.checked");
    cy.get('[id="flexCheckChecked"]')
      .check({ force: true })
      .should("not.be.checked");
  });
});
