---
type: method
interface: IGeneralTableFeature
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, drawings, features]
---

# IGeneralTableFeature.GetTableAnnotationCount

Gets the number of table annotations for this general table feature.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Number of table annotations

## Remarks

Call this method before calling IGeneralTableFeature::IGetTableAnnotations to get the size of the array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Hide and Show Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_and_Show_Row_Example_VB.htm)
- [Get General Table Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_CSharp.htm)
- [Get General Table Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VBNET.htm)
- [Get General Table Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VB.htm)

## See Also

- `IGeneralTableFeature.GetTableAnnotations`
