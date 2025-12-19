import { useEffect, useState } from 'react'
import api from './services/api'
import './App.css'

function App() {
  const [webhooks, setWebhooks] = useState([])

  useEffect(() => {
  const carregarDados = async () => {
    try {
      const response = await api.get('/all');
      
      setWebhooks(response.data);
      console.log('Dados recebidos via Async/Await:', response.data);
    } catch (error) {
      console.error("Erro ao conectar com a API:", error);
    }
  };

  carregarDados();
}, []);
  return (
    <div>
      <h1>Gerenciador de Webhooks</h1>
      <p>Total de mensagens no banco: {webhooks.length}</p>
      
    </div>
  )
}

export default App