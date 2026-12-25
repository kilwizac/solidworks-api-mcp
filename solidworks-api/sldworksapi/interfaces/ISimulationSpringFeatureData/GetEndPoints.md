---
type: method
interface: ISimulationSpringFeatureData
member: GetEndPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationSpringFeatureData.GetEndPoints

Gets the end points for this simulation spring feature.

## Signature

```csharp
System.Boolean GetEndPoints(out System.Object PDirDisp1, out System.Object PDirDisp2, out System.Int32 Type1, out System.Int32 Type2)
```

## Parameters

- `PDirDisp1` (System.Object): Feature
- `PDirDisp2` (System.Object): Feature
- `Type1` (System.Int32): Type of end point as defined in swSelectType_e
- `Type2` (System.Int32): Type of end point as defined in swSelectType_e

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationSpringFeatureData.SetEndPoints`
