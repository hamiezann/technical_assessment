// export default function Card({ repository }) {
//     return (
//         <div className="bg-white shadow p-4 rounded-lg flex gap-6 items-start ">
//             <div className="flex flex-col items-center shrink-0 w-20">
//                 <img src={repository.owner.avatar_url}
//                     className="w-16 h-16 rounded-full object-cover" />
//                 <span className="text-xs text-gray-500 mt-2 font-medium truncate w-full text-center">
//                     @{repository.owner.login}
//                 </span>
//             </div>

//             <div className="flex-1">
//                 <h2 className="text-xl font-bold text-gray-900 leading-tight">{repository.name}</h2>
//                 <p className="text-gray-700 text-sm mt-1 wrap-normal">{repository.description ?? "No description provided."}</p>
//                 <div className="flex items-center mt-3 text-sm font-medium text-amber-600">
//                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
//                     </svg>
//                     {repository.stargazers_count.toLocaleString()} stars
//                 </div>
//             </div>
//         </div>

//     )
// }
export default function Card({ repository }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Updated today";
        if (diffDays === 1) return "Updated yesterday";
        if (diffDays < 30) return `Updated ${diffDays} days ago`;
        if (diffDays < 365) return `Updated ${Math.floor(diffDays / 30)} months ago`;
        return `Updated ${Math.floor(diffDays / 365)} years ago`;
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
            {/* Header Section */}
            <div className="bg-linear-to-r from-blue-50 to-pink-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-start gap-4">
                    <a
                        href={repository.owner.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 group"
                    >
                        <div className="relative">
                            <img
                                src={repository.owner.avatar_url}
                                alt={repository.owner.login}
                                className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-md group-hover:ring-blue-500 transition-all"
                            />
                            <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </a>

                    <div className="flex-1 min-w-0">
                        <a
                            href={repository.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <h2 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                                {repository.name}
                            </h2>
                        </a>
                        <a
                            href={repository.owner.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-600 hover:text-blue-600 transition-colors inline-flex items-center gap-1 mt-1"
                        >
                            <span>@{repository.owner.login}</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="px-6 py-5">
                <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                    {repository.description || "No description provided."}
                </p>

                {/* Stats Row */}
                <div className="flex items-center gap-5 mt-5 text-sm">
                    <div className="flex items-center gap-1.5 text-amber-600 font-medium">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>{repository.stargazers_count.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-600 font-medium">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                        <span>{repository.forks_count.toLocaleString()}</span>
                    </div>

                    {repository.open_issues_count > 0 && (
                        <div className="flex items-center gap-1.5 text-gray-600 font-medium">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{repository.open_issues_count.toLocaleString()}</span>
                        </div>
                    )}

                    {repository.language && (
                        <div className="flex items-center gap-1.5 ml-auto">
                            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                            <span className="text-gray-700 font-medium">{repository.language}</span>
                        </div>
                    )}
                </div>

                {/* Topics */}
                {repository.topics && repository.topics.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                        {repository.topics.slice(0, 5).map((topic) => (
                            <span
                                key={topic}
                                className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full hover:bg-blue-100 transition-colors cursor-pointer"
                            >
                                #{topic}
                            </span>
                        ))}
                        {repository.topics.length > 5 && (
                            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                                +{repository.topics.length - 5} more
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Footer Section */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-4">
                    {repository.license && (
                        <div className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span className="font-medium">{repository.license.spdx_id}</span>
                        </div>
                    )}
                    <span className="font-medium">{formatDate(repository.updated_at)}</span>
                </div>

                <a
                    href={repository.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                    <span>View on GitHub</span>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                </a>
            </div>
        </div>
    );
}