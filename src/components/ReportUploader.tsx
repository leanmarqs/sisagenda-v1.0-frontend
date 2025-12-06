import { useRef, useState } from 'react'
import { Upload, FolderPlus } from 'lucide-react'

type Props = {
  onUpload: (file: File) => void
}

export const ReportUploader = ({ onUpload }: Props) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [placeholder, setPlaceholder] = useState('Selecione um arquivo dos tipos xls, xlsx, etc.')

  const openFilePicker = () => fileInputRef.current?.click()

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setSelectedFile(file)
    setPlaceholder(file ? file.name : 'Selecione um arquivo dos tipos xls, xlsx, etc.')
  }

  const handleSend = () => {
    if (selectedFile) {
      onUpload(selectedFile)
      setSelectedFile(null)
      setPlaceholder('Selecione um arquivo dos tipos xls, xlsx, etc.')
    }
  }

  return (
    <div className='w-full max-w-xl'>
      <h1 className='text-3xl font-semibold mb-6 text-center'>
        Enviar relatório de Turmas
      </h1>

      <input
        ref={fileInputRef}
        type='file'
        accept='.xls,.xlsx'
        className='hidden'
        onChange={onFileChange}
      />

      <div className='flex items-center bg-[#161616] border border-[#2A2A2A] hover:border-[#3A3A3A] transition rounded-full px-4 py-3'>
        
        {/* BOTÃO DE ESCOLHER ARQUIVO */}
        <button
          type='button'
          onClick={openFilePicker}
          title='Escolher arquivo'
          className='w-10 h-10 flex items-center justify-center rounded-full bg-cyan-500 hover:bg-cyan-400 text-black mr-3 transition'
        >
          <FolderPlus size={20} />
        </button>

        {/* TEXTO DO ARQUIVO */}
        <input
          type='text'
          value={placeholder}
          readOnly
          className='flex-1 bg-transparent outline-none cursor-default text-gray-300 text-sm'
        />

        {/* BOTÃO DE ENVIAR */}
        <button
          type='button'
          disabled={!selectedFile}
          onClick={handleSend}
          title='Enviar arquivo'
          className={`w-10 h-10 flex items-center justify-center rounded-full text-black ml-3 transition
            ${selectedFile ? 'bg-cyan-500 hover:bg-cyan-400' : 'bg-gray-600 cursor-not-allowed'}`}
        >
          <Upload size={20} />
        </button>

      </div>
    </div>
  )
}
