import { useWebhooks } from './hooks/useWebhooks';
import { WebhookForm } from './components/WebhookForm';
import { WebhookTable } from './components/WebhookTable';
import './App.css';
import { SwaggerButton } from './components/SwaggerButton';

function App() {
  // Chama o Hook personalizado
  const {
    webhooks, showForm, setShowForm, editingId,
    phone, setPhone, message, setMessage,
    handleSubmit, handleDelete, iniciarEdicao, fecharForm
  } = useWebhooks();

  return (
    <div className="container">
      <header className="header">
        <h1>Gerenciador de Webhooks</h1>
        <button className="btn-new" onClick={() => setShowForm(true)}>+ Novo Webhook</button>
      </header>

      {showForm && (
        <WebhookForm 
          editingId={editingId}
          phone={phone}
          message={message}
          setPhone={setPhone}
          setMessage={setMessage}
          onSubmit={handleSubmit}
          onCancel={fecharForm}
        />
      )}

      <WebhookTable 
        webhooks={webhooks}
        onEdit={iniciarEdicao}
        onDelete={handleDelete}
      />
      <SwaggerButton />
    </div>
  );
}

export default App;