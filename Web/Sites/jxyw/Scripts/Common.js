function isnuman(obj){
	if(obj.value!=''){
		if(isNaN(obj.value)){
			alert("请输入整数或小数！");
			obj.value='';
			obj.focus();
		}
		else{
			var dot = obj.value.indexOf(".");
            if(dot != -1){
                var dotCnt = obj.value.substring(dot+1,obj.value.length);
                if(dotCnt.length > 2){
                    alert("小数位不超过2位！");
					obj.value='';
					obj.focus();
                }
            }
		}
	}
}

function isnumberforwage(obj){
	if(obj.value!=''){
		if(isNaN(obj.value)){
			alert("请输入整数或小数！");
			obj.value='0';
			obj.focus();
		}
		else{
			var dot = obj.value.indexOf(".");
            if(dot != -1){
                var dotCnt = obj.value.substring(dot+1,obj.value.length);
                if(dotCnt.length > 2){
                    alert("小数位不超过2位！");
					obj.value='0';
					obj.focus();
                }
            }
		}
	}
} 

//函数：validDate(obj)
//功能：判断是否是日期格式（'yyyy.mm.dd'）
//参数：obj 需要判断的对象
//结果：
function validDate(obj){
	var vdate = obj.value;
	if(vdate!=''){
	var reg = /^\d{4}\.\d{1,2}\.\d{1,2}$/i;
	if(reg.test(vdate)==false){
		alert('日期格式错误！');
		obj.value='';
		obj.focus();
	}
	}
}
//函数：Trim(sStr)
//功能：切除字符串所有的空格字符
//参数：sStr 需要做去除所有的空格的字符串
//结果：
function Trim(sStr)
{
	return sStr.replace(/(^\s*)|(\s*$)/g,"");
}
//函数：checknum(sStr)
//功能：约束内容只能为数字或字母
//参数：sStr 约束内容
//结果：
function checknum(sStr)
{
	var v = sStr.value;
	 var Regx = /^[A-Za-z0-9]*$/;
            if (Regx.test(v)) {
                return true;
            }
            else {
                alert('只能包含数字和字母');
                sStr.value="";
                sStr.focus();
            }	
}
//函数：checknum2(sStr)
//功能：约束内容只能为数字
//参数：sStr 约束内容
//结果：
function checknum2(sStr)
{
	var v = sStr.value;
	 var Regx = /^[0-9]*$/;
            if (Regx.test(v)) {
                return true;
            }
            else {
                alert('只能为数字');
                sStr.value="";
                sStr.focus();
            }	
}

//函数：isNull(fObject, fObjectName)
//功能：判断字符串是否为空字符串
//参数：fObject 需要判断的值的对象， fObjectName对象的说明字符串
//结果：如果是空字符串返回True，否则返回 False;
function isNull(sObject, sObjectName)
{
	sObject.value = sObject.value.replace(" ","");
	if (sObject.value == "")
	{
		if ( isNull.arguments.length == 1)
			alert("值不能为空！");
		else
			alert(sObjectName + "值不能为空！");
		sObject.select();
		sObject.focus();
		return true;
	}
	return false;
}

//函数：IsCode(fObject, fObjectName)
//功能：检查给定的字符串是有由字母：a－z，A-Z，数字：0-9，或下划线：'_'组成, ‘－' ’组成；
//参数：sObject 需要判断的值的对象， sObjectName对象的说明字符串
//结果：如果是给定的字符串是有由字母：a－z，A-Z，数字：0-9，或下划线：'_'组成, ‘－' ’组成返回True，否则返回 False;
function isCode(sObject, sObjectName)
{
	var cCha;
	for(i = 0; i < sObject.value.length; i++)
	{
		cCha = sObject.value.charAt(i);
		if (!
			((escape(cCha) == escape('_')) || 
			((escape(cCha) >= escape('a')) && (escape(cCha) <= escape('z'))) ||
			((escape(cCha) >= escape('A')) && (escape(cCha) <= escape('Z'))) ||
			((escape(cCha) >= escape('0')) && (escape(cCha) <= escape('9')))))
		{
			alert(sObjectName + "仅能包含字母、数字、下划线！");
			sObject.select();
			sObject.focus();
			return false;
		}
	}
	return true;
}

//函数：isNumber(fNum)
//功能：检查给定的参数值是否数值
//参数： fNum 是一个字符串
//如果是数值返回True ，否这返回False

function isNumber(fNum)
{
	if (fNum == '') return true;
	if (isNaN(fNum)) return false;
	return true;
}

//函数：isPositiveNumber(fObject, fObjectName)
//功能：判断一个对象的值是否为正数
//参数：fObject需要判断的字符串，字符对应的对象的名称; fObjectName 对fObject对象的说明字符串
//结果：如果fObject对象的值是正数，则返回 True， 否则返回 false并且显示错误信息
function isPositiveNumber(fObject, fObjectName)
{
	if (fObject.value == '') return true;
	if (isNaN(fObject.value))
	{
		if (isPositiveNumber.arguments.length == 1)
			alert("必须是个数值！");
		else 
			alert(fObjectName + "必须是个数值！");
		fObject.select();
		fObject.focus();
		return false;
	}
	if (fObject.value  < 0)
	{
		if (isPositiveNumber.arguments.length == 1)
			alert("必须是个数值！");
		else
			alert( fObjectName + "必须是个正数！" );
		fObject.select();
		fObject.focus(); 
		return false;
	}
	return true;
}

//函数：CompareNumber(fNum, fMinNum, fMaxNum)
//功能：判断一个字符串是否为数值，并且在规定的数值范围内
//参数：fNum需要判断的字符串; fMinNum fNum需要大于的参数； fMaxNum fNum需要小于的参数
//结果：如果fMinNum < fNum < fMaxNum 时，则返回 True， 否则返回 false
function CompareNumber(fNum, fMinNum, fMaxNum)
{
	var iStat;
	iStat = 0;
	if (fMinNum==null) iStat = 1;
	if (iStat == 0)
	{
		if((isNumber(fNum)==false) || (isNumber(fMinNum) == false) || (isNumber(fMaxNum) == false)) return false;
		else
		{
			if ((parseFloat(fNum) < parseFloat(fMinNum)) || (parseFloat(fNum) >= parseFloat(fMaxNum))) return false;
			else return true;
		}
	}
	else
	{
		if (isNumber(fNum)==false) return false;
		else return true;
	}
}

//函数：isInteger(iNum)
//功能：检查给定的参数值是否整型值
//参数： iNum 是一个字符串
//如果是整型值返回True ，否这返回False
function isInteger(iNum)
{
	if (isNumber(iNum)) return (iNum == Math.round(iNum));
	else return false;
}

//CompareInteger(iNum,iMinNum, iMaxNum)
//功能：判断一个字符串是否为整数，并且在规定的数值范围内
//参数：iNum需要判断的字符串; iMinNum iNum需要大于的参数； iMaxNum iNum需要小于的参数
//结果：如果iMinNum < iNum < iMaxNum 的整数时，则返回 True， 否则返回 false
function CompareInteger(iNum,iMinNum, iMaxNum)
{
	if (iNum==Math.round(iNum))
		if (CompareNumber(iNum,iMinNum, iMaxNum)) return true;
		else return false;
	else return false;
}


//函数：GetBigRMB(currencyDigits)
//功能：把传入的数值转换成中文的人民币大写形式，如1.2转换为：壹元贰角
//参数：currencyDigits是Number类型
//返回转换后的结果
function GetBigRMB(currencyDigits)
{
  // Constants:
  var MAXIMUM_NUMBER = 99999999999.99;

  // Predefine the radix characters and currency symbols for output:
  var CN_ZERO = "零";
  var CN_ONE = "壹";
  var CN_TWO = "贰";
  var CN_THREE = "叁";
  var CN_FOUR = "肆";
  var CN_FIVE = "伍";
  var CN_SIX = "陆";
  var CN_SEVEN = "柒";
  var CN_EIGHT = "捌";
  var CN_NINE = "玖";
  var CN_TEN = "拾";
  var CN_HUNDRED = "佰";
  var CN_THOUSAND = "仟";
  var CN_TEN_THOUSAND = "万";
  var CN_HUNDRED_MILLION = "亿";
  var CN_SYMBOL = "";
  var CN_DOLLAR = "圆";
  var CN_TEN_CENT = "角";
  var CN_CENT = "分";
  var CN_INTEGER = "整";

  // Variables:
  var integral; // Represent integral part of digit number.
  var decimal; // Represent decimal part of digit number.
  var outputCharacters; // The output result.
  var parts;
  var digits, radices, bigRadices, decimals;
  var zeroCount;
  var i, p, d;
  var quotient, modulus;

  // Validate input string:
  currencyDigits = currencyDigits.toString();
  if (currencyDigits == "")
  {
    alert("Empty input!");
    return "";
  }

  if (currencyDigits.match(/[^,.\d]/) != null)
  {
    alert("Invalid characters in the input string!");
    return "";
  }

  if ((currencyDigits).match(/^((\d{1,3}(,\d{3})*(.((\d{3},)*\d{1,3}))?)|(\d+(.\d+)?))$/) == null)
  {
    alert("Illegal format of digit number!");
    return "";
  }

  // Normalize the format of input digits:
  currencyDigits = currencyDigits.replace(/,/g, ""); // Remove comma delimiters.
  currencyDigits = currencyDigits.replace(/^0+/, ""); // Trim zeros at the beginning.

  // Assert the number is not greater than the maximum number.
  if (Number(currencyDigits) > MAXIMUM_NUMBER)
  {
    alert("Too large a number to convert!");
    return "";
  }

  // Process the coversion from currency digits to characters:
  // Separate integral and decimal parts before processing coversion:
  parts = currencyDigits.split(".");
  if (parts.length > 1)
  {
    integral = parts[0];
    decimal = parts[1];
    // Cut down redundant decimal digits that are after the second.
    decimal = decimal.substr(0, 2);
  }
  else {
    integral = parts[0];
    decimal = "";
  }

  // Prepare the characters corresponding to the digits:
  digits = new Array(CN_ZERO, CN_ONE, CN_TWO, CN_THREE, CN_FOUR, CN_FIVE, CN_SIX, CN_SEVEN, CN_EIGHT, CN_NINE);
  radices = new Array("", CN_TEN, CN_HUNDRED, CN_THOUSAND);
  bigRadices = new Array("", CN_TEN_THOUSAND, CN_HUNDRED_MILLION);
  decimals = new Array(CN_TEN_CENT, CN_CENT);

  // Start processing:
  outputCharacters = "";

  // Process integral part if it is larger than 0:
  if (Number(integral) > 0)
  {
    zeroCount = 0;
    for (i = 0; i < integral.length; i++)
    {
      p = integral.length - i - 1;
      d = integral.substr(i, 1);
      quotient = p / 4;
      modulus = p % 4;
      if (d == "0")
      {
        zeroCount++;
      }
      else {
        if (zeroCount > 0)
        {
          outputCharacters += digits[0];
        }
        zeroCount = 0;
        outputCharacters += digits[Number(d)] + radices[modulus];
      }

      if (modulus == 0 && zeroCount < 4)
      {
        outputCharacters += bigRadices[quotient];
      }
    }
    outputCharacters += CN_DOLLAR;
  }

  // Process decimal part if there is:
  if (decimal != "")
  {
    for (i = 0; i < decimal.length; i++)
    {
      d = decimal.substr(i, 1);
      if (d != "0")
      {
        outputCharacters += digits[Number(d)] + decimals[i];
      }
    }
  }

  // Confirm and return the final output string:
  if (outputCharacters == "")
  {
    outputCharacters = CN_ZERO + CN_DOLLAR;
  }

  if (decimal == "" || parseInt(decimal) == 0)
  {
    outputCharacters += CN_INTEGER;
  }

  outputCharacters = CN_SYMBOL + outputCharacters;
  return outputCharacters;
}


//函数: btnSelectAllClick(object)
//功能：对传入的form 中的 checkbox 多选框 选中
//参数：object 提供的Form对象的名称
//结果：返回true值；
function btnSelectAllClick(object)
{	//选中所有选择框,object=form
	for(var i = 0; i < object.length; i++)
		if(object(i).type == "checkbox") object(i).checked = true;
	return true;
}
//函数: btnSelectNullClick(object)
//功能：取消传入的form 中的 checkbox 多选框的选择
//参数：object 提供的Form对象的名称
//结果：返回true值；
function btnSelectNullClick(object)
{	//不选所有选择框,object=form
	for(var i = 0; i < object.length; i++)
		if(object(i).type == "checkbox") object(i).checked=false;
	return true;
}

//函数：isValidDate(sDate)
//功能：检查日期是否符合固定的格式  'yyyy.mm.dd'
//参数 sDate 为传入的需要检查的日期字符串
//如果符合返回 True 否则返回 False
function isValidDate(sDate)
{
	var sYear,sMonth,sDay;
	var iError = 0;
	if (sDate != "")
	{
		if (sDate.indexOf(".") != -1) sYear = sDate.substr(0, sDate.indexOf("."))
		else iError = 1;
		sDate = sDate.substring(sDate.indexOf(".")+1, sDate.length);
		if (sDate.indexOf(".") != -1) sMonth = sDate.substring(0, sDate.indexOf("."))
		else iError = 1;
		sDay = sDate.substring(sDate.indexOf(".")+1, sDate.length);
		if (sDay.indexOf(".") != -1) iError = 1;
		if (sYear == '' || sMonth == '' || sDay == '') iError = 1;
		if (isNaN(sYear) || isNaN(sMonth) || isNaN(sDay)) iError = 1;
		if (sYear < 1900 || sYear > 9999) iError = 1;
		if (sMonth < 1 || sMonth > 12) iError = 1;
		if (sDay < 1 || sDay > 31) iError = 1;
		if ((sMonth == 4 || sMonth == 6 || sMonth == 9 || sMonth == 11) && sDay > 30) iError = 1;
		if (sMonth == 2 && sDay > 29) iError = 1;
		if (sMonth == 2 && sYear % 4 != 0 && sDay == 29) iError = 1;
		if (sMonth == 2 && sYear % 100 == 0 && sYear % 400 != 0 && sDay == 29) iError = 1;
		if (iError) return false;
		if ((sYear.length != 4) || (sMonth.length > 2) || (sDay.length > 2)) return false;
		return true;
	}
	return true;
}

//函数：isValidTime(sTime)
//功能：检查日期是否符合固定的格式  'HH24:Mi'
//参数 sTime 为传入的需要检查的时间字符串
//如果符合返回 True 否则返回 False
function isValidTime(sTime)
{
	var sHour,sMinute;
	var iError = 0;
	if (sTime != "")
	{
		if (sTime.indexOf(":") != -1) sHour = sTime.substring(0, sTime.indexOf(":"))
		else iError = 1;
		sMinute = sTime.substring(sTime.indexOf(":")+1, sTime.length);
		if (sHour == '' || sMinute == '' ) iError = 1;
		if (isNaN(sHour) || isNaN(sMinute)) iError = 1;
		if (sHour < 0 || sHour > 23) iError = 1;
		if (sMinute < 0 || sMinute > 59) iError = 1;
		if (iError) return false;
		if ((sHour.length > 2) || (sMinute.length > 2)) return false;
	}
	return true;
}

//函数：isValidDateTime(sDateTime)
//功能：检查日期是否符合固定的格式  'YYYY.MM.DD HH24:Mi'
//参数 sDateTime 为传入的需要检查的日期时间字符串
//如果符合返回 True 否则返回 False
function isValidDateTime(sDateTime)
{
	var sDateStr,sTimeStr = ""; 
	var iError=0;
	if (sDateTime == '') return true;
	if (sDateTime.indexOf(" ") != -1) 
	{
		sDateStr = sDateTime.substring(0, sDateTime.indexOf(" "))
		sTimeStr = sDateTime.substring(sDateTime.indexOf(" ")+1, sDateTime.length);
	}
	else sDateStr = sDateTime;
	if (sTimeStr == "") 
		if (!isValidDate(sDateStr)) iError = 1;
	if (sTimeStr != "")
		if (!isValidDate(sDateStr) || !isValidTime(sTimeStr)) iError = 1;
	if (iError) return false;
	return true;
}

//函数 DatesCompare(sEndDate,sStarDate)
//函数功能： 判断两个日期时间值的大小 
//参数 sEndDate,sStarDate 两个比较大小的日期时间字符串，如果当前时间使用‘now’字符串
//如果sEndDate > sStarDate 返回 一个大于0 的数值， 否则返回 一个小于或等于 0 的数值
function DatesCompare(sEndDate,sStarDate)
{	
	var sStrTime1,sEndTime1;
	var dDate, nReturn, iTemp1, iTemp2, iTemp3,dDate1,dDate2,dDate3,dDateP1,dDateP2,dDateP3;
	var iMinMilli = 1000 * 60;
	var iHrMilli = iMinMilli * 60;
	var iDyMilli = iHrMilli * 24;
	dDate = new Date();
	if (sEndDate == 'now')
	{
		dDate2 = dDate.getMonth();
		dDate1 = dDate.getDate();
		dDate3 = dDate.getYear();
		iTemp1 = Date.UTC(dDate3, dDate2, dDate1);
	}
	else
	{
		sStrTime1 = sEndDate.split(".");
		iTemp1 = Date.UTC(sStrTime1[0], parseFloat(sStrTime1[1])-1, sStrTime1[2]);
		
	}
	if (sStarDate == 'now')
	{
		dDateP1 = dDate.getDate();
		dDateP2 = dDate.getMonth();
		dDateP3 = dDate.getYear();
		iTemp2 = Date.UTC(dDateP3, dDateP2, dDateP1);
	}
	else
	{
		sEndTime1 = sStarDate.split(".");
		iTemp2 = Date.UTC(sEndTime1[0], parseFloat(sEndTime1[1])-1, sEndTime1[2]);
	}
	
	if (iTemp2 >= iTemp1) 
	{
		iTemp3 = iTemp2 - iTemp1;
		nReturn = -Math.round(iTemp3 / iDyMilli);
	}
	else
	{
		iTemp3 = iTemp1 - iTemp2;
		nReturn =  Math.round(iTemp3 / iDyMilli);
	}
	return(nReturn);
}


//函数 GetNow()
//函数功能： 取得系统当前时间 
function GetNow()
{
  var s, d, Hour;
  d = new Date();
  
  Hour = d.getHours();
  if (Hour == 00) 
    Hour = 23;
  
  s = d.getYear() + '.' + (parseInt(d.getMonth()) + 1) + '.' + d.getDate() + ' ' + parseInt(Hour) + ':' + d.getMinutes() + ':' + d.getSeconds();
  return s;
}

// 把传入的字符串(YYYY.MM.DD HH:MI格式)转换为Date类型 
function StrToDateTime(S)
{
  var Year, Month, Day, Hour, Minute, Sep1, Sep2, Sep3, Sep4, d;
  
  if (S == "")
    return null;
    
  Sep1 = S.indexOf(".");
  if (Sep1 == -1) 
    return null;
  
  Sep2 = S.substring(Sep1 + 1, S.length).indexOf(".") + Sep1 + 1;
  if (Sep2 == -1) 
    return null;
  
  Sep3 = S.substring(Sep2 + 1, S.length).indexOf(" ") + Sep2 + 1;
  if (Sep3 == -1) 
    return null;

  Sep4 = S.substring(Sep3 + 1, S.length).indexOf(":") + Sep3 + 1;
  if (Sep4 == -1) 
    return null;

  Year = S.substr(0, Sep1);
  if (Year.length != 4)
    return null;
  if (!isInteger(Year)) 
    return null;

  Month = S.substring(Sep1 + 1, Sep2);
  if (Month.length > 2) 
    return null;
  if (Month.charAt(0) == "0")
    Month = Month.charAt(1);
  if (!isInteger(Month)) 
    return null;
  
  Day = S.substring(Sep2 + 1, Sep3);
  if (Day.length > 2) 
    return null;
  if (Day.charAt(0) == "0")
    Day = Day.charAt(1);
  
  Hour = S.substring(Sep3 + 1, Sep4);
  if (Hour.length > 2) 
    return null;
  if (Hour.charAt(0) == "0")
    Hour = Hour.charAt(1);
  
  Minute = S.substring(Sep4 + 1, S.length);
  if (Minute.length > 2) 
    return null;
  if (Minute.charAt(0) == "0")
    Minute = Minute.charAt(1);

  d = new Date(Year, Month - 1, Day, Hour, Minute);
	if (d.getFullYear() != Year)
    return null;
  if (d.getMonth() != Month - 1)
    return null;
  if (d.getDate() != Day)
    return null;
  if (d.getHours() != Hour)
    return null;
  if (d.getMinutes() != Minute)
    return null;
    
  return d;
}

function TruncDate(d)
{
	return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}


//函数 GetSingle(sValue, oForm)
//函数功能：判断唯一性
//参数：sValue:要判断的值, oForm：传入的Form对象
//结果：如果不重复返回 True 否则返回 False
function GetSingle(sValue, oForm)
{
	for (i = 0; i < oForm.length; i++)
	{
		if (oForm(i).value == sValue)
		{
			alert('请勿重复选择！');
			return false;
		}
	}
	return true;
}


//函数 getCheckBoxSelected(oForm, objName, sMsg)
//函数功能：判断是否至少选择了一个复选框
//参数：oForm：传入的Form对象，objName:要判断CheckBox框的名称， sMsg：当未选中任何复选框时，要显示的内容。
//结果：如果已选中了一个或多个复选框返回 True 否则显示sMsg,返回False.
function getCheckBoxSelected(oForm, CheckBoxName, sMsg)
{
	var SrcForm;
	var coll;
	var i;
	SrcForm = oForm;
	coll =oForm.elements(CheckBoxName);

	if (coll == null) 
	{
		alert('列表为空!');
		return false;
	}
	else
	{
		if (coll.length == null) 
		{
			coll = new Array(coll);
		}
		for (i = 0; i < coll.length; i++) 
		{
			if (coll[i].checked) 
			{
				return true;
			}
		}
		alert(sMsg);
		return false;
	}
	return false;
}


//函数 CheckRadioChecked(oForm, radioName, sMsg)
//函数功能：判断选择了一个单选框
//参数：oForm：传入的Form对象，radioName:要判断Radio框的名称， sMsg：当未选中任何单选框时，要显示的内容。
//结果：如果已选中了一个单选框返回 True 否则显示sMsg,返回False.
function CheckRadioChecked(oForm, radioName, sMsg)
{
  var collection;
	var i, j;

	j = 0;
	collection = document.all;
	
	if (collection == null) 
	{
		alert('列表为空!');
		return false;
	}
	
	for (i = 0; i < collection.length; i++) 
	{
		if ((collection[i].checked) && (collection[i].name == radioName) && (collection[i].type == 'radio'))
			 j++;
	}

	if (j == 1) 
	{
	  return true;
	}
	else
	{
		alert(sMsg);
		return false;
	}
}


//函数 GetOnlyOneCheckBox(objName, sMsg)
//函数功能：判断只能选中一个复选框
//参数：oForm：传入的Form对象，objName:要判断CheckBox框的名称, sMsg：当选中多个复选框时，要显示的内容。
//结果：如果已选中了一个或多个复选框返回 True, 否则显示sMsg,返回False.
function GetOnlyOneCheckBox(oForm, objName, sMsg) 
{
	var SrcForm;
	var i = 0;
	var Cnt = 0;

	SrcForm = oForm;
	coll = SrcForm.elements(objName);
	if (coll != null) 
	{
		if (coll.length != null) 
		{
			for (i = 0; i < coll.length; i++) 
			{
				if (coll[i].checked == true) 
				Cnt++;
			}
		}
		else
		{
			for (i = 0; i <document.all.length; i++) 
			{
				coll = document.all(i);
				if ((coll.type == 'checkbox') && (coll.checked == true))
				{
					Cnt++;
				}
			}
		}
	}

	if (Cnt != 1)
	{
		alert(sMsg);
		return false;
	}
	return true;
}

//函数 GetRadioBoxValue(objName)
function  GetRadioBoxValue(objName)
{ 
  var obj = document.getElementsByName(objName);  //这个是以标签的name来取控件
  for(i=0; i<obj.length;i++)
  {
    if(obj[i].checked)
    {
      return obj[i].value;
    }
  }
  return "undefined";
}

/** 
* 加法运算，避免数据相加小数点后产生多位数和计算精度损失。 
* 
* @param num1加数1 | num2加数2 
*/ 
function numAdd(num1, num2) { 
var baseNum, baseNum1, baseNum2; 
try { 
baseNum1 = num1.toString().split(".")[1].length; 
} catch (e) { 
baseNum1 = 0; 
} 
try { 
baseNum2 = num2.toString().split(".")[1].length; 
} catch (e) { 
baseNum2 = 0; 
} 
baseNum = Math.pow(10, Math.max(baseNum1, baseNum2)); 
return (num1 * baseNum + num2 * baseNum) / baseNum; 
}; 
/** 
* 加法运算，避免数据相减小数点后产生多位数和计算精度损失。 
* 
* @param num1被减数 | num2减数 
*/ 
function numSub(num1, num2) { 
var baseNum, baseNum1, baseNum2; 
var precision;// 精度 
try { 
baseNum1 = num1.toString().split(".")[1].length; 
} catch (e) { 
baseNum1 = 0; 
} 
try { 
baseNum2 = num2.toString().split(".")[1].length; 
} catch (e) { 
baseNum2 = 0; 
} 
baseNum = Math.pow(10, Math.max(baseNum1, baseNum2)); 
precision = (baseNum1 >= baseNum2) ? baseNum1 : baseNum2; 
return ((num1 * baseNum - num2 * baseNum) / baseNum).toFixed(precision); 
}; 
/** 
* 乘法运算，避免数据相乘小数点后产生多位数和计算精度损失。 
* 
* @param num1被乘数 | num2乘数 
*/ 
function numMulti(num1, num2) { 
var baseNum = 0; 
try { 
baseNum += num1.toString().split(".")[1].length; 
} catch (e) { 
} 
try { 
baseNum += num2.toString().split(".")[1].length; 
} catch (e) { 
} 
return Number(num1.toString().replace(".", "")) * Number(num2.toString().replace(".", "")) / Math.pow(10, baseNum); 
}; 
/** 
* 除法运算，避免数据相除小数点后产生多位数和计算精度损失。 
* 
* @param num1被除数 | num2除数 
*/ 
function numDiv(num1, num2) { 
var baseNum1 = 0, baseNum2 = 0; 
var baseNum3, baseNum4; 
try { 
baseNum1 = num1.toString().split(".")[1].length; 
} catch (e) { 
baseNum1 = 0; 
} 
try { 
baseNum2 = num2.toString().split(".")[1].length; 
} catch (e) { 
baseNum2 = 0; 
} 
with (Math) { 
baseNum3 = Number(num1.toString().replace(".", "")); 
baseNum4 = Number(num2.toString().replace(".", "")); 
return (baseNum3 / baseNum4) * pow(10, baseNum2 - baseNum1); 
} 
};