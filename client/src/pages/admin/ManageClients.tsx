import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAppContext } from "@/context/AppContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import stock images
import client1 from "@assets/generated_images/professional_businessman_portrait.png";
import client2 from "@assets/generated_images/professional_businesswoman_portrait.png";
import client3 from "@assets/generated_images/senior_executive_portrait.png";

export default function ManageClients() {
  const { clients, addClient, deleteClient } = useAppContext();
  const { toast } = useToast();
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
    toast({ title: "Client Added", description: "The client has been added successfully." });
  };

   const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this client?")) {
        deleteClient(id);
        toast({ title: "Client Deleted", description: "Client has been removed." });
    }
  }

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Clients</h1>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>+ Add Client</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Client</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input 
                  value={newClient.name} 
                  onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Designation</label>
                <Input 
                  value={newClient.designation} 
                  onChange={(e) => setNewClient({...newClient, designation: e.target.value})}
                  placeholder="e.g. CEO, TechCorp"
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Testimonial / Description</label>
                <Textarea 
                  value={newClient.description} 
                  onChange={(e) => setNewClient({...newClient, description: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Image Style</label>
                <select 
                    className="w-full border rounded-md p-2"
                    onChange={(e) => setNewClient({...newClient, image: e.target.value})}
                    value={newClient.image}
                >
                    <option value={client1}>Professional Man</option>
                    <option value={client2}>Professional Woman</option>
                    <option value={client3}>Senior Executive</option>
                </select>
              </div>
              <Button type="submit" className="w-full">Add Client</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Testimonial</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell>
                    <img src={client.image} alt={client.name} className="w-12 h-12 object-cover rounded-full" />
                  </TableCell>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.designation}</TableCell>
                  <TableCell className="max-w-xs truncate" title={client.description}>{client.description}</TableCell>
                   <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(client.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
