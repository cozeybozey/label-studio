import React, { useState } from "react";
import { useSDK } from "../../providers/SDKProvider";
import { Button } from "@humansignal/ui";
import { RadioGroup } from "./RadioGroup/RadioGroup.jsx"; ;
import { Tooltip } from "@humansignal/ui";

const SDKButton = ({ eventName, ...props }) => {
  const sdk = useSDK();

  return sdk.hasHandler(eventName) ? (
    <Button
      {...props}
      size={props.size ?? "small"}
      look={props.look ?? "outlined"}
      variant={props.variant ?? "neutral"}
      aria-label={`${eventName.replace("Clicked", "")} button`}
      onClick={() => {
        sdk.invoke(eventName);
      }}
    />
  ) : null;
};

const SDKRadioGroup = ({ eventName, ...props }) => {
  const sdk = useSDK();
  const [value, setValue] = useState(sdk.project.is_done ? "done" : "progress")

  return sdk.hasHandler(eventName) ? (
    <RadioGroup
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        sdk.invoke(eventName, e.target.value);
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
