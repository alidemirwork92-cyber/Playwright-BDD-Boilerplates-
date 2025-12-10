Feature: Droppable widget

  Scenario: User drags the draggable box and drops it on the drop target
    Given I open the Droppable page
    When I drag the draggable box and drop it on the drop target
    Then the drop target text should change to "Dropped!"
