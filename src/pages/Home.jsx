import { useState } from 'react'
import { useBlogs } from '../hooks/useBlogs'
import { useAuth } from '../context/AuthContext'
import { canCreate } from '../utils/permissions'
import BlogCard from '../components/BlogCard'
import BlogModal from '../components/BlogModal'
import Toast from '../components/Toast'

export default function Home() {
    const { blogs, addBlog, updateBlog, deleteBlog } = useBlogs()
    const { user } = useAuth()

    const [showModal, setShowModal] = useState(false)
    const [editingBlog, setEditingBlog] = useState(null)
    const [toast, setToast] = useState(null)

    const showToast = (message, type = 'success') => setToast({ message, type })

    const handleSave = (formData) => {
        if (editingBlog) {
            updateBlog(editingBlog.id, formData)
            showToast('Blog updated!')
        } else {
            addBlog(formData, user)
            showToast('Blog published')
        }
        setShowModal(false)
        setEditingBlog(null)
    }

    const handleEdit = (blog) => {
        setEditingBlog(blog)
        setShowModal(true)
    }

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            deleteBlog(id)
            showToast('Blog deleted', 'error')
        }
    }

    const openCreateModal = () => {
        setEditingBlog(null)
        setShowModal(true)
    }

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1>All Blogs</h1>
                {
                    canCreate(user) && (<button onClick={openCreateModal} style={{ padding: '10px 20px', backgroundColor: '#4caf50', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer'}}>+ Create Blog</button>)
                }
            </div>

            {
                blogs.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '60px', color: '#999'}}>
                        <p style={{ fontSize: '48px' }}>📝</p>
                        <p>No blogs yet. Be the first to write one!</p>
                    </div>
                )
            }

            {
                blogs.map(blog => (
                    <BlogCard key={blog.id} blog={blog} onEdit={handleEdit} onDelete={handleDelete} />
                ))
            }

            {
                showModal && (
                    <BlogModal existingBlog={editingBlog} onSave={handleSave} onClose={() => setShowModal(false)}/>
                )
            }

            {
                toast && (
                    <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>
                )
            }
        </div>
    )
}