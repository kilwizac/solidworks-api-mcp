---
type: property
interface: IDimXpertDimensionOption
member: FeatureSelectorOptions
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [dimensions, features, selections]
readonly: false
---

# IDimXpertDimensionOption.FeatureSelectorOptions

Gets and sets the type of feature to dimension.

## Signature

```csharp
System.Object FeatureSelectorOptions {get; set;}
```

## Return Value

Array of long values as defined in swDimXpertFeatureSelectorOption_e; however, only the first element in the array is used; all of the other elements, if any, in the array are ignored

## Remarks

Use this property to set the type of feature to dimension. For example, if you select a hole face and you want that face to be dimensioned as a cylinder, then make swDimXpertFeatureSelectorOption_e.swDimXpertFeatureSelectorOption_Cylinder the first element in the FeatureSelectorOptions array.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get and Set Pattern Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_CSharp.htm)
- [Get and Set Pattern Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_VBNET.htm)
- [Get and Set Pattern Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_VB.htm)

## See Also

- `IDimXpertPart.InsertDatum`
- `IDimXpertPart.InsertSizeDimension`
- `IDimXpertPart.InsertPattern`
- `IDimXpertPart.InsertBasicDimension`
