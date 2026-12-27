import { Film } from "lucide-react"
import { FeedImage } from "@/components/feed/feed-image"
import { Link } from "@/components/ui/link"
import { Skeleton } from "@/components/ui/skeleton"
import { VideoForm } from "@/components/video/video-form"
import { useApp } from "@/contexts/AppContext"
import { Head } from "@/lib/spa"
import { mediaUrl } from "@/lib/media"
import { useVideo } from "@/queries/video"
import { ADMIN_EMAIL } from "@/middleware/auth"

export default function VideoEdit({ id }: { id: string }) {
	const { auth } = useApp()
	const { data: cachedVideo, isFetchedAfterMount, isError } = useVideo(id)
	// The form copies its values once, so it waits for this visit's data
	// rather than starting from a cached copy that may predate the last save.
	const video = isFetchedAfterMount ? cachedVideo : undefined

	const isOwner =
		video &&
		(video.username === auth?.username || auth?.username === "@blackmusic" || auth?.email === ADMIN_EMAIL)

	return (
		<div className="mx-auto w-full max-w-2xl space-y-6">
			<Head title={`Edit ${video?.name ?? "video"} | Black Music`} />

			{!video && !isError && (
				<div className="space-y-4">
					<Skeleton className="h-24 w-full rounded-2xl" />
					<Skeleton className="h-96 w-full rounded-3xl" />
				</div>
			)}

			{!video && isError && (
				<p className="py-12 text-center text-sm text-muted-foreground">
					This video could not be found.
				</p>
			)}

			{video && !isOwner && (
				<p className="py-12 text-center text-sm text-muted-foreground">
					You can only edit your own videos.
				</p>
			)}

			{video && isOwner && (
				<>
					<header className="flex items-center gap-4">
						<Link
							href={`/videos/${video.id}/view`}
							variant="unstyled"
							className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-muted">
							<Film className="absolute inset-0 m-auto size-6 text-muted-foreground/40" />
							<FeedImage
								src={mediaUrl(video.thumbnail)}
								className="relative size-full object-cover"
							/>
						</Link>
						<div className="min-w-0">
							<p className="text-sm text-muted-foreground">Edit video</p>
							<h1 className="truncate text-xl font-bold">{video.name}</h1>
							<p className="truncate text-sm text-muted-foreground">
								{video.username}
								{video.ft && ` ft. ${video.ft}`} ·{" "}
								{video.released}
							</p>
						</div>
					</header>
					<VideoForm
						key={video.id}
						mode="edit"
						video={video}
					/>
				</>
			)}
		</div>
	)
}
