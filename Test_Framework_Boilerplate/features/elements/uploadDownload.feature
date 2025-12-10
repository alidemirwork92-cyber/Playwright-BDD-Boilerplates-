Feature: Upload and Download functionality

  Scenario: User can upload a file and download a file successfully
    Given I open the Upload and Download page
    When I upload a file named "example"
    Then the file should be uploaded successfully

    When I click on the download button
    Then the file should be downloaded successfully
