"use client";

import * as React from "react";
import { ImagePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImageUploadPlaceholderProps {
  value: string | null;
  onChange: (value: string | null) => void;
  label?: string;
  className?: string;
}

// Placeholder for the future image upload flow (e.g. Firebase Storage).
// Accepts a local object URL for preview purposes only — nothing is
// persisted yet. Swap the `onSelectFile` body once storage is wired in.
export function ImageUploadPlaceholder({
  value,
  onChange,
  label = "Cover Image",
  className,
}: ImageUploadPlaceholderProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const onSelectFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    // TODO: upload `file` to storage and use the resulting URL instead.
    onChange(URL.createObjectURL(file));
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-sm font-medium">{label}</span>
      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40">
        {value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              aria-label="Remove image"
              onClick={() => onChange(null)}
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 shadow"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <ImagePlus className="h-6 w-6" aria-hidden />
            <span className="text-sm">Click to upload an image</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={onSelectFile}
        className="hidden"
      />
    </div>
  );
}
