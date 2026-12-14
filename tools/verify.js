// Checks that a day's examples really print what their "// Output:" comments say.
//
// Usage: node tools/verify.js Day_01_Variables_And_DataTypes [more day folders...]
//
// For the README, every ```js block is run on its own.
// For solution.js, the whole file is run (the "--- Task N ---" headings are ignored).
// A line like  `x = 2; // TypeError: ...`  must stop the program with exactly that error.
// A commented-out line like  `// x = 2; // TypeError: ...`  is uncommented and run,
// so the errors students are told to try out are checked too.

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const days = process.argv.slice(2);
if (days.length === 0) {
  console.log("Usage: node tools/verify.js <day folder> [more day folders...]");
  process.exit(1);
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "verify-"));
let fileCount = 0;
let passed = 0;
let failed = 0;

function check(ok, label, details) {
  if (ok) {
    passed++;
  } else {
    failed++;
    console.log("  FAIL: " + label + (details ? "\n" + details : ""));
  }
}

// Windows checkouts may use \r\n line endings, so we always work with \n.
function normalize(text) {
  return text.replace(/\r\n/g, "\n");
}

function runCode(code) {
  fileCount++;
  const file = path.join(tempDir, "snippet" + fileCount + ".js");
  fs.writeFileSync(file, code);
  const result = spawnSync(process.execPath, [file], { encoding: "utf8" });
  const lines = normalize(result.stdout).split("\n");
  lines.pop(); // the output ends with a newline, which leaves an empty last item
  const errorLine = normalize(result.stderr).split("\n").find((line) => /^\w*Error: /.test(line));
  return { lines, errorLine, exitCode: result.status };
}

const isCommentedOut = (line) => /^\s*\/\//.test(line);

function verifyCode(code, label, ignoreLine) {
  const codeLines = code.split("\n");
  const expectedOutput = [];
  let expectedError = null;

  codeLines.forEach((line, index) => {
    const output = line.match(/\/\/ Output: (.*)$/);
    const error = line.match(/\/\/ (\w*Error: .*)$/);

    if (output && !isCommentedOut(line)) expectedOutput.push(output[1]);
    if (error && !isCommentedOut(line)) expectedError = error[1];

    if (error && isCommentedOut(line)) {
      const tryIt = codeLines.slice();
      tryIt[index] = line.replace(/^(\s*)\/\/ /, "$1");
      const result = runCode(tryIt.join("\n"));
      check(result.errorLine === error[1],
        `${label}, line ${index + 1} uncommented should give "${error[1]}"`,
        "    got: " + result.errorLine);
    }
  });

  const result = runCode(code);
  const actualOutput = ignoreLine ? result.lines.filter((line) => !ignoreLine(line)) : result.lines;
  check(JSON.stringify(actualOutput) === JSON.stringify(expectedOutput),
    label + ": output matches the // Output: comments",
    "    expected:\n      " + expectedOutput.join("\n      ") + "\n    got:\n      " + actualOutput.join("\n      "));

  if (expectedError) {
    check(result.errorLine === expectedError, label + ": stops with the expected error",
      `    expected: ${expectedError}\n    got: ${result.errorLine}`);
  } else {
    check(result.exitCode === 0 && !result.errorLine, label + ": runs without errors",
      "    got: " + result.errorLine);
  }
  return expectedOutput.length;
}

for (const day of days) {
  console.log(day);
  const readmePath = path.join(day, "README.md");
  const solutionPath = path.join(day, "solution.js");

  if (fs.existsSync(readmePath)) {
    const readme = normalize(fs.readFileSync(readmePath, "utf8"));
    // Matches ```js blocks, including ones indented inside a list.
    const blocks = [...readme.matchAll(/^( *)```js\n([\s\S]*?)^\1```/gm)];
    let outputCount = 0;
    blocks.forEach((block, index) => {
      const indent = block[1].length;
      const code = block[2].split("\n").map((line) => line.slice(indent)).join("\n");
      outputCount += verifyCode(code, `README block ${index + 1} ("${code.split("\n")[0].trim()}")`);
    });
    console.log(`  README.md: ${blocks.length} code blocks, ${outputCount} // Output: comments`);
  } else {
    check(false, "README.md is missing");
  }

  if (fs.existsSync(solutionPath)) {
    const solution = normalize(fs.readFileSync(solutionPath, "utf8"));
    const outputCount = verifyCode(solution, "solution.js", (line) => /^--- Task \d+ ---$/.test(line));
    console.log(`  solution.js: ${outputCount} // Output: comments`);
  } else {
    check(false, "solution.js is missing");
  }
}

fs.rmSync(tempDir, { recursive: true, force: true });
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
