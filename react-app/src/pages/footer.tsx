import { useState } from 'react'

export default function Footer() {
    const [showSupportModal, setShowSupportModal] = useState(false)

    return (
        <>
            <footer className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex flex-row items-center justify-center gap-4 text-xs text-gray-600">
                    <a
                        href="/privacy.html"
                        className="hover:text-blue-600 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Privacy
                    </a>
                    <span className="text-gray-400">•</span>
                    <a
                        href="/terms.html"
                        className="hover:text-blue-600 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Terms
                    </a>
                    <span className="text-gray-400">•</span>
                    <button
                        onClick={() => setShowSupportModal(true)}
                        className="hover:text-blue-600 transition-colors cursor-pointer"
                    >
                        Support
                    </button>
                </div>
            </footer>

            {showSupportModal && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                    onClick={() => setShowSupportModal(false)}
                >
                    <div
                        className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-xl font-semibold mb-4">Contact Support</h2>
                        <p className="text-gray-600 mb-4">
                            For any questions or assistance, please reach out to us at:
                        </p>
                        <a
                            href="mailto:support@jspro.online"
                            className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                            support@jspro.online
                        </a>
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => setShowSupportModal(false)}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}