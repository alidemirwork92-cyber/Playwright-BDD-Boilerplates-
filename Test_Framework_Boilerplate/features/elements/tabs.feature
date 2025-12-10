Feature: Tabs widget

  Scenario: User opens Tabs page and switches between tabs
    Given I open the Tabs page
    When I switch to the "What" tab
    Then the tab content should contain "How we work"
