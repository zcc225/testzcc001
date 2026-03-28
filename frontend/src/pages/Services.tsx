import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, Stagger, HoverLift, fadeUp, motion } from "@/components/MotionPrimitives";
import { 
  Clock, 
  Users, 
  Award,
  ArrowRight,
  Cpu,
  Settings,
  Wrench,
  Code,
  Briefcase
} from "lucide-react";

const courseCategories = [
  {
    icon: Cpu,
    title: "基础操作班",
    description: "适合零基础学员，系统学习机器人基本操作与编程",
    courses: [
      { name: "机器人基础入门", duration: "1周", price: "1,800" },
      { name: "示教器操作训练", duration: "1周", price: "2,000" },
      { name: "基础编程课程", duration: "2周", price: "3,800" },
    ]
  },
  {
    icon: Code,
    title: "高级应用班",
    description: "面向有基础学员，深入学习高级编程与工艺应用",
    courses: [
      { name: "高级编程技巧", duration: "2周", price: "4,800" },
      { name: "视觉系统应用", duration: "2周", price: "5,800" },
      { name: "多机协同编程", duration: "3周", price: "6,800" },
    ]
  },
  {
    icon: Settings,
    title: "维护维修班",
    description: "针对设备维护人员，全面掌握机器人保养与故障排除",
    courses: [
      { name: "日常维护保养", duration: "1周", price: "2,500" },
      { name: "故障诊断技术", duration: "2周", price: "4,500" },
      { name: "零部件更换实操", duration: "1周", price: "3,000" },
    ]
  },
  {
    icon: Wrench,
    title: "系统集成班",
    description: "培养系统集成工程师，掌握自动化产线设计能力",
    courses: [
      { name: "PLC通讯集成", duration: "2周", price: "5,500" },
      { name: "产线仿真设计", duration: "3周", price: "8,000" },
      { name: "项目实战训练", duration: "4周", price: "12,000" },
    ]
  },
];

const featuredCourses = [
  {
    title: "ABB机器人全能工程师班",
    description: "从零基础到高级应用，全面掌握ABB机器人技术",
    duration: "8周",
    hours: "320课时",
    image: "ABB industrial robot arm in orange color",
    price: "15,800",
    features: ["零基础入学", "包教包会", "推荐就业", "官方认证"],
    popular: true
  },
  {
    title: "KUKA机器人高级编程班",
    description: "深入学习KUKA机器人高级编程技术与应用",
    duration: "4周",
    hours: "160课时",
    image: "KUKA robot arm in manufacturing",
    price: "8,800",
    features: ["进阶课程", "实操为主", "项目实战", "颁发证书"],
    popular: false
  },
  {
    title: "FANUC机器人操作认证班",
    description: "系统学习FANUC机器人，获取官方认证证书",
    duration: "3周",
    hours: "120课时",
    image: "FANUC yellow robot arm factory",
    price: "6,800",
    features: ["官方认证", "考试保障", "就业指导", "终身复训"],
    popular: false
  },
];

const brands = [
  { name: "ABB", description: "瑞士品牌，全球领先的机器人制造商" },
  { name: "KUKA", description: "德国品牌，工业自动化解决方案专家" },
  { name: "FANUC", description: "日本品牌，全球销量最大的机器人品牌" },
  { name: "YASKAWA", description: "日本品牌，运动控制领域领导者" },
];

const advantages = [
  {
    icon: Users,
    title: "小班教学",
    description: "每班不超过15人，确保每位学员获得充分指导"
  },
  {
    icon: Settings,
    title: "实操为主",
    description: "70%实操+30%理论，强调动手能力培养"
  },
  {
    icon: Award,
    title: "权威认证",
    description: "颁发行业认可的培训证书，助力职业发展"
  },
  {
    icon: Briefcase,
    title: "就业推荐",
    description: "与200+企业合作，为学员提供就业推荐服务"
  },
];

export default function Services() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">培训课程</h1>
            <p className="text-xl text-slate-300">
              系统化课程体系，从入门到精通，满足不同层次学习需求
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {advantages.map((item, index) => (
              <motion.div key={index} variants={fadeUp} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-3">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.description}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              推荐课程
            </h2>
            <p className="text-lg text-slate-600">
              精选热门课程，助您快速提升技能
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-3 gap-6 md:gap-8">
            {featuredCourses.map((course, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className={`h-full overflow-hidden ${course.popular ? 'ring-2 ring-orange-500' : 'border border-slate-200'}`}>
                    <div className="relative h-48">
                      <img 
                        src={`https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=400&h=250&fit=crop&sig=${index}`}
                        alt={course.image}
                        className="w-full h-full object-cover"
                      />
                      {course.popular && (
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">
                            热门推荐
                          </span>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{course.title}</h3>
                      <p className="text-slate-600 text-sm mb-4">{course.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration}
                        </span>
                        <span>{course.hours}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {course.features.map((feature, i) => (
                          <span key={i} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                          <span className="text-sm text-slate-500">学费</span>
                          <p className="text-2xl font-bold text-blue-600">
                            <span className="text-sm">¥</span>{course.price}
                          </p>
                        </div>
                        <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Link to="/contact">立即报名</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              课程体系
            </h2>
            <p className="text-lg text-slate-600">
              四大课程方向，满足不同职业发展需求
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-2 gap-6 md:gap-8">
            {courseCategories.map((category, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className="h-full bg-white border-0 shadow-lg">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                          <category.icon className="w-7 h-7" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900 mb-1">{category.title}</h3>
                          <p className="text-slate-600 text-sm">{category.description}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {category.courses.map((course, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div>
                              <p className="font-medium text-slate-900">{course.name}</p>
                              <p className="text-sm text-slate-500">培训周期：{course.duration}</p>
                            </div>
                            <p className="text-lg font-semibold text-blue-600">¥{course.price}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Robot Brands */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              支持机器人品牌
            </h2>
            <p className="text-lg text-slate-600">
              覆盖主流工业机器人品牌，提供全方位技术培训
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className="h-full bg-slate-50 border-0 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{brand.name}</h3>
                      <p className="text-sm text-slate-600">{brand.description}</p>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              找到适合您的课程
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              专业课程顾问为您提供一对一学习规划服务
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
