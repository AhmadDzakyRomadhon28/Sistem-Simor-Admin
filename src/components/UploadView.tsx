import React, { useState } from 'react';
import { 
  Upload, 
  FileSpreadsheet, 
  Eye, 
  CheckCircle, 
  ArrowRight, 
  Cpu, 
  Trash2, 
  Sparkles,
  RefreshCw,
  Info
} from 'lucide-react';

interface UploadViewProps {
  onImportSuccess: (newDeliveries: any[]) => void;
}

export default function UploadView({ onImportSuccess }: UploadViewProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [previewActive, setPreviewActive] = useState(false);
  const [isImported, setIsImported] = useState(false);
  const [generatingRoutes, setGeneratingRoutes] = useState(false);
  const [generationComplete, setGenerationComplete] = useState(false);

  // Mock excel rows for preview
  const mockRows = [
    { no: 1, resi: 'RESI-NEW-101', driver: 'Hendarto Putra', tujuan: 'Mall Kelapa Gading 3, Jkt Utara', eta: '13:50', bbm: '3.1L' },
    { no: 2, resi: 'RESI-NEW-102', driver: 'Budi Santoso', tujuan: 'Grand Indonesia, Jkt Pusat', eta: '14:15', bbm: '4.5L' },
    { no: 3, resi: 'RESI-NEW-103', driver: 'Rudi Hermawan', tujuan: 'Kawasan Delta Silicon 5, Cikarang', eta: '15:30', bbm: '8.2L' },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0].name, '42 KB');
    }
  };

  const selectMockFile = () => {
    handleFileSelected('surat_jalan_operasional_28_juni_2026.xlsx', '38.4 KB');
  };

  const handleFileSelected = (name: string, size: string) => {
    setSelectedFile({ name, size });
    setUploadProgress(0);
    
    // Simulate uploading progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return 0;
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const triggerImport = () => {
    setIsImported(true);
    alert('Sukses melakukan impor data spreadsheet. Silakan klik "Generate Rute" untuk menghitung rute tercepat.');
  };

  const triggerRouteGeneration = () => {
    setGeneratingRoutes(true);
    setTimeout(() => {
      setGeneratingRoutes(false);
      setGenerationComplete(true);
      // Callback to add mock rows into parent states
      onImportSuccess(mockRows);
    }, 2000);
  };

  const resetAll = () => {
    setSelectedFile(null);
    setUploadProgress(null);
    setPreviewActive(false);
    setIsImported(false);
    setGeneratingRoutes(false);
    setGenerationComplete(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Introduction */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Impor Spreadsheet Baru</h2>
        <p className="text-xs text-slate-500 mt-1">
          Unduh format template CSV atau Excel, isi rute tujuan logistik, lalu unggah untuk dikalkulasikan secara otomatis oleh algoritma SIMOR.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Upload Action Screen */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Unggah Berkas Manifest</h3>

            {/* Drag & drop area */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={selectedFile ? undefined : selectMockFile}
              className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer
                ${dragActive ? 'border-orange-500 bg-orange-50/50' : 'border-slate-200 hover:border-orange-500/50 hover:bg-slate-50/50'}
                ${selectedFile ? 'pointer-events-none bg-slate-50/30' : ''}`}
            >
              <div className="p-4 bg-orange-50 text-orange-600 rounded-full mb-3">
                <Upload className="h-6 w-6" />
              </div>
              
              <span className="text-sm font-bold text-slate-700">Drag & Drop File Excel atau CSV</span>
              <p className="text-xs text-slate-400 mt-1.5 max-w-xs mx-auto">
                Seret file manifesto pengiriman Anda kemari, atau klik di area ini untuk memilih file simulasi.
              </p>
              
              <span className="text-[10px] text-slate-400 mt-4 bg-white border border-slate-200 px-3 py-1 rounded-md font-mono">
                Format didukung: .XLS, .XLSX, .CSV (Maks 10MB)
              </span>
            </div>

            {/* Selected File & Progress bar */}
            {selectedFile && (
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3.5 animate-scaleIn">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileSpreadsheet className="h-5 w-5 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-slate-700 block truncate">{selectedFile.name}</span>
                      <span className="text-[10px] text-slate-400 block font-mono">{selectedFile.size}</span>
                    </div>
                  </div>
                  
                  {uploadProgress === 100 && (
                    <button 
                      onClick={resetAll}
                      className="p-1 text-slate-400 hover:text-rose-500 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {uploadProgress !== null && uploadProgress < 100 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                      <span>Membaca Berkas Excel...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div style={{ width: `${uploadProgress}%` }} className="h-full bg-orange-500 rounded-full transition-all" />
                    </div>
                  </div>
                )}

                {uploadProgress === 100 && (
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-bold bg-emerald-50 p-2.5 rounded-lg border border-emerald-100">
                    <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>File Berhasil Diunggah & Terverifikasi Aman</span>
                  </div>
                )}
              </div>
            )}

            {/* Simulated Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
              <button
                onClick={() => {
                  if (!selectedFile) return selectMockFile();
                }}
                disabled={selectedFile !== null}
                className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all disabled:opacity-50 text-center cursor-pointer"
              >
                Pilih File
              </button>

              <button
                onClick={() => setPreviewActive(true)}
                disabled={!selectedFile || uploadProgress !== 100}
                className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all disabled:opacity-50 text-center cursor-pointer"
              >
                Preview Data
              </button>

              <button
                onClick={triggerImport}
                disabled={!selectedFile || uploadProgress !== 100 || isImported}
                className="py-2.5 px-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 text-center cursor-pointer"
              >
                Import
              </button>

              <button
                onClick={triggerRouteGeneration}
                disabled={!isImported || generationComplete}
                className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 text-center cursor-pointer flex items-center justify-center gap-1"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Generate</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Simulation / Preview Output Panel */}
        <div className="lg:col-span-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs h-full flex flex-col justify-between">
            <div>
              <div className="border-b border-slate-50 pb-3 mb-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="h-4.5 w-4.5 text-orange-600" />
                  <span>Preview & Output Optimasi Rute</span>
                </h3>
                <p className="text-xs text-slate-400">Baris data yang siap di-generate ke driver logistik</p>
              </div>

              {previewActive ? (
                <div className="space-y-4 animate-scaleIn">
                  <div className="overflow-x-auto border border-slate-100 rounded-xl">
                    <table className="min-w-full divide-y divide-slate-100 text-xs">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-3 py-2 text-left font-bold text-slate-500">No</th>
                          <th className="px-3 py-2 text-left font-bold text-slate-500">Resi</th>
                          <th className="px-3 py-2 text-left font-bold text-slate-500">Driver</th>
                          <th className="px-3 py-2 text-left font-bold text-slate-500">Tujuan Pengiriman</th>
                          <th className="px-3 py-2 text-left font-bold text-slate-500 font-mono">ETA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {mockRows.map((row) => (
                          <tr key={row.no} className="hover:bg-slate-50/50">
                            <td className="px-3 py-2 text-slate-500 font-mono">{row.no}</td>
                            <td className="px-3 py-2 font-bold text-slate-800">{row.resi}</td>
                            <td className="px-3 py-2 text-slate-600 font-medium">{row.driver}</td>
                            <td className="px-3 py-2 text-slate-600 max-w-[150px] truncate">{row.tujuan}</td>
                            <td className="px-3 py-2 text-slate-700 font-mono font-bold">{row.eta}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {generatingRoutes && (
                    <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 flex items-center justify-between text-xs text-orange-800 animate-pulse font-medium">
                      <div className="flex items-center gap-2">
                        <RefreshCw className="h-4.5 w-4.5 animate-spin text-orange-600" />
                        <span>Kalkulasi Jarak & Optimalisasi BBM Berjalan...</span>
                      </div>
                      <span className="font-mono font-bold">1.8s</span>
                    </div>
                  )}

                  {generationComplete && (
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 space-y-2 animate-scaleIn">
                      <div className="flex items-center gap-2 text-xs text-emerald-800 font-bold">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
                        <span>Proses Rute Berhasil Di-Generate!</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        SIMOR AI berhasil mereduksi durasi tempuh rata-rata sebesar 24 Menit per pengiriman baru ini. Seluruh informasi peta telah terunggah ke database driver.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center text-slate-400 text-xs flex flex-col items-center justify-center">
                  <Eye className="h-10 w-10 text-slate-300 mb-2" />
                  <p>Tidak ada data preview aktif.</p>
                  <p className="text-[10px] mt-1 max-w-xs">Silakan pilih file simulasi logistik, lalu tekan tombol "Preview Data".</p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-3 flex items-start gap-2.5 text-xs text-slate-500">
              <Info className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
              <span>
                Seluruh visualisasi, import, dan generate di halaman ini merupakan simulasi interaktif berteknologi tinggi untuk bahan presentasi operasional.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
