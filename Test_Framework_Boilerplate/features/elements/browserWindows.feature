Feature: Browser Windows

  Scenario: User opens new tabs and new windows and verifies content
    Given I open the Browser Windows page
    When I click on the New Tab button
    Then I should see the new tab with the expected content

    When I click on the New Window button
    Then I should see the new window with the expected content
