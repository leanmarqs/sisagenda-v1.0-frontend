import { useEffect, useState } from 'react'
import { listFiles, uploadFile } from '../api/filesApi'
import { ReportUploader } from '../components/ReportUploader'
import { ReportList } from '../components/ReportList'

type ToastState = {
  message: string
  type: 'success' | 'error'
} | null

export const Home = () => {
  const [files, setFiles] = useState<any[]>([])
  const [loadingList, setLoadingList] = useState(true)
  const [loadingUpload, setLoadingUpload] = useState(false)
  const [toast, setToast] = useState<ToastState>(null)

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const loadFiles = async () => {
    setLoadingList(true)
    const data = await listFiles()
    setFiles(data)
    setLoadingList(false)
  }

  useEffect(() => {
    loadFiles()
  }, [])

  const handleUpload = async (file: File) => {
    try {
      setLoadingUpload(true)
      await uploadFile(file)
      await loadFiles()
      showToast('Arquivo enviado com sucesso!', 'success')
    } catch (_) {
      showToast('Arquivo não enviado!', 'error')
    } finally {
      setLoadingUpload(false)
    }
  }

  return (
    <div className='min-h-screen bg-[#0D0D0D] text-gray-200 flex flex-col relative'>

      {(loadingUpload || loadingList) && (
        <div className='absolute top-4 right-4'>
          <div className='animate-spin rounded-full h-8 w-8 border-4 border-cyan-500 border-t-transparent' />
        </div>
      )}

      {toast && (
        <div
          className={`fixed top-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg text-white font-medium shadow-lg transition
          ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}
        >
          {toast.message}
        </div>
      )}

      <div className='px-4 pt-10 flex justify-center'>
        <ReportUploader onUpload={handleUpload} />
      </div>

      {/* DIVIDER */}
        <div className='w-full flex justify-center my-8'>
        <div className='w-full max-w-xl h-px bg-[#2A2A2A]' />
        </div>

      <div className='mt-1 px-4 flex-1 overflow-y-auto scrollbar-hide flex justify-center'>
        <ReportList files={files} loading={loadingList} />
      </div>

    </div>
  )
}
