
import { useState, type SubmitEvent } from 'react'
import { X } from 'lucide-react'

import { createTicket } from '../../services/ticketService'
import type { Ticket, TicketPriority } from '../../types/ticket'

interface CreateTicketModalProps {
  onClose: () => void
  onCreated: (ticket: Ticket) => void
}

function CreateTicketModal({
  onClose,
  onCreated,
}: CreateTicketModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<TicketPriority>('medium')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

 async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    setError(null)

    if (!title.trim() || !description.trim()) {
      setError('Veuillez remplir tous les champs obligatoires.')
      return
    }

    try {
      setLoading(true)

      const newTicket = await createTicket({
        title: title.trim(),
        description: description.trim(),
        priority,
      })

      onCreated(newTicket)
      onClose()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Une erreur est survenue lors de la création.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay">
      <div
        className="ticket-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="ticket-modal-title">Créer un nouveau ticket</h2>
            <p>Décrivez votre problème informatique.</p>
          </div>

          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            aria-label="Fermer"
            disabled={loading}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="ticket-title">Titre du ticket *</label>

              <input
                id="ticket-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={150}
                placeholder="Ex : Problème de connexion réseau"
                required
              />

              <span className="form-hint">
                {title.length}/150 caractères
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="ticket-description">Description *</label>

              <textarea
                id="ticket-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Décrivez le problème rencontré..."
                rows={5}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ticket-priority">Priorité *</label>

              <select
                id="ticket-priority"
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as TicketPriority)
                }
              >
                <option value="low">Faible</option>
                <option value="medium">Moyenne</option>
                <option value="high">Élevée</option>
              </select>
            </div>

            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={loading}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              {loading ? 'Création en cours...' : 'Créer le ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTicketModal
