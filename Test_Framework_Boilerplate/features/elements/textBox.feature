Feature: Text Box Form

  Scenario: Fill the text box form
    Given I am on the text box page
    When I fill the form with valid data
    Then I should see the submitted output
