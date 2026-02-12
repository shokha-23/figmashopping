import React from 'react'

import tshirt from "../assets/tshirt.png"
import shoes from "../assets/shoes.png"
import jeans from "../assets/jeans.png"
import hoodie from "../assets/hoodie.png"
import girlclothes from "../assets/girlclothes.png"

import { Categories, MainContainer, Viewcategory } from '../styles/categories'

const CategoriesComp = () => {
    return (
        <div style={{
            display: 'flex', alignItems:'center',
            justifyContent:'center', margin: '40px 0'
        }}>
            <MainContainer>
                <Viewcategory>
                    <h1>Category</h1>
                    <span>View all category</span>
                </Viewcategory>

                <Categories>
                    <div>
                        <img src={tshirt} alt="T-shirt" />
                    </div>

                    <div>
                        <img src={hoodie} alt="Hoodie" />
                    </div>

                    <div>
                        <img src={girlclothes} alt="Girl clothes" />
                    </div>

                    <div>
                        <img src={hoodie} alt="Outerwear" />
                    </div>

                    <div>
                        <img src={jeans} alt="Jeans" />
                    </div>

                    <div>
                        <img src={shoes} alt="Shoes" />
                    </div>
                </Categories>
            </MainContainer>
        </div>
    )
}

export default CategoriesComp
