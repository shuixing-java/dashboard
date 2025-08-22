// 原柱状图区域已改为静态数据表格，无需JavaScript代码

// 折线图定制 - 作物诊断数据统计
(function() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.querySelector(".line .chart"));

    // (1)准备数据
    var data = {
        year: [
            [15, 22, 28, 35, 42, 48, 55, 62, 68, 75, 82, 88],
            [8, 12, 18, 25, 30, 35, 42, 48, 55, 60, 65, 70]
        ]
    };

    // 2. 指定配置和数据
    var option = {
        color: ["#00f2f1", "#ed3f35"],
        tooltip: {
            // 通过坐标轴来触发
            trigger: "axis"
        },
        legend: {
            // 距离容器10%
            right: "10%",
            // 修饰图例文字的颜色
            textStyle: {
                color: "#4c9bfd"
            }
        },
        grid: {
            top: "20%",
            left: "3%",
            right: "4%",
            bottom: "3%",
            show: true,
            borderColor: "#012f4a",
            containLabel: true
        },

        xAxis: {
            type: "category",
            boundaryGap: false,
            data: [
                "1月",
                "2月",
                "3月",
                "4月",
                "5月",
                "6月",
                "7月",
                "8月",
                "9月",
                "10月",
                "11月",
                "12月"
            ],
            // 去除刻度
            axisTick: {
                show: false
            },
            // 修饰刻度标签的颜色
            axisLabel: {
                color: "rgba(255,255,255,.7)"
            },
            // 去除x坐标轴的颜色
            axisLine: {
                show: false
            }
        },
        yAxis: {
            type: "value",
            // 去除刻度
            axisTick: {
                show: false
            },
            // 修饰刻度标签的颜色
            axisLabel: {
                color: "rgba(255,255,255,.7)"
            },
            // 修改y轴分割线的颜色
            splitLine: {
                lineStyle: {
                    color: "#012f4a"
                }
            }
        },
        series: [{
                name: "作物诊断次数",
                type: "line",
                stack: "总量",
                // 是否让线条圆滑显示
                smooth: true,
                data: data.year[0]
            },
            {
                name: "病虫害发现",
                type: "line",
                stack: "总量",
                smooth: true,
                data: data.year[1]
            }
        ]
    };
    // 3. 把配置和数据给实例对象
    myChart.setOption(option);

    // 重新把配置好的新数据给实例对象
    myChart.setOption(option);
    window.addEventListener("resize", function() {
        myChart.resize();
    });
})();

// 饼形图定制 - 土壤监测指标分布
(function() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.querySelector("#monitoring-chart"));

    option = {
        tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b}: {c}% ({d}%)",
            position: function(p) {
                //其中p为当前鼠标的位置
                return [p[0] + 10, p[1] - 10];
            }
        },
        legend: {
            top: "75%",
            itemWidth: 10,
            itemHeight: 10,
            data: ["土壤湿度", "土壤PH值", "土壤温度"],
            textStyle: {
                color: "rgba(255,255,255,.5)",
                fontSize: "12"
            }
        },
        series: [{
            name: "土壤监测指标",
            type: "pie",
            center: ["50%", "42%"],
            radius: ["40%", "60%"],
            color: [
                "#3398DB",  // 蓝色 - 土壤湿度
                "#37A2DA",  // 青蓝色 - 土壤PH值  
                "#67E0E3"   // 浅青色 - 土壤温度
            ],
            label: {
                show: true,
                formatter: '{b}: {c}%',
                fontSize: 12,
                color: '#fff',
                position: 'outside'
            },
            labelLine: {
                show: true,
                length: 15,
                length2: 8
            },
            data: [{
                    value: 45,
                    name: "土壤湿度"
                },
                {
                    value: 35,
                    name: "土壤PH值"
                },
                {
                    value: 20,
                    name: "土壤温度"
                }
            ]
        }]
    };

    // 使用刚指定的配置项和数据显示图表。
    myChart.setOption(option);
    window.addEventListener("resize", function() {
        myChart.resize();
    });
})();

// 饼形图定制 - 氮磷钾含量
(function() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.querySelector("#nutrients-chart"));

    option = {
        tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b}: {c}mg/kg ({d}%)",
            position: function(p) {
                return [p[0] + 10, p[1] - 10];
            }
        },
        legend: {
            top: "75%",
            itemWidth: 8,
            itemHeight: 8,
            data: ["氮含量", "磷含量", "钾含量"],
            textStyle: {
                color: "rgba(255,255,255,.5)",
                fontSize: "10"
            }
        },
        series: [{
            name: "氮磷钾含量",
            type: "pie",
            center: ["50%", "35%"],
            radius: ["30%", "50%"],
            color: [
                "#91cc75",  // 绿色 - 氮含量
                "#fac858",  // 黄色 - 磷含量
                "#ee6666"   // 红色 - 钾含量
            ],
            label: {
                show: true,
                formatter: '{b}: {c}mg/kg',
                fontSize: 12,
                color: '#fff',
                position: 'outside'
            },
            labelLine: {
                show: true,
                length: 15,
                length2: 8
            },
            data: [{
                    value: 120,
                    name: "氮含量"
                },
                {
                    value: 85,
                    name: "磷含量"
                },
                {
                    value: 95,
                    name: "钾含量"
                }
            ]
        }]
    };

    // 使用刚指定的配置项和数据显示图表。
    myChart.setOption(option);
    window.addEventListener("resize", function() {
        myChart.resize();
    });
})();

// 原智慧农业技术应用率区域已改为静态智能决策分析面板，无需JavaScript代码

// 折线图 - 智慧农事与农资管理
(function() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.querySelector(".line1 .chart"));

    option = {
        tooltip: {
            trigger: "axis",
            axisPointer: {
                lineStyle: {
                    color: "#dddc6b"
                }
            }
        },
        legend: {
            top: "0%",
            textStyle: {
                color: "rgba(255,255,255,.5)",
                fontSize: "12"
            }
        },
        grid: {
            left: "10",
            top: "30",
            right: "10",
            bottom: "10",
            containLabel: true
        },

        xAxis: [{
                type: "category",
                boundaryGap: false,
                axisLabel: {
                    textStyle: {
                        color: "rgba(255,255,255,.6)",
                        fontSize: 12
                    }
                },
                axisLine: {
                    lineStyle: {
                        color: "rgba(255,255,255,.2)"
                    }
                },

                data: [
                    "01",
                    "02",
                    "03",
                    "04",
                    "05",
                    "06",
                    "07",
                    "08",
                    "09",
                    "11",
                    "12",
                    "13",
                    "14",
                    "15",
                    "16",
                    "17",
                    "18",
                    "19",
                    "20",
                    "21",
                    "22",
                    "23",
                    "24",
                    "25",
                    "26",
                    "27",
                    "28",
                    "29",
                    "30"
                ]
            },
            {
                axisPointer: {
                    show: false
                },
                axisLine: {
                    show: false
                },
                position: "bottom",
                offset: 20
            }
        ],

        yAxis: [{
            type: "value",
            axisTick: {
                show: false
            },
            axisLine: {
                lineStyle: {
                    color: "rgba(255,255,255,.1)"
                }
            },
            axisLabel: {
                textStyle: {
                    color: "rgba(255,255,255,.6)",
                    fontSize: 12
                }
            },

            splitLine: {
                lineStyle: {
                    color: "rgba(255,255,255,.1)"
                }
            }
        }],
        series: [{
                name: "农事计划执行率",
                type: "line",
                smooth: true,
                symbol: "circle",
                symbolSize: 5,
                showSymbol: false,
                lineStyle: {
                    normal: {
                        color: "#0184d5",
                        width: 2
                    }
                },
                areaStyle: {
                    normal: {
                        color: new echarts.graphic.LinearGradient(
                            0,
                            0,
                            0,
                            1,
                            [{
                                    offset: 0,
                                    color: "rgba(1, 132, 213, 0.4)"
                                },
                                {
                                    offset: 0.8,
                                    color: "rgba(1, 132, 213, 0.1)"
                                }
                            ],
                            false
                        ),
                        shadowColor: "rgba(0, 0, 0, 0.1)"
                    }
                },
                itemStyle: {
                    normal: {
                        color: "#0184d5",
                        borderColor: "rgba(221, 220, 107, .1)",
                        borderWidth: 12
                    }
                },
                data: [
                    65,
                    68,
                    72,
                    75,
                    78,
                    82,
                    85,
                    88,
                    90,
                    92,
                    94,
                    95,
                    96,
                    97,
                    95,
                    93,
                    91,
                    89,
                    87,
                    85,
                    83,
                    81,
                    79,
                    77,
                    75,
                    73,
                    71,
                    69,
                    67,
                    65
                ]
            },
            {
                name: "农资库存管理",
                type: "line",
                smooth: true,
                symbol: "circle",
                symbolSize: 5,
                showSymbol: false,
                lineStyle: {
                    normal: {
                        color: "#00d887",
                        width: 2
                    }
                },
                areaStyle: {
                    normal: {
                        color: new echarts.graphic.LinearGradient(
                            0,
                            0,
                            0,
                            1,
                            [{
                                    offset: 0,
                                    color: "rgba(0, 216, 135, 0.4)"
                                },
                                {
                                    offset: 0.8,
                                    color: "rgba(0, 216, 135, 0.1)"
                                }
                            ],
                            false
                        ),
                        shadowColor: "rgba(0, 0, 0, 0.1)"
                    }
                },
                itemStyle: {
                    normal: {
                        color: "#00d887",
                        borderColor: "rgba(221, 220, 107, .1)",
                        borderWidth: 12
                    }
                },
                data: [
                    80,
                    82,
                    85,
                    87,
                    89,
                    91,
                    93,
                    95,
                    92,
                    90,
                    88,
                    86,
                    84,
                    82,
                    80,
                    78,
                    76,
                    74,
                    72,
                    70,
                    72,
                    74,
                    76,
                    78,
                    80,
                    82,
                    84,
                    86,
                    88,
                    90
                ]
            }
        ]
    };

    // 使用刚指定的配置项和数据显示图表。
    myChart.setOption(option);
    window.addEventListener("resize", function() {
        myChart.resize();
    });
})();

// 农田健康状态分布统计模块
(function() {
    // 1. 实例化对象
    var myChart = echarts.init(document.querySelector(".pie1  .chart"));
    // 2. 指定配置项和数据
    var option = {
        legend: {
            top: "90%",
            itemWidth: 10,
            itemHeight: 10,
            textStyle: {
                color: "rgba(255,255,255,.5)",
                fontSize: "12"
            }
        },
        tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b} : {c}块 ({d}%)"
        },
        // 注意颜色写的位置
        color: [
            "#4caf50",  // 绿色 - 优
            "#8bc34a",  // 浅绿 - 良
            "#ffc107",  // 黄色 - 一般
            "#ff9800",  // 橙色 - 差
            "#f44336"   // 红色 - 极差
        ],
        series: [{
            name: "农田健康状态",
            type: "pie",
            // 如果radius是百分比则必须加引号
            radius: ["10%", "70%"],
            center: ["50%", "42%"],
            roseType: "radius",
            data: [{
                    value: 18,
                    name: "优"
                },
                {
                    value: 15,
                    name: "良"
                },
                {
                    value: 12,
                    name: "一般"
                },
                {
                    value: 10,
                    name: "差"
                },
                {
                    value: 6,
                    name: "极差"
                }
            ],
            // 修饰饼形图文字相关的样式 label对象
            label: {
                fontSize: 10
            },
            // 修饰引导线样式
            labelLine: {
                // 连接到图形的线长度
                length: 10,
                // 连接到文字的线长度
                length2: 10
            }
        }]
    };

    // 3. 配置项和数据给我们的实例化对象
    myChart.setOption(option);
    // 4. 当我们浏览器缩放的时候，图表也等比例缩放
    window.addEventListener("resize", function() {
        // 让我们的图表调用 resize这个方法
        myChart.resize();
    });
})();

// 农田选择器切换功能
(function() {
    // 获取所有农田选项卡
    const farmTabs = document.querySelectorAll('.farm-tab');
    // 获取所有农田数据容器
    const farmDataContainers = document.querySelectorAll('.farm-data');
    
    // 为每个选项卡添加点击事件监听器
    farmTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            // 获取目标农田数据的ID
            const targetFarm = this.getAttribute('data-farm');
            
            // 移除所有选项卡的active类
            farmTabs.forEach(function(t) {
                t.classList.remove('active');
            });
            
            // 为当前点击的选项卡添加active类
            this.classList.add('active');
            
            // 隐藏所有农田数据容器
            farmDataContainers.forEach(function(container) {
                container.classList.remove('active');
            });
            
            // 显示对应的农田数据容器
            const targetContainer = document.getElementById(targetFarm + '-data');
            if (targetContainer) {
                targetContainer.classList.add('active');
            }
        });
    });
})();

// 土壤监测选项卡切换功能
(function() {
    // 获取所有土壤选项卡
    const soilTabs = document.querySelectorAll('.soil-tab');
    // 获取所有土壤图表容器
    const soilCharts = document.querySelectorAll('.soil-chart');
    
    // 为每个选项卡添加点击事件监听器
    soilTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            // 获取目标图表的类型
            const targetSoil = this.getAttribute('data-soil');
            
            // 移除所有选项卡的active类
            soilTabs.forEach(function(t) {
                t.classList.remove('active');
            });
            
            // 为当前点击的选项卡添加active类
            this.classList.add('active');
            
            // 隐藏所有图表容器
            soilCharts.forEach(function(chart) {
                chart.classList.remove('active');
            });
            
            // 显示对应的图表容器
            const targetChart = document.getElementById(targetSoil + '-chart');
            if (targetChart) {
                targetChart.classList.add('active');
                
                // 触发图表重绘以确保正确显示
                setTimeout(function() {
                    const chartInstance = echarts.getInstanceByDom(targetChart);
                    if (chartInstance) {
                        chartInstance.resize();
                    }
                }, 100);
            }
        });
    });
})();