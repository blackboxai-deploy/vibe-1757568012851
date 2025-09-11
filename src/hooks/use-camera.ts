"use client"

import { useState, useRef, useCallback, useEffect } from 'react'

interface CameraOptions {
  width?: number
  height?: number
  facingMode?: 'user' | 'environment'
}

interface CameraHookReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  isStreaming: boolean
  isLoading: boolean
  error: string | null
  startCamera: () => Promise<void>
  stopCamera: () => void
  captureImage: () => string | null
  switchCamera: () => Promise<void>
}

export function useCamera(options: CameraOptions = {}): CameraHookReturn {
  const {
    width = 640,
    height = 480,
    facingMode = 'environment'
  } = options

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  
  const [isStreaming, setIsStreaming] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentFacingMode, setCurrentFacingMode] = useState<'user' | 'environment'>(facingMode)

  const startCamera = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported in this browser')
      }

      // Request camera permission and stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: width },
          height: { ideal: height },
          facingMode: currentFacingMode
        },
        audio: false
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        
        // Wait for video to be ready
        await new Promise<void>((resolve, reject) => {
          const video = videoRef.current!
          
          const onLoadedMetadata = () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata)
            video.removeEventListener('error', onError)
            resolve()
          }
          
          const onError = () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata)
            video.removeEventListener('error', onError)
            reject(new Error('Failed to load video stream'))
          }
          
          video.addEventListener('loadedmetadata', onLoadedMetadata)
          video.addEventListener('error', onError)
        })

        setIsStreaming(true)
      }
    } catch (err) {
      console.error('Error accessing camera:', err)
      setError(
        err instanceof Error 
          ? err.message 
          : 'Failed to access camera. Please check permissions.'
      )
    } finally {
      setIsLoading(false)
    }
  }, [width, height, currentFacingMode])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop()
      })
      streamRef.current = null
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    
    setIsStreaming(false)
    setError(null)
  }, [])

  const captureImage = useCallback((): string | null => {
    const video = videoRef.current
    const canvas = canvasRef.current

    if (!video || !canvas || !isStreaming) {
      return null
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return null
    }

    // Set canvas size to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Draw the video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Return base64 image data
    return canvas.toDataURL('image/jpeg', 0.8)
  }, [isStreaming])

  const switchCamera = useCallback(async () => {
    const newFacingMode = currentFacingMode === 'user' ? 'environment' : 'user'
    
    // Stop current stream
    stopCamera()
    
    // Update facing mode
    setCurrentFacingMode(newFacingMode)
    
    // Start camera with new facing mode
    setTimeout(() => {
      startCamera()
    }, 100)
  }, [currentFacingMode, stopCamera, startCamera])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [stopCamera])

  return {
    videoRef,
    canvasRef,
    isStreaming,
    isLoading,
    error,
    startCamera,
    stopCamera,
    captureImage,
    switchCamera
  }
}