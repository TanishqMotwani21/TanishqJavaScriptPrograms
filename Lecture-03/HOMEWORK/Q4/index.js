
let movies = [];

function Calculate() {
    movies = [];

    for (let i = 1; i <= 4; i++) {
        let movname = document.querySelector("#moviename" + i).value;
        let movrating = document.querySelector("#rating" + i).value;

        if (movname === "" || movrating === "") {
            continue;
        }

        let obj = {
            movname: movname,
            movrating: Number(movrating)
        };

        movies.push(obj);
    }

    if (movies.length === 0) {
        alert("Please enter movie details!");
        return;
    }

    let total = 0;
    let result = "";

    for (let i = 0; i < movies.length; i++) {
        total += movies[i].movrating;

        if (movies[i].movrating > 7) {
            result += movies[i].movname +
                " - " + movies[i].movrating + "/10\n";
        }
    }

    let average = total / movies.length;

    if (result === "") {
        result = "No movies have a rating greater than 7.";
    }

    document.querySelector("#finalmovie").textContent =
        "Movies with 7+ Rating:\n" + result +
        "\nAverage Rating: " + average.toFixed(2);

    console.log(movies);
}
