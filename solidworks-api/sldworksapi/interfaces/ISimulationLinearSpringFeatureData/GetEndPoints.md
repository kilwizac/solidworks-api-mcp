---
type: method
interface: ISimulationLinearSpringFeatureData
member: GetEndPoints
returns: void
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [features]
---

# ISimulationLinearSpringFeatureData.GetEndPoints

Obsolete. Superseded by ISimulationSpringFeatureData::GetEndPoints.

## Signature

```csharp
void GetEndPoints(out System.Object PDirDisp1, out System.Object PDirDisp2, out System.Int32 Type1, out System.Int32 Type2)
```

## Parameters

- `PDirDisp1` (System.Object): Linear edge, vertex, sketch segment, or sketch point
- `PDirDisp2` (System.Object): Linear edge, vertex, sketch segment, or sketch point
- `Type1` (System.Int32): Type of end point as defined in swSelectType_e
- `Type2` (System.Int32): Type of end point as defined in swSelectType_e

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISimulationLinearSpringFeatureData.SetEndPoints`
