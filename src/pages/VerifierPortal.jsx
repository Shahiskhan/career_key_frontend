import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import HeroSection from "../components/VerifierPortal/HeroSection";
import VerificationMethodCard from "../components/VerifierPortal/VerificationMethodCard";
import ScanByQRCode from "../components/VerifierPortal/ScanByQRCode";
import CheckById from "../components/VerifierPortal/CheckById";
import VerificationResult from "../components/VerifierPortal/VerificationResult";
import DocumentPreview from "../components/VerifierPortal/DocumentPreview";
import Navbar from "../components/Navbar";
import verifierService from "../services/verifierService";
import { Loader2, Scan, FileSearch } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import Footer from "../components/Footer";

const VerifierPortal = () => {
    const { isDemoMode } = useAuth();
    const [searchParams] = useSearchParams();
    const [showQRModal, setShowQRModal] = useState(false);
    const [showIDModal, setShowIDModal] = useState(false);
    const [result, setResult] = useState(null);
    const [verificationData, setVerificationData] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleNavigate = useCallback((section) => {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    }, []);

    const handleAutoVerify = useCallback(async (requestId) => {
        setLoading(true);
        try {
            const response = await verifierService.verifyDegreeRequestById(requestId);
            if (response.success) {
                setResult({ success: true, message: response.message });
                setVerificationData(response.data);
                // Scroll to result after a short delay to allow rendering
                setTimeout(() => handleNavigate('result'), 500);
            } else {
                setResult({ success: false, message: response.message });
            }
        } catch (error) {
            console.error("Auto-verification failed:", error);
            setResult({ success: false, message: "Could not verify degree automatically. Please try manual check." });
        } finally {
            setLoading(false);
        }
    }, [handleNavigate]);

    useEffect(() => {
        const degreeRequestId = searchParams.get("degreeRequestId");
        if (degreeRequestId) {
            handleAutoVerify(degreeRequestId);
        }
    }, [searchParams, handleAutoVerify]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50 to-green-50">
            {/* Background shapes with green theme */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-200 rounded-full opacity-20 blur-3xl animate-pulse"></div>
                <div className="absolute top-1/2 -left-40 w-80 h-80 bg-green-200 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-emerald-100 rounded-full opacity-20 blur-3xl animate-pulse"></div>
            </div>

            <Navbar onNavigate={handleNavigate} />
            <main className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                <div id="home">
                    <HeroSection onStartVerification={() => handleNavigate('verify')} />
                </div>

                {loading && (
                    <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
                        <Loader2 className="w-16 h-16 text-emerald-600 animate-spin mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">Decrypting Blockchain Data...</h3>
                        <p className="text-gray-500">Connecting to secure verification nodes</p>
                    </div>
                )}

                <section id="verify" className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-5 sm:p-8 md:p-12 mb-16 border border-emerald-100">
                    <div className="text-center mb-12">
                        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Verification Hub</span>
                        <h3 className="text-4xl font-bold mt-3 mb-4 text-gray-900">Choose Verification Method</h3>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Securely verify academic credentials using blockchain-powered scanning or direct ID lookup.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <VerificationMethodCard
                            icon={<Scan className="w-8 h-8" />}
                            title="Scan QR / Upload"
                            description="Scan the QR code from the printed document or upload a digital copy to verify instantly."
                            buttonText="Open Scanner"
                            onClick={() => setShowQRModal(true)}
                            bgColor="bg-emerald-50/50"
                            iconColor="bg-emerald-100 text-emerald-600"
                        />
                        <VerificationMethodCard
                            icon={<FileSearch className="w-8 h-8" />}
                            title="Verify via Digital Degree ID"
                            description="Enter the unique Digital Degree ID to fetch and verify credentials directly from our database."
                            buttonText="Enter ID"
                            onClick={() => setShowIDModal(true)}
                            bgColor="bg-green-50/50"
                            iconColor="bg-green-100 text-green-600"
                        />
                    </div>
                    {isDemoMode && (
                        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
                            <div>
                                <p className="text-sm font-bold text-slate-900">Sample degree verification</p>
                                <p className="mt-1 text-xs text-slate-600">Digital Degree ID <span className="font-mono font-semibold text-slate-800">CK-DEMO-2023-026</span> · QR-linked sample record</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowIDModal(true)}
                                className="mt-4 min-h-11 w-full rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 sm:mt-0 sm:w-auto"
                            >
                                Verify sample degree
                            </button>
                        </div>
                    )}
                </section>

                <div id="result">
                    <VerificationResult result={result} data={verificationData} isDemoMode={isDemoMode} />
                    {verificationData?.ipfsHash && !isDemoMode && (
                        <DocumentPreview docUrl={`https://ipfs.io/ipfs/${verificationData.ipfsHash}`} />
                    )}
                </div>

                {showQRModal && (
                    <ScanByQRCode
                        setDocUrl={setVerificationData}
                        setResult={setResult}
                        onClose={() => setShowQRModal(false)}
                    />
                )}
                {showIDModal && <CheckById setDocUrl={setVerificationData} setResult={setResult} onClose={() => setShowIDModal(false)} initialId={isDemoMode ? "CK-DEMO-2023-026" : ""} />}

            </main>
            <Footer />
        </div>
    );
};

export default VerifierPortal;

