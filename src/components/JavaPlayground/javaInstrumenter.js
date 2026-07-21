/**
 * Java Code Instrumenter
 * 
 * Transforms student Java code by inserting trace statements (System.err.println)
 * so that when the code runs on Judge0, we can reconstruct step-by-step execution
 * from stderr output.
 * 
 * Trace format: __TRACE__:originalLineNum:{"var1":"val1","var2":"val2",...}
 * 
 * Limitations:
 * - Only instruments the main() method body
 * - Best for simple single-class programs (typical for students)
 * - Does not trace inside helper method bodies (only main)
 */

const TRACE_PREFIX = '__TRACE__';

/**
 * Find all variable names declared in the code (inside main method).
 * Matches: int x = 5; / String name = "hello"; / double[] arr = ... / int x, y; etc.
 */
function findDeclaredVariables(codeLines, mainBodyStart, mainBodyEnd) {
  const vars = new Set();
  const declPattern = /^\s*(?:final\s+)?(?:int|long|short|byte|float|double|char|boolean|String|int\[\]|double\[\]|String\[\]|long\[\]|char\[\]|boolean\[\]|float\[\])\s+(.+);/;

  for (let i = mainBodyStart; i <= mainBodyEnd; i++) {
    const line = codeLines[i];
    const match = line.match(declPattern);
    if (match) {
      // Handle multiple declarations: int x = 5, y = 10;
      const declPart = match[1];
      const names = declPart.split(',').map(part => {
        const name = part.trim().split(/[\s=\[]/)[0].trim();
        return name;
      }).filter(n => n && /^[a-zA-Z_]\w*$/.test(n));
      names.forEach(n => vars.add(n));
    }
  }
  return Array.from(vars);
}

/**
 * Find the main method body boundaries (opening { to closing }).
 * Returns { start: lineIndex, end: lineIndex } of the body (exclusive of braces).
 */
function findMainMethodBody(codeLines) {
  let mainLineIdx = -1;

  // Find: public static void main(String[] args) or similar
  for (let i = 0; i < codeLines.length; i++) {
    if (/public\s+static\s+void\s+main\s*\(/.test(codeLines[i])) {
      mainLineIdx = i;
      break;
    }
  }

  if (mainLineIdx === -1) return null;

  // Find the opening brace (might be on same line or next line)
  let braceCount = 0;
  let bodyStart = -1;
  let bodyEnd = -1;

  for (let i = mainLineIdx; i < codeLines.length; i++) {
    for (const ch of codeLines[i]) {
      if (ch === '{') {
        braceCount++;
        if (braceCount === 1) {
          bodyStart = i + 1; // Body starts on next line after first {
        }
      } else if (ch === '}') {
        braceCount--;
        if (braceCount === 0) {
          bodyEnd = i - 1; // Body ends on line before closing }
          return { start: bodyStart, end: bodyEnd, mainLine: mainLineIdx };
        }
      }
    }
  }

  return null;
}

/**
 * Build a trace statement string for a given original line number and variable list.
 * The trace is a System.err.println that outputs JSON with variable values.
 */
function buildTraceStatement(originalLineNum, variables) {
  if (variables.length === 0) {
    return `        System.err.println("${TRACE_PREFIX}:${originalLineNum}:{}");`;
  }

  // Build dynamic JSON string concatenation
  // Output: System.err.println("__TRACE__:5:{\"x\":\"" + x + "\",\"y\":\"" + y + "\"}");
  const parts = variables.map((v, idx) => {
    const comma = idx < variables.length - 1 ? ',' : '';
    // Use String.valueOf to handle all types safely (including arrays)
    return `"\\\"${v}\\\":\\\"" + String.valueOf(${v}) + "\\\"${comma}"`;
  });

  const jsonExpr = '"{" + ' + parts.join(' + ') + ' + "}"';
  return `        System.err.println("${TRACE_PREFIX}:${originalLineNum}:" + ${jsonExpr});`;
}

/**
 * Determine if a line is a "traceable" statement (not a blank, comment, brace-only, or control structure header).
 */
function isTraceableLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (trimmed === '{' || trimmed === '}') return false;
  if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return false;
  
  // Do not trace these control keywords because putting a statement before them breaks Java syntax (e.g. between if and else)
  if (/^(\}|)\s*(else|catch|finally|case|default)\b/.test(trimmed)) return false;
  
  // Do not trace lines that are just closing braces (e.g. "} ")
  if (trimmed.startsWith('}') && !trimmed.includes(';')) return false;

  return true;
}

/**
 * Track which variables have been declared up to a given line.
 * Only emit trace for variables that are in scope at that point.
 */
function getVariablesInScope(codeLines, mainBodyStart, currentLine) {
  const scopeStack = [[]]; 
  let currentScopeLevel = 0;
  
  const declPattern = /^\s*(?:final\s+)?(?:int|long|short|byte|float|double|char|boolean|String|int\[\]|double\[\]|String\[\]|long\[\]|char\[\]|boolean\[\]|float\[\])\s+(.+);/;
  const forDeclPattern = /^\s*for\s*\(\s*(?:int|long|short|byte|float|double|char|boolean|String)\s+([a-zA-Z_]\w*)/;

  for (let i = mainBodyStart; i <= currentLine; i++) {
    const line = codeLines[i];
    
    // Clean string literals to avoid counting braces inside strings
    const cleanLine = line.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)*'/g, "''").replace(/\/\/.*/, '').trim();
    
    // First, process opening braces
    const openBraces = (cleanLine.match(/\{/g) || []).length;
    for (let b = 0; b < openBraces; b++) {
      scopeStack.push([]);
      currentScopeLevel++;
    }
    
    const match = cleanLine.match(declPattern);
    if (match) {
      const declPart = match[1];
      const names = declPart.split(',').map(part => {
        const name = part.trim().split(/[\s=\[]/)[0].trim();
        return name;
      }).filter(n => n && /^[a-zA-Z_]\w*$/.test(n));
      names.forEach(n => {
        if (!scopeStack[currentScopeLevel].includes(n)) {
          scopeStack[currentScopeLevel].push(n);
        }
      });
    }

    const forMatch = cleanLine.match(forDeclPattern);
    if (forMatch) {
      const name = forMatch[1];
      if (!scopeStack[currentScopeLevel].includes(name)) {
        scopeStack[currentScopeLevel].push(name);
      }
    }
    
    // Process closing braces
    const closeBraces = (cleanLine.match(/\}/g) || []).length;
    for (let b = 0; b < closeBraces; b++) {
      if (currentScopeLevel > 0) {
        scopeStack.pop();
        currentScopeLevel--;
      }
    }
  }
  
  const vars = [];
  for (const levelVars of scopeStack) {
    for (const v of levelVars) {
      if (!vars.includes(v)) vars.push(v);
    }
  }
  
  return vars;
}

/**
 * Instrument Java code with trace statements.
 * Returns { instrumentedCode, lineMapping } or null if code can't be instrumented.
 * 
 * lineMapping: Map<instrumentedLineNum, originalLineNum> for translating back.
 */
export function instrumentJavaCode(code) {
  const codeLines = code.split('\n');
  const body = findMainMethodBody(codeLines);

  if (!body) {
    return null; // Can't find main method
  }

  const { start: bodyStart, end: bodyEnd } = body;
  const result = [];
  const lineMapping = {}; // instrumentedLine -> originalLine (1-indexed)
  let instrLine = 0;

  // Copy lines before main body as-is
  for (let i = 0; i < bodyStart; i++) {
    result.push(codeLines[i]);
    instrLine++;
    lineMapping[instrLine] = i + 1;
  }

  // Instrument the main body
  for (let i = bodyStart; i <= bodyEnd; i++) {
    const originalLineNum = i + 1; // 1-indexed
    result.push(codeLines[i]);
    instrLine++;
    lineMapping[instrLine] = originalLineNum;

    if (isTraceableLine(codeLines[i])) {
      const varsInScope = getVariablesInScope(codeLines, bodyStart, i);
      const traceStmt = buildTraceStatement(originalLineNum, varsInScope);
      result.push(traceStmt);
      instrLine++;
      // This trace line maps to the same original line
      lineMapping[instrLine] = originalLineNum;
    }
  }

  // Copy lines after main body as-is
  for (let i = bodyEnd + 1; i < codeLines.length; i++) {
    result.push(codeLines[i]);
    instrLine++;
    lineMapping[instrLine] = i + 1;
  }

  return {
    instrumentedCode: result.join('\n'),
    lineMapping,
  };
}

/**
 * Parse trace output from stderr into debug steps.
 * Each trace line: __TRACE__:lineNum:{json}
 * 
 * Returns array of steps: [{ line, vars, var_changes, stdout, event }, ...]
 */
export function parseTraceOutput(stderr, stdout, codeLines = []) {
  if (!stderr) return [];

  const lines = stderr.split('\n').filter(l => l.startsWith(TRACE_PREFIX));
  if (lines.length === 0) return [];

  const steps = [];
  let prevVars = {};

  for (const traceLine of lines) {
    // __TRACE__:lineNum:{json}
    const firstColon = traceLine.indexOf(':');
    const secondColon = traceLine.indexOf(':', firstColon + 1);

    if (secondColon === -1) continue;

    const lineNum = parseInt(traceLine.substring(firstColon + 1, secondColon), 10);
    const jsonStr = traceLine.substring(secondColon + 1);

    let vars = {};
    try {
      vars = JSON.parse(jsonStr);
    } catch {
      try {
        const entries = jsonStr.slice(1, -1).split(',').map(pair => {
          const [k, v] = pair.split(':').map(s => s.replace(/"/g, '').trim());
          return [k, v];
        }).filter(([k]) => k);
        vars = Object.fromEntries(entries);
      } catch {
        vars = {};
      }
    }

    const varChanges = {};
    for (const [k, v] of Object.entries(vars)) {
      if (!(k in prevVars)) {
        varChanges[k] = 'created';
      } else if (prevVars[k] !== v) {
        varChanges[k] = 'changed';
      }
    }
    for (const k of Object.keys(prevVars)) {
      if (!(k in vars)) {
        varChanges[k] = 'removed';
      }
    }

    // Attempt to extract and evaluate condition if we have the original code
    let condition = undefined;
    if (codeLines && codeLines.length > 0 && lineNum > 0 && lineNum <= codeLines.length) {
      const lineCode = codeLines[lineNum - 1];
      let expr = null;
      
      const ifMatch = lineCode.match(/^\s*if\s*\((.+)\)\s*\{?/);
      if (ifMatch) expr = ifMatch[1];
      else {
        const forMatch = lineCode.match(/^\s*for\s*\([^;]*;\s*([^;]+)\s*;/);
        if (forMatch) expr = forMatch[1];
        else {
          const whileMatch = lineCode.match(/^\s*while\s*\((.+)\)\s*\{?/);
          if (whileMatch) expr = whileMatch[1];
        }
      }

      if (expr) {
        try {
          const typedVars = {};
          for (const [k, v] of Object.entries(vars)) {
            typedVars[k] = isNaN(Number(v)) ? v : Number(v);
          }
          const keys = Object.keys(typedVars);
          const values = Object.values(typedVars);
          
          let jsExpr = expr.replace(/\.equals\((.*?)\)/g, ' === $1');
          const fn = new Function(...keys, `return ${jsExpr};`);
          const result = fn(...values);
          condition = { expression: expr, result: result ? 'True' : 'False' };
        } catch (e) {
          condition = { expression: expr, result: 'Unknown' };
        }
      }
    }

    steps.push({
      line: lineNum,
      vars: { ...vars },
      var_changes: varChanges,
      stdout: '', // We'll fill this in after
      event: 'line',
      condition,
    });

    prevVars = { ...vars };
  }

  // Add finished step
  if (steps.length > 0) {
    steps.push({
      line: -1,
      vars: steps[steps.length - 1].vars,
      var_changes: {},
      stdout: stdout || '',
      event: 'finished',
    });
  }

  // Distribute stdout across steps (final output goes to last step)
  if (steps.length > 0 && stdout) {
    steps[steps.length - 1].stdout = stdout;
  }

  return steps;
}

/**
 * Extract non-trace lines from stderr (actual errors).
 */
export function extractRealErrors(stderr) {
  if (!stderr) return '';
  return stderr.split('\n')
    .filter(l => !l.startsWith(TRACE_PREFIX))
    .join('\n')
    .trim();
}
