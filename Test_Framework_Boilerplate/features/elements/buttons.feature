Feature: Buttons functionality

  Scenario: User can perform double click, right click, and single click actions on buttons
    Given I open the Buttons page
    When I double click the "Double Click Me" button
    Then I should see the double click message

    When I right click the "Right Click Me" button
    Then I should see the right click message

    When I click the "Click Me" button
    Then I should see the dynamic click message
