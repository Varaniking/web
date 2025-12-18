function shortestWord(){
	let words = document.getElementById("task2input").value.split(",");
	let result=words[0];
	for(let i=1 ; i<words.length ; i++){
		if(result.length > words[i].length){
			result = words[i];
		}
	}
	document.getElementById("task2result").value=result;
}