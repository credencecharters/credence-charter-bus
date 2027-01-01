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
    <ol className="grid gap-x-10 gap-y-9 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="border-t-2 border-primary pt-6">
          <span
            aria-hidden="true"
            className="font-heading text-5xl leading-none text-primary lg:text-6xl"
          >
            {index + 1}
          </span>
          <h3 className="mt-5 text-xl leading-tight lg:text-2xl">
            {step.title}
          </h3>
          <p className="mt-2.5 text-muted-foreground">{step.body}</p>
        </li>
      ))}
    </ol>
  )
}

export { BookingSteps }
