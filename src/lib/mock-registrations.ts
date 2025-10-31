
import type { ActivityParticipation } from './types';

// Activity IDs
const treePlantationId = '1';
const beachCleaningId = '2';
const wasteSegregationId = '3';
const eWasteActivityId = '4';
const awarenessActivityId = '5';

// Helper function to create a date in a specific month of 2025 before the 15th
const createDate = (month: number, day: number) => `2025-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T10:00:00Z`;

// --- JULY 2025 --- (Status: completed)
const julyRegistrations: ActivityParticipation[] = [
    // Tree Plantation (Random count < 15)
    { id: 'mock-reg-jul-1-1', userId: 'mock-user-jul-1', activityId: treePlantationId, userName: 'Ravi Verma', userEmail: 'ravi.verma@example.com', participationDate: createDate(7, 2), status: 'completed' },
    { id: 'mock-reg-jul-1-2', userId: 'mock-user-jul-2', activityId: treePlantationId, userName: 'Sunita Rao', userEmail: 'sunita.rao@example.com', participationDate: createDate(7, 5), status: 'completed' },
    // Beach Cleaning
    { id: 'mock-reg-jul-2-1', userId: 'mock-user-jul-3', activityId: beachCleaningId, userName: 'Amit Singh', userEmail: 'amit.singh@example.com', participationDate: createDate(7, 8), status: 'completed' },
    // Waste Segregation
    { id: 'mock-reg-jul-3-1', userId: 'mock-user-jul-4', activityId: wasteSegregationId, userName: 'Pooja Hegde', userEmail: 'pooja.hegde@example.com', participationDate: createDate(7, 11), status: 'completed' },
    { id: 'mock-reg-jul-3-2', userId: 'mock-user-jul-5', activityId: wasteSegregationId, userName: 'Vijay Kumar', userEmail: 'vijay.kumar@example.com', participationDate: createDate(7, 14), status: 'completed' },
];

// --- AUGUST 2025 --- (Status: completed)
const augustRegistrations: ActivityParticipation[] = [
    // Tree Plantation
    { id: 'mock-reg-aug-1-1', userId: 'mock-user-aug-1', activityId: treePlantationId, userName: 'Deepa Khanna', userEmail: 'deepa.khanna@example.com', participationDate: createDate(8, 1), status: 'completed' },
    // Beach Cleaning
    { id: 'mock-reg-aug-2-1', userId: 'mock-user-aug-2', activityId: beachCleaningId, userName: 'Sanjay Reddy', userEmail: 'sanjay.reddy@example.com', participationDate: createDate(8, 4), status: 'completed' },
    { id: 'mock-reg-aug-2-2', userId: 'mock-user-aug-3', activityId: beachCleaningId, userName: 'Meera Desai', userEmail: 'meera.desai@example.com', participationDate: createDate(8, 7), status: 'completed' },
    { id: 'mock-reg-aug-2-3', userId: 'mock-user-aug-4', activityId: beachCleaningId, userName: 'Kiran Pawar', userEmail: 'kiran.pawar@example.com', participationDate: createDate(8, 10), status: 'completed' },
    // E-Waste
    { id: 'mock-reg-aug-4-1', userId: 'mock-user-aug-5', activityId: eWasteActivityId, userName: 'Nikhil Gupta', userEmail: 'nikhil.gupta@example.com', participationDate: createDate(8, 12), status: 'completed' },
    // Awareness Camp
    { id: 'mock-reg-aug-5-1', userId: 'mock-user-aug-6', activityId: awarenessActivityId, userName: 'Aditi Chavan', userEmail: 'aditi.chavan@example.com', participationDate: createDate(8, 13), status: 'completed' },
];

// --- SEPTEMBER 2025 --- (Status: completed)
const septemberRegistrations: ActivityParticipation[] = [
    // Tree Plantation
    { id: 'mock-reg-sep-1-1', userId: 'mock-user-sep-1', activityId: treePlantationId, userName: 'Alok Nath', userEmail: 'alok.nath@example.com', participationDate: createDate(9, 3), status: 'completed' },
    { id: 'mock-reg-sep-1-2', userId: 'mock-user-sep-2', activityId: treePlantationId, userName: 'Bhavna Bhatt', userEmail: 'bhavna.bhatt@example.com', participationDate: createDate(9, 6), status: 'completed' },
    // Waste Segregation
    { id: 'mock-reg-sep-3-1', userId: 'mock-user-sep-3', activityId: wasteSegregationId, userName: 'Chetan Kumar', userEmail: 'chetan.kumar@example.com', participationDate: createDate(9, 9), status: 'completed' },
    // E-Waste
    { id: 'mock-reg-sep-4-1', userId: 'mock-user-sep-4', activityId: eWasteActivityId, userName: 'Divya Sharma', userEmail: 'divya.sharma@example.com', participationDate: createDate(9, 12), status: 'completed' },
];


// --- OCTOBER 2025 --- (Status: as is - mostly completed)
const octoberRegistrations: ActivityParticipation[] = [
    // E-Waste (23 users) - status completed
    { id: 'mock-reg-ewaste-1', userId: 'mock-user-1', activityId: eWasteActivityId, userName: 'Aarav Mehta', userEmail: 'aarav.mehta@gmail.com', userContact: '+91 9823476210', participationDate: createDate(10, 2), status: 'completed' },
    { id: 'mock-reg-ewaste-2', userId: 'mock-user-2', activityId: eWasteActivityId, userName: 'Priya Iyer', userEmail: 'priya.iyer@gmail.com', userContact: '+91 9890157321', participationDate: createDate(10, 3), status: 'completed' },
    { id: 'mock-reg-ewaste-3', userId: 'mock-user-3', activityId: eWasteActivityId, userName: 'Rahul Sharma', userEmail: 'rahul.sharma@yahoo.com', userContact: '+91 9837654120', participationDate: createDate(10, 5), status: 'completed' },
    { id: 'mock-reg-ewaste-4', userId: 'mock-user-4', activityId: eWasteActivityId, userName: 'Anika Gupta', userEmail: 'anika.gupta@outlook.com', userContact: '+91 9987654321', participationDate: createDate(10, 5), status: 'completed' },
    { id: 'mock-reg-ewaste-5', userId: 'mock-user-5', activityId: eWasteActivityId, userName: 'Siddharth Kumar', userEmail: 'siddharth.kumar@gmail.com', userContact: '+91 9876512345', participationDate: createDate(10, 6), status: 'completed' },
    { id: 'mock-reg-ewaste-6', userId: 'mock-user-6', activityId: eWasteActivityId, userName: 'Diya Singh', userEmail: 'diya.singh@yahoo.com', userContact: '+91 9123456789', participationDate: createDate(10, 8), status: 'completed' },
    { id: 'mock-reg-ewaste-7', userId: 'mock-user-7', activityId: eWasteActivityId, userName: 'Arjun Reddy', userEmail: 'arjun.reddy@gmail.com', userContact: '+91 9821098765', participationDate: createDate(10, 10), status: 'completed' },
    { id: 'mock-reg-ewaste-8', userId: 'mock-user-8', activityId: eWasteActivityId, userName: 'Zara Khan', userEmail: 'zara.khan@outlook.com', userContact: '+91 9920112233', participationDate: createDate(10, 11), status: 'completed' },
    { id: 'mock-reg-ewaste-9', userId: 'mock-user-9', activityId: eWasteActivityId, userName: 'Vihaan Patel', userEmail: 'vihaan.patel@gmail.com', userContact: '+91 9869012345', participationDate: createDate(10, 12), status: 'completed' },
    { id: 'mock-reg-ewaste-10', userId: 'mock-user-10', activityId: eWasteActivityId, userName: 'Myra Sharma', userEmail: 'myra.sharma@yahoo.com', userContact: '+91 9819876543', participationDate: createDate(10, 14), status: 'completed' },
    { id: 'mock-reg-ewaste-11', userId: 'mock-user-11', activityId: eWasteActivityId, userName: 'Kabir Verma', userEmail: 'kabir.verma@gmail.com', userContact: '+91 9820098765', participationDate: createDate(10, 4), status: 'completed' },
    { id: 'mock-reg-ewaste-12', userId: 'mock-user-12', activityId: eWasteActivityId, userName: 'Ishaan Agarwal', userEmail: 'ishaan.agarwal@outlook.com', userContact: '+91 9892345678', participationDate: createDate(10, 7), status: 'completed' },
    { id: 'mock-reg-ewaste-13', userId: 'mock-user-13', activityId: eWasteActivityId, userName: 'Kiara Sen', userEmail: 'kiara.sen@gmail.com', userContact: '+91 9833123456', participationDate: createDate(10, 8), status: 'completed' },
    { id: 'mock-reg-ewaste-14', userId: 'mock-user-14', activityId: eWasteActivityId, userName: 'Advik Nair', userEmail: 'advik.nair@yahoo.com', userContact: '+91 9820123456', participationDate: createDate(10, 10), status: 'completed' },
    { id: 'mock-reg-ewaste-15', userId: 'mock-user-15', activityId: eWasteActivityId, userName: 'Samaira Joshi', userEmail: 'samaira.joshi@gmail.com', userContact: '+91 9967812345', participationDate: createDate(10, 11), status: 'completed' },
    { id: 'mock-reg-ewaste-16', userId: 'mock-user-16', activityId: eWasteActivityId, userName: 'Reyansh Gupta', userEmail: 'reyansh.gupta@outlook.com', userContact: '+91 9819987654', participationDate: createDate(10, 12), status: 'completed' },
    { id: 'mock-reg-ewaste-17', userId: 'mock-user-17', activityId: eWasteActivityId, userName: 'Vivaan Malhotra', userEmail: 'vivaan.malhotra@gmail.com', userContact: '+91 9867512345', participationDate: createDate(10, 14), status: 'completed' },
    { id: 'mock-reg-ewaste-18', userId: 'mock-user-18', activityId: eWasteActivityId, userName: 'Ananya Desai', userEmail: 'ananya.desai@yahoo.com', userContact: '+91 9892154321', participationDate: createDate(10, 5), status: 'completed' },
    { id: 'mock-reg-ewaste-19', userId: 'mock-user-19', activityId: eWasteActivityId, userName: 'Arnav Singh', userEmail: 'arnav.singh@gmail.com', userContact: '+91 9833567890', participationDate: createDate(10, 6), status: 'completed' },
    { id: 'mock-reg-ewaste-20', userId: 'mock-user-20', activityId: eWasteActivityId, userName: 'Aadhya Rao', userEmail: 'aadhya.rao@outlook.com', userContact: '+91 9819012345', participationDate: createDate(10, 7), status: 'completed' },
    { id: 'mock-reg-ewaste-21', userId: 'mock-user-21', activityId: eWasteActivityId, userName: 'Yash Roy', userEmail: 'yash.roy@gmail.com', userContact: '+91 9988776655', participationDate: createDate(10, 8), status: 'completed' },
    { id: 'mock-reg-ewaste-22', userId: 'mock-user-22', activityId: eWasteActivityId, userName: 'Aisha Mukherjee', userEmail: 'aisha.mukherjee@yahoo.com', userContact: '+91 9876543210', participationDate: createDate(10, 11), status: 'completed' },
    { id: 'mock-reg-ewaste-23', userId: 'mock-user-23', activityId: eWasteActivityId, userName: 'Rohan Kapoor', userEmail: 'rohan.kapoor@gmail.com', userContact: '+91 9812345678', participationDate: createDate(10, 13), status: 'completed' },

    // Awareness Camp (17 users) - status completed
    { id: 'mock-reg-aware-1', userId: 'mock-user-24', activityId: awarenessActivityId, userName: 'Riya Nair', userEmail: 'riya.nair@gmail.com', userContact: '+91 9876501122', participationDate: createDate(10, 4), status: 'completed' },
    { id: 'mock-reg-aware-2', userId: 'mock-user-25', activityId: awarenessActivityId, userName: 'Kabir Joshi', userEmail: 'kabir.joshi@gmail.com', userContact: '+91 9822197644', participationDate: createDate(10, 7), status: 'completed' },
    { id: 'mock-reg-aware-3', userId: 'mock-user-26', activityId: awarenessActivityId, userName: 'Sneha Deshmukh', userEmail: 'sneha.deshmukh@gmail.com', userContact: '+91 9817264530', participationDate: createDate(10, 10), status: 'completed' },
    { id: 'mock-reg-aware-4', userId: 'mock-user-27', activityId: awarenessActivityId, userName: 'Arjun Das', userEmail: 'arjun.das@yahoo.com', userContact: '+91 9987612345', participationDate: createDate(10, 12), status: 'completed' },
    { id: 'mock-reg-aware-5', userId: 'mock-user-28', activityId: awarenessActivityId, userName: 'Mira Rajput', userEmail: 'mira.rajput@outlook.com', userContact: '+91 9876554321', participationDate: createDate(10, 13), status: 'completed' },
    { id: 'mock-reg-aware-6', userId: 'mock-user-29', activityId: awarenessActivityId, userName: 'Dev Mehra', userEmail: 'dev.mehra@gmail.com', userContact: '+91 9123498765', participationDate: createDate(10, 4), status: 'completed' },
    { id: 'mock-reg-aware-7', userId: 'mock-user-30', activityId: awarenessActivityId, userName: 'Saanvi Shah', userEmail: 'saanvi.shah@yahoo.com', userContact: '+91 9821012345', participationDate: createDate(10, 8), status: 'completed' },
    { id: 'mock-reg-aware-8', userId: 'mock-user-31', activityId: awarenessActivityId, userName: 'Neel Banerjee', userEmail: 'neel.banerjee@outlook.com', userContact: '+91 9920876543', participationDate: createDate(10, 9), status: 'completed' },
    { id: 'mock-reg-aware-9', userId: 'mock-user-32', activityId: awarenessActivityId, userName: 'Tara Choudhary', userEmail: 'tara.choudhary@gmail.com', userContact: '+91 9869198765', participationDate: createDate(10, 11), status: 'completed' },
    { id: 'mock-reg-aware-10', userId: 'mock-user-33', activityId: awarenessActivityId, userName: 'Yash Patil', userEmail: 'yash.patil@yahoo.com', userContact: '+91 9819123456', participationDate: createDate(10, 13), status: 'completed' },
    { id: 'mock-reg-aware-11', userId: 'mock-user-34', activityId: awarenessActivityId, userName: 'Anaya Reddy', userEmail: 'anaya.reddy@gmail.com', userContact: '+91 9820198765', participationDate: createDate(10, 14), status: 'completed' },
    { id: 'mock-reg-aware-12', userId: 'mock-user-35', activityId: awarenessActivityId, userName: 'Omkar Naik', userEmail: 'omkar.naik@outlook.com', userContact: '+91 9892654321', participationDate: createDate(10, 5), status: 'completed' },
    { id: 'mock-reg-aware-13', userId: 'mock-user-36', activityId: awarenessActivityId, userName: 'Parineeti Singh', userEmail: 'parineeti.singh@gmail.com', userContact: '+91 9833654321', participationDate: createDate(10, 7), status: 'completed' },
    { id: 'mock-reg-aware-14', userId: 'mock-user-37', activityId: awarenessActivityId, userName: 'Rohan Bose', userEmail: 'rohan.bose@yahoo.com', userContact: '+91 9820654321', participationDate: createDate(10, 8), status: 'completed' },
    { id: 'mock-reg-aware-15', userId: 'mock-user-38', activityId: awarenessActivityId, userName: 'Shanaya Kapoor', userEmail: 'shanaya.kapoor@gmail.com', userContact: '+91 9967123456', participationDate: createDate(10, 9), status: 'completed' },
    { id: 'mock-reg-aware-16', userId: 'mock-user-39', activityId: awarenessActivityId, userName: 'Ayaan Khan', userEmail: 'ayaan.khan@outlook.com', userContact: '+91 9819876543', participationDate: createDate(10, 10), status: 'completed' },
    { id: 'mock-reg-aware-17', userId: 'mock-user-40', activityId: awarenessActivityId, userName: 'Zoya Agarwal', userEmail: 'zoya.agarwal@gmail.com', userContact: '+91 9867123456', participationDate: createDate(10, 10), status: 'completed' },
];

export const mockRegistrations = [
    ...julyRegistrations,
    ...augustRegistrations,
    ...septemberRegistrations,
    ...octoberRegistrations,
];
