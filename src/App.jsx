import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import BlogPage from './pages/BlogPage'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import './App.css'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
