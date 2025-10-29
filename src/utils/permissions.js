export function getPermissions() {
  const permissionsArray = JSON.parse(sessionStorage.getItem("permissions"));
  let newStructure = {};

  if (Array.isArray(permissionsArray)) {
    permissionsArray.forEach((item) => {
      newStructure[`${item.moduleName}Permissions`] = { ...item };
    });
  }
  if (Object.keys(newStructure).length > 0) {
    return newStructure;
  } else {
    return {
      reservationPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      checkinPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      checkoutPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      additionalServicesPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      restaurantServicesPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      advancePermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      newCompanyPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      fixTariffPermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      usersPagePermissions: {
        addPermission: true,
        listPermission: true,
        deletePermission: false,
        editPermission: false,
      },
      otherPermissions: {
        noShow: false,
        deleteReservation: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
        rollBackCheckoutToCheckin: false,
        updateMaintenance: false,
        //new fields
        roomShiftPermission: false,
      },
    };
  }
}
