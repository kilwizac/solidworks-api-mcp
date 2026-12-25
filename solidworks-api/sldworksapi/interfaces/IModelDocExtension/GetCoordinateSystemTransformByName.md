---
type: method
interface: IModelDocExtension
member: GetCoordinateSystemTransformByName
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2003 SP3
categories: [core, ui]
---

# IModelDocExtension.GetCoordinateSystemTransformByName

Gets the transform of the specified coordinate system.

## Signature

```csharp
MathTransform GetCoordinateSystemTransformByName(System.String NameIn)
```

## Parameters

- `NameIn` (System.String): Name of the coordinate system

## Return Value

Math transform

## Availability

SOLIDWORKS 2003 SP3, Revision Number 11.3

## Examples

- [Get Coordinate System Transform (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Coordinate_System_Transform_Example_VB.htm)
- [Get Table-driven Pattern Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table-driven_Pattern_Properties_Example_VB.htm)

## See Also

- `IModelDoc2.GetCurrentCoordinateSystemName`
- `IModelDoc2.InsertCoordinateSystem`
