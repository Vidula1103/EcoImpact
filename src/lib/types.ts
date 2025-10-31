
export type ActivityParticipation = {
  id: string;
  userId: string;
  userName?: string;
  userEmail?: string;
  activityId: string;
  participationDate: {
    seconds: number;
    nanoseconds: number;
  } | string; // Allow string for mock data
  status?: 'registered' | 'completed';
  userContact?: string;
  userAge?: number;
};
