export default function ExpertiaLandingPage() {
  const features = [
    {
      title: "Verified Expert Network",
      desc: "Menghadirkan akademisi, praktisi, dan profesional dalam satu ekosistem kepakaran yang modern dan kredibel.",
      icon: "✦",
    },
    {
      title: "Knowledge Into Action",
      desc: "Bukan sekadar menampilkan keahlian, tetapi mengarahkan pengetahuan menjadi solusi, kolaborasi, dan dampak nyata.",
      icon: "↗",
    },
    {
      title: "Cross-Sector Collaboration",
      desc: "Menghubungkan dunia akademik, institusi, industri, dan komunitas dalam ruang kolaborasi yang lebih relevan.",
      icon: "◎",
    },
  ];

  const pillars = [
    {
      title: "Untuk Pakar",
      desc: "Ruang bagi para ahli untuk memperluas pengaruh, membangun kredibilitas, dan menghadirkan kontribusi nyata.",
    },
    {
      title: "Untuk Institusi",
      desc: "Memudahkan institusi menemukan kepakaran yang sesuai untuk pengembangan program, riset, dan penguatan kapasitas.",
    },
    {
      title: "Untuk Industri",
      desc: "Menjembatani kebutuhan sektor riil dengan para pakar yang tepat untuk menjawab tantangan dan peluang inovasi.",
    },
  ];

  const highlights = [
    "Academic Experts",
    "Industry Practitioners",
    "Collaborative Ecosystem",
    "Impact-Oriented Platform",
  ];

  const points = [
    "Mendorong kepakaran menjadi lebih terlihat, terhubung, dan relevan dengan kebutuhan nyata.",
    "Membuka ruang kolaborasi yang lebih cepat antara pakar, institusi, dan industri.",
    "Membangun ekosistem modern yang tidak berhenti pada pengetahuan, tetapi bergerak menuju dampak.",
    "Menjadi wajah baru platform kepakaran Indonesia yang lebih dinamis, kredibel, dan visioner.",
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#070711] text-white">
      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-[#1BD6FF]/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[10%] h-[420px] w-[420px] rounded-full bg-[#E80EB5]/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[30%] h-[360px] w-[360px] rounded-full bg-[#FF7950]/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070711]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center">
						<img
							src="/LOGO-EXPERTIA-005.png"
							alt="Expertia Logo"
							className="h-10 w-auto object-contain"
						/>
					</div>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#about" className="text-sm text-white/70 transition hover:text-white">
              Tentang
            </a>
            <a href="#features" className="text-sm text-white/70 transition hover:text-white">
              Keunggulan
            </a>
            <a href="#ecosystem" className="text-sm text-white/70 transition hover:text-white">
              Ekosistem
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-2 lg:px-8 lg:py-14">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1BD6FF]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E80EB5]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF7950]" />
              <span className="text-sm text-white/75">Pre-launch identity page</span>
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Dari Kepakaran Menuju{" "}
              <span className="bg-gradient-to-r from-[#1BD6FF] via-[#E80EB5] to-[#FF7950] bg-clip-text text-transparent">
                Dampak Nyata
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
              Tempat para pakar mengubah keahlian menjadi dampak nyata bagi Indonesia.
            </p>

            <p className="mt-3 max-w-2xl text-base leading-7 text-white/50">
              A platform where verified experts transform knowledge into real impact for Indonesia.
            </p>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/70">
              <span className="font-semibold text-white">EXPERTIA</span> adalah platform berbasis
              kepakaran yang menghubungkan akademisi, praktisi, dan industri untuk mengubah
              pengetahuan menjadi dampak nyata bagi Indonesia.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-[#1BD6FF]/10 via-[#E80EB5]/10 to-[#FF7950]/10 p-5 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1BD6FF]">
                Coming Soon
              </p>
              <p className="mt-2 text-sm leading-7 text-white/75">
                Launching platform akan diumumkan pada waktu yang tepat. Saat ini EXPERTIA hadir
                sebagai representasi awal dari ekosistem kepakaran yang sedang disiapkan.
              </p>
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="w-full rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-2xl">
              <div className="rounded-[28px] border border-white/10 bg-[#0E0E1A] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-white/40">Expertia Identity</p>
                    <h2 className="mt-2 text-2xl font-bold">Startup-ready Expert Platform</h2>
                  </div>
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#1BD6FF]" />
                    <span className="h-3 w-3 rounded-full bg-[#E80EB5]" />
                    <span className="h-3 w-3 rounded-full bg-[#FF7950]" />
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1BD6FF]/15 to-transparent p-5">
                    <p className="text-sm text-white/50">Positioning</p>
                    <p className="mt-2 text-xl font-bold text-white">Knowledge Platform</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#E80EB5]/15 to-transparent p-5">
                    <p className="text-sm text-white/50">Direction</p>
                    <p className="mt-2 text-xl font-bold text-white">Impact Driven</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#FF7950]/15 to-transparent p-5">
                    <p className="text-sm text-white/50">Audience</p>
                    <p className="mt-2 text-xl font-bold text-white">Experts • Institutions • Industry</p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-5">
                    <p className="text-sm text-white/50">Status</p>
                    <p className="mt-2 text-xl font-bold text-white">Pre-Launch Phase</p>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm font-medium text-white/60">Core Promise</p>
                  <p className="mt-3 text-sm leading-7 text-white/75">
                    Membuka ruang bagi para pakar untuk berkontribusi lebih luas, sekaligus membantu
                    institusi dan industri menemukan kepakaran yang relevan, terpercaya, dan berdampak.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1BD6FF]">
                Tentang Expertia
              </p>
              <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ekosistem kepakaran yang dirancang untuk bergerak dari wawasan menuju aksi.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
                Expertia hadir untuk menjembatani potensi besar para pakar Indonesia dengan kebutuhan
                nyata di lapangan. Melalui platform ini, kepakaran tidak hanya diakui, tetapi
                diaktivasi menjadi kolaborasi, pembelajaran, inovasi, dan solusi.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/55">
                Dari penguatan kapasitas SDM, riset terapan, konsultasi, hingga pengembangan solusi
                lintas sektor, Expertia membangun ruang pertemuan yang lebih modern antara pengetahuan
                dan kebutuhan bangsa.
              </p>
            </div>

            <div className="grid gap-5">
              {features.map((item, index) => (
                <div
                  key={item.title}
                  className="group rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${
                        index === 0
                          ? "bg-[#1BD6FF]/15 text-[#1BD6FF]"
                          : index === 1
                          ? "bg-[#E80EB5]/15 text-[#E80EB5]"
                          : "bg-[#FF7950]/15 text-[#FF7950]"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/60">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section id="ecosystem" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E80EB5]">
              Ekosistem
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Dibangun untuk pakar, institusi, dan industri.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/60">
              Satu platform, tiga kekuatan utama, dan peluang kolaborasi yang saling menguatkan.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-[30px] border border-white/10 bg-[#0C0C18]/90 p-7 shadow-xl"
              >
                <div
                  className={`mb-5 h-1.5 w-16 rounded-full ${
                    index === 0
                      ? "bg-[#1BD6FF]"
                      : index === 1
                      ? "bg-[#E80EB5]"
                      : "bg-[#FF7950]"
                  }`}
                />
                <h3 className="text-2xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-8 text-white/60">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Now */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#1BD6FF]/12 via-[#E80EB5]/10 to-[#FF7950]/10 p-8 backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF7950]">
              Why It Matters
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Indonesia membutuhkan lebih banyak koneksi antara keahlian dan aksi.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Banyak kepakaran hebat tersimpan di kampus, lembaga, dan dunia profesional. Di sisi
              lain, banyak kebutuhan nyata menunggu solusi yang tepat. Expertia hadir untuk
              mempertemukan keduanya secara lebih terstruktur, relevan, dan berdampak.
            </p>
          </div>

          <div className="space-y-5">
            {points.map((point, index) => (
              <div
                key={point}
                className="flex gap-4 rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
              >
                <div
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    index === 0
                      ? "bg-[#1BD6FF]/15 text-[#1BD6FF]"
                      : index === 1
                      ? "bg-[#E80EB5]/15 text-[#E80EB5]"
                      : index === 2
                      ? "bg-[#FF7950]/15 text-[#FF7950]"
                      : "bg-white/10 text-white"
                  }`}
                >
                  {index + 1}
                </div>
                <p className="text-sm leading-7 text-white/70">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="pb-24 pt-6">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-r from-[#1BD6FF]/12 via-[#E80EB5]/12 to-[#FF7950]/12 p-10 text-center shadow-2xl backdrop-blur-2xl sm:p-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]" />
            <div className="relative">
              <img
								src="/LOGO-EXPERTIA-005-COPY.png"
								alt="Expertia Logo"
								className="mx-auto h-12 w-auto object-contain"
							/>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                Dari Kepakaran Menuju Dampak Nyata
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/70">
                Platform berbasis kepakaran yang menghubungkan akademisi, praktisi, dan industri
                untuk mengubah pengetahuan menjadi dampak nyata bagi Indonesia.
              </p>

              <div className="mt-8 flex justify-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#1BD6FF]" />
                <span className="h-3 w-3 rounded-full bg-[#E80EB5]" />
                <span className="h-3 w-3 rounded-full bg-[#FF7950]" />
              </div>

              <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/70">
                Informasi peluncuran akan diumumkan kemudian.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}