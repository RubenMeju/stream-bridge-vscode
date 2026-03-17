const vscode = require("vscode");
const https = require("https");
const http = require("http");
const fs = require("fs");

// const SERVER_URL = "http://localhost:3000/vscode";
function getServerUrl() {
  const config = vscode.workspace.getConfiguration("streamBridge");
  return config.get("serverUrl");
}

function sendData(data) {
  console.log("sendData llamado:", data.project);
  const SERVER_URL = getServerUrl();

  if (!SERVER_URL) {
    console.log("Server URL no configurada en settings");
    return;
  }

  const body = JSON.stringify(data);
  const url = new URL(SERVER_URL);
  const lib = url.protocol === "https:" ? https : http;

  const req = lib.request({
    hostname: url.hostname,
    port: url.port || (url.protocol === "https:" ? 443 : 80),
    path: url.pathname,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(body),
    },
  });

  req.on("error", (err) => console.log("error de red:", err.message));
  req.write(body);
  req.end();
}

function countLinesSync(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    return content.split("\n").length;
  } catch {
    return 0;
  }
}

async function collectAndSend() {
  console.log("collectAndSend iniciado");
  const workspaceFolders = vscode.workspace.workspaceFolders;
  if (!workspaceFolders) {
    console.log("sin workspace");
    return;
  }

  const projectName = workspaceFolders[0].name;
  const editor = vscode.window.activeTextEditor;
  const activeFile = editor
    ? vscode.workspace.asRelativePath(editor.document.fileName)
    : null;
  const language = editor ? editor.document.languageId : null;
  const currentLine = editor ? editor.selection.active.line + 1 : null;
  const activeFileLines = editor ? editor.document.lineCount : 0; // ← líneas del archivo actual

  const files = await vscode.workspace.findFiles(
    "**/*.{js,ts,jsx,tsx,py,css,html,json}",
    "**/node_modules/**",
  );

  let totalLines = 0;
  for (const file of files) {
    totalLines += countLinesSync(file.fsPath);
  }

  console.log(
    "enviando datos:",
    projectName,
    activeFile,
    "líneas archivo:",
    activeFileLines,
    "total:",
    totalLines,
  );

  sendData({
    project: projectName,
    activeFile,
    language,
    currentLine,
    activeFileLines,
    totalFiles: files.length,
    totalLines,
  });
}

function activate(context) {
  console.log("overlay-code-tracker activo");

  setTimeout(() => collectAndSend(), 2000);

  const interval = setInterval(() => collectAndSend(), 5000);
  context.subscriptions.push({ dispose: () => clearInterval(interval) });

  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(() => {
      console.log("archivo cambiado");
      collectAndSend();
    }),
  );

  context.subscriptions.push(
    vscode.workspace.onDidSaveTextDocument(() => {
      console.log("archivo guardado");
      collectAndSend();
    }),
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
