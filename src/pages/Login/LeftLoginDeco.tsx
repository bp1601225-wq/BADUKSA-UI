import { GraduationCap } from "lucide-react";

      {/* LEFT PANEL */}
      export function LeftLoginDecoration(){
        return (
     <section className="relative hidden lg:flex lg:w-[52%] flex-col justify-between overflow-hidden bg-[#171717] p-12 text-white xl:p-16">

        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
        <div className="absolute -left-24 -top-24 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-600/10 blur-[120px]" />

        {/* BRAND */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center bg-amber-600">
            <GraduationCap size={25} />
          </div>

          <div>
            <h1 className="text-xl font-black tracking-[0.16em]">
              BADUKSA
            </h1>
            <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400">
              School Management
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-xl py-16">

          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-amber-500" />
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-amber-500">
              Education. Organised.
            </span>
          </div>

          <h2 className="text-5xl font-black leading-[1.12] tracking-tight">
            A better way
            <br />
            to manage
            <br />
            <span className="text-amber-500">
              your school.
            </span>
          </h2>

          <p className="mt-7 max-w-md text-base leading-8 text-gray-400">
            Bring your school's administration, academics,
            students and everyday operations together in
            one organised platform.
          </p>

          {/* IMAGE */}
          <div className="relative mt-12 h-48 overflow-hidden border border-white/10 xl:h-56">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=85"
              alt="Modern educational institution"
              className="h-full w-full object-cover opacity-60"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                Built for schools
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Simplify the way you work.
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="relative z-10 flex items-center justify-between text-xs text-gray-500">
          <span>© {new Date().getFullYear()} BADUKSA</span>
          <span>Empowering better school management.</span>
        </div>
      </section>
        )
      }
 