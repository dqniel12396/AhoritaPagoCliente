import React, { useState } from 'react';
import Button from './common/Button';

const SubirRecibo = () => {
  const [archivo, setArchivo] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setArchivo(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = () => {
    console.log("Archivo a subir:", archivo);
    // Lógica para subir la imagen (por ejemplo, a Cloudinary o AWS S3)
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Subir Recibo</h1>
      <input
        type="file"
        onChange={handleFileChange}
        accept="image/*"
        className="mb-4"
      />
      {preview && (
        <div className="mb-4">
          <img src={preview} alt="Vista previa del recibo" className="max-w-xs" />
        </div>
      )}
      <Button onClick={handleUpload}>Subir Recibo</Button>
    </div>
  );
};

export default SubirRecibo;
