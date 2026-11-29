interface ISettings {
  _id: string;
  content: string;
  key: string;
  createdAt: string; // বা Date, যদি parse করতে চাও
  updatedAt: string; // বা Date
  __v: number;
}

export type { ISettings };
