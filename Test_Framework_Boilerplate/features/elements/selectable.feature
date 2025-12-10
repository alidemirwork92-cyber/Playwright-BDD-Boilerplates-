Feature: Selectable widget

  Scenario: User opens Selectable page and selects multiple items
    Given I open the Selectable page
    When I select the items:
      | Cras justo odio |
      | Morbi leo risus |
      | Porta ac consectetur ac |
    Then the selected items should be:
      | Cras justo odio |
      | Morbi leo risus |
      | Porta ac consectetur ac |
