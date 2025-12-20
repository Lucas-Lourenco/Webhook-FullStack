interface Props {
  editingId: string | null;
  phone: string;
  message: string;
  setPhone: (val: string) => void;
  setMessage: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export function WebhookForm({ editingId, phone, message, setPhone, setMessage, onSubmit, onCancel }: Props) {
  return (
    <div className="edit-area">
      <h3>{editingId ? 'Editando Registro' : 'Simular Novo Webhook'}</h3>
      <form onSubmit={onSubmit}>
        <input 
          id = "phone"
          name = "phone"
          type="text" 
          placeholder="Telefone (ex: 11999998888)" 
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          required
        />
        <input 
          id = "message"
          name = "message"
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
          <button type="button" onClick={onCancel} className="btn-cancel">Cancelar</button>
        </div>
      </form>
    </div>
  );
}