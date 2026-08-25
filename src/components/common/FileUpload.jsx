import { useState, useRef } from 'react';
import './FileUpload.css';

export default function FileUpload({
  label,
  accept,
  onFileSelect,
  error,
  hint,
  preview,
}) {
  const [fileName, setFileName] = useState('');
  const [previewUrl, setPreviewUrl] = useState(null);
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    onFileSelect(file);

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleClick = () => inputRef.current?.click();

  return (
    <div className="file-upload">
      <div
        className={`file-upload__area ${error ? 'file-upload__area--error' : ''}`}
        onClick={handleClick}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        role="button"
        tabIndex={0}
      >
        {preview && previewUrl ? (
          <img src={previewUrl} alt="Preview" className="file-upload__preview" />
        ) : (
          <>
            <span className="file-upload__icon">📎</span>
            <span className="file-upload__text">
              {fileName || label || 'Clique para selecionar o arquivo'}
            </span>
            {hint && <span className="file-upload__hint">{hint}</span>}
          </>
        )}
      </div>
      {fileName && (
        <span className="file-upload__name">Selecionado: {fileName}</span>
      )}
      {error && <span className="field__error">{error}</span>}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="file-upload__input"
      />
    </div>
  );
}
