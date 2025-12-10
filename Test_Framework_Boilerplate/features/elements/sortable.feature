Feature: Sortable widget

  Scenario: User opens Sortable page and verifies list items are sortable
    Given I open the Sortable page
    Then the sortable list should contain the items:
      | One   |
      | Two   |
      | Three |
      | Four  |
      | Five  |
      | Six   |
