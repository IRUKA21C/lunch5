const axios = require('axios');

const API_KEY = 'b337fff3f7a344579f45e8a21409f58f';
const BASE_URL = 'https://open.neis.go.kr/hub/';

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
        console.log(`Response for ${endpoint}:`, JSON.stringify(data, null, 2).substring(0, 500) + "..."); // Log first 500 chars

        if (data.RESULT && data.RESULT.CODE !== 'INFO-000') {
            console.log("Error Code:", data.RESULT.CODE);
            console.log("Error Message:", data.RESULT.MESSAGE);
        }

        return data[endpoint]?.[1]?.row || [];
    } catch (error) {
        console.error(`NEIS API Error (${endpoint}):`, error.message);
        return [];
    }
};

const runDebug = async () => {
    // 1. Search for a school (e.g., "휘문고등학교" or "서울고등학교")
    console.log("Searching for school...");
    const schools = await neisRequest('schoolInfo', { SCHUL_NM: '서울고등학교' });

    if (schools.length === 0) {
        console.log("No schools found.");
        return;
    }

    const school = schools[0];
    console.log("Found School:", school.SCHUL_NM, school.ATPT_OFCDC_SC_CODE, school.SD_SCHUL_CODE);

    // 2. Fetch Menu for a specific date (today or a recent weekday)
    // Let's use 20250207 (Today) ? User is in 2026. 
    // Wait, the system time is 2026-02-07. 
    // Let's check a date in 2025 when school is definitely in session (e.g., May)
    const date = '20250520';
    console.log(`Fetching menu for ${date}...`);

    const menu = await neisRequest('mealServiceDietInfo', {
        ATPT_OFCDC_SC_CODE: school.ATPT_OFCDC_SC_CODE,
        SD_SCHUL_CODE: school.SD_SCHUL_CODE,
        MLSV_YMD: date,
    });

    if (menu.length > 0) {
        console.log("Menu Found:", menu[0].DDISH_NM);
    } else {
        console.log("No menu data found for this date.");
    }
};

runDebug();
