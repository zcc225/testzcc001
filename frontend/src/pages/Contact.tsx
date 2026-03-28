import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FadeIn, Stagger, fadeUp, motion } from "@/components/MotionPrimitives";
import { toast } from "sonner";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  MessageCircle,
  Building2,
  User
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "咨询热线",
    content: "400-123-4567",
    subContent: "周一至周六 9:00-18:00",
    action: "tel:400-123-4567"
  },
  {
    icon: Mail,
    title: "电子邮箱",
    content: "contact@robot-training.com",
    subContent: "24小时内回复",
    action: "mailto:contact@robot-training.com"
  },
  {
    icon: MapPin,
    title: "培训地址",
    content: "深圳市南山区科技园南区",
    subContent: "创新大厦A座15层",
    action: null
  },
  {
    icon: Clock,
    title: "工作时间",
    content: "周一至周六",
    subContent: "上午 9:00 - 下午 18:00",
    action: null
  },
];

const faqs = [
  {
    question: "培训课程适合哪些人群？",
    answer: "我们的课程适合零基础学员、工厂技术人员、自动化从业者以及希望转行进入机器人行业的求职者。不同基础学员可选择相应难度的课程。"
  },
  {
    question: "培训后可以获得什么证书？",
    answer: "培训结束后可获得本中心颁发的结业证书，同时可参加相应品牌的官方认证考试，获取ABB、KUKA、FANUC等品牌的认证资格证书。"
  },
  {
    question: "是否提供住宿和就业推荐？",
    answer: "我们为外地学员提供住宿推荐服务，与200余家企业建立人才合作，可为优秀学员提供就业推荐和职业规划指导。"
  },
  {
    question: "可以免费试听吗？",
    answer: "我们提供免费试听课程，您可以预约到校参观了解，体验教学质量后再决定报名。详情可致电咨询。"
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    company: "",
    course: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("提交成功！我们的课程顾问将在24小时内与您联系。");
    setFormData({ name: "", phone: "", company: "", course: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">联系我们</h1>
            <p className="text-xl text-slate-300">
              专业课程顾问为您提供一对一咨询服务
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div key={index} variants={fadeUp}>
                {item.action ? (
                  <a href={item.action} className="block h-full">
                    <Card className="h-full bg-slate-50 border-0 hover:bg-blue-50 hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <CardContent className="p-6 text-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 text-white">
                          <item.icon className="w-7 h-7" />
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                        <p className="text-blue-600 font-medium">{item.content}</p>
                        <p className="text-sm text-slate-500 mt-1">{item.subContent}</p>
                      </CardContent>
                    </Card>
                  </a>
                ) : (
                  <Card className="h-full bg-slate-50 border-0">
                    <CardContent className="p-6 text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 text-white">
                        <item.icon className="w-7 h-7" />
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-700 font-medium">{item.content}</p>
                      <p className="text-sm text-slate-500 mt-1">{item.subContent}</p>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <FadeIn>
              <Card className="bg-white border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">在线咨询</h2>
                      <p className="text-slate-500 text-sm">填写信息，我们将尽快与您联系</p>
                    </div>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          姓名 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <Input
                            type="text"
                            placeholder="请输入姓名"
                            className="pl-10"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          电话 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <Input
                            type="tel"
                            placeholder="请输入联系电话"
                            className="pl-10"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">公司名称</label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <Input
                            type="text"
                            placeholder="请输入公司名称（选填）"
                            className="pl-10"
                            value={formData.company}
                            onChange={(e) => setFormData({...formData, company: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">意向课程</label>
                        <Input
                          type="text"
                          placeholder="请输入意向课程"
                          value={formData.course}
                          onChange={(e) => setFormData({...formData, course: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">留言内容</label>
                      <Textarea
                        placeholder="请简要描述您的培训需求或问题..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-6 text-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "提交中..." : (
                        <>
                          提交咨询
                          <Send className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </FadeIn>
            
            {/* Map */}
            <FadeIn delay={0.2}>
              <div className="h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">培训地址</h2>
                    <p className="text-slate-500 text-sm">深圳市南山区科技园南区</p>
                  </div>
                </div>
                
                <div className="flex-1 rounded-xl overflow-hidden shadow-lg min-h-[400px] bg-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop"
                    alt="Modern office building in technology park"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="mt-6 p-6 bg-white rounded-xl shadow">
                  <h3 className="font-semibold text-slate-900 mb-3">交通指引</h3>
                  <div className="space-y-2 text-sm text-slate-600">
                    <p><span className="font-medium text-slate-700">地铁：</span>1号线/2号线 科技园站 B出口，步行约10分钟</p>
                    <p><span className="font-medium text-slate-700">公交：</span>科技园南站/科苑北站，多条线路可达</p>
                    <p><span className="font-medium text-slate-700">自驾：</span>大厦地下停车场可免费停车2小时</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              常见问题
            </h2>
            <p className="text-lg text-slate-600">
              解答您关心的培训相关问题
            </p>
          </FadeIn>
          
          <Stagger className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={fadeUp}>
                <Card className="border border-slate-200 hover:border-blue-200 transition-colors">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                    <p className="text-slate-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
