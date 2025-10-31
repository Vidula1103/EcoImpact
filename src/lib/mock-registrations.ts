
import type { ActivityParticipation } from './types';

// Activity IDs
const treePlantationId = '1';
const beachCleaningId = '2';
const wasteSegregationId = '3';
const eWasteActivityId = '4';
const awarenessActivityId = '5';
const wasteSegregationDriveId = '6';
const versovaCleanupId = '7';
const powaiPlantationId = '8';


// Helper function to create a date in a specific month of 2024 (past events)
const createPastDate = (month: number, day: number) => `2024-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T10:00:00Z`;

// Helper function to create a date for upcoming events in 2025
const createUpcomingDate = (month: number, day: number) => `2025-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T10:00:00Z`;


// --- JULY 2024 --- (Status: completed)
const julyRegistrations: ActivityParticipation[] = [
    { id: 'mock-reg-jul-ewaste-1', userId: 'mock-user-jul-1', activityId: eWasteActivityId, userName: 'Ravi Verma', userEmail: 'ravi.verma@example.com', participationDate: createPastDate(7, 15), status: 'completed' },
    { id: 'mock-reg-jul-ewaste-2', userId: 'mock-user-jul-2', activityId: eWasteActivityId, userName: 'Sunita Rao', userEmail: 'sunita.rao@example.com', participationDate: createPastDate(7, 15), status: 'completed' },
];

// --- AUGUST 2024 --- (Status: completed)
const augustRegistrations: ActivityParticipation[] = [
    { id: 'mock-reg-aug-aware-1', userId: 'mock-user-aug-1', activityId: awarenessActivityId, userName: 'Deepa Khanna', userEmail: 'deepa.khanna@example.com', participationDate: createPastDate(8, 15), status: 'completed' },
    { id: 'mock-reg-aug-aware-2', userId: 'mock-user-aug-2', activityId: awarenessActivityId, userName: 'Sanjay Reddy', userEmail: 'sanjay.reddy@example.com', participationDate: createPastDate(8, 15), status: 'completed' },
];

// --- SEPTEMBER 2024 ---
// No activities scheduled for September 15th in the new data

// --- OCTOBER 2024 ---
const octoberRegistrations: ActivityParticipation[] = [
    // Waste Segregation Drive on Oct 15
    { id: 'mock-reg-oct-wsd-1', userId: 'mock-user-oct-1', activityId: wasteSegregationDriveId, userName: 'Alok Nath', userEmail: 'alok.nath@example.com', participationDate: createPastDate(10, 15), status: 'completed' },
    { id: 'mock-reg-oct-wsd-2', userId: 'mock-user-oct-2', activityId: wasteSegregationDriveId, userName: 'Bhavna Bhatt', userEmail: 'bhavna.bhatt@example.com', participationDate: createPastDate(10, 15), status: 'completed' },
    // Beach Cleanup at Versova on Oct 20
    { id: 'mock-reg-oct-vbc-1', userId: 'mock-user-oct-3', activityId: versovaCleanupId, userName: 'Chetan Kumar', userEmail: 'chetan.kumar@example.com', participationDate: createPastDate(10, 20), status: 'completed' },
    // Green Powai Plantation on Oct 22
    { id: 'mock-reg-oct-gpp-1', userId: 'mock-user-oct-4', activityId: powaiPlantationId, userName: 'Divya Sharma', userEmail: 'divya.sharma@example.com', participationDate: createPastDate(10, 22), status: 'completed' },
    // Special case for Vaibhavi for a future registered event
    { id: 'user-vaibhavi', userId: 'iKxdkxUdO7RJuzftsBNHbxkmCFJ2', activityId: treePlantationId, userName: 'Vaibhavi Dhuri', userEmail: 'vaibhavidhuri199@gmail.com', userContact: '+91 7208833214', participationDate: createUpcomingDate(11, 1), status: 'registered' },
];


export const mockRegistrations = [
    ...julyRegistrations,
    ...augustRegistrations,
    ...octoberRegistrations,
];
