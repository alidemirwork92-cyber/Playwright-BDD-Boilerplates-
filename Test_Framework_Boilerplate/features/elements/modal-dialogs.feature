Feature: Modal Dialogs

  Scenario: User opens small modal and verifies content
    Given I open the Modal Dialogs page
    When I open the small modal
    Then I should see the small modal title "Small Modal"
    And I should see the small modal content

  Scenario: User opens large modal and verifies content
    Given I open the Modal Dialogs page
    When I open the large modal
    Then I should see the large modal title "Large Modal"
    And I should see the large modal content
