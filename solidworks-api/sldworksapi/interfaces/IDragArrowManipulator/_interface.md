---
type: interface
interface: IDragArrowManipulator
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IDragArrowManipulator

Allows access to drag arrows, which are called handles in the SOLIDWORKS Design user interface.

## Remarks

When the user clicks and drags the arrow of a handle, the length of that handle changes.

An add-in application must create the handler for the manipulator. See ISwManipulatorHandler2 and Manipulators for details.

## Examples

- [Create Drag Arrow Manipulator (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_VB.htm)
- [Create Drag Arrow Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_VBNET.htm)
- [Create Drag Arrow Manipulator (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_CSharp.htm)

## See Also

- `IManipulator`

## Accessors

- `IManipulator.GetSpecificManipulator`
