const menu = {
    list() {
        return [{
            "frontMenu": [{
                "child": [{
                    "buttons": ["新增", "删除", "修改", "查看"],
                    "menu": "我的收藏管理",
                    "menuJump": "列表",
                    "tableName": "wodeshouzangguanli"
                }], "menu": "我的收藏管理"
            }, {
                "child": [{
                    "buttons": ["查看"],
                    "menu": "景点",
                    "menuJump": "列表",
                    "tableName": "jingdian"
                }], "menu": "景点"
            }, {
                "child": [{
                    "buttons": ["我要预约"],
                    "menu": "景点",
                    "menuJump": "列表",
                    "tableName": "jingdian"
                }], "menu": "景点"
            }, {
                "child": [{"buttons": ["查看"], "menu": "公告", "tableName": "news"}],
                "menu": "公告"
            }, {
                "child": [{"buttons": ["查看"], "menu": "我爱分享管理", "tableName": "forum"}],
                "menu": "我爱分享"
            }], "roleName": "用户", "tableName": "yonghu"
        }, {
            "backMenu": [{
                "child": [{
                    "buttons": ["新增", "删除", "修改", "查看"],
                    "menu": "分类",
                    "menuJump": "列表",
                    "tableName": "fenlei"
                }], "menu": "分类"
            }, {
                "child": [{
                    "buttons": ["新增", "删除", "修改", "查看"],
                    "menu": "用户",
                    "menuJump": "列表",
                    "tableName": "yonghu"
                }], "menu": "用户"
            }, {
                "child": [{
                    "buttons": ["查看", "修改", "删除"],
                    "menu": "景点评论",
                    "menuJump": "列表",
                    "tableName": "discussjingdian"
                }], "menu": "景点评论"
            }, {
                "child": [{
                    "buttons": ["新增", "删除", "修改", "查看", "导出"],
                    "menu": "景点",
                    "menuJump": "列表",
                    "tableName": "jingdian"
                }], "menu": "景点"
            },
                {
                    "child": [{
                        "buttons": ["查看"],
                        "menu": "大屏",
                        "menuJump": "列表",
                        "tableName": "daping"
                    }], "menu": "大屏"
                },
                {
                "child": [{"buttons": ["查看", "修改", "删除"], "menu": "我爱分享管理", "tableName": "forum"}],
                "menu": "我爱分享管理"
            }, {
                "child": [{
                    "buttons": ["新增", "查看", "修改", "删除"],
                    "menu": "轮播图管理",
                    "tableName": "config"
                }, {
                    "buttons": ["新增", "查看", "修改", "删除"],
                    "menu": "公告", "tableName": "news"
                }],
                "menu": "系统管理"
            }], "roleName": "管理员", "tableName": "users"
        }, {
            "ykMenu": [{
                "child": [{"buttons": ["查看"], "menu": "公告", "tableName": "news"}],
                "menu": "公告"
            }], "roleName": "游客", "tableName": "游客"
        }]
    }
}
export default menu;
