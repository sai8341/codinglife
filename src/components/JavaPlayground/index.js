import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import { useColorMode } from '@docusaurus/theme-common';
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

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleExampleChange = (e) => {
    const key = e.target.value;
    setSelectedExample(key);
    if (JAVA_EXAMPLES[key]) {
      setCode(JAVA_EXAMPLES[key]);
      clearOutput();
    }
  };

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const clearOutput = () => {
    setOutput('');
    setError('');
  };

  const handleRunCode = async () => {
    setIsLoading(true);
    clearOutput();

    const options = {
      method: 'POST',
      url: 'https://ce.judge0.com/submissions',
      params: { base64_encoded: 'false', fields: '*' },
      headers: {
        'content-type': 'application/json'
      },
      data: {
        language_id: 62, // Java (OpenJDK 13.0.1)
        source_code: code,
      }
    };

    try {
      // Submit code
      const response = await axios.request(options);
      const token = response.data.token;

      // Poll for result
      let result = null;
      let attempts = 0;
      while (attempts < 10) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const checkOptions = {
          method: 'GET',
          url: `https://ce.judge0.com/submissions/${token}`,
          params: { base64_encoded: 'false', fields: '*' },
          headers: {
            'content-type': 'application/json'
          }
        };
        const checkResponse = await axios.request(checkOptions);
        
        // Status > 2 means it's done processing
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
            disabled={isLoading}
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
          >
            {isFullscreen ? '✖' : '⛶'}
          </button>
          <button 
            className={styles.runButton} 
            onClick={handleRunCode} 
            disabled={isLoading}
          >
            {isLoading ? (
              <><span className={styles.loadingSpinner}></span> Running</>
            ) : (
              <>▶ Run</>
            )}
          </button>
          <button className={styles.clearButton} onClick={clearOutput}>
            Clear
          </button>
        </div>
      </div>
      
      <div className={styles.splitPane}>
        <div className={styles.editorSection}>
          <Editor
            height="100%"
            language="java"
            theme={colorMode === 'dark' ? 'vs-dark' : 'light'} // Dynamic theme based on Docusaurus
            value={code}
            onChange={handleEditorChange}
            options={{
              minimap: { enabled: false },
              fontSize: 15,
              fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
              scrollBeyondLastLine: false,
              wordWrap: "on"
            }}
          />
        </div>

        <div className={styles.outputSection}>
          <div className={styles.outputHeader}>
            Output
          </div>
          <div className={styles.outputTerminal}>
            {output && <div className={`${styles.outputContent} ${styles.outputSuccess}`}>{output}</div>}
            {error && <div className={`${styles.outputContent} ${styles.outputError}`}>{error}</div>}
            {!output && !error && !isLoading && (
              <span style={{ color: 'var(--ifm-color-emphasis-600)', fontStyle: 'italic' }}>
                Click 'Run' to see output here...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
