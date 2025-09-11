"use client"

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useCamera } from '@/hooks/use-camera'
import { usePlantScanner } from '@/hooks/use-plant-scanner'
import { ScanningOverlay } from './ScanningOverlay'

interface ScannerInterfaceProps {
  onScanComplete?: (result: any) => void
}

export function ScannerInterface({ onScanComplete }: ScannerInterfaceProps) {
  const {
    videoRef,
    canvasRef,
    isStreaming,
    isLoading: cameraLoading,
    error: cameraError,
    startCamera,
    stopCamera,
    captureImage,
    switchCamera
  } = useCamera({
    width: 640,
    height: 480,
    facingMode: 'environment'
  })

  const {
    isScanning,
    scanResult,
    error: scanError,
    scanImage,
    clearResult
  } = usePlantScanner()

  const [showInstructions, setShowInstructions] = useState(true)

  useEffect(() => {
    // Auto-start camera when component mounts
    if (!isStreaming && !cameraLoading && !cameraError) {
      startCamera()
    }
  }, [startCamera, isStreaming, cameraLoading, cameraError])

  useEffect(() => {
    if (scanResult && onScanComplete) {
      onScanComplete(scanResult)
    }
  }, [scanResult, onScanComplete])

  const handleCapture = async () => {
    const imageData = captureImage()
    if (imageData) {
      setShowInstructions(false)
      await scanImage(imageData)
    }
  }

  const handleRetry = () => {
    clearResult()
    setShowInstructions(true)
  }

  if (cameraError) {
    return (
      <Card className="p-6 max-w-md mx-auto">
        <Alert className="border-red-200 bg-red-50">
          <AlertDescription className="text-red-700">
            <strong>Camera Access Error:</strong><br />
            {cameraError}
          </AlertDescription>
        </Alert>
        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <p><strong>Troubleshooting:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li>Allow camera permissions when prompted</li>
            <li>Check if another app is using the camera</li>
            <li>Try refreshing the page</li>
            <li>Ensure you're using HTTPS (required for camera access)</li>
          </ul>
        </div>
        <Button onClick={startCamera} className="w-full mt-4">
          Try Again
        </Button>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Camera Feed */}
      <div className="relative max-w-2xl mx-auto">
        <Card className="overflow-hidden">
          <div className="relative aspect-video bg-gray-900">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            
            {/* Hidden canvas for image capture */}
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Scanning overlay */}
            {isStreaming && (
              <ScanningOverlay 
                isActive={isScanning} 
                showInstructions={showInstructions}
              />
            )}
            
            {/* Loading state */}
            {cameraLoading && (
              <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full mx-auto"></div>
                  <p>Starting camera...</p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Status Badge */}
        {isStreaming && (
          <Badge 
            variant="outline" 
            className="absolute top-4 left-4 bg-white/90 text-green-700 border-green-300"
          >
            📹 Camera Active
          </Badge>
        )}
      </div>

      {/* Instructions */}
      {showInstructions && isStreaming && (
        <Card className="p-4 max-w-md mx-auto bg-green-50 border-green-200">
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-green-800">🌿 Ready to Scan</h3>
            <p className="text-sm text-green-700">
              Point your camera at a plant and tap the scan button. 
              Make sure the plant is well-lit and centered in the frame.
            </p>
          </div>
        </Card>
      )}

      {/* Control Buttons */}
      {isStreaming && (
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button
            onClick={handleCapture}
            disabled={isScanning}
            size="lg"
            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 px-8"
          >
            {isScanning ? (
              <>
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>📸 Scan Plant</>
            )}
          </Button>
          
          <Button
            variant="outline"
            onClick={switchCamera}
            disabled={isScanning}
          >
            🔄 Switch Camera
          </Button>
        </div>
      )}

      {/* Scanning Status */}
      {isScanning && (
        <Card className="p-4 max-w-md mx-auto bg-blue-50 border-blue-200">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
              <span className="font-semibold text-blue-800">AI Analysis in Progress</span>
            </div>
            <p className="text-sm text-blue-700">
              Our AI is identifying the plant and analyzing its structure...
            </p>
          </div>
        </Card>
      )}

      {/* Scan Error */}
      {scanError && (
        <Alert className="max-w-md mx-auto border-red-200 bg-red-50">
          <AlertDescription className="text-red-700">
            <strong>Scan Failed:</strong> {scanError}
          </AlertDescription>
        </Alert>
      )}

      {/* Retry Button */}
      {(scanResult || scanError) && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={handleRetry}>
            🔄 Scan Another Plant
          </Button>
        </div>
      )}
    </div>
  )
}