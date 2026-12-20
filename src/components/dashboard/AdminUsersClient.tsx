'use client'

import React, { useEffect, useState } from 'react'
import { Search, UserX } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { ConfirmModal } from '@/components/ui/ConfirmModal'
import { deleteUser, getUsers, updateUser } from '@/lib/data'
import { formatEventDate } from '@/lib/format'
import type { User } from '@/lib/types'

export default function AdminUsersClient() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const [modalOpen, setModalOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const [modalConfig, setModalConfig] = useState({
    title: '',
    message: '',
    confirmText: 'Confirm',
    type: 'warning' as 'danger' | 'warning' | 'info',
  })

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await getUsers()
        if (res?.success) {
          setUsers(res.data || [])
        }
      } catch (err) {
        console.error('Admin load users error:', err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [refreshTrigger])

  const requestConfirm = (
    title: string,
    message: string,
    confirmText: string,
    onConfirm: () => void,
    type: 'danger' | 'warning' | 'info' = 'warning'
  ) => {
    setModalConfig({ title, message, confirmText, type })
    setPendingAction(() => onConfirm)
    setModalOpen(true)
  }

  const handleDelete = (id: string) => {
    requestConfirm(
      'Delete User Account',
      'Are you sure you want to delete this user? Their account will be soft-deleted.',
      'Delete User',
      async () => {
        try {
          const res = await deleteUser(id)
          if (res?.success) {
            toast.success('User deleted successfully.')
            setRefreshTrigger((p) => p + 1)
          } else {
            toast.error(res?.message || 'Failed to delete user.')
          }
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : 'Error deleting user.'
          toast.error(msg)
        }
      },
      'danger'
    )
  }

  const filteredUsers = users.filter((u) => {
    const term = searchTerm.toLowerCase()
    return (
      (u.name || '').toLowerCase().includes(term) ||
      (u.email || '').toLowerCase().includes(term) ||
      (u.role || '').toLowerCase().includes(term)
    )
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          Manage Users
        </h1>
        <p className="mt-1 text-sm text-[#5C596E]">
          Review accounts, adjust permissions, and suspend or remove users.
        </p>
      </div>

      <div className="overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
        <div className="flex items-center gap-2.5 border-b border-[#E8E5DF] px-5 py-3.5">
          <Search className="size-4 text-[#5C596E]" aria-hidden="true" />
          <label htmlFor="admin-users-search" className="sr-only">
            Search users
          </label>
          <input
            id="admin-users-search"
            type="search"
            placeholder="Search by name, email, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#14121F] placeholder:text-[#737084] outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-[#E8E5DF] bg-[#FAF9F7] text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Joined</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5DF]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-sm text-[#5C596E]">
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-sm text-[#5C596E]">
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const status = u.isDeleted
                    ? 'Deleted'
                    : u.isSuspended
                    ? 'Suspended'
                    : 'Active'

                  return (
                    <tr key={u.id} className="hover:bg-[#FAF9F7]/70 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#14121F]">{u.name}</p>
                        <p className="text-xs text-[#5C596E]">{u.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <label htmlFor={`role-select-${u.id}`} className="sr-only">
                          Role for {u.name}
                        </label>
                        <select
                          id={`role-select-${u.id}`}
                          value={u.role}
                          onChange={(e) => {
                            const newRole = e.target.value
                            requestConfirm(
                              'Change User Role',
                              `Change ${u.name}'s role from ${u.role} to ${newRole}?`,
                              'Update Role',
                              async () => {
                                try {
                                  const res = await updateUser(u.id, { role: newRole })
                                  if (res?.success) {
                                    toast.success(`Role updated to ${newRole}.`)
                                    setRefreshTrigger((p) => p + 1)
                                  } else {
                                    toast.error(res?.message || 'Failed to update role.')
                                  }
                                } catch (err: unknown) {
                                  const msg =
                                    err instanceof Error ? err.message : 'Error updating role.'
                                  toast.error(msg)
                                }
                              },
                              'warning'
                            )
                          }}
                          className="h-8 rounded-lg border border-[#E8E5DF] bg-[#FAF9F7] px-2.5 text-xs font-bold text-[#14121F] outline-none focus:border-[#6C3CE9]"
                        >
                          <option value="USER">USER</option>
                          <option value="ORGANIZER">ORGANIZER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#5C596E]">
                        {u.createdAt ? formatEventDate(u.createdAt) : 'N/A'}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            status === 'Active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : status === 'Suspended'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => {
                              const nextState = !u.isSuspended
                              requestConfirm(
                                nextState ? 'Suspend User' : 'Unsuspend User',
                                `Are you sure you want to ${
                                  nextState ? 'suspend' : 'unsuspend'
                                } ${u.name}?`,
                                nextState ? 'Suspend' : 'Unsuspend',
                                async () => {
                                  try {
                                    const res = await updateUser(u.id, {
                                      isSuspended: nextState,
                                    })
                                    if (res?.success) {
                                      toast.success(
                                        `User ${
                                          nextState ? 'suspended' : 'unsuspended'
                                        } successfully.`
                                      )
                                      setRefreshTrigger((p) => p + 1)
                                    } else {
                                      toast.error(
                                        res?.message || 'Failed to update status.'
                                      )
                                    }
                                  } catch (err: unknown) {
                                    const msg =
                                      err instanceof Error
                                        ? err.message
                                        : 'Error updating user.'
                                    toast.error(msg)
                                  }
                                },
                                nextState ? 'danger' : 'info'
                              )
                            }}
                            className={
                              u.isSuspended
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
                            }
                          >
                            {u.isSuspended ? 'Unsuspend' : 'Suspend'}
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            size="xs"
                            onClick={() => handleDelete(u.id)}
                          >
                            <UserX className="size-3.5" aria-hidden="true" />
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={modalOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        confirmText={modalConfig.confirmText}
        type={modalConfig.type}
        onConfirm={() => {
          pendingAction?.()
          setModalOpen(false)
        }}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  )
}

