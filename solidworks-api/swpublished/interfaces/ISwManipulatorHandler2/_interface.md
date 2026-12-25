---
type: interface
interface: ISwManipulatorHandler2
docset: swpublished
deprecated: false
since_version: unknown
categories: [documents]
---

# ISwManipulatorHandler2

Must be implemented by an add-in application to interact with a manipulator.

## Remarks

To use this interface in a SOLIDWORKS VB.NET or C# macro or add-in, see ComVisibleAttribute in VB.NET and C# Macros and Add-ins.

The add-in application performs such actions as:
- Defining how a manipulator moves. For example, the add-in application has the manipulator follow a surface in order to place an image on that surface.
- Providing any temporary graphics associated with manipulator. For example, to display a temporary body in a part, the add-in application must call IBody2::Display3.
- Applying transforms using IBody2::ApplyTransform.

To create a manipulator, first create the SwManipulatorHandler2 object and then create the IManipulator object.

See Manipulators for details.

## Examples

- [Insert and Use Plane with Manipulator (VBA)](https://help.solidworks.com/2026/english/api/swpublishedapi/Insert_and_Use_Plane_with_Manipulator_Example_VB.htm)
- [Insert and Use Plane with Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/swpublishedapi/Insert_and_Use_Plane_with_Manipulator_Example_VBNET.htm)
- [Insert and Use Plane with Manipulator (C#)](https://help.solidworks.com/2026/english/api/swpublishedapi/Insert_and_Use_Plane_with_Manipulator_Example_CSharp.htm)
- [Create Triad Manipulator (VBA)](https://help.solidworks.com/2026/english/api/swpublishedapi/Create_Triad_Manipulator_Example_VB.htm)
- [Create Triad Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/swpublishedapi/Create_Triad_Manipulator_Example_VBNET.htm)
- [Create Triad Manipulator (C#)](https://help.solidworks.com/2026/english/api/swpublishedapi/Create_Triad_Manipulator_Example_CSharp.htm)
