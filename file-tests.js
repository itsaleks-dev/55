import { writeFileAsync, readFileAsync, deleteFileAsync } from "./main2.js";

await writeFileAsync("test.txt", "Hello world!");
await readFileAsync("test.txt");
await deleteFileAsync("test.txt");
