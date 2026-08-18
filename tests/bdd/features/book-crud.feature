@regression @books
Feature: Book Management & AI Metadata Extraction
  As an avid reader and user of My Book Manager
  I want to search, add books manually, and scan ISBN barcodes
  So that I can effectively organize and manage my reading shelves

  Background:
    Given the user navigates to the Book Manager homepage

  @smoke
  Scenario: Verify the homepage displays default books on the shelves
    Then the page title should be "My Book Manager"
    And the books list should display the default catalog

  @ai-scan
  Scenario Outline: Scan ISBN barcode and extract metadata with Google Gemini AI
    When the user opens the "Add Book" modal
    And the user enters the ISBN or search keyword "<input>"
    And the user clicks the "AI Auto-Fill" button
    Then the book title field should contain "<expectedTitle>"
    And the author field should contain "<expectedAuthor>"

    Examples:
      | input         | expectedTitle | expectedAuthor   |
      | 9780132350884 | Clean Code    | Robert C. Martin |
      | refactoring   | Refactoring   | Martin Fowler    |

  @crud
  Scenario: Manually add a new technical book to the Tech shelf
    When the user opens the "Add Book" modal
    And the user enters the title "Building Microservices"
    And the user enters the author "Sam Newman"
    And the user selects the shelf "tech"
    And the user clicks the "Save Book" button
    Then the book "Building Microservices" should be visible in the catalog
