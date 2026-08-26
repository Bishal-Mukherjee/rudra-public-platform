import * as React from "react"
import { CheckCircle2, Loader2, UploadCloud, X } from "lucide-react"
import { useDropzone, type FileRejection } from "react-dropzone"

import { Textarea } from "@/components/ui/textarea"
import type { TextImageInputValue, UploadedFile } from "@/lib/sighting-form"
import { uploadResource } from "@/services/resource/mutations"
import { cn } from "@/lib/utils"

export const MAX_UPLOAD_FILES = 3
export const MAX_UPLOAD_FILE_SIZE = 5 * 1024 * 1024 // 5 MB

export interface TextImageInputProps {
  id?: string
  value: TextImageInputValue
  onChange: (value: TextImageInputValue) => void
  invalid?: boolean
}

export function TextImageInput({
  id,
  value,
  onChange,
  invalid,
}: TextImageInputProps) {
  const [uploadError, setUploadError] = React.useState<string | null>(null)

  // onChange replaces the whole value, so async upload callbacks need the
  // latest snapshot rather than the one captured when the upload started.
  const valueRef = React.useRef(value)
  React.useEffect(() => {
    valueRef.current = value
  })

  function updateFile(fileId: string, patch: Partial<UploadedFile>) {
    const nextValue: TextImageInputValue = {
      ...valueRef.current,
      files: valueRef.current.files.map((file) =>
        file.id === fileId ? { ...file, ...patch } : file
      ),
    }
    valueRef.current = nextValue
    onChange(nextValue)
  }

  // Uploads run concurrently per file, so each is a standalone call rather
  // than routed through a single shared mutation (which only tracks one
  // in-flight call at a time and would drop callbacks for the others).
  async function uploadFile(entry: UploadedFile) {
    try {
      const data = await uploadResource(entry.file)
      updateFile(entry.id, {
        status: "success",
        filePath: data.result.filePath,
      })
    } catch {
      updateFile(entry.id, {
        status: "error",
        errorMessage: "Upload failed. Remove and try again.",
      })
    }
  }

  const atLimit = value.files.length >= MAX_UPLOAD_FILES

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    maxSize: MAX_UPLOAD_FILE_SIZE,
    disabled: atLimit,
    onDrop: (acceptedFiles: File[], rejections: FileRejection[]) => {
      const errors: string[] = []

      if (rejections.some(({ errors: fileErrors }) =>
        fileErrors.some((error) => error.code === "file-too-large")
      )) {
        errors.push("Each file must be 5 MB or smaller.")
      }

      if (rejections.some(({ errors: fileErrors }) =>
        fileErrors.some((error) => error.code === "file-invalid-type")
      )) {
        errors.push("Only image files are allowed.")
      }

      const remainingSlots = MAX_UPLOAD_FILES - value.files.length
      if (acceptedFiles.length > remainingSlots) {
        errors.push(`You can upload up to ${MAX_UPLOAD_FILES} files.`)
      }

      const filesToAdd = acceptedFiles.slice(0, Math.max(remainingSlots, 0))
      if (filesToAdd.length > 0) {
        const newEntries: UploadedFile[] = filesToAdd.map((file) => ({
          id: crypto.randomUUID(),
          file,
          status: "uploading",
        }))
        const nextValue: TextImageInputValue = {
          ...value,
          files: [...value.files, ...newEntries],
        }
        valueRef.current = nextValue
        onChange(nextValue)

        newEntries.forEach(uploadFile)
      }

      setUploadError(errors.length > 0 ? errors.join(" ") : null)
    },
  })

  function removeFile(fileId: string) {
    setUploadError(null)
    const nextValue: TextImageInputValue = {
      ...valueRef.current,
      files: valueRef.current.files.filter((file) => file.id !== fileId),
    }
    valueRef.current = nextValue
    onChange(nextValue)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Files &amp; Documentation
        </p>
        <div
          {...getRootProps()}
          className={cn(
            "flex flex-col items-center gap-2 rounded-lg border-2 border-dashed px-6 py-8 text-center transition-colors",
            atLimit
              ? "cursor-not-allowed border-border bg-muted/50 opacity-60"
              : isDragActive
                ? "cursor-pointer border-[#28537D] bg-[#28537D]/5"
                : "cursor-pointer border-border bg-[#E8E7E7]/25 hover:bg-[#E8E7E7]/40"
          )}
        >
          <input {...getInputProps()} />
          <UploadCloud className="size-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            {atLimit ? (
              `Maximum of ${MAX_UPLOAD_FILES} images added. Remove one to upload another.`
            ) : (
              <>
                Drag and drop images here, or{" "}
                <span className="font-medium text-[#28537D]">browse files</span>
              </>
            )}
          </p>
          <p className="text-xs text-muted-foreground">
            Up to {MAX_UPLOAD_FILES} images. Maximum file size 5MB.
          </p>
        </div>

        {uploadError && (
          <p className="mt-2 text-xs text-destructive">{uploadError}</p>
        )}

        {value?.files?.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {value.files.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2 text-sm"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {entry.status === "uploading" && (
                    <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />
                  )}
                  {entry.status === "success" && (
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  )}
                  <div className="min-w-0">
                    <span className="block truncate">{entry.file.name}</span>
                    {entry.status === "error" && (
                      <span className="block text-xs text-destructive">
                        {entry.errorMessage ?? "Upload failed."}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(entry.id)}
                  aria-label={`Remove ${entry.file.name}`}
                  className="flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Textarea
        id={id}
        aria-invalid={invalid || undefined}
        value={value?.text || ""}
        onChange={(event) => onChange({ ...value, text: event.target.value })}
        placeholder="Describe any specific details or observations not captured above..."
        className="min-h-24 bg-[#E8E7E7]/40"
      />
    </div>
  )
}
