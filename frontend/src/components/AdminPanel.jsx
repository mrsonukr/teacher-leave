import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { useToast } from '../hooks/use-toast'
import { Shield, Check, X, User, Mail, Phone, Building, RefreshCw } from 'lucide-react'

export function AdminPanel() {
  const [requests, setRequests] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  const getStatusVariant = (status) => {
    switch (status) {
      case 'approved':
        return 'success'
      case 'rejected':
        return 'destructive'
      case 'pending':
        return 'warning'
      default:
        return 'default'
    }
  }

  const fetchRequests = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/admin')
      const data = await response.json()
      
      if (response.ok) {
        setRequests(data.requests || [])
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch requests",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to connect to server",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const handleAction = async (requestId, action) => {
    try {
      const response = await fetch(`http://localhost:5000/api/${action}/${requestId}`, {
        method: 'POST',
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: "Success!",
          description: data.message,
        })
        fetchRequests() // Refresh the list
      } else {
        toast({
          title: "Error",
          description: data.error || `Failed to ${action} request`,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to connect to server",
        variant: "destructive",
      })
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6">
      <Card className="w-full max-w-6xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-red-100 rounded-full">
              <Shield className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">Admin Panel</CardTitle>
          <CardDescription className="text-lg">
            Manage all leave requests from teachers
          </CardDescription>
          <div className="flex justify-center mt-4">
            <Button onClick={fetchRequests} variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span>Loading requests...</span>
              </div>
            </div>
          ) : requests.length > 0 ? (
            <div className="space-y-4">
              {requests.map((request) => (
                <Card key={request.id} className="border-l-4 border-l-primary/20">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Request Info */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg">Request #{request.id}</h3>
                          <Badge variant={getStatusVariant(request.status)}>
                            {request.status.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">Date:</span> {formatDate(request.created_at)}</p>
                          <p><span className="font-medium">Description:</span></p>
                          <p className="text-muted-foreground bg-muted p-3 rounded-md">
                            {request.description}
                          </p>
                        </div>
                      </div>

                      {/* Teacher Details */}
                      <div className="space-y-3">
                        <h4 className="font-semibold flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Teacher Details
                        </h4>
                        {request.teacher_details ? (
                          <div className="space-y-2 text-sm bg-muted/50 p-4 rounded-lg">
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">Staff ID:</span>
                              <span>{request.teacher_id}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">Name:</span>
                              <span>{request.teacher_details.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Building className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">Designation:</span>
                              <span>{request.teacher_details.designation}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">Email:</span>
                              <span className="text-xs">{request.teacher_details.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">Mobile:</span>
                              <span>{request.teacher_details.mobile}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="text-sm text-destructive bg-destructive/10 p-4 rounded-lg">
                            Teacher not found in database
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="space-y-3">
                        <h4 className="font-semibold">Actions</h4>
                        {request.status === 'pending' ? (
                          <div className="flex flex-col gap-2">
                            <Button
                              onClick={() => handleAction(request.id, 'approve')}
                              className="w-full gap-2"
                              variant="default"
                            >
                              <Check className="h-4 w-4" />
                              Approve Request
                            </Button>
                            <Button
                              onClick={() => handleAction(request.id, 'reject')}
                              className="w-full gap-2"
                              variant="destructive"
                            >
                              <X className="h-4 w-4" />
                              Reject Request
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center py-4 text-muted-foreground">
                            <p className="text-sm">Request has been processed</p>
                            <Badge variant={getStatusVariant(request.status)} className="mt-2">
                              {request.status.toUpperCase()}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Shield className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl font-medium">No leave requests found</p>
              <p>Teachers haven't submitted any leave requests yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}