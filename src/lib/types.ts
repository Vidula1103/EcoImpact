export type ActivityParticipation = {
  id: string;
  userId: string;
  activityId: string;
  participationDate: {
    seconds: number;
    nanoseconds: number;
  };
  status?: 'registered' | 'completed';
  userContact?: string;
  userAge?: number;
};
