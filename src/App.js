import { useState } from "react";
import { FileUploader } from "react-drag-drop-files";

import "./styles.css";

const fileTypes = ["JPEG", "PNG", "PDF"];

export default function App() {
  const [files, setFiles] = useState([]);

  const handleChange = (fileList) => {
    // Convert FileList to array and filter only allowed file types
    const newFiles = Array.from(fileList).filter((file) => {
      const fileExtension = file.name.split(".").pop().toUpperCase();
      return fileTypes.includes(fileExtension);
    });

    // Only add files if there are valid ones
    if (newFiles.length > 0) {
      setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    }
  };

  const removeFile = (indexToRemove) => {
    setFiles((prevFiles) =>
      prevFiles.filter((_, index) => index !== indexToRemove)
    );
  };

  const clearAllFiles = () => {
    setFiles([]);
  };

  return (
    <div className="App">
      <h1>Hello To Drag & Drop Files</h1>
      {/* Custom drag and drop area with file filtering */}
      <div
        onDrop={(e) => {
          e.preventDefault();
          const droppedFiles = Array.from(e.dataTransfer.files);
          handleChange(droppedFiles);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => e.preventDefault()}
        style={{
          border: "2px dashed #ccc",
          borderRadius: "10px",
          padding: "40px",
          textAlign: "center",
          margin: "20px 0",
          backgroundColor: "#f9f9f9",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("file-input").click()}
      >
        <p>Drag and drop files here or click to browse</p>
        <p style={{ fontSize: "14px", color: "#666" }}>
          Allowed types: {fileTypes.join(", ")}
        </p>
        <input
          id="file-input"
          type="file"
          multiple
          onChange={(e) => handleChange(e.target.files)}
          style={{ display: "none" }}
        />
      </div>

      <div>
        {files.length === 0 ? (
          <p>No files uploaded yet</p>
        ) : (
          <div>
            <h3>Uploaded Files ({files.length}):</h3>
            <ul>
              {files.map((file, index) => (
                <li key={index} style={{ marginBottom: "8px" }}>
                  <span>{file.name}</span>
                  <button
                    onClick={() => removeFile(index)}
                    style={{ marginLeft: "10px", padding: "2px 8px" }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={clearAllFiles} style={{ marginTop: "10px" }}>
              Clear All Files
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
