import React, { useState, useEffect } from 'react';
import './App.css';
import ClientForm from './components/ClientForm';
import ClientList from './components/ClientList';
import clientAPI from './services/api';

function App() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch all clients on component mount
  useEffect(() => {
    fetchClients();
  }, []);

  // Auto-dismiss messages after 5 seconds
  useEffect(() => {
    if (error || successMessage) {
      const timer = setTimeout(() => {
        setError(null);
        setSuccessMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, successMessage]);

  const fetchClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await clientAPI.getAllClients();
      setClients(response.data || []);
    } catch (err) {
      console.error('Error fetching clients:', err);
      setError('Échec du chargement des clients. Veuillez vérifier si le backend est en cours d\'exécution.');
    } finally {
      setLoading(false);
    }
  };

  const handleClientAdded = async (clientData) => {
    try {
      setError(null);
      const response = await clientAPI.createClient(clientData);
      setClients(prev => [response.data, ...prev]);
      setSuccessMessage(`Client "${clientData.name}" ajouté avec succès !`);
    } catch (err) {
      console.error('Error adding client:', err);
      const errorMessage = err.response?.data?.error || 'Échec de l\'ajout du client. Veuillez réessayer.';
      setError(errorMessage);
      throw err; // Re-throw to let form handle it
    }
  };

  const handleDeleteClient = async (clientId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
      return;
    }

    try {
      setError(null);
      await clientAPI.deleteClient(clientId);
      setClients(prev => prev.filter(client => client._id !== clientId));
      setSuccessMessage('Client supprimé avec succès !');
    } catch (err) {
      console.error('Error deleting client:', err);
      setError('Échec de la suppression du client. Veuillez réessayer.');
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🏢 Système de Gestion des Clients</h1>
        <p>Gérez vos clients efficacement avec notre application CRUD</p>
      </header>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      {successMessage && (
        <div className="success-message">
          ✓ {successMessage}
        </div>
      )}

      <div className="app-content">
        <ClientForm onClientAdded={handleClientAdded} />
        <ClientList
          clients={clients}
          onDeleteClient={handleDeleteClient}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
