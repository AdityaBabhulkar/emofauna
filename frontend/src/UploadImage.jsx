import axios from "axios";
import { useState, useRef } from "react";

function UploadImage({ setFaceResult }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleUpload = async (file) => {
    if (!file) return;
    
    // Create local preview
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5001/detect-face", formData);
      setFaceResult({ ...res.data, previewImage: objectUrl });
    } catch (err) {
      console.error(err);
      alert("Error processing image");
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
      style={{ marginTop: '20px' }}
    >
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={(e) => handleUpload(e.target.files[0])}
        className="file-input"
        disabled={isUploading}
      />
      
      {isUploading ? (
        <div className="uploading-state">
          <div className="spinner"></div>
          <p className="upload-text">Scanning face features...</p>
          <p className="upload-subtext">Our vision models are finding bounding boxes.</p>
        </div>
      ) : preview ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img src={preview} alt="Uploaded" style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '16px', marginBottom: '20px', border: '4px solid var(--skin-tone)' }} />
            <p className="upload-text">Image Uploaded Successfully</p>
            <p className="upload-subtext">Click to upload a different image</p>
        </div>
      ) : (
        <div className="upload-label">
          <div className="upload-icon">📷</div>
          <p className="upload-text">Drop an animal face photo here</p>
          <p className="upload-subtext">or click to browse (.jpg, .png)</p>
        </div>
      )}
    </div>
  );
}

export default UploadImage;
