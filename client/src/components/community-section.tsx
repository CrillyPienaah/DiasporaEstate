import { Button } from "@/components/ui/button";

export default function CommunitySection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Built for Our Community</h2>
          <p className="text-xl text-gray-300">Join a network of African diaspora investors building generational wealth</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <img 
              src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&crop=faces" 
              alt="Diverse group of investors collaborating" 
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              loading="lazy"
            />
            <h3 className="text-xl font-bold mb-2">Expert Guidance</h3>
            <p className="text-gray-300">Learn from experienced investors and industry professionals</p>
          </div>
          <div className="text-center">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&crop=face" 
              alt="Professional investor in business meeting" 
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              loading="lazy"
            />
            <h3 className="text-xl font-bold mb-2">Cultural Understanding</h3>
            <p className="text-gray-300">Investment strategies that align with our values and goals</p>
          </div>
          <div className="text-center">
            <img 
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&crop=face" 
              alt="Successful investor representing community achievement" 
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              loading="lazy"
            />
            <h3 className="text-xl font-bold mb-2">Proven Results</h3>
            <p className="text-gray-300">Track record of successful investments and satisfied investors</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Building Wealth?</h3>
          <p className="text-xl text-gray-300 mb-6">Join thousands of investors already earning passive income through real estate</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold px-8 py-3 text-base">
              Create Account
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-3 text-base"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
