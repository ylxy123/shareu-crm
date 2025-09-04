//函数：table1(total,table_x,table_y,all_width,all_height,line_no)
//功能：生成相应的柱状图
//参数含义(传递的数组，横坐标，纵坐标，柱子的厚度，柱子的宽度，图表的宽度，图表的高度,图表的类型)

function table1(total, table_x, table_y, thickness, table_width, all_width, all_height, table_type)
{
  var result = "";

  var tmdColor1 = new Array();

  tmdColor1[0] = "#9999FF";
  tmdColor1[1] = "#800080";
  tmdColor1[2] = "#FF0000";
  tmdColor1[3] = "#cff4f3";
  tmdColor1[4] = "#d9d9e5";
  tmdColor1[5] = "#ffc7ab";
  tmdColor1[6] = "#ecffb7";

  var tmdColor2 = new Array();

  tmdColor2[0] = "#9999FF";
  tmdColor2[1] = "#800080";
  tmdColor2[2] = "#FF0000";
  tmdColor2[3] = "#33cccc";
  tmdColor2[4] = "#666699";
  tmdColor2[5] = "#993300";
  tmdColor2[6] = "#99cc00";

  var tb_color = new Array(tmdColor1,tmdColor2);

  var line_color = "#848484";

  var left_width = 40;

  var length = thickness/2;

  var total_no = total[0].length;

  var temp1 = 0;
  var temp2, temp3, temp4;

  for(var i = 0; i<total_no; i++)
  {
    if(temp1<total[0][i])
    {
      temp1 = total[0][i];//取出最大的值
    }
  }

  temp1 = parseInt(temp1.toString());

  if(temp1 > 9)
  {
    temp2 = temp1.toString().substr(1,1)

    if(temp2 > 4)
    {
      temp3 = (parseInt((temp1/(Math.pow(10,(temp1.toString().length-1)))).toString())+1)*Math.pow(10,(temp1.toString().length-1));
    }
    else
    {
      temp3 = (parseInt((temp1/(Math.pow(10,(temp1.toString().length-1)))).toString())+0.5)*Math.pow(10,(temp1.toString().length-1));
    }
  }
  else
  {
    if(temp1 > 4)
      temp3 = 10; 
    else 
      temp3 = 5;
  }

  temp4 = temp3;

  //柱状图的背景色
  result += "<v:rect id='_x0000_s1027' alt='' style='position:absolute;left:" + (table_x+left_width) + "px;top:" + table_y + "px;width:" + all_width + "px;height:" + all_height + "px;z-index:-1' fillcolor='#C0C0C0' stroked='f'></v:rect>";
  //画横竖坐标
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + (table_y+all_height) + "px' to='" + (table_x+all_width+left_width) + "px," + (table_y+all_height) + "px'/>";
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + table_y + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height) + "px'/>";

  switch (table_type)
  {
    case "A":

    var table_space = (all_width-table_width*total_no)/total_no;
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px,"+ table_y + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height) + "px' strokecolor='" + line_color + "'/>";
    
    for(var i=0;i<=all_height-1;i+= all_height/5)
    {
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width)+ "px," + (table_y+all_height-i) + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height-i) +"px' strokecolor='" + line_color + "'/>";
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + (table_y+all_height-i) + "px' to='" + (table_x+all_width+left_width) + "px," + (table_y+all_height-i) + "px' strokecolor='" + line_color + "'/>";
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+(left_width-15)) + "px," + (table_y+i) + "px' to='" + (table_x+left_width) + "px," + (table_y+i) + "px'/>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + table_x + "px;top:" + (table_y+i) + "px;width:" + left_width + "px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>" + temp4 + "</td></tr></table></v:textbox></v:shape>";
      temp4 = temp4-temp3/5;
    }
    for(var i=0;i<total_no;i++)
    {
      
      var temp_space = table_x + left_width + table_space / 2 + table_space * i + table_width * i;		
      result += "<v:rect id='_x0000_s1025' title='" + total[0][i] + "万元' alt='' style='position:absolute;left:";
      result += temp_space;
      result += "px;top:";
      result += table_y + all_height * (1 - (total[0][i] / temp3));
      result += "px;width:" + table_width + "px;height:" + all_height * (total[0][i] / temp3) + "px;z-index:1' fillcolor='" + tb_color[1][i] + "'>";
      result += "<v:fill color2='" + tb_color[0][i] + "' rotate='t' type='gradient'/>";
      result += "<o:extrusion v:ext='view' backdepth='" + thickness + "pt' color='" + tb_color[1][i] + "' on='t'/>";
      result += "</v:rect>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + temp_space + "px;top:" + (table_y+all_height*(1-(total[0][i]/temp3))-25) + "px;width:60px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (temp_space-table_space/2) + "px;top:" + (table_y+all_height+1) + "px;width:" + (table_space+table_width) + "px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='center'>" + total[1][i] + "</td></tr></table></v:textbox></v:shape>";
    }
    
    break;
  case "B":
    var table_space = (all_width-table_width*total_no)/total_no;
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px,"+ table_y + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height) + "px' strokecolor='" + line_color + "'/>";
    
    for(var i=0;i<=all_height-1;i+= all_height/5)
    {
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width)+ "px," + (table_y+all_height-i) + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height-i) +"px' strokecolor='" + line_color + "'/>";
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + (table_y+all_height-i) + "px' to='" + (table_x+all_width+left_width) + "px," + (table_y+all_height-i) + "px' strokecolor='" + line_color + "'/>";
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+(left_width-15)) + "px," + (table_y+i) + "px' to='" + (table_x+left_width) + "px," + (table_y+i) + "px'/>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + table_x + "px;top:" + (table_y+i) + "px;width:" + left_width + "px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>" + temp4 + "</td></tr></table></v:textbox></v:shape>";
      temp4 = temp4-temp3/5;
    }
    for(var i=0;i<total_no;i++)
    {
      
      var temp_space = table_x + left_width + table_space / 2 + table_space * i + table_width * i;		
      result += "<v:rect id='_x0000_s1025' title='" + total[0][i] + "' alt='' style='position:absolute;left:";
      result += temp_space;
      result += "px;top:";
      result += table_y + all_height * (1 - (total[0][i] / temp3));
      result += "px;width:" + table_width + "px;height:" + all_height * (total[0][i] / temp3) + "px;z-index:1' fillcolor='" + tb_color[1][0] + "'>";
      result += "<v:fill color2='" + tb_color[0][0] + "' rotate='t' type='gradient'/>";
      result += "<o:extrusion v:ext='view' backdepth='" + thickness + "pt' color='" + tb_color[1][0] + "' on='t'/>";
      result += "</v:rect>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + temp_space + "px;top:" + (table_y+all_height*(1-(total[0][i]/temp3))-25) + "px;width:60px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (temp_space-table_space/2) + "px;top:" + (table_y+all_height+1) + "px;width:" + (table_space+table_width) + "px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='center'>" + total[1][i] + "</td></tr></table></v:textbox></v:shape>";
    }
    /*
    var table_space = (all_height - table_width * total_no) / total_no;
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + (table_y+all_height) + "px' to='" + (table_x+left_width+all_width) + "px," + (table_y+all_height) + "px' strokecolor='" + line_color + "'/>";
    for(var i=0;i<=all_width-1;i +=all_width/5)
    {
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width+i) + "px," + (table_y+all_height) + "px' to='" + (table_x+left_width+i) + "px," + (table_y+all_height) + "px' strokecolor='" + line_color + "'/>";
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width+i) + "px," + (table_y+all_height) + "px' to='" + (table_x+left_width+i) + "px," + table_y + "px' strokecolor='" + line_color + "'/>";
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width+i+all_width/5) + "px," + (table_y+all_height) + "px' to='" + (table_x+left_width+i+all_width/5) + "px," + (table_y+all_height+15) + "px'/>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x+left_width+i+all_width/5-left_width) + "px;top:" + (table_y+all_height) + "px;width:" + left_width + "px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>" + temp4 + "</td></tr></table></v:textbox></v:shape>";
      temp4 = temp4 - temp3 / 5;
    }*/

  //画类型为B的柱形图
    /*
    for(var i = 0; i < total_no; i++)
    {
      var temp_space = table_space/2 + table_space * i + table_width * i;
      result += "<v:rect id='_x0000_s1025' alt='' style='position:absolute;left:" + (table_x + left_width) + "px;top:" + (table_y + temp_space) + "px;width:" + all_width * (total[0][i] / temp3) + "px;height:" + table_width + "px;z-index:1' fillcolor='" + tb_color[1][0] + "'><v:fill color2='" + tb_color[0][0] + "' rotate='t' angle='-90' focus='100%' type='gradient'/><o:extrusion v:ext='view' backdepth='" + thickness + "pt' color='" + tb_color[1][0] + "' on='t'/></v:rect>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + left_width + all_width * (total[0][i] / temp3) + thickness / 2) + "px;top:" + (table_y + temp_space - 5) + "px;width:" + (table_space + 15) + "px;height:20px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='center'>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x - 20) + "px;top:" + (table_y + temp_space -5) + "px;width:" + (left_width + 20) + "px;height:20px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>"+ total[1][i] + "</td></tr></table></v:textbox></v:shape>";
    }*/
  }
  return result;
}

//函数：table(2total,table_x,table_y,all_width,all_height,line_no,XSign,YSign,Unit,pointNum)
//功能：生成相应的折线图
//参数含义(传递的数组，横坐标，纵坐标，图表的宽度，图表的高度,折线条数,X轴标记,Y轴标记,单位)
function table2(total, table_x, table_y, all_width, all_height, line_no, XSign, YSign, Unit, pointNum)
{
  var result = "";
  //var line_color = "#69f";
  var line_color = "#BDB5A6";
  var left_width = 40;
  var total_no = 0;

  var total_no = pointNum;

  var temp1, temp2, temp3;
  temp1 = 0;
  for (var i = 1; i < total_no; i++)
  {
    for(var j = 1; j <= line_no; j++)
    {
      if(temp1 < total[j][i])
        temp1 = total[j][i];
    }
  }

  temp1 = parseInt(temp1);

  if(temp1 > 9)
  {
    temp2 = temp1.toString().substr(1,1);
    if(temp2 > 4)
    {
      temp3 = (parseInt(temp1/(Math.pow(10,(temp1.toString().length-1))))+1)*Math.pow(10,(temp1.toString().length-1));
    }
    else
    {
      temp3 = (parseInt(temp1/(Math.pow(10,(temp1.toString().length-1))))+0.5)*Math.pow(10,(temp1.toString().length-1));
    }
  }
  else
  {
    if(temp1 > 4)
    {
      temp3 = 10; 
    }
    else
    {
      temp3 = 5;
    }
  }

  temp4 = temp3;

  result += "<span style='position:absolute;font:12;left:" + (table_x + left_width - 35) + "px;top:" + (table_y - 30) + "px;width:70;word-break:break-all'>" + YSign + "</span>"

  result += "<span style='position:absolute;font:12;left:" + (table_x + left_width + all_width + 10) + "px;top:" + (table_y + all_height + 5) + "px;width:40;word-break:break-all'>" + XSign + "</span>"

  result += "<v:rect id='_x0000_s1027' alt='' style='position:absolute;left:" + (table_x + left_width) + "px;top:" + table_y + "px;width:" + all_width + "px;height:" + all_height + "px;z-index:-1' fillcolor='#9cf' stroked='f'><v:fill rotate='t' angle='-45' focus='100%' type='gradient'/></v:rect>";

  //画5条横线
  for(var i=0;i<all_height;i += all_height/5)
  {
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + left_width + length) + "px," + (table_y + all_height - length - i) + "px' to='" + (table_x + all_width + left_width) + "px," + (table_y + all_height - length - i) + "px' strokecolor='" + line_color + "'/>";
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + (left_width - 15)) + "px," + (table_y + i) + "px' to='" + (table_x + left_width) + "px," + (table_y + i) + "px'/>";
    result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + table_x + "px;top:" + (table_y + i) + "px;width:" + left_width + "px;height:20px;z-index:1'>";
    result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>" + temp4 + "</td></tr></table></v:textbox></v:shape>";
    temp4 = temp4 - temp3/5;
  }

  //画竖刻度线
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + left_width) + "px," + (table_y + all_height) + "px' to='" + (table_x + all_width + left_width + 10) + "px," + (table_y + all_height) + "px'><v:stroke startarrow=none endarrow=classic /></v:line>";
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + left_width) + "px," + (table_y - 10) + "px' to='" + (table_x + left_width) + "px," + (table_y + all_height) + "px'><v:stroke startarrow=none endarrow=classic /></v:line>";

  //画折线
  var tmpStr = "";
  for(i = 1; i <= line_no; i++)
  {
    var re = /,/g;
    tmpStr += ",[\"" + total[i][0].replace(re,"\",\"") + "\"]";
  }
  tmpStr = tmpStr.substr(1,tmpStr.length-1);

  var line_code = eval("new Array(" + tmpStr + ")");

  for(var j = 1; j <= line_no; j++)
  {
    for(var i = 1; i < total_no-1; i++)
    {
      if(total[j][i] && total[j][i+1])
      {
        var x1 = table_x + left_width + all_width * (i - 1)/(total_no-1);
        var y1 = table_y + (temp3 - total[j][i]) * (all_height/temp3);
        var x2 = table_x + left_width + all_width * i/(total_no-1);
        var y2 = table_y + (temp3 - total[j][i+1]) * (all_height/temp3);

        result += "<v:line id='_x0000_s1025' alt='' style='position:absolute;left:0;text-align:left;top:0;z-index:1' from='" + x1 + "px," + y1 + "px' to='" + x2 + "px," + y2 + "px' coordsize='21600,21600' strokecolor='" + line_code[j-1][0] + "' strokeweight='" + line_code[j-1][1] + "'>";

        switch (parseInt(line_code[j-1][2]))
        {
          case 1:
            break;
          case 2:
            result += "<v:stroke dashstyle='1 1'/>";
            break;
          case 3:
            result += "<v:stroke dashstyle='dash'/>";
            break;
          case 4:
            result += "<v:stroke dashstyle='dashDot'/>";
            break;
          case 5:
            result += "<v:stroke dashstyle='longDash'/>";
            break;
          case 6:
            result += "<v:stroke dashstyle='longDashDot'/>";
            break;
          case 7:
            result += "<v:stroke dashstyle='longDashDotDot'/>";
            break;
        }

        result += "</v:line>";

        switch (parseInt(line_code[j-1][3]))
        {
          case 1:
            break;
          case 2:
            result += "<v:rect id='_x0000_s1027' style='position:absolute;left:" + (x1 - 2) + "px;top:" + (y1 - 2) + "px;width:4px;height:4px; z-index:2' fillcolor='" + line_code[j-1][0] + "' strokecolor='" + line_code[j-1][0] + "' title=" + total[j][i] + Unit + " />";
            break;
          case 3:
            result += "<v:oval id='_x0000_s1026' style='position:absolute;left:" + (x1 - 2) + "px;top:" + (y1 - 2) + "px;width:4px;height:4px;z-index:1' fillcolor='" + line_code[j-1][0] + "' strokecolor='" + line_code[j-1][0] + "' title=" + total[j][i] + Unit + " />";
            break;
        }
       switch (parseInt(line_code[j-1][3]))//最后一个点
       {
        case 1:
          break;
        case 2:
          result += "<v:rect id='_x0000_s1027' style='position:absolute;left:" + (x2 - 2) + "px;top:" + (y2 - 2) + "px;width:4px;height:4px; z-index:2' fillcolor='" + line_code[j-1][0] + "' strokecolor='" + line_code[j-1][0] + "' title=" + total[j][i+1] + Unit + " />";
          break;
        case 3:
          result += "<v:oval id='_x0000_s1026' style='position:absolute;left:" + (x2 - 2) + "px;top:" + (y2 - 2) + "px;width:4px;height:4px;z-index:1' fillcolor='" + line_code[j-1][0] + "' strokecolor='" + line_code[j-1][0] + "' title=" + total[j][i+1] + Unit + " />";
          break;
        }
      }
    }
  }

  //画横刻度线
  for(var i=0;i<total_no-1;i++)
  {
    if(i != 0)
    {
      result += "<v:line id='_x0000_s1027' title = '" + total[0][i] + "' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px," + (table_y) + "px' to='" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px," + (table_y + all_height) + "px' strokecolor='" + line_color + "'/>";
    }
    if (total_no > 10)
    {
      if (i%2 == 0)
      {
        result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px," + (table_y + all_height) + "px' to='" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px," + (table_y + all_height + 15) + "px'/>";
        result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px;top:" + (table_y + all_height) + "px;width:" + (all_width/(total_no-1)*2) + "px;height:20px;z-index:1'>";
        result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%' title='" + total[0][i] + "'><tr><td align='left'>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";
      }
    }
    else
    {
      result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px," + (table_y + all_height) + "px' to='" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px," + (table_y + all_height + 15) + "px'/>";
      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + left_width + all_width * (i)/(total_no-1)) + "px;top:" + (table_y + all_height) + "px;width:" + (all_width/(total_no-1)) + "px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%' title='" + total[0][i] + "'><tr><td align='left'>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";
    }
  }

  //画提示框及某条颜色所代表的含义
  var tb_height = 20
  result += "<v:rect id='_x0000_s1025' style='position:absolute;left:" + (table_x + all_width + 25) + "px;top:" + table_y + "px;width:110px;height:" + (line_no * tb_height + 20) + "px;z-index:1'/>";
  for(var i=0;i<line_no;i++)
  {
    result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + all_width + 30) + "px;top:" + (table_y + 10+(i) * tb_height) + "px;width:80px;height:" + tb_height + "px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='left'>" + line_code[i][4] + "</td></tr></table></v:textbox></v:shape>";
    result += "<v:rect id='_x0000_s1040' alt='' style='position:absolute;left:" + (table_x + all_width + 110) + "px;top:" + (table_y + 10+(i) * tb_height + 4) + "px;width:20px;height:15px;z-index:1' fillcolor='" + line_code[i][0] + "'><v:fill color2='" + line_code[i][0] + "' rotate='t' focus='100%' type='gradient'/></v:rect>";
  }
  return result;

}

//函数：table3(total, table_x, table_y, all_width, all_height, table_type)
//功能：生成相应的圆饼图
//参数含义(标题，传递的数组，横坐标，纵坐标，图表的宽度，图表的高度，图表的类型)
function table3(total, table_x, table_y, all_width, all_height, sUsrGid)
{
  var result = "";

  var tmdColor1 = new Array();

  tmdColor1[0] = "#d1ffd1";
  tmdColor1[1] = "#ffbbbb";
  tmdColor1[2] = "#ffe3bb";
  tmdColor1[3] = "#cff4f3";
  tmdColor1[4] = "#d9d9e5";
  tmdColor1[5] = "#ffc7ab";
  tmdColor1[6] = "#ecffb7";

  var tmdColor2 = new Array();

  tmdColor2[0] = "#00ff00";
  tmdColor2[1] = "#ff0000";
  tmdColor2[2] = "#ff9900";
  tmdColor2[3] = "#33cccc";
  tmdColor2[4] = "#666699";
  tmdColor2[5] = "#993300";
  tmdColor2[6] = "#99cc00";

  var tb_color = new Array(tmdColor1, tmdColor2);
  var tb_height = 30;
  var total_no = total[0].length;
  var totalpie = 0;

  for(var i = 0; i < total_no; i++)
  {
    totalpie += total[1][i];//得到总数
  }

  var PreAngle = 0;

  for(var i = 0; i < total_no; i++)
  {
    result += "<v:shape id='_x0000_s1025' title='"+ total[0][i] + ":" + total[1][i] +"万元' style='position:absolute;left:" + table_x + "px;top:" + table_y + "px;width:" + all_width + "px;height:" + all_height + "px;z-index:1' coordsize='1500,1400' o:spt='100' adj='0,,0' path='m750,700ae750,700,750,700," + parseInt(23592960*PreAngle) + "," + parseInt(23592960*total[1][i]/totalpie) + "xe' fillcolor='" + tb_color[0][i] + "' strokecolor='#FFFFFF' href='__ExplainModule?URL=BLJY_LesseeList&FullStore=yes&Fstore=" + total[2][i] + "&FFloor=&usrgid=" + sUsrGid + "' target=_blank><v:fill color2='" + tb_color[1][i] + "' rotate='t' focus='100%' type='gradient'/><v:stroke joinstyle='round'/><v:formulas/><v:path o:connecttype='segments'/></v:shape>";
    PreAngle += total[1][i] / totalpie;
  }

  //画提示框及某条颜色所代表的含义
  var tb_height = 20
  result += "<v:rect id='_x0000_s1025' style='position:absolute;left:" + (table_x + all_width + 25) + "px;top:" + table_y + "px;width:110px;height:" + (total_no * tb_height + 20) + "px;z-index:1'/>";
  for(var i=0;i<total_no;i++)
  {
    result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + all_width + 30) + "px;top:" + (table_y + 10+(i) * tb_height) + "px;width:80px;height:" + tb_height + "px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='left'>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";
    result += "<v:rect id='_x0000_s1040' alt='' style='position:absolute;left:" + (table_x + all_width + 110) + "px;top:" + (table_y + 10+(i) * tb_height + 4) + "px;width:20px;height:15px;z-index:1' fillcolor='" + tb_color[0][i] + "'><v:fill color2='" + tb_color[1][i] + "' rotate='t' focus='100%' type='gradient'/></v:rect>";
  }

  var pie = 3.14159265358979;
  var TempPie = 0;
  for(var i=0;i<total_no;i++)
  {
    var TempAngle = pie * 2 * (total[1][i] / (totalpie * 2) + TempPie);
    var x1 = table_x + all_width/2 + Math.cos(TempAngle) * all_width * 3/8;
    var y1 = table_y + all_height/2 - Math.sin(TempAngle) * all_height * 3/8;
    var x2 = table_x + all_width/2 + Math.cos(TempAngle) * all_width * 5/8;
    var y2 = table_y + all_height/2 - Math.sin(TempAngle) * all_height * 5/8;

    if(x2 > table_x + all_width/2)
    {
      x3 = x2 + 5;
      x4 = x3;
    }
    else
    {
      x3 = x2 - 5;
      x4 = x3 - 80;
    }

    result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (x1 - 2) + "px;top:" + (y1 - 2) + "px;width:50px;height:20px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>" + Math.round(parseFloat(total[1][i] * 100/ totalpie)*100)/100 + "%</td></tr></table></v:textbox></v:shape>"
    TempPie += total[1][i]/totalpie;
  }
  return result;
}

//函数：table4(total,table_x,table_y,all_width,all_height,line_no,XSign,YSign,Unit)
//功能：生成相应的柱状图
//参数含义(标题，柱状图左边的含义，右边的含义，传递的数组[为一个三维数组，第一维为左边柱状图数组，第二维为右边柱状图数组，第三维为名称数组]，横坐标，纵坐标，柱子的厚度，柱子的宽度，图表的宽度，图表的高度，X柱标记，Y柱标记，单位)

function table4(leftmean, rightmean, total, table_x, table_y, thickness, table_width, all_width, all_height, XSign, YSign, Unit)
{
  var result = "";

  var left_color = "#9999FF";
  var right_color = "#800080";
  var right2_color = "#FF0000";

  //var left_color = "#FFFF95";
  //var right_color = "#FFBD8D";

  var line_color = "#848484";

  //var line_color = "#69f";

  var left_width = 40;

  var length = thickness/2;

  var total_no = total[0].length;

  var temp1 = 0;
  var temp2, temp3, temp4;

  for (var i = 0; i < total_no; i++)
  {
    for(var j = 0; j <= 1; j++)
    {
      if(temp1 < total[j][i])
        temp1 = total[j][i];
    }
  }

  temp1 = parseInt(temp1.toString());

  if(temp1 > 9)
  {
    temp2 = temp1.toString().substr(1,1)

    if(temp2 > 4)
    {
      temp3 = (parseInt((temp1/(Math.pow(10,(temp1.toString().length-1)))).toString())+1)*Math.pow(10,(temp1.toString().length-1));
    }
    else
    {
      temp3 = (parseInt((temp1/(Math.pow(10,(temp1.toString().length-1)))).toString())+0.5)*Math.pow(10,(temp1.toString().length-1));
    }
  }
  else
  {
    if(temp1 > 4)
      temp3 = 10; 
    else 
      temp3 = 5;
  }

  temp4 = temp3;

  //柱状图的背景色
  result += "<v:rect id='_x0000_s1027' alt='' style='position:absolute;left:" + (table_x+left_width) + "px;top:" + table_y + "px;width:" + all_width + "px;height:" + all_height + "px;z-index:-1' fillcolor='#C0C0C0' stroked='f'></v:rect>";
  //result += "<span style='position:absolute;font:12;left:" + (table_x + left_width - 35) + "px;top:" + (table_y - 30) + "px;width:70;word-break:break-all'>" + YSign + "</span>"
  //result += "<span style='position:absolute;font:12;left:" + (table_x + left_width + all_width-5) + "px;top:" + (table_y + all_height + 5) + "px;width:40;word-break:break-all'>" + XSign + "</span>"
  //画横竖坐标
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + (table_y+all_height) + "px' to='" + (table_x+all_width+left_width) + "px," + (table_y+all_height) + "px'></v:line>";//<v:stroke startarrow=none endarrow=classic />
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + table_y + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height) + "px'></v:line>";//<v:stroke startarrow=none endarrow=classic />

  var table_space = (all_width-table_width*total_no)/total_no;
  result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px,"+ table_y + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height) + "px' strokecolor='" + line_color + "'/>";

  for(var i=0;i<=all_height-1;i+= all_height/5)
  {
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width)+ "px," + (table_y+all_height-i) + "px' to='" + (table_x+left_width) + "px," + (table_y+all_height-i) +"px' strokecolor='" + line_color + "'/>";
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+left_width) + "px," + (table_y+all_height-i) + "px' to='" + (table_x+all_width+left_width) + "px," + (table_y+all_height-i) + "px' strokecolor='" + line_color + "'/>";
    result += "<v:line id='_x0000_s1027' alt='' style='position:absolute;left:0;text-align:left;top:0;flip:y;z-index:-1' from='" + (table_x+(left_width-15)) + "px," + (table_y+i) + "px' to='" + (table_x+left_width) + "px," + (table_y+i) + "px'/>";
    result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + table_x + "px;top:" + (table_y+i) + "px;width:" + left_width + "px;height:20px;z-index:1'>";
    result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='right'>" + temp4 + "</td></tr></table></v:textbox></v:shape>";
    temp4 = temp4-temp3/5;
  }
  for(var i=0;i<total_no;i++)
  {
      if (total[0][i] != 0 || total[1][i] != 0|| total[2][i] != 0)
      {
        var temp_space = table_x + left_width + table_space / 3 + table_space * i + table_width * i;
        //对应柱图
        result += "<v:rect id='_x0000_s1025' title='" + total[0][i] + Unit + "' style='position:absolute;left:" + temp_space + "px;top:" + (table_y + all_height * (1 - (total[0][i] / temp3))) + "px;width:" + table_width + "px;height:" + all_height * (total[0][i] / temp3) + "px;z-index:1' fillcolor='" + left_color + "'><v:fill color2='" + left_color + "' rotate='t' type='gradient'/><o:extrusion v:ext='view' backdepth='" + thickness + "pt' color='" + left_color + "' on='t'/></v:rect>";
      
	    result += "<v:rect id='_x0000_s1025' title='" + total[1][i] + Unit + "' style='position:absolute;left:" + (temp_space + table_width) + "px;top:" + (table_y + all_height * (1 - (total[1][i] / temp3))) + "px;width:" + table_width + "px;height:" + all_height * (total[1][i] / temp3) + "px;z-index:1' fillcolor='" + right_color + "'><v:fill color2='" + right_color + "' rotate='t' type='gradient'/><o:extrusion v:ext='view' backdepth='" + thickness + "pt' color='" + right_color + "' on='t'/></v:rect>";

	  result += "<v:rect id='_x0000_s1025' title='" + total[2][i] + Unit + "' style='position:absolute;left:" + (temp_space + 2 * table_width ) + "px;top:" + (table_y + all_height * (1 - (total[2][i] / temp3))) + "px;width:" + table_width + "px;height:" + all_height * (total[2][i] / temp3) + "px;z-index:1' fillcolor='" + right2_color + "'><v:fill color2='" + right2_color + "' rotate='t' type='gradient'/><o:extrusion v:ext='view' backdepth='" + thickness + "pt' color='" + right2_color + "' on='t'/></v:rect>";
      
	  //对应表示数量
	  result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + temp_space + "px;top:" + (table_y+all_height*(1-(total[0][i]/temp3))-25) + "px;width:60px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td>" + total[0][i] + "</td></tr></table></v:textbox></v:shape>";

      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (temp_space + table_width ) + "px;top:" + (table_y+all_height*(1-(total[1][i]/temp3))-25) + "px;width:60px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td>" + total[1][i] + "</td></tr></table></v:textbox></v:shape>";

      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (temp_space + 2 * table_width ) + "px;top:" + (table_y+all_height*(1-(total[2][i]/temp3))-25) + "px;width:60px;height:20px;z-index:1'>";
      result += "<v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td>" + total[2][i] + "</td></tr></table></v:textbox></v:shape>";

      result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (temp_space-table_space/2) + "px;top:" + (table_y+all_height+1) + "px;width:" + (table_space+3 *table_width) + "px;height:20px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='center'>" + total[3][i] + "</td></tr></table></v:textbox></v:shape>";
      }
  }

  //画柱形颜色所代表的含义
  //var tb_height = 20;
  //result += "<v:rect id='_x0000_s1025' style='position:absolute;left:" + (table_x + all_width + 25) + "px;top:" + table_y + "px;width:90px;height:" + (2 * tb_height + 20) + "px;z-index:1'/>";

  //result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + all_width + 30) + "px;top:" + (table_y + 10) + "px;width:60px;height:" + tb_height + "px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='left'>" + leftmean + "</td></tr></table></v:textbox></v:shape>";
  //result += "<v:rect id='_x0000_s1040' alt='' style='position:absolute;left:" + (table_x + all_width + 85) + "px;top:" + (table_y + 10 + 4) + "px;width:20px;height:15px;z-index:1' fillcolor='" + left_color + "'><v:fill color2='" + left_color + "' rotate='t' focus='100%' type='gradient'/></v:rect>";

  //result += "<v:shape id='_x0000_s1025' type='#_x0000_t202' alt='' style='position:absolute;left:" + (table_x + all_width + 30) + "px;top:" + (table_y + 10 + tb_height) + "px;width:60px;height:" + tb_height + "px;z-index:1'><v:textbox inset='0px,0px,0px,0px'><table cellspacing='3' cellpadding='0' width='100%' height='100%'><tr><td align='left'>" + rightmean + "</td></tr></table></v:textbox></v:shape>";
  //result += "<v:rect id='_x0000_s1040' alt='' style='position:absolute;left:" + (table_x + all_width + 85) + "px;top:" + (table_y + 10 + tb_height + 4) + "px;width:20px;height:15px;z-index:1' fillcolor='" + right_color + "'><v:fill color2='" + right_color + "' rotate='t' focus='100%' type='gradient'/></v:rect>";

  return result;
}