import { getSessionUserRole } from '@/lib/auth-role'
import { createFileRoute, lazyRouteComponent, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/admin-students/')({
  beforeLoad: () => {
    const role = getSessionUserRole()
    if (!role) throw redirect({ to: '/sign-in' })
    if (role === 'teacher') throw redirect({ to: '/teacher-dashboard' })
    if (role !== 'admin') throw redirect({ to: '/sign-in' })
  },
  component: lazyRouteComponent(() => import('@/features/admin-students')),
})
