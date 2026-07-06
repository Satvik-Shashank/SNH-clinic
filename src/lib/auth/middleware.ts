import { NextRequest, NextResponse } from 'next/server';
import { verifyAccessToken, type TokenPayload } from './jwt';

export type AuthenticatedRequest = NextRequest & {
  user: TokenPayload;
};

/**
 * Extracts and verifies the JWT from the Authorization header or cookies.
 * Returns the decoded token payload or null if invalid.
 */
export async function getAuthUser(
  request: NextRequest
): Promise<TokenPayload | null> {
  try {
    // Check Authorization header first
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      return await verifyAccessToken(token);
    }

    // Fall back to cookie
    const tokenCookie = request.cookies.get('access_token');
    if (tokenCookie?.value) {
      return await verifyAccessToken(tokenCookie.value);
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Middleware wrapper that requires authentication.
 * Injects user context into the handler.
 */
export function withAuth(
  handler: (
    request: NextRequest,
    user: TokenPayload,
    context?: { params: Promise<Record<string, string>> }
  ) => Promise<NextResponse>,
  allowedRoles?: string[]
) {
  return async (
    request: NextRequest,
    context?: { params: Promise<Record<string, string>> }
  ): Promise<NextResponse> => {
    const user = await getAuthUser(request);

    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Check role-based access
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return NextResponse.json(
        { error: 'Insufficient permissions' },
        { status: 403 }
      );
    }

    return handler(request, user, context);
  };
}

/**
 * Sets auth cookies on the response.
 */
export function setAuthCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string
): NextResponse {
  response.cookies.set('access_token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 15 * 60, // 15 minutes
  });

  response.cookies.set('refresh_token', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });

  return response;
}

/**
 * Clears auth cookies.
 */
export function clearAuthCookies(response: NextResponse): NextResponse {
  response.cookies.delete('access_token');
  response.cookies.delete('refresh_token');
  return response;
}
