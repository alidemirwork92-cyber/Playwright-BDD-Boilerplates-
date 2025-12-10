Feature: Alerts

  Scenario: User handles different types of alerts
    Given I open the Alerts page
    When I click on the "Alert" button
    Then I should see an alert with text "You clicked a button"

    When I click on the "Timer Alert" button
    Then I should see an alert with text "This alert appeared after 5 seconds"

    When I click on the "Confirm Box" button and accept it
    Then I should see the confirmation result text "You selected Ok"

    When I click on the "Confirm Box" button and dismiss it
    Then I should see the confirmation result text "You selected Cancel"

    When I click on the "Prompt Box" button and enter "Playwright"
    Then I should see the prompt result text "You entered Playwright"
