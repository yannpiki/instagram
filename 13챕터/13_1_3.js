document.addEventListener("DOMContentLoaded",
    function(e){
        let change = document.querySelector("#change")
        change.addEventListener("change",
            function(e) {
                console.log(e.target.value)
                
            }
        )
        let file = document.querySelector("#file")
        file.addEventListener("change",
            function(e){
                console.log(e.target.value)
            }
        )

        let color = document.querySelector("#color")
        color.addEventListener("change",
            function(e){
                console.log(e.target.value)
            }
        )

        let checkbox = document.querySelector("#checkbox")
        checkbox.addEventListener("change",
            function(e){
                console.log(e.target.checked)
            }
        )

        let radio = document.querySelectorAll("input[name=gender]")
        radio.forEach(function(item){
            item.addEventListener("change",
                function(e){
                    console.log(e.target.value)
                }
            )
        })

        let range = document.querySelector("#range")
        range.addEventListener("change",
            function(e){
                console.log(e.target.value)
            }
        )

        let date = document.querySelector("#date")
        date.addEventListener("change",
            function(e){
                console.log(e.target.value)
            }
        )
    }
)