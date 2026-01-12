<script setup lang="ts" name="Home">
    


</script>

<template>





      <div class="flex items-center justify-center min-h-[calc(100vh-88px)] relative overflow-hidden">
    <!-- 内容区动画背景层（半透明+模糊） -->
    <div class="home-content-animated-bg absolute inset-0 z-0 pointer-events-none"></div>
    <div class="grid grid-cols-1 relative z-10 max-w-4xl mx-auto px-8 bg-white/70 rounded-xl shadow-lg backdrop-blur">
      <div class="flex flex-col justify-center">
        <h2 class="home-title-animate text-4xl font-bold mb-6 leading-tight text-center">
          欢迎来到毕业设计后台管理系统！
        </h2>
        <p class="home-fadein text-gray-700 text-lg mb-8 leading-relaxed text-center">
          这里是为毕业设计全流程量身打造的高效管理平台，助力教师、学生与教务人员轻松应对毕业设计的每一个环节。<br/>
          从选题管理到任务书下达，从开题报告审核到中期检查，再到毕业论文提交与成绩评定，系统将毕业设计的复杂流程化繁为简。清晰的模块划分，让每个角色都能快速定位所需功能，无论是教师指导学生、学生提交进度，还是教务人员统筹安排，都能在简洁的界面中高效完成操作。<br/>
          实时更新的数据看板，让毕业设计的整体进度、选题热度、指导教师工作量等信息一目了然，为管理决策提供有力依据。系统还支持文档模板一键下载、在线批注与反馈，确保毕业设计的规范性与指导的及时性。<br/>
          毕业设计是学生学业生涯的重要里程碑，也是高校教学质量的关键体现。本系统以智能化手段，为毕业设计管理注入新活力，让毕业设计过程更加有序、高效、透明。在这里，毕业设计不再是繁琐的流程，而是充满智慧与创新的旅程。
        </p>
      </div>
    </div>
  </div>






</template>


<style scoped>
.home-content-animated-bg {
  background: linear-gradient(120deg, rgba(161,196,253,0.35), rgba(252,182,159,0.25), rgba(203,233,251,0.25));
  background-size: 400% 400%;
  animation: homeContentGradientBG 12s ease-in-out infinite;
  border-radius: 1rem;
  filter: blur(2px);
}
@keyframes homeContentGradientBG {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.home-title-animate {
  background: linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: titleFadeIn 1.2s cubic-bezier(0.4,0,0.2,1);
}
@keyframes titleFadeIn {
  0% { opacity: 0; transform: translateY(-30px) scale(0.95); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
.home-fadein {
  opacity: 0;
  animation: fadeInText 1.6s 0.5s forwards;
}
@keyframes fadeInText {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
