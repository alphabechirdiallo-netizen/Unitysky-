import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname
  const protectedPaths = [
    '/dashboard', '/participants', '/cadeaux', '/evenements',
    '/mes-participations', '/classements', '/compte', '/parametres', '/gagnants',
  ]
  const isProtected = protectedPaths.some(p => path === p || path.startsWith(p + '/'))
  const isAuthRoute = path.startsWith('/login')

  if (!user && isProtected) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (user && isAuthRoute) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Mise à jour last_seen + XP connexion quotidienne en background
  if (user) {
    const sb = supabase as unknown as {
      rpc: (fn: string, args: Record<string, string>) => Promise<unknown>
    }
    // Fire-and-forget: ne bloque pas la navigation
    void sb.rpc('update_last_seen', { p_user_id: user.id })
    void sb.rpc('claim_daily_login_xp', { p_user_id: user.id })
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
