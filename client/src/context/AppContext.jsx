import { createContext, useContext, useState } from "react";

// Updated with correct generated image paths
import project1 from "@assets/generated_images/modern_skyscraper_building_project.png";
import project2 from "@assets/generated_images/digital_dashboard_software_project.png";
import project3 from "@assets/generated_images/creative_marketing_design_project.png";
import client1 from "@assets/generated_images/professional_businessman_portrait.png";
import client2 from "@assets/generated_images/professional_businesswoman_portrait.png";
import client3 from "@assets/generated_images/senior_executive_portrait.png";

const AppContext = createContext(undefined);

const INITIAL_PROJECTS = [
  {
    id: 1,
    name: "Skyline Tower",
    description: "A state-of-the-art residential complex in the heart of the city, featuring sustainable design and luxury amenities.",
    image: project1
  },
  {
    id: 2,
    name: "FinTech Dashboard",
    description: "A comprehensive financial management platform for enterprise clients, streamlining data visualization and reporting.",
    image: project2
  },
  {
    id: 3,
    name: "Brand Evolution",
    description: "A complete rebranding campaign for a global retail giant, resulting in a 40% increase in market engagement.",
    image: project3
  }
];

const INITIAL_CLIENTS = [
  {
    id: 1,
    name: "John Smith",
    designation: "CEO, TechCorp",
    description: "The team delivered exceptional results on time and under budget. Highly recommended!",
    image: client1
  },
  {
    id: 2,
    name: "Sarah Johnson",
    designation: "Marketing Director, CreativeCo",
    description: "Their attention to detail and creative approach completely transformed our brand identity.",
    image: client2
  },
  {
    id: 3,
    name: "Robert Davis",
    designation: "Founder, StartUp Inc",
    description: "A professional team that truly understands the needs of modern businesses.",
    image: client3
  }
];

export function AppProvider({ children }) {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [messages, setMessages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  const addProject = (project) => {
    const newProject = { ...project, id: Date.now() };
    setProjects([...projects, newProject]);
  };

  const addClient = (client) => {
    const newClient = { ...client, id: Date.now() };
    setClients([...clients, newClient]);
  };

  const addMessage = (message) => {
    const newMessage = { ...message, id: Date.now() };
    setMessages([...messages, newMessage]);
  };

  const addSubscriber = (email) => {
    if (!subscribers.includes(email)) {
      setSubscribers([...subscribers, email]);
    }
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const deleteClient = (id) => {
    setClients(clients.filter(c => c.id !== id));
  };

  return (
    <AppContext.Provider value={{ 
      projects, 
      clients, 
      messages, 
      subscribers, 
      addProject, 
      addClient, 
      addMessage, 
      addSubscriber,
      deleteProject,
      deleteClient
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
