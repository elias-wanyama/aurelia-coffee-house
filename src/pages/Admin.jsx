import { useEffect, useState } from 'react'
import API_URL from '../config'
const emptyForm = {
  name: '',
  description: '',
  origin: '',
  price: '',
  category: '',
  stock: '',
  image: '',
}

function Admin() {
  const [coffees, setCoffees] = useState([])
  const [form, setForm] = useState({ ...emptyForm })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // GET: Fetch all coffee products
  useEffect(() => {
    async function fetchCoffees() {
      try {
        const response = await fetch(`${API_URL}/coffee`)

        if (!response.ok) {
          throw new Error('Could not load products')
        }

        const data = await response.json()
        setCoffees(data)
      } catch (error) {
        setMessage(error.message || 'Unable to load coffee products.')
      } finally {
        setLoading(false)
      }
    }

    fetchCoffees()
  }, [])

  // Handle form input changes
  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  // POST: Add a product or PATCH: Update a product
  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setSaving(true)

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    }

    const url = editingId
      ? `${API_URL}/coffee/${editingId}`
      : `${API_URL}/coffee`

    try {
      const response = await fetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      })

      if (!response.ok) {
        throw new Error('Could not save product')
      }

      const savedProduct = await response.json()

      if (editingId) {
        setCoffees((current) =>
          current.map((coffee) =>
            coffee.id === editingId ? savedProduct : coffee
          )
        )

        setMessage('Product updated successfully!')
      } else {
        setCoffees((current) => [...current, savedProduct])
        setMessage('Product added successfully!')
      }

      setForm({ ...emptyForm })
      setEditingId(null)
    } catch (error) {
      setMessage(error.message || 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  // Load selected product into the form
  function handleEdit(coffee) {
    setEditingId(coffee.id)

    setForm({
      name: coffee.name,
      description: coffee.description,
      origin: coffee.origin,
      price: String(coffee.price),
      category: coffee.category,
      stock: String(coffee.stock),
      image: coffee.image,
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // DELETE: Remove a product
  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this coffee?'
    )

    if (!confirmed) return

    setMessage('')

    try {
      const response = await fetch(`${API_URL}/coffee/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not delete product')
      }

      setCoffees((current) =>
        current.filter((coffee) => coffee.id !== id)
      )

      if (editingId === id) {
        resetForm()
      }

      setMessage('Product deleted successfully!')
    } catch (error) {
      setMessage(error.message || 'Could not delete product.')
    }
  }

  // Reset the form
  function resetForm() {
    setEditingId(null)
    setForm({ ...emptyForm })
  }

  if (loading) {
    return <p>Loading admin portal...</p>
  }

  return (
    <section className="admin-page">
      <div className="admin-heading">
        <p className="eyebrow">STORE MANAGEMENT</p>
        <h1>Aurelia Admin Portal</h1>
        <p>Manage your coffee collection.</p>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Coffee' : 'Add New Coffee'}</h2>

        <label htmlFor="name">Coffee Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Kenyan AA"
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe the coffee..."
          required
        />

        <label htmlFor="origin">Origin</label>
        <input
          id="origin"
          name="origin"
          value={form.origin}
          onChange={handleChange}
          placeholder="e.g. Nyeri, Kenya"
          required
        />

        <label htmlFor="price">Price (KES)</label>
        <input
          id="price"
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          min="1"
          required
        />

        <label htmlFor="category">Roast Category</label>
        <input
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="e.g. Medium Roast"
          required
        />

        <label htmlFor="stock">Stock Quantity</label>
        <input
          id="stock"
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          min="0"
          required
        />

        <label htmlFor="image">Image URL</label>
        <input
          id="image"
          type="url"
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="https://example.com/coffee.jpg"
          required
        />

        <button
          type="submit"
          className="admin-submit"
          disabled={saving}
        >
          {saving
            ? 'Saving...'
            : editingId
              ? 'Save Changes'
              : 'Add Coffee'}
        </button>

        {editingId && (
          <button
            type="button"
            className="cancel-button"
            onClick={resetForm}
          >
            Cancel Editing
          </button>
        )}

        {message && (
          <p className="admin-message" role="status">
            {message}
          </p>
        )}
      </form>

      <div className="admin-products">
        <h2>Current Coffee Products ({coffees.length})</h2>

        {coffees.length === 0 ? (
          <p>No coffee products available.</p>
        ) : (
          coffees.map((coffee) => (
            <article className="admin-product" key={coffee.id}>
              <div>
                <h3>{coffee.name}</h3>
                <p>{coffee.origin}</p>
                <p>KSh {Number(coffee.price).toLocaleString()}</p>
                <p>Stock: {coffee.stock}</p>
              </div>

              <div className="admin-actions">
                <button
                  type="button"
                  onClick={() => handleEdit(coffee)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(coffee.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

export default Admin
