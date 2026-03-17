import { MedicalItem } from './AddItemDialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Package, AlertTriangle, Clock, TrendingUp } from 'lucide-react';

interface StatsCardsProps {
  items: MedicalItem[];
}

export function StatsCards({ items }: StatsCardsProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const lowStockItems = items.filter(item => 
    item.quantity <= item.minStock && item.quantity > 0
  ).length;
  
  const outOfStockItems = items.filter(item => item.quantity === 0).length;
  
  const expiringSoon = items.filter(item => {
    const today = new Date();
    const expiry = new Date(item.expiryDate);
    const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry >= 0;
  }).length;

  const stats = [
    {
      title: 'Total de Artículos',
      value: totalItems,
      description: `${items.length} tipos diferentes`,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Stock Bajo',
      value: lowStockItems,
      description: 'Necesitan reposición',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Sin Stock',
      value: outOfStockItems,
      description: 'Artículos agotados',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      title: 'Próximos a Vencer',
      value: expiringSoon,
      description: 'En los próximos 30 días',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
