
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
    // E-Waste Collection Day (Reduced to 7 users including Vaibhavi)
    { id: 'mock-reg-ewaste-1', userId: 'mock-user-1', activityId: eWasteActivityId, userName: 'Aarav Mehta', userEmail: 'aarav.mehta@gmail.com', userContact: '+91 9823476210', participationDate: createDate(10, 2), status: 'completed' },
    { id: 'mock-reg-ewaste-2', userId: 'mock-user-2', activityId: eWasteActivityId, userName: 'Priya Iyer', userEmail: 'priya.iyer@gmail.com', userContact: '+91 9890157321', participationDate: createDate(10, 3), status: 'completed' },
    { id: 'mock-reg-ewaste-3', userId: 'mock-user-3', activityId: eWasteActivityId, userName: 'Rahul Sharma', userEmail: 'rahul.sharma@yahoo.com', userContact: '+91 9837654120', participationDate: createDate(10, 5), status: 'completed' },
    { id: 'mock-reg-aware-1', userId: 'mock-user-24', activityId: awarenessActivityId, userName: 'Riya Nair', userEmail: 'riya.nair@gmail.com', userContact: '+91 9876501122', participationDate: createDate(10, 4), status: 'completed' },
    { id: 'mock-reg-aware-2', userId: 'mock-user-25', activityId: awarenessActivityId, userName: 'Kabir Joshi', userEmail: 'kabir.joshi@gmail.com', userContact: '+91 9822197644', participationDate: createDate(10, 7), status: 'completed' },
    { id: 'mock-reg-aware-3', userId: 'mock-user-26', activityId: awarenessActivityId, userName: 'Sneha Deshmukh', userEmail: 'sneha.deshmukh@gmail.com', userContact: '+91 9817264530', participationDate: createDate(10, 10), status: 'completed' },
    { id: 'user-vaibhavi', userId: 'iKxdkxUdO7RJuzftsBNHbxkmCFJ2', activityId: awarenessActivityId, userName: 'Vaibhavi Dhuri', userEmail: 'vaibhavidhuri199@gmail.com', userContact: '+91 7208833214', participationDate: createDate(10, 12), status: 'registered' },
];

export const mockRegistrations = [
    ...julyRegistrations,
    ...augustRegistrations,
    ...septemberRegistrations,
    ...octoberRegistrations,
];
