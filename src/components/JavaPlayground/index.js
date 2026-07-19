import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import styles from './styles.module.css';

const DEFAULT_CODE = `// Online Java Compiler
// Use this editor to write, compile and run your Java code online

class Main {
    public static void main(String[] args) {
        System.out.println("Hai, Coding Life fam");
    }
}`;

export default function JavaPlayground() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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
    <div className={styles.playgroundContainer}>
      <div className={styles.playgroundHeader}>
        <div className={styles.headerTabs}>
          <div className={styles.fileTab}>Main.java</div>
        </div>
        
        <div className={styles.headerActions}>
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
            theme="vs-dark" // Forced dark mode for IDE feel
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
            {output && <pre className={`${styles.outputContent} ${styles.outputSuccess}`}>{output}</pre>}
            {error && <pre className={`${styles.outputContent} ${styles.outputError}`}>{error}</pre>}
            {!output && !error && !isLoading && (
              <span style={{ color: '#666', fontStyle: 'italic' }}>
                Click 'Run' to see output here...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
