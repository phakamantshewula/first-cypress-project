/// <reference types="Cypress" />

describe("Common locator types", () => {
  it("List common locator types", () => {
    // cy.visit("https://parabank.parasoft.com/");
    cy.visit("/");

    cy.get(".more").contains("Read More").click();
    cy.get(".contact").click();
    cy.get(".title").should("have.text", "Customer Care");
  });

  //find elements within element
  it("cy.find() example", () => {
    cy.visit("https://parabank.parasoft.com/");
    cy.get("#headerPanel").find(".leftmenu");
    cy.get("#footerPanel").find("li").contains("Services").click();
  });
});
