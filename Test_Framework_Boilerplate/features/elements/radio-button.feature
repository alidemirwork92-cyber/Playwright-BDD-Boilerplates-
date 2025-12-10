Feature: Radio Button functionality

  Scenario: User can select Yes radio button and see success message
    Given I open the Radio Button page
    When I select the "Yes" radio button
    Then I should see the success message displayed