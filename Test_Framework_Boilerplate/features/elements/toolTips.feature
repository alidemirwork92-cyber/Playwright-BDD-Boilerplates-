Feature: Tool Tips widget

  Scenario: User opens Tool Tips page and hovers over elements to see tooltips
    Given I open the Tool Tips page
    When I hover over the "Hover me to see" button
    Then I should see a tooltip with text "You hovered over the Button"
