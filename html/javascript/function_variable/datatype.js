 let age = 10;
        console.log(typeof age) // number

        age = "Ten"
        console.log(typeof age)
        document.write(typeof age) // string

        age = 3.4;
        console.log(typeof age) // number

        const PI=3.14
        console.log(typeof PI) // number

        let canVote = true;
        console.log(typeof canVote) // boolean

        let heightList = [5,5.6,6]
        console.log(typeof heightList) // object

        let weightList = new Array([40,50,60])
        console.log(typeof weightList) // object

        function add(a,b){
            return a + b;
        }
        console.log(typeof add) // function

        let bankBalance = 1234567544n
        console.log(typeof bankBalance) // bigint

        let abc = []
        abc[0] = 40
        abc[1] = 60
        console.log("abc",a)
        console.log(typeof abc)  // object

        let num = null;
        let b;
        console.log(typeof num) // object
        console.log(typeof b)  // undefined
        console.log('num value is ',num)
        console.log('b value is ',b)

        console.log(2+'2') // concatenation
        console.log(2 + true) // 3

        // parseInt
        console.log(2 + parseInt('2')) // 4

        