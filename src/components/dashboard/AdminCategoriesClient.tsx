'use client'

import React, { useEffect, useState } from 'react'
import { AlertTriangle, Edit2, Plus, Search, Tag, Trash2, X } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from '@/lib/data'
import { formatEventDate } from '@/lib/format'
import type { Category } from '@/lib/types'

export default function AdminCategoriesClient() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'delete'>('create')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [categoryName, setCategoryName] = useState('')
  const [nameError, setNameError] = useState('')

  const fetchList = async (showSpinner = false) => {
    if (showSpinner) setLoading(true)
    try {
      const res = await getCategories()
      if (res?.success) {
        setCategories(res.data || [])
      } else {
        toast.error(res?.message || 'Failed to load categories.')
      }
    } catch {
      toast.error('An error occurred loading categories.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    getCategories()
      .then((res) => {
        if (!active) return
        if (res?.success) {
          setCategories(res.data || [])
        } else {
          toast.error(res?.message || 'Failed to load categories.')
        }
      })
      .catch(() => {
        if (active) toast.error('An error occurred loading categories.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!isModalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) setIsModalOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isModalOpen, isSubmitting])

  const openCreate = () => {
    setModalMode('create')
    setCategoryName('')
    setNameError('')
    setSelectedCategory(null)
    setIsModalOpen(true)
  }

  const openEdit = (cat: Category) => {
    setModalMode('edit')
    setCategoryName(cat.name)
    setNameError('')
    setSelectedCategory(cat)
    setIsModalOpen(true)
  }

  const openDelete = (cat: Category) => {
    setModalMode('delete')
    setSelectedCategory(cat)
    setIsModalOpen(true)
  }

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (modalMode !== 'delete' && !categoryName.trim()) {
      setNameError('Category name is required.')
      return
    }

    setIsSubmitting(true)
    try {
      if (modalMode === 'create') {
        const res = await createCategory(categoryName.trim())
        if (res?.success) {
          toast.success('Category created successfully.')
          setIsModalOpen(false)
          await fetchList(true)
        } else {
          toast.error(res?.message || 'Failed to create category.')
        }
      } else if (modalMode === 'edit' && selectedCategory) {
        const res = await updateCategory(selectedCategory.id, categoryName.trim())
        if (res?.success) {
          toast.success('Category updated successfully.')
          setIsModalOpen(false)
          await fetchList(true)
        } else {
          toast.error(res?.message || 'Failed to update category.')
        }
      } else if (modalMode === 'delete' && selectedCategory) {
        const res = await deleteCategory(selectedCategory.id)
        if (res?.success) {
          toast.success('Category deleted successfully.')
          setIsModalOpen(false)
          await fetchList(true)
        } else {
          toast.error(res?.message || 'Failed to delete category.')
        }
      }
    } catch {
      toast.error('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const filtered = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.slug.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
            <Tag className="size-7 text-[#6C3CE9]" aria-hidden="true" />
            Manage Categories
          </h1>
          <p className="mt-1 text-sm text-[#5C596E]">
            Create, rename, or archive event categories used across search filters and footers.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="size-4" aria-hidden="true" />
          Add Category
        </Button>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3.5">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="admin-categories-search" className="sr-only">
            Search categories
          </label>
          <input
            id="admin-categories-search"
            type="search"
            placeholder="Search categories by name or slug..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-6 space-y-3 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 rounded-xl bg-[#F3F1EC]" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#5C596E]">
              No categories found. Click Add Category to create one.
            </div>
          ) : (
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                <tr>
                  <th className="px-5 py-3.5">Category Name</th>
                  <th className="px-5 py-3.5">URL Slug</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5DF]">
                {filtered.map((cat) => (
                  <tr key={cat.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                    <td className="px-5 py-4 font-semibold text-[#14121F]">
                      {cat.name}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#6C3CE9]">
                      {cat.slug}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#5C596E]">
                      {cat.createdAt ? formatEventDate(cat.createdAt) : 'N/A'}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          onClick={() => openEdit(cat)}
                        >
                          <Edit2 className="size-3.5" aria-hidden="true" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="xs"
                          onClick={() => openDelete(cat)}
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14121F]/40 p-4 backdrop-blur-xs"
          onClick={() => !isSubmitting && setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              {modalMode === 'delete' ? (
                <>
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <AlertTriangle className="size-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-lg font-bold text-[#14121F]">
                      Delete Category?
                    </h2>
                  </div>
                  <p className="text-sm text-[#5C596E]">
                    Are you sure you want to delete{' '}
                    <strong className="text-[#14121F]">{selectedCategory?.name}</strong>?
                  </p>
                  <div className="flex justify-end gap-3 border-t border-[#E8E5DF] pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isSubmitting}
                      onClick={() => setIsModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      size="sm"
                      disabled={isSubmitting}
                      className="bg-red-600 hover:bg-red-700 text-white shadow-none"
                    >
                      {isSubmitting ? 'Deleting...' : 'Delete'}
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-display text-xl font-bold text-[#14121F]">
                    {modalMode === 'create' ? 'Add Category' : 'Edit Category'}
                  </h2>
                  <div>
                    <label
                      htmlFor="category-name-input"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                    >
                      Category Name
                    </label>
                    <input
                      id="category-name-input"
                      type="text"
                      value={categoryName}
                      onChange={(e) => {
                        setCategoryName(e.target.value)
                        if (nameError) setNameError('')
                      }}
                      disabled={isSubmitting}
                      placeholder="e.g. Comedy"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                    />
                    {nameError && (
                      <p className="mt-1 text-xs font-medium text-red-600">{nameError}</p>
                    )}
                  </div>
                  <div className="flex justify-end gap-3 border-t border-[#E8E5DF] pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isSubmitting}
                      onClick={() => setIsModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : 'Save Category'}
                    </Button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

