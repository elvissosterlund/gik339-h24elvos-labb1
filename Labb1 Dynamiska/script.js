console.log(y);
                                                                                                                
{
let x = 10;

var y = 20; 

const z = 30;

console.log(z);                              
console.log(x);
}
console.log(y);


/* Reflektion uppgift 2:
    1."Var" kan deklareras innanför ett block och ändå vara åtkomlig utanför blocket, eftersom att "var" har funktions-scope. 
      "Let" och "const" kan däremot inte vara åtkomliga utanför blocket eftersom att de har block-scope.
    2. Vid placering av "console.log(y);" innan blocket så får man ut "undefined" i konsolen, men vid "console.log(y)" efter blocket får man värdet 20. 
       Eftersom att "y" är deklarerad med "var". Med "let x" och "const z" går det inte att sätta "console.log(x,z)" utanför blocket eftersom att "let" och "const"
       är beroende av att allt sker inom blocket.  */

3 == '3';
console.log(3 == '3');

'3' === 3;
console.log('3' === 3);

NaN === NaN;
console.log(NaN === NaN);

null == undefined;
console.log(null == undefined);

null === undefined;
console.log(null === undefined);

console.log(undefined ? true : false);

if (undefined === true) {
    console.log("Truthy");
}
else {
    console.log("Falsy");
}

/* Reflektion uppgift 3:
    1. Skillnanden mellan "==" och "===" är att "==" använder sig utav en lösare jämförelse som tillåter typomvandling,
       medan "===" är en strikt jämförelse som inte tillåter typomvandling.
       
       3 == '3' // true eftersom att '3' omvandlas till en number innan jämförelsen sker.

      '3' === 3 // false eftersom att de är av olika typer (string och number).

       NaN === NaN // false eftersom att NaN inte är lika med något, inte ens sig själv.

       null == undefined // true eftersom att både null och undefined representerar "inget värde".

       null === undefined //false eftersom att de är av olika typer (null och undefined).

    2. uttrycket jämförs för att avgöra om det är "truthy" eller "falsy". I detta fall är undefined "falsy".

    3. Nan - Not a Number, används för att representera ett värde som inte är ett giltigt nummer.
             Exemplevis vid matematiska operationer som inte ger ett meningsfullt resultat.

       undefined - En variabel som inte har tilldelats något värde, eller en funktion som inte returnerar något värde. 
                   
       null - En avsiktlig representation av "inget värde", null ses inte som en identifierare utan som ett syntax nyckelord.
       */

    /* Uppgift 4: */
    console.log(greet("Elvis"));
    
    function greet(name){
        return console.log("Hej," + name);
    }

    console.log(greet("Mikaela"));

    let name = "Anna";
    console.log(greet(name));

    /* let names = "Anna";
    console.log(greet(name)); */

    /* Reflektion uppgift 4: 
    
    1. 
        Funktionsdekleration - I denna funktion kan man anropa funktionen innan den är definierad i koden(hoisting). 
        Bra för att skapa funktioner som är återanvändbara och lätta att läsa.
    
        Funktionsuttryck - Här lagras funktionen i en variabel. Funktionen kan inte anropas innan den är definierad i koden.
        Bra för att skapa funktioner som är mer flexibla och kan skickas som argument till andra funktioner.

        Arrowfunktion - Med denna funktion så får du mer kompakt syntax, den erstätter "function" med "=>", tar bort måsvingar ({}) och "return" för enkla uttryck. 
        Bra för kortare funktioner.

        Jag valde att använda mig av funktionsdekleration eftersom att det underlättar att visa i koden 
        hur den fungerar genom att anropa den innan den är definierad.      
        
    2. Funktionen "greet" kan anropas både innan och efter att den har definierats i koden eftersom att det är en funktionsdekleration.
       Om det hade varit ett funktionsuttryck eller en arrowfunktion så hade det inte gått att anropa funktionen innan den var definierad i koden.    

    3. Om jag ändrar parametern "name" i funktionen "greet" till något annat  utan att ändra vid anropet av funktionen
       så kommer jag att få ett felmeddelande och funktionen kommer inte att fungera som förväntat eftersom att den inte hittar den nya parametern.
       När jag ändrar variabeln "name" i "let name" till något annat utan att ändra vid anropet av funktionen så skrivs 
       endast ut "Hej," eftersom att funktionen inte hittar värdet på variabeln.

    3. 
        parameter - Används i funktionsdefinitionen för att ta emot värden när funktionen anropas. Detta fungerar endast inom funktionen.

        variabel - En plats i minnet där data kan lagras. Variabler kan användas för att lagra värden som kan ändras under programmets gång.

        argument - Värdet som skickas till funktionen när den anropas. Detta används för att ge funktioner specifika data att arbeta med.
    */