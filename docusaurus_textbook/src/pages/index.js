import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import clsx from 'clsx';

export default function Home() {
  return (
    <Layout
      title="Futuristic Physical AI & Humanoid Robotics"
      description="Advanced textbook for next-gen robotics, AI, and humanoid development with futuristic design."
    >
      {/* HERO SECTION WITH ROBOTIC BACKGROUND */}
      <header className="hero hero--primary text--center">
        <div className="container">
          <h1 className="hero__title futuristic-title" style={{ color: '#ffffff', textShadow: '0 0 5px rgba(100, 180, 255, 0.5), 0 0 10px rgba(100, 180, 255, 0.3), 0 0 20px rgba(100, 180, 255, 0.2)' }}>
            Physical AI & Humanoid Robotics
          </h1>
          <p className="hero__subtitle" style={{ color: '#B3C8F3', maxWidth: "800px", margin: "0 auto 2rem" }}>
            Master the future of robotics: humanoid systems, VLA architectures, ROS 2, digital twins,
            and AI-driven embodied intelligence with our cutting-edge curriculum.
          </p>
          <div className="margin-vert--md">
            <Link
              className="button button--primary button--lg button-futuristic"
              to="/docs/introduction/intro"
            >
              🚀 Enter the Future →
            </Link>
          </div>
        </div>
      </header>

      {/* FUTURISTIC FEATURES SECTION */}
      <section className="text--center padding-vert--lg" style={{ background: 'rgba(18, 28, 50, 0.3)' }}>
        <div className="container">
          <h2 className="futuristic-title" style={{ marginBottom: "2rem" }}>
            Next-Gen Robotics Curriculum
          </h2>

          <div className="row">
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🤖</div>
                <h3 className="neon-text-primary">Humanoid Systems</h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6" }}>
                  Design, build, and program humanoid robots with advanced locomotion,
                  balance control, and AI-driven behavior systems.
                </p>
              </div>
            </div>

            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🧠</div>
                <h3 className="neon-text-accent">VLA Architectures</h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6" }}>
                  Master Vision-Language-Action models powering the latest generation
                  of autonomous robotic systems and embodied AI.
                </p>
              </div>
            </div>

            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🌐</div>
                <h3 className="neon-text-secondary">Digital Twins</h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6" }}>
                  Create realistic simulation environments for training, testing,
                  and deploying robotic systems safely and efficiently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULE CARDS WITH GLASSMORPHISM */}
      <section className="text--center padding-vert--lg" style={{ background: '#f9fafc' }}>
        <div className="container">
          <h2 className="futuristic-title" style={{ marginBottom: "2rem" }}>
            Explore Learning Modules
          </h2>

          <div className="row">
            {/* MODULE 1 */}
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <h3 className="neon-text-primary" style={{ fontSize: "1.25rem", marginBottom: "1rem", color: '#88ccff', textShadow: '0 0 5px rgba(136, 204, 255, 0.7), 0 0 10px rgba(136, 204, 255, 0.5), 0 0 20px rgba(136, 204, 255, 0.3)' }}>
                  Module 1: ROS 2 Foundations
                </h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  Master ROS 2 — the backbone of modern robotics. Build nodes, topics,
                  services, actions, and real-world robot workflows with advanced debugging.
                </p>
                <Link className="button button--primary button-futuristic" to="/docs/ros2-foundations/module-1-ros2">
                  Launch Module →
                </Link>
              </div>
            </div>

            {/* MODULE 2 */}
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <h3 className="neon-text-accent" style={{ fontSize: "1.25rem", marginBottom: "1rem", color: '#b388ff', textShadow: '0 0 5px rgba(179, 136, 255, 0.7), 0 0 10px rgba(179, 136, 255, 0.5), 0 0 20px rgba(179, 136, 255, 0.3)' }}>
                  Module 2: Simulation & Digital Twins
                </h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  Expert-level simulation using Gazebo, Unity Robotics, Isaac Sim,
                  and custom digital twin environments for safe robot development.
                </p>
                <Link className="button button--primary button-futuristic" to="/docs/simulation/module-2-simulation">
                  Launch Module →
                </Link>
              </div>
            </div>

            {/* MODULE 3 */}
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <h3 className="neon-text-secondary" style={{ fontSize: "1.25rem", marginBottom: "1rem", color: '#88f5f5', textShadow: '0 0 5px rgba(136, 245, 245, 0.7), 0 0 10px rgba(136, 245, 245, 0.5), 0 0 20px rgba(136, 245, 245, 0.3)' }}>
                  Module 3: Hardware Foundations
                </h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  Deep dive into motors, actuators, torque control, IMUs, sensors,
                  microcontrollers, and embedded systems for real humanoid robots.
                </p>
                <Link className="button button--primary button-futuristic" to="/docs/hardware-basics/module-3-hardware">
                  Launch Module →
                </Link>
              </div>
            </div>

            {/* MODULE 4 */}
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <h3 className="neon-text-primary" style={{ fontSize: "1.25rem", marginBottom: "1rem", color: '#88ccff', textShadow: '0 0 5px rgba(136, 204, 255, 0.7), 0 0 10px rgba(136, 204, 255, 0.5), 0 0 20px rgba(136, 204, 255, 0.3)' }}>
                  Module 4: VLA — Vision, Language, Action
                </h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  Advanced robotics architecture: perception models, LLM-driven command
                  systems, action planners, and fully autonomous embodied AI agents.
                </p>
                <Link className="button button--primary button-futuristic" to="/docs/vla-systems/module-4-vla-foundations">
                  Launch Module →
                </Link>
              </div>
            </div>

            {/* MODULE 5 */}
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <h3 className="neon-text-accent" style={{ fontSize: "1.25rem", marginBottom: "1rem", color: '#b388ff', textShadow: '0 0 5px rgba(179, 136, 255, 0.7), 0 0 10px rgba(179, 136, 255, 0.5), 0 0 20px rgba(179, 136, 255, 0.3)' }}>
                  Module 5: Advanced AI & Motion Control
                </h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  Reinforcement learning, motion planning, Model Predictive Control (MPC),
                  trajectory optimization, and intelligent robot movement algorithms.
                </p>
                <Link className="button button--primary button-futuristic" to="/docs/advanced-ai-control/module-5-advanced-ai">
                  Launch Module →
                </Link>
              </div>
            </div>

            {/* MODULE 6 */}
            <div className="col col--4 padding--sm">
              <div className="card-glass padding--lg" style={{ background: 'rgba(30, 40, 70, 0.25)', backdropFilter: 'blur(12px)', border: '1px solid rgba(100, 120, 180, 0.2)' }}>
                <h3 className="neon-text-secondary" style={{ fontSize: "1.25rem", marginBottom: "1rem", color: '#88f5f5', textShadow: '0 0 5px rgba(136, 245, 245, 0.7), 0 0 10px rgba(136, 245, 245, 0.5), 0 0 20px rgba(136, 245, 245, 0.3)' }}>
                  Module 6: Designing Humanoid Robots
                </h3>
                <p style={{ color: "#cbd5f0", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  End-to-end humanoid creation: mechanical design, kinematics, actuators,
                  morphologies, energy systems, and AI-driven locomotion.
                </p>
                <Link className="button button--primary button-futuristic" to="/docs/humanoid-design/module-6-humanoid-design">
                  Launch Module →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FUTURISTIC CTA SECTION */}
      <section className="hero hero--primary text--center">
        <div className="container">
          <h2 className="hero__title futuristic-title" style={{ fontSize: "2rem", color: '#ffffff', textShadow: '0 0 5px rgba(100, 180, 255, 0.5), 0 0 10px rgba(100, 180, 255, 0.3), 0 0 20px rgba(100, 180, 255, 0.2)' }}>
            Ready to Shape the Future?
          </h2>
          <p className="hero__subtitle" style={{ color: '#B3C8F3', margin: "1rem auto 2rem", maxWidth: "600px" }}>
            Join thousands of engineers, researchers, and innovators mastering the
            next generation of robotics and AI systems. The era of physical AI is here.
          </p>

          <div className="button-group" style={{ gap: "1rem" }}>
            <Link
              className="button button--primary button--lg button-futuristic"
              to="/docs/introduction/intro"
            >
              Start Learning →
            </Link>
            <Link
              className="button button--secondary button--lg button-futuristic"
              style={{ background: "transparent", border: "1px solid rgba(136, 204, 255, 0.5)" }}
              to="/docs/intro"
            >
              Technical Setup
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}