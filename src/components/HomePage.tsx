import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useEffect } from "react";

export default function HomePage() {
  const featuredNews = useQuery(api.news.getFeaturedNews) || [];
  const departments = useQuery(api.departments.getAllDepartments) || [];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.max(1, featuredNews.length));
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredNews.length]);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Excellence in
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Education
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Empowering minds, shaping futures, and building tomorrow's leaders through innovative education and research excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-xl">
                Apply Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-200">
                Explore Programs
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-fade-in-up delay-500">
            <StatCard number="25+" label="Years of Excellence" />
            <StatCard number="15,000+" label="Students" />
            <StatCard number="500+" label="Faculty Members" />
            <StatCard number="50+" label="Programs" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <QuickLinkCard
              icon="📝"
              title="Admissions"
              description="Apply for undergraduate and graduate programs"
              color="bg-blue-500"
            />
            <QuickLinkCard
              icon="📚"
              title="Academics"
              description="Explore our diverse range of courses and programs"
              color="bg-green-500"
            />
            <QuickLinkCard
              icon="🔬"
              title="Research"
              description="Discover cutting-edge research opportunities"
              color="bg-purple-500"
            />
            <QuickLinkCard
              icon="🏆"
              title="Student Life"
              description="Experience vibrant campus life and activities"
              color="bg-orange-500"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                About Excellence University
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                For over 25 years, Excellence University has been at the forefront of higher education, 
                fostering innovation, critical thinking, and academic excellence. Our commitment to 
                providing world-class education has made us a leading institution in the region.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                With state-of-the-art facilities, renowned faculty, and a diverse student body, 
                we create an environment where students can thrive academically, personally, and professionally.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">NAAC A+ Accredited</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">ISO 9001:2015 Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700">NIRF Ranked</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                <div className="w-full h-full bg-white rounded-xl shadow-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🏛️</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Campus Excellence</h3>
                    <p className="text-gray-600">Modern facilities for modern education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Departments</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our diverse range of academic departments, each committed to excellence in education and research.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.slice(0, 6).map((dept) => (
              <DepartmentCard key={dept._id} department={dept} />
            ))}
          </div>

          {departments.length > 6 && (
            <div className="text-center mt-12">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                View All Departments
              </button>
            </div>
          )}
        </div>
      </section>

      {/* News & Events */}
      {featuredNews.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News & Events</h2>
              <p className="text-xl text-gray-600">Stay updated with the latest happenings at our university</p>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {featuredNews.map((news) => (
                    <div key={news._id} className="w-full flex-shrink-0">
                      <NewsSlide news={news} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Slide Indicators */}
              <div className="flex justify-center space-x-2 mt-6">
                {featuredNews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      currentSlide === index ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students who have chosen Excellence University for their academic journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors">
              Apply for Admission
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
              Schedule a Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white mb-2">{number}</div>
      <div className="text-gray-300 text-sm md:text-base">{label}</div>
    </div>
  );
}

function QuickLinkCard({ icon, title, description, color }: any) {
  return (
    <div className="group cursor-pointer">
      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
        <div className={`w-16 h-16 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function DepartmentCard({ department }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
        <div className="text-6xl">🏛️</div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{department.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{department.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-blue-600 font-medium">{department.code}</span>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
}

function NewsSlide({ news }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="h-64 lg:h-auto bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
          <div className="text-8xl">📰</div>
        </div>
        <div className="p-8 flex flex-col justify-center">
          <div className="flex items-center space-x-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              news.category === 'news' ? 'bg-blue-100 text-blue-700' :
              news.category === 'event' ? 'bg-green-100 text-green-700' :
              'bg-purple-100 text-purple-700'
            }`}>
              {news.category.charAt(0).toUpperCase() + news.category.slice(1)}
            </span>
            <span className="text-gray-500 text-sm">
              {new Date(news.publishDate).toLocaleDateString()}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">{news.title}</h3>
          <p className="text-gray-600 mb-6 line-clamp-3">{news.excerpt}</p>
          <button className="text-blue-600 hover:text-blue-700 font-medium self-start">
            Read More →
          </button>
        </div>
      </div>
    </div>
  );
}
