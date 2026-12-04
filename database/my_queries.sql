/*
SELECT * FROM `media`;

SELECT * FROM "table-name";
CREATE TABLE media(tvID INTEGER NOT NULL PRIMARY KEY, name TEXT NOT NULL, hyperlink TEXT NOT NULL, slogan TEXT NOT NULL, genre TEXT NOT NULL,about TEXT NOT NULL,stars TEXT NOT NULL,platform TEXT NOT NULL,status TEXT NOT NULL,image TEXT NOT NULL);

E.g of insertion statement
INSERT INTO media(name,hyperlink,slogan,genre,about,stars,platform,status,image,release_year)
VALUES (
    "The Mentalist", 
    "https://www.themoviedb.org/tv/5920-the-mentalist", 
    "Let the mind games begin.",
    "Crime, Drama, Mystery", 
    "Patrick Jane, a former celebrity psychic medium, uses his razor sharp skills of observation and expertise at 'reading' people to solve serious crimes with the California Bureau of Investigation.", 
    "Simon Baker", 
    "Netflix", 
    "Unwatched", 
    "https://image.tmdb.org/t/p/w1280/k0kMdO52LpC5JWgd0uWEH7gqcCe.jpg"
    "2006"
);

E.g of delete
DELETE FROM media WHERE tv_id = 1

Contact Table --> Primary Key goes from 3 to 15 cuz I dropped a few entries before