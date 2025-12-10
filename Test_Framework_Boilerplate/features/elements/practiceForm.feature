Feature: Practice Form submission

  Scenario: User fills and submits the Practice Form successfully
    Given I open the Practice Form page
    When I fill the form with valid data
    And I submit the form
    Then I should see the confirmation modal with submitted data
