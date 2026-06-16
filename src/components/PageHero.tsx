interface Props {
  title: string;
  subtitle?: string;
  image?: string;
}

export default function PageHero({ title, subtitle, image }: Props) {
  return (
    <section
      className="relative min-h-[45vh] flex items-center justify-center overflow-hidden"
      style={
        image
          ? { backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }
          : {}
      }
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-plant-900/90 via-plant-800/80 to-plant-700/70" />

      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-plant-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-plant-300/10 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-4 py-24 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-plant-200 max-w-2xl mx-auto animate-fade-in-up delay-200">
            {subtitle}
          </p>
        )}
        <div className="mt-6 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-plant-400 to-plant-300 rounded-full animate-fade-in-up delay-400" />
        </div>
      </div>
    </section>
  );
}
