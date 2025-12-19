import { useEffect, useState } from 'react'
import api from './services/api'
import './App.css'

interface Webhook {
  _id: string;
  phone: string;
  message: string;
}

function App() {
  const [webhooks, setWebhooks] = useState<Webhook[]>([])
  
  // Controle de interface
  const [showForm, setShowForm] = useState(false) // Para mostrar/esconder o form
  const [editingId, setEditingId] = useState<string | null>(null)
  
  // Campos do formulário
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    carregarDados()
  }, [])

  const carregarDados = async () => {
    try {
      const response = await api.get('/all')
      setWebhooks(response.data)
    } catch (error) {
      console.error("Erro ao carregar dados:", error)
    }
  }

  // Prepara o formulário para um NOVO registro
  const abrirFormCriar = () => {
    setEditingId(null)
    setPhone('')
    setMessage('')
    setShowForm(true)
  }

  // Prepara o formulário para EDITAR
  const iniciarEdicao = (item: Webhook) => {
    setEditingId(item._id)
    setPhone(item.phone)
    setMessage(item.message)
    setShowForm(true)
  }

  const fecharForm = () => {
    setShowForm(false)
    setEditingId(null)
    setPhone('')
    setMessage('')
  }

  // FUNÇÃO ÚNICA PARA SALVAR (CRIAR OU EDITAR)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Sanitização: remove espaços e valida se está vazio
    const cleanedMessage = message.trim()
    if (!cleanedMessage || !phone) {
      alert("Preencha todos os campos corretamente.")
      return
    }

    try {
      if (editingId) {
        // MODO EDIÇÃO (PUT)
        const response = await api.put(`/${editingId}`, { phone, message: cleanedMessage })
        setWebhooks(prev => prev.map(item => item._id === editingId ? response.data : item))
        alert("Atualizado com sucesso!")
      } else {
        // MODO CRIAÇÃO (POST)
        const response = await api.post('/webhook', { phone, message: cleanedMessage })
        setWebhooks(prev => [...prev, response.data]) // Adiciona o novo no final da lista
        alert("Webhook criado/recebido com sucesso!")
      }
      fecharForm()
    } catch (error: any) {
      alert(error.response?.data?.message || "Erro na operação")
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm("Deseja realmente excluir?")) return
    try {
      await api.delete(`/${id}`)
      setWebhooks(prev => prev.filter(item => item._id !== id))
    } catch (error) {
      alert("Erro ao excluir")
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Gerenciador de Webhooks</h1>
        <button className="btn-new" onClick={abrirFormCriar}>+ Novo Webhook</button>
      </header>

      {/* Formulário Híbrido */}
      {showForm && (
        <div className="edit-area">
          <h3>{editingId ? 'Editando Registro' : 'Simular Novo Webhook'}</h3>
          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="Telefone (ex: 11999998888)" 
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              required
            />
            <input 
              type="text" 
              placeholder="Mensagem" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <div className="form-buttons">
              <button type="submit" className="btn-save">
                {editingId ? 'Salvar Alterações' : 'Criar Agora'}
              </button>
              <button type="button" onClick={fecharForm} className="btn-cancel">Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>Telefone</th>
            <th>Mensagem</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {webhooks.length === 0 ? (
            <tr><td colSpan={3}>Nenhum registro encontrado.</td></tr>
          ) : (
            webhooks.map((item) => (
              <tr key={item._id}>
                <td>{item.phone}</td>
                <td>{item.message}</td>
                <td className="actions">
                  <button className="btn-edit" onClick={() => iniciarEdicao(item)}>Editar</button>
                  <button className="btn-delete" onClick={() => handleDelete(item._id)}>Excluir</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App