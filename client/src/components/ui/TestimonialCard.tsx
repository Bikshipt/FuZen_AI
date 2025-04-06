interface Testimonial {
  id: string;
  quote: string;
  author: string;
  position: string;
  company: string;
  avatarSrc: string;
  borderColor: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-dark p-8 rounded-2xl border border-slate-700 text-center mx-4">
      <div className={`w-20 h-20 rounded-full mx-auto mb-6 overflow-hidden border-4 ${testimonial.borderColor}`}>
        <img 
          src={testimonial.avatarSrc}
          alt={testimonial.author}
          className="w-full h-full object-cover"
          width="80"
          height="80"
        />
      </div>
      <blockquote className="text-slate-300 italic mb-6">
        "{testimonial.quote}"
      </blockquote>
      <p className="font-bold text-white">{testimonial.author}</p>
      <p className="text-sm text-slate-400">{testimonial.position}, {testimonial.company}</p>
    </div>
  );
}
