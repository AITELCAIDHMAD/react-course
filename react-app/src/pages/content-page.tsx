interface ContentPageProps {
    content: string
    onNext?: () => void
    onPrevious?: () => void
    hasNext?: boolean
    hasPrevious?: boolean
}

export default function ContentPage({ content, onNext, onPrevious, hasNext, hasPrevious }: ContentPageProps) {
    return (
        <div id="content-page" className="max-w-7xl mx-auto px-4 py-8">
            {/* Title Section */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {content}
                </h1>
                <div className="h-1 w-20 bg-blue-500 rounded"></div>
            </div>

            {/* Content Section */}
            <div className="prose max-w-none mb-12">
                <p className="text-gray-700 text-lg leading-relaxed">
                    Content details will be displayed here...
                </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-200">
                <button
                    onClick={onPrevious}
                    disabled={!hasPrevious}
                    className={`flex cursor-pointer items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${hasPrevious
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Previous
                </button>

                <button
                    onClick={onNext}
                    disabled={!hasNext}
                    className={`flex cursor-pointer items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${hasNext
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    Next
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>


        </div>
    )
}