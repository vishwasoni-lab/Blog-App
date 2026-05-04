import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBlogs } from '../hooks/useBlogs'
import BlogCard from '../components/BlogCard'

export default function Profile() {
    const { user, logout } = useAuth()
    const { blogs, updateBlog, deleteBlog } = useBlogs()
    const navigate = useNavigate()

    const myBlogs = blogs.filter(b => b.authorId === user.id)

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const handleDelete = (id) => {
        if (window.confirm('Delete this blog?')) {
            deleteBlog(id)
        }
    }

    return (
        <div>
            <div style={{
                backgroundColor: '#f5f5f5', borderRadius: '12px',
                padding: '24px', marginBottom: '32px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
                <div>
                    <h2 style={{ margin: 0 }}>👤 {user.username}</h2>
                    <p style={{ color: '#888', margin: '4px 0 0' }}>Role: {user.role} , {myBlogs.length} blog{myBlogs.length !== 1 ? 's' : ''}</p>
                </div>
                <button
                    onClick={handleLogout}
                    style={{ padding: '10px 20px', backgroundColor: '#f44336', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                >
                    Logout
                </button>
            </div>

            <h3>My Blogs</h3>


            {myBlogs.length === 0 ? (
                <p style={{ color: '#999' }}>You haven't written any blogs yet.</p>
            ) : (
                myBlogs.map(blog => (
                    <BlogCard
                        key={blog.id}
                        blog={blog}
                        onEdit={() => navigate(`/blog/${blog.id}`)}
                        onDelete={handleDelete}
                    />
                ))
            )}
        </div>
    )
}