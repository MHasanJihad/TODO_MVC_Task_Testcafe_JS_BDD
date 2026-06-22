@positive
Feature: Positive Test Scenarios for TODO list

  Scenario: Add a new todo item and verify its presence in the list
    When I add todo item with text "Learn JavaScript"
    Then following todo items should be visible in the list:
      | Learn JavaScript |
    And the new todo input should be empty
    And the todo count label should be "1 item left"

  Scenario: Mark a todo item as completed and verify its status
    When I add todo item with text "Learn JavaScript"
    And I mark todo item "Learn JavaScript" as completed
    Then todo item "Learn JavaScript" should be marked as completed
    And the todo count label should be "0 items left"
    And the clear completed button should be visible

  Scenario: Filter todo items by Active and Completed status
    When I add following todo items:
      | Learn JavaScript |
      | Read book        |
    Then the todo count label should be "2 items left"
    And I mark todo item "Learn JavaScript" as completed
    And I click the "Active" filter
    Then following todo items should be visible in the list:
      | Read book |
    And following todo items should not be visible in the list:
      | Learn JavaScript |
    When I click the "Completed" filter
    Then following todo items should be visible in the list:
      | Learn JavaScript |
    And following todo items should not be visible in the list:
      | Read book |

  Scenario: Edit an existing todo item and verify the changes
    When I add todo item with text "Learn JavaScript"
    And I edit todo item "Learn JavaScript" to "Learn Testcafe"
    Then following todo items should be visible in the list:
      | Learn Testcafe |
    And todo item "Learn Testcafe" should exit edit mode

  Scenario: Delete an existing todo item
    When I add todo item with text "Learn JavaScript"
    And I delete todo item "Learn JavaScript"
    Then following todo items should not be visible in the list:
      | Learn JavaScript |
    And no todo item should be added
