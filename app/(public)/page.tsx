// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div>Tiny missions. Big office mischief.</div>
        <p>
          Welcome to Pocket Heist — your headquarters for tiny acts of office mischief.
          Plan capers, recruit accomplices, and watch the clock tick down on every job.
          Whether you&apos;re swiping the last donut or staging an elaborate stapler
          relocation, every heist starts here.
        </p>
      </div>
    </div>
  )
}
