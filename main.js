const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const tasks = [];

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

function showTasks() {
  if (tasks.length === 0) {
    console.log("No tasks found.");
    return;
  }
  console.log("\n--- YOUR TASKS ---");
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task.title} | ${task.completed ? "Completed" : "Pending"}`);
    console.log(`   Description: ${task.description}`);
  });
}

async function run() {
  let running = true;
  while (running) {
    console.log("\n====== TASK MANAGER ======");
    console.log("1. Create task\n2. View tasks\n3. Update task\n4. Delete task\n5. Mark completed\n6. Exit");
    const choice = (await ask("Choose an option (1-6): ")).trim();

    if (choice === "1") {
      const title = (await ask("Task title: ")).trim();
      if (!title) {
        console.log("Title cannot be empty.");
        continue;
      }
      const description = (await ask("Task description: ")).trim();
      tasks.push({ title, description, completed: false });
      console.log("Task created.");
    } else if (choice === "2") {
      showTasks();
    } else if (choice === "3") {
      showTasks();
      if (!tasks.length) continue;
      const number = Number(await ask("Task number to update: "));
      if (!Number.isInteger(number) || number < 1 || number > tasks.length) {
        console.log("Invalid task number.");
        continue;
      }
      const task = tasks[number - 1];
      const title = (await ask("New title (Enter to keep current): ")).trim();
      const description = (await ask("New description (Enter to keep current): ")).trim();
      if (title) task.title = title;
      if (description) task.description = description;
      console.log("Task updated.");
    } else if (choice === "4") {
      showTasks();
      if (!tasks.length) continue;
      const number = Number(await ask("Task number to delete: "));
      if (!Number.isInteger(number) || number < 1 || number > tasks.length) {
        console.log("Invalid task number.");
        continue;
      }
      console.log(`Deleted: ${tasks.splice(number - 1, 1)[0].title}`);
    } else if (choice === "5") {
      showTasks();
      if (!tasks.length) continue;
      const number = Number(await ask("Task number to mark completed: "));
      if (!Number.isInteger(number) || number < 1 || number > tasks.length) {
        console.log("Invalid task number.");
        continue;
      }
      tasks[number - 1].completed = true;
      console.log("Task marked completed.");
    } else if (choice === "6") {
      console.log("Thank you for using Task Manager.");
      running = false;
    } else {
      console.log("Choose a valid option from 1 to 6.");
    }
  }
  rl.close();
}
run();
