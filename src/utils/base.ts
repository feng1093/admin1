const base = {
    get() {
        return {
            url: "http://localhost:8080/springbootlvyou01/",
            name: "springbootlvyou01",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/springbootlvyou01/front/index.html'
        };
    },
    getProjectName() {
        return {
            projectName: "基于Spark的旅游景点数据分析系统的设计与实现"
        }
    }
}
export default base
