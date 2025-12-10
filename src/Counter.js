import React, { useRef, useState, useEffect } from "react";
import axios from "axios";

export default function Counter() {
  const [formData, setFormData] = useState({
    type: "Cours",
    niveau: "1ʳᵉ année",
    filiere: "SICOM",
    telechargeable: "oui",
    acces: "ACCESSIBLE",
    nomrespo: "reda",
    module: "",
    nom: "",
  });

  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [documents, setDocuments] = useState([]);
  const fileInputRef = useRef();

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Select file
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    console.log(selectedFile)
    setFile(selectedFile);
    setFileName(selectedFile.name);
  };

  // Upload file + form data
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a PDF");

    const formdata = new FormData();
    formdata.append("file", file);
    Object.keys(formData).forEach((key) => {
      formdata.append(key, formData[key]);
    });
    formdata.append("email", "redasaad");

    try {
      const res = await axios.post(
        "http://localhost:8080/api/documents/upload",
        formdata,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert("📚 Document ajouté avec succès !");
      setFile(null);
      setFileName("");
      fetchDocuments();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l’ajout du document ❌");
    }
  };

  // Fetch all documents
  const fetchDocuments = async () => {
    const res = await axios.get("http://localhost:8080/api/documents");
    setDocuments(res.data);
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <div>
      <h2>Upload Document</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nom"
          placeholder="Nom du document"
          value={formData.nom}
          onChange={handleChange}
        />
        <input
          type="text"
          name="module"
          placeholder="Module"
          value={formData.module}
          onChange={handleChange}
        />
        <button type="button" onClick={() => fileInputRef.current.click()}>
          Select PDF
        </button>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept="application/pdf"
          onChange={handleFileChange}
        />
        {fileName && <p>{fileName}</p>}
        <button type="submit">Upload</button>
      </form>

      <h2>Documents</h2>
      <ul>
        {documents.map((doc) => (
          <li key={doc.id}>
            {doc.nom} ({doc.module}){" "}
            <button onClick={() => window.open(doc.url, "_blank")}>
              Open PDF
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
