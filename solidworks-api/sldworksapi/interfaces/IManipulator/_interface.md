---
type: interface
interface: IManipulator
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IManipulator

Allows access to a manipulator, which is similar to the triad or the drag arrow (also called a handle), in a SOLIDWORKS part or assembly document.

## Remarks

An add-in application must create the handler for the manipulator. See ISwManipulatorHandler2 and Manipulators for details.

## Examples

- [Insert and Use Plane with Manipulator (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Use_Plane_with_Manipulator_Example_CSharp.htm)
- [Insert and Use Plane with Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Use_Plane_with_Manipulator_Example_VBNET.htm)
- [Insert and Use Plane with Manipulator (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Use_Plane_with_Manipulator_Example_VB.htm)

## See Also

- `IDragArrowManipulator`
- `ITriadManipulator`
- `IPlaneManipulator`

## Accessors

- `IModelViewManager.CreateManipulator`
