import { Selector } from "gherkin-testcafe";
import Input from "../framework/Input";
import BasePage from "./BasePage";
import Label from "../framework/Label";
import Button from "../framework/Button";
import Checkbox from "../framework/Checkbox";
import logger from "../utils/logger/logger";
import { shortWaitTimeout } from "../config/testconfig.constants";
import { pressKey } from "../utils/testcafe/testcafeUtils";

class TodoPage extends BasePage {
  constructor() {
    super('[data-testid="header"]', "TODO Header");
    this.todoInput = new Input(
      '[class="new-todo"]',
      "New Todo Input"
    );
    this.todoItems = new Label(
      '[class="todo-list"] li',
      "Todo Items"
    );
    this.todoCountLabel = new Label(
      '[class="todo-count"]',
      "Todo Count Label"
    );
    this.clearCompletedButton = new Button(
      '[class="clear-completed"]',
      "Clear Completed Button"
    );
    this.activeTodoEditInput = new Input(
      '[class="todo-list"] li[class="editing"] [class="edit"]',
      "Active Todo Edit Input"
    );
    this.todoItemSelectorByText = (todoText) =>
      Selector('[class="todo-list"] li').withText(todoText);
    this.todoItemByText = (todoText) =>
      new Label(
        this.todoItemSelectorByText(todoText),
        `Todo Item: ${todoText}`
      );
    this.todoLabelByText = (todoText) =>
      new Label(
        this.todoItemSelectorByText(todoText).find("label"),
        `Todo Label: ${todoText}`
      );
    this.todoCheckboxByText = (todoText) =>
      new Checkbox(
        this.todoItemSelectorByText(todoText).find('[class="toggle"]'),
        `Todo Checkbox: ${todoText}`
      );
    this.deleteTodoButtonByText = (todoText) =>
      new Button(
        this.todoItemSelectorByText(todoText).find('[class="destroy"]'),
        `Delete Todo Button: ${todoText}`
      );
    this.completedTodoItemByText = (todoText) =>
      new Label(
        this.todoItemSelectorByText(todoText).filter('[class="completed"]'),
        `Completed Todo Item: ${todoText}`
      );
    this.editingTodoItemByText = (todoText) =>
      new Label(
        this.todoItemSelectorByText(todoText).filter('[class="editing"]'),
        `Editing Todo Item: ${todoText}`
      );
    this.filterTodosButtonByText = (filterName) =>
      new Button(
        Selector('[class="filters"] a').withText(filterName),
        `${filterName} Filter Button`
      );
  }

  async addTodoItem(todoText = "") {
    logger.info(`Adding todo item: ${todoText || "[empty]"}`);
    await this.todoInput.click();
    if (todoText) {
      await this.todoInput.typeText(todoText);
    }
    await pressKey("enter");
  }

  async completeTodoItem(todoText) {
    logger.info(`Completing todo item: ${todoText}`);
    await this.todoCheckboxByText(todoText).click();
  }

  async editTodoItem(oldTodoText, newTodoText) {
    logger.info(`Editing todo item from '${oldTodoText}' to '${newTodoText}'`);
    await this.todoLabelByText(oldTodoText).doubleClick();
    await this.activeTodoEditInput.clear();
    await this.activeTodoEditInput.typeText(newTodoText);
    await pressKey("enter");
  }

  async clearTodoItem(todoText) {
    logger.info(`Clearing text from todo item: ${todoText}`);
    await this.todoLabelByText(todoText).doubleClick();
    await this.activeTodoEditInput.clear();
    await pressKey("enter");
  }

  async deleteTodoItem(todoText) {
    logger.info(`Deleting todo item: ${todoText}`);
    await this.todoItemByText(todoText).hover();
    await this.deleteTodoButtonByText(todoText).click();
  }

  async clickFilter(filterName) {
    logger.info(`Clicking filter: ${filterName}`);
    await this.filterTodosButtonByText(filterName).click();
  }

  async isTodoInEditMode(todoText) {
    return this.editingTodoItemByText(todoText).isVisible(shortWaitTimeout);
  }
}

export default new TodoPage();
