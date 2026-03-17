import { useState } from 'react';
import { AddItemDialog, MedicalItem } from './components/AddItemDialog';
import { EditItemDialog } from './components/EditItemDialog';
import { InventoryTable } from './components/InventoryTable';
import { StatsCards } from './components/StatsCards';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { Hospital, FileDown } from 'lucide-react';
import { Button } from './components/ui/button';

export default function App() {
  const [items, setItems] = useState<MedicalItem[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      category: 'medicamentos',
      quantity: 450,
      unit: 'unidades',
      location: 'Almacén A, Estante 2',
      expiryDate: '2026-12-31',
      minStock: 200,
      supplier: 'FarmaDistribuidora S.A.',
    },
    {
      id: '2',
      name: 'Guantes de Látex',
      category: 'proteccion',
      quantity: 25,
      unit: 'cajas',
      location: 'Almacén B, Estante 1',
      expiryDate: '2027-06-30',
      minStock: 50,
      supplier: 'Protección Médica LTDA',
    },
    {
      id: '3',
      name: 'Jeringas 5ml',
      category: 'consumibles',
      quantity: 0,
      unit: 'cajas',
      location: 'Almacén A, Estante 4',
      expiryDate: '2027-03-15',
      minStock: 30,
      supplier: 'Insumos Médicos del Sur',
    },
    {
      id: '4',
      name: 'Termómetro Digital',
      category: 'equipos',
      quantity: 12,
      unit: 'unidades',
      location: 'Almacén C, Estante 1',
      expiryDate: '2028-01-01',
      minStock: 10,
      supplier: 'Equipos Médicos Global',
    },
    {
      id: '5',
      name: 'Alcohol Etílico 70%',
      category: 'consumibles',
      quantity: 85,
      unit: 'litros',
      location: 'Almacén A, Estante 3',
      expiryDate: '2026-04-10',
      minStock: 50,
      supplier: 'Química Médica S.A.',
    },
    {
      id: '6',
      name: 'Mascarillas N95',
      category: 'proteccion',
      quantity: 180,
      unit: 'unidades',
      location: 'Almacén B, Estante 2',
      expiryDate: '2026-09-20',
      minStock: 100,
      supplier: 'Protección Médica LTDA',
    },
    {
      id: '7',
      name: 'Ibuprofeno 400mg',
      category: 'medicamentos',
      quantity: 8,
      unit: 'cajas',
      location: 'Almacén A, Estante 2',
      expiryDate: '2026-03-28',
      minStock: 15,
      supplier: 'FarmaDistribuidora S.A.',
    },
    {
      id: '8',
      name: 'Estetoscopio',
      category: 'instrumental',
      quantity: 5,
      unit: 'unidades',
      location: 'Almacén C, Estante 2',
      expiryDate: '2030-01-01',
      minStock: 5,
      supplier: 'Equipos Médicos Global',
    },
  ]);

  const [editingItem, setEditingItem] = useState<MedicalItem | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const handleAddItem = (newItem: Omit<MedicalItem, 'id'>) => {
    const item: MedicalItem = {
      ...newItem,
      id: Date.now().toString(),
    };
    setItems([...items, item]);
    toast.success('Artículo agregado exitosamente');
  };

  const handleEditItem = (updatedItem: MedicalItem) => {
    setItems(items.map(item => item.id === updatedItem.id ? updatedItem : item));
    toast.success('Artículo actualizado exitosamente');
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    toast.success('Artículo eliminado exitosamente');
  };

  const handleOpenEdit = (item: MedicalItem) => {
    setEditingItem(item);
    setEditDialogOpen(true);
  };

  const exportToCSV = () => {
    const headers = ['Nombre', 'Categoría', 'Cantidad', 'Unidad', 'Ubicación', 'Vencimiento', 'Stock Mínimo', 'Proveedor'];
    const csvData = items.map(item => [
      item.name,
      item.category,
      item.quantity,
      item.unit,
      item.location,
      item.expiryDate,
      item.minStock,
      item.supplier,
    ]);
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'inventario_medico.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Inventario exportado exitosamente');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Hospital className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Inventario Médico</h1>
                <p className="text-muted-foreground">Sistema de gestión de suministros y equipos</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={exportToCSV} className="gap-2">
                <FileDown className="h-4 w-4" />
                Exportar CSV
              </Button>
              <AddItemDialog onAdd={handleAddItem} />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        <StatsCards items={items} />
        <InventoryTable 
          items={items} 
          onEdit={handleOpenEdit}
          onDelete={handleDeleteItem}
        />
      </div>

      <EditItemDialog
        item={editingItem}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onEdit={handleEditItem}
      />

      <Toaster />
    </div>
  );
}
