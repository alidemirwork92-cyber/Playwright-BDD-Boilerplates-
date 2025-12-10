Feature: Broken Links - Images functionality

  Scenario: Verify broken and valid links and images on the Broken Links - Images page
    Given I open the Broken Links - Images page
    When I check the "Valid Link"
    Then it should be valid

    When I check the "Broken Link"
    Then it should be broken

    When I check the "Valid Image"
    Then it should be loaded successfully

    When I check the "Broken Image"
    Then it should be broken
