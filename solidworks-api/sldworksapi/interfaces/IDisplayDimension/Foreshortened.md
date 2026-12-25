---
type: property
interface: IDisplayDimension
member: Foreshortened
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.Foreshortened

Gets or sets whether a linear dimension is foreshortened in a drawing.

## Signature

```csharp
System.Boolean Foreshortened {get; set;}
```

## Return Value

True if the linear dimension is foreshortened, false if not

## Remarks

This property is only valid for linear dimensions and only when the detailing standard is ANSI.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Whether Linear Dimension Is Foreshortened (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Linear_Dimension_Is_Foreshortened_Example_CSharp.htm)
- [Get Whether Linear Dimension Is Foreshortened (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Linear_Dimension_Is_Foreshortened_Example_VBNET.htm)
- [Get Whether Linear Dimension Is Foreshortened (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Linear_Dimension_Is_Foreshortened_Example_VB.htm)

## See Also

- `IDisplayDimension.DisplayAsLinear`
- `IModelDoc2.AddDimension2`
