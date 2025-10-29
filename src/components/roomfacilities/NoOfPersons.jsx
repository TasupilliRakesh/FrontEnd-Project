import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPersons,
  postPersons,
  deletePersons,
  updatePersons,
} from "../../redux/reducers/RoomFacilitiesReducers/personsReducer";
import statusCodes from "../../utils/statusCodes";

const NoOfPersons = () => {
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  const dispatch = useDispatch();
  const getData = () => {
    dispatch(fetchPersons());
  };
  useEffect(() => {
    getData();
  }, []);

  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.personsReducer
  );

  const { fetchpersonData, personDataFetchMode } = fetchData;
  const { postpersonData, personDataPostMode } = postData;
  const { putpersonData, personDataPutMode } = putData;
  const { deletepersonData, personDataDeleteMode } = deleteData;
  useEffect(() => {
    if (personDataPostMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [personDataPostMode]);

  useEffect(() => {
    if (personDataPutMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [personDataPutMode]);

  useEffect(() => {
    if (personDataDeleteMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [personDataDeleteMode]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update persons type details?`);
      if (result) {
        dispatch(
          updatePersons({
            id: updatingMode.personsData.id,
            audults: name,

            child: text,
          })
        );
      }
    } else {
      const result = confirm(
        `Do you want to add ${name} adults and ${text} childs to the number of persons type?`
      );
      if (result) {
        const postpersonModeJSON = {
          personsTypeName: name,
          personsTypeText: text,
        };
        dispatch(postPersons(postpersonModeJSON));
      }
    }
    setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    setName("");
    setText("");
  };
  const onDelete = (person) => {
    const result = confirm(
      `Do you want to delete ${person.audults} adults and ${person.child} childs from persons list?`
    );
    if (result) {
      dispatch(deletePersons(person.id));
    }
  };
  return (
    <div>
      <div className="sm:flex text-center p-1 justify-center items-center gap-1 sm:gap-3 lg:gap-5 m-auto   mt-11 w-fit  ">
        <h1 className="w-full sm:w-[185px] lg:w-[149px] text-[13px] sm:text-[15.9px] lg:text-[17.9px] font-semibold">
          No.of Adults <span className="text-red-500">* </span>
        </h1>
        <input
          id="name"
          name="name"
          type="number"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Eg: 2"
          required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[430px]"
          //focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="sm:flex text-center justify-center p-1 items-center gap-1 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[185px] lg:w-[149px] text-[13px] sm:text-[15.9px] lg:text-[17.9px] font-semibold">
          No.of Childs <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="number"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Eg: 3"
          required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[430px]"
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

      <div className="p-4 w-full flex flex-col gap-4  overflow-auto">
        <div className="w-full sm:w-[79%] lg:w-[50%] m-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
          <div className="min-w-[500px]">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div
                className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
              >
                <input type="checkbox" />
                <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  SL
                </span>
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                No. of Persons
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                No. of Childs
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchpersonData &&
                Array.isArray(fetchpersonData) &&
                fetchpersonData.map((person, indexes) => (
                  <div
                    className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                    key={person.indexes}
                  >
                    <div
                      className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
                    >
                      <input type="checkbox" />
                      <span className="text-[9px] sm:text-[15px] lg:text-[18px]">
                        {indexes + 1}
                      </span>
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {person.audults}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {person.child}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <MdEdit
                        className="text-[#1E2D2B] cursor-pointer"
                        onClick={() => {
                          setName(person.audults);
                          setText(person.child);
                          setUpdatingMode({
                            personsData: person,
                            isUpdatingModeOn: true,
                          });
                        }}
                        size={16}
                      />
                      <MdDelete
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                        onClick={() => onDelete(person)}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NoOfPersons;
