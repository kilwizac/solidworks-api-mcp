---
type: method
interface: ICommandTab
member: AddSeparator
returns: CommandTabBox
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTab.AddSeparator

Adds a separator to this CommandManager tab.

## Signature

```csharp
CommandTabBox AddSeparator(CommandTabBox CommandTabBoxIn, System.Int32 CommandID)
```

## Parameters

- `CommandTabBoxIn` (CommandTabBox): CommandManager tab box to which to add the separator
- `CommandID` (System.Int32): Button before which to place the separator (see Remarks)

## Return Value

New CommandManager tab box

## Remarks

The specified CommandManager tab is split into two. The left side is the original CommandManager tab box, and the right side is the new CommandManager tab box. The first button on the new CommandManager tab box is the button specified by CommandID.

If the CommandManager tab box has multiple commands with the same CommandID, then a separator is added before the first matching CommandID.

You can get the CommandID using ICommandGroup::CommandID or ICommandGroup::ToolbarId after calling ICommandGroup::Activate.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)
