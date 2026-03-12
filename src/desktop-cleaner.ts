import fs from "fs-extra";
import path from "path";
import os from "os";

// Desktop path
const desktopPath = path.join(os.homedir(), "Desktop");
console.log("Desktop Cleaner Running...");

// Document and Image extensions
const rules: Record<string, string> = {
  // Word
  ".doc": "Documents/Word",
  ".docx": "Documents/Word",

  // Excel
  ".xls": "Documents/Excel",
  ".xlsx": "Documents/Excel",

  // PowerPoint
  ".ppt": "Documents/PowerPoint",
  ".pptx": "Documents/PowerPoint",

  // PDFs
  ".pdf": "Documents/PDF",

  // Text files
  ".txt": "Documents/TextFiles",

  // Images
  ".jpg": "Images",
  ".jpeg": "Images",
  ".png": "Images",
  ".gif": "Images",
  ".bmp": "Images",
  ".ico": "Images", 
};

async function cleanDesktop() {
  try {
    const files = await fs.readdir(desktopPath);

    const today = new Date();
    const dateFolder = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(today.getDate()).padStart(2, "0")}`;

    for (const file of files) {
      const filePath = path.join(desktopPath, file);

      // Skip folders
      const stat = await fs.stat(filePath);
      if (stat.isDirectory()) continue;

      const ext = path.extname(file).toLowerCase();

      // Only move files in rules (documents + images)
      if (!rules[ext]) continue;

      const folderName = rules[ext];
      const targetFolder = path.join(desktopPath, folderName, dateFolder);

      await fs.ensureDir(targetFolder);

      const newPath = path.join(targetFolder, file);

      // Skip if already in target
      if (path.resolve(filePath) === path.resolve(newPath)) continue;

      await fs.move(filePath, newPath, { overwrite: true });
      console.log(`Moved ${file} -> ${folderName}/${dateFolder}`);
    }

    console.log("Desktop cleaning completed!");
  } catch (err) {
    console.error("Error cleaning Desktop:", err);
  }
}

// Run the cleaning when script is executed
cleanDesktop();