import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, Stagger, HoverLift, fadeUp, motion } from "@/components/MotionPrimitives";
import { 
  Target, 
  Eye, 
  Heart, 
  Award, 
  Users,
  TrendingUp
} from "lucide-react";

const milestones = [
  { year: "2015", title: "机构成立", description: "在深圳成立工业机器人培训中心" },
  { year: "2017", title: "资质认证", description: "获得国家职业资格培训资质认证" },
  { year: "2019", title: "规模扩张", description: "培训面积扩大至5000平方米" },
  { year: "2021", title: "合作深化", description: "与100+企业建立人才合作" },
  { year: "2023", title: "品牌升级", description: "成为华南地区知名培训机构" },
];

const values = [
  {
    icon: Target,
    title: "专业专注",
    description: "深耕工业机器人培训领域，持续优化课程体系，确保培训质量"
  },
  {
    icon: Heart,
    title: "学员为本",
    description: "以学员需求为导向，提供个性化学习方案，助力职业发展"
  },
  {
    icon: TrendingUp,
    title: "实践创新",
    description: "紧跟行业技术发展，不断更新教学内容，培养实战型人才"
  },
];

const team = [
  { name: "张工", title: "首席讲师", specialty: "ABB机器人专家", image: "senior engineer in blue uniform" },
  { name: "李老师", title: "高级讲师", specialty: "KUKA认证工程师", image: "professional female instructor" },
  { name: "王老师", title: "技术总监", specialty: "系统集成专家", image: "technical manager portrait" },
];

const partners = [
  "ABB", "KUKA", "FANUC", "YASKAWA", "SIEMENS", "三一重工", "富士康", "比亚迪"
];

export default function About() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">关于我们</h1>
            <p className="text-xl text-slate-300">
              专注工业机器人技术培训，为智能制造行业输送专业人才
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  公司简介
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  工业机器人培训中心成立于2015年，是一家专注于工业机器人技术培训的专业机构。我们致力于为企业培养高素质的机器人操作、编程、维护及系统集成人才，推动智能制造产业升级。
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  经过多年发展，我们已建立起完善的培训体系，配备先进的实训设备，汇聚行业资深讲师团队，累计培训学员超过5000人，与200余家企业建立人才合作关系。
                </p>
                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Award className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">国家认证</p>
                      <p className="text-sm text-slate-500">资质齐全</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">资深团队</p>
                      <p className="text-sm text-slate-500">经验丰富</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2eae02c59?w=600&h=400&fit=crop"
                  alt="Industrial robot training facility with modern equipment"
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl shadow-lg hidden md:block">
                  <p className="text-3xl font-bold">9年+</p>
                  <p className="text-blue-100">培训经验</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn>
              <HoverLift>
                <Card className="h-full bg-white border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 text-white">
                      <Target className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">企业使命</h3>
                    <p className="text-slate-600 leading-relaxed">
                      培养高素质工业机器人技术人才，助力中国智能制造产业升级，为学员创造职业发展新机遇，为企业提供专业人才解决方案。
                    </p>
                  </CardContent>
                </Card>
              </HoverLift>
            </FadeIn>
            <FadeIn delay={0.1}>
              <HoverLift>
                <Card className="h-full bg-white border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 text-white">
                      <Eye className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">企业愿景</h3>
                    <p className="text-slate-600 leading-relaxed">
                      成为国内领先的工业机器人培训品牌，建立行业标准的培训认证体系，打造智能制造领域的人才摇篮。
                    </p>
                  </CardContent>
                </Card>
              </HoverLift>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              核心价值观
            </h2>
            <p className="text-lg text-slate-600">
              专业、负责、创新，是我们始终坚持的理念
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-3 gap-6 md:gap-8">
            {values.map((value, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className="h-full bg-slate-50 border-0 hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
                        <value.icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                      <p className="text-slate-600">{value.description}</p>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              发展历程
            </h2>
            <p className="text-lg text-slate-400">
              一步一个脚印，见证成长与蜕变
            </p>
          </FadeIn>
          
          <div className="max-w-4xl mx-auto">
            <Stagger className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div key={index} variants={fadeUp} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-16 bg-slate-700 mt-4" />
                    )}
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-slate-400">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              师资力量
            </h2>
            <p className="text-lg text-slate-600">
              资深讲师团队，平均从业经验10年以上
            </p>
          </FadeIn>
          
          <Stagger className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div key={index} variants={fadeUp}>
                <HoverLift>
                  <Card className="text-center bg-white border border-slate-200 overflow-hidden">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={`https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=250&fit=crop&sig=${index}`}
                        alt={member.image}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
                      <p className="text-blue-600 font-medium mb-2">{member.title}</p>
                      <p className="text-slate-500 text-sm">{member.specialty}</p>
                    </CardContent>
                  </Card>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              合作伙伴
            </h2>
            <p className="text-lg text-slate-600">
              与众多知名企业建立深度合作
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {partners.map((partner, index) => (
                <div key={index} className="bg-white rounded-xl p-6 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-lg font-semibold text-slate-700">{partner}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
