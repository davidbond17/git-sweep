#!/usr/bin/env node

import { execSync } from 'child_process';
import { checkbox } from '@inquirer/prompts';

function runGitCmd(cmd) {
  try {
    return execSync(cmd, { stdio: 'pipe' }).toString().trim();
  } catch (error) {
    return null;
  }
}

async function main() {
  console.log('\n🧹 Welcome to git-sweep!');

  // 1. Check if git repo
  const isGit = runGitCmd('git rev-parse --is-inside-work-tree');
  if (!isGit) {
    console.error('Error: You are not inside a Git repository. Please navigate to one first.');
    process.exit(1);
  }

  // 2. Get current branch
  const currentBranch = runGitCmd('git branch --show-current');

  // 3. Get all branches
  const branchesOutput = runGitCmd("git for-each-ref --format='%(refname:short)' refs/heads/");
  if (!branchesOutput) {
    console.log('No branches found.');
    process.exit(0);
  }

  const allBranches = branchesOutput.split('\n').filter(Boolean);
  const branchesToDelete = allBranches.filter(b => b !== currentBranch);

  if (branchesToDelete.length === 0) {
    console.log('\nYour repository is already perfectly clean. Only the current branch exists.');
    process.exit(0);
  }

  // 4. Prompt user
  const choices = branchesToDelete.map(branch => ({
    name: branch,
    value: branch
  }));

  console.log(`Current active branch: \x1b[32m${currentBranch}\x1b[0m\n`);

  const answers = await checkbox({
    message: 'Select the branches you want to delete (Space to select, Enter to confirm):',
    choices: choices,
    pageSize: 10,
  });

  if (answers.length === 0) {
    console.log('\nNo branches selected. Exiting.');
    process.exit(0);
  }

  // 5. Delete branches
  console.log('\nDeleting selected branches...');
  let successCount = 0;

  for (const branch of answers) {
    try {
      // Use -D to force delete
      execSync(`git branch -D ${branch}`, { stdio: 'pipe' });
      console.log(`Deleted branch: ${branch}`);
      successCount++;
    } catch (err) {
      console.error(`Failed to delete branch: ${branch}`);
    }
  }

  console.log(`\nSuccessfully swept ${successCount} branch(es)!`);
}

main().catch(err => {
  if (err.name === 'ExitPromptError') {
    console.log('Cancelled by user.');
  } else {
    console.error('An unexpected error occurred:', err);
  }
});
