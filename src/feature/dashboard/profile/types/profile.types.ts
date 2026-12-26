export type OwnProfile = {
  first_name: string | null;
  last_name: string | null;
  display_name: string | null;
  phone: string | null;
  job_title: string | null;
  department: string | null;
  timezone: string;
  language: string;
};

export type UpdateOwnProfileRequest = Partial<OwnProfile>;

export type OwnAvatar = {
  media_asset_id: string | null;
  url: string | null;
};

