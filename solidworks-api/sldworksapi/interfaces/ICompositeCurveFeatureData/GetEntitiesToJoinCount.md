---
type: method
interface: ICompositeCurveFeatureData
member: GetEntitiesToJoinCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ICompositeCurveFeatureData.GetEntitiesToJoinCount

Gets the number of entities that are joined to create a composite curve.

## Signature

```csharp
System.Int32 GetEntitiesToJoinCount()
```

## Return Value

Number of entities

## Remarks

Call this method before calling ICompositeCurveFeatureData::IGetEntitiesToJoin.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Insert a Composite Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Composite_Curve_Example_CSharp.htm)
- [Insert a Composite Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Composite_Curve_Example_VBNET.htm)
- [Insert a Composite Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Composite_Curve_Example_VB.htm)

## See Also

- `ICompositeCurveFeatureData.GetEntitiesToJoin`
