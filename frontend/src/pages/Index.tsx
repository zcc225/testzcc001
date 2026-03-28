import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, Stagger, HoverLift, fadeUp, motion } from "@/components/MotionPrimitives";
import { 
  ArrowRight, 
  Users, 
  Award, 
  Building2, 
  Cpu, 
  Settings, 
  GraduationCap,
  CheckCircle,
  Play
} from "lucide-react";

const stats = [
  { label: "累计培训学员", value: "5000+", icon: Users },
  { label: "合作企业", value: "200+", icon: Building2 },
  { label: "认证讲师", value: "50+", icon: Award },
  { label: "就业率", value: "95%", icon: CheckCircle },
];

const features = [
  {
    icon: Cpu,
    title: "前沿技术",
    description: "涵盖ABB、KUKA、FANUC等主流品牌机器人，紧跟行业最新技术发展"
  },
  {
    icon: Settings,
    title: "实操训练",
    description: "配备工业级实训设备，真实场景模拟，确保学员掌握实战技能"
  },
  {
    icon: GraduationCap,
    title: "认证体系",
    description: "提供权威认证考试，助力学员获得行业认可的专业资格证书"
  },
];

const courses = [
  {
    title: "机器人基础操作班",
    duration: "2周",
    level: "入门",
    image: "industrial robot arm in factory production line",
    price: "3,800"
  },
  {
    title: "高级编程与应用",
    duration: "4周",
    level: "进阶",
    image: "engineer programming robot control panel",
    price: "6,800"
  },
  {
    title: "系统集成工程师",
    duration: "8周",
    level: "高级",
    image: "automated manufacturing line with robotic arms",
    price: "12,800"
  },
];

export default function Index() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-orange-500/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full text-blue-300 text-sm font-medium">
                  <Award className="w-4 h-4" />
                  国家认可培训机构
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  专业工业机器人
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                    技术培训
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-xl">
                  系统化培训体系，实战型课程内容，助力您成为智能制造领域的专业技术人才
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5">
                    <Link to="/contact">
                      立即咨询
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    <a href="#courses">
                      <Play className="w-5 h-5 mr-2" />
                      了解课程
                    </a>
                  </Button>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="hidden lg:block">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop"
                  alt="Industrial robot arm in modern factory"
                  className="rounded-2xl shadow-2xl shadow-black/30"
                />
                <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-4 rounded-xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">5000+</p>
                      <p className="text-sm text-slate-500">培训学员</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div key={index} variants={fadeUp} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-3">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              为什么选择我们
            </h2>
            <p className="text-lg text-slate-600">
              专业团队、先进设备、完善体系，为您提供优质的机器人技术培训服务
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className="h-full bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 text-white">
                        <feature.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              热门培训课程
            </h2>
            <p className="text-lg text-slate-600">
              从入门到精通，系统化课程体系满足不同学习需求
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-3 gap-6 md:gap-8">
            {courses.map((course, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className="h-full bg-white border border-slate-200 overflow-hidden hover:border-blue-200 transition-colors duration-300">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={`https://images.unsplash.com/photo-1581091226825-a6a2eae02c59?w=400&h=250&fit=crop&sig=${index}`}
                        alt={course.image}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">
                          {course.level}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-3">{course.title}</h3>
                      <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                        <span>培训周期：{course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-2xl font-bold text-blue-600">
                          <span className="text-sm text-slate-500">¥</span>
                          {course.price}
                        </p>
                        <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Link to="/services">了解详情</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
          
          <FadeIn delay={0.3} className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-slate-50">
              <Link to="/services">
                查看全部课程
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              开启您的机器人技术学习之旅
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              立即咨询，获取专业培训方案和最新优惠信息
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg">
                <Link to="/contact">
                  免费咨询
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <a href="tel:400-123-4567">电话咨询：400-123-4567</a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
