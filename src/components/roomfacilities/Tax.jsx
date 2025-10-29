import { useState } from "react";
import { MdEdit } from "react-icons/md";

import { MdDelete } from "react-icons/md";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchtaxs,
  posttaxs,
  deletetaxs,
  updatetaxs,
} from "../../redux/reducers/RoomFacilitiesReducers/taxsReducers";
import statusCodes from "../../utils/statusCodes";
const Tax = () => {
  const [name, setName] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  // const  fetchtaxsData   =[
  //   { id: 1, irtsiopy :"", tax : 'Ac' },
  //   { id: 2, irtsiopy :"", tax : 'Non-Ac' },
  //   { id: 3, irtsiopy :"", tax : 'Ac' },
  //   { id: 4, irtsiopy :"", tax : 'Ac' },
  //   { id: 5, irtsiopy :"", tax : 'Non-Ac' },
  //   { id: 6, irtsiopy :"", tax : 'Ac' },
  // ];
  const dispatch = useDispatch();
  useEffect(() => {
    getData();
  }, []);
  const getData = () => {
    dispatch(fetchtaxs());
  };
  //useEffect (()=>{getData   ()},[])
  //const {fetchtaxsData   }=useSelector (states =>states .rootReducer .taxReducers .fetchData   )
  //console .log ("taxs   ",fetchtaxsData   )
  const { fetchData, postData, putData, deleteData } = useSelector(
    (states) => states.rootReducer.taxReducers
  );
  const { fetchtaxsData, taxsModeDataFetchMode } = fetchData;
  const { posttaxsData, taxsModeDataPostMode } = postData;
  const { puttaxs, taxsModeDataPutMode } = putData;
  const { deletetaxsData, taxsModeDataDeleteMode } = deleteData;
  useEffect(() => {
    if (taxsModeDataPostMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [taxsModeDataPostMode]);

  useEffect(() => {
    if (taxsModeDataPutMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [taxsModeDataPutMode]);

  useEffect(() => {
    if (taxsModeDataDeleteMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [taxsModeDataDeleteMode]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.taxsUpdateData.tax} to ${name}?`
      );

      if (result) {
        dispatch(
          updatetaxs({
            taxid: updatingMode.taxsUpdateData.taxId,
            tax: Number(name),
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        setName("");
        //setText  ("");
      }
    } else {
      const result = confirm(`Do you want to add ${name} to the tax type?`);
      if (result) {
        const postpersonModeJSON = {
          taxsTypeName: name,
        };
        dispatch(posttaxs(postpersonModeJSON));
        setName("");
        //setText   ("");
      }
    }
  };
  const handleNameChange = (e) => {
    const value = e.target.value;
    // if (/^[A-Za-z ]*$/.test(value)) {
    //   setName(value);
    // }
    setName(value);
  };
  const onDelete = (taxs) => {
    const result = confirm(`Do you want to delete ${taxs.tax} from tax types?`);
    if (result) {
      dispatch(deletetaxs(taxs.taxId));
    }
  };
  return (
    <div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full  sm:w-[61px] lg:w-[73px] text-[18px] sm:text-[19.1px] lg:text-[19.9px] font-semibold">
          Tax <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: 5%"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="m-auto flex justify-center items-center">
        <button
          onClick={onClickSave}
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
        >
          Save{" "}
        </button>
      </div>
      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="bg-[#1E2D2B] text-white w-full sm:w-[50%] lg:w-[50%] rounded-full flex items-center justify-between py-1 sm:py-3 shadow-md">
          <div className="flex justify-evenly items-center gap-4 w-[27%]">
            <input type="checkbox" />
            <span className="text-[11px] sm:text-[15px] lg:text-[18px]">
              SL{" "}
            </span>
          </div>
          <div className="w-[33%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Tax
          </div>
          <div className="w-[30%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Action
          </div>
        </div>
        <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[190px] sm:h-[190px] lg:h-[190px] w-full sm:w-[50%] lg:w-[50%] rounded-xl shadow-md mt-4">
          {fetchtaxsData &&
            Array.isArray(fetchtaxsData) &&
            fetchtaxsData.map((taxs, indexes) => (
              <div
                className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                key={indexes}
              >
                <div className="flex justify-evenly items-center gap-4 w-[27%]">
                  <input type="checkbox" />
                  <span>{indexes + 1}</span>
                </div>
                <div className="w-[30%] text-center font-medium  text-black ">
                  {taxs.tax}
                </div>
                <div className="w-[30%] flex gap-4 justify-center items-center ">
                  <MdEdit
                    className="text-[#1E2D2B] cursor-pointer"
                    size={16}
                    onClick={() => {
                      setName(taxs.tax);
                      setUpdatingMode({
                        isUpdatingModeOn: true,
                        taxsUpdateData: taxs,
                      });
                    }}
                  />
                  {/* <MdDelete
                    className="text-[#F5002F] cursor-pointer"
                    size={16}
                    onClick={() => onDelete(taxs)}
                  /> */}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
export default Tax;
