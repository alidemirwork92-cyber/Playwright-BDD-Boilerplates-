Feature: Draggable widget

  Scenario: User drags the box to a new position
    Given I open the Draggable page
    When I drag the box by 100 pixels to the right and 50 pixels down
    Then the box should have moved accordingly
