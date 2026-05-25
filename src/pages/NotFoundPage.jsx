import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-16">
      <div className="max-w-xl rounded-[2.25rem] border border-white/60 bg-white/78 p-10 text-center shadow-[0_26px_80px_rgba(18,37,41,0.08)] backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#738781]">
          Route not found
        </p>
        <h1 className="mt-4 font-serif-display text-5xl tracking-[-0.04em] text-[#16343d]">
          The page moved outside the current map.
        </h1>
        <p className="mt-5 text-base leading-8 text-[#566a71]">
          The routing structure is active, but this path has not been assigned yet.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-[#173940] px-6 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102a30]"
        >
          Return home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
