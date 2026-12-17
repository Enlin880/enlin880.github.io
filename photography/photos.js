// 只编辑下面的 photos 和 stories 两个列表。保留方括号，每条记录以英文逗号分隔。
// 第一张真实照片加入后，全站自动关闭样片模式。顺序即展示顺序。
// src 从 photography 文件夹算起。thumb 可省略，缩略图用于照片墙，查看器总是打开 src。
// category 仅限 'film' 或 'digital'。collection 对应专题 id，留空也可以。
// featured 为 true 的第一张照片优先作为主图，建议选择横幅。alt 是读屏说明。
const photos = [
  // {src:'photos/film-001.jpg', alt:'照片内容', category:'film', collection:'trip-01', featured:true, camera:'', filmStock:'', iso:'', location:'', date:''},
  // {src:'photos/digital-001.jpg', alt:'照片内容', category:'digital', collection:'trip-01', featured:true},
];
// 同一专题可以同时收录两种照片，cover 可省略，默认使用专题内首张精选照片。
// id 用英文数字和短横线。没有关联照片的专题暂时不显示。
const stories = [
  {id:'coast',title:'Along the Pier',location:'',date:'',description:'A bench in the shade, a lighthouse and the last light on the water.'},
  {id:'city',title:'In Transit',location:'',date:'',description:'Street crossings, footbridges and the minutes between trains.'},
  {id:'leaves',title:'Light Through Leaves',location:'',date:'',description:'Red maple, yellow ginkgo and shadows on a wall.'},
  {id:'road',title:'The Road to the Sea',location:'',date:'',description:'Past a windmill and down an empty road to the shoreline.'},
  // {id:'trip-01',title:'专题名称',location:'地点',date:'日期',description:'一句话简介',cover:'photos/film-001.jpg'},
];
