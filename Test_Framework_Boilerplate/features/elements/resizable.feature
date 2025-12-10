Feature: Resizable widget

  Scenario: User opens Resizable page and resizes the box
    Given I open the Resizable page
    When I resize the box by 50 pixels to the right and 30 pixels down
    Then the box size should increase accordingly
