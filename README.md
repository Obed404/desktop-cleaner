# Desktop Cleaner

A simple Node.js script to organize your Desktop by moving Documents and Images into categorized folders with a date-based subfolder.

## Features

- Moves Word, Excel, PowerPoint, PDF, and Text files into `Documents` folders.
- Moves image files (jpg, png, gif, bmp, ico) into `Images` folder.
- Creates a subfolder for the current date (`YYYY-MM-DD`) in each category.
- Skips files already in the target folder.

## Requirements

- Node.js >= 18
- npm

## Installation

1. Clone the repository:

## Go into the project folder:

cd desktop-cleaner

## Install dependencies:

npm install

## Usage

Make sure the script points to your Desktop (default is os.homedir()/Desktop).

## Run the script:

npm start

- The script will organize your Desktop files automatically.

## File Types Moved

- Documents: .doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt

- Images: .jpg, .jpeg, .png, .gif, .bmp, .ico

## Optional: Desktop Shortcut

To run easily:

- Right-click on Desktop → New → Shortcut

Set location to:

- C:\Windows\System32\cmd.exe /k "cd /d PATH_TO_PROJECT && npm start"

Name the shortcut Desktop Cleaner

Double-click it to run.
