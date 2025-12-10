Feature: Nested Frames

  Scenario: User interacts with nested frames on the page
    Given I open the Nested Frames page
    When I get the text from the parent frame
    Then I should see the text "Parent frame"
    
    When I get the text from the child frame
    Then I should see the text "Child Iframe"
