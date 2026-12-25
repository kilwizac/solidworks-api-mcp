---
type: method
interface: IModelDocExtension
member: AlignDimensions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.AlignDimensions

Aligns the selected dimensions in drawing documents.

## Signature

```csharp
System.Boolean AlignDimensions(System.Int32 AlignType, System.Double SpaceValue)
```

## Parameters

- `AlignType` (System.Int32): Type of alignment as defined by swAlignDimensionType_e
- `SpaceValue` (System.Double): Distance between dimensions

## Return Value

True if the dimensions are aligned, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Auto-arrange Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto-arrange_Dimensions_Example_CSharp.htm)
- [Auto-arrange Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto-arrange_Dimensions_Example_VBNET.htm)
- [Auto-arrange Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto-arrange_Dimensions_Example_VB.htm)

## See Also

- `IModelDoc2.AlignParallelDimensions`
- `IModelDoc2.AlignOrdinate`
- `IModelDoc2.BreakDimensionAlignment`
