---
type: method
interface: IVariableFilletFeatureData2
member: GetControlPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetControlPointsCount

Gets the number of intermediate control points on this variable fillet feature.

## Signature

```csharp
System.Int32 GetControlPointsCount()
```

## Return Value

Number of intermediate control points

## Remarks

Call this method before calling IVariableFilletFeatureData2::GetControlPointRadiusAtIndex.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
