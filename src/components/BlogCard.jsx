import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { canEdit, canDelete } from '../utils/permissions'

export default function BlogCard({ blog, onEdit, onDelete }) {
  const { user } = useAuth()

  const preview = blog.content.length > 100
    ? blog.content.slice(0, 100) + '...'
    : blog.content

  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '16px',
      backgroundColor: '#fff'
    }}>
      <h3 style={{ margin: '0 0 8px' }}>{blog.title}</h3>
      <p style={{ color: '#666', fontSize: '14px', margin: '0 0 8px' }}>{preview}</p>
      <p style={{ color: '#999', fontSize: '12px', margin: '0 0 12px' }}>
        By <strong>{blog.authorName}</strong> · {new Date(blog.createdAt).toLocaleDateString()}
      </p>

      <div style={{ display: 'flex', gap: '8px' }}>
        <Link to={`/blog/${blog.id}`}>
          <button>View</button>
        </Link>

        {canEdit(blog, user) && (
          <button onClick={() => onEdit(blog)} style={{ backgroundColor: '#f0c040' }}>
            Edit
          </button>
        )}

        {canDelete(blog, user) && (
          <button onClick={() => onDelete(blog.id)} style={{ backgroundColor: '#f44336', color: '#fff' }}>
            Delete
          </button>
        )}
      </div>
    </div>
  )
}