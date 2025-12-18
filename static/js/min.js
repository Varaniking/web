function min(){
	console.log("Test\n");
	let numbers = document.getElementById("task1input").value.split(",");
	//document.getElementById("task1result").value = numbers;
	let result = numbers[0];
	for(let i=1; i < numbers.length; i++){
		if(result>numbers[i]){
			result=numbers[i];
		}
	}
	document.getElementById("task1result").value = result;
} 
