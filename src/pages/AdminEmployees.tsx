
import React, { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import DashboardHeader from '@/components/DashboardHeader';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Mail, Plus, Edit, Trash2, Search } from 'lucide-react';

interface Farmer {
  id: string;
  name: string;
  email: string;
  phone: string;
  assignedTrees: string[];
  status: 'active' | 'inactive';
  location: string;
  joinDate: string;
  totalHarvest: number;
  avgQuality: number;
}

const AdminEmployees = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [farmers] = useState<Farmer[]>([
    {
      id: 'farmer-1',
      name: 'Juan Dela Cruz',
      email: 'juan@example.com',
      phone: '+63 912 345 6789',
      assignedTrees: ['container-1', 'container-2', 'container-3'],
      status: 'active',
      location: 'Block A, Section 1',
      joinDate: '2024-01-15',
      totalHarvest: 182,
      avgQuality: 4.8
    },
    {
      id: 'farmer-2',
      name: 'Maria Santos',
      email: 'maria@example.com',
      phone: '+63 912 345 6790',
      assignedTrees: ['container-4', 'container-5', 'container-6'],
      status: 'active',
      location: 'Block B, Section 2',
      joinDate: '2024-02-01',
      totalHarvest: 152,
      avgQuality: 4.5
    },
    {
      id: 'farmer-3',
      name: 'Pedro Garcia',
      email: 'pedro@example.com',
      phone: '+63 912 345 6791',
      assignedTrees: ['container-7', 'container-8', 'container-9'],
      status: 'active',
      location: 'Block A, Section 3',
      joinDate: '2024-01-20',
      totalHarvest: 168,
      avgQuality: 4.2
    },
    {
      id: 'farmer-4',
      name: 'Ana Reyes',
      email: 'ana@example.com',
      phone: '+63 912 345 6792',
      assignedTrees: ['container-10', 'container-11', 'container-12'],
      status: 'inactive',
      location: 'Block C, Section 1',
      joinDate: '2023-12-10',
      totalHarvest: 95,
      avgQuality: 3.9
    }
  ]);

  const filteredFarmers = farmers.filter(farmer =>
    farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeFarmers = farmers.filter(f => f.status === 'active').length;
  const totalTrees = farmers.reduce((sum, f) => sum + f.assignedTrees.length, 0);

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader userName={user?.name} />
        
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Employee Management</h1>
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="h-4 w-4 mr-2" />
                Add New Farmer
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm font-medium text-gray-600">Total Farmers</div>
                  <div className="text-2xl font-bold text-green-800">{farmers.length}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm font-medium text-gray-600">Active Farmers</div>
                  <div className="text-2xl font-bold text-emerald-800">{activeFarmers}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm font-medium text-gray-600">Assigned Trees</div>
                  <div className="text-2xl font-bold text-blue-800">{totalTrees}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm font-medium text-gray-600">Avg Quality</div>
                  <div className="text-2xl font-bold text-yellow-800">
                    {(farmers.reduce((sum, f) => sum + f.avgQuality, 0) / farmers.length).toFixed(1)}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search */}
            <Card>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search farmers by name or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Farmers List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredFarmers.map((farmer) => (
                <Card key={farmer.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                          <span className="text-green-800 font-semibold text-lg">
                            {farmer.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <CardTitle className="text-lg">{farmer.name}</CardTitle>
                          <p className="text-sm text-gray-600">{farmer.location}</p>
                        </div>
                      </div>
                      <Badge 
                        variant={farmer.status === 'active' ? 'default' : 'secondary'}
                        className={farmer.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}
                      >
                        {farmer.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Contact Info */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>{farmer.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{farmer.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{farmer.assignedTrees.length} trees assigned</span>
                      </div>
                    </div>

                    {/* Performance Stats */}
                    <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="text-xs text-gray-600">Total Harvest</div>
                        <div className="font-semibold text-green-700">{farmer.totalHarvest}L</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600">Avg Quality</div>
                        <div className="font-semibold text-yellow-700">{farmer.avgQuality}/5.0</div>
                      </div>
                    </div>

                    {/* Assigned Trees */}
                    <div>
                      <div className="text-sm font-medium mb-2">Assigned Trees:</div>
                      <div className="flex flex-wrap gap-1">
                        {farmer.assignedTrees.map((tree) => (
                          <Badge key={tree} variant="outline" className="text-xs">
                            {tree.replace('container-', 'Tree ')}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        View Trees
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredFarmers.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-gray-500">No farmers found matching your search.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminEmployees;
