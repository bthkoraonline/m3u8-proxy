import type { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const src = searchParams.get("src")

  if (!src) {
    return new Response("Missing src parameter", { status: 400 })
  }

  try {
    // Fetch the M3U8 playlist
    const response = await fetch(src, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    })

    if (!response.ok) {
      return new Response(`Failed to fetch: ${response.statusText}`, {
        status: response.status,
      })
    }

    const content = await response.text()
    const baseUrl = new URL(src)
    const proxyBaseUrl = new URL(request.url).origin

    // Rewrite URLs in the M3U8 playlist
    const lines = content.split("\n")
    const rewrittenLines = lines.map((line) => {
      line = line.trim()

      // Skip comments and empty lines
      if (line.startsWith("#") || !line) {
        return line
      }

      // Check if it's a URL
      if (line.startsWith("http://") || line.startsWith("https://")) {
        // Absolute URL - proxy it
        return `${proxyBaseUrl}/proxy?url=${encodeURIComponent(line)}`
      } else if (line.includes(".m3u8") || line.includes(".ts") || line.includes(".m4s") || line.includes(".mp4")) {
        // Relative URL - resolve and proxy it
        const absoluteUrl = new URL(line, baseUrl.href).href
        return `${proxyBaseUrl}/proxy?url=${encodeURIComponent(absoluteUrl)}`
      }

      return line
    })

    const rewrittenContent = rewrittenLines.join("\n")

    return new Response(rewrittenContent, {
      headers: {
        "Content-Type": "application/vnd.apple.mpegurl",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "*",
        "Cache-Control": "no-cache",
      },
    })
  } catch (error) {
    console.error("[v0] Error proxying M3U8:", error)
    return new Response(`Error: ${error instanceof Error ? error.message : "Unknown error"}`, {
      status: 500,
    })
  }
}

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  })
}
