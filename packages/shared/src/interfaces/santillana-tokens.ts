export interface ISantillanaToken {
  id: string;
  accessToken: string;
  expiresAt: Date;
  timeCreated: Date;
  timeUpdated: Date;
}

export interface ICreateSantillanaToken {
  accessToken: string;
  expiresAt: Date;
}

