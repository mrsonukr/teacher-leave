import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { useToast } from '../hooks/use-toast'
import { Search, User, Mail, Phone, Building } from 'lucide-react'

export function StatusChecker() {
  const [staffId, setStaffId] = useState('')
  const [teacherDetails, setTeacherDetails] = useState(null)
  const [requests, setRequests] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [searched, setSearched] = useState(false)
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

  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!staffId) {
      toast({
        title: "Error",
        description: "Please enter a Staff ID",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    
    try {
      const response = await fetch('http://localhost:5000/api/search_status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          staff_id: staffId,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setTeacherDetails(data.teacher_details)
        setRequests(data.requests || [])
        setSearched(true)
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to search status",
          variant: "destructive",
        })
        setTeacherDetails(null)
        setRequests([])
        setSearched(false)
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
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Search className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">Check Leave Status</CardTitle>
          <CardDescription className="text-lg">
            Enter your Staff ID to view your leave request status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="staffId" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Staff ID
              </label>
              <Input
                id="staffId"
                type="text"
                placeholder="Enter your Staff ID"
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                className="h-12"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-12 text-lg font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Searching...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search Leave Requests
                </div>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {searched && teacherDetails && (
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-6 w-6" />
              Teacher Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Name:</span>
                  <span>{teacherDetails.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Designation:</span>
                  <span>{teacherDetails.designation}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Email:</span>
                  <span>{teacherDetails.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Mobile:</span>
                  <span>{teacherDetails.mobile}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {searched && (
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Leave Requests</CardTitle>
            <CardDescription>
              {requests.length > 0 
                ? `Found ${requests.length} leave request${requests.length > 1 ? 's' : ''}`
                : "No leave requests found"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {requests.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.map((request) => (
                    <TableRow key={request[0]}>
                      <TableCell className="font-medium">#{request[0]}</TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate" title={request[2]}>
                          {request[2]}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(request[3])}>
                          {request[3].toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(request[4])}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No leave requests found</p>
                <p>You haven't submitted any leave requests yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}