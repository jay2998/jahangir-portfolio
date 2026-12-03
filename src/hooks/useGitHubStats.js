import { useEffect, useState } from 'react'

const CACHE_KEY = 'ja-github-stats'
const CACHE_TTL = 30 * 60 * 1000 // 30 minutes

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const { data, ts } = JSON.parse(raw)
    return Date.now() - ts < CACHE_TTL ? data : null
  } catch {
    return null
  }
}

export function useGitHubStats() {
  const [stats, setStats] = useState(() => readCache())
  const [loading, setLoading] = useState(() => !readCache())

  useEffect(() => {
    const cached = readCache()
    if (cached) {
      setStats(cached)
      setLoading(false)
      return
    }

    async function fetchStats() {
      try {
        const res = await fetch('https://api.github.com/users/jay2998/repos?per_page=100&sort=updated')
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        const repos = await res.json()

        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
        const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0)
        const topRepos = [...repos]
          .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
          .slice(0, 5)

        const data = { totalStars, totalForks, totalRepos: repos.length, repos: topRepos }
        setStats(data)
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ data, ts: Date.now() }))
        } catch { /* storage unavailable */ }
      } catch {
        setStats(null)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return { stats, loading }
}
