if (navigator.appName != "Microsoft Internet Explorer") {
	promptNavigator();
	location.replace("javascript:promptNavigator();");
}

function promptNavigator() {
	document.open("text/html");
	document.write("请使用Microsoft Internet Explorer");
	document.write("<p>您当前使用的是");
	document.write("<br>应用程序: " + navigator.appName);
	document.write("<br>版本: " + navigator.appVersion);
	document.write("<br>程序代码: " + navigator.appCodeName);
	document.close();
}

function isDefined(obj) {
	if (obj == undefined)
		return false;
	if (obj == null)
		return false;
	if (typeof obj == "number")
		return !isNaN(obj);
	var con = obj.constructor;
	if (con == Date)
		return !isNaN(obj);
	return true;
}

function isEmptyStr(str) {
	if (isDefined(str)) return str.length == 0;
	else return true;
}

function getAncestor(obj,TagName){
	var strTagName=TagName.toUpperCase();
	var objUpper=obj.parentElement;
	while(objUpper){
		if(objUpper.tagName==strTagName) break;
		objUpper=objUpper.parentElement;
	}
	return objUpper;
}

function getProperties(obj) {
	var s = "";
	for (var x in obj) s += "name="+x+" value="+obj[x]+"\n";
	return s;
}


/**
 * 格式化日期。
 * @param {Date} date				指定被格式化的日期。
 * @param {String} format			指定格式字符串。
 * @return {String}
 */
function formatDate(date, format) {
  format = format + "";
  var result = "";
  var i_format = 0;
  var c = "";
  var token = "";
  var y = date.getYear() + "";
  var M = date.getMonth() + 1;
  var d = date.getDate();
  var E = date.getDay();
  var H = date.getHours();
  var m = date.getMinutes();
  var s = date.getSeconds();
  var S = date.getMilliseconds();
  var yyyy, yy, MMM, MM, dd, hh, h, mm, ss, SSS, ampm, HH, H, KK, K, kk, k;
  var value = new Object();
  
  if (y.length < 4) {
    y = "" + (y - 0 + 1900);
  }
  value["y"] = "" + y;
  value["yyyy"] = y;
  value["yy"] = y.substring(2, 4);
  value["M"] = M;
  value["MM"] = LZ(M);
  value["MMM"] = MONTH_NAMES[M - 1];
  value["NNN"] = MONTH_NAMES[M + 11];
  value["d"] = d;
  value["dd"] = LZ(d);
  value["E"] = DAY_NAMES[E + 7];
  value["EE"] = DAY_NAMES[E];
  value["H"] = H;
  value["HH"] = LZ(H);
  
  if (H == 0) {
    value["h"] = 12;
  }
  else if (H > 12) {
    value["h"] = H - 12;
  }
  else {
    value["h"] = H;
  }
  
  value["hh"] = LZ(value["h"]);
  if (H > 11) {
    value["K"] = H - 12;
  }
  else {
    value["K"] = H;
  }
  
  value["k"] = H + 1;
  value["KK"] = LZ(value["K"]);
  value["kk"] = LZ(value["k"]);
  if (H > 11) {
    value["a"] = "PM";
  }
  else {
    value["a"] = "AM";
  }
  
  value["m"] = m;
  value["mm"] = LZ(m);
  value["s"] = s;
  value["ss"] = LZ(s);
  value["S"] = S;
  value["SSS"] = LZ2(S);
  
  while (i_format < format.length) {
    c = format.charAt(i_format);
    token = "";
    while ( (format.charAt(i_format) == c) && (i_format < format.length)) {
      token += format.charAt(i_format++);
    }
    if (value[token] != null) {
      result = result + value[token];
    }
    else {
      result = result + token;
    }
  }
  return result;
}
function LZ(x) {
  return (x < 0 || x > 9 ? "" : "0") + x
}
function LZ2(x) {
	if (x <= 9)
		return "00" + x;
	if (x < 99)
		return "0" + x;
	return "" + x;
}
var MONTH_NAMES = new Array('一月 ','二月 ','三月 ','四月 ','五月 ',
                            '六月 ','七月 ','八月 ','九月 ','十月 ',
                            '十一月 ','十二月 ','1月 ','2月 ','3月 ',
                            '4月 ','5月 ','6月 ','7月 ','8月 ','9月 ','10月 ',
                            '11月 ','12月');
var DAY_NAMES = new Array('星期日 ','星期一 ','星期二 ','星期三 ','星期四 ','星期五 ','星期六 ',
                          '日 ','一 ','二 ','三 ','四 ','五 ','六');

function formatNumber(srcStr,nAfterDot){
	var srcStr,nAfterDot;
	var resultStr,nTen;
	srcStr = ""+srcStr+"";
	strLen = srcStr.length;
	dotPos = srcStr.indexOf(".",0);
	if (dotPos == -1){
		resultStr = srcStr+".";
		for (i=0;i<nAfterDot;i++){resultStr = resultStr+"0";}
		return resultStr;
	}else if ((strLen - dotPos - 1) >= nAfterDot){
		nAfter = dotPos + nAfterDot + 1;
		nTen =1;
		for(j=0;j<nAfterDot;j++){nTen = nTen*10;}
		resultStr = Math.round(parseFloat(srcStr)*nTen)/nTen;
		return resultStr;
	}else{
		resultStr = srcStr;
		for (i=0;i<(nAfterDot - strLen + dotPos + 1);i++){resultStr = resultStr+"0";}
		return resultStr;
	}
} 

/**
 * 格式化数值。<br>
 *
 * <br>格式说明：<br>
 * <dl>
 * <dd>- “,”(半角的豆号) 如果有的话，看豆号到小数点（如果有的话）前有几位，则按几位划分整数部分
 * <dd>- “0”（数字零） 如果该位上没有数字，就补0
 * <dd>- “#”（井号） 如果该位上有数字就输出数字，没有则不输出
 * </dl>
 * @param {Number} numder				指定被格式化的数字。
 * @param {String} pattern				指定表示格式的字符串。
 * @return {String}
 */
function formatNumber2(number, pattern)
{

  //是否为负数
  var isNav = false;
  if (number < 0) {
    number = Math.abs(number);
	isNav = true;
  }

  var str = number.toString();
  var strInt;
  var strFloat;
  var formatInt;
  var formatFloat;
  if (/\./g.test(pattern)) {
    formatInt = pattern.split('.')[0];
    formatFloat = pattern.split('.')[1];
  } else {
    formatInt = pattern;
    formatFloat = null;
  }
  
  if (/\./g.test(str)) {
    if(formatFloat != null) {
  		var tempFloat = Math.round(parseFloat('0.' + str.split('.')[1]) * Math.pow(10, formatFloat.length))
  		  / Math.pow(10, formatFloat.length);
        if (number > 0)
  			strInt = (Math.floor(number) + Math.floor(tempFloat)).toString();
  		else
  			strInt = (Math.ceil(number) + Math.floor(tempFloat)).toString();
  		strFloat = /\./g.test(tempFloat.toString()) ? 
  		  tempFloat.toString().split('.')[1] : '0';                     
    } else {
  		strInt = Math.round(number).toString();
  		strFloat = '0';
    }
  } else {
    strInt = str;
    strFloat = '';
  }
  
  if (formatInt != null) {
    var outputInt = '';
    var zero = formatInt.match(/0*$/)[0].length;
    var comma = null;
    if(/,/g.test(formatInt)) {
      comma = formatInt.match(/,[^,]*/)[0].length - 1;
    }
    var newReg = new RegExp('(\\d{'+comma+'})','g');
    
    if(strInt.length < zero) {
      outputInt = new Array(zero + 1).join('0') + strInt;
      outputInt = outputInt.substr(outputInt.length - zero,zero)
    } else {
      outputInt = strInt;
    }
    
    var outputInt = outputInt.substr(0, outputInt.length % comma) + 
      outputInt.substring(outputInt.length % comma).replace(newReg, (comma != null ? ',' : '') + '$1')
    outputInt = outputInt.replace(/^,/,'');
    outputInt = outputInt.replace(/^-,/,'-');
    
    strInt = outputInt;
  }
  
  if (formatFloat != null) {
    var outputFloat = '';
    var zero = formatFloat.match(/^0*/)[0].length;
    
    if (strFloat.length < zero) {
      outputFloat = strFloat + new Array(zero + 1).join('0');
      outputFloat = outputFloat.substring(0,formatFloat.length);
      var outputFloat1 = outputFloat.substring(0, zero);
      var outputFloat2 = outputFloat.substring(zero, formatFloat.length);
      outputFloat = outputFloat1 + outputFloat2.replace(/0*$/, '');
    } else {
      outputFloat = strFloat.substring(0, formatFloat.length);
    }
    
    strFloat = outputFloat;
  } else {
    if (pattern != '' || (pattern == '' && strFloat == '0')) {
      strFloat = '';
    }
  }
  
  //是否为负数
  if (isNav) {
    return '-' + strInt + (strFloat == '' ? '' : '.' + strFloat);
  }
  else {
    return strInt + (strFloat == '' ? '' : '.' + strFloat);
  }
}

function RHashtable() {
	this.entries=[];
}
RHashtable.prototype={
	put: function(key,value) {
		var done=false;
		for (var i=0; i<this.entries.length;++i) {
			var entry=this.entries[i];
			if (entry.key==key) {entry.value=value; done=true; break;}
		}
		if (!done) {
			var entry={};
			entry.key=key;
			entry.value=value;
			this.entries[this.entries.length]=entry;
		}
	},
	get: function(key) {
		for (var i=0; i<this.entries.length;++i) {
			var entry=this.entries[i];
			if (entry.key==key) return entry.value;
		}
		return null;
	},
	values: function() {
		var a=[];
		for (var i=0; i<this.entries.length;++i) 
			a[a.length]=this.entries[i].value;
		return a;
	},
	inspect: function() {
		var s="";
		for (var i=0;i<this.entries.length;++i) {
			var entry=this.entries[i];
			s+=entry.key+"="+entry.value+"\n";
		}
		return s;
	}
}

function absLeft(obj) {
	var left = obj.offsetLeft;
	var objParent = obj.offsetParent;
	while ("BODY" != objParent.tagName) {
		if (objParent.currentStyle.overflow.toLowerCase() == "auto")
			left += objParent.offsetLeft;
		else
			left += objParent.offsetLeft - objParent.scrollLeft;
		objParent = objParent.offsetParent;
	}
	return left;
}

function absTop(obj) {
	var top = obj.offsetTop;
	var objParent = obj.offsetParent;
	while ("BODY" != objParent.tagName) {
		if (objParent.currentStyle.overflow.toLowerCase() == "auto")
			top += objParent.offsetTop;
		else
			top += objParent.offsetTop - objParent.scrollTop;
		objParent = objParent.offsetParent;
	}
	return top;
}

// 根据frame名查找frame。参数range=null表示顶级窗口
function getFrame(frameName, range) {
	var fra;
	if (!isDefined(range)) {
		range = window;
		while (range.parent != range.self) { 
			range = range.parent;
		}
	}
	if (!isDefined(range.frames)) {
		return null;
	}
	for (var i = 0; i < range.frames.length; i++) {
		if (range.frames[i].name == frameName) {
			return range.frames[i];
		}
		fra = getFrame(frameName, range.frames[i]);
		if (fra != null) { 
			return fra; 
		}
	}
}

function trimString(str) {
	return str.replace(/(^\s*)|(\s*$)/g, "");
}

/**  
 * 将String类型解析为Date类型.<br>
 *  
 * <br>parseDate('2006-1-1') return new Date(2006,0,1)<br>
 * parseDate(' 2006-1-1 ') return new Date(2006,0,1)<br>
 * parseDate('2006-1-1 15:14:16') return new Date(2006,0,1,15,14,16)<br>
 * parseDate(' 2006-1-1 15:14:16 ') return new Date(2006,0,1,15,14,16)<br>
 * parseDate('2006-1-1 15:14:16.254') return new Date(2006,0,1,15,14,16,254)<br>
 * parseDate(' 2006-1-1 15:14:16.254 ') return new Date(2006,0,1,15,14,16,254)<br>
 * parseDate('不正确的格式') retrun null<br>
 * @param {String} str				指定被解析的字符串。
 * @return {Date}
 */  
function parseDate(str){   
  if(typeof str == 'string'){   
    var results = str.match(/^ *(\d{4})[-|\.](\d{1,2})[-|\.](\d{1,2}) *$/);
    if(results && results.length>3)   
      return new Date(parseInt(results[1],10),parseInt(results[2],10) -1,parseInt(results[3],10));    
    results = str.match(/^ *(\d{4})[-|\.](\d{1,2})[-|\.](\d{1,2}) +(\d{1,2}):(\d{1,2}) *$/);
    if(results && results.length>5)   
      return new Date(parseInt(results[1],10),parseInt(results[2],10) -1,parseInt(results[3],10),parseInt(results[4],10),parseInt(results[5],10),0);    
    results = str.match(/^ *(\d{4})[-|\.](\d{1,2})[-|\.](\d{1,2}) +(\d{1,2}):(\d{1,2}):(\d{1,2}) *$/);   
    if(results && results.length>6)   
      return new Date(parseInt(results[1],10),parseInt(results[2],10) -1,parseInt(results[3],10),parseInt(results[4],10),parseInt(results[5],10),parseInt(results[6],10));    
    results = str.match(/^ *(\d{4})[-|\.](\d{1,2})[-|\.](\d{1,2}) +(\d{1,2}):(\d{1,2}):(\d{1,2})\.(\d{1,9}) *$/);   
    if(results && results.length>7)   
      return new Date(parseInt(results[1],10),parseInt(results[2],10) -1,parseInt(results[3],10),parseInt(results[4],10),parseInt(results[5],10),parseInt(results[6],10),parseInt(results[7],10));    
  }   
  return null;   
}   

// 分页. 将dataTable的内容按pchmm页高分页, 并在每页的页头插入表格的头n行
// dataTableId: 表的Id
// pchmm: 扣除了页上下边距后的页高, 单位mm
function paginate(dataTableId, pchmm, n) {
	var dt = document.getElementById(dataTableId);
	var pageContentHeight = parseInt(96*(pchmm-6)/25.4);
	var currentPageStart = 0;
	var oys = dt.rows;
	var pageCount = 0;
	var head=null;
	var foot=null;
	for (i = 0; i < oys.length-1; ++i) {
		var nextLineStart = absTop(oys[i+1]);
		if (nextLineStart-currentPageStart > pageContentHeight) {
			++pageCount;
			currentPageStart = absTop(oys[i]);
			if (n != null) for (k = n-1; k >= 0; --k) {
				head = dt.rows[k].cloneNode(true);
				if (k == 0) head.style.pageBreakBefore = "always";
				dt.tBodies[0].insertBefore(head, oys[i]);
			}
			foot = dt.rows[0].cloneNode(true);
			foot.firstChild.innerHTML = '<br>第 ' + pageCount + ' 页';
			foot.firstChild.align = 'center';
			foot.firstChild.className=null;
			foot.firstChild.style.fontSize = "9pt";
			dt.tBodies[0].insertBefore(foot, head);
		}
	}
	++pageCount;
	if (pageCount > 1) {
			foot = dt.rows[0].cloneNode(true);
			foot.firstChild.innerHTML = '<br>第 ' + pageCount + ' 页';
			foot.firstChild.align = 'center';
			foot.firstChild.className=null;
			foot.firstChild.style.fontSize = "9pt";
			dt.tBodies[0].insertBefore(foot);
	}
}

///////////////////////////////////////////////////////////////////////////////

/**
 * 提供OO编程的一些关于类的工具类。<br>
 *
 * <br>作为在JavaScript语言下进行OO编程的一个补充，提供了一系列关于类的一些增强功能。主要包括以下两个设计目的：<ol>
 * <li>提供基于属性实现的类标识，以解决在某些情况下语言提供的instanceof运算无效的问题。
 * <li>在解决内存泄露问题时，类（控件）设计者只要保证符合以下规范，调用者不用在每个页面编写专门的用于页面卸载时的释放对
 *象的函数。
 * </ol>
 *
 * <br>首先来看一段程序，其中构造了两个类ClassA和ClassB，其中ClassB从ClassA派生。这段程序包含了RClass所包含的大部分规范
 *写法，请注意其中加粗的部分：
 * <pre><code>function ClassA() {
 *   <b>RClass.initial(this, ClassA);</b>  //对ClassA的实例进行初始化。
 *   ...
 * }
 * <b>ClassA.CLSID = "com.hd123.rumba.ClassA";</b>  //定义ClassA的类标识，应确保在任何情况下的唯一。
 * 
 * ClassA.prototype.<b>destroying</b> = function () {
 *   ...
 * }
 * 
 * function ClassB() {
 *   ClassA.call();
 *   <b>RClass.initial(this, ClassA);</b>  //对ClassB的实例进行初始化。
 *   ...
 * }
 * <b>ClassB.CLSID = "com.hd123.rumba.ClassB";</b>  //定义ClassA的类标识，应确保在任何情况下的唯一。
 * 
 * ClassB.prototype.ClassA_destroying = ClassA.prototype.destroying;
 * ClassB.prototype.<b>destroying</b> = function () {
 *   this.ClassA_destroying();
 *   ...
 * }
 * </code></pre>
 *
 * 当需要判断是一个对象是否是指定类的实例，则可以通过调用{@link #instanceOf}方法，参加如下示例：<br>
 * <code>  if (RClass.instanceOf(obj, ClassA)) ...</code><br>
 * 但是需要注意的是，该方法只支持所有符合以上规范的类，对于环境所提供的类还不支持。<br>
 *
 * <br>为了防止内存泄露，定义类的时候，需要增加一个名为“destroying”的方法，应该在这个方法内写入相应的释放对象（破坏循
 *环引用）的语句。在绝大多数情况下，不需要显式的调用该方法。有两种情况：一、当一个类需要负责另外一个类的生命周期时，这
 *种情况下可以在destroying函数内部通过调用{@link #free}释放相应的对象，事实上其内部会尝试调用被释放对象的destroying函数
 *。二、当页面被卸载onunload时，在绝大多数情况下，不用写任何的语句，将会被自动释放。
 * 
 * @constructor
 * @author 李希明
 */
function RClass() {}

/** 用于类标识的属性名前缀。@type String @private */
RClass.PREFIX = "_CLASS_ID_";
/** 类标识常量名。@type String @private */
RClass.CONST_CLSID = "CLSID";

/** 对象实例注册表。@type Array @private */
RClass.instances = new Array();

/**
 * 初始化对象。此方法设计用于在指定类的构造函数中被调用。
 * @param {Object} obj						指定的对象实例。
 * @param {Function} clazz					指定obj的类。
 */
RClass.initial = function (obj, clazz) {
	if (!isDefined(obj)) return;
	if (!isDefined(clazz)) return;
	
	RClass.register(obj);
	
	var clsid = null;
	if (isDefined(clazz[RClass.CONST_CLSID]))
		clsid = clazz[RClass.CONST_CLSID];
	if (!isDefined(clsid)) return;
	
	var propName = RClass.PREFIX + clsid;
	if (!isDefined(obj[propName]))
		obj[propName] = propName;
}

/**
 * 判断指定的对象是否是指定类的一个实例。
 * @param {Object} obj						指定的对象实例。
 * @param {Function} clazz					指定obj的类。
 * @return {Boolean}
 */
RClass.instanceOf = function (obj, clazz) {
	if (!isDefined(obj)) return false;
	if (!isDefined(clazz)) return false;
	
	try {
		return isDefined(obj[RClass.PREFIX + clazz[RClass.CONST_CLSID]]);
	} catch (e) {
		return false;
	}
}

/**
 * 注册一个对象实例，只有经过注册的对象实例，才可能在页面unload时，被自动释放。不过，一般情况无需调用此方法，
 *{@link #initial}将会负责完成这项工作。
 * @param {Object} obj						指定被注册的对象实例。
 */
RClass.register = function (obj) {
	if (!isDefined(obj)) return;
	if (RClass.instances.indexOf(obj) >= 0) return;
	RClass.instances.push(obj);
}

/**
 * 尝试释放指定对象。<br>
 *
 * <br>如果对象实例具有destroying方法，则将会调用，并始终返回null。参见以下为典型的调用方法：<br>
 * <code>obj = RClass.free(obj);</code><br>
 *
 * <br>注：由JavaScript语言机制决定，这并不能保证真正的对象释放，除非调用者确保obj是最后一个对象的引用。
 * @param {Object} obj						指定被释放的对象。
 * @return {Object}							始终返回null。
 */
RClass.free = function (obj) {
	try {
		obj.destroying();
	} catch (e) {
	}
	return null;
}

/**
 * 从指定数据对象中读取指定属性的值。
 * @param {Object} data						指定数据对象，允许null。
 * @param {String} propName					指定的属性名。
 * @param {Object} defValue					指定默认取值。
 * @return {Object}
 */
RClass.read = function (data, propName, defValue) {
	try {
		if (data[propName] != undefined)
			return data[propName];
		else
			return defValue;
	} catch (e) {
		return defValue;
	}
}

/**
 * 页面body的onunload事件响应。其中将会将注册表中的所有对象实例尝试释放。<br>
 * 将被自动绑定到当前页body的onunload事件上。
 * @private
 */
RClass.unloadPage = function () {
	for (var i = 0; i < RClass.instances.length; i++)
		RClass.instances[i] = RClass.free(RClass.instances[i]);
	RClass.instances = null;
}

/** @private */
RClass.attachUnloadPage = function () {
	try {
		document.body.onunload = RClass.unloadPage;
	} catch (e) {
		setTimeout("RClass.attachUnloadPage();", 10);
	}
}
setTimeout("RClass.attachUnloadPage();", 0);

///////////////////////////////////////////////////////////////////////////////

/**
 * 创建一个XMLUtil对象。
 * @class XML工具对象。
 * @constructor
 * @author 李希明
 */
function XMLUtil() {
}

/**
 * 读取指定Element的Attribute值，字符串类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @return {String}
 */
XMLUtil.readAttrString = function (e, name) {
	return e.getAttribute(name);
}

/**
 * 写入指定Element的Attribute值，字符串类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @param {String} value			指定被写入的取值。
 */
XMLUtil.writeAttrString = function (e, name, value) {
	if (isDefined(value)) {
		var str = value;
		str = str.replace(/&/g, "&amp;");
		str = str.replace(/</g, "&lt;");
		str = str.replace(/>/g, "&gt;");
		str = str.replace(/\\/g, "&apos;");
		str = str.replace(/"/g, "&quot;");
		e.setAttribute(name, str);
	}
}

/**
 * 读取指定Element的Attribute值，整数类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @return {int}
 */
XMLUtil.readAttrInteger = function (e, name) {
	return e.getAttribute(name);
}

/**
 * 写入指定Element的Attribute值，整数类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @param {int} value				指定被写入的取值。
 */
XMLUtil.writeAttrInteger = function (e, name, value) {
	if (isDefined(value)) {
		var str = value;
		e.setAttribute(name, str);
	}
}

/**
 * 读取指定Element的Attribute值，十进制类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @return {float}
 */
XMLUtil.readAttrDecimal = function (e, name) {
	return e.getAttribute(name);
}

/**
 * 写入指定Element的Attribute值，十进制类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @param {float} value				指定被写入的取值。
 */
XMLUtil.writeAttrDecimal = function (e, name, value) {
	if (isDefined(value)) {
		var str = value;
		e.setAttribute(name, str);
	}
}

/**
 * 读取指定Element的Attribute值，日期类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @return {Date}
 */
XMLUtil.readAttrDate = function (e, name) {
	return parseDate(e.getAttribute(name));
}

/**
 * 写入指定Element的Attribute值，日期类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @param {Date} value				指定被写入的取值。
 */
XMLUtil.writeAttrDate = function (e, name, value) {
	if (isDefined(value)) {
		var str = formatDate(value, "yyyy.M.d H.mm.ss.SSS");
		e.setAttribute(name, str);
	}
}

/**
 * 读取指定Element的Attribute值，布尔类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @return {Boolean}
 */
XMLUtil.readAttrBoolean = function (e, name) {
	return e.getAttribute(name) == "T";
}

/**
 * 写入指定Element的Attribute值，布尔类型。
 * @param {IXMLDOMElement} e		指定包含属性的IXMLDOMElement。
 * @param {String} name				指定Attribute名。
 * @param {Boolean} value			指定被写入的取值。
 */
XMLUtil.writeAttrBoolean = function (e, name, value) {
	if (isDefined(value)) {
		var str = value ? "T" : "F";
		e.setAttribute(str);
	}
}

///////////////////////////////////////////////////////////////////////////////

/**
 * 创建一个数据格式化对象。
 * @class 数据格式化工具对象。其中提供了一组数据格式化显示的功能。
 *
 * @constructor
 * @author 李希明
 */
RFormatter = function () {
};

/** 模式取值，表示显示模式。@type String */
RFormatter.MODE_SHOW = "SHOW";
/** 模式取值，表示编辑模式。@type String */
RFormatter.MODE_EDIT = "EDIT";

/** 格式字符串，整数。@type Object */
RFormatter.FMT_INTEGER = {SHOW: "#,##0", EDIT: "0"};
/** 格式字符串，价格。@type Object */
RFormatter.FMT_PRICE = {SHOW: "#,##0.0000", EDIT: "0.0000"};
/** 格式字符串，金额。@type Object */
RFormatter.FMT_MONEY = {SHOW: "#,##0.00", EDIT: "0.00"};
/** 格式字符串，比率。@type Object */
RFormatter.FMT_RATE = {SHOW: "0.##", EDIT: "0.##"};
/** 格式字符串，数量。@type Object */
RFormatter.FMT_QUANTITY = {SHOW: "#,##0.###", EDIT: "0.###"};
/** 格式字符串，日期。@type Object */
RFormatter.FMT_DATE = {SHOW: "yyyy.M.d", EDIT: "yyyy.M.d"};
/** 格式字符串，时间。@type Object */
RFormatter.FMT_TIME = {SHOW: "H:mm:ss", EDIT: "H:mm:ss"};
/** 格式字符串，日期+时间。@type Object */
RFormatter.FMT_DATETIME = {SHOW: "yyyy.M.d H:mm:ss", EDIT: "yyyy.M.d H:mm:ss"};

/**
 * 格式化显示一个整数。
 * @param {Number} value				指定数值，整数。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatNumber2的有关说明。可选参数。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forInteger = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_INTEGER[mode2];
	if (isDefined(format))
		return formatNumber2(value, format);
	else
		return value;
}

/**
 * 格式化显示一个价格数值。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatNumber2的有关说明。可选参数。若不指定则默认为"#,##0.0000"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forPrice = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_PRICE[mode2];
	return formatNumber2(value, format);
}

/**
 * 格式化显示一个金额数值。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatNumber2的有关说明。可选参数。若不指定则默认为"#,##0.00"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forMoney = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_MONEY[mode2];
	return formatNumber2(value, format);
}

/**
 * 格式化显示一个比率数值。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatNumber2的有关说明。可选参数。若不指定则默认为"0.00"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forRate = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_RATE[mode2];
	return formatNumber2(value, format);
}

/**
 * 格式化显示一个数量数值。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatNumber2的有关说明。可选参数。若不指定则默认为"#,##0.###"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forQuantity = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_QUANTITY[mode2];
	return formatNumber2(value, format);
}

/**
 * 格式化显示一个日期数值，仅返回日期部分。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatDate的有关说明。可选参数。若不指定则默认为"yyyy.M.d"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forDate = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_DATE[mode2];
	return formatDate(value, format);
}

/**
 * 格式化显示一个日期数值，仅返回时间部分。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatDate的有关说明。可选参数。若不指定则默认为"H:mm:ss"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forTime = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_TIME[mode2];
	return formatDate(value, format);
}

/**
 * 格式化显示一个日期数值，仅返回日期+时间。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @param {String} formatStr			指定的格式化字符串，语法参见formatDate的有关说明。可选参数。若不指定则默认为"yyyy.M.d H:mm:ss"。
 * @param {String} mode					指定模式，取值参见常量RFormatter.MODE_*，默认为{@link #MODE_SHOW}。可选参数。
 * @return {String}
 */
RFormatter.forDateTime = function (value, formatStr, mode) {
	if (!isDefined(value)) return "";
	var mode2 = isDefined(mode) ? mode : RFormatter.MODE_SHOW;
	var format = isDefined(formatStr) ? formatStr : RFormatter.FMT_DATETIME[mode2];
	return formatDate(value, format);
}

/**
 * 格式化显示一个文本数值。
 * @param {Number} value				指定数值。若传入null、undefined以及NaN，则返回空字符串。
 * @return {String}
 */
RFormatter.forText = function (value) {
	if (!isDefined(value)) return "";
	return value;
}

///////////////////////////////////////////////////////////////////////////////

/**
 * 创建一个事件对象。
 * @class 类事件对象<br>
 *
 * <br>用于在OO编程中提供自定义事件的功能。<br>
 *
 * <br>对于某一个特定的事件一般情况下，必然有一个事件的发起者，这需要通过构造函数{@link #REvent}的参数sender指定。同时对
 *于一个特定的事件可以选择两种模式中的一种，这也是通过构造函数的参数multiHandler指定：<br>
 * <dl>
 * <dd><b>单一模式</b>。表示只能够同时绑定一个事件响应函数。
 * <dd><b>多模式</b>。表示可同时绑定多个事件响应函数，将根据绑定的顺序依次调用。
 * </dl>
 *
 * <br>作为事件的发起者，当需要触发所有绑定的函数被调用，之需要调用{@link #notify}即可。<br>
 *
 * <br>通过{@link #attach}将指定的函数与事件进行绑定，也可以通过{@link #detach}将取消指定的函数与事件的绑定。<br>
 *
 * <br>作为事件响应的函数内，可以通过<code>this</code>取得对应的事件对象，进而可以通过{@link #sender}取得事件发起者对象；
 *以及通过{@link #self}取得当前函数所属对象，所取得对象的本质是通过attach的参数owner所传入的。
 *
 * @constructor
 * @param {Object} sender				指定事件的发起者对象。
 * @param {Boolean} multiHandler		指定是否允许绑定多个事件。可选，默认为false，即只允许放入一个事件句柄。
 * @param {Function} handler			指定初始的事件相应函数。可选。
 * @author 李希明 
 */
function REvent(sender, multiHandler, handler) {
	RClass.initial(this, REvent);
	this.aSender = sender;
	this.multiHandler = false;
	if (isDefined(multiHandler))
		this.multiHandler = multiHandler;
	this.currentHandler = null;
	this.currentOwner = null;
	this.handlers = new Array();
	if (isDefined(handler))
		this.attach(handler);
}

/** 类标识 */
REvent.CLSID = "com.hd123.rumba.REvent";

/** 当前所属事件发起者对象。@type Object @private */
REvent.prototype.aSender = null;
/** 是否允许多函数绑定。@type Boolean @private */
REvent.prototype.multiHandler = false;
/** 当前被触发运行的函数。@type Function @private */
REvent.prototype.currentHandler = null;
/** 当前函数所有者对象。@type Object @private */
REvent.prototype.currentOwner = null;
/**
 * 所有绑定的函数。这是一个数组，每个元素的结构如下：<br>
 * <dl>
 * <dd>{@link Functioin} handler - 函数。
 * <dd>{@link Object} owner - 函数所有者对象。
 * </dl>
 * @type Array
 * @private
 */
REvent.prototype.handlers = new Array();

/**
 * 对象释放前被调用。
 */
REvent.prototype.destroying = function () {
	this.aSender = null;
	this.currentHandler = null;
	this.currentOwner = null;
	this.clearHandlers();
}

/**
 * 将指定函数绑定到事件。
 * @param {Function} handler			指定将被绑定的函数。
 * @param {Object} owner				指定函数所属对象实例。可选。
 */
REvent.prototype.attach = function (handler, owner) {
	var h = this.handlers.find(function (item, index){
		return item.handler == handler;
		});
	if (isDefined(h)) {
		h.owner = owner;
	} else {
		h = {handler: handler,
			owner: owner};
		this.handlers.push(h);
	}
}

/**
 * 将事件中取消对指定函数的绑定。
 * @param {Function} handler			指定被取消绑定的函数。
 */
REvent.prototype.detach = function (handler) {
	var h = this.handlers.find(function (item, index){
		return item.handler == handler;
		});
	if (isDefined(h)) {
		var idx = this.handlers.indexOf(h);
		h.handler = null;
		h.owner = null;
		this.handlers.splice(idx, 1);
	}
}

/**
 * 触发所有绑定的函数。<br>
 *
 * <br>可能具有参数和返回值，取决于事件的定义。需要注意的是，当有多个事件响应模式时，只会返回最后一个被调用的返回值。
 * @return {Object}
 */
REvent.prototype.notify = function () {
	var argStr = new Array();
	for (var i = 0; i < arguments.length; i++) {
		argStr.push("arguments[" + i + "]");
	}
	
	var ret = null;
	for (var i = 0; i < this.handlers.length; i++) {
		if (!isDefined(this.handlers[i].handler)) continue;
		
		this.currentHandler = this.handlers[i].handler;
		this.currentOwner = this.handlers[i].owner;
		eval("ret = this.currentHandler(" + argStr.join(",") + ");");
		this.currentHandler = null;
		this.currentOwner = null;
	}
	return ret;
}

/**
 * 取得当前事件的发起者对象。设计被在函数中被调用，具体方式：“<code>this.sender()</code>”。
 * @return {Object}						返回发起者对象。
 */
REvent.prototype.sender = function () {
	return this.aSender;
}

/**
 * 取得当前函数所属对象。设计被在函数中被调用，具体方式：“<code>this.self()</code>”。<br>
 *
 * <br>所取得就是{@link #attach}()中参数owner。
 * @return {Object}
 */
REvent.prototype.self = function () {
	return this.currentOwner;
}

/**
 * 取得事件响应函数句柄。<br>
 * 当{@link #multiHandler}==true时，仅返回第一个。
 * @return {Function}
 */
REvent.prototype.getHandler = function () {
	return this.handlers.length > 0 ? this.handlers[0] : null;
}

/** 清除所有绑定的函数。@private */
REvent.prototype.clearHandlers = function () {
	this.handlers.each(function (item, index){
		item.handler = null;
		item.owner = null;
		});
	this.handlers = new Array();
}

/**
 * 检查传入的是否是一个{@link REvent}事件对象，如果是则直接返回；如果是一个函数，则将其修饰成一个REvent事件对象，并返回。<br>
 *
 * <br>函数始终会返回一个REvent。
 * @param {Function} handler			指定REvent事件对象，或是一个函数。
 * @param {Object} sender				指定事件的发起者对象。
 * @return {REvent}						返回一个事件对象。
 */
REvent.prepare = function (handler, sender) {
	if (!isDefined(handler))
		return new REvent(sender);
	if (RClass.instanceOf(handler, REvent))
		return handler;
	var type = typeof(handler);
	if (type.toLowerCase() == "function")
		return new REvent(sender, false, handler);
	return new REvent(sender);
}

///////////////////////////////////////////////////////////////////////////////

/**
 * 创建一个参数对象。
 * @class 参数对象。设计此对象的目的是为了提供传入传出函数参数的功能。
 *
 * @constructor
 * @param {Object} value				指定初始化取值。
 * @author 李希明
 */
function RParam(value) {
	this.value = value;
}

/** 当前参数取值。@private */
RParam.prototype.value = null;

/**
 * 取得当前参数取值。
 * @return {Object}
 */
RParam.prototype.get = function () {
	return this.value;
}

/**
 * 设置参数取值。
 * @param {Object} value				指定的取值。
 */
RParam.prototype.set = function (value) {
	this.value = value;
}

///////////////////////////////////////////////////////////////////////////////

/**
 * 创建一个位置计算类。Never Cell Me!
 * @class 位置计算类。<br>
 *
 * <br>这是一个纯静态类。其中提供了关于页面元素计算的有关函数与常量。
 *
 * @constructor
 * @author 李希明
 */
function RPosition() {
	throw new Error("Never call me!");
}

/** 水平对齐方式，左边与左边对其。@type {String} */
RPosition.HALIGN_LEFT_TO_LEFT = "haLL";
/** 水平对齐方式，左边与右边对其。@type {String} */
RPosition.HALIGN_LEFT_TO_RIGHT = "haLR";
/** 水平对齐方式，右边与左边对其。@type {String} */
RPosition.HALIGN_RIGHT_TO_LEFT = "haRL";
/** 水平对齐方式，右边与右边对其。@type {String} */
RPosition.HALIGN_RIGHT_TO_RIGHT = "haRR";

/** 垂直对齐方式，上边与上边对其。@type {String} */
RPosition.VALIGN_TOP_TO_TOP = "vaTT";
/** 垂直对齐方式，上边与底边对其。@type {String} */
RPosition.VALIGN_TOP_TO_BOTTOM = "vaTB";
/** 垂直对齐方式，底边与上边对其。@type {String} */
RPosition.VALIGN_BOTTOM_TO_TOP = "vaBT";
/** 垂直对齐方式，底边与底边对其。@type {String} */
RPosition.VALIGN_BOTTOM_TO_BOTTOM = "vaBB";

/**
 * 取得指定一个或多个页面元素所形成的大矩形，矩形的取值为相对于body的绝对偏移量。
 * @param {HTMLDOMElement[]} elements		指定一个或多个页面元素。
 * @return {Integer[]}						返回一个描述矩形的数组[左: Integer, 顶: Integer, 宽: Integer, 高: Integer]。
 */
RPosition.positionedRect = function (elements) {
	if (!elements) return null;
	var left = null;
	var top = null;
	var right = null;
	var bottom = null;
	elements.each(function (element, index){
		if (!element) return;
		if (!element.tagName) return;
		var offset = Position.positionedOffset(element);
		var realOffset = Position.realOffset(element);
		offset[0] -= realOffset[0] - document.body.scrollLeft;
		offset[1] -= realOffset[1] - document.body.scrollTop;
		left = !left ? offset[0] : Math.min(offset[0], left);
		top = !top ? offset[1] : Math.min(offset[1], top);
		var r = offset[0] + element.offsetWidth;
		var b = offset[1] + element.offsetHeight;
		right = !right ? r : Math.max(r, right);
		bottom = !bottom ? b : Math.max(b, bottom);
	});
	return [left, top, right - left, bottom - top];
}

/**
 * 移动一个可以活动的矩形区域，使得其靠近指定的一个固定的矩形区域。返回移动后的活动矩形区域的位置。<br>
 *
 * <br>当参数keepToView==true时，系统将显按照参数指定的对齐方式，自动检查是否全部能够被显示出来，如果不能则将自动尝试其
 *它的对齐方式。
 * @param {Integer[]} sourceDim				指定被移动的矩形区域的宽和高，[宽: Integer, 高: Integer]。必选。
 * @param {Integer[]} targetRect			指定被靠近的矩形区域，[左: Integer, 顶: Integer, 宽: Integer, 高: Integer]。
 *必选。
 * @param {String} hAlign					指定默认的水平对齐方式，取值为RPosition.HALIGN_*的常量。必选。
 * @param {String} vAlign					指定默认的垂直对齐方式，取值为RPosition.VALIGN_*的常量。必选。
 * @param {Boolean} keepInView				指定是否尽量保持其在窗口的可见部分。默认为true。
 * @return {Integer[]}						返回移动后的活动矩形区域的位置，[左: Integer, 顶: Integer]。
 */
RPosition.closeWith = function (sourceDim, targetRect, hAlign, vAlign, keepInView) {
	if (!isDefined(keepInView)) keepInView = true;
	
	if (!keepInView) {
		
		var left = null;
		switch (hAlign) {
		case RPosition.HALIGN_LEFT_TO_LEFT:
			left = targetRect[0];
			break;
		case RPosition.HALIGN_LEFT_TO_RIGHT:
			left = targetRect[0] + targetRect[2];
			break;
		case RPosition.HALIGN_RIGHT_TO_LEFT:
			left = targetRect[0] - sourceDim[0];
			break;
		case RPosition.HALIGN_RIGHT_TO_RIGHT:
			left = targetRect[0] + targetRect[2] - sourceDim[0];
			break;
		default:
			throw new Error("未知水平对其方式（" + hAlign + "）。");
		}
		var top = null;
		switch (vAlign) {
		case RPosition.VALIGN_TOP_TO_TOP:
			top = targetRect[1];
			break;
		case RPosition.VALIGN_TOP_TO_BOTTOM:
			top = targetRect[1] + targetRect[3];
			break;
		case RPosition.VALIGN_BOTTOM_TO_TOP:
			top = targetRect[1] - sourceDim[1];
			break;
		case RPosition.VALIGN_BOTTOM_TO_BOTTOM:
			top = targetRect[1] + targetRect[3] - sourceDim[1];
			break;
		default:
			throw new Error("未知垂直对其方式（" + vAlign + "）。");
		}
		return [left, top];
	
	} else {
	
		var POINT = 0;
		var LINE = 1;
		var AREA = 2;
		var alignList_tb = [
			{hAlign: RPosition.HALIGN_LEFT_TO_RIGHT, vAlign: RPosition.VALIGN_TOP_TO_BOTTOM, overlap: POINT},
			{hAlign: RPosition.HALIGN_RIGHT_TO_RIGHT, vAlign: RPosition.VALIGN_TOP_TO_BOTTOM, overlap: LINE},
			{hAlign: RPosition.HALIGN_LEFT_TO_LEFT, vAlign: RPosition.VALIGN_BOTTOM_TO_BOTTOM, overlap: AREA},
			{hAlign: RPosition.HALIGN_LEFT_TO_LEFT, vAlign: RPosition.VALIGN_TOP_TO_BOTTOM, overlap: LINE},
			
			{hAlign: RPosition.HALIGN_RIGHT_TO_LEFT, vAlign: RPosition.VALIGN_BOTTOM_TO_TOP, overlap: POINT},
			{hAlign: RPosition.HALIGN_LEFT_TO_LEFT, vAlign: RPosition.VALIGN_BOTTOM_TO_TOP, overlap: LINE},
			{hAlign: RPosition.HALIGN_RIGHT_TO_RIGHT, vAlign: RPosition.VALIGN_TOP_TO_TOP, overlap: AREA},
			{hAlign: RPosition.HALIGN_RIGHT_TO_RIGHT, vAlign: RPosition.VALIGN_BOTTOM_TO_TOP, overlap: LINE}
		];
		var alignList_lr = [
			{hAlign: RPosition.HALIGN_RIGHT_TO_LEFT, vAlign: RPosition.VALIGN_TOP_TO_BOTTOM, overlap: POINT},
			{hAlign: RPosition.HALIGN_RIGHT_TO_LEFT, vAlign: RPosition.VALIGN_BOTTOM_TO_BOTTOM, overlap: LINE},
			{hAlign: RPosition.HALIGN_LEFT_TO_LEFT, vAlign: RPosition.VALIGN_TOP_TO_TOP, overlap: AREA},
			{hAlign: RPosition.HALIGN_RIGHT_TO_LEFT, vAlign: RPosition.VALIGN_TOP_TO_TOP, overlap: LINE},
			
			{hAlign: RPosition.HALIGN_LEFT_TO_RIGHT, vAlign: RPosition.VALIGN_BOTTOM_TO_TOP, overlap: POINT},
			{hAlign: RPosition.HALIGN_LEFT_TO_RIGHT, vAlign: RPosition.VALIGN_TOP_TO_TOP, overlap: LINE},
			{hAlign: RPosition.HALIGN_RIGHT_TO_RIGHT, vAlign: RPosition.VALIGN_BOTTOM_TO_BOTTOM, overlap: AREA},
			{hAlign: RPosition.HALIGN_LEFT_TO_RIGHT, vAlign: RPosition.VALIGN_BOTTOM_TO_BOTTOM, overlap: LINE}
		];
		
		var pInit = RPosition.closeWith(sourceDim, targetRect, hAlign, vAlign, false);
		if (RPosition.inView([pInit[0], pInit[1], sourceDim[0], sourceDim[1]]))
			return pInit;
		
		var startIdx = null;
		var list = alignList_tb;
		for (var i = 0; i < list.length; i++)
			if (list[i].hAlign == hAlign && list[i].vAlign == vAlign) {
				startIdx = i;
				break;
			}
		if (!startIdx) {
			var list = alignList_lr;
			for (var i = 0; i < list.length; i++)
				if (list[i].hAlign == hAlign && list[i].vAlign == vAlign) {
					startIdx = i;
					break;
				}
			if (!startIdx) return null;
		}
		
		var idx = startIdx + 1;
		while (idx != startIdx) {
			if (list[idx].overlap != LINE) {
				idx++;
				continue;
			}
			var p = RPosition.closeWith(sourceDim, targetRect, list[idx].hAlign, list[idx].vAlign, false);
			if (RPosition.inView([p[0], p[1], sourceDim[0], sourceDim[1]]))
				return p;
			idx++;
			if (idx >= list.length) idx = 0;
		}
		
		return pInit;
		
	}
}

/**
 * 判断指定的矩形区域是否全部可见。
 * @param {Integer[]} rect			指定的矩形区域，[左: Integer, 顶: Integer, 宽: Integer, 高: Integer]。必选。
 * @return {Boolean}
 */
RPosition.inView = function (rect) {
	return rect[0] >= 0
		&& rect[0] + rect[2] <= document.body.offsetWidth + document.body.scrollLeft - 20
		&& rect[1] >= 0
		&& rect[1] + rect[3] <= document.body.offsetHeight + document.body.scrollTop
}