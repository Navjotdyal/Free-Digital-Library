import { useState, useEffect } from 'react';
import { ReactReader } from 'react-reader';
import { Document, Page, pdfjs } from 'react-pdf';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2, Minimize2 } from 'lucide-react';

// Setup PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const Reader = ({ fileUrl, fileType, title, onClose }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [location, setLocation] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 glass border-b border-white/10">
        <div className="flex items-center space-x-4">
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-white font-bold truncate max-w-xs">{title}</h2>
        </div>

        <div className="flex items-center space-x-6">
          {fileType === 'pdf' && (
            <div className="flex items-center space-x-4 bg-white/5 px-4 py-2 rounded-xl">
               <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="text-gray-400 hover:text-white">
                 <ZoomOut className="w-5 h-5" />
               </button>
               <span className="text-white text-sm font-medium w-12 text-center">{Math.round(scale * 100)}%</span>
               <button onClick={() => setScale(s => Math.min(2.0, s + 0.1))} className="text-gray-400 hover:text-white">
                 <ZoomIn className="w-5 h-5" />
               </button>
            </div>
          )}
          <button onClick={toggleFullscreen} className="p-2 text-gray-400 hover:text-white transition-colors">
            {isFullscreen ? <Minimize2 className="w-6 h-6" /> : <Maximize2 className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Reader Content */}
      <div className="flex-grow overflow-hidden relative flex flex-col items-center justify-center p-4">
        {fileType === 'epub' ? (
          <div className="w-full h-full glass rounded-3xl overflow-hidden">
            <ReactReader
              url={fileUrl}
              location={location}
              locationChanged={(epubcfi) => setLocation(epubcfi)}
              swipeable={true}
            />
          </div>
        ) : (
          <div className="w-full h-full overflow-auto flex flex-col items-center no-scrollbar">
            <Document
              file={fileUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="text-white">Loading PDF...</div>}
              className="max-w-full"
            >
              <Page 
                pageNumber={pageNumber} 
                scale={scale} 
                renderTextLayer={true}
                renderAnnotationLayer={true}
                className="shadow-2xl"
              />
            </Document>
            
            {/* PDF Controls Overlay */}
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-6 glass-dark px-8 py-4 rounded-2xl border border-white/20 shadow-2xl z-[110]">
               <button 
                onClick={() => setPageNumber(p => Math.max(1, p - 1))}
                disabled={pageNumber <= 1}
                className="p-2 text-white hover:bg-white/10 rounded-full disabled:opacity-30"
               >
                 <ChevronLeft className="w-6 h-6" />
               </button>
               <div className="flex items-center space-x-2 text-white font-bold">
                 <span>{pageNumber}</span>
                 <span className="text-gray-500">/</span>
                 <span className="text-gray-500">{numPages}</span>
               </div>
               <button 
                onClick={() => setPageNumber(p => Math.min(numPages, p + 1))}
                disabled={pageNumber >= numPages}
                className="p-2 text-white hover:bg-white/10 rounded-full disabled:opacity-30"
               >
                 <ChevronRight className="w-6 h-6" />
               </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Reader;
