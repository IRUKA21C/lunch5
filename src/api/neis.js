import axios from 'axios';

const API_KEY = 'b337fff3f7a344579f45e8a21409f58f';
const BASE_URL = 'https://open.neis.go.kr/hub/';

// Helper to handle API requests
const neisRequest = async (endpoint, params = {}) => {
    try {
        const response = await axios.get(`${BASE_URL}${endpoint}`, {
            params: {
                KEY: API_KEY,
                Type: 'json',
                pIndex: 1,
                pSize: 100,
                ...params,
            },
        });

        const data = response.data;
        const head = data[endpoint]?.[0]?.head;

        if (head && head[1].RESULT.CODE !== 'INFO-000') {
            console.warn('NEIS API Info:', head[1].RESULT.MESSAGE);
        }

        // Check for error in response structure (NEIS returns 200 even for logical errors sometimes)
        if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
            throw new Error(data.RESULT.MESSAGE);
        }

        return data[endpoint]?.[1]?.row || [];
    } catch (error) {
        console.error(`NEIS API Error (${endpoint}):`, error);
        return [];
    }
};

export const searchSchools = async (schoolName) => {
    return neisRequest('schoolInfo', { SCHUL_NM: schoolName });
};

export const getSchoolMenu = async (atptOfcdcScCode, sdSchulCode, date) => {
    // date format: YYYYMMDD
    return neisRequest('mealServiceDietInfo', {
        ATPT_OFCDC_SC_CODE: atptOfcdcScCode,
        SD_SCHUL_CODE: sdSchulCode,
        MLSV_YMD: date,
    });
};
