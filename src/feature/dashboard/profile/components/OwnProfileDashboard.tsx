"use client";

import { useState, type FormEvent } from "react";

import { useLanguage } from "@/src/providers/LanguageProvider";
import { MediaUploader } from "@/src/feature/common/components/MediaUploader";
import type { UploadedMediaItem } from "@/src/feature/common/types/media.types";

import {
  useDeleteOwnAvatar,
  useOwnAvatar,
  useOwnProfile,
  useUpdateOwnProfile,
  useSetOwnAvatar,
} from "../hooks/useOwnProfile";
import type { OwnProfile, UpdateOwnProfileRequest } from "../types/profile.types";

function profileValues(profile: OwnProfile): Record<keyof OwnProfile, string> {
  return {
    first_name: profile.first_name ?? "",
    last_name: profile.last_name ?? "",
    display_name: profile.display_name ?? "",
    phone: profile.phone ?? "",
    job_title: profile.job_title ?? "",
    department: profile.department ?? "",
    timezone: profile.timezone,
    language: profile.language,
  };
}

export function OwnProfileDashboard() {
  const { t } = useLanguage();
  const copy = t.profilePage;
  const profileQuery = useOwnProfile();
  const avatarQuery = useOwnAvatar();
  const updateProfile = useUpdateOwnProfile();
  const setAvatar = useSetOwnAvatar();
  const deleteAvatar = useDeleteOwnAvatar();
  const [values, setValues] = useState<Record<keyof OwnProfile, string> | null>(null);

  if (profileQuery.isPending) return <p className="py-10 text-sm text-[var(--muted-foreground)]">{copy.loading}</p>;
  if (profileQuery.isError || !profileQuery.data) return <p role="alert" className="py-10 text-sm text-red-600">{copy.loadError}</p>;

  const current = values ?? profileValues(profileQuery.data);
  const field = (name: keyof OwnProfile, label: string) => (
    <label className="block text-sm font-medium" key={name}>
      {label}
      <input
        value={current[name]}
        onChange={(event) => setValues({ ...current, [name]: event.target.value })}
        className="mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-normal text-[var(--foreground)]"
        autoComplete={name === "first_name" ? "given-name" : name === "last_name" ? "family-name" : name === "phone" ? "tel" : "off"}
      />
    </label>
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: UpdateOwnProfileRequest = {};
    (Object.keys(current) as (keyof OwnProfile)[]).forEach((key) => {
      const next = current[key].trim();
      const previous = profileValues(profileQuery.data!)[key];
      if (next !== previous) {
        if (key === "first_name" || key === "last_name" || key === "timezone" || key === "language") {
          Object.assign(payload, { [key]: next });
        } else {
          Object.assign(payload, { [key]: next || null });
        }
      }
    });
    if (Object.keys(payload).length) updateProfile.mutate(payload);
  }

  const avatarValue: UploadedMediaItem | null = avatarQuery.data?.media_asset_id && avatarQuery.data.url
    ? {
        media_asset_id: avatarQuery.data.media_asset_id,
        url: avatarQuery.data.url,
        media_type: "image",
        mime_type: "image/*",
        file_size: 0,
        original_filename: copy.avatar,
      }
    : null;

  function changeAvatar(value: UploadedMediaItem | UploadedMediaItem[] | null) {
    if (!value) {
      if (avatarQuery.data?.media_asset_id) deleteAvatar.mutate();
      return;
    }
    const item = Array.isArray(value) ? value[0] : value;
    if (item) setAvatar.mutate(item.media_asset_id);
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{copy.avatar}</h2>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          {avatarQuery.data?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarQuery.data.url} alt={copy.avatar} className="size-20 rounded-full object-cover" />
          ) : (
            <div aria-hidden="true" className="flex size-20 items-center justify-center rounded-full bg-[var(--background)] text-2xl font-semibold">{profileQuery.data.first_name?.[0] ?? "?"}</div>
          )}
        </div>
        <div className="mt-5">
          <MediaUploader
            value={avatarValue}
            accept="image/jpeg,image/png,image/webp"
            acceptedMimeTypes={["image/jpeg", "image/png", "image/webp"]}
            maxFileSizeBytes={5 * 1024 * 1024}
            label={copy.upload}
            hint={copy.avatarHint}
            disabled={setAvatar.isPending || deleteAvatar.isPending}
            onChange={changeAvatar}
          />
        </div>
        {(setAvatar.isError || deleteAvatar.isError) && <p role="alert" className="mt-3 text-sm text-red-600">{copy.avatarError}</p>}
      </section>

      <form onSubmit={submit} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{copy.details}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {field("first_name", copy.firstName)}
          {field("last_name", copy.lastName)}
          {field("display_name", copy.displayName)}
          {field("phone", copy.phone)}
          {field("job_title", copy.jobTitle)}
          {field("department", copy.department)}
          {field("timezone", copy.timezone)}
          {field("language", copy.language)}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={updateProfile.isPending} className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] disabled:opacity-50">
            {updateProfile.isPending ? copy.saving : copy.save}
          </button>
          {updateProfile.isSuccess && <span role="status" className="text-sm text-green-700">{copy.saved}</span>}
          {updateProfile.isError && <span role="alert" className="text-sm text-red-600">{copy.saveError}</span>}
        </div>
      </form>
    </div>
  );
}
