export default function Footer() {
    return (
        <footer className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-center gap-4 text-xs text-gray-600">
                <a
                    href="/privacy.html"
                    className="hover:text-blue-600 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Privacy Policy
                </a>
                <span className="text-gray-400">•</span>
                <a
                    href="/terms.html"
                    className="hover:text-blue-600 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Terms of Service
                </a>
            </div>
        </footer>
    )
}