import { useEffect, useState } from 'react'
import API_URL from "../config";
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
  useEffect(() => {
    fetch('fetch(`${API_URL}/coffee`)')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load products')
        return response.json()
      })
      .then((data) => setCoffees(data))
      .catch(() => setMessage('Unable to load coffee products.'))
      .finally(() => setLoading(false))
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    }

    const url = editingId
      ? `fetch(`${API_URL}/coffee`)/${editingId}`
      : 'fetch(`${API_URL}/coffee`)'

    try {
      const response = await fetch(url, {
        method: editingId ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      })

      if (!response.ok) throw new Error('Could not save product')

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
      setMessage(error.message)
    }
  }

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

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this coffee?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(
        `fetch(`${API_URL}/coffee`)/${id}`,
        { method: 'DELETE' }
      )

      if (!response.ok) throw new Error('Could not delete product')

      setCoffees((current) =>
        current.filter((coffee) => coffee.id !== id)
      )

      setMessage('Product deleted successfully!')
    } catch (error) {
      setMessage(error.message)
    }
  }

  if (loading) return <p>Loading admin portal...</p>

  return (
    <section className="admin-page">
      <div className="admin-heading">
        <p className="eyebrow">STORE MANAGEMENT</p>
        <h1>Aurelia Admin Portal</h1>
        <p>Manage your coffee collection.</p>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Coffee' : 'Add New Coffee'}</h2>

        <label>Coffee Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Kenyan AA"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe the coffee..."
          required
        />

        <label>Origin</label>
        <input
          name="origin"
          value={form.origin}
          onChange={handleChange}
          placeholder="e.g. Nyeri, Kenya"
          required
        />

        <label>Price (KES)</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          min="1"
          required
        />

        <label>Roast Category</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="e.g. Medium Roast"
          required
        />

        <label>Stock Quantity</label>
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          min="0"
          required
        />

        <label>Image URL</label>
        <input
          type="url"
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="https://example.com/coffee.jpg"
          required
        />

        <button type="submit" className="admin-submit">
          {editingId ? 'Save Changes' : 'Add Coffee'}
        </button>

        {editingId && (
          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setEditingId(null)
              setForm({ ...emptyForm })
            }}
          >
            Cancel Editing
          </button>
        )}

        {message && <p className="admin-message">{message}</p>}
      </form>

      <div className="admin-products">
        <h2>Current Coffee Products ({coffees.length})</h2>

        {coffees.map((coffee) => (
          <article className="admin-product" key={coffee.id}>
            <div>
              <h3>{coffee.name}</h3>
              <p>{coffee.origin}</p>
              <p>KSh {coffee.price.toLocaleString()}</p>
              <p>Stock: {coffee.stock}</p>
            </div>

            <div className="admin-actions">
              <button onClick={() => handleEdit(coffee)}>
                Edit
              </button>

              <button onClick={() => handleDelete(coffee.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Admin
