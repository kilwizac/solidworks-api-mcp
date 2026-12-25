---
type: method
interface: IDimension
member: IsReference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions, documents]
---

# IDimension.IsReference

Gets whether the dimension is a reference dimension.

## Signature

```csharp
System.Boolean IsReference()
```

## Return Value

True if the dimension is a reference dimension, false if not

## Remarks

This method returns false for dimensions in 3D sketches.

## Examples

- [Get Dimension Values in All Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Values_in_All_Configurations_Example_VB.htm)

## See Also

- `IDrawingDoc.InsertRefDim`
- `IDisplayDimension.IsReferenceDim`
