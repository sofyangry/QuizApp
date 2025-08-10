/** @format */
//Select Elements
let countSpan = document.querySelector('.Count span');
let bulletsSpanContainer = document.querySelector('.bullets .spans');
let quizArea = document.querySelector('.quiz-area');
let answersArea = document.querySelector('.answers-area');
let submitButton = document.querySelector('.submit-button');
let bullets = document.querySelector('.bullets');
let theResultsCont = document.querySelector('.results');
let countdownElement = document.querySelector('.countdown');

//Set Options
let currentIndex = 0;
let rightAnswers = 0;
let countdowninterval;

function getQuestions() {
	let myRequest = new XMLHttpRequest();
	myRequest.onreadystatechange = function () {
		if ((this.readyState === 4) & (this.status === 200)) {
			let questionsObject = JSON.parse(this.responseText);
			let qCount = questionsObject.length;
			creatBullets(qCount);

			//Add Data
			addData(questionsObject[currentIndex], qCount);

			//Start Count Down
			countdown(5, qCount);

			//Click On Submit
			submitButton.onclick = () => {
				//Get Right Answer
				let theRightAnswer = questionsObject[currentIndex].right_answer;

				//Increase Index
				currentIndex++;

				//Check The Answer
				checkAnswer(theRightAnswer, qCount);

				//Remove Previous Question
				quizArea.innerHTML = '';
				answersArea.innerHTML = '';

				//Add Data
				addData(questionsObject[currentIndex], qCount);

				//Start Count Down
				clearInterval(countdowninterval);
				countdown(5, qCount);

				//Handle Bullets Class
				handleBullets();

				//Show Results
				showResults(qCount);
			};
		}
	};
	myRequest.open('GET', 'html_questions.json', true);
	myRequest.send();
}
getQuestions();

function creatBullets(num) {
	countSpan.innerHTML = num;

	//Creat Spans
	for (let i = 0; i < num; i++) {
		//Creat Bullet
		let theBullet = document.createElement('span');

		//Check First Span
		if (i === 0) {
			theBullet.className = 'on';
		}

		//Append Bullets To Main Bullet Container
		bulletsSpanContainer.appendChild(theBullet);
	}
}

function addData(obj, count) {
	if (currentIndex < count) {
		//Creat H2 Question Title
		let questionTitle = document.createElement('h2');

		//Creat Question Text
		let questionText = document.createTextNode(obj['title']);

		//Append Text To H2
		questionTitle.appendChild(questionText);

		//Append The H2 To The Quiz Area
		quizArea.appendChild(questionTitle);

		//Creat The Answers
		for (let i = 1; i <= 4; i++) {
			//Creat Main Div
			let mainDiv = document.createElement('div');

			//Add Class To Main Div
			mainDiv.className = 'answer';

			//Creat Radio Input
			let radioInput = document.createElement('input');

			//Add Type + Name + Id + Data-Attribute
			radioInput.name = 'question';
			radioInput.type = 'radio';
			radioInput.id = `answer_${i}`;
			radioInput.dataset.answer = obj[`answer_${i}`];

			//Make First Label Checked
			if (i === 1) {
				radioInput.checked = true;
			}

			//Creat Label
			let theLabel = document.createElement('label');

			//Add For Attribute
			theLabel.htmlFor = `answer_${i}`;

			//Creat Label Text
			let theLabelText = document.createTextNode(obj[`answer_${i}`]);

			//Add The Text To Label
			theLabel.appendChild(theLabelText);

			//Add Input + Label To Main Div
			mainDiv.appendChild(radioInput);
			mainDiv.appendChild(theLabel);

			//Append All Divs To Answers Area
			answersArea.appendChild(mainDiv);
		}
	}
}

function checkAnswer(rAnswer, count) {
	let answers = document.getElementsByName('question');
	let theChoosenAnswer;

	for (let i = 0; i < answers.length; i++) {
		if (answers[i].checked) {
			theChoosenAnswer = answers[i].dataset.answer;
		}
	}
	if (rAnswer === theChoosenAnswer) {
		rightAnswers++;
	}
}

function handleBullets() {
	let bulletsSpans = document.querySelectorAll('.bullets .spans span');
	let arrayOfSpans = Array.from(bulletsSpans);
	arrayOfSpans.forEach((span, index) => {
		if (currentIndex === index) {
			span.className = 'on';
		}
	});
}

function showResults(count) {
	let theResults;
	if (currentIndex === count) {
		quizArea.remove();
		answersArea.remove();
		submitButton.remove();
		bullets.remove();

		if (rightAnswers > count / 2 && rightAnswers < count) {
			theResults = `<span class="good">Good</span>, ${rightAnswers} From ${count}`;
		} else if (rightAnswers === count) {
			theResults = `<span class="perfect">Perfect</span>, All Answers Is Good.`;
		} else {
			theResults = `<span class="bad">Bad</span>, ${rightAnswers} From ${count}`;
		}

		theResultsCont.innerHTML = theResults;
		theResultsCont.style.padding = '10px';
		theResultsCont.style.backgroundColor = 'white';
		theResultsCont.style.marginTop = '10px';
	}
}

function countdown(duration, count) {
	if (currentIndex < count) {
		let minutes, seconds;
		countdowninterval = setInterval(function () {
			minutes = parseInt(duration / 60);
			seconds = parseInt(duration % 60);

			minutes = minutes < 10 ? `0${minutes}` : minutes;
			seconds = seconds < 10 ? `0${seconds}` : seconds;

			countdownElement.innerHTML = `${minutes}:${seconds}`;

			if (--duration < 0) {
				clearInterval(countdowninterval);
				submitButton.click();
			}
		}, 1000);
	}
}
