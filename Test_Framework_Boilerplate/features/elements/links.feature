Feature: Links functionality

  Scenario: User can click on links and verify the result
    Given I open the Links page
    When I click on the "Home" link
    Then I should be navigated to the Demo QA home page

    When I click on the "Created" link
    Then I should see the "Created" message

    When I click on the "No Content" link
    Then I should see the "No Content" message
