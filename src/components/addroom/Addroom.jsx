import { useEffect } from "react";
import { fetchRoomList } from "../../redux/reducers/roomListSlice";
import { useDispatch, useSelector } from "react-redux";
export default function Addroom() {
  const dispatch = useDispatch();
  const { roomsListData, roomsListDataFetchStatus } = useSelector(
    (state) => state.rootReducer.roomReducer.fetchData
  );
  useEffect(() => {
    dispatch(fetchRoomList());
  }, [dispatch]);
  const fields = [
    "Room   Number ",
    "Booking ID Type   ",
    "Booking ID Type   ",
    "Complementary ",
    "Room   Type   ",
    "Payment Mode   ",
    "No.of Persons ",
    "Child ",
    "Payment Status ",
    "Reference ",
  ];
  return (
    <div className="w-[80%] h-fit bg-[#252525] text-white">
      <div className="grid   w-full  ">
        <p className="text-white text-xl  font-bold  text-center  py-2   ">
          Add{" "}
          <span className="text-[#F5002F]  text-xl  font-bold   ">Room </span>
        </p>
        <div className="w-[100%] ">
          <form className=" ">
            {fields.map((fi, i) => (
              <div
                key={i}
                className="flex-rows-2   flex   justify-center py-2 "
              >
                <p className="w-[250px] text-right p mr-[5%] ">{fi} </p>

                <select className="text-black border-2 rounded-md border-[#6E6E6E] text-xs  w-[99%] sm:max-w-[600px] h-[30px] mr-4  md:mr-4   ">
                  <option default>USER </option>{" "}
                </select>
              </div>
            ))}
            <div className="flex  justify-center gap-6 my-4   ">
              <button
                className="text-white bg-gradient-to-b from-green-700 to-green-500  p-1 px-4  rounded "
                type="submit"
              >
                Save
              </button>

              <button className="text-white bg-gradient-to-b from-gray-700 to-gray-500 p-1 px-4  rounded ">
                Submit{" "}
              </button>
              <button className="text-white bg-gradient-to-b from-cyan-700 to-cyan-500 p-1 px-4  rounded ">
                Next{" "}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
