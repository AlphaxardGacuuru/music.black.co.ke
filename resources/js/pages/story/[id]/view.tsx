import { X } from "lucide-react"
import { StoryViewer } from "@/components/story/story-viewer"
import { Link } from "@/components/ui/link"
import { Spinner } from "@/components/ui/spinner"
import { Head } from "@/lib/spa"
import { useStories } from "@/queries/feed"
import { useStory } from "@/queries/social"
import { SocialFeatureGate } from "@/components/social/social-feature-gate"

export const isPublic = true

/**
 * Plays the feed's stories full screen starting at this one. A story that
 * isn't in the feed (e.g. a shared link) plays on its own.
 */
function StoryShowPage({ id }: { id: string }) {
	const stories = useStories()
	const inFeed = stories.data?.some((story) => story.id === id)
	const single = useStory(id)

	const list = inFeed ? stories.data : single.data ? [single.data] : undefined
	const failed = !inFeed && single.isError && !stories.isPending

	return (
		<>
			<Head title="Story | Black Music" />

			{list ? (
				<StoryViewer
					stories={list}
					startId={id}
				/>
			) : (
				<div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black text-white">
					<Link
						href="/"
						variant="ghost"
						size="icon"
						aria-label="Close"
						className="absolute right-4 top-4 text-white hover:bg-white/15 hover:text-white">
						<X className="size-6" />
					</Link>
					{failed ? (
						<p className="text-sm text-white/70">
							This story has expired or was deleted.
						</p>
					) : (
						<Spinner />
					)}
				</div>
			)}
		</>
	)
}

export default function StoryShow({ id }: { id: string }) {
	return (
		<SocialFeatureGate feature="stories">
			<StoryShowPage id={id} />
		</SocialFeatureGate>
	)
}
