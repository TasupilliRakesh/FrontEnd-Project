import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { VscDebugRestart } from "react-icons/vsc";
import "./TrashBin.css";
import { IoMdTrash } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import {
  getReservationTrash,
  getAdvanceTrash,
  getAdditionalServicesTrash,
  getRestaurantServicesTrash,
} from "../../redux/reducers/TrashBin/getTrashSlice";
import {
  resetRestoreTrashSlice,
  restoreFromTrash,
} from "../../redux/reducers/TrashBin/restoreFromTrashSlice";
import statusCodes from "../../utils/statusCodes";
import {
  deleteTrashPermanent,
  resetDeleteTrashSlice,
} from "../../redux/reducers/TrashBin/deleteTrashItemSlice";

const TrashBin = () => {
  const dispatch = useDispatch();
  const buttonStyle = "text-white bg-black rounded-md text-sm p-1 block";
  const [searchInput, setSearchInput] = useState("");
  const {
    reservationTrashData,
    reservationTrashFetchStatus,
    reservationTrashFetchError,
  } = useSelector(
    (state) => state.rootReducer.getTrashDetails.reservationTrashDetails
  );
  const { advanceTrashData, advanceTrashFetchStatus, advanceTrashFetchError } =
    useSelector(
      (state) => state.rootReducer.getTrashDetails.advanceTrashDetails
    );
  const {
    additionalServicesTrashData,
    additionalServicesTrashFetchStatus,
    additionalServicesTrashFetchError,
  } = useSelector(
    (state) => state.rootReducer.getTrashDetails.additionalServicesTrashDetails
  );
  const {
    restaurantServicesTrashData,
    restaurantServicesTrashFetchStatus,
    restaurantServicesTrashFetchError,
  } = useSelector(
    (state) => state.rootReducer.getTrashDetails.restaurantServicesTrashDetails
  );
  const {
    restoreFromTrashData,
    restoreFromTrashStatus,
    restoreFromTrashError,
  } = useSelector((state) => state.rootReducer.restoreFromTrashReducer);
  const { deleteTrashItemData, deleteTrashItemStatus, deleteTrashItemError } =
    useSelector((state) => state.rootReducer.deleteTrashItemReducer);
  const [searchedValue, setSearchedValue] = useState("");
  const isDataPresent =
    advanceTrashData?.length +
    additionalServicesTrashData?.length +
    restaurantServicesTrashData?.length;
  function getData() {
    dispatch(getAdvanceTrash());
    dispatch(getAdditionalServicesTrash());
    dispatch(getRestaurantServicesTrash());
    dispatch(getReservationTrash());
  }
  useEffect(() => {
    if (restoreFromTrashStatus === statusCodes.SUCCESS) {
      alert("Data restored successfully!");
      getData();
    }
  }, [restoreFromTrashStatus]);

  useEffect(() => {
    if (deleteTrashItemStatus === statusCodes.SUCCESS) {
      alert("Data deleted successfully!");
      getData();
    }
  }, [deleteTrashItemStatus]);

  useEffect(() => {
    getData();
    return () => {
      dispatch(resetRestoreTrashSlice());
      dispatch(resetDeleteTrashSlice());
    };
  }, [dispatch]);

  const onSearch = (event) => {
    event.preventDefault();
    // const currentFilteredData = dummyData?.filter((item) =>
    //   item.customerName.toLowerCase().includes(searchInput.trim().toLowerCase())
    // );
    // setFilteredData(currentFilteredData);
    setSearchedValue(searchInput.trim().toLowerCase());
  };
  const onRestore = (id, itemType) => {
    const restoreJSON = {
      id,
      itemType,
    };
    const didConfirm = confirm("Do you want to restore the data?");
    if (didConfirm) {
      dispatch(restoreFromTrash(restoreJSON));
    }
  };
  const onDelete = (id, itemType) => {
    const deleteJSON = {
      id,
      itemType,
    };
    const didConfirm = confirm("Do you want to delete the data permanently?");
    if (didConfirm) {
      dispatch(deleteTrashPermanent(deleteJSON));
    }
  };
  let ind = -1;
  Array.isArray(advanceTrashData) &&
    advanceTrashData?.filter((item) => {
      return item?.guestName?.toLowerCase()?.includes(searchedValue);
    });
  // console.log("res", reservationTrashData);
  return (
    <div className="px-5">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-3 ">
        Trash <span className="text-red-500">Bin </span>
      </h1>
      {/* <button
        className={`${buttonStyle} ml-auto mb-2 text-xs md:text-sm hidden md:block`}
      >
        Delete Permanently
      </button> */}
      <div className="flex flex-col justify-between items-center gap-4 md:gap-0 md:flex-row md:items-end ">
        <div>
          {/* <p className="text-sm">Search here</p> */}
          <form
            onSubmit={onSearch}
            className="flex items-center border border-black pl-2 rounded-md overflow-hidden"
          >
            <input
              type="text"
              placeholder="Search Customer Name"
              className="outline-none bg-transparent w-24 lg:w-96 py-1 border-r-1 border-black"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button className="bg-gray-200 self-stretch px-4" type="submit">
              <FaSearch />
            </button>
          </form>
        </div>
        {/* <button
          className={`${buttonStyle} ml-auto text-xs md:text-sm block md:hidden`}
        >
          Delete Permanently
        </button> */}
        {/* <button className={`${buttonStyle} ml-0 text-xs md:text-sm`}>
          Select All
        </button>
        <button
          className={`${buttonStyle} flex items-center gap-2 text-xs md:text-sm`}
        >
          <VscDebugRestart className="text-sm md:text-lg" />
          Restore All
        </button> */}
      </div>
      <div className="table-container mt-10 text-xs md:text-sm flex flex-col">
        <div className="w-full table-inner-div ">
          <table className="styled-table">
            <thead className="shadow-lg">
              <tr>
                <th className="p-3 py-3 md:py-1 rounded-l-md">
                  <div className="flex justify-center gap-2">
                    <input type="checkbox" />S No.
                  </div>
                </th>
                <th>Customer Name</th>
                <th>Status</th>
                <th>Booking ID</th>
                <th>Restore</th>
                <th className="rounded-r-md">Delete</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(reservationTrashData) &&
                reservationTrashData
                  ?.filter((item) =>
                    item?.guestName
                      ?.toLowerCase()
                      ?.includes(searchedValue?.toLowerCase())
                  )
                  ?.map((item, index) => {
                    ind += 1;
                    return (
                      <tr key={item.id} className="text-center">
                        <td className="p-3 py-1 rounded-l-md border-l-2">
                          <div className="flex justify-center gap-2">
                            <input type="checkbox" />
                            {ind + 1}
                          </div>
                        </td>
                        <td>{item.guestName}</td>
                        <td>Reservation</td>
                        <td>{item.bookingId}</td>
                        <td>
                          <button
                            onClick={() => onRestore(item.id, "reservation")}
                          >
                            <VscDebugRestart />
                          </button>
                        </td>
                        <td
                          className="border-r-2"
                          onClick={() => onDelete(item.id, "reservation")}
                        >
                          <button>
                            <IoMdTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              {Array.isArray(advanceTrashData) &&
                advanceTrashData
                  ?.filter((item) =>
                    item?.guestName
                      ?.toLowerCase()
                      ?.includes(searchedValue?.toLowerCase())
                  )
                  ?.map((item, index) => {
                    ind += 1;
                    return (
                      <tr key={item.id} className="text-center">
                        <td className="p-3 py-1 rounded-l-md border-l-2">
                          <div className="flex justify-center gap-2">
                            <input type="checkbox" />
                            {ind + 1}
                          </div>
                        </td>
                        <td>{item.guestName}</td>
                        <td>Advance</td>
                        <td>{item.bookingId}</td>
                        <td>
                          <button onClick={() => onRestore(item.id, "advance")}>
                            <VscDebugRestart />
                          </button>
                        </td>
                        <td
                          className="border-r-2"
                          onClick={() => onDelete(item.id, "advance")}
                        >
                          <button>
                            <IoMdTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              {Array.isArray(additionalServicesTrashData) &&
                additionalServicesTrashData
                  ?.filter((item) =>
                    item?.guestName
                      ?.toLowerCase()
                      ?.includes(searchedValue?.toLowerCase())
                  )
                  ?.map((item, index) => {
                    ind += 1;
                    return (
                      <tr key={item.id} className="text-center">
                        <td className="p-3 py-1 rounded-l-md border-l-2">
                          <div className="flex justify-center gap-2">
                            <input type="checkbox" />
                            {ind + 1}
                          </div>
                        </td>
                        <td>{item.guestName}</td>
                        <td>Additional Services</td>
                        <td>{item.bookingId}</td>
                        <td>
                          <button
                            onClick={() =>
                              onRestore(item.id, "additionalService")
                            }
                          >
                            <VscDebugRestart />
                          </button>
                        </td>
                        <td
                          className="border-r-2"
                          onClick={() => onDelete(item.id, "additionalService")}
                        >
                          <button>
                            <IoMdTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              {Array.isArray(restaurantServicesTrashData) &&
                restaurantServicesTrashData
                  ?.filter((item) =>
                    item?.guestName
                      ?.toLowerCase()
                      ?.includes(searchedValue?.toLowerCase())
                  )
                  ?.map((item, index) => {
                    ind += 1;
                    return (
                      <tr key={item.id} className="text-center">
                        <td className="p-3 py-1 rounded-l-md border-l-2">
                          <div className="flex justify-center gap-2">
                            <input type="checkbox" />
                            {ind + 1}
                          </div>
                        </td>
                        <td>{item.guestName}</td>
                        <td>Restaurant Services</td>
                        <td>{item.bookingId}</td>
                        <td>
                          <button
                            onClick={() =>
                              onRestore(
                                item.restaurantAdditionId,
                                "restaurantService"
                              )
                            }
                          >
                            <VscDebugRestart />
                          </button>
                        </td>
                        <td
                          className="border-r-2"
                          onClick={() =>
                            onDelete(
                              item.restaurantTrashId,
                              "restaurantService"
                            )
                          }
                        >
                          <button>
                            <IoMdTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              {/* {filteredData.map((item, index) => (
                <tr key={index} className="text-center">
                  <td className="p-3 py-1 rounded-l-md border-l-2">
                    <div className="flex justify-center gap-2">
                      <input type="checkbox" />
                      {index + 1}
                    </div>
                  </td>
                  <td>{item.customerName}</td>
                  <td>{item.bookingStatus}</td>
                  <td>{item.bookingId}</td>
                  <td>
                    <button>
                      <VscDebugRestart />
                    </button>
                  </td>
                  <td className="border-r-2">
                    <button>
                      <IoMdTrash />
                    </button>
                  </td>
                </tr>
              ))} */}
              <tr>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
        {ind === -1 && (
          <div className="h-48 flex flex-col justify-center items-center">
            <p>Currently, no data is present!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrashBin;
