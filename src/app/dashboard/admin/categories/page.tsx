'use client'

import React, { useState, useEffect } from 'react'
import { Tag, Plus, Edit2, Trash2, Search, X, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/lib/data'
import { motion, AnimatePresence } from 'framer-motion'

interface Category {
  id: string
  name: string
  slug: string
  createdAt: string
  updatedAt: string
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'delete'>('create')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [categoryName, setCategoryName] = useState('')

  const fetchCategories = async (showLoading = false) => {
    if (showLoading) {
      setLoading(true)
    }
    try {
      const res = await getCategories()
      if (res && res.success) {
        setCategories(res.data || [])
      } else {
        toast.error(res.message || "Failed to load categories.")
      }
    } catch (err) {
      console.error(err)
      toast.error("An error occurred while loading categories.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCategories(false)
  }, [])

  const handleOpenCreate = () => {
    setModalMode('create')
    setCategoryName('')
    setSelectedCategory(null)
    setIsModalOpen(true)
  }

  const handleOpenEdit = (cat: Category) => {
    setModalMode('edit')
    setCategoryName(cat.name)
    setSelectedCategory(cat)
    setIsModalOpen(true)
  }

  const handleOpenDelete = (cat: Category) => {
    setModalMode('delete')
    setSelectedCategory(cat)
    setIsModalOpen(true)
  }

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (modalMode !== 'delete' && !categoryName.trim()) {
      toast.error("Category name is required.")
      return
    }

    setIsSubmitting(true)
    try {
      if (modalMode === 'create') {
        const res = await createCategory(categoryName.trim())
        if (res.success) {
          toast.success("Category created successfully!")
          setIsModalOpen(false)
          fetchCategories(true)
        } else {
          toast.error(res.message || "Failed to create category.")
        }
      } else if (modalMode === 'edit' && selectedCategory) {
        const res = await updateCategory(selectedCategory.id, categoryName.trim())
        if (res.success) {
          toast.success("Category updated successfully!")
          setIsModalOpen(false)
          fetchCategories(true)
        } else {
          toast.error(res.message || "Failed to update category.")
        }
      } else if (modalMode === 'delete' && selectedCategory) {
        const res = await deleteCategory(selectedCategory.id)
        if (res.success) {
          toast.success("Category deleted successfully!")
          setIsModalOpen(false)
          fetchCategories(true)
        } else {
          toast.error(res.message || "Failed to delete category.")
        }
      }
    } catch (err) {
      console.error(err)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch {
      return dateStr
    }
  }



  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <Tag className="size-8 text-primary" /> Manage Categories
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400 font-sans">Create, update, and soft-delete categories to organize event catalogs.</p>
        </div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Button 
            onClick={handleOpenCreate}
            className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)]"
          >
            <Plus className="size-4 mr-2" /> Add Category
          </Button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/5 bg-[#090714] overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
          <Search className="size-4 text-zinc-500" />
          <input
            placeholder="Search categories by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm outline-none text-white placeholder-zinc-500 font-sans w-full"
          />
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse h-12 bg-white/5 rounded-xl w-full" />
              ))}
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="p-16 text-center text-zinc-550 font-sans">
              No categories found. Click &quot;Add Category&quot; to create one.
            </div>
          ) : (
            <table className="w-full min-w-[650px] text-left text-sm font-sans">
              <thead className="bg-white/[0.02] text-xs text-zinc-400 border-b border-white/5">
                <tr>
                  <th className="px-5 py-3 font-medium">Category ID</th>
                  <th className="px-5 py-3 font-medium">Category Name</th>
                  <th className="px-5 py-3 font-medium">Slug</th>
                  <th className="px-5 py-3 font-medium">Created Date</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.map((cat) => (
                  <tr key={cat.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors">
                    <td className="px-5 py-4 font-mono text-zinc-400 text-xs">{cat.id}</td>
                    <td className="px-5 py-4 font-semibold text-white">{cat.name}</td>
                    <td className="px-5 py-4 font-mono text-zinc-400 text-xs text-fuchsia-400">{cat.slug}</td>
                    <td className="px-5 py-4 text-zinc-450">{formatDate(cat.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleOpenEdit(cat)}
                          className="border-white/10 hover:bg-white/5 text-xs text-zinc-350 cursor-pointer"
                        >
                          <Edit2 className="size-3.5 mr-1" /> Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleOpenDelete(cat)}
                          className="border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs cursor-pointer"
                        >
                          <Trash2 className="size-3.5 mr-1" /> Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSubmitting && setIsModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-[#0c0a1a] border border-white/10 rounded-2xl p-6 shadow-2xl z-10 overflow-hidden font-sans"
            >
              <button 
                disabled={isSubmitting}
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-zinc-550 hover:text-white transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>

              <form onSubmit={handleModalSubmit} className="space-y-4">
                {modalMode === 'delete' ? (
                  <>
                    <div className="flex items-center gap-3 text-rose-400 mb-2">
                      <AlertTriangle className="size-6 shrink-0" />
                      <h2 className="text-lg font-bold text-white">Delete Category?</h2>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Are you sure you want to delete <span className="font-semibold text-white">&quot;{selectedCategory?.name}&quot;</span>?
                      This will remove it from search filters and categorization list options.
                    </p>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                      <Button 
                        type="button" 
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={() => setIsModalOpen(false)}
                        className="border-white/10 bg-white/5 hover:bg-white/10 text-white cursor-pointer"
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="bg-rose-500 hover:bg-rose-600 text-white font-semibold shadow-[0_4px_14px_rgba(239,68,68,0.3)] cursor-pointer"
                      >
                        {isSubmitting ? "Deleting..." : "Yes, Delete"}
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-white">
                      {modalMode === 'create' ? 'Add New Category' : 'Edit Category'}
                    </h2>
                    <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Category Name
                      <input
                        type="text"
                        placeholder="e.g. Workshop"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        required
                        disabled={isSubmitting}
                        className="mt-2.5 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder-zinc-650 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                      />
                    </label>
                    <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                      <Button 
                        type="button" 
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={() => setIsModalOpen(false)}
                        className="border-white/10 bg-white/5 hover:bg-white/10 text-white cursor-pointer"
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_14px_rgba(168,85,247,0.3)] hover:brightness-110 cursor-pointer"
                      >
                        {isSubmitting ? "Saving..." : "Save Category"}
                      </Button>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
