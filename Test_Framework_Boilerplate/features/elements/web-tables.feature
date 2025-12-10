Feature: Web Tables functionality

  Scenario: User can add a new record and see it in the table
    Given I open the Web Tables page
    When I add a new record with valid data
    Then I should see the new record displayed in the table
