Feature: Menu widget

  Scenario: User opens Menu page and verifies menu items
    Given I open the Menu page
    Then the main menu should contain "Main Item 1", "Main Item 2", and "Main Item 3"
