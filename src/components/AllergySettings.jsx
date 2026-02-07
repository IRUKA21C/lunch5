import React from 'react';

const ALLERGENS = [
    { id: 1, name: '난류(달걀)' },
    { id: 2, name: '우유' },
    { id: 3, name: '메밀' },
    { id: 4, name: '땅콩' },
    { id: 5, name: '대두(콩)' },
    { id: 6, name: '밀' },
    { id: 7, name: '고등어' },
    { id: 8, name: '게' },
    { id: 9, name: '새우' },
    { id: 10, name: '돼지고기' },
    { id: 11, name: '복숭아' },
    { id: 12, name: '토마토' },
    { id: 13, name: '아황산류' },
    { id: 14, name: '호두' },
    { id: 15, name: '닭고기' },
    { id: 16, name: '쇠고기' },
    { id: 17, name: '오징어' },
    { id: 18, name: '조개류(굴,전복,홍합 등)' },
    { id: 19, name: '잣' },
];

const AllergySettings = ({ selectedAllergies, onToggleAllergy }) => {
    return (
        <div className="w-full max-w-md mx-auto p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">
            <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">알레르기 설정</h2>
            <div className="grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
                {ALLERGENS.map((allergen) => (
                    <label
                        key={allergen.id}
                        className={`
              flex items-center p-3 rounded-xl border border-gray-100 cursor-pointer transition-all
              ${selectedAllergies.includes(allergen.id)
                                ? 'bg-red-50 border-red-200 shadow-sm'
                                : 'bg-white hover:bg-gray-50'}
            `}
                    >
                        <input
                            type="checkbox"
                            className="mr-3 w-5 h-5 text-red-500 rounded focus:ring-red-500 border-gray-300"
                            checked={selectedAllergies.includes(allergen.id)}
                            onChange={() => onToggleAllergy(allergen.id)}
                        />
                        <span className={`text-sm ${selectedAllergies.includes(allergen.id) ? 'font-semibold text-red-600' : 'text-gray-700'}`}>
                            {allergen.name}
                        </span>
                    </label>
                ))}
            </div>
            <p className="mt-4 text-xs text-gray-500 text-center">
                선택한 알레르기 식품이 포함된 메뉴는 빨간색으로 표시됩니다.
            </p>
        </div>
    );
};

export default AllergySettings;
