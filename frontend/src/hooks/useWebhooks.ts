import { useState, useEffect } from 'react';
import api from '../services/api';
import type { Webhook } from '../types/webhook';

export function useWebhooks() {
  const [webhooks, setWebhooks] = useState<Webhook[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => { carregarDados() }, []);

  const carregarDados = async () => {
    try {
      const response = await api.get('/all');
      setWebhooks(response.data);
    } catch (error) { console.error(error); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMessage = message.trim();
    try {
      if (editingId) {
        const response = await api.put(`/${editingId}`, { phone, message: cleanedMessage });
        setWebhooks(prev => prev.map(item => item._id === editingId ? response.data : item));
      } else {
        const response = await api.post('/webhook', { phone, message: cleanedMessage });
        setWebhooks(prev => [...prev, response.data]);
      }
      fecharForm();
    } catch (error: any) {
      alert(error.response?.data?.message || "Erro na operação");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Deseja realmente excluir?")) return;
    try {
      await api.delete(`/${id}`);
      setWebhooks(prev => prev.filter(item => item._id !== id));
    } catch (error) { alert("Erro ao excluir"); }
  };

  const iniciarEdicao = (item: Webhook) => {
    setEditingId(item._id);
    setPhone(item.phone);
    setMessage(item.message);
    setShowForm(true);
  };

  const fecharForm = () => {
    setShowForm(false);
    setEditingId(null);
    setPhone('');
    setMessage('');
  };

  // Retornamos tudo que o componente App vai precisar usar
  return {
    webhooks,
    showForm, setShowForm,
    editingId,
    phone, setPhone,
    message, setMessage,
    handleSubmit,
    handleDelete,
    iniciarEdicao,
    fecharForm
  };
}