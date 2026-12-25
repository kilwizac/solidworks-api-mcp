---
type: method
interface: ICommandTabBox
member: AddCommands
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTabBox.AddCommands

Adds buttons to this CommandManager tab box.

## Signature

```csharp
System.Boolean AddCommands(System.Object CommandIDs, System.Object TextDisplayStyles)
```

## Parameters

- `CommandIDs` (System.Object): Array of command IDs for the buttons (see Remarks)
- `TextDisplayStyles` (System.Object): Array of the text display styles for the buttons as defined in swCommandTabButtonTextDisplay_e

## Return Value

True if the buttons are added to the CommandManager tab box, false if not

## Remarks

You can add both CommandGroup and FlyoutGroup items to CommandManager. Populate CommandIDs by calling IFlyoutGroup::CmdID for FlyoutGroups and ICommandGroup::CommandID or ICommandGroup::ToolbarId after calling ICommandGroup::Activate for CommandGroups.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)
- [Create CommandManager Tab and Tab Boxes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_CSharp.htm)

## See Also

- `ICommandTabBox.IAddCommands`
