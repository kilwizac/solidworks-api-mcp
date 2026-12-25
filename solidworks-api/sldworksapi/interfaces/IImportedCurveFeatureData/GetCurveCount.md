---
type: method
interface: IImportedCurveFeatureData
member: GetCurveCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io]
---

# IImportedCurveFeatureData.GetCurveCount

Gets the number of curves for this imported curve feature.

## Signature

```csharp
System.Int32 GetCurveCount()
```

## Return Value

Number of curves

## Remarks

Call this method before calling IImportedCurveFeatureData::IGetCurves.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Imported Curve Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Imported_Curve_Feature_Data_Example_CSharp.htm)
- [Get Imported Curve Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Imported_Curve_Feature_Data_Example_VBNET.htm)
- [Get Imported Curve Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Imported_Curve_Feature_Data_Example_VB.htm)

## See Also

- `IImportedCurveFeatureData.ISetCurves`
- `IImportedCurveFeatureData.Curves`
