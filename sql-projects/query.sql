SELECT color, count(color) FROM cars
    WHERE sold IS FALSE 
    GROUP BY color
    HAVING count(color) > 2
    ORDER BY count(color) DESC;