Feature: Slider widget

  Scenario: User opens Slider page and moves the slider to a value
    Given I open the Slider page
    When I set the slider value to 75
    Then the slider value should be 75
