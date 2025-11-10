/**
 * Rate Limiter Utility
 * 
 * Implements in-memory rate limiting with 5 requests per hour per IP address.
 * Automatically cleans up expired entries to prevent memory leaks.
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetTime: Date;
}

// In-memory storage for rate limit tracking
const rateLimitStore = new Map<string, RateLimitEntry>();

// Configuration
const MAX_REQUESTS = 5;
const TIME_WINDOW_MS = 60 * 60 * 1000; // 1 hour in milliseconds
const CLEANUP_INTERVAL_MS = 15 * 60 * 1000; // Clean up every 15 minutes

/**
 * Cleans up expired rate limit entries from the store
 */
function cleanupExpiredEntries(): void {
  const now = Date.now();
  const keysToDelete: string[] = [];

  rateLimitStore.forEach((entry, key) => {
    if (now > entry.resetTime) {
      keysToDelete.push(key);
    }
  });

  keysToDelete.forEach(key => rateLimitStore.delete(key));
}

/**
 * Checks if a request is allowed based on rate limiting rules
 * 
 * @param ip - The IP address of the requester
 * @param endpoint - The endpoint being accessed (e.g., 'contact', 'quote')
 * @returns RateLimitResult indicating if request is allowed and remaining quota
 */
export function checkRateLimit(ip: string, endpoint: string): RateLimitResult {
  const key = `${ip}:${endpoint}`;
  const now = Date.now();
  
  // Get existing entry or create new one
  const entry = rateLimitStore.get(key);
  
  if (!entry) {
    // First request from this IP for this endpoint
    const resetTime = now + TIME_WINDOW_MS;
    rateLimitStore.set(key, {
      count: 1,
      resetTime
    });
    
    return {
      allowed: true,
      remaining: MAX_REQUESTS - 1,
      resetTime: new Date(resetTime)
    };
  }
  
  // Check if the time window has expired
  if (now > entry.resetTime) {
    // Reset the counter for a new time window
    const resetTime = now + TIME_WINDOW_MS;
    rateLimitStore.set(key, {
      count: 1,
      resetTime
    });
    
    return {
      allowed: true,
      remaining: MAX_REQUESTS - 1,
      resetTime: new Date(resetTime)
    };
  }
  
  // Check if limit has been exceeded
  if (entry.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      remaining: 0,
      resetTime: new Date(entry.resetTime)
    };
  }
  
  // Increment the counter
  entry.count += 1;
  rateLimitStore.set(key, entry);
  
  return {
    allowed: true,
    remaining: MAX_REQUESTS - entry.count,
    resetTime: new Date(entry.resetTime)
  };
}

/**
 * Gets the current rate limit status without incrementing the counter
 * 
 * @param ip - The IP address of the requester
 * @param endpoint - The endpoint being accessed
 * @returns RateLimitResult with current status
 */
export function getRateLimitStatus(ip: string, endpoint: string): RateLimitResult {
  const key = `${ip}:${endpoint}`;
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  
  if (!entry || now > entry.resetTime) {
    return {
      allowed: true,
      remaining: MAX_REQUESTS,
      resetTime: new Date(now + TIME_WINDOW_MS)
    };
  }
  
  return {
    allowed: entry.count < MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - entry.count),
    resetTime: new Date(entry.resetTime)
  };
}

// Set up automatic cleanup of expired entries
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupExpiredEntries, CLEANUP_INTERVAL_MS);
}

// Export for testing purposes
export const __testing__ = {
  rateLimitStore,
  cleanupExpiredEntries,
  MAX_REQUESTS,
  TIME_WINDOW_MS
};
