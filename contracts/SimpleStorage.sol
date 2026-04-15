// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SimpleStorage {
    uint256 private value;
    address private lastUpdater;

    event ValueUpdated(uint256 oldValue, uint256 newValue, address indexed updatedBy);

    constructor(uint256 initialValue) {
        value = initialValue;
        lastUpdater = msg.sender;
    }

    function getValue() external view returns (uint256) {
        return value;
    }

    function getLastUpdater() external view returns (address) {
        return lastUpdater;
    }

    function setValue(uint256 newValue) external {
        uint256 oldValue = value;
        value = newValue;
        lastUpdater = msg.sender;

        emit ValueUpdated(oldValue, newValue, msg.sender);
    }
}
