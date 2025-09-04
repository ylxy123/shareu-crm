var defaultColor="#ffffff";
var overColor="#cceeff";
var clickColor="#e66e25";
var chooseRow=9999;
function over_color(obj){
	if(obj.style.backgroundColor==defaultColor){
		$(obj).css("background-color", overColor);}
}
function remove_color(obj){
	if(obj.style.backgroundColor==overColor){
		$(obj).css("background-color", defaultColor);}
		
}
function click_color(obj){
	$(obj).find(".select").attr("value",1);
	$(obj).css("background-color", clickColor).siblings().css("background-color",defaultColor);
	$(".listtr1").css("background-color", "#f0f0f0");
	$(obj).siblings().find(".select").attr("value",'');

}