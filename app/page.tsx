export default function Home() {
	return (
		<div className="min-h-screen w-screen bg-neutral-50 text-black">
			<div className="w-[95vw] mx-auto flex flex-col">
				<h1 className="text-[16vh] font-extralight Mamenchisa text-blue-400 leading-[20vh] flex items-center justify-center">
					<span className="text-amber-950">Jane</span>
					<span className="h-[2vh] w-[2vh] rounded-full bg-amber-950 mx-[2vw] mt-[5vh]"></span>
					Web Developer
				</h1>

				<div className="flex w-full items-center justify-between mt-[3vh]">
					<p className="text-[1.75vh] text-amber-950">
						Web Design • Web Development
					</p>
					<p className="text-[1.75vh] text-amber-950">
						The Best Web Developer You'll Ever Find
					</p>
				</div>

				<div className="w-full border-0 border-amber-950 border-dotted flex items-center justify-center mt-[3vh]">
					<a
						href="/"
						className="w-full border-y-3 border-amber-950 border-x-3 text-amber-950 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center"
					>
						Github
					</a>
					<a
						href="/"
						className="w-full border-y-3 border-amber-950 border-r-3 text-blue-400 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center"
					>
						LinkedIn
					</a>
					<a
						href="/"
						className="w-full border-y-3 border-blue-950 border-r-3 text-amber-950 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center"
					>
						YouTube
					</a>
					<a
						href="/"
						className="w-full border-y-3 border-amber-950 border-r-3 text-blue-400 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center"
					>
						Instagram
					</a>
				</div>

				{/* What I Did */}
				<section className="flex flex-col">
					<div className="flex items-center justify-between">
						<h1 className="text-[10vh] font-extralight Mamenchisa text-blue-400 leading-[16vh] flex items-center justify-start mt-[3vh]">
							<span className="text-amber-950 mr-[2vw]">What</span> I did
						</h1>
						<p className="w-[15vw] text-[1.75vh] text-amber-950">
							Projects and events I built from idea to execution.
						</p>
					</div>

					<div className="mt-[3vh] flex flex-col gap-[2vh]">
						{[
							{
								name: "Campfire",
								role: "Organizer • Utah",
								desc: "Led and organized a 12-hour beginner-friendly high school game jam. Coordinated outreach, sponsorships, venue planning, and developer experience.",
								year: "2026",
							},
							{
								name: "What The Duck?!",
								role: "Hackathon Winner",
								desc: "Built an experimental product under intense time pressure and won.",
								year: "2025",
							},
						].map((event, i) => (
							<div
								key={i}
								className="border-3 border-dotted border-amber-950 p-[2vw] flex justify-between hover:bg-blue-50 transition-all"
							>
								<div className="w-[70%]">
									<h2 className="text-[5vh] Mamenchisa text-blue-400">
										{event.name}
									</h2>
									<p className="text-[2vh] text-amber-950">{event.role}</p>
									<p className="mt-[1vh] text-[1.8vh] text-amber-950">
										{event.desc}
									</p>
								</div>

								<div className="text-[8vh] Mamenchisa text-amber-950">
									{event.year}
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Where I've Been */}
				<section className="flex flex-col mt-[6vh]">
					<div className="flex items-center justify-between">
						<h1 className="text-[10vh] font-extralight Mamenchisa text-blue-400 leading-[16vh] flex items-center justify-start">
							<span className="text-amber-950 mr-[2vw]">Where</span> I've been
						</h1>
						<p className="w-[15vw] text-[1.75vh] text-amber-950">
							Hackathons, communities, and spaces where I've built and learned.
						</p>
					</div>

					<div className="mt-[3vh] flex flex-col gap-[2vh]">
						{[
							{
								name: "Hack Club",
								location: "Global",
								desc: "Collaborating with student builders and organizing events.",
								year: "2025-26",
							},
							{
								name: "Campfire",
								location: "Salt Lake City",
								desc: "Leading a beginner-first game jam for high school developers.",
								year: "2026",
							},
						].map((place, i) => (
							<div
								key={i}
								className="border-3 border-dotted border-blue-400 p-[2vw] flex justify-between hover:bg-blue-50 transition-all"
							>
								<div className="w-[70%]">
									<h2 className="text-[5vh] Mamenchisa text-amber-950">
										{place.name}
									</h2>
									<p className="text-[2vh] text-blue-400">{place.location}</p>
									<p className="mt-[1vh] text-[1.8vh] text-amber-950">
										{place.desc}
									</p>
								</div>

								<div className="text-[6vh] Mamenchisa text-blue-400">
									{place.year}
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Featured Work */}
				<section className="mt-[8vh]">
					<div className="flex items-end justify-between border-b-3 border-dotted border-amber-950 pb-[2vh]">
						<h1 className="text-[10vh] font-extralight Mamenchisa text-blue-400 leading-[12vh]">
							<span className="text-amber-950 mr-[2vw]">Featured</span> Work
						</h1>
						<p className="w-[18vw] text-[1.75vh] text-amber-950">
							Projects built with intention, speed, and obsessive detail.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-[2vw] mt-[4vh]">
						{[
							{
								title: "Campfire",
								type: "Hackathon Platform",
								desc: "Event registration, schedules, and live updates.",
							},
							{
								title: "What The Duck?!",
								type: "Hackathon Winner",
								desc: "Experimental product focused on interaction design.",
							},
							{
								title: "Checklist",
								type: "Web App",
								desc: "Productivity-focused checklist platform.",
							},
							{
								title: "ExitFlow",
								type: "HR Software",
								desc: "Exit interview workflow management.",
							},
						].map((project, i) => (
							<div
								key={i}
								className="border-3 border-dotted border-amber-950 p-[2vw] hover:bg-blue-50 transition-all duration-500 cursor-pointer min-h-[28vh] flex flex-col justify-between"
							>
								<p className="text-[1.5vh] uppercase tracking-[0.25vw] text-blue-400">
									{project.type}
								</p>

								<h2 className="text-[5vh] leading-[5vh] text-amber-950 Mamenchisa mt-[1vh]">
									{project.title}
								</h2>

								<p className="text-[1.8vh] text-amber-950 mt-[2vh]">
									{project.desc}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* Stack */}
				<section className="mt-[8vh] mb-[8vh]">
					<div className="flex items-center justify-between">
						<h1 className="text-[10vh] font-extralight Mamenchisa text-blue-400 leading-[12vh]">
							<span className="text-amber-950 mr-[2vw]">My</span> Stack
						</h1>
					</div>

					<div className="grid grid-cols-4 gap-[1vw] mt-[3vh]">
						{[
							"Next.js",
							"TypeScript",
							"React",
							"Tailwind",
							"Firebase",
							"Postgres",
							"Prisma",
							"Figma",
						].map((tech) => (
							<div
								key={tech}
								className="border-3 border-dotted border-blue-400 py-[4vh] text-center text-[4vh] Mamenchisa text-amber-950"
							>
								{tech}
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
