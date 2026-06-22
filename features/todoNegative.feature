@negative
Feature: Negative Test Scenarios for TODO list

  Scenario: Try to add an empty todo item
    When I submit a new todo without entering text
    Then no todo item should be added
    And the footer should remain hidden

  Scenario: Try to add a todo item containing only spaces
    When I add todo item with text "     "
    Then no todo item should be added
    And the footer should remain hidden

  Scenario: Edit a todo and clear the text to verify it is removed from the list
    When I add todo item with text "Buy milk"
    And I clear text from todo item "Buy milk"
    Then following todo items should not be visible in the list:
      | Buy milk |
    And no todo item should be added

  Scenario: Clear completed button is hidden when no todo is completed
    When I add todo item with text "Buy milk"
    Then the clear completed button should remain hidden
