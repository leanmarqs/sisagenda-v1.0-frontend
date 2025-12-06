import { useState } from 'react'
import { uploadFile } from '../api/filesApi'

export const FileUpload = () => {
  const [file, setFile] = useState<File | null>(null)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!file) return

    try {
      const result = await uploadFile(file)
      setMessage(`Uploaded: ${result.file.name}`)
    } catch (err) {
      setMessage(`Upload failed: ${err}`)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type='file'
        accept='.xls,.xlsx'
        onChange={e => setFile(e.target.files?.[0] || null)}
      />

      <button type='submit'>
        Upload
      </button>

      <p>{message}</p>
    </form>
  )
}
