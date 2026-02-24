import type { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const url = searchParams.get("url")

  if (!url) {
    return new Response("Missing url parameter", { status: 400 })
  }

  try {
    // Fetch the resource
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Range: request.headers.get("range") || "",
      },
    })

    if (!response.ok) {
      return new Response(`Failed to fetch: ${response.statusText}`, {
        status: response.status,
      })
    }

    // Determine content type
    const contentType = response.headers.get("content-type") || "application/octet-stream"

    // Get the response body
    const body = await response.arrayBuffer()

    // Create response headers
    const headers = new Headers({
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
      "Cache-Control": "public, max-age=3600",
    })

    // Copy range-related headers if present
    if (response.headers.get("content-range")) {
      headers.set("Content-Range", response.headers.get("content-range")!)
      headers.set("Accept-Ranges", "bytes")
    }

    if (response.headers.get("content-length")) {
      headers.set("Content-Length", response.headers.get("content-length")!)
    }

    return new Response(body, {
      status: response.status,
      headers,
    })
  } catch (error) {
    console.error("[v0] Error proxying resource:", error)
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
