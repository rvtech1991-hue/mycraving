import React from  'react';

interface MealModel {
    idCategory	: number,
    strCategory	: string,
    strCategoryThumb: string,
    strCategoryDescription	: string    
}

interface CardData{
    card: MealModel
}

const FoodCard : React.FC<CardData> = ({ card })=> {

    return (            
            <div className='FoodCard'>
                <h4>{ card.strCategory}</h4>                        
                <img src={card.strCategoryThumb}  />
                <p>{card.strCategoryDescription}</p>
            </div>                

    );
};

export  default FoodCard;
