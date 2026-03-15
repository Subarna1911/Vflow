import React from "react";
import Container from "../components/Container";
import period from '../assets/about.png'
import MiniButton from '../components/MiniButton';

export default function About() {
  return (
    <div className="py-8 md:py-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Row 1 - text left, image right */}
          <div className="space-y-6">
            <MiniButton className="bg-surface-bg text-secondary-light">women healthcare</MiniButton>
            <h2 className="md:text-5xl text-3xl font-bold">With V-Flow You Can</h2>
            <p className="text-lg">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur
              molestias, provident ex nostrum pariatur beatae necessitatibus
              iure praesentium aperiam dolorem natus animi rerum quos
            </p>
          </div>
          <div className="flex items-center justify-center">
            <img src={period} alt="aboutPeriod" className="w-full h-80 object-contain" />
          </div>

          {/* Row 2 - image left, text right */}
          <div className="flex items-center justify-center">
            <img src={period} alt="aboutPeriod" className="w-full h-80 object-contain" />
          </div>
          <div className="space-y-6">
            <MiniButton className="bg-surface-bg text-secondary-light">women healthcare</MiniButton>
            <h2 className="md:text-5xl text-3xl font-bold">With V-Flow You Can</h2>
            <p className="text-lg">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur
              molestias, provident ex nostrum pariatur beatae necessitatibus
              iure praesentium aperiam dolorem natus animi rerum quos
              perspiciatis optio incidunt, minima libero aliquid.
            </p>
          </div>

        </div>
      </Container>
    </div>
  );
}