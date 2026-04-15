import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";
import { Upload as UploadIcon, FileVideo, Image as ImageIcon, Loader2 } from "lucide-react";
import { uploadMedia } from "../services/api";

const ACCEPTED = { "image/jpeg": [], "image/png": [], "video/mp4": [] };

export default function Upload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const onDrop = useCallback((accepted) => {
    const f = accepted[0];
    if (!f) return;
    setFile(f);
    setError(null);
    if (f.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(f));
    } else {
      setPreview(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED,
    maxFiles: 1,
  });

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await uploadMedia(file, setProgress);
      navigate(`/results/${data.id}`);
    } catch (e) {
      setError(e.response?.data?.detail || "Analysis failed. Ensure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <h1 className="text-2xl font-bold text-slate-800">Analyze Traffic Media</h1>

      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-slate-700">
        {/* Dropzone */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300
            ${isDragActive ? "border-emerald-500 bg-emerald-50" : "border-slate-300 hover:border-emerald-400 hover:bg-slate-50"}`}
        >
          <input {...getInputProps()} />
          <UploadIcon size={48} className={`mx-auto mb-4 transition-colors ${isDragActive ? 'text-emerald-500' : 'text-slate-400'}`} />
          <p className="text-lg font-semibold text-slate-700">
            {isDragActive ? "Drop the file here" : "Drag & drop or click to upload"}
          </p>
          <p className="text-sm text-slate-500 mt-2">Supports JPG, PNG, MP4 up to 100MB</p>
        </div>

        {/* Preview */}
        {file && (
          <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 text-sm text-slate-700 font-medium pb-4 border-b border-slate-200">
              {file.type.startsWith("video") ? <FileVideo size={20} className="text-emerald-500" /> : <ImageIcon size={20} className="text-emerald-500" />}
              <span className="truncate">{file.name}</span>
              <span className="text-slate-500 ml-auto whitespace-nowrap">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
            {preview && (
              <img src={preview} alt="preview" className="rounded-lg max-h-72 w-full object-contain bg-slate-100 border border-slate-200" />
            )}
            {!preview && file.type.startsWith("video") && (
              <video src={URL.createObjectURL(file)} controls className="rounded-lg max-h-72 w-full bg-slate-900 border border-slate-800" />
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-600 rounded-xl px-5 py-4 text-sm font-medium">
            Error: {error}
          </div>
        )}

        {/* Progress */}
        {loading && progress > 0 && progress < 100 && (
          <div className="mt-6 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="bg-emerald-500 h-2 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="mt-8 w-full py-3.5 rounded-xl bg-slate-900 text-white disabled:opacity-50 disabled:cursor-not-allowed
            font-bold text-base flex items-center justify-center gap-3 transition-colors hover:bg-slate-800 shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              {progress < 100 ? `Uploading (${progress}%)` : "Processing Analysis..."}
            </>
          ) : (
            <>
              <UploadIcon size={20} />
              Execute AI Analysis
            </>
          )}
        </button>
      </div>
    </div>
  );
}
