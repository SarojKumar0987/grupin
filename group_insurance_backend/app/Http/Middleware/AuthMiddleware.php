<?php

namespace App\Http\Middleware;

use Closure;
use Exception;
use Illuminate\Http\Request;
use App\Traits\ApiResponse;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthMiddleware
{
    use ApiResponse;

    public function handle(Request $request, Closure $next, ...$guards)
    {
        try {
            $token = JWTAuth::getToken();

            if (!$token) {
                return $this->unauthorizedResponse('Token not provided');
            }

            $payload = JWTAuth::parseToken()->getPayload();
            $authenticated = false;

            foreach ($guards as $guard) {
                auth()->shouldUse($guard);
                $user = JWTAuth::parseToken()->authenticate();

                if ($user && (
                    ($guard === 'user' && $user instanceof \App\Models\User) ||
                    ($guard === 'member' && $user instanceof \App\Models\Member)
                )) {
                    $authenticated = true;
                    break;
                }
            }

            if (!$authenticated) {
                return $this->unauthorizedResponse('Guard Mismatch or Invalid Token');
            }
            if (!$user = JWTAuth::parseToken()->authenticate()) {
                return $this->unauthorizedResponse('Unauthorized');
            }
            if (!auth($guard)->check()) {
                return $this->unauthorizedResponse('Unauthorized');
            }
            if ($guard === 'user' && !($user instanceof \App\Models\User)) {
                return $this->unauthorizedResponse('Access denied: Users only');
            }
              if ($guard === 'member' && !($user instanceof \App\Models\Member)) {
                return $this->unauthorizedResponse('Access denied: Users only');
            }

            return $next($request);

        } catch (Exception $e) {
            return $this->unauthorizedResponse('Token is invalid or expired');
        }
    }
}
