import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen'
import ImageTypeScreen from './screens/ImageTypeScreen'
import UploadScreen from './screens/UploadScreen'
import RotationScreen from './screens/RotationScreen'
import PromptReviewScreen from './screens/PromptReviewScreen'
import GeneratingScreen from './screens/GeneratingScreen'
import ReviewScreen from './screens/ReviewScreen'
import DownloadScreen from './screens/DownloadScreen'
import LogScreen from './screens/LogScreen'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/type" element={<ImageTypeScreen />} />
        <Route path="/upload" element={<UploadScreen />} />
        <Route path="/rotation" element={<RotationScreen />} />
        <Route path="/prompt" element={<PromptReviewScreen />} />
        <Route path="/generating" element={<GeneratingScreen />} />
        <Route path="/review" element={<ReviewScreen />} />
        <Route path="/download" element={<DownloadScreen />} />
        <Route path="/log" element={<LogScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
