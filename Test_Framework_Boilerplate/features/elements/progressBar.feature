Feature: Progress Bar widget

  Scenario: User opens Progress Bar page and starts the progress
    Given I open the Progress Bar page
    When I start the progress bar
    Then the progress bar should move from 0 to 100 percent
