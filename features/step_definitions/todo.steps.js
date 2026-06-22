import { Then, When } from "@cucumber/cucumber";
import todoPage from "../../pages/TodoPage";
import { assertEmpty, assertEqual, assertFalse, assertTrue } from "../../utils/assertions/assertion";
import { removeSpecialCharacters } from "../../utils/strings/stringUtils";
import { getValuesFromDataTable } from "../../utils/data/dataUtils";

When(/^I add todo item with text "(.*)"$/, async (t, [todoText]) => {
  await todoPage.addTodoItem(todoText);
});

When(/^I add following todo items:$/, async (t, params, dataTable) => {
  const todoItems = getValuesFromDataTable(dataTable);
  for (const todoText of todoItems) {
    await todoPage.addTodoItem(todoText);
  }
});

When(/^I mark todo item "(.*)" as completed$/, async (t, [todoText]) => {
  await todoPage.completeTodoItem(todoText);
});

When(/^I click the "(All|Active|Completed)" filter$/, async (t, [filterName]) => {
  await todoPage.clickFilter(filterName);
});

When(/^I edit todo item "(.*)" to "(.*)"$/, async (t, [oldTodoText, newTodoText]) => {
  await todoPage.editTodoItem(oldTodoText, newTodoText);
});

When(/^I delete todo item "(.*)"$/, async (t, [todoText]) => {
  await todoPage.deleteTodoItem(todoText);
});

When(/^I submit a new todo without entering text$/, async () => {
  await todoPage.addTodoItem();
});

When(/^I clear text from todo item "(.*)"$/, async (t, [todoText]) => {
  await todoPage.clearTodoItem(todoText);
});

Then(/^following todo items should( not)? be visible in the list:$/, async (t, [notVisible], dataTable) => {
  const todoItems = getValuesFromDataTable(dataTable);
  for (const todoText of todoItems) {
    const isVisible = await todoPage.todoItemByText(todoText).isVisible();
    if (notVisible) {
      await assertFalse(
        isVisible,
        `Todo item '${todoText}' is visible unexpectedly`
      );
    } else {
      await assertTrue(
        isVisible,
        `Todo item '${todoText}' is not visible`
      );
    }
  }
});

Then(/^the new todo input should be empty$/, async () => {
  await assertEmpty(
    await todoPage.todoInput.getValue(),
    "New todo input is not empty"
  );
});

Then(/^the todo count label should be "(.*)"$/, async (t, [expectedCountText]) => {
  await assertEqual(
    removeSpecialCharacters(await todoPage.todoCountLabel.getText()),
    removeSpecialCharacters(expectedCountText),
    `Todo count label should be '${expectedCountText}'`
  );
});

Then(/^todo item "(.*)" should be marked as completed$/, async (t, [todoText]) => {
  await assertTrue(
    await todoPage.completedTodoItemByText(todoText).isVisible(),
    `Todo item '${todoText}' is not marked as completed`
  );
});

Then(/^the clear completed button should be visible$/, async () => {
  await assertTrue(
    await todoPage.clearCompletedButton.isVisible(),
    "Clear completed button is not visible"
  );
});

Then(/^todo item "(.*)" should exit edit mode$/, async (t, [todoText]) => {
  await assertFalse(
    await todoPage.isTodoInEditMode(todoText),
    `Todo item '${todoText}' is still in edit mode`
  );
});

Then(/^no todo item should be added$/, async () => {
  await assertEqual(
    await todoPage.todoItems.count(),
    0,
    "Todo item was added unexpectedly"
  );
});

Then(/^the footer should remain hidden$/, async () => {
  await assertFalse(
    await todoPage.todoCountLabel.isVisible(),
    "Footer is visible unexpectedly"
  );
});

Then(/^the clear completed button should remain hidden$/, async () => {
  await assertFalse(
    await todoPage.clearCompletedButton.isVisible(),
    "Clear completed button is visible unexpectedly"
  );
});
