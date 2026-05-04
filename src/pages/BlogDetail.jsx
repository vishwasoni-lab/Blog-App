import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useBlogs } from '../hooks/useBlogs'
import { useAuth } from '../context/AuthContext'
import { canEdit, canDelete } from '../utils/permissions'
import BlogModal from '../components/BlogModal'
import Toast from '../components/Toast'

export default function BlogDetail(){
    const { id } = useParams()
    const navigate = useNavigate()
    const { getBlogById, updateBlog, deleteBlog } = useBlogs()
    const { user } = useAuth()

    const [showModal, setShowModal] = useState(false)
    const [toast, setToast] = useState(null)

    const blog = getBlogById(id)

    if (!blog){
        return(
            <div style={{ textAlign: 'center', padding: '60px'}}>
                <h2>Blog not found</h2>
                <p style={{ color: '#666' }}>This blog may have been deleted or the ID is invalid</p>
                <button onClick={() => navigate('/')}> ← Back to Home </button>
            </div>
        )
    }

    const handleUpdate = (formData) => {
        updateBlog(id, formData)
        setShowModal(false)
        setToast({ message: 'Blog updated', type: 'success' })
    }

    const handleDelete = () => {
        if (window.confirm('Delete this blog permanently?')){
            deleteBlog(id)
            navigate('/')
        }
    }

    return(
        <div>
            <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', cursor: 'pointer' }}>
                ← Back
            </button>

            <h1>{blog.title}</h1>
            <p style={{ color: '#888', fontSize: '14px' }}>
                By <strong>{blog.authorName}</strong> · {new Date(blog.createdAt).toLocaleDateString()}
                {blog.updatedAt && ` (edited ${new Date(blog.updatedAt).toLocaleDateString()})`}

            </p>

            <hr />

            <p style={{ lineHeight: '1.8', whiteSpace: 'pre-wrap'}}>{blog.content}</p>

            <div style={{ marginTop: '32px', display: 'flex', gap: '12px'}}>
                {
                    canEdit(blog, user) && (
                        <button onClick={() => setShowModal(true)} style={{ backgroundColor: '#f0c040', padding: '8px 16px', cursor: 'pointer' }}>Edit Blog</button>
                    )
                }

                {
                    canDelete(blog, user) && (
                        <button onClick={handleDelete} style={{ backgroundColor: '#f44336', color: '#fff', padding: '8px 16px', cursor: 'pointer', border: 'none', borderRadius: '4px' }}>Delete Blog</button>
                    )
                }
            </div>

            {
                showModal && (
                    <BlogModal 
                        existingBlog = {blog}
                        onSave={handleUpdate}
                        onClose={() => setShowModal(false)}
                    />
                )
            }

            {
                toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>
            }
        </div>
    )
}

