import { useEffect, useState } from 'react'
import { listFiles } from '../api/filesApi'

export const FileList = () => {
  const [files, setFiles] = useState<any[]>([])

  useEffect(() => {
    listFiles().then(setFiles)
  }, [])

  return (
    <ul>
      {files.map(file => (
        <li key={file.id}>
          {file.name} ({file.mimeType})
        </li>
      ))}
    </ul>
  )
}
