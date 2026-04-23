import axios from "axios";
import { useState, useRef } from "react";

function UploadAudio({ setResult }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpload = async (file) => {
    if (!file) return;
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append("audio", file);

    try {
      const res = await axios.post("http://localhost:5001/predict", formData);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Error processing audio");
    } finally {
      setIsUploading(false);
      setIsDragActive(false);
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const onDragLeave = () => {
    setIsDragActive(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div 
      className={`upload-container ${isDragActive ? "upload-container-active" : ""}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => !isUploading && fileInputRef.current.click()}
    >
      <input
        type="file"
        accept="audio/*"
        ref={fileInputRef}
        onChange={(e) => handleUpload(e.target.files[0])}
        className="file-input"
        disabled={isUploading}
      />
      
      {isUploading ? (
        <div className="uploading-state">
          <div className="spinner"></div>
          <p className="upload-text">Analyzing audio sequence...</p>
          <p className="upload-subtext">Our AI models are extracting emotional features.</p>
        </div>
      ) : (
        <div className="upload-label">
          <div className="upload-icon">🎧</div>
          <p className="upload-text">Drop your animal audio file here</p>
          <p className="upload-subtext">or click to browse (.wav, .mp3 supported)</p>
        </div>
      )}
    </div>
  );
}

export default UploadAudio;