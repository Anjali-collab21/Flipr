import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAppContext } from "@/context/AppContext";
import { Trash2 } from "lucide-react";

// Import stock images
import client1 from "@assets/generated_images/professional_businessman_portrait.png";
import client2 from "@assets/generated_images/professional_businesswoman_portrait.png";
import client3 from "@assets/generated_images/senior_executive_portrait.png";

export default function ManageClients() {
  const { clients, addClient, deleteClient } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [newClient, setNewClient] = useState({
    name: "",
    designation: "",
    description: "",
    image: client1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addClient(newClient);
    setIsOpen(false);
    setNewClient({ name: "", designation: "", description: "", image: client1 });
    alert("The client has been added successfully.");
  };

   const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this client?")) {
        deleteClient(id);
        alert("Client has been removed.");
    }
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1 style={{ margin: 0 }}>Manage Clients</h1>
        <button className="btn btn-primary" onClick={() => setIsOpen(true)}>+ Add Client</button>
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={(e) => { if(e.target === e.currentTarget) setIsOpen(false) }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 style={{ margin: 0 }}>Add New Client</h2>
              <button onClick={() => setIsOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '20px' }}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input 
                  className="input-field"
                  value={newClient.name} 
                  onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Designation</label>
                <input 
                  className="input-field"
                  value={newClient.designation} 
                  onChange={(e) => setNewClient({...newClient, designation: e.target.value})}
                  placeholder="e.g. CEO, TechCorp"
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Testimonial</label>
                <textarea 
                  className="textarea-field"
                  value={newClient.description} 
                  onChange={(e) => setNewClient({...newClient, description: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Select Image Style</label>
                <select 
                    className="select-field"
                    onChange={(e) => setNewClient({...newClient, image: e.target.value})}
                    value={newClient.image}
                >
                    <option value={client1}>Professional Man</option>
                    <option value={client2}>Professional Woman</option>
                    <option value={client3}>Senior Executive</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Client</button>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Testimonial</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>
                  <img src={client.image} alt={client.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '50%' }} />
                </td>
                <td style={{ fontWeight: '500' }}>{client.name}</td>
                <td>{client.designation}</td>
                <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{client.description}</td>
                <td style={{ textAlign: 'right' }}>
                  <button onClick={() => handleDelete(client.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ef4444' }}>
                      <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
