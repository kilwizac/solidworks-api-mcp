---
type: method
interface: IDisplayDimension
member: IsReferenceDim
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions]
---

# IDisplayDimension.IsReferenceDim

Gets whether this display dimension is a reference dimension.

## Signature

```csharp
System.Boolean IsReferenceDim()
```

## Return Value

True if this display dimension is a reference dimension, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Add Reference Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Reference_Dimension_Example_CSharp.htm)
- [Add Reference Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Reference_Dimension_Example_VBNET.htm)
- [Add Reference Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Reference_Dimension_Example_VB.htm)

## See Also

- `IDimension.IsReference`
- `IDrawingDoc.InsertRefDim`
