import React, { useState, useEffect, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import { useColorMode } from '@docusaurus/theme-common';
import { instrumentJavaCode, parseTraceOutput, extractRealErrors } from './javaInstrumenter';
import precomputedTraces from './debugTraces';
import styles from './styles.module.css';

const JAVA_EXAMPLES = {
  default: `// Online Java Compiler
// Use this editor to write, compile and run your Java code online

class Main {
    public static void main(String[] args) {
        System.out.println("Hai, Coding Life fam");
    }
}`,
  forLoop: `// Example: For Loop (Print 1 to 10)
class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}`,
  ifElse: `// Example: If-Else (Check Even or Odd)
class Main {
    public static void main(String[] args) {
        int number = 29;
        if (number % 2 == 0) {
            System.out.println(number + " is Even");
        } else {
            System.out.println(number + " is Odd");
        }
    }
}`,
  factorial: `// Example: Factorial using Recursion
class Main {
    public static void main(String[] args) {
        int num = 5;
        System.out.println("Factorial of " + num + " is " + factorial(num));
    }

    public static int factorial(int n) {
        if (n == 0) return 1;
        return n * factorial(n - 1);
    }
}`,
  pattern: `// Example: Star Pattern
class Main {
    public static void main(String[] args) {
        int rows = 5;
        for (int i = 1; i <= rows; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`
};

export default function JavaPlayground() {
  const { colorMode } = useColorMode();
  const [code, setCode] = useState(JAVA_EXAMPLES.default);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedExample, setSelectedExample] = useState('default');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Debugger state
  const [isDebugging, setIsDebugging] = useState(false);
  const [debugSteps, setDebugSteps] = useState([]);
  const [debugStepIndex, setDebugStepIndex] = useState(-1);
  const [debugError, setDebugError] = useState('');
  const [isDebugPlaying, setIsDebugPlaying] = useState(false);

  // Mobile tab state
  const [activeTab, setActiveTab] = useState('editor');

  // Editor ref for line highlighting
  const [editorInstance, setEditorInstance] = useState(null);
  const [monacoInstance, setMonacoInstance] = useState(null);
  const [decorations, setDecorations] = useState([]);

  // Load custom code passed from docs if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const customCode = localStorage.getItem('codinglife_playground_code');
      if (customCode) {
        setCode(customCode);
        setSelectedExample('custom');
        localStorage.removeItem('codinglife_playground_code');
      }
    }
  }, []);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleExampleChange = (e) => {
    const key = e.target.value;
    setSelectedExample(key);
    if (JAVA_EXAMPLES[key]) {
      setCode(JAVA_EXAMPLES[key]);
      clearOutput();
      exitDebug();
    }
  };

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const clearOutput = () => {
    setOutput('');
    setError('');
    setDebugError('');
  };

  // ========== RUN CODE ==========
  const handleRunCode = async () => {
    setIsLoading(true);
    clearOutput();
    exitDebug();

    const options = {
      method: 'POST',
      url: 'https://ce.judge0.com/submissions',
      params: { base64_encoded: 'false', fields: '*' },
      headers: {
        'content-type': 'application/json'
      },
      data: {
        language_id: 62,
        source_code: code,
      }
    };

    try {
      const response = await axios.request(options);
      const token = response.data.token;

      let result = null;
      let attempts = 0;
      while (attempts < 10) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const checkOptions = {
          method: 'GET',
          url: `https://ce.judge0.com/submissions/${token}`,
          params: { base64_encoded: 'false', fields: '*' },
          headers: { 'content-type': 'application/json' }
        };
        const checkResponse = await axios.request(checkOptions);
        if (checkResponse.data.status.id > 2) {
          result = checkResponse.data;
          break;
        }
        attempts++;
      }

      if (result) {
        if (result.status.id === 3) {
          setOutput(result.stdout || '\n');
        } else {
          setError(result.compile_output || result.stderr || result.status.description);
        }
      } else {
        setError("Execution timed out. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Error: Failed to connect to compiler API. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  // ========== DEBUGGER LOGIC ==========

  const handleDebugCode = useCallback(async () => {
    if (isLoading || isDebugging) return;

    clearOutput();
    setIsLoading(true);
    setDebugError('');

    // Check if the current code matches a predefined example
    const matchingExample = Object.keys(JAVA_EXAMPLES).find(
      key => JAVA_EXAMPLES[key].trim() === code.trim()
    );

    if (matchingExample && precomputedTraces[matchingExample]) {
      // Use pre-computed trace (instant, reliable)
      const steps = precomputedTraces[matchingExample];
      setDebugSteps(steps);
      setDebugStepIndex(0);
      setIsDebugging(true);
      setActiveTab('output');
      setIsLoading(false);
      return;
    }

    // Try instrumentation for custom code
    const instrumented = instrumentJavaCode(code);

    if (!instrumented) {
      setDebugError('Debug: Could not find a main() method in your code. Make sure your code has a "public static void main(String[] args)" method.');
      setIsLoading(false);
      return;
    }

    try {
      // Send instrumented code to Judge0
      const response = await axios.request({
        method: 'POST',
        url: 'https://ce.judge0.com/submissions',
        params: { base64_encoded: 'false', fields: '*' },
        headers: { 'content-type': 'application/json' },
        data: {
          language_id: 62,
          source_code: instrumented.instrumentedCode,
        }
      });

      const token = response.data.token;

      // Poll for result
      let result = null;
      let attempts = 0;
      while (attempts < 10) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const checkResponse = await axios.request({
          method: 'GET',
          url: `https://ce.judge0.com/submissions/${token}`,
          params: { base64_encoded: 'false', fields: '*' },
          headers: { 'content-type': 'application/json' }
        });
        if (checkResponse.data.status.id > 2) {
          result = checkResponse.data;
          break;
        }
        attempts++;
      }

      if (!result) {
        setDebugError('Debug execution timed out. Please try again.');
        setIsLoading(false);
        return;
      }

      // Check for compile errors
      if (result.status.id !== 3) {
        const realErrors = extractRealErrors(result.compile_output || result.stderr || '');
        setDebugError(`Debug failed: ${realErrors || result.status.description}`);
        setIsLoading(false);
        return;
      }

      // Parse trace output from stderr
      const steps = parseTraceOutput(result.stderr || '', result.stdout || '', code.split('\n'));

      if (steps.length === 0) {
        setDebugError('No executable steps found. Make sure your main() method has statements to execute.');
        setIsLoading(false);
        return;
      }

      setDebugSteps(steps);
      setDebugStepIndex(0);
      setIsDebugging(true);
      setActiveTab('output');
    } catch (err) {
      console.error(err);
      setDebugError('Debug failed: Could not connect to compiler API.');
    }

    setIsLoading(false);
  }, [code, isLoading, isDebugging]);

  const nextDebugStep = () => {
    setDebugStepIndex(prev => Math.min(prev + 1, debugSteps.length - 1));
  };

  const prevDebugStep = () => {
    setDebugStepIndex(prev => Math.max(prev - 1, 0));
  };

  const resetDebug = () => {
    setDebugStepIndex(0);
    setIsDebugPlaying(false);
  };

  const exitDebug = () => {
    setIsDebugging(false);
    setDebugSteps([]);
    setDebugStepIndex(-1);
    setIsDebugPlaying(false);
    setDebugError('');
    // Clear decorations
    if (editorInstance) {
      setDecorations(prev => editorInstance.deltaDecorations(prev, []));
    }
  };

  // Auto-play timer
  useEffect(() => {
    if (!isDebugPlaying || !isDebugging) return;
    if (debugStepIndex >= debugSteps.length - 1) {
      setIsDebugPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setDebugStepIndex(prev => {
        if (prev >= debugSteps.length - 1) {
          setIsDebugPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 700);
    return () => clearTimeout(timer);
  }, [isDebugPlaying, debugStepIndex, debugSteps, isDebugging]);

  // Line highlighting in Monaco Editor
  useEffect(() => {
    if (!editorInstance || !monacoInstance || !isDebugging) return;

    const currentStep = debugSteps[debugStepIndex];
    const prevStep = debugStepIndex > 0 ? debugSteps[debugStepIndex - 1] : null;

    if (!currentStep) return;

    const newDecorations = [];

    // Current line — green highlight
    if (currentStep.line > 0) {
      newDecorations.push({
        range: new monacoInstance.Range(currentStep.line, 1, currentStep.line, 1),
        options: {
          isWholeLine: true,
          className: styles.debugLineActive,
          glyphMarginClassName: styles.debugGlyphActive,
        }
      });
    }

    // Previous line — orange highlight
    if (prevStep && prevStep.line > 0 && prevStep.line !== currentStep.line) {
      newDecorations.push({
        range: new monacoInstance.Range(prevStep.line, 1, prevStep.line, 1),
        options: {
          isWholeLine: true,
          className: styles.debugLinePrev,
        }
      });
    }

    setDecorations(prev => editorInstance.deltaDecorations(prev, newDecorations));

    // Scroll to active line
    if (currentStep.line > 0) {
      editorInstance.revealLineInCenter(currentStep.line);
    }
  }, [debugStepIndex, debugSteps, isDebugging, editorInstance, monacoInstance]);

  // Clear decorations when exiting debug mode
  useEffect(() => {
    if (!isDebugging && editorInstance) {
      setDecorations(prev => editorInstance.deltaDecorations(prev, []));
    }
  }, [isDebugging, editorInstance]);

  const currentDebugStep = isDebugging && debugStepIndex >= 0 ? debugSteps[debugStepIndex] : null;
  const isDebugComplete = debugStepIndex >= debugSteps.length - 1;

  const handleEditorDidMount = (editor, monaco) => {
    setEditorInstance(editor);
    setMonacoInstance(monaco);
  };

  return (
    <div className={`${styles.playgroundContainer} ${isFullscreen ? styles.fullscreenMode : ''}`}>
      <div className={styles.playgroundHeader}>
        <div className={styles.headerTabs}>
          <div className={styles.fileTab}>Main.java</div>
        </div>
        
        <div className={styles.headerActions}>
          <select 
            className={styles.exampleSelect} 
            value={selectedExample} 
            onChange={handleExampleChange}
            disabled={isLoading || isDebugging}
            aria-label="Select Java Example Code"
          >
            <option value="default">Default Example</option>
            <option value="forLoop">For Loop</option>
            <option value="ifElse">If-Else</option>
            <option value="factorial">Factorial</option>
            <option value="pattern">Star Pattern</option>
          </select>
          <button 
            className={styles.iconButton} 
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            aria-label={isFullscreen ? "Exit Fullscreen Mode" : "Enter Fullscreen Mode"}
          >
            {isFullscreen ? 'Exit' : 'Expand'}
          </button>
          <button 
            className={styles.runButton} 
            onClick={handleRunCode} 
            disabled={isLoading || isDebugging}
            aria-label="Run Code"
          >
            {isLoading && !isDebugging ? (
              <><span className={styles.loadingSpinner}></span> Running</>
            ) : (
              <>Run Code</>
            )}
          </button>
          <button 
            className={`${styles.debugButton} ${isDebugging ? styles.debugActive : ''}`}
            onClick={isDebugging ? exitDebug : handleDebugCode} 
            disabled={isLoading && !isDebugging}
            title={isDebugging ? "Exit Debug Mode" : "Debug Step by Step"}
            aria-label={isDebugging ? "Exit Debug Mode" : "Start Debugger"}
          >
            {isLoading && !isDebugging ? (
              <><span className={styles.loadingSpinner}></span> Loading</>
            ) : isDebugging ? (
              <>Exit Debug</>
            ) : (
              <>Debug Code</>
            )}
          </button>
          {!isDebugging && (
            <button className={styles.clearButton} onClick={clearOutput} aria-label="Clear Output">
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className={styles.mobileTabs}>
        <button 
          className={`${styles.mobileTab} ${activeTab === 'editor' ? styles.mobileTabActive : ''}`} 
          onClick={() => setActiveTab('editor')}
        >
          Main.java
        </button>
        <button 
          className={`${styles.mobileTab} ${styles.mobileRunTab}`}
          onClick={isDebugging ? undefined : handleRunCode} 
          disabled={isLoading || isDebugging}
        >
          {isLoading ? 'Running' : 'Run'}
        </button>
        <button 
          className={`${styles.mobileTab} ${styles.mobileDebugTab}`}
          onClick={isDebugging ? exitDebug : handleDebugCode}
          disabled={isLoading && !isDebugging}
        >
          {isDebugging ? 'Exit' : 'Debug'}
        </button>
        <button 
          className={`${styles.mobileTab} ${activeTab === 'output' ? styles.mobileTabActive : ''}`} 
          onClick={() => setActiveTab('output')}
        >
          {isDebugging ? 'Debugger' : 'Output'}
        </button>
      </div>
      
      <div className={styles.splitPane}>
        {/* Editor Panel */}
        <div className={`${styles.editorSection} ${activeTab === 'editor' ? styles.mobileVisible : ''}`}>
          <Editor
            height="100%"
            language="java"
            theme={colorMode === 'dark' ? 'vs-dark' : 'light'}
            value={code}
            onChange={handleEditorChange}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 15,
              fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
              scrollBeyondLastLine: false,
              wordWrap: "on",
              readOnly: isDebugging,
              glyphMargin: isDebugging,
            }}
          />
        </div>

        {/* Output / Debug Panel */}
        <div className={`${styles.outputSection} ${activeTab === 'output' ? styles.mobileVisible : ''}`}>
          <div className={styles.outputHeader}>
            <span>{isDebugging ? 'Debugger' : 'Output'}</span>
            {isDebugging && (
              <span className={styles.debugStepCounter}>
                Step {debugStepIndex + 1} of {debugSteps.length}
              </span>
            )}
          </div>

          {/* Debug Controls */}
          {isDebugging && (
            <div className={styles.debugControls}>
              <button onClick={prevDebugStep} disabled={debugStepIndex <= 0} title="Previous Step">
                Prev
              </button>
              <button 
                onClick={() => setIsDebugPlaying(!isDebugPlaying)} 
                title={isDebugPlaying ? "Pause" : "Auto Play"}
              >
                {isDebugPlaying ? 'Pause' : 'Play'}
              </button>
              <button onClick={nextDebugStep} disabled={isDebugComplete} title="Next Step">
                Next
              </button>
              <button onClick={resetDebug} title="Reset to Start">
                Reset
              </button>
            </div>
          )}

          <div className={styles.outputTerminal}>
            {/* Normal mode output */}
            {!isDebugging && (
              <>
                {output && <div className={`${styles.outputContent} ${styles.outputSuccess}`}>{output}</div>}
                {error && <div className={`${styles.outputContent} ${styles.outputError}`}>{error}</div>}
                {debugError && <div className={`${styles.outputContent} ${styles.outputError}`}>{debugError}</div>}
                {!output && !error && !debugError && !isLoading && (
                  <span style={{ color: 'var(--ifm-color-emphasis-600)', fontStyle: 'italic' }}>
                    Click 'Run' to see output here...
                  </span>
                )}
              </>
            )}

            {/* Debug mode panel */}
            {isDebugging && currentDebugStep && (
              <div className={styles.debugPanel}>
                {/* Legend */}
                <div className={styles.debugLegend}>
                  <div className={styles.debugLegendItem}>
                    <span className={`${styles.debugLegendDot} ${styles.dotGreen}`}></span>
                    <span>Next Line to Run</span>
                  </div>
                  <div className={styles.debugLegendItem}>
                    <span className={`${styles.debugLegendDot} ${styles.dotOrange}`}></span>
                    <span>Just Executed</span>
                  </div>
                </div>

                {/* Variables Inspector */}
                <div className={styles.debugSection}>
                  <div className={styles.debugSectionTitle}>Variables</div>
                  {Object.keys(currentDebugStep.vars).length > 0 ? (
                    <table className={styles.debugVarsTable}>
                      <thead>
                        <tr><th>Name</th><th>Value</th></tr>
                      </thead>
                      <tbody>
                        {Object.entries(currentDebugStep.vars).map(([name, value]) => (
                          <tr key={name} className={
                            currentDebugStep.var_changes[name] === 'created' ? styles.varCreated :
                            currentDebugStep.var_changes[name] === 'changed' ? styles.varChanged : ''
                          }>
                            <td className={styles.varName}>{name}</td>
                            <td className={styles.varValue}>{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className={styles.debugEmpty}>No variables yet</div>
                  )}
                </div>

                {/* Active Condition */}
                {currentDebugStep.condition && (
                  <div className={styles.debugSection}>
                    <div className={styles.debugSectionTitle}>Active Condition</div>
                    <div className={styles.debugConditionCard}>
                      <code className={styles.conditionExpr}>{currentDebugStep.condition.expression}</code>
                      <span className={styles.conditionArrow}>➔</span>
                      <span className={`${styles.conditionResult} ${
                        currentDebugStep.condition.result === 'True' ? styles.condTrue : styles.condFalse
                      }`}>
                        {currentDebugStep.condition.result}
                      </span>
                    </div>
                  </div>
                )}

                {/* Console Output */}
                <div className={styles.debugSection}>
                  <div className={styles.debugSectionTitle}>Console Output</div>
                  <pre className={styles.debugConsole}>
                    {currentDebugStep.stdout || '(no output yet)'}
                  </pre>
                </div>

                {/* Finished state */}
                {currentDebugStep.event === 'finished' && (
                  <div className={styles.debugFinished}>
                    ✅ Program execution completed!
                  </div>
                )}

                {/* Error state */}
                {currentDebugStep.event === 'exception' && (
                  <div className={styles.debugException}>
                    ❌ {currentDebugStep.error}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
