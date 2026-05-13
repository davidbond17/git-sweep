# git-sweep

An interactive command-line interface tool that helps you visually clean up your local Git branches. It allows you to select stale or merged branches using a terminal UI checklist and safely delete them in bulk.

## Prerequisites

- Node.js installed on your machine
- Git installed on your machine

## Installation (Mac, Windows, and Linux)

This tool is designed to be installed globally on your machine so you can use it inside any of your Git repositories.

**Step 1: Download the tool**
Clone this repository to your machine and navigate into the folder:
```bash
git clone https://github.com/davidbond17/git-sweep.git
cd git-sweep
```

**Step 2: Install dependencies**
Install the required packages:
```bash
npm install
```

**Step 3: Register the command globally**
Run this command to create a global link on your computer. This tells your operating system that whenever you type `git-sweep`, it should run this script.

**For Mac and Linux users:**
(You will likely need `sudo` to bypass permission errors)
```bash
sudo npm link
```

**For Windows users:**
(Make sure to run your command prompt or terminal as Administrator)
```bash
npm link
```

---

## Usage

Now that you have successfully run `npm link`, you can use the tool in any Git repository.

**1. Navigate to the Git repository you want to clean:**
```bash
cd path/to/your/other/project
```

**2. Run the tool:**
```bash
git-sweep
```

**3. Follow the interactive prompt:**
- The tool will automatically detect your current active branch to prevent you from deleting it.
- Use the **Up/Down Arrow Keys** to navigate through the list of local branches.
- Press **Spacebar** to select or deselect a branch for deletion.
- Press **Enter** to confirm and delete the selected branches.

If no branches are selected, the tool will exit without making any changes.

## License

This project is licensed under the MIT License.
