Feature: Auto Complete widget

  Scenario: User opens Auto Complete page and enters multiple colors
    Given I open the Auto Complete page
    When I enter multiple colors "Red, Green, Blue"
    Then I should see the entered colors listed

  Scenario: User clears all colors
    Given I open the Auto Complete page
    When I clear all colors
    Then I should see no colors listed
