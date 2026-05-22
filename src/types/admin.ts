export type AdminType = {
  id: string;
  firstName: string;
  lastName: string;
  status: string;
  email: string;
  profilePicture?: {
    filename: string;
  };
  createdAt: Date;
  updatedAt: Date;
};
