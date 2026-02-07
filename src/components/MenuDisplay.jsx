import React, { useEffect, useState, useRef } from 'react';
import { getSchoolMenu } from '../api/neis';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const MenuDisplay = ({ schoolInfo, selectedAllergies }) => {
    const [date, setDate] = useState(() => {
        const d = new Date();
        if (d.getFullYear() === 2026) {
            d.setFullYear(2025);
        }
        return d;
    });
    const [menuData, setMenuData] = useState(null);
    const [loading, setLoading] = useState(false);
    const dateInputRef = useRef(null);

    useEffect(() => {
        fetchMenu();
    }, [date, schoolInfo]);

    const fetchMenu = async () => {
        if (!schoolInfo) return;

        setLoading(true);
        try {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const ymd = `${year}${month}${day}`;

            const data = await getSchoolMenu(
                schoolInfo.ATPT_OFCDC_SC_CODE,
                schoolInfo.SD_SCHUL_CODE,
                ymd
            );
            setMenuData(data.length > 0 ? data[0] : null);
        } catch (error) {
            console.error("Failed to fetch menu", error);
            setMenuData(null);
        } finally {
            setLoading(false);
        }
    };

    const shiftDate = (days) => {
        const newDate = new Date(date);
        newDate.setDate(date.getDate() + days);
        setDate(newDate);
    };

    const handleDateClick = () => {
        try {
            dateInputRef.current?.showPicker();
        } catch (error) {
            console.warn("Browser does not support showPicker or failed to open", error);
            // Fallback: focus the input (might work on some mobile browsers if visible)
            dateInputRef.current?.focus();
        }
    };

    // Helper to check allergies and highlight text
    const renderMenuContent = (menuStr) => {
        if (!menuStr) return null;

        // Split menu string by <br/> which NEIS API often uses
        const lines = menuStr.split(/<br\/>/g);

        return lines.map((line, idx) => {
            // Regex to find allergy codes: e.g. "Rice(1.2)" -> matches "1.2"
            const match = line.match(/\(([\d.]+)\)/);
            let isAllergic = false;
            let allergensFound = [];

            if (match) {
                const codes = match[1].split('.').map(Number);
                const intersection = codes.filter(code => selectedAllergies.includes(code));
                if (intersection.length > 0) {
                    isAllergic = true;
                    allergensFound = intersection;
                }
            }

            // Clean up text for display (remove allergy codes for cleaner look, or keep them? Keeping them is better for verification)
            // Let's keep them but style the whole line
            return (
                <div
                    key={idx}
                    className={`py-1 text-center ${isAllergic ? 'text-red-600 font-bold bg-red-50 rounded-lg my-1' : 'text-gray-700'}`}
                >
                    {line}
                    {isAllergic && (
                        <span className="block text-[10px] text-red-500 font-normal">
                            ⚠️ 알레르기 주의
                        </span>
                    )}
                </div>
            );
        });
    };

    return (
        <div className="w-full max-w-md mx-auto p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">

            {/* School Name Header */}
            <h2 className="text-xl font-bold text-gray-800 text-center mb-1">{schoolInfo.SCHUL_NM}</h2>
            <p className="text-xs text-center text-gray-500 mb-6">급식 정보</p>

            {/* Date Navigation */}
            <div className="flex items-center justify-between mb-8 bg-white/60 p-2 rounded-xl relative z-10">
                <button onClick={() => shiftDate(-1)} className="p-2 hover:bg-white rounded-lg transition-colors text-gray-600">
                    <ChevronLeft size={20} />
                </button>
                <div
                    className="flex items-center space-x-2 relative cursor-pointer group"
                    onClick={handleDateClick}
                >
                    <Calendar size={18} className="text-blue-500" />
                    <span className="font-semibold text-gray-700 group-hover:text-blue-600 transition-colors select-none">
                        {date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })}
                    </span>
                    {/* Hidden Date Input acting as a trigger */}
                    <input
                        ref={dateInputRef}
                        type="date"
                        value={date.toLocaleDateString('en-CA')} // YYYY-MM-DD
                        onChange={(e) => e.target.value && setDate(new Date(e.target.value))}
                        className="absolute opacity-0 w-0 h-0 pointer-events-none"
                        style={{ bottom: 0, left: '50%' }}
                    />
                </div>
                <button onClick={() => shiftDate(1)} className="p-2 hover:bg-white rounded-lg transition-colors text-gray-600">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Menu Content */}
            <div className="min-h-[200px] flex items-center justify-center">
                {loading ? (
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 w-24 bg-gray-200 rounded"></div>
                    </div>
                ) : menuData ? (
                    <div className="w-full">
                        <div className="space-y-1">
                            {renderMenuContent(menuData.DDISH_NM)}
                        </div>
                        <div className="mt-4 pt-4 border-t border-dashed border-gray-300 text-center">
                            <p className="text-xs text-gray-400">칼로리: {menuData.CAL_INFO}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-gray-400">
                        <p>급식 정보가 없습니다.</p>
                        <p className="text-xs mt-1">(휴일이거나 데이터가 아직 등록되지 않았습니다)</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default MenuDisplay;
