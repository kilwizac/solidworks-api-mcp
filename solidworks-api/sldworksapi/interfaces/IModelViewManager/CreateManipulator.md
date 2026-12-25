---
type: method
interface: IModelViewManager
member: CreateManipulator
returns: Manipulator
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [ui]
---

# IModelViewManager.CreateManipulator

Creates a manipulator, which is similar to the triad in the SOLIDWORKS Design user interface.

## Signature

```csharp
Manipulator CreateManipulator(System.Int32 Type, System.Object PHandler)
```

## Parameters

- `Type` (System.Int32): Type of manipulator to create as defined by swManipulatorType_e
- `PHandler` (System.Object): Manipulator handler object

## Return Value

Manipulator

## Remarks

If you move a manipulator far away from the model and then zoom-to-fit the model, the manipulator is not seen because it is not included in the clipping region.

See Manipulators for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Create Triad Manipulator (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Triad_Manipulator_Example_VB.htm)
- [Create Triad Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Triad_Manipulator_Example_VBNET.htm)
- [Create Triad Manipulator (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Triad_Manipulator_Example_CSharp.htm)
- [Create Drag Arrow Manipulator (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_CSharp.htm)
- [Create Drag Arrow Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_VBNET.htm)
- [Create Drag Arrow Manipulator (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_VB.htm)
