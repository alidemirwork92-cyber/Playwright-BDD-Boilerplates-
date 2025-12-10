Feature: Select Menu widget

  Scenario: User opens Select Menu page and selects an option from dropdown
    Given I open the Select Menu page
    When I select "Group 2, option 1" from the grouped dropdown
    Then the selected option should be "Group 2, option 1"
