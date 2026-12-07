import sqlite3 as sql

def listMedia():
  con = sql.connect("database/data_source.db") # connects to the specified SQL database
  cur = con.cursor()
  data = cur.execute('SELECT * FROM media').fetchall() # This is how flask passes data from the backend to the frontend
  con.close() # closes the connection
  return data # sends data to the place that called it

def listMediaByStatus(status):
    with sql.connect("database/data_source.db") as con: # connects to database but closes it if an error occurs
        cur = con.cursor()
        data = cur.execute("SELECT * FROM media WHERE status = ?", (status,)).fetchall()
    return data

def listMediaByType(media_type):
    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()
        data = cur.execute("SELECT * FROM media WHERE media_type = ?", (media_type,)).fetchall()
    return data

def listMediaByYear(release_year):
    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()
        data = cur.execute("SELECT * FROM media WHERE release_year = ?", (release_year,)).fetchall()
    return data

def listMediabySearch(search_query):
    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()
        data = cur.execute(
            "SELECT * FROM media WHERE name LIKE ?",
            (f"%{search_query}%",)
        )
    return data.fetchall()

def sortMediabyAlphabet(_):
    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()
        if _ == "ASC":
            data = cur.execute(
                "SELECT * FROM media ORDER BY name ASC"
            )
        elif _ == "DESC":
            data = cur.execute(
                "SELECT * FROM media ORDER by name DESC"
            )
    return data.fetchall()

def sortMediabyReleaseDate(_):
    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()
        if _ == "ASC":
            data = cur.execute(
                "SELECT * FROM media ORDER BY release_year ASC"
            )
        elif _ == "DESC":
            data = cur.execute(
                "SELECT * FROM media ORDER by release_year DESC"
            )
    return data.fetchall()

def insertContact(email, name):
    """
    Insert a new contact into the contact_list table.

    Raises:
        sqlite3.IntegrityError: If email already exists (UNIQUE constraint)
    """
    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()

        cur.execute(
            "INSERT INTO contact_list (email, name) VALUES (?, ?)",
            (email, name)
        )

def insertMedia(name, hyperlink, media_type, slogan, genre, about, stars, platform, status, image):
    """Insert a new entry into the media table."""

    with sql.connect("database/data_source.db") as con:
        cur = con.cursor()

        cur.execute(
            "INSERT INTO media (name, hyperlink, media_type, slogan, genre, about, stars, platform, status, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (name, hyperlink, media_type, slogan, genre, about, stars, platform, status, image)
        )

        con.commit()