Feature: Accordion widget

  Scenario: User opens Accordion page and expands first section
    Given I open the Accordion page
    When I expand the first section
    Then I should see the content of the first section

  Scenario: User expands second section and verifies content
    Given I open the Accordion page
    When I expand the second section
    Then I should see the content of the second section

  Scenario: User expands third section and verifies content
    Given I open the Accordion page
    When I expand the third section
    Then I should see the content of the third section
