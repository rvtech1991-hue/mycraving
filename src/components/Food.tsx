import React, { useEffect, useState } from "react";
import FoodCard from "./FoodCard";
import foodLogo from '../images/Food-icon.png';

interface MealModel {
    idCategory	: number,
    strCategory	: string,
    strCategoryThumb: string,
    strCategoryDescription	: string    
}

const Food: React.FC = () => {
const [mealData, setMealData] = useState<MealModel[]>([]);
const [filterData, setFilterData] =  useState<MealModel[]>([]);
const[search,setSearch] = useState<string>('');

useEffect(()=>{
        const getMealData = async() => {
            const response = (await fetch("https://www.themealdb.com/api/json/v1/1/categories.php"))
            const data = await response.json();
            setMealData(data.categories);
            setFilterData(data.categories);            
        };

        getMealData();
},[] )

const onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    setSearch(e.target.value)

};


useEffect(() => {    
    setFilterData(mealData);
},[mealData]);
    

const onSearchClick =() => {
    if(search){
        const searchData = mealData.filter((cat) => {
            return cat.strCategory.toLowerCase().includes(search.toLowerCase())   
        });        
        setFilterData(searchData);
    }
    else{
        setFilterData(mealData);
    }
};


const handleCategoryClick = (category: string) => {    
    if(category === "All"){
        setFilterData(mealData);
    }
    else{
        const filtered = mealData.filter((cat)=> cat.strCategory === category);
        setFilterData(filtered);
    }

};


const onSearchKeyPress =(e: React.KeyboardEvent<HTMLInputElement>) =>{
    if(e.key=== "Enter"){
        onSearchClick();
    }
}

    return (
            <div className = "food-container">
                <nav style={{display: "flex", justifyContent: "space-between", margin: "auto 2rem", padding: "1rem"}}>                
                    <div className="">                        
                        <h3>My Food App</h3>
                        {/* <img src={foodLogo} style={{height: "30px", width: "50px", cursor: "pointer"}}></img> */}
                    </div>

                    <div className="search-bar" style={{display: "inline-flex"}}>
                        <input type="text" placeholder="Search" className="form-control"
                        onChange={onSearchChange}
                        onKeyDown={onSearchKeyPress}
                        style={{marginRight:"5px"}} />
                        <button className="btn btn-warning" onClick={onSearchClick}>Search</button>
                    </div>
                </nav>

                <section className="category-section">
                    <ul>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("All")}>All</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Breakfast")}>Breakfast</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Starter")}>Starter</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Seafood")}>Seafood</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Dessert")}>Dessert</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Chicken")}>Chicken</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Pasta")}>Pasta</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Pork")}>Pork</a>
                        <a className="btn btn-primary rounded-pill" onClick={()=> handleCategoryClick("Vegan")}>Vegan</a>
                    </ul>
                </section>


            <div className='foodCardContainer'>
                { 
                    filterData.length > 0 ? 
                    (
                        filterData.map((cat, index)=> (
                            <FoodCard key={cat.idCategory} card ={cat}></FoodCard>
                        ))

                    ): 
                    (
                        <p>No meal data</p>
                    )                        
                }
            </div>

            </div>
    );

};

export default Food;
