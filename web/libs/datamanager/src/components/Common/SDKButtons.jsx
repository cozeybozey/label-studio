import React, { useState } from "react";
import { useSDK } from "../../providers/SDKProvider";
import { Button } from "./Button/Button";
import { RadioGroup } from "./RadioGroup/RadioGroup";
import { Tooltip } from "./Tooltip/Tooltip";

const SDKButton = ({ eventName, ...props }) => {
  const sdk = useSDK();

  return sdk.hasHandler(eventName) ? (
    <Button
      {...props}
      onClick={() => {
        sdk.invoke(eventName);
      }}
    />
  ) : null;
};

const SDKRadioGroup = ({ eventName, ...props }) => {
  const sdk = useSDK();
  console.log(sdk.project.is_done)
  console.log("passed")
  const [value, setValue] = useState(sdk.project.is_done ? "done" : "progress")

  return sdk.hasHandler(eventName) ? (
    <RadioGroup
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        sdk.invoke(eventName, e.target.value);
        console.log("changed")
        console.log(sdk.project.is_done)
      }}
      {...props}
    >
      <RadioGroup.Button value="progress">
        <Tooltip title="Progress view">
          {<span>In Progress</span>}
        </Tooltip>
      </RadioGroup.Button>
      <RadioGroup.Button value="done">
        <Tooltip title="Done view">
          {<span>Done</span>}
        </Tooltip>
      </RadioGroup.Button>
    </RadioGroup>
  ) : null;
};

export const SettingsButton = ({ ...props }) => {
  return <SDKButton {...props} eventName="settingsClicked" />;
};

export const ImportButton = ({ ...props }) => {
  return <SDKButton {...props} eventName="importClicked" />;
};

export const ExportButton = ({ ...props }) => {
  return <SDKButton {...props} eventName="exportClicked" />;
};

export const DoneToggle = ({ ...props }) => {
  return <SDKRadioGroup {...props} eventName="doneToggleClicked" />;
};
