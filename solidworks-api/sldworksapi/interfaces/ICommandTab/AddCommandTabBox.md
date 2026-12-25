---
type: method
interface: ICommandTab
member: AddCommandTabBox
returns: CommandTabBox
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTab.AddCommandTabBox

Adds a tab box to this CommandManager tab.

## Signature

```csharp
CommandTabBox AddCommandTabBox()
```

## Return Value

CommandManager tab box

## Remarks

The CommandManager tab box is always added to the end of the CommandManager tab, unless it is the first CommandManager tab box added to this CommandManager tab. If so, then this CommandManager tab box is placed at the beginning of the CommandManager tab.

The CommandManager tab box is not immediately visible. You must first add buttons to the CommandManager tab box.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)
