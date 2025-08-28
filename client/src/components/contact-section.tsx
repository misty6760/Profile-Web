import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "메시지가 전송되었습니다!",
      description: "빠른 시일 내에 답변드리겠습니다.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 gradient-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white fade-in" data-testid="text-contact-title">연락하기</h2>
          <p className="text-xl text-blue-100 fade-in" data-testid="text-contact-subtitle">새로운 기회나 협업에 대해 언제든 연락주세요</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 fade-in">
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-white/20 p-4 rounded-full">
                <Mail className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold" data-testid="text-email-title">이메일</h3>
                <p className="text-blue-100" data-testid="text-email-address">kang.hojun@email.com</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-white/20 p-4 rounded-full">
                <Phone className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold" data-testid="text-phone-title">전화번호</h3>
                <p className="text-blue-100" data-testid="text-phone-number">+82 10-1234-5678</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-white/20 p-4 rounded-full">
                <MapPin className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold" data-testid="text-location-title">위치</h3>
                <p className="text-blue-100" data-testid="text-location-address">서울, 대한민국</p>
              </div>
            </div>
            
            {/* Social Media Links */}
            <div className="pt-8">
              <h3 className="text-xl font-semibold text-white mb-6" data-testid="text-social-title">소셜 미디어</h3>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="bg-white/20 p-4 rounded-full text-white hover:bg-white hover:text-primary transition-colors social-icon"
                  data-testid="link-github"
                >
                  <i className="fab fa-github text-xl"></i>
                </a>
                <a 
                  href="#" 
                  className="bg-white/20 p-4 rounded-full text-white hover:bg-blue-500 hover:text-white transition-colors social-icon"
                  data-testid="link-linkedin"
                >
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a 
                  href="#" 
                  className="bg-white/20 p-4 rounded-full text-white hover:bg-blue-400 hover:text-white transition-colors social-icon"
                  data-testid="link-twitter"
                >
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a 
                  href="#" 
                  className="bg-white/20 p-4 rounded-full text-white hover:bg-purple-500 hover:text-white transition-colors social-icon"
                  data-testid="link-instagram"
                >
                  <i className="fab fa-instagram text-xl"></i>
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <Card className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 fade-in">
            <CardContent className="p-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium text-white mb-2">이름</Label>
                  <Input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent" 
                    placeholder="성함을 입력해주세요"
                    data-testid="input-name"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-white mb-2">이메일</Label>
                  <Input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent" 
                    placeholder="이메일을 입력해주세요"
                    data-testid="input-email"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="subject" className="block text-sm font-medium text-white mb-2">제목</Label>
                  <Input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent" 
                    placeholder="제목을 입력해주세요"
                    data-testid="input-subject"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="block text-sm font-medium text-white mb-2">메시지</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent resize-none" 
                    placeholder="메시지를 입력해주세요"
                    data-testid="textarea-message"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-white text-primary py-3 px-6 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                  data-testid="button-submit"
                >
                  메시지 보내기
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
