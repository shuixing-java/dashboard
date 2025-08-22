(function() {
    // 1. 实例化对象
    var myChart = echarts.init(document.querySelector(".map .chart"));
    
    // 农田位置坐标数据
    var farmCoordMap = {
        小麦田1: [116.4551, 40.2539],  // 北京附近
        小麦田2: [117.1582, 36.8701],  // 济南附近
        小麦田3: [114.4995, 38.1006],  // 石家庄附近
        玉米田1: [125.8154, 44.2584],  // 长春附近
        玉米田2: [123.1238, 42.1216],  // 沈阳附近
        玉米田3: [127.9688, 45.368],   // 哈尔滨附近
        水稻田1: [113.0823, 28.2568],  // 长沙附近
        水稻田2: [119.4543, 25.9222],  // 福州附近
        水稻田3: [114.3896, 30.6628],  // 武汉附近
        蔬菜大棚1: [121.4648, 31.2891], // 上海附近
        蔬菜大棚2: [120.4651, 36.3373], // 青岛附近
        蔬菜大棚3: [119.5313, 29.8773], // 杭州附近
        果树园1: [103.9526, 30.7617],   // 成都附近
        果树园2: [102.9199, 25.4663],   // 昆明附近
        果树园3: [109.1162, 34.2004]    // 西安附近
    };

         // 农田数据
     var farmData = [
         {name: '小麦田1', value: [116.4551, 40.2539, 50], type: 'wheat', status: 'normal'},
         {name: '小麦田2', value: [117.1582, 36.8701, 45], type: 'wheat', status: 'normal'},
         {name: '小麦田3', value: [114.4995, 38.1006, 52], type: 'wheat', status: 'good'},
         {name: '玉米田1', value: [125.8154, 44.2584, 80], type: 'corn', status: 'warning'},
         {name: '玉米田2', value: [123.1238, 42.1216, 75], type: 'corn', status: 'normal'},
         {name: '玉米田3', value: [127.9688, 45.368, 88], type: 'corn', status: 'good'},
         {name: '水稻田1', value: [113.0823, 28.2568, 100], type: 'rice', status: 'excellent'},
         {name: '水稻田2', value: [118.8062, 31.9208, 95], type: 'rice', status: 'good'},
         {name: '水稻田3', value: [114.3896, 30.6628, 98], type: 'rice', status: 'excellent'},
         {name: '蔬菜大棚1', value: [121.4648, 31.2891, 5], type: 'vegetable', status: 'warning'},
         {name: '蔬菜大棚2', value: [120.4651, 36.3373, 8], type: 'vegetable', status: 'normal'},
         {name: '蔬菜大棚3', value: [119.5313, 29.8773, 6], type: 'vegetable', status: 'good'},
         {name: '果树园1', value: [103.9526, 30.7617, 30], type: 'fruit', status: 'good'},
         {name: '果树园2', value: [102.9199, 25.4663, 28], type: 'fruit', status: 'normal'},
         {name: '果树园3', value: [109.1162, 34.2004, 32], type: 'fruit', status: 'good'},
         // 山西地区农田
         {name: '小麦田4', value: [112.3352, 37.9413, 48], type: 'wheat', status: 'good'},
         {name: '玉米田4', value: [111.4783, 36.1615, 65], type: 'corn', status: 'good'},
         {name: '果树园4', value: [111.0237, 35.2061, 25], type: 'fruit', status: 'good'}
     ];

    // 根据作物类型和状态设置颜色
    function getFarmColor(type, status) {
        var colors = {
            wheat: {
                excellent: '#ffd700',
                good: '#ffeb3b',
                normal: '#ffc107',
                warning: '#ff9800'
            },
            corn: {
                excellent: '#4caf50',
                good: '#8bc34a',
                normal: '#cddc39',
                warning: '#ff9800'
            },
            rice: {
                excellent: '#2196f3',
                good: '#03a9f4',
                normal: '#00bcd4',
                warning: '#ff9800'
            },
            vegetable: {
                excellent: '#e91e63',
                good: '#f44336',
                normal: '#ff5722',
                warning: '#ff9800'
            },
            fruit: {
                excellent: '#9c27b0',
                good: '#673ab7',
                normal: '#3f51b5',
                warning: '#ff9800'
            }
        };
        return colors[type] && colors[type][status] ? colors[type][status] : '#ccc';
    }

    var option = {
                 tooltip: {
             trigger: 'item',
             formatter: function(params) {
                 if (params.seriesType === 'effectScatter') {
                     var data = params.data;
                     return data.name + '<br/>' +
                            '面积: ' + data.value[2] + '亩<br/>' +
                            '状态: ' + (data.status === 'excellent' ? '优秀' : 
                                      data.status === 'good' ? '良好' :
                                      data.status === 'normal' ? '正常' : '预警');
                 }
                 return params.name;
             },
             position: function(point, params, dom, rect, size) {
                 // 获取鼠标位置
                 var x = point[0];
                 var y = point[1];
                 var viewWidth = size.viewSize[0];
                 var viewHeight = size.viewSize[1];
                 var boxWidth = size.contentSize[0];
                 var boxHeight = size.contentSize[1];
                 
                 // 默认显示在右上角，避免遮挡地图文字
                 var posX = x + 20;
                 var posY = y - boxHeight - 20;
                 
                 // 如果右边超出边界，显示在左边
                 if (posX + boxWidth > viewWidth) {
                     posX = x - boxWidth - 20;
                 }
                 
                 // 如果上边超出边界，显示在下边
                 if (posY < 0) {
                     posY = y + 20;
                 }
                 
                 return [posX, posY];
             }
         },
        geo: {
            map: 'china',
            label: {
                emphasis: {
                    show: true,
                    color: '#fff'
                }
            },
            roam: false,
            zoom: 1,
            itemStyle: {
                normal: {
                    areaColor: 'rgba(43, 196, 243, 0.42)',
                    borderColor: 'rgba(43, 196, 243, 1)',
                    borderWidth: 1
                },
                emphasis: {
                    areaColor: '#2B91B7'
                }
            }
        },
        series: [{
            name: '农田分布',
            type: 'effectScatter',
            coordinateSystem: 'geo',
            data: farmData.map(function(item) {
                return {
                    name: item.name,
                    value: item.value,
                    type: item.type,
                    status: item.status,
                    itemStyle: {
                        color: getFarmColor(item.type, item.status)
                    }
                };
            }),
                         symbolSize: function(val) {
                 return Math.max(val[2] / 5, 8); // 根据面积调整大小，最小8像素，缩小显示比例
             },
            rippleEffect: {
                brushType: 'stroke',
                scale: 2.5,
                period: 4
            },
                         label: {
                 formatter: '{b}',
                 position: 'right',
                 show: false,
                 fontSize: 10,
                 color: '#fff'
             },
            itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(25, 186, 139, 0.5)'
            }
        }]
    };

    myChart.setOption(option);
    window.addEventListener("resize", function() {
        myChart.resize();
    });
})();