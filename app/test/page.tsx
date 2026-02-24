"use client"

import { useState } from "react"

export default function TestPage() {
  const [url, setUrl] = useState("")
  const [proxyUrl, setProxyUrl] = useState("")

  const handleGenerate = () => {
    if (url) {
      const origin = window.location.origin
      setProxyUrl(`${origin}/play?src=${encodeURIComponent(url)}`)
    }
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Test M3U8 Proxy</h1>

        <div className="bg-neutral-900 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Generate Proxy URL</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">M3U8 URL</label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/video.m3u8"
                className="w-full bg-neutral-950 border border-neutral-700 rounded px-4 py-2 text-sm focus:outline-none focus:border-neutral-500"
              />
            </div>

            <button
              onClick={handleGenerate}
              className="bg-neutral-100 text-neutral-900 px-4 py-2 rounded font-medium hover:bg-neutral-200 transition-colors"
            >
              Generate Proxy URL
            </button>

            {proxyUrl && (
              <div>
                <label className="block text-sm font-medium mb-2">Proxied URL</label>
                <div className="bg-neutral-950 border border-neutral-700 rounded px-4 py-2 text-sm break-all">
                  {proxyUrl}
                </div>
              </div>
            )}
          </div>
        </div>

        {proxyUrl && (
          <div className="bg-neutral-900 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Video Player Test</h2>
            <video controls className="w-full rounded" src={proxyUrl}>
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    </main>
  )
}
