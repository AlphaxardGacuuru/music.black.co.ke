import { AudioForm } from "@/components/audio/audio-form"
import { GlassCard } from "@/components/ui/glass-card"
import { Link } from "@/components/ui/link"
import { Skeleton } from "@/components/ui/skeleton"
import { useApp } from "@/contexts/AppContext"
import { Head } from "@/lib/spa"
import { useAudio } from "@/queries/audio"

/** Edit a song (music.black's /audio/edit/:id). */
export default function AudioEdit({ id }: { id: string }) {
	const { auth } = useApp()
	const { data: cachedAudio, isFetchedAfterMount, isError } = useAudio(id)
	// The form copies its values once, so it waits for this visit's data
	// rather than starting from a cached copy that may predate the last save.
	const audio = isFetchedAfterMount ? cachedAudio : undefined

	return (
		<div className="py-2 md:py-4">
			<Head title={`Edit ${audio?.name ?? "audio"} | Black Music`} />
			{!audio && !isError && (
				<GlassCard className="mx-auto w-full max-w-2xl space-y-4 p-5 md:p-8">
					<Skeleton className="h-8 w-1/2" />
					<Skeleton className="h-14 w-full" />
					<Skeleton className="h-14 w-full" />
					<Skeleton className="h-14 w-full" />
				</GlassCard>
			)}
			{(isError || (audio && audio.username !== auth?.username)) && (
				<GlassCard className="mx-auto w-full max-w-md p-8 text-center">
					<p className="font-semibold">You can only edit your own songs.</p>
					<Link
						href="/audios"
						variant="outline"
						className="mt-4">
						Back to studio
					</Link>
				</GlassCard>
			)}
			{audio && audio.username === auth?.username && (
				<AudioForm
					key={audio.id}
					audio={audio}
				/>
			)}
		</div>
	)
}
