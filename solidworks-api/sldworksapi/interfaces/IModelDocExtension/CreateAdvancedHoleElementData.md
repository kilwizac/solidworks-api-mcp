---
type: method
interface: IModelDocExtension
member: CreateAdvancedHoleElementData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateAdvancedHoleElementData

Creates an Advanced Hole element data object of the specified type.

## Signature

```csharp
System.Object CreateAdvancedHoleElementData(System.Int32 ElmType)
```

## Parameters

- `ElmType` (System.Int32): Advanced Hole element type as defined in swAdvWzdGeneralHoleTypes_e

## Return Value

IAdvancedHoleElementData (see Remarks)

## Remarks

After calling this method, use the IAdvancedHoleElementData object to get and set the properties common to all Advanced Hole elements. Cast the returned object using one of the following hole type-specific interfaces to set hole-specific properties:
- ICounterboreElementData
- ICountersinkElementData
- IStraightElementData
- IStraightTapElementData
- ITaperedTapElementData

To create and Advanced Hole, see the IFeatureManager::AdvancedHole Remarks.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Create Advanced Hole Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VB.htm)
- [Create Advanced Hole Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VBNET.htm)
- [Create Advanced Hole Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_CSharp.htm)
