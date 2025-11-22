import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Sarah Chen",
      role: "Avid Reader",
      text: "The most beautiful library interface I've ever used. Finding free classics has never been this enjoyable.",
      avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Marcus Rodriguez",
      role: "Student",
      text: "Incredible resource for my studies. The instant access to reference materials is a game changer.",
      avatar: "https://i.pravatar.cc/150?u=marcus"
    },
    {
      name: "Emma Wilson",
      role: "Book Club Host",
      text: "I love the curated collections. It makes choosing our next monthly read so much easier.",
      avatar: "https://i.pravatar.cc/150?u=emma"
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-16">Reader Stories</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="glass p-8 rounded-3xl relative mt-8">
              <div className="absolute -top-8 left-8">
                <img 
                  src={review.avatar} 
                  alt={review.name}
                  className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                />
              </div>
              <div className="mt-8">
                <p className="text-slate-600 italic mb-6">"{review.text}"</p>
                <div>
                  <h4 className="font-bold text-slate-800">{review.name}</h4>
                  <p className="text-sm text-blue-600">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
