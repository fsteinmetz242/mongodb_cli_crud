import { db } from "#db";
import { Command } from "commander";
import { ObjectId } from "mongodb";

const program = new Command();
const collection = db.collection("products");
program
  .name("ecommerce-cli")
  .description("Simple product CRUD CLI")
  .version("1.0.0");

// CREATE ok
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

// READ ok
program
  .command("list")
  .description("List all products")
  .action(async () => {
    console.log("CLI application was called with list command");
    const listProd = await collection.find().toArray();
    console.log(listProd);
  });

// ##########
// GET ok
program
  .command("get")
  .description("Get a product by ID")
  .argument("<id>", "Product id")
  .action(async (id) => {
    console.log("CLI application was called with get command", { id });
    const objID = new ObjectId(id);
    const listProd = await collection.findOne({ _id: objID });
    console.log(listProd);
  });

// SEARCH ok
program
  .command("search")
  .description("Search a product by tag")
  .argument("<tag>", "Product tag")
  .action(async (tag) => {
    console.log("CLI application was called with get command", { tag });
    const listProd = await collection.find({ tags: tag }).toArray();
    console.log(listProd);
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
  .argument("<name>", "Product name")
  .argument("<stock>", "Stock quantity")
  .argument("<price>", "Product price")
  .argument("<tag>", "Tag string")

  .action(async (id, nameStr, stockStr, priceStr, tagStr) => {
    console.log(
      "CLI application was called with update command with arguments:",
      {
        id,
        nameStr,
        stockStr,
        priceStr,
        tagStr,
      }
    );
    const updProd = await collection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: { name: nameStr, price: priceStr, stock: stockStr, tags: tagStr },
      },
      { upsert: true }
    );
  });

// DELETE
program
  .command("delete")
  .description("Delete a product by ID")
  .argument("<id>", "Product id")
  .action(async (id) => {
    console.log("CLI application was called with delete command", { id });
    const delProd = await collection.deleteOne({ _id: new ObjectId(id) });
  });

program.hook("postAction", () => process.exit(0));
program.parse();
