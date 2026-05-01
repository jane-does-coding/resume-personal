import Image from "next/image";

export default function Home() {
	return (
		<div className="h-screen w-screen bg-neutral-50 text-black">
			<div className="w-[95vw] mx-auto border-x-none flex flex-col">
				<h1 className="text-[16vh] font-extralight Mamenchisa text-blue-400 leading-[20vh] flex items-center justify-center">
					<span className="text-amber-950">Jane</span>
					<span className="h-[2vh] w-[2vh] rounded-full bg-amber-950 mx-[2vw] mt-[5vh]"></span>{" "}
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
				<div className="bg-neutral-300 w-full h-[40vh] mt-[2vh]"></div>
				<div className="w-full border-0 border-amber-950 border-dotted flex items-center justify-center mt-[3vh] ">
					<p className="w-full border-y-3 border-amber-950 border-x-3 text-amber-950 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center">
						Github
					</p>
					<p className="w-full border-y-3 border-amber-950 border-r-3 text-blue-400 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center">
						Linkein
					</p>
					<p className="w-full border-y-3 border-blue-950 border-r-3 text-amber-950 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center">
						Youtube
					</p>
					<p className="w-full border-y-3 border-amber-950 border-r-3 text-blue-400 Mamenchisa text-[6vh] leading-[6vh] border-dotted py-[3vh] flex items-center justify-center">
						Instagram
					</p>
				</div>
				<section className="flex flex-col">
					<div className="flex items-center justify-between">
						<h1 className="text-[10vh] font-extralight Mamenchisa text-blue-400 leading-[16vh] flex items-center justify-start mt-[3vh]">
							<span className="text-amber-950 mr-[2vw]">What</span> I did
						</h1>
						<p className="w-[15vw] text-[1.75vh] text-amber-950">
							Lorem ipsum dolor sit amet consectetur adipisicing elit, Ipsa.
						</p>
					</div>
				</section>
			</div>
		</div>
	);
}
