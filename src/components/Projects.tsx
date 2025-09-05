import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
      github: '#',
      code: `// E-Commerce Core
const ShoppingCart = {
  addItem: (product) => {
    cart.items.push(product);
    updateTotal();
  },
  checkout: async () => {
    const payment = await stripe.createPayment({
      amount: cart.total,
      currency: 'usd'
    });
    return processOrder(payment);
  }
};`
    },
    {
      title: 'FinTech Mobile App',
      category: 'App Development', 
      description: 'Secure financial application with real-time transactions, budgeting tools, and investment tracking.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
      tech: ['React Native', 'Firebase', 'Redux', 'Plaid API'],
      link: '#',
      github: '#',
      code: `// FinTech Security
const SecureTransaction = {
  encrypt: (data) => {
    return AES.encrypt(data, secretKey);
  },
  validateTransaction: async (txn) => {
    const isValid = await blockchain.verify(txn);
    return isValid && txn.amount > 0;
  }
};`
    },
    {
      title: 'AI Data Analytics Tool',
      category: 'Python Development',
      description: 'Machine learning-powered analytics platform for business intelligence and predictive modeling.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tech: ['Python', 'TensorFlow', 'FastAPI', 'PostgreSQL'],
      link: '#',
      github: '#',
      code: `# AI Analytics Engine
import tensorflow as tf
import pandas as pd

class PredictiveModel:
    def __init__(self):
        self.model = tf.keras.Sequential([
            tf.keras.layers.Dense(128, activation='relu'),
            tf.keras.layers.Dense(64, activation='relu'),
            tf.keras.layers.Dense(1, activation='sigmoid')
        ])
    
    def predict(self, data):
        return self.model.predict(data)`
    },
    {
      title: 'Healthcare Management System',
      category: 'Web Development',
      description: 'Comprehensive healthcare platform with patient records, appointment scheduling, and telemedicine features.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&q=80',
      tech: ['Vue.js', 'Express.js', 'MySQL', 'Socket.io'],
      link: '#',
      github: '#',
      code: `// Healthcare API
const PatientRecord = {
  create: async (data) => {
    const encrypted = encrypt(data);
    return await db.patients.create({
      ...encrypted,
      created_at: new Date(),
      hipaa_compliant: true
    });
  },
  schedule: (patientId, doctorId, date) => {
    return appointments.book(patientId, doctorId, date);
  }
};`
    },
    {
      title: 'Learning Management System',
      category: 'Python Tutoring',
      description: 'Interactive platform for Python education with code challenges, progress tracking, and mentorship.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      tech: ['Django', 'Python', 'PostgreSQL', 'Redis'],
      link: '#',
      github: '#',
      code: `# Learning Management System
from django.db import models

class Course(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    difficulty = models.CharField(max_length=20)
    
    def get_progress(self, student):
        completed = self.lessons.filter(
            completions__student=student
        ).count()
        return (completed / self.lessons.count()) * 100`
    },
    {
      title: 'Smart IoT Dashboard',
      category: 'App Development',
      description: 'Real-time IoT monitoring application with device control, data visualization, and alert systems.',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=800&q=80',
      tech: ['Flutter', 'Python', 'InfluxDB', 'MQTT'],
      link: '#',
      github: '#',
      code: `// IoT Device Controller
class IoTDashboard {
  constructor() {
    this.mqtt = new MQTTClient();
    this.devices = new Map();
  }
  
  async connectDevice(deviceId) {
    const device = await this.mqtt.subscribe(\`devices/\${deviceId}\`);
    this.devices.set(deviceId, device);
    return device.status;
  }
}`
    }
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % projects.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            <span className="text-blue-400">3d </span>
            <span className="gradient-text">Carousel</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span className="text-gray-300">with </span>
            <span className="text-white font-semibold">animated</span>
          </p>
        </div>

        {/* 3D Carousel Container */}
        <div className="relative h-[700px] flex items-center justify-center perspective-1000">
          <div className="relative w-full max-w-6xl">
            
            {/* Carousel */}
            <div 
              className="relative h-[600px] transform-style-preserve-3d transition-transform duration-600 ease-out"
              style={{
                transform: `rotateY(${-currentIndex * 60}deg)`
              }}
            >
              {projects.map((project, index) => {
                const angle = index * 60;
                const isActive = index === currentIndex;
                
                return (
                  <div
                    key={index}
                    className={`absolute top-0 left-1/2 w-[450px] h-[600px] transform-style-preserve-3d transition-all duration-600 ${
                      isActive ? 'z-20' : 'z-10'
                    }`}
                    style={{
                      transform: `translateX(-50%) rotateY(${angle}deg) translateZ(400px)`,
                      transformOrigin: 'center center'
                    }}
                  >
                    {/* Project Card */}
                    <div className={`w-full h-full bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-3xl border border-gray-700/50 overflow-hidden shadow-2xl transform transition-all duration-300 ${
                      isActive ? 'scale-110' : 'scale-100'
                    }`}>
                      
                      {/* Card Header */}
                      <div className="p-6 border-b border-gray-700/50">
                        <div className="inline-block px-3 py-1 text-xs font-bold bg-blue-500/20 text-blue-400 rounded-full mb-4 tracking-wider">
                          {project.category}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Code Preview */}
                      <div className="p-4 bg-gray-900/50">
                        <div className="bg-black/60 rounded-lg p-4 font-mono text-sm">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            </div>
                            <div className="text-xs text-gray-400">
                              {project.tech[0] === 'Python' || project.tech[0] === 'Django' ? 'Python' : 
                               project.tech[0] === 'React' || project.tech[0] === 'Vue.js' ? 'JavaScript' :
                               project.tech[0] === 'React Native' || project.tech[0] === 'Flutter' ? 'Mobile' : 'Code'}
                            </div>
                          </div>
                          <pre className="text-gray-300 text-xs leading-relaxed overflow-hidden h-32">
                            {project.code}
                          </pre>
                        </div>
                      </div>

                      {/* Project Info */}
                      <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tech.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className="px-3 py-1 text-xs bg-gray-700/50 text-gray-300 rounded-full border border-gray-600/30"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex gap-3">
                          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 transition-colors group">
                            <ExternalLink className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                            Demo
                          </Button>
                          <Button variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 group">
                            <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                            Code
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all disabled:opacity-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 z-30">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => !isAnimating && setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-blue-400' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <Button className="tech-button text-lg px-8 py-4">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;