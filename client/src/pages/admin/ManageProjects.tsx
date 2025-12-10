import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAppContext } from "@/context/AppContext";
import { Trash2 } from "lucide-react";

// Import stock images
import project1 from "@assets/generated_images/modern_skyscraper_building_project.png";
import project2 from "@assets/generated_images/digital_dashboard_software_project.png";
import project3 from "@assets/generated_images/creative_marketing_design_project.png";

export default function ManageProjects() {
  const { projects, addProject, deleteProject } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    image: project1 
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProject(newProject);
    setIsOpen(false);
    setNewProject({ name: "", description: "", image: project1 });
    alert("The project has been added successfully.");
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this project?")) {
        deleteProject(id);
        alert("Project has been removed.");
    }
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1 style={{ margin: 0 }}>Manage Projects</h1>
        <button className="btn btn-primary" onClick={() => setIsOpen(true)}>+ Add Project</button>
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={(e) => { if(e.target === e.currentTarget) setIsOpen(false) }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 style={{ margin: 0 }}>Add New Project</h2>
              <button onClick={() => setIsOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '20px' }}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Project Name</label>
                <input 
                  className="input-field"
                  value={newProject.name} 
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  className="textarea-field"
                  value={newProject.description} 
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Select Image Style</label>
                <select 
                    className="select-field"
                    onChange={(e) => setNewProject({...newProject, image: e.target.value})}
                    value={newProject.image}
                >
                    <option value={project1}>Modern Skyscraper</option>
                    <option value={project2}>Digital Dashboard</option>
                    <option value={project3}>Creative Design</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Project</button>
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
              <th>Description</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>
                  <img src={project.image} alt={project.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                </td>
                <td style={{ fontWeight: '500' }}>{project.name}</td>
                <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{project.description}</td>
                <td style={{ textAlign: 'right' }}>
                  <button onClick={() => handleDelete(project.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ef4444' }}>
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
