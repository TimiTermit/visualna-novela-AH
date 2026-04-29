const game = {
    currentChapter: 0,
    currentScene: 0,
    choices: [],
    morality: 0,
    
    chapters: [
        {
            title: "Rozdział 1: Powołanie",
            scenes: [
                {
                    background: "military-base",
                    speaker: "Dowódca",
                    text: "Żołnierzu! Dostałeś rozkaz. Jedziesz na front wschodni. Twoja ojczyzna potrzebuje cię.",
                    choices: [
                        { text: "Rozumiem. Jestem gotowy do służby.", nextScene: 1, morality: 0 },
                        { text: "Dlaczego musimy tam iść? To nie jest nasza wojna.", nextScene: 2, morality: 2 }
                    ]
                },
                {
                    background: "military-base",
                    speaker: "Ty",
                    text: "Wsiadam do transportera. W głowie tysiąc myśli. Co mnie czeka?",
                    choices: [
                        { text: "Muszę myśleć tylko o przetrwaniu.", nextScene: 3, morality: 0 },
                        { text: "Może jest jakiś inny sposób.", nextScene: 3, morality: 1 }
                    ]
                },
                {
                    background: "transport",
                    speaker: "Dowódca",
                    text: "Nie myśl za dużo, żołnierzu. Wykonuj rozkazy i wróć żywy.",
                    choices: [
                        { text: "Tak jest, panie kapitanie!", nextScene: 3, morality: -1 },
                        { text: "A jeśli rozkaz jest zły?", nextScene: 3, morality: 2 }
                    ]
                },
                {
                    background: "border",
                    speaker: "Narrator",
                    text: "Przekraczasz granicę. Ziemia jest spalona. W oddali widzisz zniszczone budynki.",
                    choices: [
                        { text: "To tylko budynki. Idziemy dalej.", nextScene: 4, morality: -2 },
                        { text: "Ktoś tu mieszkał. Ktoś tu zostawił wszystko.", nextScene: 4, morality: 2 }
                    ]
                },
                {
                    background: "border",
                    speaker: "Starszy żołnierz",
                    text: "Nowy, zapomnij o sentymentach. Tu przeżywają tylko twardzi.",
                    choices: [
                        { text: "Rozumiem. Zrobię co trzeba.", nextScene: 5, morality: -1 },
                        { text: "Nie muszę być okrutny, żeby przeżyć.", nextScene: 5, morality: 2 }
                    ]
                },
                {
                    background: "camp",
                    speaker: "Narrator",
                    text: "Dojeżdżasz do obozu. Rozdział 1 zakończony.",
                    choices: [
                        { text: "Przejdź do Rozdziału 2", nextScene: "chapter2", morality: 0 }
                    ]
                }
            ]
        },
        {
            title: "Rozdział 2: Pierwszy test",
            scenes: [
                {
                    background: "camp",
                    speaker: "Narrator",
                    text: "Jest ranek. Dowódca zbiera oddział. Dostajecie rozkaz: przeszukać wieś i znaleźć partyzantów.",
                    choices: [
                        { text: "Wykonuję rozkaz bez wahania.", nextScene: 1, morality: -1 },
                        { text: "Czy to bezpieczna wieś? Są cywile?", nextScene: 1, morality: 2 }
                    ]
                },
                {
                    background: "village",
                    speaker: "Narrator",
                    text: "Wchodzisz do wsi. Spokojna okolica. Ale w jednym domu słyszysz krzyk.",
                    choices: [
                        { text: "To może być pułapka. Wchodź ostrożnie.", nextScene: 2, morality: 0 },
                        { text: "Idź tam. Może ktoś potrzebuje pomocy.", nextScene: 2, morality: 3 }
                    ]
                },
                {
                    background: "village",
                    speaker: "Starszy żołnierz",
                    text: "W domu jest starsza kobieta i dziecko. Szukają ukrycia.",
                    choices: [
                        { text: "Zamelduj o cywilach. Niech dowództwo zdecyduje.", nextScene: 3, morality: 1 },
                        { text: "Powiedz, że nikogo nie było. Ukryj ich.", nextScene: 3, morality: 5 }
                    ]
                },
                {
                    background: "village",
                    speaker: "Kobieta (po ukraińsku)",
                    text: "Proszę... moje dziecko... tylko chcemy żyć...",
                    choices: [
                        { text: "Przepraszam. Muszę wykonać rozkaz.", nextScene: 4, morality: -3 },
                        { text: "Idźcie stąd. Szybko! Nie było nas tu.", nextScene: 4, morality: 5 }
                    ]
                },
                {
                    background: "village",
                    speaker: "Narrator",
                    text: "Wieczór. Wracasz do obozu. W głowie ciągle ten obraz - przerażone dziecko.",
                    choices: [
                        { text: "To wojna. Tak musi być.", nextScene: 5, morality: -2 },
                        { text: "Może jestem w złym miejscu.", nextScene: 5, morality: 3 }
                    ]
                },
                {
                    background: "camp",
                    speaker: "Narrator",
                    text: "Rozdział 2 zakończony. Twój sumienny głos coraz głośniej się odzywa.",
                    choices: [
                        { text: "Przejdź do Rozdziału 3", nextScene: "chapter3", morality: 0 }
                    ]
                }
            ]
        },
        {
            title: "Rozdział 3: Punkt zwrotny",
            scenes: [
                {
                    background: "camp",
                    speaker: "Narrator",
                    text: "Minęły tygodnie. Jesteś zmęczony wojną. Dziś dostajesz rozkaz: zbombardować szpital.",
                    choices: [
                        { text: "To tylko rozkaz. Wykonam.", nextScene: 1, morality: -5 },
                        { text: "Szpitale są chronione! To zbrodnia!", nextScene: 1, morality: 5 }
                    ]
                },
                {
                    background: "camp",
                    speaker: "Dowódca",
                    text: "Coś nie tak, żołnierzu? Masz wątpliwości?",
                    choices: [
                        { text: "Nie, panie kapitanie. Wykonam.", nextScene: 2, morality: -3 },
                        { text: "Tak. Nie mogę tego zrobić.", nextScene: 2, morality: 5 }
                    ]
                },
                {
                    background: "camp",
                    speaker: "Narrator",
                    text: "Decyzja jest trudna. Z jednej strony posłuszeństwo, z drugiej - człowieczeństwo.",
                    choices: [
                        { text: "Odrzuć rozkaz. Ryzykuję wszystko.", nextScene: 3, morality: 5 },
                        { text: "Wykonaj rozkaz. To tylko wojna.", nextScene: 3, morality: -5 }
                    ]
                },
                {
                    background: "field",
                    speaker: "Narrator",
                    text: "Uciekasz z oddziału. Biegniesz przez pole. Za tobą krzyki.",
                    choices: [
                        { text: "Muszę się ukryć. Przetrwać.", nextScene: 4, morality: 2 },
                        { text: "Zatrzymaj się. Niech się dzieje co chce.", nextScene: 4, morality: 3 }
                    ]
                },
                {
                    background: "field",
                    speaker: "Narrator",
                    text: "Jesteś sam na polu. Strzały za tobą cichną. Możesz odetchnąć.",
                    choices: [
                        { text: "Co teraz? Gdzie mam iść?", nextScene: 5, morality: 0 },
                        { text: "W końcu jestem wolny.", nextScene: 5, morality: 5 }
                    ]
                },
                {
                    background: "ending",
                    speaker: "Narrator",
                    text: "KONIEC GRY",
                    choices: []
                }
            ]
        }
    ],
    
    init() {
        this.showChapter(0);
    },
    
    showChapter(chapterIndex) {
        this.currentChapter = chapterIndex;
        this.currentScene = 0;
        const chapter = this.chapters[chapterIndex];
        
        document.getElementById('chapter-title').textContent = chapter.title;
        document.getElementById('chapter-title').style.display = 'block';
        
        setTimeout(() => {
            document.getElementById('chapter-title').style.display = 'none';
            this.showScene(0);
        }, 2000);
    },
    
    showScene(sceneIndex) {
        const chapter = this.chapters[this.currentChapter];
        let targetScene = sceneIndex;
        
        if (sceneIndex === "chapter2") {
            this.showChapter(1);
            return;
        }
        if (sceneIndex === "chapter3") {
            this.showChapter(2);
            return;
        }
        
        if (sceneIndex >= chapter.scenes.length) {
            targetScene = chapter.scenes.length - 1;
        }
        
        this.currentScene = targetScene;
        const scene = chapter.scenes[targetScene];
        
        document.getElementById('background').className = 'bg-' + scene.background;
        
        document.getElementById('speaker-name').textContent = scene.speaker;
        document.getElementById('dialogue-text').textContent = scene.text;
        
        this.showChoices(scene.choices);
    },
    
    showChoices(choices) {
        const container = document.getElementById('choices-container');
        container.innerHTML = '';
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.onclick = () => {
                this.morality += choice.morality;
                if (choice.nextScene === "chapter2") {
                    this.showChapter(1);
                } else if (choice.nextScene === "chapter3") {
                    this.showChapter(2);
                } else {
                    this.showScene(choice.nextScene);
                }
            };
            container.appendChild(button);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    game.init();
});