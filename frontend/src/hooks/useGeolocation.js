import { useCallback, useEffect, useRef, useState } from "react"

/**
 * One-shot geolocation hook.
 *
 * Location is requested only when `requestLocation()` is called from an
 * explicit user action (for example, the "Use my location" button).
 * It never watches or continuously tracks the user's position.
 *
 * status: "idle" | "requesting" | "granted" | "denied" | "unavailable" | "error"
 */
export function useGeolocation() {
  const [state, setState] = useState({
    status: "idle",
    coords: null,
    error: null,
  })
  const activeRequest = useRef(0)

  useEffect(() => {
    return () => {
      // Invalidate any in-flight callback when the component unmounts.
      activeRequest.current += 1
    }
  }, [])

  const requestLocation = useCallback(() => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setState({
        status: "unavailable",
        coords: null,
        error: "This browser does not support location access.",
      })
      return
    }

    const requestId = activeRequest.current + 1
    activeRequest.current = requestId
    setState({ status: "requesting", coords: null, error: null })

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (activeRequest.current !== requestId) return
        setState({
          status: "granted",
          coords: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          error: null,
        })
      },
      (error) => {
        if (activeRequest.current !== requestId) return

        if (error.code === error.PERMISSION_DENIED) {
          setState({
            status: "denied",
            coords: null,
            error: "Location permission was denied.",
          })
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setState({
            status: "error",
            coords: null,
            error: "Your location is not available right now.",
          })
        } else if (error.code === error.TIMEOUT) {
          setState({
            status: "error",
            coords: null,
            error: "The location request timed out.",
          })
        } else {
          setState({
            status: "error",
            coords: null,
            error: "Your location could not be found.",
          })
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }, [])

  const clearLocation = useCallback(() => {
    activeRequest.current += 1
    setState({ status: "idle", coords: null, error: null })
  }, [])

  return { ...state, requestLocation, clearLocation }
}
