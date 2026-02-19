import { serviceCategories } from "../lib/services-data"

export function RealEstateServices() {
	// Get real estate services from centralized data
	const realEstateServices = serviceCategories.find(
		(cat) => cat.key === "real-estate"
	)?.services || [];

	return (
		<section id="real-estate" className="bg-background py-20 lg:py-28">
			<div className="mx-auto max-w-7xl px-4 lg:px-8">
				<div className="text-left">
					<span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
						Real Estate Marketing
					</span>
					<h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance">
						Real Estate Marketing
					</h2>
					<p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
						Comprehensive land marketing, documentation, and government approval support under one roof.
					</p>
				</div>

				<div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{realEstateServices.map((service) => {
						const Icon = service.icon;
						return (
							<div
								key={service.name}
								className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-secondary/50"
							>
								<div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
								<div className="relative">
									<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
										<Icon className="h-6 w-6" />
									</div>
									<h4 className="mb-2 font-heading text-lg font-semibold text-card-foreground">
										{service.name}
									</h4>
									<p className="mb-4 text-sm leading-relaxed text-muted-foreground">
										{service.shortDescription}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}


