
import type { ActivityParticipation } from './types';

const eWasteActivityId = '4';
const awarenessActivityId = '5';

const eWasteRegistrations: ActivityParticipation[] = [
    { id: 'mock-reg-ewaste-1', userId: 'mock-user-1', activityId: eWasteActivityId, userName: 'Aarav Mehta', userEmail: 'aarav.mehta@gmail.com', userContact: '+91 9823476210', participationDate: '2025-10-02T10:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-2', userId: 'mock-user-2', activityId: eWasteActivityId, userName: 'Priya Iyer', userEmail: 'priya.iyer@gmail.com', userContact: '+91 9890157321', participationDate: '2025-10-03T11:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-3', userId: 'mock-user-3', activityId: eWasteActivityId, userName: 'Rahul Sharma', userEmail: 'rahul.sharma@yahoo.com', userContact: '+91 9837654120', participationDate: '2025-10-05T09:30:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-4', userId: 'mock-user-4', activityId: eWasteActivityId, userName: 'Anika Gupta', userEmail: 'anika.gupta@outlook.com', userContact: '+91 9987654321', participationDate: '2025-10-05T14:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-5', userId: 'mock-user-5', activityId: eWasteActivityId, userName: 'Siddharth Kumar', userEmail: 'siddharth.kumar@gmail.com', userContact: '+91 9876512345', participationDate: '2025-10-06T12:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-6', userId: 'mock-user-6', activityId: eWasteActivityId, userName: 'Diya Singh', userEmail: 'diya.singh@yahoo.com', userContact: '+91 9123456789', participationDate: '2025-10-08T10:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-7', userId: 'mock-user-7', activityId: eWasteActivityId, userName: 'Arjun Reddy', userEmail: 'arjun.reddy@gmail.com', userContact: '+91 9821098765', participationDate: '2025-10-10T11:30:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-8', userId: 'mock-user-8', activityId: eWasteActivityId, userName: 'Zara Khan', userEmail: 'zara.khan@outlook.com', userContact: '+91 9920112233', participationDate: '2025-10-11T15:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-9', userId: 'mock-user-9', activityId: eWasteActivityId, userName: 'Vihaan Patel', userEmail: 'vihaan.patel@gmail.com', userContact: '+91 9869012345', participationDate: '2025-10-12T09:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-10', userId: 'mock-user-10', activityId: eWasteActivityId, userName: 'Myra Sharma', userEmail: 'myra.sharma@yahoo.com', userContact: '+91 9819876543', participationDate: '2025-10-14T13:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-11', userId: 'mock-user-11', activityId: eWasteActivityId, userName: 'Kabir Verma', userEmail: 'kabir.verma@gmail.com', userContact: '+91 9820098765', participationDate: '2025-10-04T16:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-12', userId: 'mock-user-12', activityId: eWasteActivityId, userName: 'Ishaan Agarwal', userEmail: 'ishaan.agarwal@outlook.com', userContact: '+91 9892345678', participationDate: '2025-10-07T10:30:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-13', userId: 'mock-user-13', activityId: eWasteActivityId, userName: 'Kiara Sen', userEmail: 'kiara.sen@gmail.com', userContact: '+91 9833123456', participationDate: '2025-10-08T11:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-14', userId: 'mock-user-14', activityId: eWasteActivityId, userName: 'Advik Nair', userEmail: 'advik.nair@yahoo.com', userContact: '+91 9820123456', participationDate: '2025-10-10T14:30:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-15', userId: 'mock-user-15', activityId: eWasteActivityId, userName: 'Samaira Joshi', userEmail: 'samaira.joshi@gmail.com', userContact: '+91 9967812345', participationDate: '2025-10-11T09:45:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-16', userId: 'mock-user-16', activityId: eWasteActivityId, userName: 'Reyansh Gupta', userEmail: 'reyansh.gupta@outlook.com', userContact: '+91 9819987654', participationDate: '2025-10-12T12:15:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-17', userId: 'mock-user-17', activityId: eWasteActivityId, userName: 'Vivaan Malhotra', userEmail: 'vivaan.malhotra@gmail.com', userContact: '+91 9867512345', participationDate: '2025-10-14T10:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-18', userId: 'mock-user-18', activityId: eWasteActivityId, userName: 'Ananya Desai', userEmail: 'ananya.desai@yahoo.com', userContact: '+91 9892154321', participationDate: '2025-10-05T11:45:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-19', userId: 'mock-user-19', activityId: eWasteActivityId, userName: 'Arnav Singh', userEmail: 'arnav.singh@gmail.com', userContact: '+91 9833567890', participationDate: '2025-10-06T13:30:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-20', userId: 'mock-user-20', activityId: eWasteActivityId, userName: 'Aadhya Rao', userEmail: 'aadhya.rao@outlook.com', userContact: '+91 9819012345', participationDate: '2025-10-07T15:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-21', userId: 'mock-user-21', activityId: eWasteActivityId, userName: 'Yash Roy', userEmail: 'yash.roy@gmail.com', userContact: '+91 9988776655', participationDate: '2025-10-08T09:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-22', userId: 'mock-user-22', activityId: eWasteActivityId, userName: 'Aisha Mukherjee', userEmail: 'aisha.mukherjee@yahoo.com', userContact: '+91 9876543210', participationDate: '2025-10-11T10:00:00Z', status: 'completed' },
    { id: 'mock-reg-ewaste-23', userId: 'mock-user-23', activityId: eWasteActivityId, userName: 'Rohan Kapoor', userEmail: 'rohan.kapoor@gmail.com', userContact: '+91 9812345678', participationDate: '2025-10-13T14:00:00Z', status: 'completed' },
];

const awarenessRegistrations: ActivityParticipation[] = [
    { id: 'mock-reg-aware-1', userId: 'mock-user-24', activityId: awarenessActivityId, userName: 'Riya Nair', userEmail: 'riya.nair@gmail.com', userContact: '+91 9876501122', participationDate: '2025-10-04T10:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-2', userId: 'mock-user-25', activityId: awarenessActivityId, userName: 'Kabir Joshi', userEmail: 'kabir.joshi@gmail.com', userContact: '+91 9822197644', participationDate: '2025-10-07T11:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-3', userId: 'mock-user-26', activityId: awarenessActivityId, userName: 'Sneha Deshmukh', userEmail: 'sneha.deshmukh@gmail.com', userContact: '+91 9817264530', participationDate: '2025-10-10T09:30:00Z', status: 'completed' },
    { id: 'mock-reg-aware-4', userId: 'mock-user-27', activityId: awarenessActivityId, userName: 'Arjun Das', userEmail: 'arjun.das@yahoo.com', userContact: '+91 9987612345', participationDate: '2025-10-12T14:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-5', userId: 'mock-user-28', activityId: awarenessActivityId, userName: 'Mira Rajput', userEmail: 'mira.rajput@outlook.com', userContact: '+91 9876554321', participationDate: '2025-10-13T12:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-6', userId: 'mock-user-29', activityId: awarenessActivityId, userName: 'Dev Mehra', userEmail: 'dev.mehra@gmail.com', userContact: '+91 9123498765', participationDate: '2025-10-04T10:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-7', userId: 'mock-user-30', activityId: awarenessActivityId, userName: 'Saanvi Shah', userEmail: 'saanvi.shah@yahoo.com', userContact: '+91 9821012345', participationDate: '2025-10-08T11:30:00Z', status: 'completed' },
    { id: 'mock-reg-aware-8', userId: 'mock-user-31', activityId: awarenessActivityId, userName: 'Neel Banerjee', userEmail: 'neel.banerjee@outlook.com', userContact: '+91 9920876543', participationDate: '2025-10-09T15:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-9', userId: 'mock-user-32', activityId: awarenessActivityId, userName: 'Tara Choudhary', userEmail: 'tara.choudhary@gmail.com', userContact: '+91 9869198765', participationDate: '2025-10-11T09:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-10', userId: 'mock-user-33', activityId: awarenessActivityId, userName: 'Yash Patil', userEmail: 'yash.patil@yahoo.com', userContact: '+91 9819123456', participationDate: '2025-10-13T13:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-11', userId: 'mock-user-34', activityId: awarenessActivityId, userName: 'Anaya Reddy', userEmail: 'anaya.reddy@gmail.com', userContact: '+91 9820198765', participationDate: '2025-10-14T16:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-12', userId: 'mock-user-35', activityId: awarenessActivityId, userName: 'Omkar Naik', userEmail: 'omkar.naik@outlook.com', userContact: '+91 9892654321', participationDate: '2025-10-05T10:30:00Z', status: 'completed' },
    { id: 'mock-reg-aware-13', userId: 'mock-user-36', activityId: awarenessActivityId, userName: 'Parineeti Singh', userEmail: 'parineeti.singh@gmail.com', userContact: '+91 9833654321', participationDate: '2025-10-07T11:00:00Z', status: 'completed' },
    { id: 'mock-reg-aware-14', userId: 'mock-user-37', activityId: awarenessActivityId, userName: 'Rohan Bose', userEmail: 'rohan.bose@yahoo.com', userContact: '+91 9820654321', participationDate: '2025-10-08T14:30:00Z', status: 'completed' },
    { id: 'mock-reg-aware-15', userId: 'mock-user-38', activityId: awarenessActivityId, userName: 'Shanaya Kapoor', userEmail: 'shanaya.kapoor@gmail.com', userContact: '+91 9967123456', participationDate: '2025-10-09T09:45:00Z', status: 'completed' },
    { id: 'mock-reg-aware-16', userId: 'mock-user-39', activityId: awarenessActivityId, userName: 'Ayaan Khan', userEmail: 'ayaan.khan@outlook.com', userContact: '+91 9819876543', participationDate: '2025-10-10T12:15:00Z', status: 'completed' },
    { id: 'mock-reg-aware-17', userId: 'mock-user-40', activityId: awarenessActivityId, userName: 'Zoya Agarwal', userEmail: 'zoya.agarwal@gmail.com', userContact: '+91 9867123456', participationDate: '2025-10-10T15:00:00Z', status: 'completed' },
];

export const mockRegistrations = [
    ...eWasteRegistrations,
    ...awarenessRegistrations,
];
