//函数：CheckEMail(obj_Email)
//功能：检查对象的值是否Email的格式
//参数：obj_Email是需要检查的值的对象
//结果：如果符合格式返回True； 否则返回False；
function CheckEMail(obj_Email)
{
  if (obj_Email.value != '')
  {
		var i, n, j;
		var sMail, cChar;
		var ssStr1, ssTempStr;
		var nNum;
		var iFlag, iFg;
		var arrMail = new Array();
		sStr1 = '';
		sMail = '';
		cChar = '';
		nNum = 0;
		sTempStr = '';
		iFlag = 0;
		iFg = 0;
		for (j = 0; j < obj_Email.value.length; j++)
		{
			cChar = obj_Email.value.charAt(j);
			if ((escape(cChar) == escape(';')) || (j == obj_Email.value.length - 1))
			{
				if (j == obj_Email.value.length - 1) sTempStr = sTempStr + cChar;
				arrMail[nNum] = sTempStr;
				nNum = nNum + 1;
				sTempStr = '';
			}
			else
				sTempStr = sTempStr + cChar;
		}
		for (n = 0; n < nNum; n++)
		{
			sMail = arrMail[n];
			iFlag = 0;
			for (i = 0; i < sMail.length; i++)
			{
				cChar = sMail.charAt(i);
				if (escape(cChar) == escape('@')) 
					iFlag++;
			}//for i end 
			if (iFlag == 0) return false;
			if (iFlag > 1) return false;
			if ((sMail.substring(0,1) == '@') || (sMail.substring(sMail.length-1, sMail.length) == "@"))
			{
				return false;
			}  //judge the position of @  .  _
		}  // for n end 
		if  (iFlag == 1)
		{
			for (n = 0; n < nNum; n++)
				sStr1 = sStr1 + arrMail[n] + ';';
		}
		else
		{
			obj_Email.focus();
			sStr1 = '';
		}
	}
	return true;
}