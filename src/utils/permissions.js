export function canEdit(blog, user){
    if (!user) return false
    return blog.authorId === user.id
}

export function canDelete(blog, user){
    if (!user) return false
    return blog.authorId === user.id || user.role === 'admin'
}

export function canCreate(user){
    return !!user
}