import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  TrendingUp, 
  Heart,
  Globe,
  Star,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";
import { PerformanceMonitor } from "@shared/performance";

const communityStats = [
  { label: "Active Investors", value: "2,500+", icon: Users, color: "text-blue-600" },
  { label: "Countries Represented", value: "45", icon: Globe, color: "text-green-600" },
  { label: "Monthly Discussions", value: "850+", icon: MessageCircle, color: "text-purple-600" },
  { label: "Success Stories", value: "320", icon: Star, color: "text-yellow-600" }
];

const upcomingEvents = [
  {
    title: "Ghana Real Estate Market Update",
    date: "February 15, 2025",
    time: "2:00 PM GMT",
    type: "Virtual Webinar",
    attendees: 250,
    speaker: "E. Wells Realty Team"
  },
  {
    title: "Diaspora Investment Meetup - London",
    date: "February 22, 2025", 
    time: "6:00 PM GMT",
    type: "In-Person",
    attendees: 85,
    speaker: "Christopher Crilly Pienaah"
  },
  {
    title: "Property Investment Workshop",
    date: "March 5, 2025",
    time: "3:00 PM GMT", 
    type: "Virtual Workshop",
    attendees: 180,
    speaker: "Investment Experts Panel"
  }
];

const featuredDiscussions = [
  {
    title: "Best Neighborhoods for Rental Income in Accra",
    author: "Sarah K.",
    replies: 34,
    likes: 127,
    category: "Investment Tips",
    timeAgo: "2 hours ago"
  },
  {
    title: "My First E. Wells Investment Journey",
    author: "Michael O.",
    replies: 28,
    likes: 95,
    category: "Success Stories", 
    timeAgo: "5 hours ago"
  },
  {
    title: "Currency Exchange Strategies for Diaspora Investors",
    author: "Jennifer A.",
    replies: 45,
    likes: 156,
    category: "Financial Planning",
    timeAgo: "1 day ago"
  }
];

const successStories = [
  {
    name: "David Thompson",
    location: "UK → Ghana",
    investment: "$45,000",
    return: "18% IRR",
    story: "Invested in A199 East Legon property. Excellent rental income and appreciation.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
  },
  {
    name: "Ama Asante",
    location: "Canada → Ghana", 
    investment: "$28,000",
    return: "22% IRR",
    story: "Started with Studio apartment A068. Now own 3 properties through E. Wells.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b524?w=40&h=40&fit=crop&crop=face"
  }
];

export default function Community() {
  const { trackClick } = useAnalytics();

  useEffect(() => {
    PerformanceMonitor.trackPageLoad('community');
    trackClick('community_page_viewed');
  }, [trackClick]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            E. Wells Investment Community
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with fellow diaspora investors, share experiences, and grow your 
            real estate portfolio together
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {communityStats.map((stat, index) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="pt-6">
                <stat.icon className={`h-8 w-8 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured Discussions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Featured Discussions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {featuredDiscussions.map((discussion, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => trackClick('discussion_viewed', { title: discussion.title })}
                  >
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{discussion.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 hover:text-green-600">
                          {discussion.title}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          {discussion.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>by {discussion.author}</span>
                        <span>{discussion.replies} replies</span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {discussion.likes}
                        </span>
                        <span>{discussion.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => trackClick('view_all_discussions')}
                >
                  View All Discussions
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Success Stories */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Success Stories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {successStories.map((story, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={story.avatar} alt={story.name} />
                        <AvatarFallback>{story.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{story.name}</h4>
                          <Badge className="bg-green-100 text-green-800">
                            {story.return}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                          <MapPin className="h-3 w-3" />
                          <span>{story.location}</span>
                          <span>•</span>
                          <span>Invested {story.investment}</span>
                        </div>
                        <p className="text-gray-700 italic">"{story.story}"</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => trackClick('view_all_success_stories')}
                >
                  Read More Success Stories
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">{event.title}</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        <span>{event.date} at {event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        <span>{event.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-3 w-3" />
                        <span>{event.attendees} attending</span>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      className="w-full mt-3"
                      onClick={() => trackClick('event_register', { eventTitle: event.title })}
                    >
                      Register Now
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start"
                  onClick={() => trackClick('start_discussion')}
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Start a Discussion
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => trackClick('share_success_story')}
                >
                  <Star className="mr-2 h-4 w-4" />
                  Share Success Story
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => trackClick('find_local_investors')}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Find Local Investors
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => trackClick('join_whatsapp_group')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Join WhatsApp Group
                </Button>
              </CardContent>
            </Card>

            {/* Community Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-600">
                <p>• Be respectful and professional</p>
                <p>• Share authentic experiences</p>
                <p>• No spam or promotional content</p>
                <p>• Protect personal information</p>
                <p>• Follow E. Wells community values</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}