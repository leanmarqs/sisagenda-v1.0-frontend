import { Eye, NotebookPen, Trash2 } from 'lucide-react'

type Props = {
  files: any[]
  loading: boolean
}

export const ReportList = ({ files, loading }: Props) => {
  return (
    <div className='w-full max-w-xl'>

      <h2 className='text-2xl font-medium mb-4 text-center'>
        Relatórios Disponíveis
      </h2>

      {loading ? (
        <p className='text-gray-500 italic text-center'>Carregando...</p>
      ) : files.length === 0 ? (
        <p className='text-gray-500 italic text-center'>Nenhum relatório disponível.</p>
      ) : (
        <ul className='space-y-3'>
          {files.map(file => (
            <li
              key={file.id}
              className='flex items-center justify-between bg-[#1A1A1A] border border-[#2A2A2A] hover:border-gray-500 transition rounded-lg px-4 py-3'
            >
              <span>{file.name}</span>

              <div className='flex items-center space-x-3'>
                
                {/* EXIBIR */}
                <button
                  title='Exibir Relatório'
                  className='w-10 h-10 flex items-center justify-center rounded-full bg-[#2A2A2A] hover:bg-cyan-500 hover:text-black transition'
                >
                  <Eye size={20} />
                </button>

                {/* AGENDAMENTOS */}
                <button
                  title='Realizar Agendamentos'
                  className='w-10 h-10 flex items-center justify-center rounded-full bg-[#2A2A2A] hover:bg-green-500 hover:text-black transition'
                >
                  <NotebookPen size={20} />
                </button>

                {/* EXCLUIR */}
                <button
                  title='Excluir Relatório'
                  className='w-10 h-10 flex items-center justify-center rounded-full bg-[#2A2A2A] hover:bg-red-600 hover:text-black transition'
                >
                  <Trash2 size={20} />
                </button>

              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
