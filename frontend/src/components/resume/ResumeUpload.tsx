import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Loader2, Sparkles, X, Files } from 'lucide-react'
import Button from '../ui/Button'

interface ResumeUploadProps {
  onUpload: (file: File) => Promise<void>
  onUploadMultiple?: (files: File[]) => Promise<void>
  onLoadSample?: () => Promise<void>
  isLoading?: boolean
}

export default function ResumeUpload({
  onUpload,
  onUploadMultiple,
  onLoadSample,
  isLoading = false,
}: ResumeUploadProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isSampleLoading, setIsSampleLoading] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setError(null)
    if (rejectedFiles.length > 0) {
      setError('Please upload valid PDF documents (each under 5MB).')
      return
    }
    const pdfs = acceptedFiles.filter((f) => f.type === 'application/pdf' || f.name.endsWith('.pdf'))
    if (pdfs.length === 0) {
      setError('Only PDF resumes are supported.')
      return
    }
    setSelectedFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name))
      const combined = [...prev, ...pdfs.filter((f) => !existingNames.has(f.name))]
      return combined
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 5 * 1024 * 1024,
    multiple: true,
    disabled: isLoading || isSampleLoading,
  })

  const removeFile = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleUploadClick = async () => {
    if (selectedFiles.length === 0) return
    try {
      if (selectedFiles.length === 1) {
        await onUpload(selectedFiles[0])
      } else if (onUploadMultiple) {
        await onUploadMultiple(selectedFiles)
      } else {
        for (const file of selectedFiles) {
          await onUpload(file)
        }
      }
      setSelectedFiles([])
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Failed to upload and analyze resumes.')
    }
  }

  const handleSampleClick = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!onLoadSample) return
    setIsSampleLoading(true)
    setError(null)
    try {
      await onLoadSample()
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Failed to load sample resume.')
    } finally {
      setIsSampleLoading(false)
    }
  }

  return (
    <div className="bg-white border border-border rounded-2xl p-6 shadow-sm space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragActive
            ? 'border-[#D946EF] bg-[#FDF2F8]/70 scale-[0.99]'
            : 'border-border hover:border-[#D946EF] hover:bg-[#FAFAFC]'
        } ${isLoading || isSampleLoading ? 'pointer-events-none opacity-60' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-[#FDF2F8] text-[#D946EF] flex items-center justify-center shadow-sm">
            <UploadCloud className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#18181B]">
              {isDragActive ? 'Drop your resume PDF(s) here' : 'Drag & drop one or multiple resume PDFs'}
            </p>
            <p className="text-xs text-[#71717A] mt-1">
              Supports single or batch upload of PDF files (up to 5MB each). Powered by PyMuPDF & Gemini AI.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              className="text-xs font-semibold text-[#D946EF] hover:underline"
            >
              Browse from computer
            </button>
            {onLoadSample && (
              <>
                <span className="text-xs text-zinc-300">•</span>
                <button
                  type="button"
                  onClick={handleSampleClick}
                  disabled={isSampleLoading}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 bg-gradient-to-r from-fuchsia-50 to-pink-50 text-[#C026D3] border border-fuchsia-200 hover:border-[#D946EF] rounded-full transition-all shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D946EF]" />
                  {isSampleLoading ? 'Loading Sample...' : 'Load Sample Tech Resume'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {selectedFiles.length > 0 && !isLoading && (
        <div className="space-y-2 p-3.5 bg-[#FAFAFC] border border-border rounded-xl">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <span className="text-xs font-bold text-[#18181B] flex items-center gap-1.5">
              <Files className="w-4 h-4 text-[#D946EF]" />
              Selected Files ({selectedFiles.length})
            </span>
            <Button variant="primary" onClick={handleUploadClick} className="text-xs py-1.5 px-4 shadow-magenta">
              {selectedFiles.length === 1 ? 'Analyze Resume' : `Analyze All (${selectedFiles.length} Resumes)`}
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selectedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-white border border-border rounded-lg text-xs">
                <div className="flex items-center gap-2 truncate max-w-[85%]">
                  <FileText className="w-4 h-4 text-[#D946EF] flex-shrink-0" />
                  <span className="truncate font-medium text-[#18181B]">{file.name}</span>
                  <span className="text-[10px] text-[#71717A] flex-shrink-0">
                    ({(file.size / 1024).toFixed(0)} KB)
                  </span>
                </div>
                <button
                  onClick={(e) => removeFile(idx, e)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="p-4 bg-[#FDF2F8] border border-[#f0abfc] rounded-xl text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#C026D3]">
            <Loader2 className="w-4 h-4 animate-spin" />
            AI Processing & Analyzing Resumes...
          </div>
          <p className="text-xs text-[#71717A]">
            Extracting skills, projects, and education with PyMuPDF and computing ATS scoring via Gemini.
          </p>
        </div>
      )}
    </div>
  )
}
