// Checks that a day's examples really print what their "// Output:" comments say.
//
// Usage: node tools/verify.js Day_01_Variables_And_DataTypes [more day folders...]
//
// For the README, every ```js block is run on its own.
// For solution.js, the whole file is run (the "--- Task N ---" headings are ignored).
// When one line prints several times (like a console.log inside a loop), put the output
// after the code as a block, one printed line per comment line, then a blank line or code:
//   // Output:
//   // 1
//   // 2
// Trailing spaces are ignored, since you can't see them anyway.
// A line like  `x = 2; // TypeError: ...`  must stop the program with exactly that error.
// A commented-out line like  `// x = 2; // TypeError: ...`  is uncommented and run,
// so the errors students are told to try out are checked too.
//
// Browser days (a day with an index.html) run in jsdom, a pretend browser, instead of Node.
// Each README block runs on a fresh copy of index.html. solution.js runs the same way, and
// then the page checks in tools/checks/<day folder>.js make sure the page really changed.
// Each check gets (document, window, consoleLines, reload), so it can click or type and then
// look at what the page logged. A check can be async, to wait for things like fetch.
// A checks file can also export { setup, checks }: setup(window) runs before any code on the
// page, for example to swap fetch for a fake one so nothing needs the internet.
// Browser days need jsdom: run `npm install` inside tools/ once.
//
// Project days build their files step by step in the README. A block whose first line names
// a file, like `// solution.js`, `/* style.css */` or `<!-- index.html -->`, is a piece of that
// file: it isn't run, but every line of it must appear, in order, in the real file.
// A line that's only `// ...` (or `/* ... */`, `<!-- ... -->`) skips over lines of the real file.
// A ```js block whose first line is `// not run: <reason>` is skipped, for code that needs
// something the checker can't give it, like a real server. Use it rarely, and say why.
//
// Module days (a day with solution.mjs instead of solution.js) run every snippet as an .mjs
// file next to a copy of the day's .mjs files, so `import ... from "./kitchen.mjs"` works.
// A README block whose first line names a file, like `// kitchen.mjs`, must match that file.

const fs = require("fs");
const os = require("os");
const path = require("path");
const util = require("util");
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

function readText(file) {
  return normalize(fs.readFileSync(file, "utf8"));
}

// folder and extension change for module days, so imports of the day's .mjs files resolve.
function runInNode(code, folder = tempDir, extension = ".js") {
  fileCount++;
  const file = path.join(folder, "snippet" + fileCount + extension);
  fs.writeFileSync(file, code);
  const result = spawnSync(process.execPath, [file], { encoding: "utf8" });
  const lines = normalize(result.stdout).split("\n");
  lines.pop(); // the output ends with a newline, which leaves an empty last item
  const errorLine = normalize(result.stderr).split("\n").find((line) => /^\w*Error: /.test(line));
  return { lines, errorLine, exitCode: result.status };
}

// Only browser days need jsdom, so we load it the first time one comes up.
let jsdom = null;
function loadJsdom() {
  if (!jsdom) {
    try {
      jsdom = require("jsdom");
    } catch (error) {
      console.log("\nBrowser days need jsdom. Run this once, then try again:\n  cd tools\n  npm install\n");
      process.exit(1);
    }
  }
  return jsdom;
}

// Loads index.html without running its <script> tags, then runs `code` inside the page.
// Errors thrown later, like inside a click handler, are collected in pageErrors.
// `storage` fills localStorage and sessionStorage first, to act like a page that's been reloaded.
// `setup` (from the day's checks file) gets the window before any code runs.
function runInBrowser(indexPath, code, { storage = { local: {}, session: {} }, setup = null } = {}) {
  const { JSDOM, VirtualConsole } = loadJsdom();
  const lines = [];
  const pageErrors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("log", (...args) => lines.push(...util.format(...args).split("\n")));
  virtualConsole.on("error", (...args) => pageErrors.push("console.error: " + util.format(...args)));
  virtualConsole.on("jsdomError", (error) => {
    const cause = error.cause || error;
    pageErrors.push(cause.name + ": " + cause.message);
  });

  // An http address, because jsdom turns off localStorage and sessionStorage for file:// pages.
  // Every page starts with its own empty storage.
  const dom = new JSDOM(readText(indexPath), {
    url: `http://localhost/${path.basename(path.dirname(path.resolve(indexPath)))}/index.html`,
    runScripts: "outside-only",
    virtualConsole,
  });
  for (const [key, value] of Object.entries(storage.local)) dom.window.localStorage.setItem(key, value);
  for (const [key, value] of Object.entries(storage.session)) dom.window.sessionStorage.setItem(key, value);
  if (setup) setup(dom.window);

  let errorLine;
  try {
    dom.window.eval(code);
  } catch (error) {
    errorLine = error.name + ": " + error.message;
  }
  if (!errorLine && pageErrors.length > 0) errorLine = pageErrors[0];
  return { lines, errorLine, exitCode: errorLine ? 1 : 0, window: dom.window, pageErrors };
}

const isCommentedOut = (line) => /^\s*\/\//.test(line);

function verifyCode(code, label, run, ignoreLine) {
  const codeLines = code.split("\n");
  const expectedOutput = [];
  let expectedError = null;
  let inOutputBlock = false;

  codeLines.forEach((line, index) => {
    // A "// Output:" line on its own starts a block of printed lines.
    if (/^\s*\/\/ Output:\s*$/.test(line)) {
      inOutputBlock = true;
      return;
    }
    if (inOutputBlock) {
      const printed = line.match(/^\s*\/\/ ?(.*)$/);
      if (printed) {
        expectedOutput.push(printed[1]);
        return;
      }
      inOutputBlock = false;
    }

    const output = line.match(/\/\/ Output: (.*)$/);
    const error = line.match(/\/\/ (\w*Error: .*)$/);

    if (output && !isCommentedOut(line)) expectedOutput.push(output[1]);
    if (error && !isCommentedOut(line)) expectedError = error[1];

    if (error && isCommentedOut(line)) {
      const tryIt = codeLines.slice();
      tryIt[index] = line.replace(/^(\s*)\/\/ /, "$1");
      const result = run(tryIt.join("\n"));
      check(result.errorLine === error[1],
        `${label}, line ${index + 1} uncommented should give "${error[1]}"`,
        "    got: " + result.errorLine);
    }
  });

  const result = run(code);
  let actualOutput = ignoreLine ? result.lines.filter((line) => !ignoreLine(line)) : result.lines;
  actualOutput = actualOutput.map((line) => line.trimEnd());
  const expectedTrimmed = expectedOutput.map((line) => line.trimEnd());
  check(JSON.stringify(actualOutput) === JSON.stringify(expectedTrimmed),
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

// Names declared at the top level of some code (lines that start with const, let, var or function).
function topLevelNames(code) {
  return [...code.matchAll(/^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/gm)].map((match) => match[1]);
}

// True when every line of piece appears, in order and next to each other, somewhere in text.
// A line that's only "// ...", "/* ... */" or "<!-- ... -->" means "some lines skipped here":
// each part between those markers must be in text, in the same order.
// Trailing spaces and blank lines at the ends of each part don't count.
function containsPiece(text, piece) {
  const tidy = (lines) => lines.split("\n").map((line) => line.trimEnd()).join("\n");
  const isSkip = (line) => ["// ...", "/* ... */", "<!-- ... -->"].includes(line.trim());
  const parts = [[]];
  for (const line of piece.split("\n")) {
    if (isSkip(line)) parts.push([]);
    else parts[parts.length - 1].push(line);
  }
  const whole = tidy(text);
  let from = 0;
  for (const part of parts) {
    const wanted = tidy(part.join("\n")).replace(/^\n+|\n+$/g, "");
    if (wanted === "") continue;
    const found = whole.indexOf(wanted, from);
    if (found === -1) return false;
    from = found + wanted.length;
  }
  return true;
}

// A day's page checks: either a plain array of checks, or { setup, checks }.
function loadPageChecks(day) {
  const checksPath = path.join(__dirname, "checks", path.basename(path.resolve(day)) + ".js");
  if (!fs.existsSync(checksPath)) return { checksPath, setup: null, checks: null };
  const loaded = require(checksPath);
  if (Array.isArray(loaded)) return { checksPath, setup: null, checks: loaded };
  return { checksPath, setup: loaded.setup || null, checks: loaded.checks };
}

// Browser-only checks: the page loads solution.js, the files it points at exist,
// Lesson examples can be pasted into the Console, and the page checks pass.
async function verifyBrowserDay(day, indexPath, solution, readmeBlocks, pageCheckFile) {
  const html = readText(indexPath);
  check(/<script\s+src="(\.\/)?solution\.js"><\/script>/.test(html), "index.html loads solution.js with a <script> tag");

  const localFiles = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((match) => match[1]);
  localFiles.forEach((file) => {
    check(fs.existsSync(path.join(day, file)), `index.html points at ${file}, which exists`);
  });

  // solution.js and anything pasted into the Console share one set of global names,
  // so a Lesson example that reuses a name from solution.js fails with "already declared".
  const solutionNames = new Set(topLevelNames(solution));
  readmeBlocks.forEach((code, index) => {
    const clashes = topLevelNames(code).filter((name) => solutionNames.has(name));
    check(clashes.length === 0, `README block ${index + 1} can be pasted into the Console`,
      "    these names are already used by solution.js: " + clashes.join(", "));
  });

  const { checksPath, setup, checks: pageChecks } = pageCheckFile;
  if (!pageChecks) {
    check(false, "page checks are missing", "    add them to " + path.relative(process.cwd(), checksPath));
    return;
  }

  // lines keeps filling up as checks click and type, so checks can look at new logs.
  const firstPage = runInBrowser(indexPath, solution, { setup });
  const { window, lines, errorLine } = firstPage;
  if (errorLine) return; // verifyCode has already reported this error

  // reload(oldWindow) loads the page again with oldWindow's saved storage, like pressing F5.
  // reload(oldWindow, { newTab: true }) keeps only localStorage, like opening it in a new tab.
  const pages = [firstPage];
  const copyStorage = (storage) => {
    const copy = {};
    for (let i = 0; i < storage.length; i++) copy[storage.key(i)] = storage.getItem(storage.key(i));
    return copy;
  };
  const reload = (oldWindow, { newTab = false } = {}) => {
    const storage = {
      local: copyStorage(oldWindow.localStorage),
      session: newTab ? {} : copyStorage(oldWindow.sessionStorage),
    };
    const page = runInBrowser(indexPath, solution, { storage, setup });
    pages.push(page);
    return { document: page.window.document, window: page.window, lines: page.lines };
  };

  for (const [label, test] of pageChecks) {
    let ok = false;
    let details;
    try {
      ok = (await test(window.document, window, lines, reload)) === true;
    } catch (error) {
      details = "    the check threw " + error.name + ": " + error.message;
    }
    check(ok, "page: " + label, details);
  }
  // Clicking and hovering run the solution's event handlers, which can throw too.
  const pageErrors = pages.flatMap((page) => (page.errorLine ? [page.errorLine] : page.pageErrors));
  check(pageErrors.length === 0, "page: no errors while clicking and hovering", "    got: " + pageErrors.join("\n    "));
  console.log(`  page: ${pageChecks.length} checks`);
}

async function main() {
  for (const day of days) {
    console.log(day);
    const readmePath = path.join(day, "README.md");
    const indexPath = path.join(day, "index.html");
    const isBrowserDay = fs.existsSync(indexPath);
    const isModuleDay = fs.existsSync(path.join(day, "solution.mjs"));
    const solutionName = isModuleDay ? "solution.mjs" : "solution.js";
    const solutionPath = path.join(day, solutionName);
    const readmeBlocks = [];

    const pageCheckFile = isBrowserDay ? loadPageChecks(day) : null;
    let run = runInNode;
    if (isBrowserDay) {
      run = (code) => runInBrowser(indexPath, code, { setup: pageCheckFile.setup });
    } else if (isModuleDay) {
      // Copy the day's modules somewhere private, and run each snippet right next to them.
      const moduleFolder = fs.mkdtempSync(path.join(tempDir, "modules-"));
      fs.readdirSync(day).filter((file) => file.endsWith(".mjs")).forEach((file) => {
        fs.copyFileSync(path.join(day, file), path.join(moduleFolder, file));
      });
      run = (code) => runInNode(code, moduleFolder, ".mjs");
    }

    if (fs.existsSync(readmePath)) {
      const readme = readText(readmePath);
      // Matches ```js blocks, including ones indented inside a list.
      const blocks = [...readme.matchAll(/^( *)```js\n([\s\S]*?)^\1```/gm)];
      let outputCount = 0;
      blocks.forEach((block, index) => {
        const indent = block[1].length;
        const code = block[2].split("\n").map((line) => line.slice(indent)).join("\n");
        const label = `README block ${index + 1} ("${code.split("\n")[0].trim()}")`;

        // "// not run: needs a real server" and the like: shown to readers, never run.
      const notRun = code.match(/^\/\/ not run: (.+)\n/);
      if (notRun) {
        console.log(`  ${label}: not run (${notRun[1]})`);
        return;
      }

      // "// solution.js" (or any other .js file in the day) marks a piece of that file.
        const pieceOf = code.match(/^\/\/ ([\w.-]+\.js)\n/);
        if (pieceOf && fs.existsSync(path.join(day, pieceOf[1]))) {
          const real = readText(path.join(day, pieceOf[1]));
          check(containsPiece(real, code.slice(pieceOf[0].length)), `${label} is really in ${pieceOf[1]}`);
          return;
        }

        readmeBlocks.push(code);
        outputCount += verifyCode(code, label, run);

        // A block that starts with "// kitchen.mjs" is showing that file, so it must match it.
        const fileName = code.match(/^\/\/ ([\w.-]+\.m?js)\n/);
        if (fileName && fs.existsSync(path.join(day, fileName[1]))) {
          const real = readText(path.join(day, fileName[1])).trimEnd();
          check(code.trimEnd() === real, `${label} matches the real ${fileName[1]}`);
        }
      });
      // CSS and HTML pieces, like a block that starts with /* style.css */ or <!-- index.html -->
      const pieces = [...readme.matchAll(/^( *)```(?:css|html)\n(?:\/\* ([\w.-]+) \*\/|<!-- ([\w.-]+) -->)\n([\s\S]*?)^\1```/gm)];
      pieces.forEach((piece) => {
        const fileName = piece[2] || piece[3];
        const indent = piece[1].length;
        const code = piece[4].split("\n").map((line) => line.slice(indent)).join("\n");
        const filePath = path.join(day, fileName);
        check(fs.existsSync(filePath) && containsPiece(readText(filePath), code),
          `README ${fileName} piece ("${code.split("\n")[0].trim()}") is really in ${fileName}`);
      });
      console.log(`  README.md: ${blocks.length} code blocks, ${outputCount} expected output lines` +
        (pieces.length > 0 ? `, ${pieces.length} CSS/HTML pieces` : ""));
    } else {
      check(false, "README.md is missing");
    }

    if (fs.existsSync(solutionPath)) {
      const solution = readText(solutionPath);
      const outputCount = verifyCode(solution, solutionName, run, (line) => /^--- Task \d+ ---$/.test(line));
      console.log(`  ${solutionName}: ${outputCount} expected output lines`);
      if (isBrowserDay) await verifyBrowserDay(day, indexPath, solution, readmeBlocks, pageCheckFile);
    } else {
      check(false, "solution.js (or solution.mjs) is missing");
    }
  }

}

main().then(() => {
  fs.rmSync(tempDir, { recursive: true, force: true });
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
});
