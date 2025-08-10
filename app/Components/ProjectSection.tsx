"use client";
import React from "react";

const About = () => {
  return (
    <section id="about">
      <div className="bg-gray-900 flex flex-col md:flex-row p-8 md:p-16 items-center md:items-start">
        {/* Left Section */}
        <div className="w-full md:w-5/12 mb-8 md:mb-0 md:mr-8">
          <h1 className="text-amber-50 text-4xl md:text-5xl lg:text-6xl font-light">
            About Me
          </h1>

          <p className="my-8 text-amber-50 font-light text-lg leading-relaxed">
            A passionate frontend developer from India. <br />
            🌱 I&#39;m currently learning Python!
          </p>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-6/12 md:pt-16">
          <p className="text-gray-300 text-lg leading-relaxed">
            As a first-year BCA student at Calicut University with a background in design,
            I bring a keen eye for detail and aesthetics to every project,
            ensuring that the interfaces I develop are not only visually appealing 
            but also accessible and optimized for performance.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mt-6 md:mt-10">
            With a background in design, I bring a keen eye for detail and
            aesthetics to every project, ensuring that the interfaces I develop
            are not only visually appealing but also accessible and optimized
            for performance.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mt-6 md:mt-10">
            I thrive on solving complex challenges through clean and efficient code,
            and I’m always eager to explore emerging technologies and collaborate on 
            innovative, impactful projects.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mt-6 md:mt-10">
            Whether it’s creating seamless user experiences, building full-stack applications
            with Next.js, or optimizing frontend performance, I aim to deliver solutions
            that truly make a difference.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
