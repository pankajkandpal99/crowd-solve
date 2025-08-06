import {
  ArrowRight,
  Users,
  MessageCircle,
  Lightbulb,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const features = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Post Your Problems",
      description: "Share your challenges and get help from the community",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Support",
      description: "Connect with others facing similar challenges",
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Real Solutions",
      description: "Get practical advice and proven solutions",
    },
  ];

  const stats = [
    { number: "1000+", label: "Problems Solved" },
    { number: "500+", label: "Active Users" },
    { number: "2000+", label: "Solutions Posted" },
  ];

  return (
    <div className="min-h-screen bg-hero">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Find Solutions to Your
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {" "}
              Problems
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join our community where problems meet solutions. Share your
            challenges, discover answers, and help others overcome their
            obstacles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-primary-gradient hover-lift text-white px-8 py-4 rounded-xl font-semibold shadow-orange flex items-center justify-center">
              Post Your Problem
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="bg-white hover-lift border-2 border-primary text-primary px-8 py-4 rounded-xl font-semibold">
              Explore Solutions
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple steps to get the help you need and contribute to the
              community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card-gradient hover-lift p-8 rounded-2xl shadow-soft border border-border"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Problems Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Recent Problems
            </h2>
            <p className="text-lg text-muted-foreground">
              See what the community is working on
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white hover-lift p-6 rounded-xl border border-border shadow-soft"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                    Technical
                  </span>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    4.5
                  </div>
                </div>

                <h3 className="font-semibold text-foreground mb-3">
                  How to optimize database queries?
                </h3>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  I'm facing performance issues with my database queries and
                  need suggestions for optimization...
                </p>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>5 solutions</span>
                  <span>2 hours ago</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-medium">
              View All Problems
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary-gradient">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of problem solvers and start making a difference
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="bg-white hover-lift text-primary px-8 py-4 rounded-xl font-semibold shadow-lg"
              onClick={() => {
                // console.log("clicked ");
                navigate("/post-problome");
              }}
            >
              Post Your First Problem
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold border border-white/20">
              Browse Solutions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
