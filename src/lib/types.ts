export type ActivityParticipation = {
  id: string;
  userId: string;
  activityId: string;
  participationDate: {
    seconds: number;
    nanoseconds: number;
  };
  userContact?: string;
  userAge?: number;
};
