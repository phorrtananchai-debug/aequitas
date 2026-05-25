import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-16">
      <div className="surface-card max-w-xl p-8 text-center sm:p-10">
        <p className="type-eyebrow">Route not found</p>
        <h1 className="type-section mt-4">The page moved outside the current map.</h1>
        <p className="type-body mt-5">
          The routing structure is active, but this path has not been assigned yet.
        </p>
        <Link to="/" className="btn-base btn-primary mt-8 inline-flex">
          Return home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
