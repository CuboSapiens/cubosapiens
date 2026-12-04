import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="page-container flex items-center justify-center py-20">
      <div className="cg-goldbar-surface max-w-md w-full rounded-3xl p-10 text-center flex flex-col items-center gap-4">
        <span className="font-mono text-7xl font-black text-[#C1FF72] leading-none">
          404
        </span>
        <h1 className="text-2xl font-bold text-white">Page not found</h1>
        <p className="text-sm text-white/65 leading-relaxed">
          The tool, game, or article you are looking for does not exist or may have moved.
        </p>
        <Link href="/" className="mt-2">
          <Button variant="brand" size="lg">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Button>
        </Link>
      </div>
    </div>
  )
}
