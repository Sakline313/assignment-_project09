import React from "react";

const Home = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* 🔹 Hero Section */}
      <section className="h-[80vh] bg-[url('https://i.ibb.co/kcmtTxP/gym-bg.jpg')] bg-cover bg-center flex items-center justify-center text-center">
        <div className="bg-black/60 p-8 rounded-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Transform Your Body & Mind
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Join our gym today and start your fitness journey with the best trainers.
          </p>
          <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg text-white font-semibold transition">
            Join Now
          </button>
        </div>
      </section>

      {/* 🔹 Our Facilities */}
      <section className="py-16 px-4 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-10 text-red-600">Our Facilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Modern Equipment", img: "https://i.ibb.co/hVxBLfP/equipment.jpg" },
            { title: "Personal Trainers", img: "https://i.ibb.co/dGcS3T8/trainer.jpg" },
            { title: "Yoga & Cardio Zone", img: "https://i.ibb.co/nbqmR8b/yoga.jpg" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-md hover:shadow-xl rounded-2xl overflow-hidden transition"
            >
              <img src={item.img} alt={item.title} className="h-48 w-full object-cover" />
              <h3 className="text-xl font-semibold my-4">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 Our Courses */}
      <section className="py-16 bg-gray-100 text-center px-4 md:px-20">
        <h2 className="text-3xl font-bold mb-10 text-red-600">Our Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Weight Training", desc: "Build muscle with proper guidance." },
            { title: "Zumba Fitness", desc: "Dance your way to a fit lifestyle!" },
            { title: "Cardio Burn", desc: "Burn fat and increase stamina." },
          ].map((course, i) => (
            <div key={i} className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">{course.title}</h3>
              <p className="text-gray-600">{course.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 Trainers Section */}
      <section className="py-16 px-4 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-10 text-red-600">Our Trainers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "John Smith", role: "Fitness Coach", img: "https://i.ibb.co/6Y4zkgv/trainer1.jpg" },
            { name: "Emily Johnson", role: "Yoga Instructor", img: "https://i.ibb.co/34R8vHb/trainer2.jpg" },
            { name: "David Lee", role: "Bodybuilding Expert", img: "https://i.ibb.co/MR6ZXvC/trainer3.jpg" },
          ].map((trainer, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <img src={trainer.img} alt={trainer.name} className="h-56 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold">{trainer.name}</h3>
                <p className="text-gray-600">{trainer.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 Testimonials */}
      <section className="py-16 bg-gray-100 text-center px-4 md:px-20">
        <h2 className="text-3xl font-bold mb-10 text-red-600">What Our Members Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Sophia Rahman",
              text: "This gym changed my life! The trainers are amazing and the environment is great.",
            },
            {
              name: "Hasan Ali",
              text: "Best equipment and a friendly atmosphere. Highly recommended!",
            },
            {
              name: "Nadia Akter",
              text: "I love the Zumba sessions. They are super fun and effective!",
            },
          ].map((review, i) => (
            <div key={i} className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
              <p className="italic text-gray-600 mb-4">“{review.text}”</p>
              <h4 className="font-bold text-red-600">{review.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 Footer */}
      <footer className="bg-black text-white py-8 text-center">
        <p>© {new Date().getFullYear()} PowerGym | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Home;
