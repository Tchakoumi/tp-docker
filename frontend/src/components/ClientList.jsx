import React from 'react';
import './ClientList.css';

const ClientList = ({ clients, onDeleteClient, loading }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="client-list-container">
        <h2>Liste des Clients</h2>
        <div className="loading-message">Chargement des clients...</div>
      </div>
    );
  }

  return (
    <div className="client-list-container">
      <div className="list-header">
        <h2>Liste des Clients</h2>
        <span className="client-count">{clients.length} {clients.length === 1 ? 'client' : 'clients'}</span>
      </div>

      {clients.length === 0 ? (
        <div className="empty-state">
          <p>Aucun client pour le moment. Ajoutez votre premier client pour commencer !</p>
        </div>
      ) : (
        <div className="client-grid">
          {clients.map((client) => (
            <div key={client._id} className="client-card">
              <div className="client-card-header">
                <h3>{client.name}</h3>
                <button
                  className="delete-btn"
                  onClick={() => onDeleteClient(client._id)}
                  title="Supprimer le client"
                >
                  ✕
                </button>
              </div>

              <div className="client-details">
                <div className="detail-item">
                  <span className="detail-icon">📧</span>
                  <span className="detail-text">{client.email}</span>
                </div>

                {client.phone && (
                  <div className="detail-item">
                    <span className="detail-icon">📱</span>
                    <span className="detail-text">{client.phone}</span>
                  </div>
                )}

                {client.company && (
                  <div className="detail-item">
                    <span className="detail-icon">🏢</span>
                    <span className="detail-text">{client.company}</span>
                  </div>
                )}

                <div className="detail-item date">
                  <span className="detail-icon">📅</span>
                  <span className="detail-text">Ajouté le {formatDate(client.createdAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientList;
