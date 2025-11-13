import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Card } from '../components/ui/card'
import { Button } from '../components/ui/button'

interface User {
  id?: string
  email?: string
  name?: string
  subscription_tier?: string
  validations_remaining?: number
  created_at?: string
}

const API_URL = 'http://localhost:4000'

export default function Users() {
  const [items, setItems] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<User | null>(null)
  const [formData, setFormData] = useState({

  })

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`${API_URL}/api/users`)

      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.statusText}`)
      }

      const data = await response.json()
      setItems(data.users || [])
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch users'
      setError(message)
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  const createItem = async () => {
    try {
      setSubmitting(true)
      setError(null)
      setSuccess(null)

      const response = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: response.statusText }))
        throw new Error(errorData.error || `Failed to create user`)
      }

      const data = await response.json()
      setItems([...items, data.user])
      setSuccess(`User created successfully!`)
      resetForm()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create user'
      setError(message)
      console.error('Failed to create user:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const updateItem = async () => {
    if (!editingItem) return
    try {
      setSubmitting(true)
      setError(null)
      setSuccess(null)

      const response = await fetch(`${API_URL}/api/users/${editingItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: editingItem.id, ...formData })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: response.statusText }))
        throw new Error(errorData.error || `Failed to update user`)
      }

      const data = await response.json()
      setItems(items.map(t => t.id === editingItem.id ? data.user : t))
      setSuccess(`User updated successfully!`)
      resetForm()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update user'
      setError(message)
      console.error('Failed to update user:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const deleteItem = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return
    try {
      setError(null)
      setSuccess(null)

      const response = await fetch(`${API_URL}/api/users/${itemId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: itemId })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: response.statusText }))
        throw new Error(errorData.error || `Failed to delete user`)
      }

      setItems(items.filter(t => t.id !== itemId))
      setSuccess(`User deleted successfully!`)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete user'
      setError(message)
      console.error('Failed to delete user:', error)
    }
  }

  const startEdit = (item: User) => {
    setEditingItem(item)
    setFormData({

    })
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({  })
    setEditingItem(null)
    setShowForm(false)
    setError(null)
    setSuccess(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingItem) {
      updateItem()
    } else {
      createItem()
    }
  }

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-6xl mx-auto p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Users</h1>
            <p className="text-muted-foreground mt-1">Platform user (founder)</p>
          </div>
          
        </div>

        {/* Error/Success Messages */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg" data-testid="error-message">
            <p className="text-red-800">{error}</p>
          </div>
        )}
        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg" data-testid="success-message">
            <p className="text-green-800">{success}</p>
          </div>
        )}

        {/* Create/Edit Form */}
        {showForm && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingItem ? 'Edit User' : 'Create New User'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="flex gap-2">
                <Button type="submit" disabled={submitting} data-testid="submit-user-button">
                  {submitting ? 'Saving...' : (editingItem ? 'Update User' : 'Create User')}
                </Button>
                <Button type="button" onClick={resetForm} className="bg-gray-500 hover:bg-gray-600" data-testid="cancel-user-button">
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Items List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading users...</p>
          </div>
        ) : items.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No users yet. </p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {items.map((item, index) => (
              <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow" data-testid="user-item">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.email}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.subscription_tier}</p>
                    {item.created_at && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Created_at: {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    )}
                    
                  </div>
                  <div className="flex gap-2">
                    
                    
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
