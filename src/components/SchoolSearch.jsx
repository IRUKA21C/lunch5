import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { searchSchools } from '../api/neis';

const SchoolSearch = ({ onSelectSchool }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setSearched(true);
        try {
            const schools = await searchSchools(query);
            setResults(schools);
        } catch (error) {
            console.error("Search failed", error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">
            <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">학교 검색</h2>
            <form onSubmit={handleSearch} className="relative flex items-center mb-6">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="학교 이름을 입력하세요 (예: 서울고)"
                    className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white/50"
                />
                <button
                    type="submit"
                    className="absolute right-2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    disabled={loading}
                >
                    <Search size={20} />
                </button>
            </form>

            {loading && <div className="text-center text-gray-500 py-4">검색 중...</div>}

            {!loading && searched && results.length === 0 && (
                <div className="text-center text-gray-500 py-4">검색 결과가 없습니다.</div>
            )}

            {!loading && results.length > 0 && (
                <ul className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                    {results.map((school) => (
                        <li
                            key={school.SD_SCHUL_CODE}
                            onClick={() => onSelectSchool(school)}
                            className="p-3 bg-white rounded-xl border border-gray-100 hover:border-blue-300 hover:shadow-md cursor-pointer transition-all active:scale-95"
                        >
                            <div className="font-semibold text-gray-800">{school.SCHUL_NM}</div>
                            <div className="text-sm text-gray-500">{school.ORG_RDNMA}</div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SchoolSearch;
