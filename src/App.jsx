export default function App() {
  const faqs = [
    {
      q: "What does Mid County Land Acquisitions do?",
      a: "We help property owners determine whether a lot may carry greater value as a redevelopment site than through a conventional home sale. We evaluate the property, explain the available paths, and when appropriate connect sellers with qualified builders seeking sites in established neighborhoods.",
    },
    {
      q: "Who is this for?",
      a: "Our services are often most relevant for owners of older homes on desirable lots, families handling inherited property, trustees, long-time homeowners considering a move, and anyone who wants to understand whether the land itself may command a premium.",
    },
    {
      q: "How is this different from listing with an agent?",
      a: "A traditional listing typically markets the home to retail buyers. Our process starts by asking a different question: is the property potentially worth more to a builder or redevelopment buyer because of the lot, location, frontage, or surrounding market activity? In some cases, that creates a simpler path with fewer repairs, fewer showings, and a more direct transaction.",
    },
    {
      q: "Do I need to be ready to sell before contacting you?",
      a: "Not at all. Many clients begin with a conversation because they simply want clarity. We provide information first, without pressure, so you can decide what makes sense on your timeline.",
    },
    {
      q: "What options do property owners usually have?",
      a: "Depending on the property and the owner's goals, the main options often include keeping the home, renting it, renovating and listing it traditionally, listing it as-is, or exploring a direct builder or redevelopment sale. We help owners compare those paths clearly.",
    },
    {
      q: "How do your fees work?",
      a: "In many situations we use a builder-paid structure rather than a traditional seller-paid commission model. That can reduce the homeowner's out-of-pocket selling costs and create a cleaner transaction. Exact fee structures depend on the specific property and buyer and are explained clearly before anything moves forward.",
    },
    {
      q: "Do you charge for property consultations?",
      a: "No. We offer complimentary consultations for owners who want a professional opinion on whether redevelopment value may exist.",
    },
    {
      q: "Can you help with inherited or estate properties?",
      a: "Yes. We regularly speak with families, heirs, and trustees who are trying to understand what to do with a property. Our approach is discreet, straightforward, and designed to reduce stress during what can already be a complicated process.",
    },
  ];

  const steps = [
    {
      title: "Private Consultation",
      text: "We begin with a confidential conversation to understand the property, your priorities, and whether you are actively considering a sale or simply gathering information.",
    },
    {
      title: "Site & Market Review",
      text: "We evaluate lot characteristics, neighborhood demand, surrounding redevelopment activity, frontage, depth, and the factors that may create premium land value.",
    },
    {
      title: "Option Comparison",
      text: "We walk through the realistic paths available to you, including holding, listing traditionally, or pursuing a direct builder sale where appropriate.",
    },
    {
      title: "Builder Access",
      text: "If the property appears to be a strong redevelopment candidate, we present it discreetly to qualified builders actively seeking sites in that area.",
    },
  ];

  const credibility = [
    "Complimentary consultations and property reviews",
    "Direct understanding of builder demand in established neighborhoods",
    "Lot-focused evaluation, not just home-focused valuation",
    "Builder-paid structure in many transactions",
    "Potentially fewer repairs, fewer showings, and a more private process",
    "Clear explanation of options with no pressure to move forward",
  ];

  const sellerReasons = [
    {
      title: "Older home, stronger lot value",
      text: "Some properties carry hidden value because the land, frontage, and location are more compelling to a builder than the existing home is to a retail buyer.",
    },
    {
      title: "Avoid repairs and preparation",
      text: "Owners often contact us when they do not want to fund updates, coordinate contractors, stage the home, or repeatedly prepare for showings.",
    },
    {
      title: "Discreet, direct process",
      text: "Some sellers prefer a quieter route rather than publicly testing the market first. We are built for those conversations.",
    },
    {
      title: "Estate or inherited property",
      text: "Families handling inherited homes often want clarity, simplicity, and a practical explanation of what the property may be worth in different sale paths.",
    },
  ];

  const serviceAreas = ["Kirkwood", "Des Peres", "Olivette", "University City", "Frontenac", "Ladue", "Town & Country", "West County"]; 

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-900">
      <section className="relative overflow-hidden border-b border-zinc-200 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_rgba(245,245,244,0.92),_rgba(228,228,231,0.88))]">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-amber-100 blur-3xl" />
          <div className="absolute right-0 top-16 h-80 w-80 rounded-full bg-zinc-200 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-zinc-300/80 bg-white/80 px-4 py-2 text-sm text-zinc-600 shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Mid County Land Acquisitions
              </div>
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-zinc-950 md:text-6xl lg:text-7xl">
                A more strategic way to sell land-positioned property.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 md:text-xl">
                We help homeowners, heirs, and trustees determine whether a property may be worth more as a redevelopment opportunity than through a conventional home sale — with discreet guidance, builder access, and a low-pressure process built around clarity first.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#contact" className="rounded-2xl bg-zinc-950 px-6 py-3 text-center text-sm font-medium text-white shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl">
                  Request a Free Consultation
                </a>
                <a href="#how-it-works" className="rounded-2xl border border-zinc-300 bg-white/90 px-6 py-3 text-center text-sm font-medium text-zinc-700 shadow-sm backdrop-blur transition hover:bg-white">
                  Explore the Process
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.5rem] border border-zinc-200 bg-white/90 p-5 shadow-sm backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Consultation</p>
                  <p className="mt-2 text-base font-medium">Complimentary property review</p>
                </div>
                <div className="rounded-[1.5rem] border border-zinc-200 bg-white/90 p-5 shadow-sm backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Approach</p>
                  <p className="mt-2 text-base font-medium">Discreet and low pressure</p>
                </div>
                <div className="rounded-[1.5rem] border border-zinc-200 bg-white/90 p-5 shadow-sm backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Structure</p>
                  <p className="mt-2 text-base font-medium">Builder-paid in many cases</p>
                </div>
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="rounded-[2rem] border border-zinc-200/80 bg-white/90 p-7 shadow-2xl backdrop-blur md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Premium Land Review</p>
                    <h2 className="mt-2 text-2xl font-semibold text-zinc-950">Could your lot be worth more than the home alone?</h2>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 px-3 py-2 text-xs text-zinc-600">
                    No obligation
                  </div>
                </div>
                <div className="mt-6 grid gap-4">
                  {credibility.map((item) => (
                    <div key={item} className="rounded-2xl bg-zinc-50 p-4 text-sm leading-6 text-zinc-700">
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-[1.5rem] bg-zinc-950 p-5 text-zinc-100">
                  <p className="text-sm leading-7 text-zinc-200">
                    Many owners are surprised to learn that lot size, frontage, location, or nearby redevelopment activity may create value beyond what a traditional home-focused analysis would suggest.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Our Lens</p>
            <h3 className="mt-3 text-2xl font-semibold">Land-first analysis</h3>
            <p className="mt-4 leading-7 text-zinc-600">
              We begin by looking at the lot, neighborhood demand, and builder interest — not just the existing structure.
            </p>
          </div>
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Seller Value</p>
            <h3 className="mt-3 text-2xl font-semibold">Potential commission savings</h3>
            <p className="mt-4 leading-7 text-zinc-600">
              In many transactions, our structure shifts the fee burden away from the homeowner and toward the builder, reducing traditional seller-paid commission costs by roughly 5% to 7% on average.
            </p>
          </div>
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Seller Experience</p>
            <h3 className="mt-3 text-2xl font-semibold">Clear, quiet, efficient</h3>
            <p className="mt-4 leading-7 text-zinc-600">
              The process is designed for owners who want information, privacy, and a straightforward way to evaluate whether a builder-facing sale makes sense.
            </p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">How It Works</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">A refined process centered on clarity before commitment.</h2>
              <p className="mt-5 leading-8 text-zinc-600">
                Our role is not to pressure owners into one path. It is to help determine whether redevelopment value exists, explain the tradeoffs between the available options, and facilitate a direct builder conversation only when that route appears to make sense.
              </p>
              <div className="mt-8 rounded-[1.75rem] bg-stone-100 p-6">
                <p className="text-sm leading-7 text-zinc-600">
                  Typical consultations are useful for long-time homeowners, families handling inherited property, and owners of older homes in neighborhoods where newer custom homes are being built nearby.
                </p>
              </div>
            </div>
            <div className="grid gap-5">
              {steps.map((step, i) => (
                <div key={step.title} className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-6 shadow-sm md:p-7">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-sm font-semibold text-white shadow-lg">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-zinc-600">{step.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Why Owners Reach Out</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">When a direct builder conversation may deserve a closer look.</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {sellerReasons.map((reason) => (
                <div key={reason.title} className="rounded-[1.5rem] bg-zinc-50 p-5">
                  <h3 className="text-lg font-semibold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-950 p-8 text-white shadow-2xl md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Seller Advantage</p>
            <h2 className="mt-3 text-3xl font-semibold">A no-commission seller structure in many cases.</h2>
            <p className="mt-5 leading-8 text-zinc-300">
              Rather than relying on a conventional seller-paid commission model, we often work under a structure where the builder absorbs the fee. For many owners, that can mean a cleaner transaction, greater clarity on net proceeds, and meaningful savings compared with a traditional listing route.
            </p>
            <div className="mt-8 rounded-[1.5rem] bg-white/10 p-6 backdrop-blur-sm">
              <p className="text-sm leading-7 text-zinc-200">
                While every property is different, this approach often reduces traditional commission-related seller costs by approximately 5% to 7% on average.
              </p>
            </div>
            <p className="mt-6 text-xs leading-6 text-zinc-400">
              Exact structures depend on the property, buyer, and transaction details and should be reviewed carefully before proceeding.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-stone-100/70">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Service Area</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Focused on established mid-county and west-county neighborhoods.</h2>
              <p className="mt-5 leading-8 text-zinc-600">
                We work in areas where lot quality, school districts, and redevelopment demand often create premium land value.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {serviceAreas.map((area) => (
                <div key={area} className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 text-center text-base font-medium shadow-sm">
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm md:p-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Who We Help</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">For homeowners, heirs, trustees, and long-time owners evaluating their next move.</h2>
            <p className="mt-5 leading-8 text-zinc-600">
              Some clients contact us because they want to avoid repairs. Others want a second opinion on value before listing. Many simply want a professional conversation about whether the property may be worth more to a builder than the market would assume from the house alone.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-[1.5rem] bg-zinc-50 p-6">
              <h3 className="text-lg font-semibold">Long-time owners</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">Homeowners who have held property for years and want to understand whether the lot itself has become more valuable over time.</p>
            </div>
            <div className="rounded-[1.5rem] bg-zinc-50 p-6">
              <h3 className="text-lg font-semibold">Estate and inherited properties</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">Families and trustees who want a practical, low-stress explanation of what the property may be worth and what realistic paths exist.</p>
            </div>
            <div className="rounded-[1.5rem] bg-zinc-50 p-6">
              <h3 className="text-lg font-semibold">Owners exploring options</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">People who are not necessarily ready to sell, but want informed guidance before they make any decision.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Frequently Asked Questions</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Clear answers for owners evaluating property value and next steps.</h2>
          </div>
          <div className="mt-10 grid gap-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{item.q}</h3>
                <p className="mt-3 leading-7 text-zinc-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="rounded-[2rem] border border-zinc-200 bg-gradient-to-br from-white via-zinc-50 to-stone-100 p-8 shadow-2xl md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Free Consultation</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Find out whether your property may carry premium land value.</h2>
              <p className="mt-5 max-w-2xl leading-8 text-zinc-600">
                We offer complimentary consultations for homeowners, heirs, trustees, and families who want a clear, professional opinion on whether a property may be worth more to a builder than through a standard home sale.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-600">
                <div className="rounded-full border border-zinc-300 bg-white px-4 py-2">No obligation</div>
                <div className="rounded-full border border-zinc-300 bg-white px-4 py-2">Private consultation</div>
                <div className="rounded-full border border-zinc-300 bg-white px-4 py-2">Builder market insight</div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-lg">
              <div className="grid gap-4">
                <input className="rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none ring-0" placeholder="Your name" />
                <input className="rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none ring-0" placeholder="Phone or email" />
                <input className="rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none ring-0" placeholder="Property address" />
                <textarea className="min-h-[130px] rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none ring-0" placeholder="Tell us a little about the property or your situation" />
                <button className="rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5">
                  Request Consultation
                </button>
              </div>
              <p className="mt-4 text-xs leading-6 text-zinc-500">
                This demo form is a placeholder. Replace it with your contact details, lead form provider, or CRM integration before publishing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
