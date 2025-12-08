export default function Card({ repository }) {
    return (
        <div className="bg-white shadow-sm border border-gray-100 p-6 rounded-lg flex gap-6 items-start hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center shrink-0 w-20">
                <img
                    src={repository.owner.avatar_url}
                    alt={`${repository.owner.login}'s avatar`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-100"
                />
                <span className="text-xs text-gray-500 mt-2 truncate w-full text-center">
                    @{repository.owner.login}
                </span>
            </div>

            <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">{repository.name}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {repository.description || "No description provided."}
                </p>

                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-amber-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                            <path d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                        </svg>
                        <span className="font-medium">{repository.stargazers_count.toLocaleString()}</span>
                    </div>

                    <a href={repository.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-medium transition-colors">
                        <span>View Repository</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    )
}