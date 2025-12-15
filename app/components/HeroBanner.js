// components/HeroBanner.js
export default function HeroBanner({ title, subtitle, bgImage }) {
    return (
        <section
            className="w-full h-[520px] flex items-center justify-center bg-cover bg-center"
            style={{
                backgroundImage: bgImage ? `url(${bgImage})` : undefined,
                backgroundColor: !bgImage ? "#0ea5a4" : undefined,
            }}
        >
            <div className="bg-black/40 p-6 rounded-xl text-center max-w-3xl">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
                    {title || "Placeholder Title"}
                </h1>
                <p className="text-lg md:text-xl text-white/90">{subtitle}</p>
            </div>
        </section>
    );
}
