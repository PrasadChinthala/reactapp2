import React, {useState} from 'react';

const Crud = () => {
    
    const [carInfo, setCarInfo] = useState({carMake: '', carModel: ''});
    const [carList, setCarList] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [isUpdateIndex, setIsUpdateIndex] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    const addClickAction = () => {
        setShowAddForm(true);
    }
    const handleChange = (e) => {
        const {name, value} = e.target;
        setCarInfo((prevCarInfo) => ({...prevCarInfo, [name]: value}));
    }
    const addCar = () => {
        console.log("carInfo==>",carInfo);
        if(editIndex !== null){
            //update existing
            const updatedList = [...carList];
            updatedList[editIndex] = carInfo;
            setCarList(updatedList);
            setEditIndex(null);
            setIsUpdateIndex(false);
        }else{
            //add new
            setCarList((prevCarList) =>  ([ ...prevCarList, carInfo ])  );
        }
        setCarInfo({carMake: '', carModel: ''});
        setShowAddForm(false);
    }
    const editCar = (index) => {
        console.log("index==>",index);
        const selectedCar = carList[index];
        setCarInfo(selectedCar);
        setShowAddForm(true);
        setIsUpdateIndex(true);
        setEditIndex(index);
    }
    const deleteCar = (index) => {
        console.log("from delete, index==>",index);
    }
    
    return (
        <>
                <button onClick={()=>addClickAction()}>Add</button>
                { showAddForm && <div>
                    <form>
                        <input type="text" name="carMake" value={carInfo.carMake} onChange={(e)=>handleChange(e)}/>
                        <input type="text" name="carModel" value={carInfo.carModel} onChange={(e)=>handleChange(e)}/>
                        <button type="button" onClick={()=>{ addCar() }}>{ isUpdateIndex ? 'Update' : 'Submit'}</button>
                    </form>
                </div> }
                <table border={1}>
                    <thead>
                        <tr>
                            <th>
                                Make
                            </th>
                            <th>
                                Model
                            </th>
                            <th> Actions </th>
                        </tr>
                    </thead>
                    <tbody>
                        { carList.map((item, index) => (
                                <>
                                <tr key={index}>
                                    <td>
                                        { item.carMake }
                                    </td>
                                    <td>
                                        {item.carModel}
                                    </td>
                                    <td >
                                        <a onClick={()=>{ editCar(index)}}>
                                        Edit</a> | 
                                        <a onClick={ () => deleteCar(index) }> Delete </a>
                                    </td> 
                                </tr>
                                </>
                        ))
                        }
                    </tbody>
                </table>
        </>
    );

}

export default Crud;