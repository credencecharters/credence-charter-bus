const steps = [
  {
    title: "Tell us the trip",
    body: "Send your group size, dates, and route, online or by phone. It takes about two minutes.",
  },
  {
    title: "Get an itemized quote",
    body: "We match the vehicle to your group and send a clear, written quote.",
  },
  {
    title: "Sign and ride",
    body: "Approve the agreement and you are booked. Our team stays reachable throughout.",
  },
]

function BookingSteps() {
  return (
    <ol>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="grid grid-cols-[3rem_1fr] gap-3 border-t border-input/60 py-7 sm:grid-cols-[4.5rem_1fr]"
        >
          <span
            aria-hidden="true"
            className="font-display text-5xl leading-[0.9] text-primary sm:text-6xl"
          >
            {index + 1}
          </span>
          <div>
            <h3 className="text-2xl leading-tight">{step.title}</h3>
            <p className="mt-2 text-lg text-muted-foreground">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export { BookingSteps }
