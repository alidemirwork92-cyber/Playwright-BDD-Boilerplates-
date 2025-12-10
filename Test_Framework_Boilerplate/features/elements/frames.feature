Feature: Frames

  Scenario: User interacts with frames on the page
    Given I open the Frames page
    When I get the title of the first frame
    Then I should see the text "This is a sample page"
    
    When I get the title of the second frame
    Then I should see the text "This is a sample page"
