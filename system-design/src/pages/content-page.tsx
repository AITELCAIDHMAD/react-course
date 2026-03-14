interface ContentPageProps {
    content: string
}

export default function ContentPage({ content }: ContentPageProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="prose max-w-none">
                <p className="text-gray-700 text-lg leading-relaxed">
                    {content}
                </p>
            </div>
        </div>
    )
}