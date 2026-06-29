import { execSync } from 'node:child_process';

const stacks = ['react-vite', 'react-webpack', 'vue-vite', 'vue-webpack'];

function run(command) {
  execSync(command, { stdio: 'inherit' });
}

function fileExists(path) {
  try {
    execSync(`git cat-file -e ${path}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function branchExists(name) {
  try {
    execSync(`git show-ref --verify --quiet refs/heads/${name}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

run('git rev-parse --is-inside-work-tree');

if (!fileExists('HEAD^{commit}')) {
  console.error('Please create an initial commit on the current branch before creating combo branches.');
  process.exit(1);
}

const currentBranch = execSync('git branch --show-current').toString().trim() || 'main';
const baseRef = 'HEAD';

for (const main of stacks) {
  for (const micro of stacks) {
    const branch = `combo/${main}__${micro}`;

    if (branchExists(branch)) {
      console.log(`Skip existing branch: ${branch}`);
      continue;
    }

    console.log(`Creating ${branch}`);
    run(`git checkout -b ${branch} ${baseRef}`);
    run(`node scripts/scaffold-combo.mjs --main=${main} --child=${micro}`);
    run('git add .');
    run(`git commit --allow-empty -m "feat(combo): scaffold ${main} main + ${micro} child"`);
    run(`git checkout ${currentBranch}`);
  }
}

console.log('All combo branches are ready.');
