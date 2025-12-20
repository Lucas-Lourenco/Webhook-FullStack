import type { Webhook } from '../types/webhook';

interface Props {
  webhooks: Webhook[];
  onEdit: (item: Webhook) => void;
  onDelete: (id: string) => void;
}

export function WebhookTable({ webhooks, onEdit, onDelete }: Props) {
  return (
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
                <button className="btn-edit" onClick={() => onEdit(item)}>Editar</button>
                <button className="btn-delete" onClick={() => onDelete(item._id)}>Excluir</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}