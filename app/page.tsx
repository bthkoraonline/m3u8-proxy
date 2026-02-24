export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-4">M3U8 Proxy</h1>
        <p className="text-neutral-400 mb-8">
          Use <code className="bg-neutral-900 px-2 py-1 rounded text-sm">/play?src=</code> or{" "}
          <code className="bg-neutral-900 px-2 py-1 rounded text-sm">/proxy?url=</code>
        </p>

        <div className="bg-neutral-900 rounded-lg p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold mb-2">Usage Examples:</h2>
            <div className="space-y-2 text-sm text-neutral-400">
              <p>
                <span className="text-neutral-500">For M3U8 playlists:</span>
              </p>
              <code className="block bg-neutral-950 p-2 rounded text-xs break-all">
                /play?src=https://example.com/video.m3u8
              </code>

              <p className="pt-2">
                <span className="text-neutral-500">For direct proxy:</span>
              </p>
              <code className="block bg-neutral-950 p-2 rounded text-xs break-all">
                /proxy?url=https://example.com/segment.ts
              </code>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-4">
            <h3 className="text-sm font-semibold mb-2">Features:</h3>
            <ul className="text-sm text-neutral-400 space-y-1 list-disc list-inside">
              <li>M3U8 playlist proxying and URL rewriting</li>
              <li>Video segment (.ts) proxying</li>
              <li>CORS headers enabled</li>
              <li>Supports HLS streaming</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
