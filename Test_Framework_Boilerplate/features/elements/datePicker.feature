Feature: Date Picker widget

  Scenario: User opens Date Picker page and selects a date
    Given I open the Date Picker page
    When I select the date "10/25/2025" in the date picker
    Then the date picker input should show "10/25/2025"

  Scenario: User selects a date and time
    Given I open the Date Picker page
    When I select the date and time "10/25/2025 12:30 PM"
    Then the date and time input should show "10/25/2025 12:30 PM"
