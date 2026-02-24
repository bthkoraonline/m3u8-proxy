import type { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const src = searchParams.get("src")

  if (!src) {
    return new Response("Missing src parameter", { status: 400 })
  }

  try {
    const targetUrl = new URL(src)
    const origin = targetUrl.origin

    // Fetch the M3U8 playlist with full browser-like headers
    const response = await fetch(src, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36",
        "Accept": "*/*",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": src,
        "Origin": origin,
        "Range": "bytes=0-",
        "Connection": "keep-alive",
      },
    })

    if (!response.ok) {
      return new Response(`Failed to fetch: ${response.status} ${response.statusText}`, {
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

      if (line.startsWith("#") || !line) {
        return line
      }

      if (line.startsWith("http://") || line.startsWith("https://")) {
        return `${proxyBaseUrl}/proxy?url=${encodeURIComponent(line)}`
      } else if (
        line.includes(".m3u8") ||
        line.includes(".ts") ||
        line.includes(".m4s") ||
        line.includes(".mp4")
      ) {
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
    console.error("Error proxying M3U8:", error)
    return new Response(
      `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      { status: 500 }
    )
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
