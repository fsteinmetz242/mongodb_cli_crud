import { db } from "#db";
import { Command } from "commander";

const program = new Command();
const collection = db.collection("products");
program
  .name("ecommerce-cli")
  .description("Simple product CRUD CLI")
  .version("1.0.0");

// CREATE
program
  .command("add")
  .description("Add a new product")
  .argument("<name>", "Product name")
  .argument("<stock>", "Stock quantity")
  .argument("<price>", "Product price")
  .action(async (name, stockStr, priceStr) => {
    console.log("CLI application was called with add command with arguments:", {
      name,
      stockStr,
      priceStr,
    });
    const insertProd = await collection.insertOne({
      name: name,
      stock: stockStr,
      price: priceStr,
    });
    console.log("insertProd: ", insertProd);
  });

// READ
program
  .command("list")
  .description("List all products")
  .action(async () => {
    console.log("CLI application was called with list command");
  });

// ##########
// GET
program
  .command("get")
  .description("Get a product by ID")
  .argument("<id>", "Product id")
  .action(async (id) => {
    console.log("CLI application was called with get command", { id });
  });

// SEARCH
program
  .command("search")
  .description("Search a product by tag")
  .argument("<tag>", "Product tag")
  .action(async (tag) => {
    console.log("CLI application was called with get command", { tag });
  });

// ADD
// program
//   .command("add")
//   .description("Add a new product")
//   .argument("<name>", "Product name")
//   .argument("<stock>", "Stock quantity")
//   .argument("<price>", "Product price")
//   .action(async (name, stockStr, priceStr) => {
//     console.log("CLI application was called with add command with arguments:", {
//       name,
//       stockStr,
//       priceStr,
//     });
//   });

// UPDATE
program
  .command("update")
  .description("Update a product by ID")
  .argument("<id>", "Product id")
  .action(async (id) => {
    console.log("CLI application was called with update command", { id });
  });

// DELETE
program
  .command("delete")
  .description("Delete a product by ID")
  .argument("<id>", "Product id")
  .action(async (id) => {
    console.log("CLI application was called with delete command", { id });
  });

program.hook("postAction", () => process.exit(0));
program.parse();
