import { useState, useEffect } from 'react'

export function useBlogs(){
    const [ blogs, setBlogs ] = useState(() => {
        const saved = localStorage.getItem('blog_posts')
        return saved ? JSON.parse(saved) : []
    })

    useEffect(() => {
        localStorage.setItem('blog_posts', JSON.stringify(blogs))
    },[blogs])

    const getBlogById = (id) => {
        return blogs.find(b => b.id === id) || null
    }

    const addBlog = (blogData, user) => {
        const newBlog = {
            id: Date.now().toString(),
            title: blogData.title,
            content: blogData.content,
            authorId: user.id,
            authorName: user.username,
            createdAt: new Date().toISOString()
        }
        setBlogs(prev => [newBlog, ...prev])
        return newBlog
    }

    const updateBlog = (id, data) => {
        setBlogs(prev =>
            prev.map(blog => 
                blog.id === id ? {...blog, ...data, updatedAt: new Date().toISOString()} : blog
            )
        )
    }

    const deleteBlog = (id) => {
        setBlogs(prev => prev.filter(blog=> blog.id !== id))
    }

    return { blogs, getBlogById, addBlog, updateBlog,deleteBlog }
}